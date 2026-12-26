import crypto from "node:crypto";

import { prisma } from "@/lib/db/prisma";

export type RateLimitRule = {
  /** What is being limited, e.g. "login-ip". */
  name: string;
  max: number;
  windowSeconds: number;
};

const MINUTE = 60;
const HOUR = 60 * MINUTE;

export const RATE_LIMITS = {
  // Per account and IP, so an attacker elsewhere can't lock the owner out.
  loginAccount: { name: "login-account", max: 10, windowSeconds: 15 * MINUTE },
  // Generous, because many people can share one mobile or office IP.
  loginIp: { name: "login-ip", max: 100, windowSeconds: 15 * MINUTE },
  registerIp: { name: "register-ip", max: 10, windowSeconds: HOUR },
  resetEmail: { name: "reset-email", max: 3, windowSeconds: HOUR },
  resetIp: { name: "reset-ip", max: 20, windowSeconds: HOUR },
} satisfies Record<string, RateLimitRule>;

// Hashed so the table doesn't hold raw emails or IP addresses.
function storageKey(rule: RateLimitRule, subject: string) {
  const hash = crypto.createHash("sha256").update(subject.toLowerCase()).digest("hex");
  return `${rule.name}:${hash}`;
}

/** Counts one attempt and returns whether it is still within the limit. */
export async function consumeRateLimit(rule: RateLimitRule, subject: string) {
  const key = storageKey(rule, subject);

  // One statement, so parallel requests can't slip past the limit.
  const rows = await prisma.$queryRaw<{ count: number }[]>`
    INSERT INTO "RateLimit" AS r ("key", "count", "resetAt")
    VALUES (${key}, 1, (now() AT TIME ZONE 'UTC') + make_interval(secs => ${rule.windowSeconds}::int))
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN r."resetAt" <= (now() AT TIME ZONE 'UTC') THEN 1 ELSE r."count" + 1 END,
      "resetAt" = CASE WHEN r."resetAt" <= (now() AT TIME ZONE 'UTC') THEN EXCLUDED."resetAt" ELSE r."resetAt" END
    RETURNING "count"
  `;

  // Occasionally clear expired rows so the table stays small.
  if (Math.random() < 0.01) {
    await prisma.rateLimit.deleteMany({ where: { resetAt: { lt: new Date() } } });
  }

  return rows[0].count <= rule.max;
}

export async function clearRateLimit(rule: RateLimitRule, subject: string) {
  await prisma.rateLimit.deleteMany({ where: { key: storageKey(rule, subject) } });
}

/**
 * The visitor's IP. Vercel overwrites these headers, so visitors can't forge them there;
 * on another host, make sure the proxy in front does the same.
 */
export function getClientIp(headers: Headers) {
  return (
    headers.get("x-real-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown"
  );
}
