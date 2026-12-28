import NextAuth, { CredentialsSignin, type NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { z } from "zod";

import { prisma } from "@/lib/db/prisma";
import { emailSchema } from "@/lib/validations/auth";
import {
  RATE_LIMITS,
  clearRateLimit,
  consumeRateLimit,
  getClientIp,
} from "@/lib/rate-limit";

class RateLimitedSignin extends CredentialsSignin {
  code = "rate_limited";
}

const credentialsSchema = z.object({
  email: emailSchema,
  password: z.string().min(6),
});

const providers: NextAuthConfig["providers"] = [
  Credentials({
    name: "credentials",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Нууц үг", type: "password" },
    },
    authorize: async (credentials, request) => {
      const parsed = credentialsSchema.safeParse(credentials);
      if (!parsed.success) return null;

      const ip = getClientIp(request.headers);
      const accountKey = `${parsed.data.email}|${ip}`;
      const allowed =
        (await consumeRateLimit(RATE_LIMITS.loginIp, ip)) &&
        (await consumeRateLimit(RATE_LIMITS.loginAccount, accountKey));
      if (!allowed) throw new RateLimitedSignin();

      const user = await prisma.user.findUnique({
        where: { email: parsed.data.email },
      });
      if (!user?.password) return null;

      const valid = await bcrypt.compare(parsed.data.password, user.password);
      if (!valid) return null;

      await clearRateLimit(RATE_LIMITS.loginAccount, accountKey);

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
        role: user.role,
      };
    },
  }),
];

if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) {
  providers.push(
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    })
  );
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const dbUser = await prisma.user.update({
          where: { id: user.id as string },
          data: { lastLoginAt: new Date() },
          select: { id: true, role: true, sessionVersion: true },
        });
        token.id = dbUser.id;
        token.role = dbUser.role;
        token.sessionVersion = dbUser.sessionVersion;
        return token;
      }

      // Check the database on every request, so role changes apply at once and
      // a password change (which bumps sessionVersion) ends older sessions.
      if (!token.id) return null;
      const dbUser = await prisma.user.findUnique({
        where: { id: token.id },
        select: { role: true, sessionVersion: true },
      });
      if (!dbUser || dbUser.sessionVersion !== token.sessionVersion) return null;
      token.role = dbUser.role;
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },
});
