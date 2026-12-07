// Turns a camera frame or a picked/pasted file into the payload the scan uses:
// { preview (data URL), base64, mimeType, name }.
// Photos are downscaled to JPEG so the request stays well under hosting body limits.
export const MAX_SIDE = 1600;
export const JPEG_QUALITY = 0.85;

export function isImageFile(file) {
  return Boolean(file && typeof file.type === "string" && file.type.startsWith("image/"));
}

export function fitWithin(w, h, max = MAX_SIDE) {
  const scale = Math.min(1, max / Math.max(w, h));
  return { width: Math.max(1, Math.round(w * scale)), height: Math.max(1, Math.round(h * scale)) };
}

function readAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(new Error("Could not read that file."));
    r.readAsDataURL(file);
  });
}

export async function fileToPayload(file, name) {
  const label = name || file.name || "garden-photo.jpg";
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const { width, height } = fitWithin(bitmap.width, bitmap.height);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").drawImage(bitmap, 0, 0, width, height);
    bitmap.close?.();
    const dataUrl = canvas.toDataURL("image/jpeg", JPEG_QUALITY);
    return { preview: dataUrl, base64: dataUrl.split(",")[1], mimeType: "image/jpeg", name: label };
  } catch {
    // Browser can't decode it (e.g. HEIC on desktop): send as-is only if it is a small, common type.
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 3 * 1024 * 1024) {
      throw new Error("That photo format isn't supported. Please use a JPG, PNG or WEBP image.");
    }
    const dataUrl = await readAsDataURL(file);
    return { preview: dataUrl, base64: dataUrl.split(",")[1], mimeType: file.type, name: label };
  }
}

export function cameraErrorMessage(err) {
  switch (err?.name) {
    case "NotAllowedError":
    case "SecurityError":
      return "Camera access was blocked. Allow it in your browser settings, or choose “Upload a saved photo”.";
    case "NotFoundError":
    case "OverconstrainedError":
      return "No camera was found on this device. Choose “Upload a saved photo” instead.";
    case "NotReadableError":
      return "The camera is being used by another app. Close it and try again.";
    default:
      return "Couldn’t start the camera. Choose “Upload a saved photo” instead.";
  }
}
