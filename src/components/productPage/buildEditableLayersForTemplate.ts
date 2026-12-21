import { extractEditableLayers } from "@/interface/lottieService";
import type { EditableLayer, LottieJSON } from "@/interface/iLottieJson";
import type { IVideoTemplate } from "@/interface/iIVideoTemplate";
import { isTemplateEditorFontResolvable } from "@/utils/templateEditorFonts";

function editableImageUsesRectCaricatureSlot(
  isShape: string | undefined,
): boolean {
  if (isShape == null) return false;
  return String(isShape).trim() === "0";
}

function editableImageUsesEllipseCover(isShape: string | undefined): boolean {
  if (isShape == null) return false;
  const s = String(isShape).trim().toLowerCase();
  if (!s) return false;

  if (s === "0") return false;

  if (
    s === "false" ||
    s === "no" ||
    s === "rect" ||
    s === "rectangle" ||
    s === "square" ||
    s === "none" ||
    s === "2"
  ) {
    return false;
  }

  if (s === "1") {
    return true;
  }

  if (
    s === "true" ||
    s === "yes" ||
    s === "oval" ||
    s === "ellipse" ||
    s === "circle" ||
    s === "round" ||
    s === "circular"
  ) {
    return true;
  }
  return (
    s.includes("oval") ||
    s.includes("ellip") ||
    s.includes("circle") ||
    s.includes("round")
  );
}

export function editorFontSpecForTextLayer(
  item: { font_family?: string },
  layer: EditableLayer,
): string | undefined {
  const fromApi = item.font_family?.trim();
  const ln = layer.lottieFontName?.trim();
  const lottieSpec =
    ln && /\.(ttf|otf|woff2?)$/i.test(ln) ? ln : ln ? `${ln}.ttf` : undefined;
  if (fromApi && isTemplateEditorFontResolvable(fromApi)) return fromApi;
  if (lottieSpec) return lottieSpec;
  if (fromApi) return fromApi;
  return undefined;
}

const normalizeLottieText = (text: string): string =>
  text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\\r/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\\u0003\/?/g, "\n")
    .replace(/\\u0003/g, "\n");

export function buildEditableLayersForTemplate(
  sourceData: LottieJSON,
  templateData: IVideoTemplate,
): EditableLayer[] {
  const extracted = extractEditableLayers(sourceData);
  const editableText = templateData.editable_text ?? [];

  const normImgId = (id: string): string =>
    id.match(/(\d+)$/)?.[1] ?? id.toLowerCase();

  const apiImageBySuffix = new Map<
    string,
    { key: string; isShape: string; index: number }
  >();
  for (const [i, img] of (templateData.editable_image ?? []).entries()) {
    apiImageBySuffix.set(normImgId(img.key), {
      key: img.key,
      isShape: img.isShape,
      index: i,
    });
  }

  const images = extracted.filter((layer) => {
    if (layer.type !== "image") return false;
    if (apiImageBySuffix.size === 0) return false;
    return layer.refId !== undefined && apiImageBySuffix.has(normImgId(layer.refId));
  });

  const usedIds = new Set<string>();
  const normTitle = (s: string | null | undefined) => (s ?? "").trim().toLowerCase();

  const texts: EditableLayer[] = [];
  for (const item of editableText) {
    const candidates = extracted.filter(
      (l) => l.type === "text" && !usedIds.has(l.id),
    );

    const matches = candidates.filter(
      (l) =>
        l.templateKey === item.key ||
        (!l.templateKey && normTitle(l.name ?? "") === normTitle(item.title)),
    );



    if (matches.length > 0) {
      matches.forEach((layer) => {
        usedIds.add(layer.id);
        const normalizedVal = normalizeLottieText(item.value || layer.value);
        texts.push({
          ...layer,
          templateKey: item.key,
          name: item.title || layer.name || "",
          value: normalizedVal,
          originalValue: normalizedVal,
          templateFontFile: editorFontSpecForTextLayer(item, layer),
        });
      });
    }
  }

  // Include text layers that were not matched by template data as "orphan" layers
  // so the user can still edit them.
  const orphanTexts = extracted.filter(
    (l) => l.type === "text" && !usedIds.has(l.id),
  );
  for (const layer of orphanTexts) {
    // Skip empty or purely whitespace layers
    if (!layer.value || !layer.value.trim()) continue;

    let next: EditableLayer = layer;
    if (layer.templateKey && editableText.length) {
      const apiItem = editableText.find((t) => t.key === layer.templateKey);
      if (apiItem) {
        const normalizedVal = normalizeLottieText(apiItem.value);
        next = {
          ...layer,
          name: apiItem.title || layer.name || "",
          value: normalizedVal,
          originalValue: normalizedVal,
          templateFontFile: editorFontSpecForTextLayer(apiItem, layer),
        };
      }
    }
    if (next.type === "text" && !next.templateFontFile) {
      const spec = editorFontSpecForTextLayer({ font_family: "" }, next);
      if (spec) next = { ...next, templateFontFile: spec };
    }
    texts.push(next);
  }

  // Sort images by the order defined in the API response
  const imageRank = (refId: string | undefined) => {
    if (refId === undefined) return Number.MAX_SAFE_INTEGER;
    const entry = apiImageBySuffix.get(normImgId(refId));
    return entry !== undefined ? entry.index : Number.MAX_SAFE_INTEGER;
  };
  images.sort((a, b) => {
    const d = imageRank(a.refId) - imageRank(b.refId);
    return d !== 0 ? d : a.id.localeCompare(b.id);
  });

  const tw = templateData.width;
  const th = templateData.height;
  const fallbackSlot =
    typeof tw === "number" &&
      tw > 0 &&
      typeof th === "number" &&
      th > 0
      ? {
        w: Math.max(2, Math.round(tw * 0.42)),
        h: Math.max(2, Math.round(th * 0.48)),
      }
      : { w: 540, h: 860 };

  const imagesWithCover = images.map((layer) => {
    const ref = layer.refId;
    const entry = ref !== undefined ? apiImageBySuffix.get(normImgId(ref)) : undefined;
    const useEllipse = entry !== undefined && editableImageUsesEllipseCover(entry.isShape);
    const useRectCaricature = entry !== undefined && editableImageUsesRectCaricatureSlot(entry.isShape);
    if (!useEllipse && !useRectCaricature) return layer;

    const hasLayerBox =
      layer.layerSize &&
      layer.layerSize.w > 0 &&
      layer.layerSize.h > 0;
    const layerSize = hasLayerBox ? layer.layerSize! : fallbackSlot;

    if (useEllipse) {
      return {
        ...layer,
        imageCoverShape: "ellipse" as const,
        layerSize,
      };
    }
    return {
      ...layer,
      imageCoverShape: "rect" as const,
      layerSize,
    };
  });

  return [...texts, ...imagesWithCover];
}
