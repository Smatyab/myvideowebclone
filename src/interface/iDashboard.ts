import { ITemplateData } from "@/interface/commonType";
import { IBaseApiResponse, IPagination } from "@/interface/base";
import { IAllReviewsBase } from "@/interface/iReview";
import { ISContents } from "@/interface/iSpecialPage";

export interface ILikedDatas extends IBaseApiResponse {
    isLastPage: boolean;
    datas: ITemplateData[];
}

export interface IDashboard extends IBaseApiResponse {
    isLastPage: boolean
    datas: ICategory[]
    oldDatas: ICategory[]
    seo: ISeo
}

export interface ICategory {
    category_id: number
    category_name: string
    category_thumb: string
    category_mockup?: string;
    id_name: string
    template_model: ITemplateData[]
}

export interface ICategoryPage extends IBaseApiResponse {
    string_id: string;
    new_api: boolean
    isLastPage: boolean
    seo: ISeo
    category_id: number
    datas: ITemplateData[]
    parent_cats: ISubCategory[]
    sub_category: ISubCategory[]
    new_related_tags: IRelatedTag[]
    pagination: IPagination
    reviews?: IAllReviewsBase;
    top_keywords: ITopKeyWord[];
    banner: string;
    contents?: ISContents[];
    faqs?: { question: string; answer: string }[];
    redirectUrl?: string
    canonical_link?: string
    filter_link?: string
    cat_link: string
    templateCount: { count: number, msg: string }
    faqs_title: string
    pre_breadcrumb: IPreBreadcrumb[];
}

export interface IPreBreadcrumb {
    link: string;
    nofollow: number;
    openinnewtab: number;
    value: string
}

export interface ISeo {
    meta_title: string
    meta_desc: string
    h1_tag: string
    h2_tag: string
    short_desc: string
    long_desc: string
    tag_line?: string
}

export interface ISubCategory {
    id: number
    category_name: string
    id_name: string
    status: number
    link: string
}

export interface IRelatedTag {
    id: number
    id_name: string
    name: string
    link: string
}

export interface ITopKeyWord {
    link: string;
    nofollow: number;
    openinnewtab: number;
    value: string;
}

export interface IMainTemplatePage extends IBaseApiResponse {
    catlist: ICategory[];
    cats: ICategory[];
    trending: ITemplateData[];
    upcomingEvents: ITemplateData[];
    inspired: ITemplateData[];
    videos: ITemplateData[];
    latest: ITemplateData[];
    seo: ISeo;
}
