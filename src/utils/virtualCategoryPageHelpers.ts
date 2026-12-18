import type {
  CategoryData,
  ICategoryPageData,
  IPagination,
  ITemplateData,
} from "@/interface/iCategory";

export const FALLBACK_PAGINATION: IPagination = {
  current_page: 1,
  next_url: null,
  prev_url: null,
  seo_prev_url: null,
  seo_next_url: null,
  links: [],
  isLastPage: true,
};

export type ParsedApiVirtualBlock = {
  data: ITemplateData[];
  pagination?: IPagination;
  title?: string;
  desc?: string;
  name?: string;
  virtualType?: string;
  query?: string;
};

export function readApiVirtualBlock(
  value: unknown,
): ParsedApiVirtualBlock | null {
  if (!value || typeof value !== "object") return null;
  const o = value as Record<string, unknown>;
  let data: unknown = o.data;
  let pagination: unknown = o.pagination;
  let title: unknown = o.title;
  let desc: unknown = o.desc;
  let name: unknown = o.name;
  let virtualType: unknown = o.virtualType;
  let query: unknown = o.query;

  if (!Array.isArray(data) && o.value && typeof o.value === "object") {
    const inner = o.value as Record<string, unknown>;
    if (Array.isArray(inner.data)) {
      data = inner.data;
      pagination = inner.pagination ?? pagination;
      title = inner.title ?? title;
      desc = inner.desc ?? desc;
      name = inner.name ?? name;
      virtualType = inner.virtualType ?? virtualType;
      query = inner.query ?? query;
    }
  }

  if (!Array.isArray(data)) return null;

  return {
    data: data as ITemplateData[],
    pagination: pagination as IPagination | undefined,
    title: title as string | undefined,
    desc: desc as string | undefined,
    name: name as string | undefined,
    virtualType: virtualType as string | undefined,
    query: query as string | undefined,
  };
}

export function findFirstParsedApiVirtual(
  raw: ICategoryPageData,
): ParsedApiVirtualBlock | null {
  const contents = (Array.isArray(raw.contents)
    ? raw.contents
    : (raw.contents && typeof raw.contents === "object" ? Object.values(raw.contents) : [])) as NonNullable<ICategoryPageData["contents"]>;
  const item = contents.find((c) => c.type === "api_virtual");
  if (!item?.value) return null;
  return readApiVirtualBlock(item.value);
}

export function stripTrailingNumericPageSegment(slug: string): string {
  const t = slug.trim();
  if (!t) return t;
  return t.replace(/\/\d+$/, "") || t;
}

export function findParsedApiVirtualForContent(
  raw: ICategoryPageData,
  contentId?: string,
): ParsedApiVirtualBlock | null {
  const contents = (Array.isArray(raw.contents)
    ? raw.contents
    : (raw.contents && typeof raw.contents === "object" ? Object.values(raw.contents) : [])) as NonNullable<ICategoryPageData["contents"]>;
  if (contentId) {
    const match = contents.find(
      (c) =>
        c.type === "api_virtual" &&
        c.id === contentId &&
        c.value != null,
    );
    if (match?.value != null) {
      const parsed = readApiVirtualBlock(match.value);
      if (parsed) return parsed;
    }
  }
  return findFirstParsedApiVirtual(raw);
}

export function isGenericApiVirtualLabel(name: string | undefined): boolean {
  if (!name?.trim()) return true;
  const n = name.trim().toLowerCase();
  return n === "more template" || n === "more templates";
}

export function normalizePath(path: string): string {
  return path.replace(/\/+$/, "").replace(/^\/+/, "") || "";
}

/**
 * Which top hierarchy category pill should look "active" for this page.
 * Does not use template `category_id` (collides with tag ids on virtual pages).
 */
export function resolveParentCategoryHighlightId(
  raw: ICategoryPageData,
): number {
  const pageNorm = normalizePath(raw.page_link ?? raw.canonical_link ?? "");
  const categories = raw.category_hierarchy?.categories ?? [];
  if (categories.length === 0) return 0;

  let bestExact: { id: number; len: number } | null = null;
  let bestPrefix: { id: number; len: number } | null = null;

  for (const c of categories) {
    const href = normalizePath(c.link ?? c.url ?? "");
    if (!href || c.id <= 0) continue;
    if (pageNorm && pageNorm === href) {
      const len = href.length;
      if (!bestExact || len > bestExact.len) bestExact = { id: c.id, len };
    } else if (pageNorm && pageNorm.startsWith(`${href}/`)) {
      const len = href.length;
      if (!bestPrefix || len > bestPrefix.len) bestPrefix = { id: c.id, len };
    }
  }
  if (bestExact) return bestExact.id;
  if (bestPrefix) return bestPrefix.id;

  let bestCrumb: { id: number; len: number } | null = null;
  for (const crumb of raw.pre_breadcrumb ?? []) {
    const cl = normalizePath(crumb.link ?? "");
    if (!cl) continue;
    for (const c of categories) {
      const href = normalizePath(c.link ?? c.url ?? "");
      if (!href || c.id <= 0) continue;
      if (cl === href) {
        const len = href.length;
        if (!bestCrumb || len > bestCrumb.len) bestCrumb = { id: c.id, len };
      }
    }
  }
  if (bestCrumb) return bestCrumb.id;

  for (const c of categories) {
    for (const t of c.tags ?? []) {
      const th = normalizePath(t.link ?? t.url ?? "");
      if (pageNorm && th && th === pageNorm && c.id > 0) return c.id;
    }
  }

  return 0;
}

export function resolveVirtualFilterCategoryId(
  raw: ICategoryPageData,
  templates: ITemplateData[],
): number {
  const fromTpl = templates[0]?.category_id;
  if (fromTpl != null && fromTpl > 0) return fromTpl;

  const row = raw.data;
  if (row && !Array.isArray(row) && (row as CategoryData).category_id > 0) {
    return (row as CategoryData).category_id;
  }

  const pageNorm = normalizePath(raw.page_link ?? raw.filter_link ?? "");
  for (const t of raw.category_hierarchy?.tags ?? []) {
    const href = normalizePath(t.link ?? t.url ?? "");
    if (href && href === pageNorm && t.id != null) return Number(t.id);
  }
  for (const c of raw.category_hierarchy?.categories ?? []) {
    const href = normalizePath(c.link ?? c.url ?? "");
    if (href && href === pageNorm) return c.id;
  }
  return 0;
}

export function resolveVirtualCurrentIdName(raw: ICategoryPageData): string {
  const row = raw.data;
  if (row && !Array.isArray(row)) {
    const cd = row as CategoryData;
    const fromIdName = cd.id_name?.trim();
    if (fromIdName) return fromIdName;
    const fromString = cd.string_id?.trim();
    if (fromString) return fromString;
  }
  const pageNorm = normalizePath(raw.page_link ?? raw.filter_link ?? "");
  for (const c of raw.category_hierarchy?.categories ?? []) {
    const href = normalizePath(c.link ?? c.url ?? "");
    if (href && href === pageNorm) {
      const n = c.id_name?.trim();
      if (n) return n;
    }
  }
  return raw.string_id?.trim() ?? "";
}

export const SORT_OPTIONS = [
  { label: "Latest", value: "latest" },
  { label: "Most Popular", value: "popular" },
  { label: "Oldest", value: "oldest" },
  { label: "Low to High", value: "low_to_high" },
  { label: "High to Low", value: "high_to_low" },
] as const;

export function sortOptionLabel(value: string): string {
  const row = SORT_OPTIONS.find((o) => o.value === value);
  return row?.label ?? "Latest";
}
