"use client";
import React, { useEffect, useState } from "react";
import api from "@/services/api";
import toast from "react-hot-toast";
import dynamic from "next/dynamic";
import { API_TYPE } from "@/utils/enum";
import LoadingAndErrorLayout from "@/components/loading/LoadingAndErrorLayout";
import {
  CategoryData,
  ICategoryPageData,
  IPreBreadcrumb,
} from "@/interface/iCategory";
import type { IProductPage } from "@/interface/iIVideoTemplate";
import {
  Box,
  Button,
  Typography,
} from "@/components/ui-elements/index";
import Breadcrumb from "@/components/CategoryPage.tsx/Breadcrumb";
import { getPublicDomain } from "@/utils/utils";
import { ChevronsUp, Filter } from "lucide-react";
import CustomHead from "@/components/seo-meta/CustomHead";
import AllTemplatesData from "@/components/AllTemplatesData";
import { IReview, IReviewBase } from "@/interface/iReview";
import { getFilterArray } from "@/utils/searchParamsUtils";
import { ISearchParams } from "@/interface/base";
import CategoryPills from "@/components/CategoryPage.tsx/component/CategoryPills";
import VirtualCategoryPage from "@/components/CategoryPage.tsx/VirtualCategoryPage";
import BreadCrumbSnippet from "@/components/seo-meta/BreadCrumbSnippet";
import ProductsSnippet from "@/components/seo-meta/ProductsSnippet";
import CategoryItemListCarouselSnippet from "@/components/seo-meta/CategoryItemListCarouselSnippet";
import HeadFaqs from "@/components/seo-meta/HeadFaqs";

const Footer = dynamic(() => import("@/components/footer/Footer"));
const FaqsBox = dynamic(() => import("@/components/landingSection/FaqsBox"));
const CommonContent = dynamic(() => import("@/components/seoContent/seoContent/CommonContent"));
const WritePageReview = dynamic(() => import("@/components/pageReview/WritePageReview"));
const WhyUs = dynamic(() => import("@/components/landingSection/WhyUs"));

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
  statusCode: Number;
}

export default function CategoryPage(props: Props): React.JSX.Element {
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

  useEffect((): void => {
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
      {state.catData && state.catData.type === "virtual_page" ? (
        <VirtualCategoryPage
          catData={state.catData}
          id={props.id}
          searchParams={props.searchParams}
          isLoggedIn={props.isLoggedIn}
          isTouchDevice={props.isTouchDevice}
          userId={props.userId}
        />
      ) : (
        state.catData && (
          <Page
            slug={props.id}
            data={state.catData}
            userId={props.userId}
            isLoggedIn={props.isLoggedIn}
            isTouchDevice={props.isTouchDevice}
            searchParams={props.searchParams}
          />
        )
      )}
    </LoadingAndErrorLayout>
  );
}

function Page({
  slug,
  data,
  isLoggedIn,
  isTouchDevice,
  userId,
  searchParams,
}: {
  slug: string;
  data: ICategoryPageData;
  isLoggedIn: boolean;
  isTouchDevice: boolean;
  userId?: string;
  searchParams: ISearchParams;
}) {
  const categoryData: CategoryData | undefined =
    data.data && !Array.isArray(data.data) ? data.data : undefined;
  const [state, setState] = useState({
    pageNo: data.pagination.current_page,
    isLoading: false,
    isLastPage: data.pagination.isLastPage,
  });

  useEffect(() => {
    setState({
      pageNo: data.pagination.current_page,
      isLoading: false,
      isLastPage: data.pagination.isLastPage,
    });
  }, [data]);

  function loadMore(pageNo: number): void {

    if (!categoryData) return;
    setState({ ...state, isLoading: true });
    api
      .getPage({
        slug: slug,
        filter: getFilterArray(searchParams, true),
        page: pageNo,
      })
      .then((res: ICategoryPageData | IProductPage): void => {
        if (!res.success || res.type === "product_page") {
          setState({ ...state, isLoading: false });
          if (!res.success) toast.error(res.msg);
          return;
        }
        const next = res as ICategoryPageData;
        const nextBlock =
          next.data && !Array.isArray(next.data) ? next.data : undefined;
        if (!nextBlock) {
          setState({ ...state, isLoading: false });
          return;
        }
        data.pagination = next.pagination;
        categoryData.templates.push(...nextBlock.templates);
        setState({
          pageNo: pageNo,
          isLoading: false,
          isLastPage: next.pagination.isLastPage,
        });
      })
      .catch((): void => {
        setState({ ...state, isLoading: false });
        toast.error("Something went wrong");
      });
  }

  const [reviews, setReviews] = useState<IReview[]>([]);
  const [analytics, setAnalytics] = useState<IReviewBase | null>(null);
  useEffect(() => {
    if (data?.reviews) {
      setReviews(data.reviews.datas);
      setAnalytics(data.reviews.analytics);
    }
  }, [data]);

  if (!categoryData) {
    return (
      <Box className="mx-auto max-w-lg p-8 text-center text-gray-600">
        Category templates could not be loaded.
      </Box>
    );
  }

  const robots =
    data.noIndex
      ? "noindex, max-image-preview:large"
      : "max-image-preview:large";

  return (
    <>
      <CustomHead
        disableHead={true}
        preTitle={
          !isLoggedIn && data.pagination && data.pagination.current_page > 1
            ? `Page ${data.pagination.current_page} | `
            : undefined
        }
        image={{
          link:
            categoryData.templates.length > 0
              ? categoryData.templates[0].video_thumb
              : `${getPublicDomain()}/images/ogImage.png`,
          width:
            categoryData.templates.length > 0
              ? categoryData.templates[0].width
              : 473,
          height:
            categoryData.templates.length > 0
              ? categoryData.templates[0].height
              : 330,
        }}
        title={data.seo.meta_title}
        description={data.seo.meta_desc}
        canonical={data.canonical_link}
        prevUrl={data.pagination.seo_prev_url}
        nextUrl={data.pagination.seo_next_url}
        url={data.page_link}
        robots={robots}
      />

      <ProductsSnippet
        review={data.reviews ? { ...data.reviews, success: true } : undefined}
        description={data.seo.meta_desc}
        title={data.seo.meta_title}
        url={data.page_link}
        categoryTemplates={categoryData.templates}
      />
      <CategoryItemListCarouselSnippet
        name={data.seo.meta_title}
        description={data.seo.meta_desc}
        templates={categoryData.templates}
        collectionPageUrl={data.canonical_link || data.page_link}
      />
      <HeadFaqs faqs={data.faqs.data} />
      <BreadCrumbSnippet data={data.pre_breadcrumb} />

      <Box className="flex items-center justify-between w-full">
        <Button onClick={() => true} className="hidden">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
      </Box>
      <Box
        className="relative overflow-hidden py-2 max-sm:py-2 px-3"
        style={{
          background:
            "linear-gradient(180deg, hsl(350 100% 98%) 0%, hsl(340 80% 95%) 70%, #ffffff 100%)",
        }}
      >
        <Box className="pointer-events-none absolute inset-x-0 bottom-0 h-24 max-sm:h-14 bg-linear-to-b from-transparent to-white" />

        <Box className="relative mx-auto w-full max-w-475 rounded-3xl">
          <Box className="relative z-5 md:px-16 w-full mx-auto text-center text-[#1A1A1A]">
            <Box className="w-full flex justify-center px-2">
              <Box className="flex flex-wrap justify-center items-center gap-y-1 text-center wrap-break-word max-w-full">
                <Breadcrumb
                  data={data.pre_breadcrumb.map(
                    (item: IPreBreadcrumb, index: number) => ({
                      key: index,
                      name: item.value,
                      path: item.link,
                      target: item.openinnewtab,
                      rel: item.nofollow,
                    }),
                  )}
                />
              </Box>
            </Box>

            {/* SEO Section - Top for Desktop Only */}
            {data.seo?.h1_tag && (
              <Box
                className="text-center px-0 sm:px-4 hidden md:block"
                style={{ minHeight: data.seo.short_desc ? '9rem' : '4rem' }}
              >
                <Typography
                  variant="h1"
                  className="font-bold text-black mb-3 sm:mb-2 w-full"
                >
                  {data.seo.h1_tag}
                </Typography>

                {data.seo.short_desc && (
                  <Typography
                    textSize="text-[14px] sm:text-[15px] md:text-[16px]"
                    className="max-w-225 mx-auto text-gray-500 text-extrabold leading-[1.7]"
                    variant="p"
                  >
                    {data.seo.short_desc}
                  </Typography>
                )}
              </Box>
            )}

          </Box>
        </Box>
      </Box>

      <CategoryPills
        hierarchyCategories={data.category_hierarchy?.categories ?? []}
        hierarchyTags={data.category_hierarchy?.tags ?? []}
        currentIdName={categoryData.id_name}
        currentCategoryId={categoryData.category_id}
      />
      <Box
        className="relative overflow-visible"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, hsl(350 100% 98%) 30%, hsl(340 80% 95%) 50%, hsl(350 100% 98%) 70%, #ffffff 100%)",
        }}
      >
        <AllTemplatesData
          searchParams={searchParams}
          currentPage={state.pageNo}
          serverData={data}
          pagination={data.pagination}
          isLoggedIn={isLoggedIn}
          isTouchDevice={isTouchDevice}
          isLoading={state.isLoading}
          isLastPage={state.isLastPage}
          softRefresh={true}
          loadMore={() => loadMore(state.pageNo + 1)}
        />
      </Box>

      <Box
        className="relative overflow-visible html_content"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, hsl(350 100% 98%) 30%, hsl(340 80% 95%) 50%, hsl(350 100% 98%) 70%, #ffffff 100%)",
        }}
      >
        {/* SEO Section - Bottom for Mobile Only */}
        {data.seo?.h1_tag && (
          <Box
            className="text-center px-0 sm:px-4 mb-4 mt-8 block md:hidden"
            style={{ minHeight: data.seo.short_desc ? '7rem' : '3rem' }}
          >
            <Typography
              className="font-bold text-black mb-3 sm:mb-2 w-full"
            >
              {data.seo.h1_tag}
            </Typography>

            {data.seo.short_desc && (
              <Typography
                textSize="text-[14px] sm:text-[15px] md:text-[16px]"
                className="max-w-225 mx-auto text-gray-500 text-extrabold leading-[1.7]"
                variant="p"
              >
                {data.seo.short_desc}
              </Typography>
            )}
          </Box>
        )}

        {(state.pageNo === 1 || isLoggedIn) && (
          <CommonContent
            searchParams={searchParams}
            serverData={data}
            pagination={data.pagination}
            isLoggedIn={isLoggedIn}
            isTouchDevice={isTouchDevice}
            isLoading={state.isLoading}
            isLastPage={state.isLastPage}
            currentPage={state.pageNo}
            softRefresh={true}
            loadMore={() => loadMore(state.pageNo + 1)}
          />
        )}
      </Box>

      <WhyUs />
      {reviews && analytics && (
        <Box className="mt-10 relative overflow-visible">
          <WritePageReview
            id={data.string_id}
            type={
              data.type === "category"
                ? API_TYPE.TYPE_REVIEW_CATEGORY
                : API_TYPE.TYPE_REVIEW_VIRTUAL
            }
            data={data.reviews ? { ...data.reviews, success: true } : undefined}
            isLoggedIn={isLoggedIn}
          />
        </Box>
      )}
      <Box>
        {data.faqs && data.faqs.data?.length > 0 && (
          <FaqsBox faqs={data.faqs} faqsTitle={data.faqs.title} />
        )}
      </Box>
      <Box className="py-16 px-4 mt-2 text-center bg-[linear-gradient(90deg,#f472b6,#f43f5e,#e11d48)] relative overflow-hidden">
        <Box className="relative z-10">
          <Typography
            variant="h2"
            className="text-[28px] md:text-[40px] font-bold text-white mb-3 tracking-tight leading-tight"
          >
            Start Creating Your {categoryData.category_name} Today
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
