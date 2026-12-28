"use server";

import { auth } from "@/lib/auth/auth";
import { uploadToCloudinary } from "@/lib/cloudinary";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") return null;
  return session;
}

export async function uploadImage(
  formData: FormData
): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  const session = await requireAdmin();
  if (!session) return { ok: false, error: "Зөвшөөрөлгүй байна." };

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return { ok: false, error: "Файл олдсонгүй." };
  }
  if (!file.type.startsWith("image/")) {
    return { ok: false, error: "Зөвхөн зургийн файл оруулна уу." };
  }
  if (file.size > MAX_FILE_SIZE) {
    return { ok: false, error: "Файлын хэмжээ 10MB-с хэтэрсэн байна." };
  }

  const result = await uploadToCloudinary(file);
  if (result.ok) return result;
  return {
    ok: false,
    error: {
      NOT_CONFIGURED: "Зураг байршуулах үйлчилгээ тохируулагдаагүй байна.",
      REJECTED: "Зураг байршуулахад алдаа гарлаа.",
      NETWORK: "Сүлжээний алдаа гарлаа.",
    }[result.reason],
  };
}
