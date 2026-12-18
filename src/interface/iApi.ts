import { IBaseApiResponse, IPageSlugHistory, IPagination } from "@/interface/base";
import { ITemplateData } from "@/interface/commonType";
import { IAllReviewsBase } from "@/interface/iReview";
import { IRelatedTag, ISubCategory, ITopKeyWord } from "@/interface/iDashboard";
import { ISContents } from "@/interface/iSpecialPage";

export interface IKPage extends IBaseApiResponse {
    isLastPage: boolean;
    total_page: number;
    datas: ITemplateData[];
    string_id: string;
    title: string;
    h2_tag: string;
    meta_title: string;
    meta_desc: string;
    short_desc: string;
    long_desc: string;
    pagination: IPagination;
    reviews: IAllReviewsBase;
    category_id: number;
    parent_cats: ISubCategory[];
    sub_category: ISubCategory[];
    new_related_tags: IRelatedTag[];
    breadcrumb: string;
    top_keywords: ITopKeyWord[];
    page_slug_history: IPageSlugHistory[];
    contents?: ISContents[];
    faqs?: { question: string; answer: string }[];
    canonical_link?: string;
    filter_link?: string;
    pre_breadcrumb: IPreBreadcrumb[];
    templateCount:  { count: number, msg: string }
    faqs_title: string
    page_link: string;
}


export interface IPreBreadcrumb {
    link: string;
    nofollow: number;
    openinnewtab: number;
    value: string
}
