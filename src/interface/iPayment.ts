import { IBaseApiResponse } from "@/interface/base";
import { IPmProps } from "@/payment/stripe/utils/stripe-interface";

export interface IListPmResponse extends IBaseApiResponse {
    email: string
    data: {
        data: IPmProps[]
        has_more: boolean
        object: string
        url: string
    }
}

export interface IRazorpayResponse extends IBaseApiResponse {
    data: IRazorpay
    type: string
    is_already_purchased?: boolean
    amount?: number
    currency?: string
    crafty_id?: string
}

export interface IRazorpay {
    key: string
    name: string
    customer_id: string
    description: string
    order_id: string
    remember_customer: boolean
    redirectUrl: string
    transactionId: string
}

export interface CreditApiResponse extends IBaseApiResponse {
    currency: string
    datas: CreditPlan[];
}

export interface CreditPlan {
    credits: number;
    actual_amount: string;
    amount: string;
    discount: string;
    saved: string;
    msg: string;
}

export interface ICredits {
    credit: number
    disc: number
}
