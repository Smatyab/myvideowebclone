"use client";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, ExternalLink } from "lucide-react";
import { Box, Button, Span, Typography } from "@/components/ui-elements/index";

interface ExporterRedirectModalProps {
  open: boolean;
  onClose: () => void;
  draftId: string | null;
}

export default function ExporterRedirectModal({ open, onClose, draftId }: ExporterRedirectModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!open || !draftId || !mounted) return null;

  const handleRedirect = () => {
    window.open(`/exporter/${draftId}`, '_blank');
    onClose();
  };

  return createPortal(
    <Box className="fixed inset-0 z-9999 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <Box className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-gray-150 bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-200">
        <Button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-gray-100 bg-gray-50 p-1.5 text-gray-500 hover:bg-gray-100 transition-colors"
        >
          <X className="h-4 w-4" />
        </Button>

        <Box className="flex flex-col items-center gap-5 text-center pt-2">
          <Box className="rounded-2xl bg-rose-50 p-3.5 text-rose-500">
            <ExternalLink className="h-7 w-7" />
          </Box>

          <Box className="flex flex-col gap-1.5">
            <Typography textSize="text-[18px]" className="font-bold text-gray-800">
              Download Ready!
            </Typography>
            <Typography textSize="text-[13px]" className="text-gray-500 px-2 leading-relaxed">
              Your video invite is ready for download. Please click the button below to open the exporter in a new tab.
            </Typography>
          </Box>

          <Button
            onClick={handleRedirect}
            className="w-full rounded-2xl bg_linear py-3 text-sm font-bold text-white shadow-md hover:scale-[1.01] hover:shadow-lg active:scale-[0.99] transition-all flex items-center justify-center gap-2"
          >
            <Span>Download Video</Span>
          </Button>
        </Box>
      </Box>
    </Box>,
    document.body
  );
}
