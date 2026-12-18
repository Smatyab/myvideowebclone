"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import {
  ALink,
  Box,
  Button,
  Span,
  Typography,
} from "@/components/ui-elements/index";
import TemplateBox from "@/components/layout/TemplateBox";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ICategoryData, ILandingPageData } from "@/interface/iLanding";
import LoadMoreButton from "@/components/pagination/LoadMoreButton";
import ApiService from "@/services/api";

const CategoryItem = ({ category }: { category: ICategoryData }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [showPrevButton, setShowPrevButton] = useState(false);
  const [showNextButton, setShowNextButton] = useState(false);
  const [coarsePointer, setCoarsePointer] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: coarse)");
    const apply = () => setCoarsePointer(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const updateScrollButtons = useCallback(() => {
    const container = containerRef.current;
    if (container) {
      setShowPrevButton(container.scrollLeft > 0);
      setShowNextButton(
        Math.ceil(container.scrollLeft) <
        container.scrollWidth - container.clientWidth - 1
      );
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    updateScrollButtons();
    container.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      container.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [updateScrollButtons]);

  const getScrollStepPx = (container: HTMLDivElement) => {
    const first = container.firstElementChild as HTMLElement | undefined;
    if (!first) {
      return Math.round(container.clientWidth * 0.85);
    }
    const g = getComputedStyle(container);
    const gap = parseFloat(g.columnGap || g.gap || "0") || 0;
    const templateWidth = first.getBoundingClientRect().width;
    const scrollCount = window.innerWidth >= 768 ? 6 : 1;
    return Math.round((templateWidth + gap) * scrollCount);
  };

  const handleScrollClick = (direction: "left" | "right") => {
    const container = containerRef.current;
    if (container) {
      const step = getScrollStepPx(container);
      container.scrollBy({
        left: direction === "left" ? -step : step,
        behavior: "smooth",
      });
    }
  };

  return (
    <Box className="mb-4 last:mb-0 max-w-412.5 mx-auto px-4 sm:px-6 lg:px-8">
      <Box className="flex flex-row items-end justify-between gap-3 mb-2 mt-2 sm:mt-4 px-2 sm:px-4 md:px-0">
        <Box className="flex min-w-0 flex-1 items-end gap-2 sm:gap-4">
          <Typography
            variant="h2"
            textSize="text-[26px] md:text-[36px] lg:text-[26px]"
            className="font-extrabold tracking-tight leading-snug bg-linear-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent sm:ml-0 md:ml-2"
          >
            {category.category_name}
          </Typography>
        </Box>

        <ALink
          href={category.link || `/${category.id_name}`}
          title={`View All ${category.category_name} Templates`}
          className="flex shrink-0 items-center gap-1.5 pb-0.5 sm:gap-2 text-[#E94057] font-semibold text-sm sm:text-[18px] transition-all duration-300 hover:gap-3 hover:opacity-90"
        >
          <Span className="group-hover:underline underline-offset-4">
            View All
          </Span>
          <ChevronRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1 shrink-0"
          />
        </ALink>
      </Box>

      <Box className="relative">
        <Box
          className="flex overflow-x-auto scroll_none gap-3.75 max-sm:gap-2 px-1 sm:px-2"
          ref={containerRef}
        >
          {category.templates?.map((template, index) => (
            <Box key={template.video_id} className="w-62.5 shrink-0">
              <TemplateBox
                template={template}
                priority={index < 4}
                isTouchDevice={coarsePointer}
              />
            </Box>
          ))}
        </Box>
        {showPrevButton && (
          <Button
            type="button"
            aria-label={`Previous ${category.category_name || "category"} templates`}
            title={`Previous ${category.category_name || "category"} templates`}
            className="absolute -left-4 size-8 flex justify-center items-center top-[50%] -translate-y-[50%] bg-white shadow rounded-full z-4"
            onClick={() => handleScrollClick("left")}
          >
            <ChevronLeft size={16} color="#1C3048" aria-hidden="true" />
            <Span className="sr-only">{`Previous ${category.category_name || "category"} templates`}</Span>
          </Button>
        )}
        {showNextButton && (
          <Button
            type="button"
            aria-label={`Next ${category.category_name || "category"} templates`}
            title={`Next ${category.category_name || "category"} templates`}
            className="absolute -right-4 size-8 flex justify-center items-center top-[50%] -translate-y-[50%] bg-white shadow rounded-full z-4"
            onClick={() => handleScrollClick("right")}
          >
            <ChevronRight size={16} color="#1C3048" aria-hidden="true" />
            <Span className="sr-only">{`Next ${category.category_name || "category"} templates`}</Span>
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default function CategorySlider({
  data,
  isLoggedIn = false,
}: {
  data?: ILandingPageData;
  isLoggedIn?: boolean;
}) {
  const [allCategories, setAllCategories] = useState<ICategoryData[]>(data?.data || []);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(data?.pagination);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (data?.data) {
      setAllCategories(data.data);
    }
    if (data?.pagination) {
      setPagination(data.pagination);
    }
  }, [data]);

  const handleLoadMore = async (_isPaginate: boolean, pageNo: number | string) => {
    setIsLoading(true);
    setHasError(false);
    try {
      const response = await ApiService.getcategories({ page: pageNo });

      if (response?.data) {
        setAllCategories((prev) => [...prev, ...response.data]);
        setPagination(response.pagination);
        setCurrentPage(Number(pageNo));
      }
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const isLastPage = pagination?.isLastPage || false;

  return (
    <Box
      id="category-slider"
      className="bg-linear-to-b from-white to-[#FFF9F8] py-4 overflow-hidden scroll-mt-24"
    >
      {allCategories?.map((category) => (
        <CategoryItem key={category.category_id} category={category} />
      ))}

      <LoadMoreButton
        buttonOnly={true}
        pagination={pagination}
        isLoggedIn={isLoggedIn}
        softRefresh={false}
        currentPage={currentPage}
        isLoading={isLoading}
        isLastPage={isLastPage}
        onClick={handleLoadMore}
        hasError={hasError}
        onRetryClick={() => handleLoadMore(false, currentPage + 1)}
      />
    </Box>
  );
}

