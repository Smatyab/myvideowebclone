import type { CSSProperties } from "react";

const ALIASES: Record<string, string> = {
  "kap024.ttf": "/fonts/body/KAP024.TTF",
  kap024: "/fonts/body/KAP024.TTF",
  "krutidev100.ttf": "/fonts/body/KrutiDev100.TTF",
  krutidev100: "/fonts/body/KrutiDev100.TTF",
};

const PUBLIC_FONT_BASENAMES = new Set<string>();

function seedPublicFontAllowlist(): void {
  for (const k of Object.keys(ALIASES)) {
    const base = k.split(/[/\\]/).pop() || k;
    PUBLIC_FONT_BASENAMES.add(normalizeTemplateFontFileName(base));
  }
  for (const pub of Object.values(ALIASES)) {
    const base = pub.split(/[/\\]/).pop() || pub;
    PUBLIC_FONT_BASENAMES.add(normalizeTemplateFontFileName(base));
  }
  // Must match files under public/fonts/body/ (see src/styles/globals.css)
  [
    "plusjakartasans-regular.ttf",
    "plusjakartasans-medium.ttf",
    "plusjakartasans-bold.ttf",
  ].forEach((f) => PUBLIC_FONT_BASENAMES.add(f));
}

seedPublicFontAllowlist();

export function allowTemplateEditorPublicFont(...basenames: string[]): void {
  for (const raw of basenames) {
    const base = raw.split(/[/\\]/).pop() || raw;
    const n = normalizeTemplateFontFileName(
      base.endsWith(".ttf") || base.endsWith(".otf") || base.endsWith(".woff2")
        ? base
        : `${base}.ttf`,
    );
    if (n) PUBLIC_FONT_BASENAMES.add(n);
  }
}

const loadedPaths = new Set<string>();
const failedFontPaths = new Set<string>();

const zipEditorFontFamilyByNormKey = new Map<string, string>();

export function clearZipTemplateEditorFontMappings(): void {
  zipEditorFontFamilyByNormKey.clear();
}

/**
 * Map editor `templateFontFile` / API font strings to the CSS family name used when the font was loaded from the product ZIP.
 */
export function registerZipTemplateEditorFontAliases(
  cssFamily: string,
  rawAliases: string[],
): void {
  const fam = cssFamily.trim();
  if (!fam) return;
  const keys = new Set<string>();
  for (const raw of rawAliases) {
    if (!raw?.trim()) continue;
    const t = raw.trim().replace(/^['"]|['"]$/g, "");
    keys.add(normalizeTemplateFontFileName(t));
    const idx = Math.max(t.lastIndexOf("/"), t.lastIndexOf("\\"));
    const base = idx >= 0 ? t.slice(idx + 1) : t;
    keys.add(normalizeTemplateFontFileName(base));
    const noExt = base.replace(/\.(ttf|otf|woff2?)$/i, "");
    if (noExt && noExt !== base) {
      keys.add(normalizeTemplateFontFileName(noExt));
      keys.add(normalizeTemplateFontFileName(`${noExt}.ttf`));
    } else if (!/\.(ttf|otf|woff2?)$/i.test(base)) {
      keys.add(normalizeTemplateFontFileName(`${base}.ttf`));
    }
  }
  for (const k of keys) {
    if (k) zipEditorFontFamilyByNormKey.set(k, fam);
  }
}

export function isTemplateEditorFontResolvable(
  fontSpec: string | undefined,
): boolean {
  if (!fontSpec?.trim()) return false;
  if (resolveZipEditorFontFamily(fontSpec)) return true;
  const path = resolveTemplateFontPublicPath(fontSpec);
  return Boolean(path && !failedFontPaths.has(path));
}

function resolveZipEditorFontFamily(fontSpec: string): string | null {
  const n = normalizeTemplateFontFileName(fontSpec);
  if (!n) return null;

  const direct = zipEditorFontFamilyByNormKey.get(n);
  if (direct) {
    return direct;
  }

  const tail = (n.split(/[/\\]/).pop() || n).trim();
  if (tail !== n) {
    const tNorm = normalizeTemplateFontFileName(tail);
    const byTail = zipEditorFontFamilyByNormKey.get(tNorm);
    if (byTail) {
      return byTail;
    }
  }
  return null;
}

export function normalizeTemplateFontFileName(raw: string): string {
  return raw
    .trim()
    .replace(/^['"]|['"]$/g, "")
    .toLowerCase();
}

function cssFamilyForPath(publicPath: string): string {
  return `TemplateEditor_${publicPath.replace(/[^a-zA-Z0-9]/g, "_")}`;
}

function resolvedBasenameKey(filePart: string): string {
  const lower = filePart.toLowerCase();
  if (
    lower.endsWith(".ttf") ||
    lower.endsWith(".otf") ||
    lower.endsWith(".woff2")
  ) {
    return normalizeTemplateFontFileName(filePart);
  }
  return normalizeTemplateFontFileName(`${filePart}.ttf`);
}

export function resolveTemplateFontPublicPath(raw: string): string | null {
  const n = normalizeTemplateFontFileName(raw);
  if (!n) return null;
  if (ALIASES[n]) return ALIASES[n];

  const base = (n.split(/[/\\]/).pop() || n).toLowerCase();
  if (ALIASES[base]) return ALIASES[base];
  const baseWithTtf =
    base.endsWith(".ttf") || base.endsWith(".otf") ? base : `${base}.ttf`;
  if (ALIASES[baseWithTtf]) return ALIASES[baseWithTtf];

  if (n.includes("kap024")) return "/fonts/body/KAP024.TTF";
  // if (n.includes("krutidev100")) return "/fonts/body/KrutiDev100.TTF";
  if (n.includes("kruti")) return "/fonts/body/KrutiDev100.TTF";


  const filePart = n.split(/[/\\]/).pop() || n;
  const key = resolvedBasenameKey(filePart);
  if (!PUBLIC_FONT_BASENAMES.has(key)) {
    return null;
  }

  const originalCased =
    raw
      .trim()
      .replace(/^['"]|['"]$/g, "")
      .split(/[/\\]/)
      .pop() || filePart;
  if (
    originalCased.endsWith(".ttf") ||
    originalCased.endsWith(".otf") ||
    originalCased.endsWith(".woff2")
  ) {
    return `/fonts/body/${originalCased}`;
  }
  return `/fonts/body/${originalCased}.ttf`;
}

export function displayCssFontFamily(fontSpec: string | undefined): string | null {
  if (!fontSpec?.trim()) return null;
  const path = resolveTemplateFontPublicPath(fontSpec);
  if (path && !failedFontPaths.has(path)) {
    return cssFamilyForPath(path);
  }
  const fromZip = resolveZipEditorFontFamily(fontSpec);
  if (fromZip) return fromZip;
  return null;
}

export async function ensureTemplateEditorFontLoaded(
  fontSpec: string,
): Promise<string | null> {
  if (typeof document === "undefined") return null;

  const path = resolveTemplateFontPublicPath(fontSpec);
  if (path) {
    if (failedFontPaths.has(path)) return null;
    const family = cssFamilyForPath(path);
    if (loadedPaths.has(path)) return family;
    try {
      const face = new FontFace(family, `url(${path})`);
      await face.load();
      document.fonts.add(face);
      loadedPaths.add(path);
      return family;
    } catch {
      failedFontPaths.add(path);
      return null;
    }
  }

  const zipFamily = resolveZipEditorFontFamily(fontSpec);
  if (zipFamily) {
    try {
      await document.fonts.ready;
    } catch {
      /* ignore */
    }
    return zipFamily;
  }

  return null;
}

export function getTemplateEditorPublicFontCss(fontSpec: string): string | null {
  const path = resolveTemplateFontPublicPath(fontSpec);
  if (!path) return null;
  const family = cssFamilyForPath(path);
  return `@font-face { font-family: '${family}'; src: url('${path}') format('truetype'); font-display: swap; }`;
}

export function textareaFontStyle(
  templateFontFile: string | undefined,
): CSSProperties | undefined {
  const fam = displayCssFontFamily(templateFontFile);
  if (!fam) return undefined;
  const escaped = fam.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  return {
    fontFamily: `'${escaped}', system-ui, sans-serif`,
    fontSize: "1.05rem",
    lineHeight: 1.35,
  };
}
