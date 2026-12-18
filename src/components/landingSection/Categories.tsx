"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  ALink,
  Button,
  NonDraggableImage,
} from "@/components/ui-elements/index";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ICategoryHierarchy, ICategoryHierarchyCategory } from "@/interface/iCategory";

interface CategoryBadgeProps {
  title: string;
  image: string;
  link: string;
}

interface CategoriesProps {
  category_hierarchy?: ICategoryHierarchy;
}

const CategoryBadgeItem: React.FC<CategoryBadgeProps> = ({ title, image, link }) => {
  const altText = title ? `${title} Video Invitation Templates` : "Video Invitation Category";

  return (
    <ALink
      href={link}
      title={title}
      className="group flex flex-col items-center justify-start shrink-0 w-16 sm:w-20 md:w-24 select-none transition-all duration-200 outline-none pt-1 pb-0.5"
    >
      <Box className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-15 md:h-15 rounded-full transition-transform duration-300 transform group-hover:scale-110 group-active:scale-95 overflow-hidden">
        <NonDraggableImage
          src={image}
          alt={altText}
          title={title}
          width={60}
          height={60}
          className="w-full h-full object-contain pointer-events-none"
          loading="lazy"
        />
      </Box>

      <Typography
        variant="p"
        textSize="text-[11px] sm:text-[12px] md:text-[13px]"
        className="mt-1 text-center text-[#1E293B] font-medium leading-tight group-hover:text-[#E11D48] transition-colors line-clamp-2 max-w-full px-0.5"
      >
        {title}
      </Typography>
    </ALink>
  );
};

const normalizeCategoryTitle = (title: string): string => {
  const cleaned = title.trim();
  const shortened = cleaned.replace(/\s+(?:invitation\s+)?video(?:\s+maker)?$/i, "");
  return shortened.length > 0 ? shortened : cleaned;
};

const mapCategoryHierarchy = (
  items: ICategoryHierarchyCategory[],
): CategoryBadgeProps[] =>
  items.map((cat) => {
    const rawTitle = cat.category_name || cat.category_title || "Category";
    const title = normalizeCategoryTitle(rawTitle);
    return {
      title,
      image: cat.category_mockup || cat.category_thumb || "",
      link: cat.link || cat.url || "/",
    };
  });

const Categories: React.FC<CategoriesProps> = ({ category_hierarchy }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const categoryItems = category_hierarchy?.categories?.length
    ? mapCategoryHierarchy(category_hierarchy.categories)
    : [];

  const updateScrollButtons = useCallback(() => {
    const container = containerRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setCanScrollLeft(scrollLeft > 15);
      setCanScrollRight(
        scrollWidth > clientWidth && scrollLeft < scrollWidth - clientWidth - 15
      );
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    updateScrollButtons();
    const timer = setTimeout(updateScrollButtons, 150);

    container.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      clearTimeout(timer);
      container.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [updateScrollButtons, categoryItems.length]);

  const handleScroll = (direction: "left" | "right") => {
    const container = containerRef.current;
    if (container) {
      const scrollStep = Math.round(container.clientWidth * 0.7);
      container.scrollBy({
        left: direction === "left" ? -scrollStep : scrollStep,
        behavior: "smooth",
      });
    }
  };

  const maskStyle = React.useMemo(() => {
    if (canScrollLeft && canScrollRight) {
      return {
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 12px, black calc(100% - 12px), transparent 100%)",
        maskImage: "linear-gradient(to right, transparent 0%, black 12px, black calc(100% - 12px), transparent 100%)",
      };
    }
    if (canScrollRight) {
      return {
        WebkitMaskImage: "linear-gradient(to right, black calc(100% - 14px), transparent 100%)",
        maskImage: "linear-gradient(to right, black calc(100% - 14px), transparent 100%)",
      };
    }
    if (canScrollLeft) {
      return {
        WebkitMaskImage: "linear-gradient(to left, black calc(100% - 14px), transparent 100%)",
        maskImage: "linear-gradient(to left, black calc(100% - 14px), transparent 100%)",
      };
    }
    return {};
  }, [canScrollLeft, canScrollRight]);

  if (categoryItems.length === 0) return null;

  return (
    <Box className="w-full max-w-7xl mx-auto px-2 sm:px-4 py-1 sm:py-2">
      <Box className="flex items-start justify-center w-full">
        <Box className="hidden sm:flex shrink-0 h-14 sm:h-16 items-center justify-center pr-1 z-10">
          <Button
            type="button"
            aria-label="Previous categories"
            title="Previous categories"
            onClick={() => handleScroll("left")}
            disabled={!canScrollLeft}
            className={`p-1 flex items-center justify-center text-gray-800 hover:text-black hover:scale-125 active:scale-95 transition-all duration-200 cursor-pointer bg-transparent border-0 shadow-none ${canScrollLeft
              ? "opacity-100 scale-100"
              : "opacity-0 scale-75 pointer-events-none"
              }`}
          >
            <ChevronLeft size={24} strokeWidth={2.5} />
          </Button>
        </Box>

        <Box
          ref={containerRef}
          style={maskStyle}
          className="flex-1 min-w-0 flex items-start justify-start gap-2.5 sm:gap-3 md:gap-4 overflow-x-auto scroll_none pt-1 pb-1 px-1 w-full scroll-smooth"
        >
          {categoryItems.map((cat, idx) => (
            <CategoryBadgeItem
              key={`badge-${idx}`}
              title={cat.title}
              image={cat.image}
              link={cat.link}
            />
          ))}
        </Box>

        <Box className="hidden sm:flex shrink-0 h-14 sm:h-16 items-center justify-center pl-1 z-10">
          <Button
            type="button"
            aria-label="Next categories"
            title="Next categories"
            onClick={() => handleScroll("right")}
            disabled={!canScrollRight}
            className={`p-1 flex items-center justify-center text-gray-800 hover:text-black hover:scale-125 active:scale-95 transition-all duration-200 cursor-pointer bg-transparent border-0 shadow-none ${canScrollRight
              ? "opacity-100 scale-100"
              : "opacity-0 scale-75 pointer-events-none"
              }`}
          >
            <ChevronRight size={24} strokeWidth={2.5} />
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Categories;






