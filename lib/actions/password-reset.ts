"use server";

import crypto from "node:crypto";
import { headers } from "next/headers";
import { getTranslations } from "next-intl/server";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/db/prisma";
import { getValidationMessage } from "@/lib/validation-message";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@/lib/validations/auth";
import { sendPasswordResetEmail } from "@/lib/email";
import { RATE_LIMITS, consumeRateLimit, getClientIp } from "@/lib/rate-limit";

const TOKEN_TTL_MS = 60 * 60 * 1000;

export async function requestPasswordReset(emailInput: string) {
  const parsed = forgotPasswordSchema.safeParse({ email: emailInput });
  if (!parsed.success) {
    return { ok: false as const, error: "INVALID_EMAIL" as const };
  }
  const { email } = parsed.data;

  // Checked before the lookup, so it doesn't reveal whether the email is registered.
  const ip = getClientIp(await headers());
  const allowed =
    (await consumeRateLimit(RATE_LIMITS.resetIp, ip)) &&
    (await consumeRateLimit(RATE_LIMITS.resetEmail, email));
  if (!allowed) return { ok: false as const, error: "RATE_LIMITED" as const };

  const user = await prisma.user.findUnique({ where: { email } });
  // Always report success to avoid leaking which emails are registered.
  if (!user) {
    return { ok: true as const };
  }

  const token = crypto.randomBytes(32).toString("hex");
  await prisma.verificationToken.create({
    data: {
      identifier: email,
      token,
      expires: new Date(Date.now() + TOKEN_TTL_MS),
    },
  });

  const resetUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/reset-password?email=${encodeURIComponent(email)}&token=${token}`;

  await sendPasswordResetEmail(email, resetUrl);

  // Never return the link: whoever submits the form could take over the account.
  return { ok: true as const };
}

export async function resetPassword(
  email: string,
  token: string,
  password: string
) {
  const parsed = resetPasswordSchema.safeParse({ password });
  if (!parsed.success) {
    return { ok: false as const, error: await getValidationMessage(parsed.error) };
  }

  const record = await prisma.verificationToken.findUnique({
    where: { identifier_token: { identifier: email, token } },
  });

  if (!record || record.expires < new Date()) {
    return { ok: false as const, error: (await getTranslations("Validation"))("linkExpired") };
  }

  const hashed = await bcrypt.hash(password, 10);

  // Also ends existing sessions and cancels any other reset links.
  await prisma.$transaction([
    prisma.user.update({
      where: { email },
      data: { password: hashed, sessionVersion: { increment: 1 } },
    }),
    prisma.verificationToken.deleteMany({ where: { identifier: email } }),
  ]);

  return { ok: true as const };
}
