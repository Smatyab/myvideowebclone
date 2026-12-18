import { IBaseApiResponse } from "./base";
import type { IReviews } from "./iReview";

export interface ICategoryPageData extends IBaseApiResponse {
    type: string;
    string_id: string;
    canonical_link?: string;
    contents?: ISContents[];
    data?: CategoryData | ITemplateData[];
    faqs: IFaqs;
    filter_link: string;
    noIndex: boolean;
    page_link: string;
    pagination: IPagination;
    pre_breadcrumb: IPreBreadcrumb[];
    seo: ICategoryPageSeo;
    top_keywords: ITopKeyWord[];
    reviews?: IReviews;
    category_hierarchy?: ICategoryHierarchy;
}


export interface IVirtualPageData extends ICategoryPageData {
    type: "virtual_page";
}

export function isVirtualPageData(
    page: ICategoryPageData,
): page is IVirtualPageData {
    return page.type === "virtual_page";
}

export interface ICategoryPageSeo {
    meta_title: string;
    meta_desc: string;
    h1_tag: string;
    short_desc: string;
    h2_tag?: string | null;
    long_desc?: string | null;
    tag_line?: string;
}

export interface ICategoryHierarchyTag {
    id?: number;
    id_name?: string;
    name?: string;
    category_name?: string;
    category_title?: string | null;
    category_thumb?: string;
    link?: string;
    url?: string;
    color?: string;
}

export interface ICategoryHierarchyCategory {
    id: number;
    id_name: string;
    category_name: string;
    category_mockup?: string;
    category_thumb: string;
    category_title: string | null;
    link: string;
    url: string;
    tags?: ICategoryHierarchyTag[];
}

export interface ICategoryHierarchy {
    categories: ICategoryHierarchyCategory[];
    tags: ICategoryHierarchyTag[];
}

export interface ITopKeyWord {
    link: string;
    nofollow: number;
    openinnewtab: number;
    value: string;
}

export type ISeo = ICategoryPageSeo;

export interface IFaqs {
    title: string;
    data: {
        question: string;
        answer: string;
    }[];
}
export interface IPreBreadcrumb {
    link: string;
    nofollow: number;
    openinnewtab: number;
    value: string
}

export interface ISContents {
    type: string;
    id?: string;
    value: ISApi | ISContent | ICtaBase | ISApiVirtual;
}

export interface ISApiVirtual {
    virtualType: string;
    title?: string;
    desc?: string;
    data: ITemplateData[];
    pagination: IPagination;
    name?: string;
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
    h2?: string;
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

export interface ICtaBase {
    title?: string;
    desc?: string;
    name?: string;
    info?: string;
    image?: ICtaImage;
    button?: ICtaButton;
    stepsection?: IStepSection[];
    images?: ICtaButton[];
    imgposition?: string;
    titleposition?: string;
    bgimage?: ICtaImage;
    buttons?: ICtaButton[];
    stepposition?: string;
    bg?: IBg;
    data?: ITemplateData[];
    virtualType?: string;
    slug?: string;
}

export interface IBg extends ICtaImage {
    color?: string;
    value: string;
}

export interface IStepSection extends ICtaBase {
    image: ICtaImage;
    btn?: ICtaButton;
}

export interface ICtaButton extends ICtaImage {
    link: string;
    name?: string;
    rel: number;
    target: number;
}

export interface ICtaImage {
    alt: string;
    src: string;
    height: number;
    width: number;
}

export interface CategoryData {
    category_id: number;
    id_name: string;
    string_id: string;
    category_name: string;
    category_title: string | null;
    category_thumb: string;
    category_mockup: string | null;
    cat_link: string;
    templates: ITemplateData[];
}

export interface ITemplateData {
    category_id: number;
    category_name?: string;
    category_title?: string | null;
    video_id: number;
    string_id: string;
    video_name: string;
    file_name: string;
    video_thumb: string;
    video_url: string;
    width: number;
    height: number;
    additional_thumb_width?: number;
    additional_thumb_height?: number;
    color?: string;
    keyword: number[] | string;
    views: number;
    creation: number;
    is_premium: number;
    isStarred?: boolean;
    template_link: string;
    cat_link?: string;
    payment: Payment;
}

export interface Payment {
    inrVal: number;
    usdVal: number;
    inrAmount: string;
    usdAmount: string;
}

export interface IFavouriteListResponse extends IBaseApiResponse {
    noIndex?: boolean;
    type?: string;
    data: {
        isLastPage: boolean;
        datas: ITemplateData[];
    };
}

export interface IPagination {
    current_page: number
    next_url: string | undefined | null
    prev_url: string | undefined | null
    seo_prev_url: string | undefined | null
    seo_next_url: string | undefined | null
    links: IPaginationLink[]
    isLastPage: boolean
    total?: number
    per_page?: number
    last_page?: number
    from?: number
    to?: number
}

export interface IPaginationLink {
    page?: number | string | null;
    url: string | undefined | null;
    label: string | number;
    active: boolean;
}
