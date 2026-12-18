"use client"
import React, { useEffect, useRef, useState } from 'react'
import { Box, Button, Span, Typography } from "@/components/ui-elements";
import { Sparkles, Play, Pause, VolumeX, Volume2, Rocket } from 'lucide-react';

interface Props {
  data: any;
  version: number;
  slug: string;
}

const HERO_VIDEOS = [
  {
    video_name: "Floral Ganesha Engagement Video",
    video_url: "https://media.myvideoinvites.com/uploadedFiles/video_file/4432e89f69f6bccdaa9f594eea09d213b11433d51784869658.mp4"
  },
  {
    video_name: "Traditional Invitation Video",
    video_url: "https://media.myvideoinvites.com/uploadedFiles/video_file/919fdb542833ca9d4a8b1dcade23ddf8259890751782907753.mp4"
  },
  {
    video_name: "Premium Wedding Invitation",
    video_url: "https://media.myvideoinvites.com/uploadedFiles/video_file/db8ed1bd85c6ec07e072b735660e5247d120da7d1783312871.mp4"
  },
  {
    video_name: "Elegant Celebration Video",
    video_url: "https://media.myvideoinvites.com/uploadedFiles/video_file/11ec05ae6bf339cbcc92839a9c29eb2a63abebdf1784875715.mp4"
  },
  {
    video_name: "Royal Wedding Invitation",
    video_url: "https://media.myvideoinvites.com/uploadedFiles/video_file/9a2fddd8b23c33be919baec9d940d182860a082a1783326878.mp4"
  },
];

export default function WeddingVideoLandingSection({ data, version, slug }: Props) {
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    HERO_VIDEOS.forEach((_, i) => {
      const vid = videoRefs.current[i];
      if (vid) {
        vid.muted = true;
        vid.play().catch(() => { });
      }
    });
  }, [data]);

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    const centerVid = videoRefs.current[2];
    if (centerVid) centerVid.muted = newMuted;
  };

  const togglePlay = () => {
    const centerVid = videoRefs.current[2];
    if (!centerVid) return;
    if (isPlaying) { centerVid.pause(); setIsPlaying(false); }
    else { centerVid.play().catch(() => { }); setIsPlaying(true); }
  };

  const handleWatchDemo = () => {
    setIsMuted(false); setIsPlaying(true);
    const centerVid = videoRefs.current[2];
    if (centerVid) { centerVid.currentTime = 0; centerVid.muted = false; centerVid.play().catch(() => { }); }
    const element = document.getElementById("templates-gallery-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const symbol = data?.ipData?.symbol || '₹';
  const offerPriceStr = data?.offer?.offer_price || (data?.offer?.price ? `${symbol}${data.offer.price}` : '₹299');
  const btnTitle = data?.btn_title || 'अभी ऑर्डर करें';

  return (
    <Box
      className="w-full relative overflow-x-clip pt-4 sm:pt-3 pb-6 px-3 sm:px-6 md:px-10 rounded-b-3xl sm:rounded-[40px] border border-t-0 border-[#D4AF37]/50 sm:border-2 sm:border-[#D4AF37]/60 shadow-md bg-white"
      style={{
        fontFamily: "'Poppins', sans-serif",
        backgroundColor: "#ffffff"
      }}
    >
      <style>{`
        /* ── Shared frame ── */
        .hpr-frame {
          position: relative;
          border-radius: 2.4rem;
          background: #111;
          box-shadow: 0 10px 36px rgba(92, 6, 28, 0.35);
          border: 2px solid rgba(212, 175, 55, 0.5);
          overflow: hidden;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          transform: translateZ(0);
          will-change: transform;
        }
        .hpr-frame-center {
          box-shadow: 0 24px 64px rgba(128, 0, 32, 0.45), 0 8px 32px rgba(212, 175, 55, 0.6);
          border: 2.5px solid #FFD700 !important;
        }
        .hpr-screen {
          position: relative;
          width: 100%; height: 100%;
          border-radius: 2rem;
          overflow: hidden;
          background: #1A0312;
        }
        .hpr-screen video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          image-rendering: -webkit-optimize-contrast;
          image-rendering: crisp-edges;
          transform: translateZ(0);
        }
        .hpr-notch {
          position: absolute;
          top: 7px; left: 50%;
          transform: translateX(-50%);
          width: 40px; height: 10px;
          background: #000;
          border-radius: 999px;
          z-index: 20;
          pointer-events: none;
        }

        /* ── Fan row ── */
        .hpr-row {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          perspective: 1200px;
          overflow: visible;
        }
        .hpr-item {
          flex-shrink: 0;
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.25,1,0.5,1), opacity 0.4s ease;
          will-change: transform;
        }
        .hpr-item-0 { transform: translateX(28%) rotateY(18deg); opacity: 1.00; z-index: 1; }
        .hpr-item-1 { transform: translateX(14%) rotateY(10deg); opacity: 1.00; z-index: 2; }
        .hpr-item-2 { transform: none;                           opacity: 1.00; z-index: 5; }
        .hpr-item-3 { transform: translateX(-14%) rotateY(-10deg); opacity: 1.00; z-index: 2; }
        .hpr-item-4 { transform: translateX(-28%) rotateY(-18deg); opacity:1.00; z-index: 1; }

        /* ── MOBILE (< 640px): only center phone ── */
        @media (max-width: 639px) {
          .hpr-item-0,
          .hpr-item-1,
          .hpr-item-3,
          .hpr-item-4 { display: none; }
          .hpr-item-2  { transform: none !important; }
          .hpr-sz-center { width: 72vw; max-width: 290px; aspect-ratio: 9/16; padding: 7px; }
        }

        /* ── TABLET (640px – 1023px): 3 phones ── */
        @media (min-width: 640px) and (max-width: 1023px) {
          .hpr-item-0,
          .hpr-item-4 { display: none; }
          .hpr-sz-inner  { width: 160px; aspect-ratio: 9/16; padding: 6px; }
          .hpr-sz-center { width: 215px; aspect-ratio: 9/16; padding: 7px; }
        }

        /* ── DESKTOP (≥ 1024px): all 5 phones ── */
        @media (min-width: 1024px) {
          .hpr-sz-outer  { width: 170px; aspect-ratio: 9/16; padding: 6px; }
          .hpr-sz-inner  { width: 215px; aspect-ratio: 9/16; padding: 6px; }
          .hpr-sz-center { width: 270px; aspect-ratio: 9/16; padding: 7px; }
        }
        @media (min-width: 1280px) {
          .hpr-sz-outer  { width: 200px; }
          .hpr-sz-inner  { width: 252px; }
          .hpr-sz-center { width: 318px; }
        }
      `}</style>

      <Box className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10" style={{ gap: '5px' }}>

        {/* <Box className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFEBD7] border border-[#D4AF37] text-[#800020] text-xs sm:text-sm font-bold tracking-wide shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#800020]" />
          <Span>सीमित समय का विशेष ऑफर</Span>
          <Span className="text-[#800020]/40 mx-0.5">|</Span>
          <Span className="text-[#B31312]">80% off</Span>
        </Box> */}

        {/* Small sentence */}
        <Typography
          textSize="text-lg sm:text-xl md:text-2xl"
          className="font-bold text-[#1A1A1A] leading-tight"
        >
          अपनी फोटो और जानकारी भेजिए...
        </Typography>

        {/* Large main headline */}
        <Typography
          textSize="text-2xl sm:text-3xl md:text-4xl lg:text-[48px]"
          className="mx-auto max-w-6xl text-center font-extrabold text-black leading-tight tracking-tight"
        >
          हमारी <Span className='text-[#800020]'> Designer Team </Span>आपका शानदार <Span className="text-[#800020]">Invitation Video</Span> बनाकर देगी!
        </Typography>

        {/* ── Main Content Container with Responsive Ordering ── */}
        <Box className="w-full flex flex-col items-center gap-4">

          {/* 5 Phone Video Row (order-1 on mobile, order-2 on desktop) */}
          <Box className="hpr-row w-full mt-1 select-none order-1 sm:order-2">
            {HERO_VIDEOS.map((vid, i) => {
              const isCenter = i === 2;
              const isInner = i === 1 || i === 3;
              const sizeClass = isCenter ? 'hpr-sz-center' : isInner ? 'hpr-sz-inner' : 'hpr-sz-outer';

              return (
                <Box key={i} className={`hpr-item hpr-item-${i}`}>
                  <Box className={`hpr-frame ${sizeClass} ${isCenter ? 'hpr-frame-center' : ''}`}>
                    <Box className="hpr-notch" />
                    <Box className="hpr-screen">
                      <video
                        ref={(el) => { videoRefs.current[i] = el; }}
                        src={vid.video_url}
                        className="w-full h-full object-cover"
                        loop muted playsInline autoPlay={true}
                        preload="auto"
                      />

                      <Box className="pointer-events-none absolute inset-0 z-10"
                        style={{ background: 'linear-gradient(135deg,rgba(255,255,255,0.07) 0%,transparent 55%)' }} />

                      {isCenter && (
                        <>
                          <Button onClick={handleToggleMute}
                            className="absolute bottom-3 left-3 z-30 p-2 rounded-full bg-black/70 hover:bg-black/90 text-white border border-[#D4AF37] cursor-pointer text-xs flex items-center justify-center">
                            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-white" /> : <Volume2 className="w-3.5 h-3.5 text-white" />}
                          </Button>
                          <Box className="absolute top-3 left-3 rounded-full bg-[#800020] border border-[#D4AF37] px-2 py-0.5 text-[10px] font-bold text-[#FFD700] z-30">🔴 Live</Box>
                          <Box className="absolute right-3 top-3 rounded-full bg-[#800020] border border-[#D4AF37] px-2 py-0.5 text-[10px] font-bold text-[#FFD700] z-30">HD</Box>
                          <Box className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer" onClick={togglePlay}>
                            {!isPlaying && (
                              <Box className="flex h-12 w-12 items-center justify-center rounded-full bg-[#800020] text-[#FFD700] border-2 border-[#D4AF37] shadow-lg hover:scale-110 transition-all text-xl">
                                <Play className="w-5 h-5 fill-[#FFD700] text-[#FFD700] ml-0.5" />
                              </Box>
                            )}
                          </Box>
                        </>
                      )}
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* CTA Buttons Row: TOP on desktop (sm:order-1), BOTTOM on mobile (order-2) */}
          <Box className="flex flex-row flex-nowrap justify-center items-center gap-3 sm:gap-4 w-full max-w-md mx-auto my-1 order-2 sm:order-1">
            <Button
              onClick={() => window.dispatchEvent(new CustomEvent("open-purchase-modal"))}
              className="group relative overflow-hidden h-14 sm:h-16 px-8 sm:px-10 rounded-full flex items-center justify-center gap-2 whitespace-nowrap bg-gradient-to-r from-[#8B0E2E] via-[#C2183B] to-[#8B0E2E] text-white font-bold text-base sm:text-lg border border-[#FFD700]/40 shadow-xl shadow-[#8B0E2E]/30 hover:scale-105 hover:shadow-2xl hover:shadow-[#C2183B]/40 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <Span
                className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-transparent via-[#FFD700]/30 to-transparent pointer-events-none animate-button-shine"
                style={{ transform: "skewX(-20deg)" }}
              />

              <Span className="relative z-10 flex items-center gap-2">
                <Span>अभी ऑर्डर करें — <span className="text-[#FFE082]">{offerPriceStr}</span></Span>
              </Span>
            </Button>

            <Button
              onClick={handleWatchDemo}
              className="group relative overflow-hidden h-14 sm:h-16 px-7 sm:px-8 rounded-full flex items-center justify-center gap-2 whitespace-nowrap bg-[#FFFDF7] border border-[#D4AF37] text-[#800020] font-bold text-base shadow-lg hover:bg-[#FFF8E8] hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <Span
                className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent pointer-events-none animate-button-shine"
                style={{ transform: "skewX(-20deg)" }}
              />

              <Span className="relative z-10 flex items-center gap-2">
                <Play className="w-4 h-4 fill-[#800020] text-[#800020]" />
                <Span>डेमो देखें</Span>
              </Span>
            </Button>
          </Box>

        </Box>

        <Box className="mt-2 text-[12px] hidden sm:block sm:text-[13px] text-[#5C061C] font-medium">
          <Span className="font-bold text-[#800020]">नोट:</Span> डेमो वीडियो केवल प्रदर्शन के लिए हैं। आपके वीडियो में आपकी अपनी जानकारी, नाम, फोटो और संगीत होगा।
        </Box>
      </Box>
    </Box>
  );
}