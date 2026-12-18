import { IBaseApiResponse, IP } from "@/interface/base";


export interface IPlanResponse extends IBaseApiResponse {
    datas: IPackageData[];
    contact_no?: string | null;
}

export interface IPackageData {
    id: number | string;
    package_name: string;
    desc: string;
    validity: number;
    currency: string;
    actual_price: string;
    price: number;
    has_offer: number;
    offer_msg?: string | null;
    offer_price: string;
    discount: number;
    next_payment?: string;
    trial_days?: number;
    trial_amount?: string;
    is_auto_recurring?: boolean;
}

export interface IOfferApiResponse extends IBaseApiResponse {
    offer: IPackageData;
    extra?: string;
    ipData: IP;
    upgrade: IPackageData;
    check_offer: boolean;
    add_ons: IAddOnData[];
    btn_title: string;
    add_on_discount: string;
    money_back: boolean | null;
    add_on_support?: IAddOnSupport;
    autopay_terms?: string;
    noIndex?: boolean;
    pixel_id?: string;
}

export interface IAddOnSupport {
    amount: number | string;
    amount_str: string;
    btn_name?: string | null;
    desc?: string | null;
    msg?: string | null;
    key: string;
    money_back: boolean;
    old_amount: number | string;
    sub_desc: string[];
    title: string;
    image?: string | null;
}

export interface IAddOnData {
    key: string;
    amount: number | string;
    msg?: string | null;
    amount_str: string;
    title: string;
    old_amount: number | string;
    desc?: string | null;
    image?: string | null;
    sub_desc?: string[];
    btn_name?: string | null;
    money_back?: boolean;
}

export interface ICheckOffer extends IBaseApiResponse {
    btn_title: string
    is_new: string
    next_payment: string
    price: string
    amount: number
}

export interface IOfferPopup extends IBaseApiResponse {
    id: number,
    enable_offer: boolean,
    duration: number,
    force_show_duration: number,
    enable_force: boolean
    title: string
    festival_name: string
    description: string
    sub_description: string
    btn_name: string
    promo_code: string
    expiry_date: string
    disc: number
    btn_link: string
    enable_promo_code: boolean
}
