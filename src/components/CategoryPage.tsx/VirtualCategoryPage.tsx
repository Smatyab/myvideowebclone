"use client";
import React, { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Filter, ChevronDown, ChevronsUp } from "lucide-react";
import {
  iSearchParamsToUrlSearchParams,
  urlHasTemplateFilters,
} from "@/utils/templateFilters";
import {
  FALLBACK_PAGINATION,
  findFirstParsedApiVirtual,
  findParsedApiVirtualForContent,
  isGenericApiVirtualLabel,
  readApiVirtualBlock,
  resolveVirtualCurrentIdName,
  resolveParentCategoryHighlightId,
  resolveVirtualFilterCategoryId,
  SORT_OPTIONS,
  sortOptionLabel,
  stripTrailingNumericPageSegment,
} from "@/utils/virtualCategoryPageHelpers";
import toast from "react-hot-toast";
import api from "@/services/api";
import dynamic from "next/dynamic";
import LoadingAndErrorLayout from "@/components/loading/LoadingAndErrorLayout";
import {
  ICategoryPageData,
  IPagination,
  ISContent,
  ISContents,
  IPreBreadcrumb,
  ITemplateData,
} from "@/interface/iCategory";
import {
  ALink,
  Box,
  Button,
  Span,
  Typography,
} from "@/components/ui-elements/index";
import Breadcrumb from "@/components/CategoryPage.tsx/Breadcrumb";
import { getPublicDomain } from "@/utils/utils";
import CustomHead from "@/components/seo-meta/CustomHead";
import { getFilterArray } from "@/utils/searchParamsUtils";
import { ISearchParams } from "@/interface/base";
import type { IProductPage } from "@/interface/iIVideoTemplate";
import TemplateBox from "@/components/layout/TemplateBox";
import { useScreenWidth } from "@/utils/screen-size";
import CategoryPills from "@/components/CategoryPage.tsx/component/CategoryPills";
import FilterSidebar from "@/components/layout/FilterSidebar";
import { API_TYPE } from "@/utils/enum";
import { IAllReviewsBase } from "@/interface/iReview";
import CategoryItemListCarouselSnippet from "@/components/seo-meta/CategoryItemListCarouselSnippet";
import BreadCrumbSnippet from "@/components/seo-meta/BreadCrumbSnippet";
import LoadMoreButton from "@/components/pagination/LoadMoreButton";
import ProductsSnippet from "@/components/seo-meta/ProductsSnippet";

const Footer = dynamic(() => import("@/components/footer/Footer"), { ssr: true });
const ContentBox = dynamic(() => import("@/components/seoContent/seoContent/ContentBox").then(m => m.ContentBox), { ssr: true });
const WhyUs = dynamic(() => import("@/components/landingSection/WhyUs"), { ssr: true });
const WritePageReview = dynamic(() => import("../pageReview/WritePageReview"), { ssr: false });
const DynamicFaqsBox = dynamic(() => import("@/components/landingSection/FaqsBox"), { ssr: true });

/** Empty state when sidebar filters are on but no templates match — gives a reset link instead of a blank grid. */
function VirtualFilteredEmptyState({
  resetHref,
}: {
  resetHref: string;
}): React.JSX.Element {
  return (
    <Box
      className="rounded-2xl border border-rose-100 bg-rose-50/40 px-4 py-12 text-center"
      role="status"
      aria-live="polite"
    >
      <Typography className="font-semibold text-slate-700">
        No templates match these filters
      </Typography>
      <Typography textSize="text-sm" className="mt-2 text-gray-500">
        Try clearing filters or choosing fewer options.
      </Typography>
      <ALink href={resetHref || "/"} className="mt-4 inline-flex">
        <Button className="rounded-xl bg-linear-to-r from-pink-400 via-rose-500 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_24px_-12px_rgba(244,63,94,0.7)] transition-all duration-300 hover:scale-[1.01] active:scale-[0.98]">
          View All Templates
        </Button>
      </ALink>
    </Box>
  );
}


function VirtualListingWithMobileFilters({
  searchParams,
  filterCategoryId,
  filterLink,
  pageLink,
  listTotal,
  categoryName,
  blockTitle,
  isLastPage,
  templateCount,
  children,
}: {
  searchParams: ISearchParams;
  filterCategoryId: number;
  filterLink: string;
  pageLink: string;
  listTotal: number;
  categoryName: string;
  blockTitle?: string;
  isLastPage: boolean;
  templateCount: number;
  children: ReactNode;
}): React.JSX.Element {
  const router = useRouter();
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [openSort, setOpenSort] = useState(false);
  const [sortBy, setSortBy] = useState("latest");

  useEffect(() => {
    document.body.style.overflow = showMobileFilter ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showMobileFilter]);

  useEffect(() => {
    const v = searchParams?.sort_by;
    setSortBy(String(Array.isArray(v) ? v[0] || "latest" : v || "latest"));
  }, [searchParams]);

  /** Updates URL `sort_by` and clears `page` so sort applies from page 1 (same path as filter link). */
  function handleSortChange(nextSort: string): void {
    setSortBy(nextSort);
    setOpenSort(false);
    const params = iSearchParamsToUrlSearchParams(searchParams);
    params.delete("page");
    params.set("sort_by", nextSort);
    const path =
      filterLink ||
      pageLink ||
      (typeof window !== "undefined" ? window.location.pathname : "/");
    router.push(`${path}?${params.toString().replace(/%20/g, "+")}`, {
      scroll: true,
    });
  }

  const hasFilteredView = urlHasTemplateFilters(
    iSearchParamsToUrlSearchParams(searchParams),
  );
  const totalSuffix = hasFilteredView || isLastPage ? "" : "+";
  const listingHeading = blockTitle?.trim() || categoryName;
  const resetFiltersHref = filterLink || pageLink || "/";

  return (
    <Box className="relative w-full">
      <Box className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
        <Box className="hidden shrink-0 lg:block lg:w-75 lg:sticky lg:top-24 lg:self-start">
          <FilterSidebar
            searchParams={searchParams}
            category_id={filterCategoryId}
            filter_link={filterLink}
            className="w-full shadow-md lg:shadow-lg"
          />
        </Box>

        {showMobileFilter ? (
          <Box
            className="fixed inset-0 z-100 bg-black/50 backdrop-blur-sm transition-opacity lg:hidden"
            onClick={() => setShowMobileFilter(false)}
            aria-hidden
          />
        ) : null}

        <Box
          className={`fixed inset-x-0 bottom-0 z-101 w-full max-h-[90vh] overflow-y-auto overscroll-contain rounded-t-[28px] bg-white pb-[env(safe-area-inset-bottom)] shadow-2xl transition-transform duration-300 lg:hidden ${showMobileFilter ? "translate-y-0" : "translate-y-full"
            }`}
        >
          <Box className="sticky top-0 z-5 flex shrink-0 justify-center bg-white pb-1 pt-2">
            <Box className="h-1.5 w-12 rounded-full bg-gray-300" />
          </Box>
          <FilterSidebar
            searchParams={searchParams}
            category_id={filterCategoryId}
            filter_link={filterLink}
            onClose={() => setShowMobileFilter(false)}
          />
        </Box>

        <Box className="min-w-0 flex-1 lg:px-6">
          <Box className="mb-2 flex flex-wrap items-start justify-between gap-3">
            <Box className="min-w-0 flex-1 text-left">
              <Typography
                variant="h2"
                className="text-xl md:text-2xl font-bold tracking-tight text_linear"
              >
                <Span className="font-semibold text-slate-700">
                  {listingHeading}
                </Span>
              </Typography>
              <Typography
                textSize="text-sm"
                className="mt-1 text-gray-600"
              >
                Showing{" "}
                <Span className="font-semibold text-slate-900">
                  {hasFilteredView ? listTotal : `${listTotal}${totalSuffix}`}
                </Span>
                {hasFilteredView
                  ? ` of ${listTotal} template${listTotal === 1 ? "" : "s"}`
                  : ` template${listTotal === 1 ? "" : "s"}`}
              </Typography>
            </Box>

            <Box className="relative hidden shrink-0 lg:block">
              <Box className="flex items-center gap-2">
                <Typography className="text-sm font-medium text-gray-500">
                  Sort by :
                </Typography>
                <Box
                  onClick={() => setOpenSort(!openSort)}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white/70 px-4 py-2 shadow-sm backdrop-blur-md transition-all hover:shadow-md"
                >
                  <Typography className="text-sm font-semibold capitalize text-slate-700">
                    {sortOptionLabel(sortBy)}
                  </Typography>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${openSort ? "rotate-180" : ""}`}
                  />
                </Box>
              </Box>

              {openSort ? (
                <Box className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl">
                  {SORT_OPTIONS.map((opt) => (
                    <Box
                      key={opt.value}
                      onClick={() => handleSortChange(opt.value)}
                      className={`cursor-pointer px-4 py-2 text-sm transition-all ${sortBy === opt.value
                        ? "bg-pink-50 font-semibold text-pink-600"
                        : "text-gray-600 hover:bg-gray-100 hover:text-pink-600"
                        }`}
                    >
                      {opt.label}
                    </Box>
                  ))}
                </Box>
              ) : null}
            </Box>
          </Box>

          <Box className="lg:hidden">
            <Box className="fixed bottom-3 left-1/2 z-90 w-[calc(100%-24px)] max-w-50 -translate-x-1/2">
              <Box className="flex items-center gap-1.5 rounded-[999px] bg-[rgba(226,31,73,0.37)] px-1.5 py-1.5 shadow-[0_6px_20px_rgba(131,2,38,0.15)] backdrop-blur-md">
                <Button
                  onClick={() => {
                    setOpenSort(false);
                    setShowMobileFilter(true);
                  }}
                  className="flex flex-1 items-center justify-center gap-1 rounded-[999px] bg-rose-500/60 px-4 py-2 font-medium text-white transition hover:bg-rose-500/20"
                >
                  <Filter className="h-3.5 w-3.5" />
                  <span className="font-[Playfair_Display] text-[14px] text-white">
                    Filter
                  </span>
                </Button>
                <Box className="h-6 w-px bg-white/40" />
                <Button
                  onClick={() => setOpenSort((v) => !v)}
                  className="flex flex-1 items-center justify-center gap-1 rounded-[999px] bg-rose-500/60 px-4 py-2 font-medium text-white transition hover:bg-rose-500/20"
                >
                  <span className="font-[Playfair_Display] text-[14px] text-white">
                    Sort
                  </span>
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${openSort ? "rotate-180" : ""}`}
                  />
                </Button>
              </Box>
            </Box>

            {openSort ? (
              <>
                <Box
                  className="fixed inset-0 z-92 bg-black/30 lg:hidden"
                  onClick={() => setOpenSort(false)}
                  aria-hidden
                />
                <Box
                  role="listbox"
                  aria-label="Sort templates"
                  className="fixed bottom-18 left-1/2 z-95 w-[calc(100%-24px)] max-w-70 -translate-x-1/2 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl lg:hidden"
                >
                  {SORT_OPTIONS.map((item) => (
                    <Box
                      key={item.value}
                      role="option"
                      onClick={() => handleSortChange(item.value)}
                      className={`cursor-pointer border-b border-gray-50 px-4 py-3 text-sm transition-colors last:border-b-0 ${sortBy === item.value
                        ? "bg-pink-50 font-semibold text-pink-600"
                        : "text-gray-700 hover:bg-gray-50"
                        }`}
                    >
                      {item.label}
                    </Box>
                  ))}
                </Box>
              </>
            ) : null}
          </Box>

          <Box className="pb-6 lg:pb-0">
            {templateCount > 0 ? (
              children
            ) : hasFilteredView ? (
              <VirtualFilteredEmptyState resetHref={resetFiltersHref} />
            ) : (
              <Typography variant="p" className="text-sm text-slate-500">
                No templates in this block.
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

const VIRTUAL_LOAD_MORE_BTN =
  "min-w-[240px] px-8 py-3 rounded-full border border-[#e4a6b8] text-[#c75a7a] font-semibold text-[15px] bg-white/40 backdrop-blur-sm hover:bg-[#fbe8ee] hover:text-[#b44769] transition-all duration-200 shadow-sm";

function VirtualApiVirtualBlock({
  item,
  pageSlug,
  searchParams,
  raw,
  isTouchDevice,
  isLoggedIn,
}: {
  item: ISContents;
  pageSlug: string;
  searchParams: ISearchParams;
  raw: ICategoryPageData;
  isTouchDevice: boolean;
  isLoggedIn: boolean;
}): React.JSX.Element {
  const screenWidth = useScreenWidth();
  const contentId = item.id;

  const seed = readApiVirtualBlock(item.value);
  const [templates, setTemplates] = useState<ITemplateData[]>(
    () => seed?.data ?? [],
  );
  const [pagination, setPagination] = useState<IPagination>(
    () => seed?.pagination ?? FALLBACK_PAGINATION,
  );
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState(false);

  useEffect(() => {
    const next = readApiVirtualBlock(item.value);
    if (next) {
      setTemplates(next.data);
      setPagination(next.pagination ?? FALLBACK_PAGINATION);
      setLoadMoreError(false);
    }
  }, [item.value, contentId]);

  const valueBlock = readApiVirtualBlock(item.value);
  if (!valueBlock && templates.length === 0) {
    return (
      <Box className="mx-auto max-w-6xl px-4 py-4 text-sm text-amber-900 sm:px-6">
        api_virtual: missing <code>value.data</code> array from server.
      </Box>
    );
  }

  const listTotal = pagination.total ?? templates.length;
  const categoryName =
    templates[0]?.category_name ??
    valueBlock?.title ??
    raw.seo?.h1_tag ??
    "Templates";
  const filterHref = raw.filter_link ?? raw.page_link ?? "";
  const filterCategoryId = resolveVirtualFilterCategoryId(raw, templates);
  const isLastPage = pagination.isLastPage ?? true;

  /** Fetches next page via same `getPage` as CategoryPage, then appends templates for this content block id. */
  function handleLoadMore(): void {
    if (pagination.isLastPage || loadMoreLoading) return;
    const nextPage = (pagination.current_page ?? 1) + 1;
    const slugBase = stripTrailingNumericPageSegment(pageSlug);
    setLoadMoreLoading(true);
    setLoadMoreError(false);
    api
      .getPage({
        slug: slugBase,
        filter: getFilterArray(searchParams, true),
        page: nextPage,
      })
      .then((res: ICategoryPageData | IProductPage): void => {
        setLoadMoreLoading(false);
        if (res.type === "product_page" || !res.success) {
          toast.error(
            res.type === "product_page"
              ? "Could not load more"
              : (res as ICategoryPageData).msg || "Could not load more",
          );
          setLoadMoreError(true);
          return;
        }
        const data = res as ICategoryPageData;
        const nextParsed = findParsedApiVirtualForContent(data, contentId);
        if (!nextParsed?.data?.length) {
          toast.error("No more templates");
          setLoadMoreError(true);
          return;
        }
        setTemplates((prev) => [...prev, ...nextParsed.data]);
        setPagination(nextParsed.pagination ?? pagination);
      })
      .catch((): void => {
        setLoadMoreLoading(false);
        setLoadMoreError(true);
        toast.error("Something went wrong");
      });
  }

  return (
    <Box className="py-2 sm:py-0" data-virtual-block="api_virtual">
      <Box
        className="relative overflow-visible"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, hsl(350 100% 98%) 30%, hsl(340 80% 95%) 50%, hsl(350 100% 98%) 70%, #ffffff 100%)",
        }}
      >
        <Box className="mx-auto w-full max-w-400 px-4 sm:px-5 lg:px-8 xl:px-10 mb-2 sm:mb-10">
          <VirtualListingWithMobileFilters
            searchParams={searchParams}
            filterCategoryId={filterCategoryId}
            filterLink={filterHref}
            pageLink={raw.page_link ?? ""}
            listTotal={listTotal}
            categoryName={categoryName}
            blockTitle={valueBlock?.title}
            isLastPage={isLastPage}
            templateCount={templates.length}
          >
            {templates.length > 0 ? (
              <>
                <Box className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 md:gap-5 lg:gap-6">
                  {templates.map((template, idx) => (
                    <TemplateBox
                      key={template.string_id ?? idx}
                      template={template}
                      isTouchDevice={isTouchDevice}
                      isMobile={isTouchDevice}
                      screenWidth={screenWidth}
                      priority={idx < 8}
                    />
                  ))}
                </Box>
                <Box className="pt-8 max-sm:pt-5">
                  <LoadMoreButton
                    pagination={pagination}
                    isLoggedIn={isLoggedIn}
                    softRefresh={true}
                    currentPage={pagination.current_page ?? 1}
                    isLoading={loadMoreLoading}
                    isLastPage={isLastPage}
                    hasError={loadMoreError}
                    onRetryClick={handleLoadMore}
                    onClick={() => handleLoadMore()}
                  />
                </Box>
              </>
            ) : null}
          </VirtualListingWithMobileFilters>
        </Box>
      </Box>
    </Box>
  );
}

interface Props {
  id: string;
  catData?: ICategoryPageData;
  searchParams: ISearchParams;
  isLoggedIn: boolean;
  isTouchDevice: boolean;
  userId?: string;
}

interface StateProps {
  catData: ICategoryPageData | undefined;
  isLoading: boolean;
  hasError: boolean;
  statusCode: number;
}

/** Full virtual page layout: SEO snippets, hero, pills, `contents` map (api_virtual + rich content), footer CTA. */
function VirtualPageBody({
  raw,
  pageSlug,
  isTouchDevice,
  searchParams,
  isLoggedIn,
}: {
  raw: ICategoryPageData;
  pageSlug: string;
  isTouchDevice: boolean;
  searchParams: ISearchParams;
  isLoggedIn: boolean;
}): React.JSX.Element {
  const screenWidth = useScreenWidth();
  const isMobile = screenWidth < 768;
  const firstParsed = findFirstParsedApiVirtual(raw);
  const firstTemplate = firstParsed?.data?.[0];
  const virtualPillIdName = resolveVirtualCurrentIdName(raw);
  const categoryPillHighlightId = resolveParentCategoryHighlightId(raw);
  const headPagination =
    firstParsed?.pagination ?? raw.pagination ?? FALLBACK_PAGINATION;
  const robots =
    raw.noIndex
      ? "noindex, max-image-preview:large"
      : "max-image-preview:large";

  return (
    <>
      <CustomHead
        disableHead={true}
        title={raw.seo?.meta_title ?? ""}
        description={raw.seo?.meta_desc ?? ""}
        canonical={raw.canonical_link}
        prevUrl={headPagination.seo_prev_url ?? null}
        nextUrl={headPagination.seo_next_url ?? null}
        url={raw.page_link}
        image={{
          link:
            firstTemplate?.video_thumb ??
            `${getPublicDomain()}/images/ogImage.png`,
          width: firstTemplate?.width ?? 473,
          height: firstTemplate?.height ?? 330,
        }}
        robots={robots}
      />
      <ProductsSnippet
        review={raw.reviews as unknown as IAllReviewsBase}
        description={raw.seo?.meta_desc ?? ""}
        title={raw.seo?.meta_title ?? ""}
        url={raw.page_link}
        categoryTemplates={firstParsed?.data}
      />
      <CategoryItemListCarouselSnippet
        name={raw.seo?.meta_title ?? ""}
        description={raw.seo?.meta_desc ?? ""}
        templates={firstParsed?.data}
        collectionPageUrl={raw.canonical_link || raw.page_link}
      />
      <BreadCrumbSnippet data={raw.pre_breadcrumb} />

      <Box
        className="relative overflow-x-hidden py-2 max-sm:py-2 px-3"
        style={{
          background:
            "linear-gradient(180deg, hsl(350 100% 98%) 0%, hsl(340 80% 95%) 70%, #ffffff 100%)",
        }}
      >
        <Box className="mx-auto max-w-6xl ">
          <Box
            className="mb-2 flex flex-wrap justify-center gap-y-1 text-center"
            data-section="pre_breadcrumb"
          >
            <Breadcrumb
              data={(raw.pre_breadcrumb ?? []).map(
                (item: IPreBreadcrumb, index: number) => ({
                  key: index,
                  name: item.value,
                  path: item.link,
                  target: item.openinnewtab ?? 0,
                  rel: item.nofollow ?? 0,
                }),
              )}
            />
          </Box>

        </Box>
      </Box>
      {/* SEO Section - Desktop Only (at the top) */}
      {raw.seo?.h1_tag && (
        <Box
          className="text-center px-0 sm:px-4 hidden md:block"
          style={{ minHeight: raw.seo?.short_desc?.trim() && !isGenericApiVirtualLabel(raw.seo.short_desc) ? '9rem' : '4rem' }}
        >
          <Typography
            variant="h1"
            className="font-bold text-black mb-3 sm:mb-2 w-full"
          >
            {raw.seo.h1_tag}
          </Typography>

          {raw.seo?.short_desc?.trim() && !isGenericApiVirtualLabel(raw.seo.short_desc) && (
            <Typography
              textSize="text-[14px] sm:text-[15px] md:text-[16px]"
              className="max-w-225 mx-auto text-gray-500 text-bold leading-[1.7]"
              variant="p"
            >
              {raw.seo.short_desc}
            </Typography>
          )}
        </Box>
      )}
      <CategoryPills
        hierarchyCategories={raw.category_hierarchy?.categories ?? []}
        hierarchyTags={raw.category_hierarchy?.tags ?? []}
        currentIdName={virtualPillIdName}
        currentCategoryId={categoryPillHighlightId}
      />




      <Box className="w-full pb-4 sm:pb-10" data-section="contents">
        {(() => {
          const contents = (Array.isArray(raw.contents)
            ? raw.contents
            : (raw.contents && typeof raw.contents === "object" ? Object.values(raw.contents) : [])) as NonNullable<ICategoryPageData["contents"]>;
          return contents.map((item, index) => {
            const blockKey = item.id ?? `content-${index}`;

            if (item.type === "api_virtual" && item.value) {
              return (
                <VirtualApiVirtualBlock
                  key={blockKey}
                  item={item}
                  pageSlug={pageSlug}
                  searchParams={searchParams}
                  raw={raw}
                  isTouchDevice={isTouchDevice}
                  isLoggedIn={isLoggedIn}
                />
              );
            }
            if (item.type === "content" && item.value) {
              const isFirstContent = !contents.slice(0, index).some(c => c.type === "content");
              return (
                <React.Fragment key={blockKey}>
                  {isFirstContent && raw.seo?.h1_tag && (
                    <Box
                      className="text-center px-0 sm:px-4 block md:hidden"
                      style={{ minHeight: raw.seo?.short_desc?.trim() && !isGenericApiVirtualLabel(raw.seo.short_desc) ? '7rem' : '3rem' }}
                    >
                      <Typography
                        className="font-bold text-black mb-3 sm:mb-2 w-full"
                      >
                        {raw.seo.h1_tag}
                      </Typography>

                      {raw.seo?.short_desc?.trim() && !isGenericApiVirtualLabel(raw.seo.short_desc) && (
                        <Typography
                          textSize="text-[14px] sm:text-[15px] md:text-[16px]"
                          className="max-w-225 mx-auto text-gray-500 text-bold leading-[1.7]"
                          variant="p"
                        >
                          {raw.seo.short_desc}
                        </Typography>
                      )}
                    </Box>
                  )}
                  <ContentBox
                    value={item.value as ISContent}
                    hasBgImage={false}
                    index={index}
                    variant="subcategoryHero"
                  />
                </React.Fragment>
              );
            }
            return null;
          });
        })()}
      </Box>

      <Box className="relative overflow-visible">
        <WhyUs />
      </Box>

      {raw.reviews?.analytics ? (
        <Box className="mt-10 relative overflow-visible">
          <WritePageReview
            id={raw.string_id}
            type={API_TYPE.TYPE_REVIEW_VIRTUAL}
            data={{ ...raw.reviews, success: true }}
            isLoggedIn={isLoggedIn}
          />
        </Box>
      ) : null}

      {raw.faqs?.data?.length ? (
        <DynamicFaqsBox faqs={raw.faqs} faqsTitle={raw.faqs.title} />
      ) : null}

      <Box className="py-16 px-4 mt-2 text-center bg-[linear-gradient(90deg,#f472b6,#f43f5e,#e11d48)] relative overflow-hidden">
        <Box className="relative z-5">
          <Typography
            variant="h2"
            className="text-[28px] md:text-[40px] font-bold text-white mb-3 tracking-tight leading-tight"
          >
            Start Creating Your {raw.seo?.h1_tag} Today
          </Typography>
          <Typography className="text-white max-w-175 mx-auto mb-8 text-[15px] md:text-[16px] leading-relaxed">
            Join thousands of happy couples who made their special announcement
            unforgettable.
          </Typography>
          <Button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mx-auto px-10 py-4 flex items-center justify-center gap-2 bg-white text-rose-800 rounded-full font-bold text-[18px] shadow-[0_10px_25px_-5px_rgba(226,31,73,0.4)] hover:shadow-[0_15px_30px_-5px_rgba(226,31,73,0.5)] active:scale-95 transition-all duration-300"
          >
            Create Now
            <ChevronsUp className="w-5 h-5" />
          </Button>
        </Box>
        <Box className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-pink-50/30 to-transparent pointer-events-none" />
      </Box>

      <Footer />
    </>
  );
}

export default function VirtualCategoryPage(props: Props): React.JSX.Element {
  const [state, setState] = useState<StateProps>({
    catData: props.catData,
    isLoading: !props.catData,
    hasError: false,
    statusCode: 200,
  });

  useEffect(() => {
    if (props.catData) {
      setState({
        catData: props.catData,
        isLoading: false,
        hasError: !props.catData.success,
        statusCode: Number(props.catData.statusCode ?? 200),
      });
    }
  }, [props.catData, props.id]);

  useEffect(() => {
    loadData();
  }, [props.searchParams]);

  function loadData(): void {
    if (props.catData) return;
    setState((prev) => ({ ...prev, isLoading: true, hasError: false }));
    api
      .getPage({
        slug: props.id,
        filter: getFilterArray(props.searchParams, true),
      })
      .then((res: ICategoryPageData | IProductPage): void => {
        if (res.type === "product_page") {
          setState((prev) => ({
            ...prev,
            isLoading: false,
            hasError: true,
            statusCode: res.statusCode,
          }));
          return;
        }
        const data = res as ICategoryPageData;
        setState({
          catData: data,
          isLoading: false,
          statusCode: data.statusCode,
          hasError: !data.success,
        });
      })
      .catch((): void => {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          statusCode: 404,
          hasError: true,
        }));
      });
  }

  return (
    <LoadingAndErrorLayout
      isLoading={state.isLoading}
      hasError={state.hasError}
      hasData={!!state.catData}
      onClick={loadData}
      error404={state.statusCode != 200}
    >
      {state.catData && (
        <VirtualPageBody
          raw={state.catData}
          pageSlug={props.id}
          isTouchDevice={props.isTouchDevice}
          searchParams={props.searchParams}
          isLoggedIn={props.isLoggedIn}
        />
      )}
    </LoadingAndErrorLayout>
  );
}
