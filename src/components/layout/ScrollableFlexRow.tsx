"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Box, Button } from "@/components/ui-elements/index";

export interface ScrollableFlexRowProps {
    children: React.ReactNode;
    trackClassName?: string;
    ariaLabelPrev?: string;
    ariaLabelNext?: string;
    centerWhenFits?: boolean;
}

export default function ScrollableFlexRow({
    children,
    trackClassName,
    ariaLabelPrev = "Scroll left",
    ariaLabelNext = "Scroll right",
    centerWhenFits = false,
}: ScrollableFlexRowProps): React.JSX.Element {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [scrollable, setScrollable] = useState(false);
    const [canLeft, setCanLeft] = useState(false);
    const [canRight, setCanRight] = useState(false);

    const updateScrollState = useCallback(() => {
        if (typeof window === "undefined") return;
        requestAnimationFrame(() => {
            const el = scrollRef.current;
            if (!el) return;
            const maxScroll = el.scrollWidth - el.clientWidth;
            const isScrollable = maxScroll > 2;
            setScrollable(isScrollable);
            if (!isScrollable) {
                setCanLeft(false);
                setCanRight(false);
                return;
            }
            setCanLeft(el.scrollLeft > 2);
            setCanRight(el.scrollLeft < maxScroll - 2);
        });
    }, []);

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        updateScrollState();
        const onScroll = () => updateScrollState();
        el.addEventListener("scroll", onScroll, { passive: true });
        const ro = new ResizeObserver(() => updateScrollState());
        ro.observe(el);
        return () => {
            el.removeEventListener("scroll", onScroll);
            ro.disconnect();
        };
    }, [updateScrollState]);

    const scrollByDir = (dir: -1 | 1) => {
        const el = scrollRef.current;
        if (!el) return;
        const step = Math.max(200, Math.floor(el.clientWidth * 0.75));
        el.scrollBy({ left: dir * step, behavior: "smooth" });
    };

    const btnBase =
        "shrink-0 flex items-center justify-center w-9 h-9 text-gray-700 transition-opacity disabled:opacity-25 disabled:pointer-events-none";

    return (
        <Box className={`relative flex w-full items-center gap-1 sm:gap-2 ${centerWhenFits ? "justify-center" : ""}`}>
            <Button
                type="button"
                onClick={() => scrollByDir(-1)}
                disabled={!scrollable || !canLeft}
                className={btnBase}
                aria-label={ariaLabelPrev}
                // Always reserve the width; only hide visually when not scrollable
                style={{ visibility: scrollable ? "visible" : "hidden" }}
            >
                <ChevronLeft size={20} strokeWidth={2.25} />
            </Button>
            <Box
                ref={scrollRef}
                className={`min-w-0 flex-1 touch-pan-x flex flex-nowrap items-center overflow-x-auto scroll-smooth scroll_none ${trackClassName ?? ""}`.trim()}
            >
                {children}
            </Box>
            <Button
                type="button"
                onClick={() => scrollByDir(1)}
                disabled={!scrollable || !canRight}
                className={btnBase}
                aria-label={ariaLabelNext}
                style={{ visibility: scrollable ? "visible" : "hidden" }}
            >
                <ChevronRight size={20} strokeWidth={2.25} />
            </Button>
        </Box>
    );
}
