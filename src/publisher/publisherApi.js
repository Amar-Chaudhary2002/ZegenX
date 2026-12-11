import { IMAGE_TYPES, MAX_DRAFT_BYTES, MAX_HERO_BYTES } from "./draft";

const ENDPOINT = "/.netlify/functions/blog-publisher";

export async function request(options, search = "") {
  let response;
  let data;
  try {
    response = await fetch(ENDPOINT + search, options);
    if (!response.headers.get("content-type")?.includes("application/json")) throw new Error();
    data = await response.json();
  } catch {
    const error = new Error("The dashboard could not confirm the request. Check the audit log before retrying.");
    error.unconfirmed = true;
    throw error;
  }
  if (!response.ok) {
    const error = new Error([data.error || "The request could not be completed.", data.auditWarning].filter(Boolean).join(" "));
    error.status = response.status;
    error.unconfirmed = data.unconfirmed;
    throw error;
  }
  return data;
}

export function submitDraft(draft, hero) {
  const body = JSON.stringify(draft);
  if (new Blob([body]).size > MAX_DRAFT_BYTES) throw new Error("The article exceeds the dashboard's text limit.");
  const upload = new FormData();
  upload.set("draft", body);
  if (hero) upload.set("hero", hero);
  return request({ method: "POST", body: upload });
}

export async function prepareImage(file) {
  if (!Object.hasOwn(IMAGE_TYPES, file.type)) throw new Error("Choose a PNG, JPEG, WebP, GIF or AVIF image.");
  if (!file.size) throw new Error("The image is empty.");
  if (file.size <= MAX_HERO_BYTES) return file;
  if (!["image/png", "image/jpeg"].includes(file.type) || file.size > 25 * 1024 * 1024) {
    throw new Error("Choose an image under 4 MiB. PNG and JPEG files up to 25 MiB can be resized here.");
  }
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 2200 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const webp = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.86));
    if (!webp || webp.type !== "image/webp" || webp.size > MAX_HERO_BYTES) {
      throw new Error("This image could not fit within the upload limit. Choose a smaller image.");
    }
    return new File([webp], file.name.replace(/\.[^.]+$/, "") + ".webp", { type: "image/webp" });
  } finally {
    bitmap.close();
  }
}
