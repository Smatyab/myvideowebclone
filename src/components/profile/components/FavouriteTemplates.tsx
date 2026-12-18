"use client";

import React, { useEffect, useState } from "react";
import api from "@/services/api";
import LoadingAndErrorLayout from "@/components/loading/LoadingAndErrorLayout";
import toast from "react-hot-toast";
import { Box, Typography, ALink } from "@/components/ui-elements";
import TemplateBox from "@/components/layout/TemplateBox";
import LoadMoreButton from "@/components/pagination/LoadMoreButton";
import { IFavouriteListResponse, ITemplateData } from "@/interface/iCategory";
import { IoHeart, IoHeartOutline } from "react-icons/io5";

export default function FavouriteTemplates() {
  const [favouriteTemplates, setFavouriteTemplates] = useState<ITemplateData[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isLastPage, setIsLastPage] = useState<boolean>(false);
  const [pageNo, setPageNo] = useState<number>(1);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [loadMoreError, setLoadMoreError] = useState<boolean>(false);

  const fetchFavourites = (page: number = 1) => {
    setIsLoading(true);
    setHasError(false);

    api
      .getFavourites({ page })
      .then((res: IFavouriteListResponse) => {
        if (res.success && res.data) {
          setFavouriteTemplates(res.data.datas || []);
          setIsLastPage(res.data.isLastPage ?? true);
          setPageNo(page);
        } else {
          setHasError(true);
        }
      })
      .catch((err) => {
        console.error("[Favourites API Error]:", err);
        setHasError(true);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchFavourites(1);
  }, []);

  const handleLoadMore = (nextPage: number) => {
    setIsLoadingMore(true);
    setLoadMoreError(false);

    api
      .getFavourites({ page: nextPage })
      .then((res: IFavouriteListResponse) => {
        if (res.success && res.data) {
          setFavouriteTemplates((prev) => [...(prev || []), ...(res.data.datas || [])]);
          setPageNo(nextPage);
          setIsLastPage(res.data.isLastPage ?? true);
        } else {
          setLoadMoreError(true);
          toast.error(res.msg || "Failed to load more favourites");
        }
      })
      .catch((err) => {
        console.error("[Favourites API Load More Error]:", err);
        setLoadMoreError(true);
        toast.error("Failed to load more favourites");
      })
      .finally(() => {
        setIsLoadingMore(false);
      });
  };

  const handleFavToggle = (isLiked: boolean, templateId: string) => {
    if (!isLiked) {
      setFavouriteTemplates((prev) =>
        prev ? prev.filter((item) => item.string_id !== templateId) : prev
      );
    }
  };

  return (
    <Box className="w-full max-w-full sm:bg-linear-to-br sm:from-rose-50 sm:to-rose-100/40 sm:border sm:border-rose-100 sm:backdrop-blur-xl sm:rounded-[36px] sm:shadow-xl sm:shadow-rose-100/30 p-4 sm:p-8">
      <Box className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <Box>
          <Box className="flex items-center gap-2 mb-1">
            <Typography variant="h2" className="font-bold text-slate-900 text-2xl">
              My Favourites
            </Typography>
            <IoHeart className="text-[#FF2A54] text-2xl shrink-0" />
          </Box>
          <Typography className="text-slate-600 text-sm">
            All your saved and shortlisted video invitation templates.
          </Typography>
        </Box>
        {favouriteTemplates && favouriteTemplates.length > 0 && (
          <Box className="inline-flex items-center gap-1.5 self-start px-3.5 py-1.5 rounded-full bg-white/90 border border-rose-200 text-rose-600 text-xs font-semibold shadow-xs">
            <IoHeart className="text-[#FF2A54]" />
            <span>{favouriteTemplates.length} Saved</span>
          </Box>
        )}
      </Box>

      <LoadingAndErrorLayout
        isLoading={isLoading}
        hasError={hasError}
        hasData={favouriteTemplates !== undefined}
        onClick={() => fetchFavourites(1)}
      >
        {favouriteTemplates !== undefined && (
          <>
            {favouriteTemplates.length === 0 ? (
              <Box className="rounded-[28px] border border-slate-100 bg-white p-10 text-center flex flex-col items-center justify-center my-4 shadow-sm">
                <Box className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center mb-4 text-[#FF2A54]">
                  <IoHeartOutline size={34} />
                </Box>
                <Typography variant="h3" className="font-bold text-slate-900 text-lg mb-1.5">
                  No favourite templates yet
                </Typography>
                <Typography className="text-slate-500 text-sm max-w-md mb-6">
                  Click the heart icon on any template card to save it here for quick access later.
                </Typography>
                <ALink
                  href="/"
                  className="inline-flex items-center gap-2 rounded-2xl bg_linear px-6 py-3 text-sm font-semibold text-white shadow-md shadow-rose-200/50 hover:opacity-95 transition-opacity"
                >
                  Explore Templates
                </ALink>
              </Box>
            ) : (
              <Box className="w-full">
                <Box className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                  {favouriteTemplates.map((template, idx) => (
                    <Box key={template.video_id || template.string_id || idx} className="w-full">
                      <TemplateBox
                        template={template}
                        priority={idx < 4}
                        onFavToggle={handleFavToggle}
                      />
                    </Box>
                  ))}
                </Box>

                {!isLastPage && (
                  <Box className="mt-8 flex justify-center">
                    <LoadMoreButton
                      isLoading={isLoadingMore}
                      isLastPage={isLastPage}
                      onClick={(_paginate, nextPage) => {
                        handleLoadMore(Number(nextPage));
                      }}
                      isLoggedIn={true}
                      currentPage={pageNo}
                      hasError={loadMoreError}
                      onRetryClick={() => handleLoadMore(pageNo + 1)}
                    />
                  </Box>
                )}
              </Box>
            )}
          </>
        )}
      </LoadingAndErrorLayout>
    </Box>
  );
}
