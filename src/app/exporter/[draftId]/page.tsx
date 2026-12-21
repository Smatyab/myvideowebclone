"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Box, Button, Typography } from "@/components/ui-elements/index";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import api from "@/services/api";
import { parseLottieZip, applyModifications } from "@/interface/lottieService";
import { buildEditableLayersForTemplate } from "@/components/productPage/buildEditableLayersForTemplate";
import { exportLottieToVideo } from "@/exporter/videoService";
import type { VideoResolution } from "@/exporter/video-utils";
import { useAuth } from "@/components/authentication/AuthContext";
import toast from "react-hot-toast";
import ResolutionSelectModal from "@/components/productPage/ResolutionSelectModal";

async function urlToFile(url: string, filename = "audio.mp3") {
  const res = await fetch(url);
  const blob = await res.blob();
  return new File([blob], filename, { type: blob.type });
}

export default function ExporterPage() {
  const params = useParams();
  const draftId = params?.draftId as string;
  const router = useRouter();
  const { user, userLoading } = useAuth();

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [template, setTemplate] = useState<any>(null);
  const [draftData, setDraftData] = useState<any>(null);
  const [previewData, setPreviewData] = useState<any>(null);
  const [zipAudioUrl, setZipAudioUrl] = useState<string | null>(null);

  // Export states
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [isExportSuccess, setIsExportSuccess] = useState(false);
  const exportCancelRef = useRef<{ cancelled: boolean } | null>(null);

  // Fetch draft and template, then load source data
  useEffect(() => {
    let isMounted = true;

    async function loadDataAndSetup() {
      if (!draftId) return;

      if (typeof window !== "undefined" && !('VideoEncoder' in window)) {
        if (isMounted) {
          setError("WebCodecs (VideoEncoder) is not supported. Please use a secure connection (HTTPS or localhost) and a compatible browser.");
          setIsLoading(false);
        }
        return;
      }

      try {
        // 1. Fetch draft details
        const draftRes = await api.getDraftDetail({ draft_id: draftId });
        if (!draftRes || !draftRes.success) {
          if (isMounted) {
            setError("Draft not found or could not be loaded.");
            setIsLoading(false);
          }
          return;
        }

        const content = draftRes.data?.content || draftRes.content;
        if (!content) {
          if (isMounted) {
            setError("Draft data content is missing.");
            setIsLoading(false);
          }
          return;
        }

        const draft = typeof content === "string" ? JSON.parse(content) : content;
        if (isMounted) {
          setDraftData(draft);
        }

        // 2. Fetch template details
        const slug = draft.stringId || draft.string_id;
        if (!slug) {
          if (isMounted) {
            setError("Template reference missing in draft.");
            setIsLoading(false);
          }
          return;
        }

        const templateRes = await api.getTemplate({ slug });
        if (!templateRes || !templateRes.success) {
          if (isMounted) {
            setError("Failed to load template configuration.");
            setIsLoading(false);
          }
          return;
        }

        if (isMounted) {
          setTemplate(templateRes.data);
        }

        // 3. Load Zip and Parse Lottie
        const zipUrl = templateRes.data?.data?.zip_url;
        if (!zipUrl) {
          if (isMounted) {
            setError("Template asset URL is missing.");
            setIsLoading(false);
          }
          return;
        }

        const zipRes = await fetch(zipUrl);
        if (!zipRes.ok) throw new Error("Failed to download template asset");
        const zipBlob = await zipRes.blob();
        const zipFile = new File([zipBlob], "template.zip", { type: "application/zip" });

        const { lottieData, audioUrl } = await parseLottieZip(zipFile);
        if (isMounted) {
          setZipAudioUrl(audioUrl ?? null);
        }

        // 4. Restore layers modifications
        const baseLayers = buildEditableLayersForTemplate(lottieData, templateRes.data?.data);
        const restoredLayers = baseLayers.map((layer) => {
          if (layer.type === "text") {
            const saved = Array.isArray(draft.textLayers)
              ? draft.textLayers.find((t: any) => t.id === layer.id)
              : undefined;
            return saved ? { ...layer, value: saved.value } : layer;
          }
          if (layer.type === "image") {
            const saved = Array.isArray(draft.imageLayers)
              ? draft.imageLayers.find((img: any) => img.id === layer.id)
              : undefined;
            return saved &&
              typeof saved.value === "string" &&
              saved.value.length > 0 &&
              !saved.value.startsWith("blob:")
              ? { ...layer, value: saved.value }
              : layer;
          }
          return layer;
        });

        // 5. Generate Preview JSON Data
        const finalPreview = applyModifications(lottieData, restoredLayers);
        if (isMounted) {
          setPreviewData(finalPreview);
          setIsLoading(false);
        }

      } catch (err: any) {
        // console.error("Exporter loading error:", err);
        if (isMounted) {
          setError(err.message || "An unexpected error occurred while preparing export.");
          setIsLoading(false);
        }
      }
    }

    loadDataAndSetup();

    return () => {
      isMounted = false;
    };
  }, [draftId]);

  const handleStartExport = async (videoRes: VideoResolution) => {
    if (!previewData || isExporting) return;

    setIsExporting(true);
    setExportProgress(0);
    setIsExportSuccess(false);
    exportCancelRef.current = { cancelled: false };

    try {
      let audioToUse: File | null = null;
      if (draftData?.audio) {
        audioToUse = await urlToFile(draftData.audio, "custom_audio.mp3");
      } else if (zipAudioUrl) {
        audioToUse = await urlToFile(zipAudioUrl);
      }

      await exportLottieToVideo(
        previewData,
        audioToUse,
        videoRes,
        exportCancelRef.current,
        (progress) => {
          setExportProgress(progress);
        }
      );

      if (exportCancelRef.current?.cancelled) {
        toast.error("Export cancelled");
      } else {
        setIsExportSuccess(true);
        toast.success("Video exported successfully! 🎉");
      }
    } catch (err: any) {
      // console.error("Video export failed:", err);
      toast.error(err.message || "Video export failed. Please try again.");
    } finally {
      setIsExporting(false);
      exportCancelRef.current = null;
    }
  };

  const handleCancelExport = () => {
    if (exportCancelRef.current) {
      exportCancelRef.current.cancelled = true;
    }
    setIsExporting(false);
    setExportProgress(0);
  };

  if (isLoading) {
    return (
      <Box className="min-h-screen flex items-center justify-center bg-gray-50">
        <Box className="flex flex-col items-center gap-3">
          <Box className="h-10 w-10 rounded-full border-4 border-gray-200 border-t-rose-500 animate-spin" />
          <Typography className="text-sm text-gray-500 font-medium">Loading download options...</Typography>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Box className="w-full max-w-md bg-white rounded-3xl p-6 border border-gray-150 shadow-xl text-center flex flex-col items-center gap-4">
          <AlertTriangle className="h-12 w-12 text-amber-500" />
          <Typography className="font-bold text-lg text-gray-800">Failed to Load Exporter</Typography>
          <Typography className="text-sm text-gray-500">{error}</Typography>
          <Button
            onClick={() => router.push(`/draft/${draftId}`)}
            className="w-full mt-2 rounded-2xl bg_linear py-3 text-sm font-bold text-white shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all"
          >
            Go Back to Editor
          </Button>
        </Box>
      </Box>
    );
  }

  if (isExportSuccess) {
    return (
      <Box className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Box className="w-full max-w-md bg-white rounded-3xl p-6 border border-gray-150 shadow-xl text-center flex flex-col items-center gap-5 animate-in fade-in zoom-in-95 duration-200">
          <Box className="rounded-full bg-emerald-50 p-3 text-emerald-500">
            <CheckCircle2 className="h-12 w-12" />
          </Box>
          <Box className="flex flex-col gap-1.5">
            <Typography className="font-bold text-xl text-gray-800">Export Complete!</Typography>
            <Typography className="text-sm text-gray-500">
              Your video invite has been successfully rendered and downloaded to your device.
            </Typography>
          </Box>
          <Box className="flex flex-col gap-3 w-full mt-2">
            <Button
              onClick={() => setIsExportSuccess(false)}
              className="w-full rounded-2xl bg-gray-100 hover:bg-gray-200 py-3 text-sm font-semibold text-gray-700 transition-all"
            >
              Export Again
            </Button>
            <Button
              onClick={() => router.push(`/draft/${draftId}`)}
              className="w-full rounded-2xl bg_linear py-3 text-sm font-bold text-white shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all"
            >
              Back to Editor
            </Button>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box className="min-h-screen bg-gray-100">
      <ResolutionSelectModal
        open={true}
        onClose={() => router.push(`/draft/${draftId}`)}
        onConfirm={handleStartExport}
        width={template?.data?.width}
        height={template?.data?.height}
        isExporting={isExporting}
        exportProgress={exportProgress}
        onCancelExport={handleCancelExport}
      />
    </Box>
  );
}
