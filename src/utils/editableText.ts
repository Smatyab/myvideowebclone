import type {
  EditableTextData,
  IEditableText,
  IEditableTextPage,
  IEditableTextV2,
  IEditableTextV2Item,
} from "@/interface/iIVideoTemplate";

export const isEditableTextV2 = (
  data?: EditableTextData | null,
): data is IEditableTextV2 =>
  Boolean(data && !Array.isArray(data) && typeof data === "object" && data.version === 2);

export function getEditableTextPages(
  data?: EditableTextData | null,
): IEditableTextPage[] {
  if (!isEditableTextV2(data)) return [];
  const src =
    data.pages && typeof data.pages === "object" && !Array.isArray(data.pages)
      ? data.pages
      : data;
  const order = (k: string) => Number(k.match(/(\d+)$/)?.[1] ?? Number.MAX_SAFE_INTEGER);

  return Object.entries(src)
    .filter((e): e is [string, IEditableTextV2Item[]] => Array.isArray(e[1]))
    .sort(([a], [b]) => order(a) - order(b) || a.localeCompare(b))
    .map(([pageKey, items], i) => {
      const m = pageKey.match(/^(?:page_)?(\d+)$/i);
      const pageLabel = m
        ? `Page ${m[1]}`
        : pageKey.replace(/_/g, " ").trim() || `Page ${i + 1}`;
      return {
        pageKey,
        pageLabel,
        items: [...items].sort((a, b) => (a.sequence_number ?? 0) - (b.sequence_number ?? 0)),
      };
    });
}

export const flattenEditableText = (
  data?: EditableTextData | null,
): IEditableText[] =>
  !data ? [] : Array.isArray(data) ? data : getEditableTextPages(data).flatMap((p) => p.items);
