import { IBaseApiResponse, IP } from "@/interface/base"
import { IDuration, INewPlan } from "@/interface/iPricePlan"
import { IAddOnData, IPackageData } from "@/interface/pricePlan"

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
    currency: string
    package: IPackageData
}

export interface IRecommendedPlan {
    add_on_discount: string
    add_ons: IAddOnData[];
    btn_title: string
    contact_no?: string | null
    currency: string
    data: INewPlan
    duration: IDuration[];
    ipData: IP
}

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

export interface IWaterMarkData {
    price: string
    disc: string
    msg: string
    ids: ExtendedPaymentProps[]
    src: string[]
}