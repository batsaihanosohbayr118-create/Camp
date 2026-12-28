import { z } from "zod";

// Messages are keys of "Validation" in messages/*.json.

// Stored in lower case, so "Bat@x.mn" and "bat@x.mn" are the same account.
export const emailSchema = z.string().trim().toLowerCase().email("emailInvalid");

export const registerSchema = z.object({
  firstName: z.string().min(2, "firstNameRequired"),
  lastName: z.string().min(2, "lastNameRequired"),
  email: emailSchema,
  phone: z.string().min(8, "phoneRequired"),
  nationality: z.string().min(2, "nationalityRequired"),
  address: z.string().min(2, "detailsRequired"),
  // Optional: may be left empty.
  allergies: z.string(),
  favoriteFoods: z.string(),
  dietaryRestrictions: z.string(),
  travelInterests: z.string(),
  password: z.string().min(8, "passwordTooShort"),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "passwordRequired"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
  password: z.string().min(8, "passwordTooShort"),
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
