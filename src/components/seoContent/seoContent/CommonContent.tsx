"use client";
import { Box, Typography } from "@/components/ui-elements";
import { FC } from "react";
import { ContentBox } from "@/components/seoContent/seoContent/ContentBox";
import { ICtaBase, IPagination, ISContent } from "@/interface/iCategory";
import AllTemplatesData from "@/components/AllTemplatesData";
import TakeActionCta from "@/components/seoContent/seoContent/cta/TakeActionCta";
import ConvertCta from "@/components/seoContent/seoContent/cta/ConvertCta";
import HelpCta from "@/components/seoContent/seoContent/cta/HelpCta";
import GeneralCta from "@/components/seoContent/seoContent/cta/GeneralCta";
import HeroCta from "@/components/seoContent/seoContent/cta/HeroCta";
import HowToMakeCta from "@/components/seoContent/seoContent/cta/HowToMakeCta";
import AdsCta from "./cta/AdsCta";
import ScrollableCta from "@/components/seoContent/seoContent/cta/ScrollableCta";
import SuggestionCta from "@/components/seoContent/seoContent/cta/SuggestionCta";
import MultipleBtnCta from "@/components/seoContent/seoContent/cta/MultipleBtnCta";
import FeatureCta from "@/components/seoContent/seoContent/cta/FeatureCta";
import ProcessCta from "@/components/seoContent/seoContent/cta/ProcessCta";
import OfferCta from "@/components/seoContent/seoContent/cta/OfferCta";
import MoreTemplateCta from "@/components/seoContent/seoContent/cta/MoreTemplateCta";
import { ISearchParams } from "@/interface/base";
import { ICategoryPageData } from "@/interface/iCategory";

interface CommonContentProps {
    serverData: ICategoryPageData;
    isLoggedIn: boolean;
    isTouchDevice: boolean;
    isLoading: boolean;
    isLastPage: boolean;
    loadMore: (props: { isPaginate: boolean, pageNo: number | string, keyword?: string }) => void;
    pagination?: IPagination;
    softRefresh?: boolean;
    currentPage: number;
    isLoaded?: boolean;
    searchParams?: ISearchParams;
}

const CommonContent: FC<CommonContentProps> = ({
    serverData,
    isLoggedIn,
    isTouchDevice,
    isLoading,
    isLastPage,
    loadMore,
    pagination,
    softRefresh,
    currentPage,
    searchParams
}) => {

    return (
        <Box className="dynamic_content">
            {(() => {
                const contents = (Array.isArray(serverData.contents)
                    ? serverData.contents
                    : (serverData.contents && typeof serverData.contents === "object" ? Object.values(serverData.contents) : [])) as NonNullable<ICategoryPageData["contents"]>;
                if (contents.length === 0) return null;
                return contents.map((item, index) => (
                    <Box key={index}>
                        {item.type === "content" && item.value ? (
                            <ContentBox
                                value={item.value as ISContent}
                                hasBgImage={false}
                                index={index}
                                variant="subcategoryHero"
                            />
                        ) : item.type === "api" ? (
                            <>
                                {!Array.isArray(serverData.data) &&
                                    serverData.data?.templates?.length &&
                                    item.value &&
                                    "keyword" in item.value && (
                                        <Box className="container mx-auto">
                                            <Typography
                                                variant="h2"
                                                style={{
                                                    color: "#1C3048",
                                                    textAlign: "center",
                                                    fontWeight: "600",
                                                }}>
                                                {item.value.title ||
                                                    `Start Explore ${item.value.keyword
                                                    }`}
                                            </Typography>
                                            <Typography
                                                className="mb-5"
                                                style={{
                                                    color: "#1C3048",
                                                    textAlign: "center",
                                                    fontWeight: "500",
                                                }}>
                                                {item.value.description || `Get a head start with fully customizable ${item.value.keyword}`}
                                            </Typography>
                                        </Box>
                                    )}

                                <AllTemplatesData
                                    searchParams={searchParams}
                                    serverData={serverData}
                                    isLoggedIn={isLoggedIn}
                                    isTouchDevice={isTouchDevice}
                                    isLoading={isLoading}
                                    isLastPage={isLastPage}
                                    loadMore={(isPaginate, pageNo) =>
                                        loadMore && loadMore({
                                            isPaginate: isPaginate,
                                            pageNo,
                                            keyword: item.value && "keyword" in item.value ? item.value.keyword : undefined
                                        })
                                    }
                                    value={item.value && "keyword" in item.value ? item.value : undefined}
                                    pagination={pagination!}
                                    softRefresh={softRefresh}
                                    currentPage={currentPage}
                                />
                            </>
                        ) : item.type.startsWith("cta_") && item.value ? (
                            (() => {
                                const ctaData = item.value as ICtaBase;
                                switch (item.type) {
                                    case "cta_take_action":
                                        return <TakeActionCta data={ctaData} />;
                                    case "cta_convert":
                                        return <ConvertCta data={ctaData} />;
                                    case "cta_help":
                                        return <HelpCta data={ctaData} />;
                                    case "cta_general":
                                        return <GeneralCta data={ctaData} />;
                                    case "cta_hero":
                                        return <HeroCta data={ctaData} />;
                                    case "cta_how_to_make":
                                        return <HowToMakeCta data={ctaData} />;
                                    case "cta_ads":
                                        return <AdsCta data={ctaData} />;
                                    case "cta_scrollable":
                                        return <ScrollableCta data={ctaData} />;
                                    case "cta_suggestion":
                                        return <SuggestionCta data={ctaData} />;
                                    case "cta_multiplebtn":
                                        return <MultipleBtnCta data={ctaData} />;
                                    case "cta_feature":
                                        return <FeatureCta data={ctaData} />;
                                    case "cta_process":
                                        return <ProcessCta data={ctaData} />;
                                    case "cta_offer":
                                        return <OfferCta data={ctaData} />;
                                    case "cta_more_template":
                                        return <MoreTemplateCta data={ctaData} />;
                                    default:
                                        return null;
                                }
                            })()
                        ) : null}
                    </Box>
                ));
            })()}
            {/* Main category only: virtual_page already has hierarchy pills/tags above. TagsBar is off so without it only an empty heading showed. */}
            {serverData.type !== "virtual_page" &&
                serverData.top_keywords &&
                serverData.top_keywords.length > 0 && (
                    <Box
                        className={`md:px-7 bg-[#f4f7fe] md:p-8 p-3 max-sm:mx-[10px] mx-[20px] rounded-2xl max-sm:my-7 my-14 ${(isLoggedIn && isLastPage) ? "mt-8 max-sm:mt-4" : ""
                            }`}>
                        <Typography
                            variant="h3"
                            textSize="text-[28px] max-xs:text-[20px]" className="text-[#252E39] font-semibold">
                            Explore Top Template Categories :
                        </Typography>
                        {/* <TagsBar
                        tabColor="#ffffff"
                        data={serverData.top_keywords}
                    /> */}
                    </Box>
                )}
        </Box>
    );
};

export default CommonContent;
