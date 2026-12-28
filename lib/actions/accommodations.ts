"use server";

import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth/auth";
import { copyImagesToCloudinary } from "@/lib/cloudinary";
import { prisma } from "@/lib/db/prisma";
import { getValidationMessage } from "@/lib/validation-message";
import {
  accommodationFormSchema,
  type AccommodationFormInput,
} from "@/lib/validations/resort";
import { recalcResortPriceFrom } from "@/lib/actions/resorts";
import { resolveAccommodationTranslations } from "@/lib/translate";

async function canManageResorts() {
  const session = await auth();
  return session?.user?.role === "ADMIN";
}

export async function createAccommodation(
  resortId: string,
  input: AccommodationFormInput
) {
  if (!(await canManageResorts())) {
    return { ok: false as const, error: "Зөвшөөрөлгүй байна." };
  }
  const parsed = accommodationFormSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: await getValidationMessage(parsed.error) };
  }

  const { imageUrls, ...accommodationData } = parsed.data;
  const [translations, images] = await Promise.all([
    resolveAccommodationTranslations(accommodationData),
    copyImagesToCloudinary(imageUrls),
  ]);

  await prisma.accommodation.create({
    data: {
      resortId,
      ...accommodationData,
      ...translations,
      images: images.urls,
    },
  });
  await recalcResortPriceFrom(resortId);

  revalidatePath(`/admin/resorts/${resortId}/edit`);
  return {
    ok: true as const,
    imagesNotCopied: images.failed,
    translated:
      !!(translations.nameEn && translations.nameZh) &&
      (accommodationData.facilities.length === 0 ||
        (translations.facilitiesEn.length > 0 && translations.facilitiesZh.length > 0)),
  };
}

export async function deleteAccommodation(resortId: string, accommodationId: string) {
  if (!(await canManageResorts())) {
    return { ok: false as const, error: "Зөвшөөрөлгүй байна." };
  }

  await prisma.accommodation.delete({ where: { id: accommodationId } });
  await recalcResortPriceFrom(resortId);

  revalidatePath(`/admin/resorts/${resortId}/edit`);
  return { ok: true as const };
}
