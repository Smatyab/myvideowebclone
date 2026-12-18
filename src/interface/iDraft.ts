import {IBaseApiResponse} from "@/interface/base";

export interface IDraftBase extends IBaseApiResponse {
    isLastPage: boolean
    datas: IDraft[]
}

export interface IDraft {
    id: string
    name: string
    width: number
    height: number
    thumbs: string[]
}
