"use client";

import type { ReactNode } from "react";
import { Box, Typography, Span } from "@/components/ui-elements";
import {
  CalendarHeart,
  Clapperboard,
  LayoutTemplate,
  Sparkles,
  Star,
} from "lucide-react";
import { SiTrustpilot } from "react-icons/si";
import { FcGoogle } from "react-icons/fc";

const FEATURE_CARDS: {
  title: string;
  icon: ReactNode;
}[] = [
    {
      title: "Ready-Made Designs",
      icon: <LayoutTemplate className="h-6 w-6 text-white" strokeWidth={2} />,
    },
    {
      title: "Easy to use for Everyone",
      icon: <Clapperboard className="h-6 w-6 text-white" strokeWidth={2} />,
    },
    {
      title: "Perfect for Any Event",
      icon: <CalendarHeart className="h-6 w-6 text-white" strokeWidth={2} />,
    },
    {
      title: "Video Invites in Minutes",
      icon: <Sparkles className="h-6 w-6 text-white" strokeWidth={2} />,
    },
  ];

function RatingStars({ rating }: { rating: number }) {
  return (
    <Box className="flex justify-center gap-0.5" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.min(1, Math.max(0, rating - i));
        if (fill >= 1) {
          return (
            <Star
              key={i}
              className="h-5 w-5 shrink-0 fill-amber-400 text-amber-400 md:h-6 md:w-6"
            />
          );
        }
        if (fill <= 0) {
          return (
            <Star
              key={i}
              className="h-5 w-5 shrink-0 text-amber-200 md:h-6 md:w-6"
            />
          );
        }
        return (
          <Box
            key={i}
            className="relative h-5 w-5 shrink-0 md:h-6 md:w-6"
          >
            <Star className="absolute left-0 top-0 h-5 w-5 text-amber-200 md:h-6 md:w-6" />
            <Box
              className="absolute left-0 top-0 h-full overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <Star className="h-5 w-5 shrink-0 fill-amber-400 text-amber-400 md:h-6 md:w-6" />
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}

export default function ReviewSocialProof() {
  return (
    <Box
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, #fdf6f6 30%, #fce7f3 55%, #fff1f2 85%, #ffffff 100%)",
      }}
    >
      <Box className="mx-auto max-w-6xl">
        <Typography
          variant="h2"
          textSize="text-2xl sm:text-3xl md:text-[32px]"
          className="mb-10 md:mb-14 text-center font-bold leading-tight text-[#18181b]"
        >
          Loved by Customers,{" "}
          <Span className="relative inline-block text_linear">
            Trusted by Designers
            <Span
              className="absolute -bottom-1 left-0 right-0 mx-auto h-0.5 max-w-[95%] rounded-full bg-rose-500"
              aria-hidden
            />
          </Span>
        </Typography>

        <Box className="mb-8 grid grid-cols-2 gap-3 sm:gap-4 lg:mb-12 lg:grid-cols-4">
          {FEATURE_CARDS.map((item) => (
            <Box
              key={item.title}
              className="flex flex-col items-center rounded-2xl border border-white/80 bg-white px-3 py-5 text-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] sm:px-4 sm:py-6"
            >
              <Box className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-pink-600 shadow-md sm:h-14 sm:w-14">
                {item.icon}
              </Box>
              <Typography
                variant="p"
                textSize="text-xs sm:text-sm"
                className="mt-3 min-h-[2.5rem] font-semibold leading-snug text-[#18181b] sm:min-h-0"
              >
                {item.title}
              </Typography>
              <Span className="mt-2 inline-flex rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose-700 sm:text-xs">
                Top Rated
              </Span>
              <Typography
                variant="p"
                textSize="text-sm sm:text-base"
                className="mt-3 font-bold text-[#18181b]"
              >
                2025
              </Typography>
            </Box>
          ))}
        </Box>

        <Box className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
          <Box className="relative flex flex-col items-center rounded-2xl border border-white/80 bg-white px-5 py-8 text-center shadow-[0_12px_40px_rgb(0,0,0,0.1)]">
            <Span className="absolute right-0 top-0 rounded-bl-lg rounded-tr-2xl bg-[#BE123C] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
              Recommended
            </Span>
            <Box className="mb-4 flex items-center justify-center gap-2">
              <FcGoogle className="h-7 w-7" aria-hidden />
              <Typography
                variant="p"
                className="text-sm font-bold tracking-wide text-[#18181b]"
              >
                GOOGLE
              </Typography>
            </Box>
            <Typography
              variant="p"
              textSize="text-4xl sm:text-5xl"
              className="font-bold tabular-nums text-[#18181b]"
            >
              4.8
            </Typography>
            <Box className="my-3">
              <RatingStars rating={4.8} />
            </Box>
            <Typography variant="p" className="text-sm text-[#52525b]">
              170+ reviews
            </Typography>
          </Box>

          <Box className="relative flex flex-col items-center rounded-2xl border border-white/80 bg-white px-5 py-8 text-center shadow-[0_12px_40px_rgb(0,0,0,0.1)]">
            <Box className="mb-4 flex items-center justify-center gap-2">
              <SiTrustpilot className="h-7 w-7 text-[#00B67A]" aria-hidden />
              <Typography
                variant="p"
                className="text-sm font-bold tracking-wide text-[#18181b]"
              >
                TRUSTPILOT
              </Typography>
            </Box>
            <Typography
              variant="p"
              textSize="text-4xl sm:text-5xl"
              className="font-bold tabular-nums text-[#18181b]"
            >
              4.6
            </Typography>
            <Box className="my-3">
              <RatingStars rating={4.6} />
            </Box>
            <Typography variant="p" className="text-sm text-[#52525b]">
              170+ reviews
            </Typography>
          </Box>

          <Box className="relative flex flex-col items-center rounded-2xl border border-white/80 bg-white px-5 py-8 text-center shadow-[0_12px_40px_rgb(0,0,0,0.1)] sm:col-span-1">
            <Box className="mb-4 flex items-center justify-center gap-2">
              <Box className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-rose-600 shadow-sm">
                <Sparkles className="h-4 w-4 text-white" strokeWidth={2.5} />
              </Box>
              <Typography
                variant="p"
                className="text-sm font-bold tracking-wide text-[#18181b]"
              >
                PLATFORM
              </Typography>
            </Box>
            <Typography
              variant="p"
              textSize="text-4xl sm:text-5xl"
              className="font-bold tabular-nums text-[#18181b]"
            >
              4.7
            </Typography>
            <Box className="my-3">
              <RatingStars rating={4.7} />
            </Box>
            <Typography variant="p" className="text-sm text-[#52525b]">
              350+ reviews
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
