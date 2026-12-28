import crypto from "node:crypto";

const FOLDER = "amralt";
const TIMEOUT_MS = 30_000;
const CONCURRENCY = 5;

export type CloudinaryResult =
  | { ok: true; url: string }
  | { ok: false; reason: "NOT_CONFIGURED" | "REJECTED" | "NETWORK" };

function getConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  return cloudName && apiKey && apiSecret ? { cloudName, apiKey, apiSecret } : null;
}

/** Uploads a file, or a public image link that Cloudinary downloads itself. */
export async function uploadToCloudinary(file: File | string): Promise<CloudinaryResult> {
  const config = getConfig();
  if (!config) return { ok: false, reason: "NOT_CONFIGURED" };

  const timestamp = Math.round(Date.now() / 1000);
  const signature = crypto
    .createHash("sha1")
    .update(`folder=${FOLDER}&timestamp=${timestamp}${config.apiSecret}`)
    .digest("hex");

  const form = new FormData();
  form.append("file", file);
  form.append("api_key", config.apiKey);
  form.append("timestamp", String(timestamp));
  form.append("folder", FOLDER);
  form.append("signature", signature);

  try {
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`,
      { method: "POST", body: form, signal: AbortSignal.timeout(TIMEOUT_MS) }
    );
    if (!res.ok) return { ok: false, reason: "REJECTED" };
    const data: { secure_url?: string } = await res.json();
    return data.secure_url
      ? { ok: true, url: data.secure_url }
      : { ok: false, reason: "REJECTED" };
  } catch {
    return { ok: false, reason: "NETWORK" };
  }
}

function isOwnImage(url: string) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  return !!cloudName && url.startsWith(`https://res.cloudinary.com/${cloudName}/`);
}

/**
 * Copies images hosted on other sites to our Cloudinary, so they keep working
 * if the other site removes them. A link that can't be copied is kept as it was
 * and counted in `failed`. The order of the images doesn't change.
 */
export async function copyImagesToCloudinary(urls: string[]) {
  const result = [...urls];
  const pending = urls.flatMap((url, index) => (isOwnImage(url) ? [] : [index]));
  let failed = 0;

  async function worker() {
    for (let i = pending.shift(); i !== undefined; i = pending.shift()) {
      const copy = /^https?:\/\//i.test(urls[i])
        ? await uploadToCloudinary(urls[i])
        : null;
      if (copy?.ok) result[i] = copy.url;
      else failed += 1;
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  return { urls: result, failed };
}
