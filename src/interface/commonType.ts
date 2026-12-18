import {IRelatedTag, ISubCategory} from "@/interface/iDashboard";
import { IPreBreadcrumb } from "@/interface/iApi";

export interface ITemplateData {
    auto_create: boolean;
    category_id: number;
    category_name: string;
    category_size: string;
    description: string;
    meta_description: string;
    h2_tag: string;
    height: number;
    id_name: string;
    inrAmount: string;
    inrVal: number;
    is_premium: boolean;
    is_freemium: boolean;
    editor_choice: boolean;
    latest: boolean;
    payment: {
        inrAmount: string;
        inrVal: number;
        usdAmount: string;
        usdVal: number;
    };
    ratio: string;
    status: number;
    string_id: string;
    tags: string[];
    template_id: number;
    template_name: string;
    template_thumb: string;
    meta_title: string;
    thumbArray: string[];
    color: string;
    url: string;
    width: number;
    usdAmount: string;
    usdVal: number;
    video?: string;
    created_at: string;
    last_24_hour_views: number;
    paper_size: string;
    isStarred: boolean;
    parent_cats: ISubCategory[];
    sub_category: ISubCategory[];
    new_related_tags: IRelatedTag[];
    new_tags: IRelatedTag[];
    pre_breadcrumb: IPreBreadcrumb[];
    views: number
    template_link: string;
    cat_link?: string;
    page_link: string
}


