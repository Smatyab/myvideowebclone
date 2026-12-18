import axios, { AxiosRequestConfig } from "axios"
import { decryptData } from "@/services/aes-crypto";
import { IBaseApiResponse, IP } from "@/interface/base";
import { IPromoCode } from "@/interface/iOrder";
import { getApiUrl, getPublicDomain } from "@/utils/utils";
import { getCookieValWithoutDec } from "@/utils/auth-datas";
import { ExtendedPaymentProps, IWaterMarkData, OfferPackage } from "@/payment/payment_props";
import { IPlanResponse } from "@/interface/pricePlan";
import { IRecommendedPlan } from "@/interface/iRateProps";
import { IUserBase } from "@/interface/iUser";
import { PmProps } from "@/payment/stripe/utils/stripe-interface";

export interface StripeData {
    pmData: { data: PmProps[] },
    email: string,
    ip: IP
}

export interface OrderNotes {
    craftyId?: string;
    module_id?: number;
    [key: string]: any;
}

export interface OrderApiProps extends IBaseApiResponse {
    data: any
    needToPurchase?: boolean
    email: string
    ipData?: IP
    otp_length?: number
    type: string
    stripe_data?: StripeData

    amount?: number
    crafty_id?: string
    currency?: string
    module_id?: number
    notes?: OrderNotes
}

export interface IPaymentGateWay {
    key: string
    name: string
    customer_id: string
    description: string
    order_id: string
    remember_customer: boolean
    notes?: OrderNotes
    redirectUrl: string
    transactionId: string
    subscription: boolean;
    subscription_id: string;
    state: "PENDING" | "ACTIVE" | "FAILED" | string;
    amount: number;
    currency: string;
    qr_expires_at: string; // ISO date string
    expires_in_minutes: number;
    qr_code: QrCode;

    client_secret: string;
}

export interface QrCode {
    intent_url: string;
    instructions: QrInstructions;
    upi_apps: UpiApps;
}

export interface UpiIntentApp {
    name: string;
    icon: string;
    intent_url: string;
}

export interface UpiApps {
    ios: UpiIntentApp[];
    android: UpiIntentApp[];
}

export interface QrInstructions {
    en: string;
    hi: string;
    gu: string;
}

export interface PaymentWebHook extends IBaseApiResponse {
    is_trial: any
    days: string
    userData: IUserBase
}

export interface RateProps extends IBaseApiResponse {
    total: number
    amount: string
    datas: ExtendedPaymentProps[]
    ipData: IP
    recommended?: IRecommendedPlan
    needToPurchase: boolean
    goWithWatermark: boolean
    title: string
    desc: string
    contact_no?: string | null
    offer?: boolean | null
    watermark_data?: IWaterMarkData
    numberRequired?: boolean
}

class StripeApiService {

    private readonly apiUrl: string;

    constructor() {
        this.apiUrl = getApiUrl();
    }

    get options(): AxiosRequestConfig {
        const pageUrl = typeof window !== 'undefined'
            ? `${getPublicDomain()}${window.location.pathname}` + (window.location.search || "")
            : "";
        return {
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
                'nsdf': `${getCookieValWithoutDec('nsdf') || ''}`,
                'dvi': `${getCookieValWithoutDec('dvi') || ''}`,
                'page-url': pageUrl,
            },
        };
    }

    private response(data: any) {
        if (typeof data === 'string') {
            try {
                const dec = decryptData(data);
                return JSON.parse(dec);
            } catch (e) {
                return data;
            }
        }
        return data;
    }

    private withEditorFlag<T extends object>(props?: T): T {
        return { ...(props ?? {}) } as T;
    }

    getCariRates(props: { id?: string, credits?: string }, set?: {}): Promise<any> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}cari_rate`, this.withEditorFlag(props), set || this.options).then(({ data }) => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getRates(props: { ids: string, offer?: boolean }, set?: {}): Promise<RateProps> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/tr`, this.withEditorFlag(props), set || this.options).then(({ data }) => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    promoCode = (props: {
        amount: number;
        code: string;
        type?: string,
        sb?: boolean
    }, set?: {}): Promise<IPromoCode> => {
        return new Promise((resolve, reject): void => {
            axios
                .post(`${this.apiUrl}payment/pc`, this.withEditorFlag(props), set || this.options)
                .then(({ data }): void => {
                    resolve(this.response(data));
                })
                .catch((err) => reject(err));
        });
    };

    getPlans = (set?: AxiosRequestConfig): Promise<IPlanResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}plans`, this.withEditorFlag(), set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    list(set?: {}): Promise<OrderApiProps> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/list`, this.withEditorFlag(), set || this.options).then(({ data }) => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    update(props: { pm: string, billing_details: string, month: string, year: string }, set?: {}): Promise<OrderApiProps> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/update`, this.withEditorFlag(props), set || this.options).then(({ data }) => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    detach(props: { pm: string }, set?: {}): Promise<OrderApiProps> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/detach`, this.withEditorFlag(props), set || this.options).then(({ data }) => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    new_plan = (props: {
        id?: string,
        duration?: string | number,
        coupon?: string
    }, set?: AxiosRequestConfig): Promise<any> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}plans/v2`, this.withEditorFlag(props), set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    createOrder(props: {
        p: string,
        id?: string,
        ids?: string[],
        code?: string,
        name?: string,
        email?: string,
        number?: string,
        offer?: boolean,
        url?: string,
        add_ons?: string[],
        from?: string,
        seats?: number,
    }, set?: {}): Promise<OrderApiProps> {
        return new Promise((resolve, reject) => {
            let orderUrl = props.url;
            if (!orderUrl) {
                if (typeof window !== 'undefined') {
                    orderUrl = `${getPublicDomain()}${window.location.pathname}` + (window.location.search || "");
                } else {
                    orderUrl = getPublicDomain();
                }
            }

            const payload: Record<string, any> = {
                p: props.p,
                code: props.code !== undefined ? props.code : "",
                name: props.name,
                number: props.number,
                email: props.email,
                url: orderUrl,
                add_ons: props.add_ons || [],
            };

            if (props.offer === true) {
                payload.offer = true;
            }
            if (props.ids && props.ids.length > 0) {
                payload.ids = props.ids;
            }
            if (props.from) {
                payload.from = props.from;
            }
            if (props.seats) {
                payload.seats = props.seats;
            }
            if (props.id) {
                payload.id = props.id;
            }

            axios.post(`${this.apiUrl}payment/order/create`, this.withEditorFlag(payload), set || this.options).then(({ data }) => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    phonePeCheckStatus = (props: { order_id: string, type: string }, set?: AxiosRequestConfig): Promise<IBaseApiResponse & { status: string }> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}order_status`, this.withEditorFlag(props), set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    webhook(props: { transaction_id: string, method: string, module_id?: number }, set?: {}): Promise<PaymentWebHook> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/webhook`, this.withEditorFlag(props), set || this.options).then(({ data }) => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    verifyPurchase = (props: {
        name: string,
        email: string,
        number: string,
        ids?: string[]
    }, set?: {}): Promise<OrderApiProps> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}payment/purchase_eligibility`, this.withEditorFlag(props), set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    verifyPurchaseOTP = (props: {
        otp: string,
        email: string
    }, set?: {}): Promise<IBaseApiResponse & { userData: IUserBase }> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}payment/purchase_eligibility/verify_otp`, this.withEditorFlag(props), set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getTrialPackage(props: { ids: string[] }, set?: {}): Promise<IBaseApiResponse & { data?: OfferPackage }> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}trial_package`, this.withEditorFlag(props), set || this.options).then(({ data }) => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }
}

export default new StripeApiService()
