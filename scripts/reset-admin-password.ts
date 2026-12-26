// Sets the password of the existing admin ADMIN_EMAIL to ADMIN_PASSWORD (both from .env),
// in the database DATABASE_URL points to. Run with: npm run admin:reset-password
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

import { PrismaClient, UserRole } from "../lib/generated/prisma/client";
import { readAdminCredentials } from "./admin-credentials";

async function main() {
  const { email, password } = readAdminCredentials();

  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
  const prisma = new PrismaClient({ adapter });

  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, role: true },
    });
    if (!user) throw new Error(`No user with email ${email}. Nothing was changed.`);
    if (user.role !== UserRole.ADMIN) {
      throw new Error(`${email} is not an admin. Nothing was changed.`);
    }

    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: await bcrypt.hash(password, 10),
        // Ends every session opened with the old password.
        sessionVersion: { increment: 1 },
      },
    });
    console.log(`Password updated for ${email}.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
