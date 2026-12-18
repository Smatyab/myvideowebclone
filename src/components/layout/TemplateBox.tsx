"use client";
import {
ALink,
Box,
Button,
NonDraggableImage,
Typography,
Video
} from "@/components/ui-elements";
import { ITemplateData } from "@/interface/iCategory";
import { setPlayingVideo } from "@/redux/reducer/actionDataReducer";
import { calculatePaddingBottom } from "@/utils/screen-size";
import { Pause,Play,Volume2,VolumeX } from "lucide-react";
import { useRouter } from "next/navigation";
import React,{ useEffect,useRef,useState } from "react";
import { useDispatch,useSelector } from "react-redux";
import { RootState } from "@/redux";
import TemplateFav from "@/components/common/TemplateFav";

function resolveTemplateProductHref(template: ITemplateData): string {
  const fromApi = template.template_link?.trim();
  if (fromApi) {
    if (
      fromApi.startsWith("http://") ||
      fromApi.startsWith("https://") ||
      fromApi.startsWith("/")
    ) {
      return fromApi;
    }
    return `/${fromApi}`;
  }
  const id = template.string_id?.trim();
  // return id ? `/templates/p/${id}` : "/templates";
  return id ? `/${id}` : "/templates";
}

interface VideoCardProps {
  template: ITemplateData;
  isTouchDevice?: boolean;
  isMobile?: boolean;
  screenWidth?: number;
  isBox?: boolean;
  priority?: boolean;
  onFavToggle?: (isLiked: boolean, templateId: string) => void;
}

export default function TemplateBox({
  template,
  isTouchDevice,
  isMobile,
  screenWidth,
  isBox,
  priority: _priority,
  onFavToggle,
}: VideoCardProps): React.JSX.Element {
  const videoUrl = template.video_url?.trim() ?? "";

  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  const [isHovered, setIsHovered] = useState(false);

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);

  const [isMuted, setIsMuted] = useState(true);

  const [finePointerHover, setFinePointerHover] = useState(false);

  const dispatch = useDispatch();

  const playingVideo = useSelector(
    (state: RootState) => state?.actions?.playingVideo,
  );

  const router = useRouter();

  const isActuallyMobile =
    (isMobile || isTouchDevice) && (!screenWidth || screenWidth < 1024);

  const productHref = resolveTemplateProductHref(template);

  const productHrefIsInternal = productHref.startsWith("/");

  const handleCardClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (isActuallyMobile) return;

    event.preventDefault();

    if (
      productHref.startsWith("http://") ||
      productHref.startsWith("https://")
    ) {
      window.location.assign(productHref);

      return;
    }

    router.push(productHref);
  };

  useEffect(() => {
    if (playingVideo !== template.string_id) {
      const el = videoRef.current;
      if (el && !el.paused) {
        el.pause();
        el.currentTime = 0;
        el.muted = true;
        setIsMuted(true);
      }
      setIsPlaying(false);
      setIsHovered(false);
    }
  }, [playingVideo, template.string_id]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setFinePointerHover(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!finePointerHover) return;
    if (!videoSrc || !videoRef.current) return;
    const el = videoRef.current;
    if (isHovered) {
      if (el.readyState === 0) el.load();
      el.play().catch(() => { });
    } else {
      el.pause();
      el.currentTime = 0;
      setIsPlaying(false);
      el.muted = true;
      setIsMuted(true);
    }
  }, [videoSrc, isHovered, finePointerHover]);

  const primaryPrice =
    template.payment?.inrAmount || template.payment?.usdAmount || "-";

  const stopEvent = (event: React.SyntheticEvent) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const playVideo = async () => {
    if (!videoUrl) return;
    if (!videoSrc) {
      setVideoSrc(videoUrl);
      await new Promise<void>((resolve) => {
        queueMicrotask(() => requestAnimationFrame(() => resolve()));
      });
    }
    const videoElement = videoRef.current;
    if (!videoElement) return;
    try {
      if (videoElement.readyState === 0) {
        videoElement.load();
      }
      dispatch(setPlayingVideo(template.string_id));
      await videoElement.play();
      setIsPlaying(true);
    } catch {
      // autoplay / load race
    }
  };

  const pauseVideo = () => {
    const videoElement = videoRef.current;
    if (!videoElement) return;
    videoElement.pause();
    setIsPlaying(false);
  };

  const toggleAudio = async (e: React.SyntheticEvent) => {
    stopEvent(e);
    if (!videoRef.current) return;
    if (isMuted) {
      videoRef.current.muted = false;
      setIsMuted(false);
      if (videoRef.current.paused) {
        await playVideo();
      }
    } else {
      videoRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const togglePlayPause = async (event: React.SyntheticEvent) => {
    stopEvent(event);

    const videoElement: HTMLVideoElement | null = videoRef.current;

    if (videoElement) {
      if (videoElement.paused) {
        videoElement.muted = false;

        setIsMuted(false);

        await playVideo();
      } else {
        pauseVideo();
      }
    }
  };

  const handleMouseEnter = () => {
    if (!finePointerHover) return;
    if (!videoUrl) return;
    setIsHovered(true);
    setVideoSrc(videoUrl);
    dispatch(setPlayingVideo(template.string_id));
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleUseTemplateClick = (event: React.MouseEvent) => {
    event.stopPropagation();
  };

  if (isBox) {
    const primaryPrice =
      template.payment?.inrAmount || template.payment?.usdAmount || "-";

    return (
      <Box className="block group rounded-[20px] overflow-hidden bg-slate-900/80 transition-transform duration-300 hover:-translate-y-1">
        <Box
          className="relative w-full overflow-hidden cursor-pointer"
          style={{
            paddingBottom: calculatePaddingBottom(
              template.additional_thumb_width || template.width || 270,
              template.additional_thumb_height || template.height || 480
            ),
            backgroundColor: template.color,
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {isActuallyMobile && (
            <ALink
              href={productHref}
              enableLegacy={!productHrefIsInternal}
              className="absolute inset-0 z-[15]"
              title={template.video_name}
            />
          )}
          <NonDraggableImage
            src={template.video_thumb}
            alt={template.video_name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            width={template.additional_thumb_width || template.width || 270}
            height={template.additional_thumb_height || template.height || 480}
          />

          <Video
            ref={videoRef}
            src={videoSrc ?? undefined}
            muted={isMuted}
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${(isHovered || isPlaying) && isVideoLoaded ? "opacity-100" : "opacity-0"}`}
            preload="none"
            onCanPlay={() => setIsVideoLoaded(true)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setIsVideoLoaded(false)}
          />
          {isActuallyMobile && (
            <Box className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-3">
              <Button
                aria-label={isPlaying ? "Pause video" : "Play video"}
                title={isPlaying ? "Pause video" : "Play video"}
                className="w-12 h-12 flex items-center justify-center bg-black/60 hover:bg-black/80 backdrop-blur-sm rounded-full border border-white/20 text-white shadow-md transition-all duration-300 active:scale-95"
                onClick={togglePlayPause}
              >
                {isPlaying ? (
                  <Pause size={18} color="#FFFFFF" />
                ) : (
                  <Play size={18} color="#FFFFFF" />
                )}
              </Button>
            </Box>
          )}

          <Box className="absolute top-3 left-3 z-[20]">
            <Button
              type="button"
              onClick={toggleAudio}
              aria-label={isMuted ? "Unmute audio" : "Mute audio"}
              title={isMuted ? "Unmute audio" : "Mute audio"}
              className="w-9 h-9 flex items-center justify-center bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-full text-white shadow-md border border-white/20 transition-all duration-200 active:scale-95 relative"
            >
              {!isMuted ? (
                <Volume2 size={16} color="#FFFFFF" />
              ) : (
                <VolumeX size={16} color="#FFFFFF" />
              )}
            </Button>
          </Box>

          <Box className="absolute top-3 right-3 z-[20]">
            <TemplateFav
              isStarred={template.isStarred}
              templateId={template.string_id}
              className="w-9 h-9 bg-white hover:bg-neutral-50 rounded-full shadow-md border border-black/5"
              onToggle={onFavToggle}
            />
          </Box>

          <Box className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />
        </Box>
      </Box>
    );
  }

  return (
    <Box
      className="w-full mb-2.5 max-sm:max-w-full flex flex-col cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
    >
      <Box className="block group rounded-[20px] overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
        <Box
          className="relative w-full overflow-hidden cursor-pointer"
          style={{
            paddingBottom: calculatePaddingBottom(
              template.additional_thumb_width || template.width || 270,
              template.additional_thumb_height || template.height || 480
            ),
            backgroundColor: template.color,
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {isActuallyMobile && (
            <ALink
              href={productHref}
              enableLegacy={!productHrefIsInternal}
              className="absolute inset-0 z-[15]"
              title={template.video_name}
            />
          )}

          <NonDraggableImage
            src={template.video_thumb}
            alt={template.video_name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            width={template.additional_thumb_width || template.width || 270}
            height={template.additional_thumb_height || template.height || 480}
          />
          <Video
            ref={videoRef}
            src={videoSrc ?? undefined}
            muted={isMuted}
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${(isHovered || isPlaying) && isVideoLoaded
              ? "opacity-100"
              : "opacity-0"
              }`}
            preload="none"
            onCanPlay={() => setIsVideoLoaded(true)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setIsVideoLoaded(false)}
            onClick={
              isActuallyMobile && isPlaying ? togglePlayPause : undefined
            }
          />


          <Box className="absolute top-3 left-3 z-[20]">
            <Button
              type="button"
              onClick={toggleAudio}
              aria-label={isMuted ? "Unmute audio" : "Mute audio"}
              title={isMuted ? "Unmute audio" : "Mute audio"}
              className="w-9 h-9 flex items-center justify-center bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-full text-white shadow-md border border-white/20 transition-all duration-200 active:scale-95 relative"
            >
              {!isMuted ? (
                <Volume2 size={16} color="#FFFFFF" />
              ) : (
                <VolumeX size={16} color="#FFFFFF" />
              )}
            </Button>
          </Box>

          <Box className="absolute top-3 right-3 z-[20]">
            <TemplateFav
              isStarred={template.isStarred}
              templateId={template.string_id}
              className="w-9 h-9 bg-white hover:bg-neutral-50 rounded-full shadow-md border border-black/5"
              onToggle={onFavToggle}
            />
          </Box>

          <Box className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
        </Box>

        <Box className="p-4 bg-white flex flex-col justify-between min-h-[120px]">
          <Box className="flex flex-col gap-[2px] w-full">
            <Typography
              variant="h2"
              textSize="text-sm"
              className="text-slate-900 font-bold line-clamp-2 leading-[1.3rem] transition-colors duration-200 group-hover:text-rose-700"
            >
              {isActuallyMobile ? (
                <ALink
                  href={productHref}
                  enableLegacy={!productHrefIsInternal}
                  title={template.video_name}
                  className="block py-1"
                >
                  {template.video_name}
                </ALink>
              ) : (
                template.video_name
              )}
            </Typography>

            <ALink
              href={template.cat_link}
              title={template.category_title || "Category"}
              className="block mt-1 py-1"
            >
              <Typography
                textSize="text-sm"
                className="text-slate-500 font-medium truncate transition-colors duration-200 group-hover:text-slate-600"
              >
                {template.category_title || "-"}
              </Typography>
            </ALink>
          </Box>

          <Box className="flex items-center justify-between gap-2 w-full mb-2"></Box>

          <Box className="flex items-center gap-2 w-full">
            <ALink
              href={productHref}
              enableLegacy={!productHrefIsInternal}
              onClick={handleUseTemplateClick}
              className="flex-1 min-w-0"
              title={`Edit ${template.video_name} Template`}
            >
              <Button
                type="button"
                className="h-12 w-full flex items-center justify-center rounded-xl px-3 text-sm font-semibold whitespace-nowrap leading-none text-white shadow-md   bg-gradient-to-r from-pink-400 via-rose-500 to-pink-600 hover:scale-[1.02] hover:shadow-lg hover:from-pink-500 hover:via-rose-600 hover:to-pink-700 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-rose-300 focus:ring-offset-2"
                aria-label={`Edit ${template.video_name} template`}
              >
                Edit Now
              </Button>
            </ALink>

            {isActuallyMobile && (
              <Button
                type="button"
                className="h-12 w-12 shrink-0 flex items-center justify-center rounded-xl border border-rose-300 bg-rose-100 text-rose-600 transition-all duration-300 hover:bg-rose-200 active:scale-95"
                onClick={togglePlayPause}
                aria-label={isPlaying ? "Pause video preview" : "Play video preview"}
                title={isPlaying ? "Pause video preview" : "Play video preview"}
              >
                {isPlaying ? (
                  <Pause size={18} className="text-rose-600 fill-rose-600" />
                ) : (
                  <Play size={18} className="text-rose-600 fill-rose-600 ml-0.5" />
                )}
              </Button>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
