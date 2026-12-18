import { IBaseApiResponse, IP } from "@/interface/base";
import { IRecommendedPlan } from "@/interface/iRateProps";

export interface INewPlanResponse extends IBaseApiResponse {
    plans: INewPlan[];
    duration: IDuration[];
    ipData: IP
    check_user_offer: boolean
    contact_no?: string | null;
    data?: IRecommendedPlan
}

export interface IPlanDetails extends IBaseApiResponse {
    sub_plan: ISubplan[]
    number_of_user: number
}

export interface INewPlan {
    id: number;
    name: string;
    sub_title: string;
    btn_name: string;
    icon: string;
    is_recommended: boolean;
    is_free_type: boolean
    description: string;
    appearance: Iappearance[];
    sub_plan: ISubplan[];
    string_id: string
}

export interface Iappearance {
    meta_appearance: string;
    meta_value: number;
    sub_name: string
}

export interface ISubplan {
    id: number
    string_id: string
    plan_id: string
    duration_id: number
    details: IDetails
}

export interface IDetails {
    additional_duration: number
    base_price: number | string
    curSymbol: string
    discount: string
    duration: number
    final_price: number
    total_day: number
    additional_charge?: number
    upgrade_price?: number
    btn_name?: string
}

export interface IDuration {
    id: number
    name: string
    duration: number
    is_annual: number
}