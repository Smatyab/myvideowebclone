import type { Area } from "react-easy-crop";

function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", (err) => reject(err));
    if (!url.startsWith("blob:") && !url.startsWith("data:")) {
      image.crossOrigin = "anonymous";
    }
    image.src = url;
  });
}

export type CroppedImageOptions = {
  maxDimension?: number;
  quality?: number;
  mimeType?: "image/jpeg" | "image/png";
};

/**
 * Renders the pixel crop from react-easy-crop to a data URL (optionally downscaled).
 */
export async function getCroppedImageDataUrl(
  imageSrc: string,
  pixelCrop: Area,
  options?: CroppedImageOptions,
): Promise<string> {
  const image = await createImage(imageSrc);
  const maxDim = options?.maxDimension ?? 2048;
  const { width, height, x, y } = pixelCrop;
  const scale = Math.min(1, maxDim / Math.max(width, height));
  const outW = Math.max(1, Math.round(width * scale));
  const outH = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not get canvas context");
  }

  ctx.drawImage(image, x, y, width, height, 0, 0, outW, outH);

  const mime = options?.mimeType ?? "image/jpeg";
  const q = options?.quality ?? 0.92;
  return canvas.toDataURL(mime, mime === "image/jpeg" ? q : undefined);
}
