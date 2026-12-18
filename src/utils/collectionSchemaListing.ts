import type { ITemplateData as ICraftTemplateData } from "@/interface/commonType";
import type { ITemplateData as IVideoCategoryTemplate } from "@/interface/iCategory";
import { getPublicDomain } from "@/utils/utils";

export interface ICollectionSchemaProduct {
  name: string;
  description?: string;
  image?: string | string[];
  url: string;
  /** Maps to Product `offers` in JSON-LD (from API `payment`). */
  payment?: { inrVal: number; usdVal: number };
}

export function absoluteFromPublicDomain(pathOrUrl: string): string {
  const t = pathOrUrl.trim();
  if (!t) return t;
  if (/^https?:\/\//i.test(t)) return t;
  const base = getPublicDomain().replace(/\/+$/, "");
  const path = t.startsWith("/") ? t : `/${t}`;
  return `${base}${path}`;
}

export function videoTemplatesToSchemaListing(
  templates: IVideoCategoryTemplate[],
): ICollectionSchemaProduct[] {
  return templates.map((row) => {
    const path = (row.template_link?.trim() || `/template/${row.string_id}`).trim();
    const thumb = row.video_thumb?.trim();
    return {
      name: row.video_name,
      description: row.video_name,
      ...(thumb ? { image: absoluteFromPublicDomain(thumb) } : {}),
      url: absoluteFromPublicDomain(path),
      ...(row.payment != null
        ? { payment: { inrVal: row.payment.inrVal, usdVal: row.payment.usdVal } }
        : {}),
    };
  });
}

export function craftTemplatesToSchemaListing(
  templates: ICraftTemplateData[],
): ICollectionSchemaProduct[] {
  return templates.map((t) => {
    const urls = (t.thumbArray ?? [])
      .map((u) => absoluteFromPublicDomain(String(u).trim()))
      .filter(Boolean);
    let image: string | string[] | undefined;
    if (urls.length === 1) image = urls[0];
    else if (urls.length > 1) image = urls;
    const link = (t.page_link?.trim() || `/templates/p/${t.string_id}`).trim();
    return {
      name: t.template_name,
      description: (t.meta_description?.trim() || t.template_name).trim(),
      ...(image ? { image } : {}),
      url: absoluteFromPublicDomain(link),
      ...(t.payment != null
        ? { payment: { inrVal: t.payment.inrVal, usdVal: t.payment.usdVal } }
        : {}),
    };
  });
}
