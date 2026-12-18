"use client";

import React, { useCallback, useMemo, useState } from "react";
import Cropper, { Area, type Point } from "react-easy-crop";
import "react-easy-crop/react-easy-crop.css";
import toast from "react-hot-toast";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import { Box, Button, Typography } from "@/components/ui-elements/index";
import { getCroppedImageDataUrl } from "@/utils/getCroppedImage";
import {
  applyEllipseCoverCrop,
  applyRectContainCrop,
} from "@/utils/imageEllipseCover";

export type ImageCropModalVariant = "circle" | "oval" | "rect";

type ImageCropModalProps = {
  imageSrc: string;
  title?: string;
  onCancel: () => void;
  onComplete: (dataUrl: string) => void | Promise<void>;
  variant: ImageCropModalVariant;
  aspectRatio: number;
  outputSize?: { w: number; h: number };
  exportMimeType?: "image/jpeg" | "image/png";
};

const MIN_ZOOM = 0.45;
const MAX_ZOOM = 4;

function clampAspect(ratio: number): number {
  if (!Number.isFinite(ratio) || ratio <= 0) return 1;
  return Math.min(2.5, Math.max(0.25, ratio));
}

const ImageCropModal: React.FC<ImageCropModalProps> = ({
  imageSrc,
  title = "Adjust Photo",
  onCancel,
  onComplete,
  variant,
  aspectRatio,
  outputSize,
  exportMimeType = "image/png",
}) => {
  const aspect = useMemo(
    () =>
      variant === "oval" || variant === "rect"
        ? clampAspect(aspectRatio)
        : 1,
    [variant, aspectRatio],
  );

  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [saving, setSaving] = useState(false);

  const onCropComplete = useCallback((_area: Area, pixels: Area) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const cropShape = variant === "circle" ? "round" : "rect";

  /** Library uses `color` + spread box-shadow for outside dim; keep 9999em so overlay isn’t solid black. */
  const cropAreaStyle = useMemo(() => {
    const dim = "rgba(30, 41, 59, 0.45)";
    const base: React.CSSProperties = {
      color: dim,
      boxShadow: "0 0 0 9999em",
      border: "2px solid rgba(244, 63, 94, 0.95)",
    };
    if (variant === "oval") {
      return { ...base, borderRadius: "50%" };
    }
    return base;
  }, [variant]);

  const cropFrameStyle = useMemo((): React.CSSProperties => {
    if (variant === "circle") {
      return { height: 320 };
    }
    return {
      height: "min(520px, 58vh)",
      minHeight: 380,
    };
  }, [variant]);

  const handleDone = async () => {
    if (!croppedAreaPixels) return;
    setSaving(true);
    try {
      let dataUrl = await getCroppedImageDataUrl(imageSrc, croppedAreaPixels, {
        maxDimension: 2048,
        quality: 0.92,
        mimeType: exportMimeType,
      });

      if (variant === "oval" && outputSize) {
        const { w, h } = outputSize;
        if (w > 0 && h > 0) {
          dataUrl = await applyEllipseCoverCrop(dataUrl, w, h);
        }
      } else if (variant === "rect" && outputSize) {
        const { w, h } = outputSize;
        if (w > 0 && h > 0) {
          dataUrl = await applyRectContainCrop(dataUrl, w, h);
        }
      }

      await Promise.resolve(onComplete(dataUrl));
    } catch {
      toast.error("Could not crop this image. Try another file.");
    } finally {
      setSaving(false);
    }
  };

  const cropperKey = `${imageSrc}-${variant}-${aspect}`;

  return (
    <Box
      className="fixed inset-0 z-200 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="image-crop-modal-title"
    >
      <Box className="relative flex w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl max-h-[95vh]">
        <Box className="flex items-center justify-between border-b border-gray-100 px-4 py-3 shrink-0">
          <Typography
            id="image-crop-modal-title"
            className="text-base font-semibold text-gray-900"
          >
            {title}
          </Typography>
          <button
            type="button"
            onClick={onCancel}
            className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
            aria-label="Close"
          >
            <X size={20} strokeWidth={2.25} />
          </button>
        </Box>

        <Box
          className="relative mx-auto w-full shrink-0 bg-[#e8eaed]"
          style={cropFrameStyle}
        >
          <Cropper
            key={cropperKey}
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={aspect}
            minZoom={MIN_ZOOM}
            maxZoom={MAX_ZOOM}
            cropShape={cropShape}
            rotation={0}
            restrictPosition
            showGrid={false}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
            objectFit="contain"
            style={{
              containerStyle: { backgroundColor: "#e8eaed" },
              cropAreaStyle,
            }}
            classes={{}}
            mediaProps={{}}
            cropperProps={{}}
          />
        </Box>

        <Box className="border-t border-gray-100 bg-white px-4 py-4 shrink-0">
          <Box className="mb-4 flex items-center gap-3">
            <ZoomOut size={18} className="shrink-0 text-rose-400" aria-hidden />
            <input
              type="range"
              min={MIN_ZOOM}
              max={MAX_ZOOM}
              step={0.02}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="h-1.5 w-full flex-1 cursor-pointer appearance-none rounded-full bg-rose-100 accent-rose-500 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-rose-500"
              aria-label="Zoom"
            />
            <ZoomIn size={18} className="shrink-0 text-rose-400" aria-hidden />
          </Box>

          <Box className="flex gap-3">
            <Button
              type="button"
              onClick={onCancel}
              disabled={saving}
              className="flex-1 rounded-xl border border-gray-200 bg-white py-3 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={() => void handleDone()}
              disabled={saving || !croppedAreaPixels}
              className="flex-1 rounded-xl bg_linear py-3 text-sm font-bold text-white shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving…" : "Done"}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ImageCropModal;
