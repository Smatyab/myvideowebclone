import { ISearchParams } from "@/interface/base";
import { ICategoryPageData, IPagination, ISApi, ITemplateData } from "@/interface/iCategory";
import {
    urlHasTemplateFilters,
    iSearchParamsToUrlSearchParams,
    serializeISearchParams,
} from "@/utils/templateFilters";
import { ALink, Box, Button, Span, Typography } from "@/components/ui-elements";
import FilterSidebar from "@/components/layout/FilterSidebar";
import TemplatesContainer from "@/components/layout/TemplatesContainer";
import LoadMoreButton from "@/components/pagination/LoadMoreButton";
import { ArrowLeft, ChevronDown, Clapperboard, Filter, SearchX, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface props {
    serverData: ICategoryPageData;
    isLoggedIn: boolean;
    isTouchDevice: boolean;
    isLoading: boolean;
    isLastPage: boolean;
    loadMore?: (isPaginate: boolean, pageNo: number | string) => void;
    value?: ISApi;
    pagination: IPagination;
    softRefresh?: boolean;
    currentPage: number;
    isLoaded?: boolean;
    searchParams?: ISearchParams;
    caricature?: boolean;
}

export default function AllTemplatesData({
    serverData,
    isLoggedIn,
    isTouchDevice,
    isLoading,
    isLastPage,
    loadMore,
    value,
    pagination,
    softRefresh,
    currentPage,
    searchParams,
    caricature,
}: props) {
    const router = useRouter();
    const [showMobileFilter, setShowMobileFilter] = useState(false);
    const [sortBy, setSortBy] = useState("latest");
    const [openSort, setOpenSort] = useState(false);

    const categoryRow =
        serverData.data && !Array.isArray(serverData.data) ? serverData.data : null;
    const templateList: ITemplateData[] = Array.isArray(serverData.data)
        ? serverData.data
        : (categoryRow?.templates ?? []);
    const filterQueryKey = serializeISearchParams(searchParams);
    const resetFiltersHref = serverData.filter_link || serverData.page_link || "/";


    const hasActiveFilters = urlHasTemplateFilters(
        iSearchParamsToUrlSearchParams(searchParams)
    );

    useEffect(() => {
        if (showMobileFilter) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [showMobileFilter]);

    useEffect(() => {
        const sortValue = searchParams?.sort_by;
        if (Array.isArray(sortValue)) {
            setSortBy(String(sortValue[0] || "latest"));
            return;
        }
        setSortBy(String(sortValue || "latest"));
    }, [searchParams]);

    const isFilteredView = hasActiveFilters;

    const handleSortChange = (nextSort: string) => {
        setSortBy(nextSort);
        setOpenSort(false);

        const currentParams = iSearchParamsToUrlSearchParams(searchParams);
        currentParams.delete("page");
        currentParams.set("sort_by", nextSort);

        const currentPath = serverData.filter_link || serverData.page_link || window.location.pathname;
        router.push(`${currentPath}?${currentParams.toString().replace(/%20/g, "+")}`, { scroll: true });
    };

    return (
        <>
            {categoryRow ? (
                <Box className="max-sm:px-[5px] px-[5px] max-w-[1600px] mx-auto">
                    <Box className="flex gap-6 items-start lg:px-8 relative">

                        <Box className="hidden lg:block sticky top-24 self-start shrink-0">
                            <FilterSidebar
                                searchParams={searchParams ?? {}}
                                category_id={categoryRow.category_id}
                                filter_link={serverData.filter_link}
                            />
                        </Box>

                        {/* Mobile Drawer Overlay */}
                        {showMobileFilter && (
                            <Box
                                className="lg:hidden fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm transition-opacity"
                                onClick={() => setShowMobileFilter(false)}
                            />
                        )}

                        <Box
                            className={`lg:hidden fixed inset-x-0 bottom-0 z-[101] w-full overflow-hidden bg-white shadow-2xl transition-transform duration-300 transform rounded-t-[28px] pb-[env(safe-area-inset-bottom)] ${showMobileFilter ? "translate-y-0" : "translate-y-full"}`}
                        >
                            <Box className="flex justify-center pt-2 pb-1 shrink-0 sticky top-0 bg-white z-5">
                                <Box className="w-12 h-1.5 rounded-full bg-gray-300" />
                            </Box>
                            <FilterSidebar
                                searchParams={searchParams ?? {}}
                                category_id={categoryRow.category_id}
                                filter_link={serverData.filter_link}
                                onClose={() => setShowMobileFilter(false)}
                            />
                        </Box>

                        <Box className="flex-1 lg:px-6 pb-1 lg:pb-0">
                            <Box className="flex justify-between items-start flex-wrap gap-3 mb-2">
                                <Box className="text-left">
                                    <Typography
                                        variant="h2"
                                        className="text-2xl font-bold tracking-tight text_linear md:hidden"
                                    >
                                        {serverData.pagination.total}+ {categoryRow.category_name}
                                    </Typography>
                                    <Typography
                                        variant="h2"
                                        className="text-2xl md:text-2xl font-bold tracking-tight text_linear hidden md:block"
                                    >
                                        <Span className="text-slate-700 font-semibold">
                                            {categoryRow.category_name}
                                        </Span>
                                    </Typography>

                                    <Typography
                                        className="text-gray-500 font-normal tracking-tight hidden md:block"
                                        textSize="text-sm"
                                    >
                                        Showing{" "}
                                        <Span className="text-slate-900 font-bold">
                                            {isFilteredView
                                                ? serverData.pagination.total
                                                : `${serverData.pagination.total}+`}
                                        </Span>
                                        {isFilteredView
                                            ? ` of ${serverData.pagination.total} templates`
                                            : " templates"}
                                    </Typography>
                                </Box>

                                <Box className="relative hidden lg:block">

                                    <Box className="flex items-center gap-2">
                                        <Typography className="text-sm font-medium text-gray-500">
                                            Sort by :
                                        </Typography>

                                        {/* Button */}
                                        <Box
                                            onClick={() => setOpenSort(!openSort)}
                                            className="flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer bg-white/70 backdrop-blur-md border border-gray-200 shadow-sm hover:shadow-md transition-all"
                                        >
                                            <Typography className="text-sm font-semibold text-slate-700 capitalize">
                                                {sortBy === "latest" && "Latest"}
                                                {sortBy === "popular" && "Most Popular"}
                                                {sortBy === "oldest" && "Oldest"}
                                                {sortBy === "low_to_high" && "Low to High"}
                                                {sortBy === "high_to_low" && "High to Low"}
                                            </Typography>

                                            <ChevronDown
                                                size={16}
                                                className={`transition-transform ${openSort ? "rotate-180" : ""}`}
                                            />
                                        </Box>
                                    </Box>

                                    {openSort && (
                                        <Box className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                                            {[
                                                { label: "Latest", value: "latest" },
                                                { label: "Most Popular", value: "popular" },
                                                { label: "Oldest", value: "oldest" },
                                                { label: "Low to High", value: "low_to_high" },
                                                { label: "High to Low", value: "high_to_low" }
                                            ].map((item) => (
                                                <Box
                                                    key={item.value}
                                                    onClick={() => handleSortChange(item.value)}
                                                    className={`px-4 py-2 text-sm cursor-pointer transition-all ${sortBy === item.value ? "bg-pink-50 text-pink-600 font-semibold" : "text-gray-600 hover:bg-gray-100 hover:text-pink-600"}`}
                                                >
                                                    {item.label}
                                                </Box>
                                            ))}

                                        </Box>
                                    )}
                                </Box>
                            </Box>

                            <Box className="lg:hidden relative">
                                <Box className="fixed z-[90] bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[200px]">
                                    <Box className="flex items-center gap-1.5 px-1.5 py-1.5 bg-[rgba(226,31,73,0.37)] backdrop-blur-md  rounded-[999px] shadow-[0_6px_20px_rgba(131,2,38,0.15)]">

                                        <Button
                                            type="button"
                                            onClick={() => {
                                                setOpenSort(false);
                                                setShowMobileFilter(true);
                                            }}
                                            className="flex-1 flex items-center justify-center gap-1 px-4 py-2 text-white font-medium rounded-[999px] bg-rose-500/60  hover:bg-rose-500/20 transition"
                                        >
                                            <Filter className="w-3.5 h-3.5" />
                                            <Span className="text-[14px] font-[Playfair_Display] text-white">Filter</Span>
                                        </Button>
                                        <Box className="w-[1px] h-6 bg-white/40"></Box>

                                        <Button
                                            type="button"
                                            onClick={() => setOpenSort((v) => !v)}
                                            className="flex-1 flex items-center justify-center gap-1 px-4 py-2 text-white font-medium rounded-[999px] bg-rose-500/60 hover:bg-rose-500/20 transition"
                                        >
                                            <Span className="text-[14px] font-[Playfair_Display] text-white">Sort</Span>
                                            <ChevronDown
                                                size={18}
                                                className={`transition-transform ${openSort ? "rotate-180" : ""}`}
                                            />
                                        </Button>
                                    </Box>
                                    {openSort && (
                                        <Box className="absolute left-0 right-0 bottom-[68px] mx-auto w-[calc(100%-24px)] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                                            {[
                                                { label: "Latest", value: "latest" },
                                                { label: "Most Popular", value: "popular" },
                                                { label: "Oldest", value: "oldest" },
                                                { label: "Low to High", value: "low_to_high" },
                                                { label: "High to Low", value: "high_to_low" }
                                            ].map((item) => (
                                                <Box
                                                    key={item.value}
                                                    onClick={() => handleSortChange(item.value)}
                                                    className={`px-4 py-3 text-sm cursor-pointer transition-all border-b border-gray-50 ${sortBy === item.value ? "bg-pink-50 text-pink-600 font-semibold" : "text-gray-700 hover:bg-gray-50"}`}
                                                >
                                                    {item.label}
                                                </Box>
                                            ))}
                                        </Box>
                                    )}
                                </Box>
                            </Box>

                            {templateList.length > 0 || !isLastPage ? (
                                <TemplatesContainer
                                    templates={templateList}
                                    isLoggedIn={isLoggedIn}
                                    isTouchDevice={isTouchDevice}
                                />
                            ) : isFilteredView ? (
                                <Box className="py-12 px-4 text-center rounded-2xl border border-rose-100 bg-rose-50/40">
                                    <Typography className="text-slate-700 font-semibold">
                                        No templates match these filters
                                    </Typography>
                                    <Typography
                                        textSize="text-sm"
                                        className="text-gray-500 mt-2"
                                    >
                                        Try clearing filters or choosing fewer options.
                                    </Typography>
                                    <ALink href={resetFiltersHref} className="inline-flex mt-4">
                                        <Button
                                            type="button"
                                            className="rounded-xl bg-gradient-to-r from-pink-400 via-rose-500 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_24px_-12px_rgba(244,63,94,0.7)] transition-all duration-300 hover:scale-[1.01] active:scale-[0.98]"
                                        >
                                            View All Templates
                                        </Button>
                                    </ALink>
                                </Box>
                            ) : (
                                <Box
                                    className="py-10 sm:py-14 md:py-16"
                                    role="status"
                                    aria-live="polite"
                                >
                                    <Box className="relative max-w-lg mx-auto text-center">
                                        <Box className="pointer-events-none absolute inset-0 -z-10 mx-auto max-w-sm">
                                            <Box className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-rose-200/35 via-pink-100/50 to-fuchsia-100/35 blur-3xl" />
                                        </Box>

                                        <Box className="relative mx-auto mb-8 flex h-[7.5rem] w-[7.5rem] items-center justify-center sm:h-36 sm:w-36">
                                            <Box className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-100/90 via-white to-pink-50/95 shadow-[0_24px_48px_-12px_rgba(225,29,72,0.22)] ring-1 ring-rose-100/80" />
                                            <Clapperboard
                                                className="relative z-[1] h-14 w-14 text-rose-400 sm:h-16 sm:w-16"
                                                strokeWidth={1.35}
                                                aria-hidden
                                            />
                                            <Box className="absolute -bottom-0.5 -right-0.5 z-[2] flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md ring-2 ring-rose-50">
                                                <SearchX
                                                    className="h-6 w-6 text-rose-700"
                                                    strokeWidth={2}
                                                    aria-hidden
                                                />
                                            </Box>
                                            <Sparkles
                                                className="absolute -right-1 top-0 h-6 w-6 text-amber-400/90 drop-shadow-sm sm:h-7 sm:w-7"
                                                strokeWidth={1.5}
                                                aria-hidden
                                            />
                                            <Sparkles
                                                className="absolute -left-2 top-4 h-5 w-5 text-pink-300/95 sm:-left-3"
                                                strokeWidth={1.5}
                                                aria-hidden
                                            />
                                        </Box>

                                        <Typography
                                            variant="h2"
                                            className="text-[1.35rem] sm:text-2xl md:text-[1.65rem] font-bold tracking-tight text-slate-800 mb-3"
                                        >
                                            No Templates found
                                        </Typography>
                                        <Typography
                                            textSize="text-sm sm:text-[15px] md:text-base"
                                            className="text-gray-500 leading-relaxed max-w-md mx-auto"
                                        >
                                            We couldn&apos;t find any templates matching your filters. Try adjusting your
                                            filters or explore other categories.
                                        </Typography>
                                        <ALink href={resetFiltersHref} className="inline-flex mt-6">
                                            <Button
                                                type="button"
                                                className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-400 via-rose-500 to-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_-14px_rgba(244,63,94,0.7)] transition-all duration-300 hover:scale-[1.01] active:scale-[0.98]"
                                            >
                                                <ArrowLeft className="w-5 h-5" />
                                                Go Back
                                            </Button>
                                        </ALink>
                                    </Box>
                                </Box>
                            )}

                            <LoadMoreButton
                                currentPage={currentPage}
                                pagination={pagination}
                                isLoggedIn={isLoggedIn}
                                isLoading={isLoading}
                                isLastPage={isLastPage}
                                softRefresh={softRefresh}
                                onClick={(isPaginate: boolean, pageNo: number | string) =>
                                    loadMore && loadMore(isPaginate, pageNo)
                                }
                            />
                        </Box>
                    </Box>
                </Box>
            ) : null}
        </>
    );
}
