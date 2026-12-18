"use client";

import React, { useMemo } from "react";
import { ALink, Box, Button } from "@/components/ui-elements/index";
import ScrollableFlexRow from "@/components/layout/ScrollableFlexRow";
import ExpandableTagList from "@/components/layout/ExpandableTagList";
import {
    ICategoryHierarchyCategory,
    ICategoryHierarchyTag,
} from "@/interface/iCategory";

const INVITATION_VIDEO_SUFFIX = / Invitation Video$/i;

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

function getCategoryLabel(category: ICategoryHierarchyCategory): string {
    if (category.category_title) return category.category_title;
    const short = category.category_name.replace(INVITATION_VIDEO_SUFFIX, "").trim();
    return short || category.category_name;
}

function getTagLabel(tag: ICategoryHierarchyTag): string {
    if (tag.name) return tag.name;
    if (tag.category_name) return tag.category_name;
    if (tag.id_name) return tag.id_name.replace(/-/g, " ");
    return "Tag";
}

function isCategoryActive(
    category: ICategoryHierarchyCategory,
    currentIdName: string,
    currentCategoryId: number,
): boolean {
    return (
        Boolean(currentIdName && currentIdName === category.id_name) ||
        (currentCategoryId > 0 && category.id > 0 && currentCategoryId === category.id)
    );
}

export interface CategoryPillsProps {
    hierarchyCategories: ICategoryHierarchyCategory[];
    hierarchyTags: ICategoryHierarchyTag[];
    currentIdName: string;
    currentCategoryId: number;
}

export default function CategoryPills({
    hierarchyCategories,
    hierarchyTags,
    currentIdName,
    currentCategoryId,
}: CategoryPillsProps): React.JSX.Element {
    const sortedHierarchyCategories = useMemo(() => {
        const categories = [...(hierarchyCategories || [])];
        return categories.sort((a, b) =>
            Number(isCategoryActive(b, currentIdName, currentCategoryId)) -
            Number(isCategoryActive(a, currentIdName, currentCategoryId)),
        );
    }, [hierarchyCategories, currentIdName, currentCategoryId]);

    const tagRowItems = useMemo(
        () =>
            (hierarchyTags || []).map((tag, index) => {
                const key = String(tag.id ?? tag.id_name ?? index);
                const label = getTagLabel(tag);
                const href = tag.link ?? tag.url;
                const color = tag.color?.trim();

                if (color?.startsWith("#")) {
                    return {
                        key,
                        label,
                        href,
                        dotClass: "",
                        dotStyle: { backgroundColor: color } as React.CSSProperties,
                    };
                }

                return {
                    key,
                    label,
                    href,
                    dotClass:
                        color?.startsWith("bg-") ||
                        DEFAULT_TAG_DOT_COLORS[index % DEFAULT_TAG_DOT_COLORS.length],
                    dotStyle: undefined,
                };
            }),
        [hierarchyTags],
    );

    return (
        <>
            {sortedHierarchyCategories.length > 0 && (
                <Box className="mb-2 mt-2 w-full px-3 sm:px-5 md:px-6" style={{ minHeight: '2.75rem' }}>
                    <ScrollableFlexRow
                        centerWhenFits
                        trackClassName="gap-2 sm:gap-3 pr-1 sm:pr-2"
                        ariaLabelPrev="Scroll categories left"
                        ariaLabelNext="Scroll categories right"
                    >
                        {sortedHierarchyCategories.map((category, index) => {
                            const isActive = isCategoryActive(
                                category,
                                currentIdName,
                                currentCategoryId,
                            );
                            const href = category.link || category.url || "/";
                            const label = getCategoryLabel(category);
                            const pillClass = `px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-sm sm:text-[15px] font-medium transition-all duration-200 inline-block text-center ${isActive
                                ? "bg-gradient-to-r from-[#f472b6] via-[#f43f5e] to-[#db2777] text-white shadow-md"
                                : "bg-[#f3f4f6] text-[#444] border border-transparent hover:border-rose-600 hover:text-rose-600 hover:bg-rose-50/90"
                                }`;

                            return (
                                <ALink
                                    key={category.id ?? category.id_name ?? index}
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

            {tagRowItems.length > 0 && (
                <Box className="mb-4 w-full border-y py-3">
                    <Box className="mx-auto max-w-300 px-2 sm:px-4">
                        <ExpandableTagList
                            collapseThreshold={1}
                            expandAriaLabel="Expand tags"
                            collapseAriaLabel="Collapse tags"
                        >
                            {tagRowItems.map((item) => {
                                const rowClass =
                                    "flex shrink-0 items-center gap-2 whitespace-nowrap text-sm text-gray-600 transition hover:text-rose-600";
                                const dot = (
                                    <span
                                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dotClass}`}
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
                        </ExpandableTagList>
                    </Box>
                </Box>
            )}
        </>
    );
}
