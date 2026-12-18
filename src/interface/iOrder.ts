import { IBaseApiResponse, IP } from "@/interface/base";
import { IPmProps } from "@/payment/stripe/utils/stripe-interface";

export interface OpenOrderModelPayload {
    isOpen: boolean;
    order_id: string | null;
}

export interface IOrderPriceDetail {
    price: number;
    status: number;
    createdAt?: string;
    type: string;
    updatedAt?: string;
    id?: string;
}

export interface IOrderPriceDetailBase extends IBaseApiResponse {
    data: IOrderPriceDetail[];
}

export interface IPromoCode extends IBaseApiResponse {
    amount: number;
    code: string;
    saving?: string;
    curSymbol?: string;
    additional_days: number
    amountStr: string;  
}


export interface IOrder extends IBaseApiResponse {
    type: string
    paymentData: any
    orderData: IOrderData
    promo: boolean
    create: boolean
    id: string
    name: string
    amount: number
    pm_data: IPmData;
    currency: string
    redirectUrl: string
    transactionId: string
}

export interface IPmData {
    data: { data: IPmProps[] };
    ipData: IP;
    email: string;
}

export interface IOrderData {
    id: number;
    package_name: string;
    desc: string;
    validity: number;
    currency: string;
    actual_price: string;
    price: number;
    has_offer: number;
    offer_msg?: string;
    offer_price: string;
    discount: number;
    type: string;
    link: string;
    amount: string;
    data: {
        templates: ITemplate[];
        amount: string;
        id: string;
    };
}

export interface ITemplate {
    title: string;
    image: string;
    width: number;
    height: number;
    amount: string;
    link: string;
}
