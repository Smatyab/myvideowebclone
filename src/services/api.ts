import { decryptData } from "@/services/aes-crypto";
import { getApiUrl, getPublicDomain } from "@/utils/utils";
import axios, { AxiosRequestConfig } from "axios";
import { getCookieValWithoutDec } from "@/utils/auth-datas";
import { ICategoryPageData, IFavouriteListResponse } from "@/interface/iCategory";
import { IUserBase, IPurchaseBase } from "@/interface/iUser";
import { IProductPage, IVideoTemplate } from "@/interface/iIVideoTemplate";
import { IBaseApiResponse } from "@/interface/base";
import { SiteMap } from "@/interface/iSitemap";
import { IAllReviewsBase, IUserReviewBase } from "@/interface/iReview";
import { ILandingPageData } from "@/interface/iLanding";
import { ISPage, ISPageTemplate } from "@/interface/iSpecialPage";
import { IFilterBase } from "@/interface/IFilter";
import { INewPlanResponse } from "@/interface/iPricePlan";
import { INavbarResponse } from "@/interface/iNavbar";
import { IOfferApiResponse } from "@/interface/pricePlan";


export interface IFaqItem {
    question: string;
    answer: string;
}

export interface IAllFaqsBase extends IBaseApiResponse {
    datas?: IFaqItem[];
}
export interface ISystemInfo {
    language: string;
    screenResolution: string;
    deviceMemory: number | "unknown";
    cpuCores: number | "unknown";
    touchSupport: boolean;
    userAgentData: IUserAgentData | string | null;
    online: boolean;
    timezone: string;
}

export interface IJobStatus extends IBaseApiResponse {
    job_id: string
    working: boolean
    credits_left: number
    images: string[]
}

interface IUserAgentBrand {
    brand: string;
    version: string;
}

interface IUserAgentData {
    brands: IUserAgentBrand[];
    mobile: boolean;
    platform: string;
}
class ApiService {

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


    private response<T = any>(data: any): T {
        if (typeof data === 'string') {
            try {
                const decrypted = decryptData(data);
                if (decrypted) {
                    data = JSON.parse(decrypted);
                } else {
                    data = JSON.parse(data);
                }
            } catch {
                try {
                    data = JSON.parse(data);
                } catch {
                }
            }
        }
        return data as T;
    }

    wpFeedBackSubmitForm = (props: { slug: string, rating: number, feedback_text: string, suggestions: string }, set?: {}): Promise<IBaseApiResponse & { is_submitted: boolean }> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}wp-feedback/submit`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    wpFeedBack = (props: { slug: string }, set?: {}): Promise<IBaseApiResponse & { is_submitted: boolean }> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}wp-feedback`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getFavourites = (props?: { page?: number | string }, set?: {}): Promise<IFavouriteListResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}tmp/fvrt`, props || {}, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    toggleFavourite = (props: { id: string[]; is_temp_id?: boolean }, set?: {}): Promise<IBaseApiResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}tmp/fvrt/toggle`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getHeaderHierarchy = (set?: {}): Promise<INavbarResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}video/header-hierarchy`, undefined, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }


    storeDraft = (props: {
        template_id: string;
        content: string;
        draft_id?: string;
    }, set?: {}): Promise<any> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}draft/store`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getDraftList = (props?: { page?: number }, set?: {}): Promise<any> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}draft/list`, props || {}, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getDraftDetail = (props: { draft_id: string }, set?: {}): Promise<any> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}draft/get`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    deleteDraft = (props: { draft_id: string | number }, set?: {}): Promise<any> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}draft/delete`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getcategories = (props: { page: number | string }, set?: {}): Promise<ILandingPageData> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}video/categories`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getUser = (set?: {}): Promise<IUserBase> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}auth/user`, undefined, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    signUp = (props: { name: string, email: string, password: string, contact?: string, otp: string, device_id?: string, utm_medium?: string, utm_source?: string }, set?: {}): Promise<IUserBase> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}auth/signup`, props, set || this.options).
                then(({ data }): void => {
                    resolve(this.response(data));
                }).catch((err) => reject(err));
        })
    }

    login = (props: { email: string, password: string }, set?: {}): Promise<IUserBase> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}auth/login`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    logout = (props: { email: string, logout_all: boolean, device_id?: string }, set?: {}): Promise<IBaseApiResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}auth/logout`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    googleSignIn = (props: {
        token?: string,
    }, set?: {}): Promise<IUserBase> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}auth/google`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    resetPass = (props: { email: string, otp: string, password: string }, set?: {}): Promise<IBaseApiResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}auth/reset-password`, props, set || this.options).
                then(({ data }): void => {
                    resolve(this.response(data));
                }).catch((err) => reject(err));
        })
    }

    changePassword = (props: { old_password: string, new_password: string }, set?: {}): Promise<IBaseApiResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}change-password`, props, set || this.options).
                then(({ data }): void => {
                    resolve(this.response(data));
                }).catch((err) => reject(err));
        })
    }

    sentOtp = (props: {
        type: string
        email?: string
    }, set?: {}): Promise<IBaseApiResponse & { length: number }> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}otp`, { ...props }, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    updateUser = (props: {
        name: string,
        photo_uri?: File,
        update_dp: string,
        user_name: string,
        bio: string,
        contact_no: string
    }, set?: AxiosRequestConfig): Promise<IUserBase> => {
        let axiosRequestConfig = set || this.options;
        axiosRequestConfig.headers && (axiosRequestConfig.headers['Content-Type'] = 'multipart/form-data');

        const formData: FormData = new FormData();
        formData.append("name", props.name);
        formData.append("update_dp", props.update_dp);
        props.photo_uri && formData.append("photo_uri", props.photo_uri);
        formData.append("user_name", props.user_name);
        formData.append("bio", props.bio);
        formData.append("contact_no", props.contact_no);

        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}user/update`, formData, axiosRequestConfig).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    deleteUser = (props: { otp: string }, set?: {}): Promise<IUserBase> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}user/delete`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    changeEmail = (props: { new_email: string, otp: string }, set?: {}): Promise<IUserBase> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}change-email`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    contactUsWeb = (props: {
        name: string,
        email: string,
        message: string,
        mobile: string,
        system_info: ISystemInfo
    }, set?: {}): Promise<IBaseApiResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}contact`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getPage = (props: { slug: string, page?: number | string, filter?: {} }, set?: {}): Promise<ICategoryPageData | IProductPage> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}video/page`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getTemplate = (props: { slug: string, forApp?: boolean }, set?: {}): Promise<IProductPage> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}video/template`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    sitemap = (set?: AxiosRequestConfig): Promise<SiteMap> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}video_keywords`, undefined, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getCatalogOfGoogle = (set?: AxiosRequestConfig): Promise<any> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}catalog-of-google`, undefined, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getSPages = (props: { slug: string, showForce?: boolean, filter?: {} }, set?: {}): Promise<ISPage> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}video/page`, props, set || this.options)
                .then(({ data }): void => {
                    resolve(this.response(data));
                }).catch((err) => reject(err));
        })
    }

    getSTemplates = (props: {
        id: string,
        slug: string,
        v: boolean,
        page: number | string,
        filter?: {},
    }, set?: {}): Promise<ISPageTemplate> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}tmp/s`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    jobStatus = (props: { id: string }, set?: AxiosRequestConfig): Promise<IJobStatus> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}job_status`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getP_Reviews = (
        props: { id: string; type: number; page: number },
        set?: AxiosRequestConfig
    ): Promise<IAllReviewsBase> => {
        return new Promise((resolve, reject): void => {
            axios
                .post(`${this.apiUrl}p_reviews`, props, set || this.options)
                .then(({ data }): void => {
                    resolve(this.response(data));
                })
                .catch((err) => reject(err));
        });
    };

    postPageReview = (
        props: { id: string; type: number; feedback: string; rate: number },
        set?: AxiosRequestConfig
    ): Promise<IUserReviewBase> => {
        return new Promise((resolve, reject): void => {
            axios
                .post(`${this.apiUrl}p_review/post`, props, set || this.options)
                .then(({ data }): void => {
                    resolve(this.response(data));
                })
                .catch((err) => reject(err));
        });
    };

    editPageReview = (
        props: { id: string | number; feedback: string; rate: number },
        set?: AxiosRequestConfig
    ): Promise<IUserReviewBase> => {
        return new Promise((resolve, reject): void => {
            axios
                .post(`${this.apiUrl}p_review/edit`, props, set || this.options)
                .then(({ data }): void => {
                    resolve(this.response(data));
                })
                .catch((err) => reject(err));
        });
    };

    getReviews = (props: { page: number }, set?: AxiosRequestConfig): Promise<IAllReviewsBase> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}reviews`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    postReview = (props: { feedback: string, rate: number }, set?: AxiosRequestConfig): Promise<IUserReviewBase> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}review/post`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    editReview = (props: {
        id: string | number,
        feedback: string,
        rate: number
    }, set?: AxiosRequestConfig): Promise<IUserReviewBase> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}review/edit`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    deleteReview = (props: { id: string | number }, set?: AxiosRequestConfig): Promise<IBaseApiResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}review/delete`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    deleteP_Review = (
        props: { id: string | number },
        set?: AxiosRequestConfig
    ): Promise<IBaseApiResponse> => {
        return new Promise((resolve, reject): void => {
            axios
                .post(`${this.apiUrl}p_review/delete`, props, set || this.options)
                .then(({ data }): void => {
                    resolve(this.response(data));
                })
                .catch((err) => reject(err));
        });
    };

    getPurchases = (props: { page: number }, set?: {}): Promise<IPurchaseBase> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}user/purchases`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getNewPlan = (props: {
        id?: string,
        duration?: string,
        coupon?: string
    }, set?: AxiosRequestConfig): Promise<INewPlanResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}plans`, props, set || this.options).
                then(({ data }): void => {
                    resolve(this.response(data));
                }).catch((err) => reject(err));
        })
    }

    getRecommendedPlan = (props: {
        id?: string,
        duration?: string,
        coupon?: string
    }, set?: AxiosRequestConfig): Promise<INewPlanResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}payment/recommended_plan`, props, set || this.options).
                then(({ data }): void => {
                    resolve(this.response(data));
                }).catch((err) => reject(err));
        })
    }

    offerPackage = (props: { slug: string }, set?: AxiosRequestConfig): Promise<IOfferApiResponse> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}offer_package`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => {
                reject(err);
            });
        })
    }

    checkNoIndex = (props: { id: string }, set?: {}): Promise<IBaseApiResponse & {
        noIndex?: boolean,
        redirectUrl?: string
    }> => {
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}check_n_i`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }

    getFilters = (props: { id: string | number }, set?: {}): Promise<IFilterBase> => {
        const isDev = process.env.NODE_ENV === "development";
        if (isDev) {
        }
        return new Promise((resolve, reject): void => {
            axios.post(`${this.apiUrl}video/filters`, props, set || this.options).then(({ data }): void => {
                resolve(this.response(data));
            }).catch((err) => reject(err));
        })
    }
}

export default new ApiService()
