import { PrismaClient } from "@/lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const adapter = new PrismaPg({
    // pg already treats these modes as verify-full; naming it keeps the strict
    // certificate check after pg changes their meaning, and avoids its warning.
    connectionString: process.env.DATABASE_URL?.replace(
      /([?&]sslmode=)(?:prefer|require|verify-ca)(?=&|$)/,
      "$1verify-full"
    ),
    // Local development uses the remote database, where opening a connection
    // takes seconds, so keep idle ones instead of dropping them after 10s.
    ...(process.env.NODE_ENV !== "production"
      ? { idleTimeoutMillis: 5 * 60_000, keepAlive: true }
      : {}),
  });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
