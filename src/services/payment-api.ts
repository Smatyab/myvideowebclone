import axios, { AxiosRequestConfig } from "axios"
import { decryptData } from "@/services/aes-crypto";
import { IBaseApiResponse, IP } from "@/interface/base";
import { getApiUrl, getPublicDomain } from "@/utils/utils";
import { getCookieValWithoutDec } from "@/utils/auth-datas";
import { IOrder, IPromoCode } from "@/interface/iOrder";

export interface OrderNotes {
    craftyId?: string;
    module_id?: number;
    [key: string]: any;
}

export interface ApiProps extends IBaseApiResponse {
    type: string
    data: any
    email: string
    ipData?: IP
    days: number
    is_trial: boolean
    userData?: any
    module_id?: number
    notes?: OrderNotes
}

class StripeApiService {


    private readonly apiUrl: string = getApiUrl();

    private get options(): AxiosRequestConfig {
        const url = `${getPublicDomain()}${window.location.pathname}` + (window.location.search || "");
        return {
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json',
                'nsdf': `${getCookieValWithoutDec('nsdf')}`,
                'dvi': `${getCookieValWithoutDec('dvi')}`,
                'page-url': url,
            },
        };
    }

    list(props?: { offer: boolean }, set?: {}): Promise<ApiProps> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/list`, props, set || this.options).then(({ data }) => {
                resolve(JSON.parse(decryptData(data)));
            }).catch((err) => reject(err));
        })
    }

    order(props: { id: string }, set?: {}): Promise<IOrder> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/order`, props, set || this.options).then(({ data }) => {
                resolve(JSON.parse(decryptData(data)));
            }).catch((err) => reject(err));
        })
    }

    stripe(props: {
        id: string,
        p: string,
        code?: string,
        ref?: string,
        email?: string,
        name?: string,
        number?: string
        url?: string
        seats?: number
        from?: string
    }, set?: {}): Promise<ApiProps> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/stripe`, props, set || this.options).then(({ data }) => {
                resolve(JSON.parse(decryptData(data)));
            }).catch((err) => reject(err));
        })
    }

    update(props: { pm: string, billing_details: string, month: string, year: string }, set?: {}): Promise<ApiProps> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/update`, props, set || this.options).then(({ data }) => {
                resolve(JSON.parse(decryptData(data)));
            }).catch((err) => reject(err));
        })
    }

    detach(props: { pm: string }, set?: {}): Promise<ApiProps> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/detach`, props, set || this.options).then(({ data }) => {
                resolve(JSON.parse(decryptData(data)));
            }).catch((err) => reject(err));
        })
    }

    razorpay(props: {
        p: string,
        code?: string,
        ref?: string,
        email?: string,
        name?: string,
        number?: string,
        url?: string,
        from?: string,
        add_ons?: string[],
        [key: string]: boolean | string | number | undefined | string[];
    }, set?: {}): Promise<ApiProps> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/order/create`, props, set || this.options)
                .then(({ data }) => {
                    try {
                        const decrypted = decryptData(data);
                        const parsed = JSON.parse(decrypted);
                        resolve(parsed);
                    } catch (e) {
                        reject(e);
                    }
                })
                .catch((err) => {
                    reject(err);
                });
        });
    }

    purchaseEligibility(props: {
        name: string;
        email: string;
        number: string;
        template_id?: string;
    }, set?: {}): Promise<any> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/purchase_eligibility`, props, set || this.options).then(({ data }) => {
                try {
                    const decrypted = decryptData(data);
                    if (decrypted) {
                        resolve(JSON.parse(decrypted));
                    } else {
                        resolve(data);
                    }
                } catch (e) {
                    resolve(data);
                }
            }).catch((err) => reject(err));
        })
    }

    purchaseEligibilityVerifyOtp(props: {
        email: string;
        otp: string;
    }, set?: {}): Promise<any> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/purchase_eligibility/verify_otp`, props, set || this.options).then(({ data }) => {
                try {
                    const decrypted = decryptData(data);
                    if (decrypted) {
                        const parsed = JSON.parse(decrypted);
                        resolve(parsed);
                    } else {
                        resolve(data);
                    }
                } catch (e) {
                    resolve(data);
                }
            }).catch((err) => {
                reject(err);
            });
        })
    }

    webhook(props: { transaction_id: string, method: string, module_id?: number }, set?: {}): Promise<ApiProps> {
        return new Promise((resolve, reject) => {
            axios.post(`${this.apiUrl}payment/webhook`, props, set || this.options).then(({ data }) => {
                resolve(JSON.parse(decryptData(data)));
            }).catch((err) => reject(err));
        })
    }

    promoCode = (props: {
        amount: number;
        code: string;
        type: number;
    }, set?: AxiosRequestConfig): Promise<IPromoCode> => {
        return new Promise((resolve, reject): void => {
            axios
                .post(`${this.apiUrl}payment/pc`, props, set || this.options)
                .then(({ data }): void => {
                    resolve(JSON.parse(decryptData(data)));
                })
                .catch((err) => reject(err));
        });
    };

    cancelSubscription = (props: { reason: string, comment?: string }, set?: AxiosRequestConfig): Promise<IBaseApiResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}cancel-subscription`, props, set || this.options).
                then(({ data }): void => {
                    resolve(JSON.parse(decryptData(data)));
                }).catch((err) => reject(err));
        })
    }
}

export default new StripeApiService()
