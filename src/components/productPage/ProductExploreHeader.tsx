"use client";

import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Box, ALink, Button } from "@/components/ui-elements/index";
import {
    ICategoryHierarchy,
    ICategoryHierarchyCategory,
    ICategoryHierarchyTag,
} from "@/interface/iCategory";
import { ISeo } from "@/interface/iIVideoTemplate";
import ScrollableFlexRow from "@/components/layout/ScrollableFlexRow";

const INVITATION_VIDEO_SUFFIX = / Invitation Video$/i;

/** Below this width: one-line strip + expand if overflow; at/above: single row + horizontal scroll. */
const TAG_ROW_MOBILE_MAX_PX = 639;

const DEFAULT_TAG_DOT_COLORS = [
    "bg-yellow-400",
    "bg-green-500",
    "bg-purple-500",
    "bg-red-500",
    "bg-blue-500",
    "bg-pink-500",
    "bg-orange-500",
    "bg-amber-600",
    "bg-indigo-500",
    "bg-cyan-500",
] as const;

function hierarchyPillLabel(cat: ICategoryHierarchyCategory): string {
    if (cat.category_title) return cat.category_title;
    const short = cat.category_name.replace(INVITATION_VIDEO_SUFFIX, "").trim();
    return short || cat.category_name;
}

function tagRowLabel(tag: ICategoryHierarchyTag): string {
    if (tag.name) return tag.name;
    if (tag.category_name) return tag.category_name;
    if (tag.id_name) return tag.id_name.replace(/-/g, " ");
    return "Tag";
}

function useIsNarrowTagViewport(): boolean {
    const [narrow, setNarrow] = useState(false);
    useLayoutEffect(() => {
        const mq = window.matchMedia(`(max-width: ${TAG_ROW_MOBILE_MAX_PX}px)`);
        const apply = () => setNarrow(mq.matches);
        apply();
        mq.addEventListener("change", apply);
        return () => mq.removeEventListener("change", apply);
    }, []);
    return narrow;
}


function SubcategorySingleRow({ children }: { children: React.ReactNode }): React.JSX.Element {
    const isNarrow = useIsNarrowTagViewport();
    const [expanded, setExpanded] = useState(false);
    const trackRef = useRef<HTMLDivElement>(null);
    const [overflows, setOverflows] = useState(false);

    const childArray = React.Children.toArray(children).filter(Boolean);

    useLayoutEffect(() => {
        if (!isNarrow || expanded) {
            setOverflows(false);
            return;
        }
        const el = trackRef.current;
        if (!el) return;
        const measure = () => setOverflows(el.scrollWidth > el.clientWidth + 2);
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        window.addEventListener("resize", measure);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [isNarrow, expanded, childArray.length]);

    if (!isNarrow) {
        return (
            <Box className="relative">
                <Box className="flex flex-wrap items-center justify-center gap-3">
                    {childArray}
                </Box>
            </Box>
        );
    }

    const showToggle = overflows || expanded;

    return (
        <Box
            className={`flex min-w-0 gap-1 ${expanded ? "items-start" : "items-center"}`}
        >
            <Box
                ref={trackRef}
                className={
                    expanded
                        ? "flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2"
                        : "flex h-10 max-h-10 min-w-0 flex-1 flex-nowrap items-center gap-3 overflow-hidden"
                }
            >
                {childArray}
            </Box>
            {showToggle && (
                <Button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-0 bg-transparent p-0 text-gray-700 shadow-none outline-none ring-0 transition hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-rose-300 ${expanded ? "mt-0.5" : ""}`}
                    aria-expanded={expanded}
                    aria-label={
                        expanded ? "Show fewer subcategories" : "Show all subcategories"
                    }
                >
                    {expanded ? (
                        <ChevronUp size={22} className="drop-shadow-sm" aria-hidden />
                    ) : (
                        <ChevronDown size={22} className="drop-shadow-sm" aria-hidden />
                    )}
                </Button>
            )}
        </Box>
    );
}

export interface ProductExploreHeaderProps {
    seo: ISeo;
    videoName: string;
    categoryId: number;
    hierarchy?: ICategoryHierarchy;
}

const ProductExploreHeader: React.FC<ProductExploreHeaderProps> = ({
    categoryId,
    hierarchy,
}) => {
    const hierarchyCategories = useMemo(() => {
        const cats = hierarchy?.categories ?? [];
        if (cats.length === 0) return [];
        return [...cats].sort((a, b) => {
            const isAActive = categoryId === a.id;
            const isBActive = categoryId === b.id;
            if (isAActive && !isBActive) return -1;
            if (!isAActive && isBActive) return 1;
            return 0;
        });
    }, [hierarchy, categoryId]);
    const hierarchyTags = useMemo(() => hierarchy?.tags ?? [], [hierarchy]);

    const tagRowItems = useMemo(() => {
        return hierarchyTags.map((tag, index) => {
            const key = String(tag.id ?? tag.id_name ?? index);
            const label = tagRowLabel(tag);
            let rawHref = tag.link ?? tag.url;
            const href = rawHref ? (rawHref.startsWith("/") || rawHref.startsWith("http") ? rawHref : `/${rawHref}`) : undefined;
            const c = tag.color?.trim();
            if (c?.startsWith("#")) {
                return {
                    key,
                    label,
                    href,
                    dotClass: "",
                    dotStyle: { backgroundColor: c } as React.CSSProperties,
                };
            }
            if (c?.startsWith("bg-")) {
                return { key, label, href, dotClass: c, dotStyle: undefined };
            }
            return {
                key,
                label,
                href,
                dotClass: DEFAULT_TAG_DOT_COLORS[index % DEFAULT_TAG_DOT_COLORS.length],
                dotStyle: undefined,
            };
        });
    }, [hierarchyTags]);

    const hasCategories = hierarchyCategories.length > 0;
    const hasTags = hierarchyTags.length > 0;

    return (
        <Box className="max-w-7xl mx-auto px-4">
            {hasCategories && (
                <Box className="mb-2 mt-2 w-full">
                    <ScrollableFlexRow
                        centerWhenFits
                        trackClassName="gap-2 sm:gap-3 pl-3 sm:pl-4 pr-1 sm:pr-2"
                        ariaLabelPrev="Scroll categories left"
                        ariaLabelNext="Scroll categories right"
                    >
                        {hierarchyCategories.map((cat, index) => {
                            const isActive = categoryId === cat.id;
                            let rawHref = cat.link || cat.url || "/";
                            const href = rawHref.startsWith("/") || rawHref.startsWith("http") ? rawHref : `/${rawHref}`;
                            const label = hierarchyPillLabel(cat);
                            const pillClass = `px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-sm sm:text-[15px] font-medium transition-all duration-200 inline-block text-center ${isActive
                                ? "bg-gradient-to-r from-[#f472b6] via-[#f43f5e] to-[#db2777] text-white shadow-md"
                                : "bg-[#f3f4f6] text-[#444] border border-transparent hover:border-rose-600 hover:text-rose-600 hover:bg-rose-50/90"
                                }`;
                            return (
                                <ALink
                                    key={cat.id ?? cat.id_name ?? index}
                                    href={href}
                                    className={`${pillClass} shrink-0`}
                                >
                                    {label}
                                </ALink>
                            );
                        })}
                    </ScrollableFlexRow>
                </Box>
            )}

            {hasTags && (
                <Box className="w-full border-y border-gray-100 py-3 mb-2">
                    <Box className="mx-auto max-w-[1200px] px-2 sm:px-4">
                        <SubcategorySingleRow>
                            {tagRowItems.map((item) => {
                                const rowClass =
                                    "flex shrink-0 items-center gap-2 whitespace-nowrap text-sm text-gray-600 transition hover:text-black";
                                const dot = (
                                    <span
                                        className={`w-2.5 h-2.5 flex-shrink-0 rounded-full ${item.dotClass}`}
                                        style={item.dotStyle}
                                    />
                                );
                                return item.href ? (
                                    <ALink key={item.key} href={item.href} className={rowClass}>
                                        {dot}
                                        {item.label}
                                    </ALink>
                                ) : (
                                    <Button key={item.key} type="button" className={rowClass}>
                                        {dot}
                                        {item.label}
                                    </Button>
                                );
                            })}
                        </SubcategorySingleRow>
                    </Box>
                </Box>
            )}
        </Box>
    );
};

export default ProductExploreHeader;
