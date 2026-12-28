import { getTranslations } from "next-intl/server";
import type { ZodError } from "zod";

/** The first problem as text in the visitor's language. */
export async function getValidationMessage(error: ZodError) {
  const t = await getTranslations("Validation");
  const message = error.issues[0]?.message ?? "";
  // Our schemas use translation keys; other messages come from Zod itself.
  return /^\w+$/.test(message) && t.has(message) ? t(message) : t("invalidData");
}
