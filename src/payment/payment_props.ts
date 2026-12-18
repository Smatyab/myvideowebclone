import {IP} from "@/interface/base";

export interface ExtendedPaymentProps extends PaymentProps {
    title: string
    image: string
    width: number
    height: number
    amount: string
}

export interface PaymentProps {
    id: string
    type: number
    inrVal: number
    usdVal: number
    inrAmount: string
    usdAmount: string
}

export interface PaymentStatusProps {
    success: boolean
    msg: string
}

export interface IWaterMarkData {
    price: string
    disc: string
    msg: string
    ids: ExtendedPaymentProps[]
    src: string[]
    currency: string
    contact_no?: string
}

export interface OfferPackage {
    offer: OfferPlan;
    ipData: IP;
    contact_no?: string;
    header_title: string;
    sub_header_title?: string;
    btn_title?: string;
    show_amount: boolean;
    money_back?: boolean;
    add_on_discount?: string;
    autopay_terms?: string;
    add_ons?: {
        title: string;
        key: string;
        msg: string;
        old_amount: string;
        amount: number;
        amount_str: string;
    }[];
    check_offer: boolean;
}

export interface OfferPlan {
    id: string;
    plan_id: string;
    duration_id: string | number;
    package_name: string;
    desc: string;
    validity: number;
    currency: string;
    currency_symbol: string;
    actual_price: string;
    offer_price: string;
    price: number;
    has_offer: number;
    offer_msg: string;
    discount: number;
    next_payment: string;
    trial_days: number;
    trial_amount: string;
    is_auto_recurring: boolean;
    templateIds?: string[];
}
