"use client"
import { useEffect, useRef, useState } from "react";
import { Box, Button, Typography } from "@/components/ui-elements";
import { IReview } from "@/interface/iReview";
import ProfileImage from "@/components/profile/ProfileImage";
import { PiQuotesFill } from "react-icons/pi";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface CustomerSayingReviewProps {
    allReview: IReview[];
}

/** One “page” of horizontal scroll = first card width + flex gap (matches snap / mobile width). */
function getReviewCarouselStep(container: HTMLElement): number {
    const first = container.firstElementChild as HTMLElement | null;
    if (first) {
        return first.clientWidth + 24;
    }
    return Math.round(container.clientWidth * 0.85);
}

export default function CustomerSayingReview(props: CustomerSayingReviewProps) {
    // const [allReview, setAllReview] = useState<IAllReviewsBase>(props.allReview);
    const [expandedReviewIndexes, setExpandedReviewIndexes] = useState<number[]>([]);
    const ref = useRef<HTMLDivElement | null>(null);
    const [showPrevButton, setShowPrevButton] = useState(true);
    const [showNextButton, setShowNextButton] = useState(true);
    const toggleReadMore = (index: number) => {
        if (expandedReviewIndexes.includes(index)) {
            setExpandedReviewIndexes(
                expandedReviewIndexes.filter((i: number) => i !== index)
            );
        } else {
            setExpandedReviewIndexes([...expandedReviewIndexes, index]);
        }
    };

    // const loadMoreReviews = useCallback(async () => {
    //     if (loading || allReview.isLastPage) return;
    //     setLoading(true);
    //     const nextPage = currentPage + 1;
    //     try {
    //         const data: IAllReviewsBase = await api.getReviews({ page: nextPage });
    //         if (data.success) {
    //             setAllReview((prev: IAllReviewsBase) => ({
    //                 ...data,
    //                 datas: [...prev.datas, ...data.datas],
    //             }));
    //             setCurrentPage(nextPage);
    //         }
    //     } catch (error) {
    //         // console.error("Error loading more reviews:", error);
    //     } finally {
    //         setLoading(false);
    //     }
    // }, [currentPage, loading, allReview.isLastPage]);

    // const checkScrollable = () => {
    //     const container = document.getElementById("customer");
    //     return container && container.scrollWidth > container.clientWidth;
    // };

    // useEffect(() => {
    //     const handleScroll = () => {
    //         const container = document.getElementById("customer") as HTMLElement;
    //         if (!container) return;
    //         const scrollLeft = container.scrollLeft;
    //         const maxScrollLeft = container.scrollWidth - container.clientWidth;
    //         setShowPrevButton(scrollLeft > 0);
    //         const screenWidth = window.innerWidth;
    //         const shouldShowNext = scrollLeft < maxScrollLeft || screenWidth < 768;
    //         setShowNextButton(shouldShowNext);
    //         const nearRightEdge = container.scrollLeft + container.clientWidth >= container.scrollWidth - 50;
    //         if (checkScrollable() && nearRightEdge) {
    //             loadMoreReviews();
    //         }
    //     };
    //     if (!checkScrollable() && !allReview.isLastPage) {
    //         loadMoreReviews();
    //     }
    //     const container = document.getElementById("customer");
    //     if (container) {
    //         container.addEventListener("scroll", handleScroll);
    //     }
    //     return () => {
    //         if (container) {
    //             container.removeEventListener("scroll", handleScroll);
    //         }
    //     };
    // }, [loadMoreReviews, allReview.isLastPage]);

    const handleNextClick = () => {
        const container = ref.current;
        if (!container) return;
        const step = getReviewCarouselStep(container);
        container.scrollBy({
            left: step,
            behavior: "smooth",
        });
    };

    const handlePrevClick = () => {
        const container = ref.current;
        if (!container) return;
        const step = getReviewCarouselStep(container);
        container.scrollBy({
            left: -step,
            behavior: "smooth",
        });
    };

    useEffect(() => {
        const container = ref.current;
        if (!container) return;

        let rafId: number;
        const syncArrows = (): void => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                if (!container) return;
                const max = container.scrollWidth - container.clientWidth;
                const left = container.scrollLeft;
                setShowPrevButton(left > 2);
                setShowNextButton(left < max - 2);
            });
        };

        rafId = requestAnimationFrame(syncArrows);
        container.addEventListener("scroll", syncArrows, { passive: true });
        window.addEventListener("resize", syncArrows);

        return () => {
            cancelAnimationFrame(rafId);
            container.removeEventListener("scroll", syncArrows);
            window.removeEventListener("resize", syncArrows);
        };
    }, [props.allReview.length]);

    return (
        <>
            {/* <Box className="flex items-center justify-center gap-6 mt-8">
                <Button
                    onClick={handlePrevClick}
                    disabled={!showPrevButton}
                    className="w-10 h-10 rounded-full border border-[#e5e7eb] bg-white text-[#6b7280] flex items-center justify-center shadow-sm hover:bg-[#f9fafb] hover:text-[#111827] transition disabled:opacity-30"
                >
                    <FaChevronLeft className="w-3 md:w-4 h-3 md:h-4" />
                </Button>

                <Button
                    onClick={handleNextClick}
                    disabled={!showNextButton}
                    className="w-10 h-10 rounded-full border border-[#e5e7eb] bg-white text-[#6b7280] flex items-center justify-center shadow-sm hover:bg-[#f9fafb] hover:text-[#111827] transition disabled:opacity-30"
                >
                     <FaChevronRight className="w-3 md:w-4 h-3 md:h-4" />
                </Button>
            </Box> */}

            {/* Slider: mobile = one full card (≤360px) + snap; desktop = 360px cards */}
            <Box className="relative w-full overflow-hidden mt-8">
                <Box
                    id="customer"
                    ref={ref}
                    className="flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth scroll-pl-4 scroll-pr-4 sm:scroll-pl-6 sm:scroll-pr-6 pl-4 pr-4 sm:pl-6 sm:pr-6 pb-4 scroll_none snap-x snap-mandatory"
                >
                    {props.allReview.map((item: IReview, index: number) => {
                        const isExpanded = expandedReviewIndexes.includes(index);
                        const isLong = item.feedback.length > 120;
                        const displayText =
                            isExpanded || !isLong
                                ? item.feedback
                                : item.feedback.slice(0, 120).trim() + "...";

                        return (
                            <Box
                                key={index}
                                className="relative flex-shrink-0 snap-start w-[min(360px,calc(100vw-2rem))] sm:w-[360px] max-w-[360px] bg-white rounded-[12px] shadow-[0_4px_20px_rgba(0,0,0,0.08)] px-6 pt-6 pb-6 flex flex-col min-h-[220px]"
                            >
                                {/* Stars */}
                                <Box className="flex items-center gap-1 mb-4">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <span
                                            key={i}
                                            className={`text-[22px] leading-none ${i < item.rate
                                                ? "text-[#facc15]"
                                                : "text-[#e5e7eb]"
                                                }`}
                                        >
                                            ★
                                        </span>
                                    ))}
                                </Box>

                                {/* Feedback */}

                                <Box className={`flex-1 mb-4 ${isExpanded ? "overflow-hidden" : ""}`}>
                                    <Box
                                        className={`relative ${isExpanded ? "overflow-y-auto pr-2" : ""}`}
                                        style={{
                                            maxHeight: isExpanded ? "120px" : "auto",
                                        }}
                                    >
                                        <Typography className="text-[16px] font-medium text-[#374151] leading-relaxed">
                                            {displayText}
                                        </Typography>
                                    </Box>

                                    {isLong && (
                                        <button
                                            type="button"
                                            onClick={() => toggleReadMore(index)}
                                            className="mt-2 text-[13px] font-bold hover:underline"
                                            style={{ color: "#111827" }}
                                        >
                                            {isExpanded ? "Read Less" : "Read More"}
                                        </button>
                                    )}
                                </Box>

                                {/* Divider */}
                                <Box className="w-full h-[1px] my-4 bg-gradient-to-r from-transparent via-[#f472b6] to-transparent" />

                                {/* User Info */}
                                <Box className="flex items-center gap-3 mt-auto">
                                    <Box className="w-12 h-12 rounded-full overflow-hidden bg-[#e5e7eb] flex-shrink-0">
                                        <ProfileImage src={item.user.profile_photo} name={item.user.name} className="w-12! h-12!" />

                                    </Box>

                                    <Typography className="text-[15px] font-bold text-[#111827] truncate">
                                        {item.user.name}
                                    </Typography>
                                </Box>

                                {/* Quote Icon Gradient */}
                                <Box className="absolute bottom-3 md:bottom-5 right-3 md:right-5 pointer-events-none">
                                    <svg width="0" height="0">
                                        <defs>
                                            <linearGradient id="quoteGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor="#f472b6" />
                                                <stop offset="100%" stopColor="#e11d48" />
                                            </linearGradient>
                                        </defs>
                                    </svg>

                                    <PiQuotesFill
                                        className={"w-14 h-14 text-[#f472b6] opacity-90"}
                                        style={{ fill: "url(#quoteGradient)" }}
                                        aria-hidden
                                    />
                                </Box>
                            </Box>
                        );
                    })}
                </Box>
            </Box>

            <Box className="flex items-center justify-center gap-6 mt-8">
                <Button
                    type="button"
                    onClick={handlePrevClick}
                    disabled={!showPrevButton}
                    aria-label="Previous review"
                    title="Previous review"
                    className="w-10 h-10 rounded-full border border-[#e5e7eb] bg-white text-[#6b7280] flex items-center justify-center shadow-sm hover:bg-[#f9fafb] hover:text-[#111827] transition disabled:opacity-30"
                >
                    <FaChevronLeft className="w-3 md:w-4 h-3 md:h-4" />
                </Button>

                <Button
                    type="button"
                    onClick={handleNextClick}
                    disabled={!showNextButton}
                    aria-label="Next review"
                    title="Next review"
                    className="w-10 h-10 rounded-full border border-[#e5e7eb] bg-white text-[#6b7280] flex items-center justify-center shadow-sm hover:bg-[#f9fafb] hover:text-[#111827] transition disabled:opacity-30"
                >
                    <FaChevronRight className="w-3 md:w-4 h-3 md:h-4" />
                </Button>
            </Box>

        </>
    );

}
