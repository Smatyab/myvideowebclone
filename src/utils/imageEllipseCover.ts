const MAX_EDGE = 2048;

/**
 * Scales image with "cover" inside an axis-aligned ellipse (rx=W/2, ry=H/2), outputs PNG.
 * Matches typical Lottie oval masks when W×H equals the image layer's box.
 */
export function applyEllipseCoverCrop(
  dataUrl: string,
  outW: number,
  outH: number,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = (): void => {
      let W = Math.max(2, Math.round(outW));
      let H = Math.max(2, Math.round(outH));
      const maxEdge = Math.max(W, H);
      if (maxEdge > MAX_EDGE) {
        const s = MAX_EDGE / maxEdge;
        W = Math.max(2, Math.round(W * s));
        H = Math.max(2, Math.round(H * s));
      }

      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas not available"));
        return;
      }

      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (iw < 1 || ih < 1) {
        reject(new Error("Invalid image size"));
        return;
      }

      const scale = Math.max(W / iw, H / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const ox = (W - dw) / 2;
      const oy = (H - dh) / 2;

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(W / 2, H / 2, W / 2, H / 2, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, ox, oy, dw, dh);
      ctx.restore();

      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = (): void => reject(new Error("Failed to decode image"));
    img.src = dataUrl;
  });
}

/**
 * Fits image inside W×H with object-fit: contain; letterboxing is transparent. PNG output.
 * Used for caricature (`isShape` "0") so the full figure fits the Lottie image box without oval clipping.
 */
export function applyRectContainCrop(
  dataUrl: string,
  outW: number,
  outH: number,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = (): void => {
      let W = Math.max(2, Math.round(outW));
      let H = Math.max(2, Math.round(outH));
      const maxEdge = Math.max(W, H);
      if (maxEdge > MAX_EDGE) {
        const s = MAX_EDGE / maxEdge;
        W = Math.max(2, Math.round(W * s));
        H = Math.max(2, Math.round(H * s));
      }

      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas not available"));
        return;
      }

      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (iw < 1 || ih < 1) {
        reject(new Error("Invalid image size"));
        return;
      }

      const scale = Math.min(W / iw, H / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const ox = (W - dw) / 2;
      const oy = (H - dh) / 2;
      ctx.drawImage(img, ox, oy, dw, dh);

      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = (): void => reject(new Error("Failed to decode image"));
    img.src = dataUrl;
  });
}
