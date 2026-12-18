import { IBaseApiResponse, IPageSlugHistory, IPagination } from "@/interface/base";
import { ITemplateData } from "@/interface/commonType";
import { IRelatedTag, ISubCategory, ITopKeyWord } from "@/interface/iDashboard";
import { IAllReviewsBase } from "@/interface/iReview";
import { ICtaBase } from "@/interface/iCta";

export interface ISPageTemplate extends IBaseApiResponse {
    isLastPage: boolean
    datas: ITemplateData[]
    pagination: IPagination
}

export interface ISPage extends IBaseApiResponse {
    id: number
    string_id: string,
    page_slug: string,
    meta_title: string,
    title: string,
    meta_desc: string,
    description: string,
    breadcrumb: string,
    banner_type?: string,
    banner?: string,
    hero_bg_option?: string
    colors: string,
    hero_background_image?: string
    body_background_image?: string
    button?: string
    button_link?: string
    contents?: ISContents[],
    faqs?: { question: string, answer: string }[],
    page_type: string,
    button_target?: number,
    button_rel?: number,
    resume_guide_content?: string,
    resume_content?: string,
    fldr_str: string,
    image?: string,
    canonical_link?: string,
    filter_link?: string,
    page_slug_history: IPageSlugHistory[]
    datas: ITemplateData[]
    reviews: IAllReviewsBase;
    category_id: number;
    parent_cats: ISubCategory[];
    sub_category: ISubCategory[];
    new_related_tags: IRelatedTag[];
    pagination: IPagination;
    top_keywords: ITopKeyWord[];
    // pre_breadcrumb: IPreBreadcrumb;
    pre_breadcrumb: IPreBreadcrumb[];
    templateCount: {count:number,msg:string}
    isLastPage: boolean
    faqs_title: string
    only_video: boolean
    page_link: string
}

export interface IPreBreadcrumb {
    link: string;
    nofollow: number;
    openinnewtab: number;
    value: string
}

export interface ISContents {
    type: string;
    value: ISApi | ISContent | ICtaBase;
}

export interface ISApi {
    title?: string;
    description?: string;
    keyword: string;
    keyword_target: string;
    keyword_link: string;
    link_target: number;
    link_rel: number;
    only_video: number | string;
}

export interface ISContent {
    button?: IButton;
    h2: string;
    images?: IImages;
    video?: IImages;
    content: ISContentItem[];
}

export interface IButton {
    link: string;
    value: string;
    openinnewtab: number;
    nofollow: number;
}

export interface IImages {
    alt: string;
    link: string;
}

export interface ISContentItem {
    key: string;
    value: string;
}
