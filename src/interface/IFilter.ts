import {IBaseApiResponse} from "@/interface/base";

export interface IFilterBase extends IBaseApiResponse {
    datas: IFilterData
}

export interface IFilterData {
    colors: []
    interests: IFilter[]
    languages: IFilter[]
    religions: IFilter[]
    sizes: IFilterSize[]
    styles: IFilter[]
    themes: IFilter[]
}

export interface IFilter {
    id: number
    id_name: string
    name: string
}

export interface IFilterSize extends IFilter {
    l_width: number
    l_height: number
    p_width: number
    p_height: number
}
