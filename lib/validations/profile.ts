import { z } from "zod";

export const profileUpdateSchema = z.object({
  firstName: z.string().min(2, "firstNameRequired"),
  lastName: z.string().min(2, "lastNameRequired"),
  phone: z.string().min(8, "phoneRequired"),
  nationality: z.string().min(2, "nationalityRequired"),
  address: z.string().min(2, "detailsRequired"),
  // Optional: may be left empty.
  allergies: z.string(),
  favoriteFoods: z.string(),
  dietaryRestrictions: z.string(),
  travelInterests: z.string(),
});

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;
