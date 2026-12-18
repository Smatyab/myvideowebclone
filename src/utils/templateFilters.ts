import { ISearchParams } from "@/interface/base";
import { ITemplateData } from "@/interface/iCategory";

export function iSearchParamsToUrlSearchParams(
    params: ISearchParams | undefined
): URLSearchParams {
    const u = new URLSearchParams();
    if (!params) return u;
    for (const [key, val] of Object.entries(params)) {
        if (val === undefined || val === null) continue;
        if (Array.isArray(val)) {
            val.forEach((v) => u.append(key, String(v)));
        } else {
            u.append(key, String(val));
        }
    }
    return u;
}

export function serializeISearchParams(
    params: ISearchParams | undefined
): string {
    return iSearchParamsToUrlSearchParams(params).toString();
}

export function urlHasTemplateFilters(params: URLSearchParams): boolean {
    return (
        params.getAll("theme").length > 0 ||
        params.getAll("language").length > 0 ||
        params.getAll("religion").length > 0 ||
        params.getAll("interest").length > 0 ||
        Boolean(params.get("color")) ||
        Boolean(params.get("price"))
    );
}



export function filterTemplatesByUrlParams(
    templates: ITemplateData[],
    params: URLSearchParams
): ITemplateData[] {
    const themes = params.getAll("theme").map((val) => val.toLowerCase());
    const religions = params.getAll("religion").map((val) => val.toLowerCase());
    const languages = params.getAll("language").map((val) => val.toLowerCase());
    const color = params.get("color")?.toLowerCase();
    const price = params.get("price");

    if (!themes.length && !religions.length && !languages.length && !color && !price) {
        return templates;
    }

    return templates.filter((template) => {
        const text = `${template.video_name} ${template.keyword}`
            .toLowerCase();

        const themeMatch =
            themes.length === 0 || themes.some((theme) => text.includes(theme));
        const religionMatch =
            religions.length === 0 || religions.some((religion) => text.includes(religion));
        const languageMatch =
            languages.length === 0 || languages.some((language) => text.includes(language));
        const colorMatch =
            !color || text.includes(color.replace("#", "")) || text.includes(color);
        const priceMatch =
            !price ||
            (template.payment?.inrVal !== undefined &&
                Number(template.payment.inrVal) <= Number(price));

        return themeMatch && religionMatch && languageMatch && colorMatch && priceMatch;
    });
}

export function sortTemplatesByKey(
    templates: ITemplateData[],
    sortBy: string
): ITemplateData[] {
    const copy = [...templates];
    switch (sortBy) {
        case "popular":
            return copy.sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
        case "oldest":
            return copy.sort((a, b) => (a.creation ?? 0) - (b.creation ?? 0));
        case "low_to_high":
            return copy.sort(
                (a, b) => (a.payment?.inrVal ?? 0) - (b.payment?.inrVal ?? 0)
            );
        case "high_to_low":
            return copy.sort(
                (a, b) => (b.payment?.inrVal ?? 0) - (a.payment?.inrVal ?? 0)
            );
        case "latest":
        default:
            return copy.sort((a, b) => (b.creation ?? 0) - (a.creation ?? 0));
    }
}
