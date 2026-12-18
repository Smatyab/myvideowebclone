"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { Box } from "@/components/ui-elements";
import { copyUrlWithFallback } from "@/utils/copyUrlWithFallback";
import { Copy, Share2, X } from "lucide-react";
import {
  FaFacebookF,
  FaWhatsapp,
  FaLinkedinIn,
  FaTelegramPlane,
} from "react-icons/fa";

type SharePlatform = "native" | "facebook" | "whatsapp" | "linkedin" | "telegram" | "copy";

export interface ProductShareFabProps {
  productPageUrl: string;
  videoName: string;
  templateId: string;
  priceLabel: string;
  children?: React.ReactNode;
}

export default function ProductShareFab({
  productPageUrl,
  videoName,
  templateId,
  priceLabel,
  children,
}: ProductShareFabProps): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const shareMessage = useMemo(
    () =>
      `Hi MyVideoInvites\n\n${videoName}\nID: ${templateId}\nPrice: ${priceLabel}\n${productPageUrl}`,
    [videoName, templateId, priceLabel, productPageUrl],
  );

  const generateShareUrl = useCallback(
    (platform: SharePlatform): string => {
      const u = productPageUrl;
      const urls: Record<string, string> = {
        whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}`,
        linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(u)}&title=${encodeURIComponent(videoName)}`,
        telegram: `https://t.me/share/url?url=${encodeURIComponent(u)}&text=${encodeURIComponent(shareMessage)}`,
        copy: u,
      };
      return urls[platform] ?? u;
    },
    [productPageUrl, shareMessage, videoName],
  );

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent): void => {
      if (wrapRef.current?.contains(e.target as Node)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const handleShareClick = (e: React.MouseEvent, platform: SharePlatform): void => {
    if (platform === "copy") {
      e.preventDefault();
      const url = generateShareUrl("copy");
      const done = (): void => {
        toast.success("Link copied to clipboard!");
        setOpen(false);
      };
      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard?.writeText &&
        typeof window !== "undefined" &&
        window.isSecureContext
      ) {
        void navigator.clipboard.writeText(url).then(done).catch(() => {
          if (copyUrlWithFallback(url)) done();
          else toast.error("Unable to copy link");
        });
        return;
      }
      if (copyUrlWithFallback(url)) done();
      else toast.error("Unable to copy link");
      return;
    }
    if (platform === "native") {
      e.preventDefault();
      void (async (): Promise<void> => {
        try {
          if (!navigator.share) return;
          await navigator.share({
            title: videoName,
            text: shareMessage,
            url: productPageUrl,
          });
          setOpen(false);
        } catch (err) {
          if ((err as { name?: string })?.name === "AbortError") return;
        }
      })();
      return;
    }
    e.preventDefault();
    const url = generateShareUrl(platform);
    setOpen(false);
    window.open(url, '_blank');
  };

  const canNativeShare =
    typeof navigator !== "undefined" && typeof navigator.share === "function";

  const shareOptions: { platform: SharePlatform; icon: React.ReactNode }[] = useMemo(
    () => [
      ...(canNativeShare
        ? [
          {
            platform: "native" as const,
            icon: <Share2 className="h-[22px] w-[22px] text-rose-600" strokeWidth={2.25} />,
          },
        ]
        : []),
      {
        platform: "facebook",
        icon: <FaFacebookF className="h-[22px] w-[22px] text-[#1877F2]" />,
      },
      {
        platform: "whatsapp",
        icon: <FaWhatsapp className="h-[22px] w-[22px] text-[#25D366]" />,
      },
      {
        platform: "linkedin",
        icon: <FaLinkedinIn className="h-[22px] w-[22px] text-[#0A66C2]" />,
      },
      {
        platform: "telegram",
        icon: <FaTelegramPlane className="h-[22px] w-[22px] text-[#26A5E4]" />,
      },
      {
        platform: "copy",
        icon: <Copy className="h-[22px] w-[22px] text-gray-700" strokeWidth={2.25} />,
      },
    ],
    [canNativeShare],
  );

  return (
    <Box
      ref={wrapRef}
      className="absolute bottom-0 right-0 z-[5] flex items-center gap-1.5"
    >
      {children}

      <button
        type="button"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white border border-gray-200 shadow-md hover:shadow-lg hover:bg-neutral-50 text-slate-800 hover:text-pink-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 transition-all active:scale-90 cursor-pointer"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((v) => !v);
          }
        }}
        aria-expanded={open}
        aria-label={open ? "Close share menu" : "Open share menu"}
      >
        {open ? (
          <X className="h-5 w-5 text-slate-800" strokeWidth={2.25} />
        ) : (
          <Share2 className="h-4.5 w-4.5" strokeWidth={2.25} />
        )}
      </button>

      {open ? (
        <Box className="absolute top-full right-0 z-[70] mt-2 flex max-h-[min(70vh,22rem)] flex-col gap-2 overflow-y-auto rounded-2xl bg-white p-2 shadow-lg ring-1 ring-black/5">
          {shareOptions.map(({ platform, icon }) => (
            <button
              key={platform}
              type="button"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-50 transition hover:bg-rose-50"
              aria-label={platform === "copy" ? "Copy link" : `Share on ${platform}`}
              onClick={(e) => handleShareClick(e, platform)}
            >
              {icon}
            </button>
          ))}
        </Box>
      ) : null}
    </Box>
  );
}
