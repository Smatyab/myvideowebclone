"use client";

import ProfileImage from "@/components/profile/ProfileImage";
import { Box,Button,Span,Typography } from "@/components/ui-elements/index";
import { IAllReviewsBase,IReview } from "@/interface/iReview";
import { useCallback,useEffect,useRef,useState } from "react";
import { FaChevronLeft,FaChevronRight } from "react-icons/fa";
import { PiQuotesFill } from "react-icons/pi";

const FEEDBACK_TRUNCATE = 120;

export default function ReviewSection({ data }: { data?: IAllReviewsBase }) {
  if (!data) return null;

  const reviews = data?.datas ?? [];
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const card = container.firstElementChild as HTMLElement;

    const gap = 24;
    const scrollAmount = card ? card.offsetWidth + gap : 300;

    const newPosition =
      container.scrollLeft +
      (direction === "left" ? -scrollAmount : scrollAmount);

    container.scrollTo({
      left: newPosition,
      behavior: "smooth",
    });
  };

  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollContainerRef.current;
    if (!el) return;

    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);

    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  return (
    <Box
      className="py-5 md:py-5 px-0 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, hsl(350 100% 98%) 30%, hsl(340 80% 95%) 50%, hsl(350 100% 98%) 70%, #ffffff 100%)",
      }}
    >
      <Box className="max-w-350 mx-auto">
        <Box className="text-center mb-2 md:mb-2 px-4 md:px-6">
          <Typography
            variant="h2"
            textSize="text-[26px] md:text-[45px] lg:text-[40px]"
            className="font-bold text-[#111827] tracking-tight leading-tight"
          >
            What Customer Say About Us
          </Typography>
        </Box>

        <Box className="mb-8 md:mb-12 flex justify-center px-4 md:px-6">
          <Typography
            textSize="text-[14px] md:text-[16px]"
            className="max-w-150 text-[#6B7280] text-center leading-relaxed"
          >
            See why creators, planners, and families choose us for their most
            important celebrations.
          </Typography>
        </Box>

        <Box className="relative w-full overflow-hidden">
          <Box
            ref={scrollContainerRef}
            className="flex items-start gap-6 overflow-x-auto scroll-smooth pb-4 scroll_none px-4 md:px-12 snap-x snap-mandatory scroll-px-4 md:scroll-px-12"
            style={{ scrollBehavior: "smooth" }}
          >
            {reviews.map((item: IReview, index: number) => (
              <ReviewCard
                key={item.id || index}
                item={item}
              />
            ))}
          </Box>


          <Box className="flex items-center justify-center gap-4 md:gap-6 mt-8 md:mt-12 px-4 md:px-6">
            <Button
              disabled={!canScrollLeft}
              className={`w-9 md:w-10 h-9 md:h-10 rounded-full border border-[#e5e7eb] bg-white flex items-center justify-center transition-colors
              ${!canScrollLeft
                  ? "text-[#d1d5db] cursor-not-allowed opacity-40"
                  : "text-[#6b7280] hover:bg-[#f9fafb] hover:text-[#111827]"
                }`}
              type="button"
              aria-label="Previous slide"
              onClick={() => handleScroll("left")}
            >
              <FaChevronLeft className="w-3 md:w-4 h-3 md:h-4" />
            </Button>

            <Button
              disabled={!canScrollRight}
              className={`w-9 md:w-10 h-9 md:h-10 rounded-full border border-[#e5e7eb] bg-white flex items-center justify-center transition-colors
              ${!canScrollRight
                  ? "text-[#d1d5db] cursor-not-allowed opacity-40"
                  : "text-[#6b7280] hover:bg-[#f9fafb] hover:text-[#111827]"
                }`}
              aria-label="Next slide"
              onClick={() => handleScroll("right")}
            >
              <FaChevronRight className="w-3 md:w-4 h-3 md:h-4" />
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function ReviewCard({ item }: { item: IReview }) {
  const [expanded, setExpanded] = useState(false);

  const name = item.user?.name ?? "Guest";
  const avatar = item.user?.profile_photo?.trim() || "";
  const feedback = item.feedback || "";
  const isLong = feedback.length > FEEDBACK_TRUNCATE;

  const displayText =
    expanded || !isLong
      ? feedback
      : feedback.slice(0, FEEDBACK_TRUNCATE).trim() + "...";

  const stars = Math.min(5, Math.max(0, Math.round(item.rate)));

  return (
    <Box className="relative shrink-0 w-[calc(100%-64px)] max-w-85 md:max-w-95 lg:max-w-105 snap-center bg-white rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.08)] px-4 md:px-6 pt-2 md:pt-2 pb-4 md:pb-6 flex flex-col justify-between">
      <Box className="flex items-center gap-0.5 mb-3 md:mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Span
            key={i}
            className={`text-[20px] md:text-[25px] leading-none ${i < stars ? "text-[#facc15]" : "text-[#e5e7eb]"
              }`}
            aria-hidden
          >
            ★
          </Span>
        ))}
      </Box>

      {/* Review Content */}
      <Box className="flex-1 overflow-hidden mb-3 md:mb-2">
        <Typography
          variant="p"
          textSize="text-[14px] md:text-[18px]"
          className={`font-medium text-[#374151] wrap-break-word leading-relaxed ${!expanded ? "line-clamp-3" : ""
            }`}
        >
          {displayText}
        </Typography>

        {isLong && (
          <Button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="mt-2 text-[12px] md:text-[13px] font-bold hover:underline focus:outline-none inline-block"
            style={{ color: "#1A1A1A" }}
          >
            {expanded ? "Read Less" : "Read More"}
          </Button>
        )}
      </Box>

      {/* Divider */}
      <Box className="w-full h-px my-2 bg-linear-to-r from-transparent via-[#f472b6] to-transparent" />

      {/* User */}
      <Box className="flex items-center gap-2 md:gap-3 mt-auto">
        <ProfileImage
          src={avatar}
          name={name}
          className="w-9 md:w-11 h-9 md:h-11 rounded-full object-cover bg-[#e5e7eb] shrink-0"
        />

        <Box className="flex-1 min-w-0">
          <Typography
            variant="p"
            textSize="text-[13px] md:text-[15px]"
            className="font-bold text-[#111827] truncate"
          >
            {name}
          </Typography>
        </Box>
      </Box>

      {/* Quote Icon */}
      <Box className="absolute bottom-3 md:bottom-5 right-3 md:right-5 pointer-events-none">
        <svg width="0" height="0">
          <defs>
            <linearGradient
              id="quoteGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>
        </svg>

        <PiQuotesFill
          className="w-10 md:w-14 h-10 md:h-14 opacity-90"
          style={{ fill: "url(#quoteGradient)" }}
          aria-hidden
        />
      </Box>
    </Box>
  );
}

