import { IBaseApiResponse, IP } from "./base"

export interface IUserBase extends IBaseApiResponse {
    user: IUser
    isNewUser: boolean
    currentPlan?: ISubPlan
    subsHistory: ISubPlan[]
    purHistory: IPurchaseHistory[]
    ipData: IP
    user_details: IUserDetails
    current_sessions: IActiveSessions[]
    active_sessions: IActiveSessions[]
    device_limit: number
    token: string
    session: ISession
}

export interface ISession {
    [key: string]: string
}



export interface IUserDetails {
    active_sessions: IActiveSessions[]
    bio: string
    device_limit: number
    email: string
    name: string
    number: string
    subscription: string
    uid: string
}

export interface IActiveSessions {
    created_at: string
    device_id: string
    id: number
    ip_address: string
    last_active: string
    token_id: string
    updated_at: string
    user_agent: string
    user_id: string
}

export interface IPurchaseBase extends IBaseApiResponse {
    isLastPage: boolean
    datas: IPurchaseHistory[]
}

export interface IPurchaseProduct {
    id: string
    image: string
    name: string
    type: string
    width: number
    height: number
    amount?: string
    slug?: string
}

export interface IPurchaseHistory {
    id?: string
    type?: number | string
    name?: string
    image?: string
    width?: number
    height?: number
    transaction_id: string
    amount: string
    purchase_date: string
    status: string
    color: string
    products?: IPurchaseProduct[]
    slug?: string
}

export interface ISubPlan {
    package_name: string
    transaction_id: string
    amount: string
    method: string
    purchase_date: string
    billing_date: string
    validity: string
    plan_validity?: string
    status: string
    color: string
    device_limit?: number
    invoice_no?: string
    is_gst_applicable?: boolean
    gst_number?: string | null
    pan_number?: string | null
    company_name?: string | null
}

export interface IUser {
    id: number
    uid: string
    name: string
    email: string
    number?: string
    country_code?: string
    is_premium: number
    business_user: number
    photo_uri?: string
    razorpay_cus_i: string
    stripe_cus_id: string
    created_at: string
    updated_at: string
    creator: number
    unique_name: string
    user_name: string
    bio: string
    is_username_update: boolean
    contact_no: string
    ai_credit: number
    cancel_sub: boolean
    expiry_msg: string
    is_internal_user: boolean
}

// export interface IEmailSubscription extends IBaseApiResponse {
//     type: number | string,
//     subscription?: IEmailSubscriptionType;
// }

export interface IEmailSubscriptionType {
    offer: boolean,
    feacher: boolean,
    special_page: boolean
}

export interface ILogout extends IBaseApiResponse {
    device_id: string;
    email: string;
    uid: string;
    logoutAll: boolean;
}

export interface ISessionData {
    current_sessions: IActiveSessions[];
    device_limit: number;
}