import { IBaseApiResponse } from "@/interface/base";
import { ICategoryHierarchy, ICtaBase, ISContents } from "@/interface/iCategory";
import type { IReviews } from "@/interface/iReview";

export interface IProductPreBreadcrumb {
    value: string;
    link: string;
    openinnewtab?: number;
    nofollow?: number;
}

export interface IProductPage extends IBaseApiResponse {
    data: IProductPageData;
    type: string;
    noIndex?: boolean;
}

export interface IProductPageData {
    type: string;
    string_id: string;
    data: IVideoTemplate;
    suggested?: ISuggestedVideoTemplate[];
    cta: ICtaBase | null;
    pre_breadcrumb: IProductPreBreadcrumb[];
    seo: ISeo;
    canonical_link: string;
    reviews: IReviews;
    needToPurchase: boolean;
    currency: string;
    contents?: ISContents[];
    category_hierarchy?: ICategoryHierarchy;
    filter_link?: string;
    noIndex?: boolean;

}


export interface ISuggestedVideoTemplate {
    category_id: number;
    category_name?: string;
    category_title?: string | null;
    video_id: number;
    string_id: string;
    video_name: string;
    file_name?: string;
    video_thumb: string;
    video_url: string;
    width: number;
    height: number;
    keyword?: number[] | string;
    views: number;
    creation: number;
    is_premium: number;
    isStarred?: boolean;
    payment: IPayment;
    template_link?: string;
    cat_link?: string;
}

export interface IVideoTemplate {
    category_id: number;
    category_name?: string;
    category_title?: string | null;
    template_link?: string;
    cat_link?: string;
    video_id: number;
    string_id: string;
    video_name: string;
    file_name: string;
    video_thumb: string;
    video_url: string;
    editable_image: IEditableImage[];
    change_text: number;
    editable_text: EditableTextData;
    change_music: number;
    width: number;
    height: number;
    keyword: string | number[];
    views: number;
    creation: number;
    upload_date?: string;
    date_published?: string;
    is_premium: number;
    isStarred?: boolean;
    payment: IPayment;
    zip_url: string;
    template_type: number;
    watermark_height: number;
    do_front_lottie: number;
    encrypted: number;
    encryption_key: string | null;
    filter_link?: string;
}

export interface IEditableImage {
    key: string;
    isShape: string;
}

export interface IEditableText {
    key: string;
    title: string;
    value: string;
    font_family: string;
}

export interface IEditableTextV2Item extends IEditableText {
    sequence_number: number;
    grouping?: boolean;
    use_group?: boolean;
    groping_id?: string;
    grouping_id?: string;
}

export interface IEditableTextV2 {
    version: number;
    pages?: Record<string, IEditableTextV2Item[]>;
    [pageKey: string]:
        | number
        | IEditableTextV2Item[]
        | Record<string, IEditableTextV2Item[]>
        | undefined;
}

export type EditableTextData = IEditableText[] | IEditableTextV2;

export interface IEditableTextPage {
    pageKey: string;
    pageLabel: string;
    items: IEditableTextV2Item[];
}

export interface IPayment {
    inrVal: number;
    usdVal: number;
    inrAmount: string;
    usdAmount: string;
}

export interface ISeo {
    meta_title: string | null;
    meta_description: string | null;
    description: string | null;
    h2_tag: string | null;
    h1_tag?: string | null;
    short_desc?: string | null;
}
