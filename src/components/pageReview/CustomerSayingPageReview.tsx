"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Box, Button, Typography, Span } from "@/components/ui-elements";
import { IAllReviewsBase, IReview } from "@/interface/iReview";
import ProfileImage from "@/components/profile/ProfileImage";
import api from "@/services/api";
import { PiQuotesFill } from "react-icons/pi";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function getReviewCarouselStep(container: HTMLElement): number {
    const first = container.firstElementChild as HTMLElement | null;
    if (first) {
        return first.clientWidth + 24;
    }
    return Math.round(container.clientWidth * 0.85);
}

interface CustomerSayingPageReviewProps {
    reviews: IAllReviewsBase;
    id: string;
    type: number;
}

export default function CustomerSayingPageReview({
    reviews,
    id,
    type,
}: CustomerSayingPageReviewProps) {
    const [allReview, setAllReview] = useState<IAllReviewsBase>(reviews);
    const [expandedReviewIndexes, setExpandedReviewIndexes] = useState<number[]>([]);
    const ref = useRef<HTMLDivElement | null>(null);
    const [showPrevButton, setShowPrevButton] = useState(true);
    const [showNextButton, setShowNextButton] = useState(true);

    const toggleReadMore = (index: number) => {
        setExpandedReviewIndexes((prev) =>
            prev.includes(index)
                ? prev.filter((i) => i !== index)
                : [...prev, index]
        );
    };

    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const loadMoreReviews = useCallback(async () => {
        if (loading || allReview.isLastPage) return;

        setLoading(true);
        const nextPage = currentPage + 1;

        try {
            const data: IAllReviewsBase = await api.getP_Reviews({
                id,
                type,
                page: nextPage,
            });

            if (data.success) {
                setAllReview((prev) => ({
                    ...data,
                    datas: [...prev.datas, ...data.datas],
                }));
                setCurrentPage(nextPage);
            }
        } finally {
            setLoading(false);
        }
    }, [currentPage, loading, allReview?.isLastPage]);

    const checkScrollable = () => {
        const container = document.getElementById("customer");
        return container && container.scrollWidth > container.clientWidth;
    };

    useEffect(() => {
        const container = ref.current;
        if (!container) return;

        const handleScroll = () => {
            const scrollLeft = container.scrollLeft;
            const maxScrollLeft = container.scrollWidth - container.clientWidth;

            setShowPrevButton(scrollLeft > 2);
            setShowNextButton(scrollLeft < maxScrollLeft - 2);

            const nearRightEdge =
                scrollLeft + container.clientWidth >= container.scrollWidth - 50;

            if (checkScrollable() && nearRightEdge) {
                loadMoreReviews();
            }
        };

        if (!checkScrollable() && !allReview.isLastPage) {
            loadMoreReviews();
        }

        container.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll);
        handleScroll();

        return () => {
            container.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, [loadMoreReviews, allReview.isLastPage, allReview.datas.length]);

    const handleNextClick = () => {
        const container = ref.current;
        if (!container) return;
        const step = getReviewCarouselStep(container);
        const maxScroll = container.scrollWidth - container.clientWidth;
        const remaining = maxScroll - container.scrollLeft;

        container.scrollBy({
            left: Math.min(remaining, step),
            behavior: "smooth",
        });
    };

    const handlePrevClick = () => {
        const container = ref.current;
        if (!container) return;
        const step = getReviewCarouselStep(container);

        container.scrollBy({
            left: -Math.min(container.scrollLeft, step),
            behavior: "smooth",
        });
    };

    const fewItemsCenter =
        allReview && allReview.datas.length <= 2 ? "lg:justify-center" : "";

    return (
        <>
            <Box className="relative w-full overflow-hidden mt-8">
                <Box
                    id="customer"
                    ref={ref}
                    className={`flex items-start gap-4 sm:gap-6 overflow-x-auto scroll-smooth pl-4 pr-4 pb-4 snap-x snap-mandatory scroll_none ${fewItemsCenter}`}
                >
                    {allReview.datas.map((item: IReview, index: number) => {
                        const itemRate = item.rate ? Math.floor(item.rate) : 0;
                        const isLong = item.feedback.length > 100;
                        const isExpanded = expandedReviewIndexes.includes(index);

                        return (
                            <Box
                                key={index}
                                className="self-start relative shrink-0 w-[calc(100%-64px)] max-w-85 md:max-w-95 lg:max-w-105 snap-center bg-white rounded-[10px] shadow px-4 md:px-6 pt-2 pb-4 flex flex-col"
                            >
                                {/* Stars */}
                                <Box className="flex items-center gap-0.5 mb-3">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Span
                                            key={i}
                                            className={`text-[20px] md:text-[25px] ${i < itemRate
                                                ? "text-[#facc15]"
                                                : "text-[#e5e7eb]"
                                                }`}
                                        >
                                            ★
                                        </Span>
                                    ))}
                                </Box>

                                {/* Content */}
                                <Box className="grow mb-2">
                                    <Typography
                                        className={`text-[16px] font-medium text-[#374151] ${!isExpanded && isLong ? "line-clamp-3" : ""
                                            }`}
                                    >
                                        {item.feedback}
                                    </Typography>

                                    {isLong && (
                                        <Button
                                            onClick={() => toggleReadMore(index)}
                                            className="mt-2 text-[13px] font-bold hover:underline text-[#111827]"
                                        >
                                            {isExpanded ? "Read Less" : "Read More"}
                                        </Button>
                                    )}
                                </Box>

                                <Box className="w-full h-px my-4 bg-linear-to-r from-transparent via-[#f472b6] to-transparent" />

                                {/* User */}
                                <Box className="flex items-center gap-3">
                                    <Box className="w-12 h-12 rounded-full overflow-hidden bg-[#e5e7eb]">
                                        <ProfileImage
                                            src={item.user.profile_photo}
                                            name={item.user.name}
                                            className="w-12! h-12!"
                                        />
                                    </Box>

                                    <Typography className="text-[15px] font-bold text-[#111827] truncate">
                                        {item.user.name}
                                    </Typography>
                                </Box>

                                {/* Quote Icon */}
                                {/* <Box className="absolute bottom-3 right-3 pointer-events-none">
                                    <PiQuotesFill className="w-14 h-14 text-[#f472b6] opacity-90"/>
                                </Box> */}
                                <Box className="absolute bottom-3 right-3 pointer-events-none">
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
                                        className="w-14 h-14 opacity-90"
                                        style={{ fill: "url(#quoteGradient)" }}
                                    />
                                </Box>
                            </Box>
                        );
                    })}
                </Box>
            </Box>

            {/* Buttons */}
            <Box className="flex justify-center gap-8 mt-8">
                <Button
                    onClick={handlePrevClick}
                    disabled={!showPrevButton}
                    aria-label="Previous review"
                    title="Previous review"
                    className="w-10 h-10 rounded-full border bg-white flex items-center justify-center disabled:opacity-30"
                >
                    <FaChevronLeft />
                </Button>

                <Button
                    onClick={handleNextClick}
                    disabled={!showNextButton}
                    aria-label="Next review"
                    title="Next review"
                    className="w-10 h-10 rounded-full border bg-white flex items-center justify-center disabled:opacity-30"
                >
                    <FaChevronRight />
                </Button>
            </Box>
        </>
    );
}