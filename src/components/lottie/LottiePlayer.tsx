import { Box,Button } from "@/components/ui-elements/index";
import { LottieJSON, LottiePlaybackStats } from "@/interface/iLottieJson";
import { getLastZipFontCss } from "@/interface/lottieService";
import { setPlayingVideo } from "@/redux/reducer/actionDataReducer";
import {
getTemplateEditorPublicFontCss,
resolveTemplateFontPublicPath,
} from "@/utils/templateEditorFonts";
import lottie,{ AnimationItem } from "lottie-web";
import {
Maximize2,
Pause,
Play,
RotateCcw,
Volume2,
VolumeX,
} from "lucide-react";
import React,{ useEffect,useRef,useState } from "react";
import { useDispatch,useSelector } from "react-redux";

interface LottiePlayerProps {
  animationData: LottieJSON;
  className?: string;
  audioUrl?: string | null;
  templateId?: string;
  noFrame?: boolean;
  onFullscreenClick?: () => void;
  onReady?: () => void;
  onPlaybackStats?: (stats: LottiePlaybackStats) => void;
}

const LottiePlayer: React.FC<LottiePlayerProps> = ({
  animationData,
  className,
  audioUrl,
  templateId = "main-product-video",
  noFrame = false,
  onFullscreenClick,
  onReady,
  onPlaybackStats,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const frameRef = useRef(0);
  const wasPlayingRef = useRef(true);
  const updateTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastAnimationDataRef = useRef<LottieJSON | null>(null);

  const dispatch = useDispatch();
  const playingVideo = useSelector(
    (state: any) => state?.actions?.playingVideo,
  );

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const isDragging = useRef(false);
  const requestRef = useRef<number | null>(null);
  const isPlayingRef = useRef(true);
  const isMutedRef = useRef(true);
  const onPlaybackStatsRef = useRef(onPlaybackStats);
  const lastStatsTimeRef = useRef(0);
  const lastStatsFrameRef = useRef(0);

  useEffect(() => {
    onPlaybackStatsRef.current = onPlaybackStats;
  }, [onPlaybackStats]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  // ---------------- AUDIO HELPERS ----------------
  const getAnimationProgress = () => {
    const animation = animationRef.current;
    if (!animation || animation.totalFrames === 0) return 0;
    return Math.max(
      0,
      Math.min(1, animation.currentFrame / animation.totalFrames),
    );
  };

  const syncAudioToAnimation = () => {
    const audio = audioRef.current;
    const animation = animationRef.current;
    if (!audio || !animation) return;
    if (!Number.isFinite(audio.duration) || audio.duration === 0) return;

    const progressRatio = getAnimationProgress();
    audio.currentTime = audio.duration * progressRatio;
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current.load();
    }

    if (!audioUrl) return;

    const audio = new Audio(audioUrl);
    audio.loop = true;
    audio.muted = isMutedRef.current;
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      syncAudioToAnimation();
      audio.muted = isMutedRef.current;
      if (isPlayingRef.current) {
        audio.play().catch(() => {
        });
      }
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    audio.muted = isMutedRef.current;
    if (isPlayingRef.current) {
      audio.play().catch(() => { });
    }

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      try {
        if (typeof audio.pause === "function") {
          audio.pause();
        }
        audio.src = "";
        audio.load();
      } catch (error) {
      }
    };
  }, [audioUrl]);

  useEffect(() => {
    if (!audioRef.current) return;
    const a = audioRef.current;
    try {
      a.muted = isMuted;
      if (isPlaying) {
        syncAudioToAnimation();
        a.play().catch(() => { });
      } else {
        a.pause();
      }
    } catch (error) {
      audioRef.current = null;
    }
  }, [isPlaying, isMuted]);

  useEffect(() => {
    const pauseAll = () => {
      const a = audioRef.current;
      if (a && typeof a.pause === "function") {
        try {
          a.pause();
        } catch (error) {
          audioRef.current = null;
        }
      }
      const anim = animationRef.current;
      if (anim && !anim.isPaused) {
        anim.pause();
      }
      setIsPlaying(false);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        pauseAll();
      }
    };

    const onPageHide = () => pauseAll();

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, []);

  useEffect(() => {
    if (playingVideo !== templateId) {
      const animation = animationRef.current;
      const audio = audioRef.current;

      if (animation && !animation.isPaused) {
        animation.pause();
      }

      if (audio && typeof audio.pause === "function" && !audio.paused) {
        try {
          audio.pause();
        } catch (error) {
          audioRef.current = null;
        }
      }

      if (isPlaying) {
        setIsPlaying(false);
      }
    }
  }, [playingVideo, templateId, isPlaying]);

  const deepSanitize = (obj: any) => {
    if (!obj || typeof obj !== "object") return;
    if (Array.isArray(obj)) {
      obj.forEach(deepSanitize);
    } else {
      if (obj.layers) {
        obj.layers = obj.layers.filter((l: any) => l.ty !== 15);
      }
      Object.values(obj).forEach(deepSanitize);
    }
  };

  const loadAnimation = (data: LottieJSON) => {
    if (!containerRef.current) return;

    // Deeply remove all audio layers (ty: 15) even in precomps
    const sanitizedData = JSON.parse(JSON.stringify(data));
    deepSanitize(sanitizedData);

    if (animationRef.current) {
      animationRef.current.destroy();
      animationRef.current = null;
    }

    const animation = lottie.loadAnimation({
      container: containerRef.current,
      // renderer: ' ',
      renderer: "svg",
      loop: true,
      autoplay: false,
      animationData: sanitizedData,
      rendererSettings: {
        preserveAspectRatio: "xMidYMid meet",
        progressiveLoad: false, // Set to false for better stability
        className: "lottie-svg-root",
      },
    });

    if ((animation as any).audioController) {
      const controller = (animation as any).audioController;
      const originalPause = controller.pause?.bind(controller);
      if (originalPause) {
        controller.pause = () => {
          try {
            originalPause();
          } catch (e) {
            /* ignore */
          }
        };
      }
    }

    animationRef.current = animation;
    lastAnimationDataRef.current = data;

    animation.addEventListener("DOMLoaded", () => {
      const injectFontsIntoSvg = () => {
        let fontCss = getLastZipFontCss();

        if (data.fonts && data.fonts.list) {
          for (const fontDef of data.fonts.list) {
            const namesToRegister = new Set<string>();
            if (fontDef.fName) namesToRegister.add(fontDef.fName);
            if (fontDef.fFamily) namesToRegister.add(fontDef.fFamily);

            for (const familyName of namesToRegister) {
              // Priority 1: Use fPath if it's already a valid URL (blob or public)
              const directPath = fontDef.fPath;
              if (
                directPath &&
                (directPath.startsWith("blob:") ||
                  directPath.startsWith("/") ||
                  directPath.startsWith("http"))
              ) {
                const css = `@font-face { font-family: '${familyName}'; src: url('${directPath}') format('truetype'); font-display: swap; }`;
                if (!fontCss.includes(css)) {
                  fontCss += "\n" + css;
                }
              } else {
                // Priority 2: Try to resolve from our font mapping system
                const publicPath = resolveTemplateFontPublicPath(familyName);
                if (publicPath) {
                  const css = `@font-face { font-family: '${familyName}'; src: url('${publicPath}') format('truetype'); font-display: swap; }`;
                  if (!fontCss.includes(css)) {
                    fontCss += "\n" + css;
                  }
                } else {
                  // Priority 3: Fallback to existing logic
                  const css = getTemplateEditorPublicFontCss(familyName);
                  if (css && !fontCss.includes(css)) {
                    fontCss += "\n" + css;
                  }
                }
              }
            }
          }
        }

        if (!fontCss || !containerRef.current) return;
        const svg = containerRef.current.querySelector("svg");
        if (!svg) return;
        let defs = svg.querySelector("defs");
        if (!defs) {
          defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
          svg.insertBefore(defs, svg.firstChild);
        }
        // Remove any previous injected style
        const existing = defs.querySelector("style[data-lottie-fonts]");
        if (existing) existing.remove();
        const styleEl = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "style",
        );
        styleEl.setAttribute("data-lottie-fonts", "1");
        styleEl.textContent = fontCss;
        defs.insertBefore(styleEl, defs.firstChild);

        // Force browser to recalculate layouts and re-shape SVG text elements
        const originalDisplay = svg.style.display;
        svg.style.display = 'none';
        void svg.getBoundingClientRect(); // trigger layout reflow
        svg.style.display = originalDisplay;
      };

      void document.fonts.ready.then(() => {
        injectFontsIntoSvg();
        try {
          animation.resize();
        } catch {
          /* ignore */
        }
        if (frameRef.current > 0) {
          animation.goToAndStop(frameRef.current, true);
          if (wasPlayingRef.current) {
            animation.play();
            setIsPlaying(true);
            if (noFrame) setIsMuted(false);
          } else {
            setIsPlaying(false);
          }
        } else {
          animation.play();
          setIsPlaying(true);
          if (noFrame) setIsMuted(false);
        }
        setProgress(getAnimationProgress() * 100);
        syncAudioToAnimation();
        onReady?.();
      });
    });
  };

  useEffect(() => {
    loadAnimation(animationData);
    return () => {
      animationRef.current?.destroy();
      animationRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!animationRef.current) return;

    if (
      lastAnimationDataRef.current &&
      JSON.stringify(animationData) ===
      JSON.stringify(lastAnimationDataRef.current)
    ) {
      return;
    }

    if (updateTimeoutRef.current) clearTimeout(updateTimeoutRef.current);

    updateTimeoutRef.current = setTimeout(() => {
      const animation = animationRef.current;
      if (!animation) return;

      frameRef.current = animation.currentFrame;
      wasPlayingRef.current = !animation.isPaused;

      loadAnimation(animationData);
      updateTimeoutRef.current = null;
    }, 80);

    return () => {
      if (updateTimeoutRef.current) clearTimeout(updateTimeoutRef.current);
    };
  }, [animationData]);

  const emitPlaybackStats = (
    frame: number,
    totalFrames: number,
    playing: boolean,
    measuredFps = 0,
  ) => {
    if (totalFrames <= 0) return;
    const payload: LottiePlaybackStats = {
      fps: measuredFps,
      targetFps: animationData?.fr || animationRef.current?.frameRate || 30,
      currentFrame: Math.round(frame),
      totalFrames: Math.round(totalFrames),
      isPlaying: playing,
    };
    window.dispatchEvent(
      new CustomEvent("lottie-playback-sync", {
        detail: {
          ...payload,
          exactFrame: frame,
        },
      }),
    );
    if (onPlaybackStatsRef.current) {
      onPlaybackStatsRef.current(payload);
    }
  };

  const animateProgress = () => {
    if (animationRef.current && !isDragging.current) {
      const { currentFrame, totalFrames, isPaused } = animationRef.current;
      setProgress((currentFrame / totalFrames) * 100);
      if (
        containerRef.current &&
        (containerRef.current.offsetWidth > 0 ||
          containerRef.current.offsetHeight > 0)
      ) {
        window.dispatchEvent(
          new CustomEvent("lottie-playback-sync", {
            detail: {
              fps: 0,
              targetFps: animationData?.fr || animationRef.current?.frameRate || 30,
              currentFrame: Math.round(currentFrame),
              exactFrame: currentFrame,
              totalFrames: Math.round(totalFrames),
              isPlaying: !isPaused,
            },
          }),
        );
      }
    }
    requestRef.current = requestAnimationFrame(animateProgress);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animateProgress);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  useEffect(() => {
    const handleExternalSeek = (e: Event) => {
      const detail = (
        e as CustomEvent<{ percentage: number; phase: "scrub" | "end" }>
      ).detail;
      if (!detail || !animationRef.current) return;
      if (
        !containerRef.current ||
        (containerRef.current.offsetWidth === 0 &&
          containerRef.current.offsetHeight === 0)
      ) {
        return;
      }

      if (detail.phase === "scrub") {
        isDragging.current = true;
        const pct = Math.max(0, Math.min(1, detail.percentage));
        const totalFrames = animationRef.current.totalFrames;
        if (totalFrames <= 0) return;

        const targetFrame = totalFrames * pct;
        animationRef.current.goToAndStop(targetFrame, true);
        setProgress(pct * 100);
        syncAudioToAnimation();

        lastStatsTimeRef.current = performance.now();
        lastStatsFrameRef.current = targetFrame;
      } else if (detail.phase === "end") {
        isDragging.current = false;
        if (isPlayingRef.current && animationRef.current) {
          const frame = animationRef.current.currentFrame;
          animationRef.current.goToAndPlay(frame, true);
        }
      }
    };

    window.addEventListener("lottie-playback-seek", handleExternalSeek);
    return () => {
      window.removeEventListener("lottie-playback-seek", handleExternalSeek);
    };
  }, []);

  const scrub = (clientX: number) => {
    if (!animationRef.current || !progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    const totalFrames = animationRef.current.totalFrames;

    const targetFrame = totalFrames * percentage;
    animationRef.current.goToAndStop(targetFrame, true);
    setProgress(percentage * 100);
    syncAudioToAnimation();

    lastStatsTimeRef.current = performance.now();
    lastStatsFrameRef.current = targetFrame;
    emitPlaybackStats(targetFrame, totalFrames, isPlayingRef.current, 0);
  };

  const finishDragging = () => {
    isDragging.current = false;
    if (isPlaying && animationRef.current) {
      const frame = animationRef.current.currentFrame;
      animationRef.current.goToAndPlay(frame, true);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    isDragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scrub(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    e.preventDefault();
    scrub(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    finishDragging();
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    finishDragging();
  };

  // ---------------- CONTROLS ----------------
  const handlePlayPause = () => {
    if (!animationRef.current) return;
    try {
      if (isPlaying) {
        animationRef.current.pause();
        setIsPlaying(false);
        emitPlaybackStats(
          animationRef.current.currentFrame,
          animationRef.current.totalFrames,
          false,
          0,
        );
      } else {
        // Set this video as playing in Redux state
        dispatch(setPlayingVideo(templateId));
        syncAudioToAnimation();
        const frame = animationRef.current.currentFrame || 0;
        animationRef.current.goToAndPlay(frame, true);
        setIsPlaying(true);
        setIsMuted(false);
        emitPlaybackStats(
          frame,
          animationRef.current.totalFrames,
          true,
          0,
        );
      }
    } catch (error) {
      // console.warn("Lottie control error handled:", error);
      setIsPlaying(!isPlaying);
    }
  };

  const handleReset = () => {
    if (!animationRef.current) return;
    animationRef.current.goToAndPlay(0, true);
    setIsPlaying(true);
    lastStatsTimeRef.current = performance.now();
    lastStatsFrameRef.current = 0;
    emitPlaybackStats(0, animationRef.current.totalFrames, true, 0);
    if (audioRef.current && typeof audioRef.current.play === "function") {
      try {
        audioRef.current.currentTime = 0;
        audioRef.current.muted = isMuted;
        audioRef.current.play().catch(() => { });
      } catch (error) {
        // console.warn('Audio reset error:', error);
        audioRef.current = null;
      }
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsMuted((m) => {
      const next = !m;
      const a = audioRef.current;
      if (a && typeof a.play === "function") {
        try {
          a.muted = next;
          if (!next && isPlayingRef.current) {
            a.play().catch(() => { });
          }
        } catch (error) {
          // console.warn('Audio mute error:', error);
          audioRef.current = null;
        }
      }
      return next;
    });
  };

  const handleFullscreen = () => {
    if (onFullscreenClick) {
      onFullscreenClick();
      return;
    }
    const container = containerRef.current?.parentElement?.parentElement;
    if (!container) return;

    if (container.requestFullscreen) {
      container.requestFullscreen();
    } else if ((container as any).webkitRequestFullscreen) {
      (container as any).webkitRequestFullscreen();
    } else if ((container as any).mozRequestFullScreen) {
      (container as any).mozRequestFullScreen();
    } else if ((container as any).msRequestFullscreen) {
      (container as any).msRequestFullscreen();
    }
  };

  const frameClass = noFrame
    ? "relative w-full h-full overflow-hidden"
    : "relative w-full max-w-[min(100%,380px)] aspect-[9/16] rounded-[24px] overflow-hidden shadow-[0_30px_60px_-12px_rgba(0,0,0,0.25)] border-[2px] border-[#222]";

  return (
    <Box
      className={`w-full h-full flex flex-col items-center ${className ?? ""}`}
    >
      <Box className={frameClass}>
        <Box
          className="absolute inset-0 cursor-pointer"
          onClick={handlePlayPause}
        >
          <Box ref={containerRef} className="w-full h-full" />
        </Box>
        <Box
          className="absolute z-5 flex gap-2"
          style={noFrame ? {
            top: "calc(env(safe-area-inset-top) + 16px)",
            left: "calc(env(safe-area-inset-left) + 16px)",
          } : {
            top: "12px",
            left: "12px",
          }}
        >
          {audioUrl ? (
            <Button
              type="button"
              onClick={handleToggleMute}
              className={noFrame
                ? "flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white shadow-lg backdrop-blur-md transition hover:bg-black/50 active:scale-90"
                : "flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white shadow-md backdrop-blur-sm transition hover:bg-black/55"
              }
              aria-label={
                isMuted ? "Unmute preview audio" : "Mute preview audio"
              }
            >
              {isMuted ? (
                <VolumeX size={18} strokeWidth={2} />
              ) : (
                <Volume2 size={18} strokeWidth={2} />
              )}
            </Button>
          ) : null}
        </Box>
        <Box
          className="absolute z-5 flex gap-2"
          style={noFrame ? {
            top: "calc(env(safe-area-inset-top) + 12px)",
            right: "calc(env(safe-area-inset-right) + 12px)",
          } : {
            top: "12px",
            right: "12px",
          }}
        >
          {!noFrame && (
            <Button
              type="button"
              onClick={handleFullscreen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white shadow-md backdrop-blur-sm transition hover:bg-black/55"
              aria-label="Toggle fullscreen"
            >
              <Maximize2 size={16} strokeWidth={2} />
            </Button>
          )}
        </Box>

        <Box
          className="absolute flex items-center gap-3 select-none"
          style={noFrame ? {
            bottom: "calc(env(safe-area-inset-bottom) + 16px)",
            left: "calc(env(safe-area-inset-left) + 16px)",
            right: "calc(env(safe-area-inset-right) + 16px)",
          } : {
            bottom: "16px",
            left: "16px",
            right: "16px",
          }}
        >
          <Button
            onClick={handlePlayPause}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            title={isPlaying ? "Pause video" : "Play video"}
            className="text-white hover:text-blue-300 transition-colors"
          >
            {isPlaying ? (
              <Pause size={20} className="text-white fill-white" />
            ) : (
              <Play size={20} className="text-white fill-white" />
            )}
          </Button>

          <Button
            onClick={handleReset}
            aria-label="Replay video"
            title="Replay video"
            className="text-white/70 hover:text-blue-300 transition-colors"
          >
            <RotateCcw size={18} />
          </Button>


          <Box
            ref={progressBarRef}
            className="grow h-0.75 bg-white/30 cursor-pointer touch-none rounded-full relative group"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            <Box
              className="absolute h-full bg-blue-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
            <Box
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-500 border-2 border-white rounded-full shadow-md transition-transform group-hover:scale-125"
              style={{ left: `calc(${progress}% - 6px)` }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default LottiePlayer;
