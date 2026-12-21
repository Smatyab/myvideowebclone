"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, Span } from "@/components/ui-elements/index";
import type { LottiePlaybackStats } from "@/interface/iLottieJson";

interface LottieFrameRateMeterProps {
  targetFps?: number;
  stats?: LottiePlaybackStats | null;
  className?: string;
}

interface SyncDetail extends LottiePlaybackStats {
  exactFrame?: number;
}

const RULER_TICKS = 24;

function formatTimecode(seconds: number, fps: number): string {
  const safeFps = fps > 0 ? fps : 30;
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const frames = Math.floor((seconds % 1) * safeFps);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
}

const LottieFrameRateMeter: React.FC<LottieFrameRateMeterProps> = ({
  targetFps,
  stats,
  className = "",
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const playheadRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const timecodeRef = useRef<HTMLSpanElement | null>(null);
  const durationRef = useRef<HTMLSpanElement | null>(null);
  const frameTextRef = useRef<HTMLSpanElement | null>(null);
  const isDraggingRef = useRef(false);

  const [meta, setMeta] = useState(() => ({
    targetFps: stats?.targetFps ?? targetFps ?? 30,
    totalFrames: stats?.totalFrames ?? 0,
    isPlaying: stats?.isPlaying ?? false,
  }));

  const metaRef = useRef(meta);
  metaRef.current = meta;

  useEffect(() => {
    const handleSync = (e: Event) => {
      if (isDraggingRef.current) return;
      const detail = (e as CustomEvent<SyncDetail>).detail;
      if (!detail || detail.totalFrames <= 0) return;

      const rawFps =
        typeof detail.targetFps === "number" && detail.targetFps > 0
          ? detail.targetFps
          : typeof targetFps === "number" && targetFps > 0
            ? targetFps
            : 30;

      const exact = detail.exactFrame ?? detail.currentFrame;
      const pct = Math.min(100, Math.max(0, (exact / detail.totalFrames) * 100));
      const pctStr = `${pct.toFixed(3)}%`;

      if (playheadRef.current) {
        playheadRef.current.style.left = pctStr;
      }
      if (progressFillRef.current) {
        progressFillRef.current.style.width = pctStr;
      }

      const clampedFrame = Math.min(
        detail.totalFrames,
        Math.max(0, detail.currentFrame),
      );
      if (timecodeRef.current) {
        timecodeRef.current.textContent = formatTimecode(
          clampedFrame / rawFps,
          rawFps,
        );
      }
      if (durationRef.current) {
        durationRef.current.textContent = `/ ${formatTimecode(
          detail.totalFrames / rawFps,
          rawFps,
        )}`;
      }
      if (frameTextRef.current) {
        frameTextRef.current.textContent = `F${clampedFrame}/${detail.totalFrames}`;
      }

      setMeta((prev) => {
        if (
          prev.targetFps === detail.targetFps &&
          prev.totalFrames === detail.totalFrames &&
          prev.isPlaying === detail.isPlaying
        ) {
          return prev;
        }
        return {
          targetFps: detail.targetFps,
          totalFrames: detail.totalFrames,
          isPlaying: detail.isPlaying,
        };
      });
    };

    window.addEventListener("lottie-playback-sync", handleSync);
    return () => {
      window.removeEventListener("lottie-playback-sync", handleSync);
    };
  }, [targetFps]);

  const rawFps =
    typeof meta.targetFps === "number" && meta.targetFps > 0
      ? meta.targetFps
      : typeof targetFps === "number" && targetFps > 0
        ? targetFps
        : 30;

  const fps = Math.round(rawFps * 100) / 100;

  const seekToClientX = (clientX: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;

    const percentage = Math.max(
      0,
      Math.min(1, (clientX - rect.left) / rect.width),
    );
    const pctStr = `${(percentage * 100).toFixed(3)}%`;

    if (playheadRef.current) {
      playheadRef.current.style.left = pctStr;
    }
    if (progressFillRef.current) {
      progressFillRef.current.style.width = pctStr;
    }

    const totalFrames = metaRef.current.totalFrames;
    const activeFps =
      metaRef.current.targetFps > 0
        ? metaRef.current.targetFps
        : typeof targetFps === "number" && targetFps > 0
          ? targetFps
          : 30;

    if (totalFrames > 0) {
      const targetFrame = Math.round(totalFrames * percentage);
      if (timecodeRef.current) {
        timecodeRef.current.textContent = formatTimecode(
          targetFrame / activeFps,
          activeFps,
        );
      }
      if (frameTextRef.current) {
        frameTextRef.current.textContent = `F${targetFrame}/${totalFrames}`;
      }
    }

    window.dispatchEvent(
      new CustomEvent("lottie-playback-seek", {
        detail: { percentage, phase: "scrub" },
      }),
    );
  };

  const endSeek = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    window.dispatchEvent(
      new CustomEvent("lottie-playback-seek", {
        detail: { percentage: 0, phase: "end" },
      }),
    );
  };

  useEffect(() => {
    const handleWindowPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      e.preventDefault();
      seekToClientX(e.clientX);
    };

    const handleWindowPointerUp = () => {
      if (!isDraggingRef.current) return;
      endSeek();
    };

    window.addEventListener("pointermove", handleWindowPointerMove);
    window.addEventListener("pointerup", handleWindowPointerUp);
    window.addEventListener("pointercancel", handleWindowPointerUp);
    return () => {
      window.removeEventListener("pointermove", handleWindowPointerMove);
      window.removeEventListener("pointerup", handleWindowPointerUp);
      window.removeEventListener("pointercancel", handleWindowPointerUp);
    };
  }, [targetFps]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    isDraggingRef.current = true;
    seekToClientX(e.clientX);
  };

  return (
    <Box
      className={`w-full rounded-2xl bg-white border border-slate-200/90 px-3 py-2.5 shadow-sm select-none ${className}`}
      aria-label="Timeline animator"
    >
      {/* Top editor bar: Timecode + dynamic FPS badge */}
      <Box className="flex items-center justify-between gap-2 mb-2">
        <Box className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${meta.isPlaying ? "bg-rose-500 animate-pulse" : "bg-slate-400"
              }`}
          />
          <span
            ref={timecodeRef}
            className="text-[11px] font-semibold tabular-nums text-slate-700"
          >
            00:00:00
          </span>
          <span
            ref={durationRef}
            className="text-[10px] font-medium tabular-nums text-slate-400"
          >
            / 00:00:00
          </span>
        </Box>

        <Box className="flex items-center gap-1.5">
          <span
            ref={frameTextRef}
            className="text-[10px] font-medium tabular-nums text-slate-400"
          >
            F0
          </span>
          <Span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200/80 px-2 py-0.5 text-[10px] font-bold tracking-wide text-rose-600 tabular-nums">
            {fps} FPS
          </Span>
        </Box>
      </Box>

      {/* Interactive ruler + Canva-style clip track + two-way playhead */}
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        className="cursor-pointer touch-none group"
        role="slider"
        aria-label="Seek animation timeline"
        aria-valuemin={0}
        aria-valuemax={meta.totalFrames || 100}
      >
        {/* Ruler ticks */}
        <Box className="relative h-2.5 flex items-end justify-between px-0.5 mb-1">
          {Array.from({ length: RULER_TICKS + 1 }).map((_, idx) => {
            const isMajor = idx % 4 === 0;
            return (
              <span
                key={idx}
                className={`w-px ${isMajor ? "h-2 bg-slate-300" : "h-1 bg-slate-200"
                  }`}
              />
            );
          })}
        </Box>

        {/* Clip track + playhead */}
        <div className="relative h-8 w-full rounded-lg bg-slate-100 border border-slate-200/80 overflow-visible">
          <Box className="relative h-full w-full rounded-lg overflow-hidden bg-gradient-to-r from-rose-50 via-pink-50 to-indigo-50">
            <Box
              className="absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent, transparent 11px, rgba(244, 63, 94, 0.16) 11px, rgba(244, 63, 94, 0.16) 12px)",
              }}
            />

            <div
              ref={progressFillRef}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-rose-500/20 to-pink-500/25"
            />

            <Box className="relative z-[1] h-full flex items-center px-2.5">
              <Span className="text-[10px] font-semibold tracking-wide text-rose-700/80 truncate">
                Video Scene · {fps} fps
              </Span>
            </Box>
          </Box>

          <div
            ref={playheadRef}
            onPointerDown={handlePointerDown}
            className="absolute inset-y-0 z-20 w-5 -translate-x-1/2 flex items-center justify-center cursor-grab active:cursor-grabbing"
          >
            <span className="h-full w-0.5 bg-rose-500" />
            <span className="absolute h-2.5 w-2.5 rounded-full bg-rose-500 shadow-sm border border-white transition-transform group-hover:scale-125" />
          </div>
        </div>
      </div>
    </Box>
  );
};

export default LottieFrameRateMeter;
