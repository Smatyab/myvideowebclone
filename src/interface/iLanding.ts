import { IBaseApiResponse } from "./base";
import { ICategoryHierarchy, IPagination } from "@/interface/iCategory";
import { IAllReviewsBase } from "@/interface/iReview";

export interface ILandingPageData extends IBaseApiResponse {
    data: ICategoryData[];
    pagination: IPagination;
    seo: ISeo;
    faqs: IFaqs;
    reviews: IAllReviewsBase;
    category_hierarchy?: ICategoryHierarchy;
}

export interface ICategoryData {
    cat_link: string;
    link: string;
    category_id: number;
    category_mockup: string | null;
    category_name: string;
    category_thumb: string;
    id_name: string;
    templates: ITemplateData[];
}

export interface ITemplateData {
    category_id: number;
    video_id: number;
    string_id: string;
    video_name: string;
    file_name: string;
    video_thumb: string;
    video_url: string;
    width: number;
    height: number;
    keyword: string;
    views: number;
    creation: number;
    is_premium: number; // backend 0/1
    template_link: string;
    payment: Payment;
}

export interface Payment {
    inrVal: number;
    usdVal: number;
    inrAmount: string;
    usdAmount: string;
}

export interface IFaqs {
    title: string;
    data: {
        question: string;
        answer: string;
    }[];
}

// export interface IPagination {
//     current_page: number;
//     next_url: string | null;
//     prev_url: string | null;
//     seo_prev_url: string | null;
//     seo_next_url: string | null;
//     links: IPaginationLink[];
//     isLastPage: boolean;
//     total?: number;
//     per_page?: number;
//     last_page?: number;
//     from?: number;
//     to?: number;
// }

// export interface IPaginationLink {
//     page: number | string | null;
//     url: string | null;
//     label: string | number;
//     active: boolean;
// }

export interface ISeo {
    meta_title: string;
    meta_desc: string;
    h1_tag: string;
    h2_tag: string;
    short_desc: string;
    long_desc: string;
    tag_line?: string;
}
