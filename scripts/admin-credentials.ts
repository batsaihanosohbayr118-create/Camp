const MIN_LENGTH = 12;
// bcrypt ignores everything past 72 bytes.
const MAX_BYTES = 72;
// Was hardcoded in prisma/seed.ts and is still in the git history.
const LEAKED_PASSWORD = "Password123!";

/** Reads ADMIN_EMAIL and ADMIN_PASSWORD from the environment, throwing if either is unusable. */
export function readAdminCredentials() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env first.");
  }
  if (password === LEAKED_PASSWORD) {
    throw new Error("ADMIN_PASSWORD is the old leaked password. Choose a new one.");
  }
  if (password.length < MIN_LENGTH) {
    throw new Error(`ADMIN_PASSWORD must be at least ${MIN_LENGTH} characters.`);
  }
  if (Buffer.byteLength(password) > MAX_BYTES) {
    throw new Error(`ADMIN_PASSWORD must be at most ${MAX_BYTES} bytes.`);
  }

  return { email, password };
}
