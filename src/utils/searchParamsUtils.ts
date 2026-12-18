import { ISearchParams } from "@/interface/base";

export function hasOtherKeysThanPage(searchParams: ISearchParams | URLSearchParams): boolean {
    const keys: string[] = Object.keys(searchParams);
    return !(keys.length === 0 || (keys.length === 1 && keys[0] === 'page'));
}

export function getFilterArray(searchParams: ISearchParams | undefined, isChild: boolean): {} {
    if (!searchParams) return {};
    return {
        ...(searchParams.language !== undefined && {
            language: Array.isArray(searchParams.language) && searchParams.language.length > 0
                ? `[${searchParams.language
                    .map((element: string | number): string => `'${element.toString()}'`)
                    .join(",")}]`
                : `['${searchParams.language}']`,
        }),
        ...(searchParams.style !== undefined && {
            style: Array.isArray(searchParams.style) && searchParams.style.length > 0
                ? `[${searchParams.style
                    .map((element: string | number): string => `'${element.toString()}'`)
                    .join(",")}]`
                : `['${searchParams.style}']`,
        }),
        // ...(searchParams.interest && {
        //     interest: Array.isArray(searchParams.interest) && searchParams.interest.length > 0
        //         ? `[${searchParams.interest
        //             .map((element: string | number): string => `'${element.toString()}'`)
        //             .join(",")}]`
        //         : `['${searchParams.interest.toString()}']`,
        // }),
        ...(searchParams.religion && {
            religion: Array.isArray(searchParams.religion) && searchParams.religion.length > 0
                ? `[${searchParams.religion
                    .map((element: string | number): string => `'${element.toString()}'`)
                    .join(",")}]`
                : `['${searchParams.religion}']`,
        }),
        ...(searchParams.theme && {
            theme: Array.isArray(searchParams.theme) && searchParams.theme.length > 0
                ? `[${searchParams.theme
                    .map((element: string | number): string => `'${element.toString()}'`)
                    .join(",")}]`
                : `['${searchParams.theme.toString()}']`,
        }),
        // ...(searchParams.orientation && {
        //     orientation: Array.isArray(searchParams.orientation) && searchParams.orientation.length > 0
        //         ? `[${searchParams.orientation
        //             .map((element: string | number): string => `'${element.toString()}'`)
        //             .join(",")}]`
        //         : `['${searchParams.orientation.toString()}']`,
        // }),
        // ...(searchParams.size && {
        //     size: Array.isArray(searchParams.size) && searchParams.size.length > 0
        //         ? `[${searchParams.size
        //             .map((element: string | number): string => `'${element.toString()}'`)
        //             .join(",")}]`
        //         : `['${searchParams.size.toString()}']`,
        // }),
        // ...(searchParams.license && {
        //     is_premium: Array.isArray(searchParams.license) && searchParams.license.length > 0
        //         ? `${searchParams.license[0].toString()}`
        //         : `${searchParams.license.toString()}`,
        // }),
        // ...(searchParams.animation && {
        //     animation: Array.isArray(searchParams.animation) && searchParams.animation.length > 0
        //         ? `${searchParams.animation[0].toString()}`
        //         : `${searchParams.animation.toString()}`,
        // }),
        ...(searchParams.color && {
            color: Array.isArray(searchParams.color) && searchParams.color.length > 0
                ? `${searchParams.color[0].toString()}`
                : `${searchParams.color.toString()}`,
        }),
        ...(searchParams.sort_by && {
            sort_by: Array.isArray(searchParams.sort_by) && searchParams.sort_by.length > 0
                ? `${searchParams.sort_by[0].toString()}`
                : `${searchParams.sort_by.toString()}`,
        }),
        ...(isChild && searchParams.query && {
            tags: Array.isArray(searchParams.query) && searchParams.query.length > 0
                ? `${searchParams.query[0].toString()}`
                : `${searchParams.query.toString()}`,
        }),
    };
}
