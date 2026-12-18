export interface IBaseApiResponse {
    statusCode: number
    success: boolean
    msg: string
    noIndex?: boolean
    type?: string
}

export interface ISearchParams {
    [key: string]: string | string[] | number | number[];
}

export interface IpInterface extends IBaseApiResponse {
    data: IP
}

export interface IP {
    cc: string
    cn: string
    cur: string
    ip: string
    symbol?: string
}

export interface INavigate {
    link: string;
    noFollow?: boolean;
    openInNewPage?: boolean;
    onClick?: () => void;
}

export interface IPageSlugHistory {
    old_slug: string
    new_slug: string
}
export interface IPagination {
    current_page: number
    next_url: string | undefined | null
    prev_url: string | undefined | null
    seo_prev_url: string | undefined | null
    seo_next_url: string | undefined | null
    links: IPaginationLink[]
}

export interface IPaginationLink {
    url: string | undefined | null
    label: string
    active: boolean
}