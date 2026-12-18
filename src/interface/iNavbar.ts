export interface INavbarItem {
    title: string;
    href: string;
}

export interface INavbarCategory extends INavbarItem {
    subcategories?: INavbarItem[];
}

export interface INavbarResponse {
    statusCode: number;
    success: boolean;
    msg: string;
    noIndex: boolean;
    wedding: INavbarItem[];
    engagement: INavbarItem[];
    birthday: INavbarItem[];
    baby: INavbarItem[];
    more: INavbarCategory[];
    other: INavbarItem[];
}
