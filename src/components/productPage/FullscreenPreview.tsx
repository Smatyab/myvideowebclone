"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { X } from "lucide-react";
import { Box, Button } from "@/components/ui-elements";
import { createPortal } from "react-dom";
import DownloadActionButton from "@/components/productPage/DownloadActionButton";

const LottiePlayer = dynamic(() => import('../lottie/LottiePlayer'));

interface FullscreenPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  animationData: any;
  audioUrl?: string | null;
  templateId?: string;
  onDownloadRequest?: () => void;
  isExportingVideo?: boolean;
  exportProgress?: number;
}

export default function FullscreenPreview({
  isOpen,
  onClose,
  animationData,
  audioUrl,
  templateId,
  onDownloadRequest,
  isExportingVideo,
  exportProgress,
}: FullscreenPreviewProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    // Lock scroll for iOS + Android
    const scrollY = window.pageYOffset;
    const originalStyle = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
      height: document.body.style.height,
    };

    // Apply lock
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.height = "100%";

    // ESC close
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = originalStyle.overflow;
      document.body.style.position = originalStyle.position;
      document.body.style.top = originalStyle.top;
      document.body.style.width = originalStyle.width;
      document.body.style.height = originalStyle.height;

      window.scrollTo(0, scrollY);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <>
      <Box
        className="
          fixed inset-0 z-[9999]
          flex items-center justify-center
          bg-black/95
          overflow-hidden
          touch-none
          animate-fade-in
        "
      >
        <Box className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none z-10" />

        <Button
          onClick={onClose}
          className="
            absolute z-[10001]
            flex items-center justify-center
            w-10 h-10 rounded-full
            bg-black/40 backdrop-blur-md
            border border-white/20
            text-white
            transition-all
            active:scale-90
            shadow-lg
          "
          style={{
            top: "calc(env(safe-area-inset-top) + 16px)",
            right: "calc(env(safe-area-inset-right) + 16px)",
          }}
          aria-label="Close preview"
        >
          <X size={22} strokeWidth={2.5} />
        </Button>


        <Box
          className="
            relative z-[10000]
            w-full max-w-[420px]
            h-[100dvh]
            flex flex-col items-center justify-center
            animate-slide-up
            pt-safe
          "
        >
          <Box
            className="
              w-full
              flex-1
              min-h-0
              overflow-hidden
              bg-neutral-900
              flex items-center justify-center
              shadow-[0_0_100px_rgba(0,0,0,0.6)]
              sm:rounded-4xl
            "
          >
            <LottiePlayer
              animationData={animationData}
              audioUrl={audioUrl}
              templateId={templateId}
              noFrame={true}
            />
          </Box>

          {/* Download Button in a dark container below the preview */}
          {onDownloadRequest && (
            <Box className="w-full shrink-0 pt-4 pb-8 px-4 flex justify-center z-[10002]">
              <DownloadActionButton
                onClick={onDownloadRequest}
                disabled={!animationData}
                isExportingVideo={!!isExportingVideo}
                exportProgress={exportProgress || 0}
                label="Download HD Video"
                subtitle=""
                isCompact={false}
              />
            </Box>
          )}
        </Box>

        {/* Click Outside Close */}
        <Box
          className="absolute inset-0 -z-10 cursor-pointer"
          onClick={onClose}
        />
      </Box>

      <style jsx global>{`
        html,
        body {
          overscroll-behavior: none;
          -webkit-overflow-scrolling: touch;
        }

        * {
          -webkit-tap-highlight-color: transparent;
        }

        @supports (-webkit-touch-callout: none) {
          .ios-height-fix {
            height: -webkit-fill-available;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            transform: translateY(30px) scale(0.95);
            opacity: 0;
          }
          to {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }

        .animate-slide-up {
          animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </>,
    document.body
  );
}