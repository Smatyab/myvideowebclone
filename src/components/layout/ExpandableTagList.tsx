"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Box, Button } from "@/components/ui-elements/index";

const DESKTOP_MIN_PX = 1024;

export interface ExpandableTagListProps {
    collapseThreshold?: number;
    expandAriaLabel?: string;
    collapseAriaLabel?: string;
    fullyHiddenUntilExpanded?: boolean;
    expandButtonLabel?: string;
    collapseButtonLabel?: string;
    children: React.ReactNode;
}


export default function ExpandableTagList({
    collapseThreshold = 4,
    expandAriaLabel = "Show more tags",
    collapseAriaLabel = "Show fewer tags",
    fullyHiddenUntilExpanded = false,
    expandButtonLabel = "Show all subcategories",
    collapseButtonLabel = "Hide subcategories",
    children,
}: ExpandableTagListProps): React.JSX.Element {
    const [expanded, setExpanded] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);

    const childArray = React.Children.toArray(children).filter(Boolean);

    useEffect(() => {
        const mq = window.matchMedia(`(min-width: ${DESKTOP_MIN_PX}px)`);
        const apply = () => setIsDesktop(mq.matches);
        apply();
        mq.addEventListener("change", apply);
        return () => mq.removeEventListener("change", apply);
    }, []);

    if (fullyHiddenUntilExpanded) {
        if (childArray.length === 0) {
            return <></>;
        }

        if (isDesktop) {
            return (
                <Box className="relative px-1 sm:px-0">
                    <Box className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-1 sm:px-2">
                        {childArray}
                    </Box>
                </Box>
            );
        }

        return (
            <Box className="relative px-1 sm:px-0">
                {!expanded ? (
                    <Box className="flex justify-center py-1">
                        <Button
                            type="button"
                            onClick={() => setExpanded(true)}
                            className="inline-flex items-center gap-2 rounded-full border border-rose-200/90 bg-white px-4 py-2.5 text-sm font-semibold text-rose-600 shadow-sm transition hover:bg-rose-50"
                            aria-expanded={false}
                            aria-label={expandAriaLabel ?? expandButtonLabel}
                        >
                            <ChevronDown size={18} aria-hidden />
                            {expandButtonLabel}
                        </Button>
                    </Box>
                ) : (
                    <>
                        <Box className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-1 sm:px-2">
                            {childArray}
                        </Box>
                        <Box className="mt-3 flex justify-center">
                            <Button
                                type="button"
                                onClick={() => setExpanded(false)}
                                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 shadow-sm transition hover:bg-gray-50"
                                aria-expanded
                                aria-label={collapseAriaLabel ?? collapseButtonLabel}
                            >
                                <ChevronUp size={18} aria-hidden />
                                {collapseButtonLabel}
                            </Button>
                        </Box>
                    </>
                )}
            </Box>
        );
    }

    const canToggle = !isDesktop && childArray.length > collapseThreshold;
    const visibleChildren =
        canToggle && !expanded ? childArray.slice(0, collapseThreshold) : childArray;
    const collapsedClip = canToggle && !expanded;

    return (
        <Box className="relative px-1 sm:px-0">
            <Box
                className={`flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:gap-3 transition-all duration-300 ${
                    collapsedClip
                        ? "max-h-10 overflow-hidden pr-11 sm:pr-12"
                        : "lg:justify-center"
                }`}
            >
                {visibleChildren}
            </Box>
            {canToggle && (
                <Box className="absolute right-0 top-0 z-1 sm:right-1">
                    <Button
                        type="button"
                        onClick={() => setExpanded(!expanded)}
                        className=" text-gray-600"
                        aria-label={expanded ? collapseAriaLabel : expandAriaLabel}
                    >
                        {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </Button>
                </Box>
            )}
        </Box>
    );
}
