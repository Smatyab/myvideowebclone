import { EditableLayer } from "@/interface/iLottieJson";
import {
  isKrutiDevFont,
  isKrutiDevEncodedFont,
  KRUTIDEV_PUNCTUATION_MAP,
  KRUTIDEV_BRACKET_MAP,
  toLegacyFontSafeLatin,
} from "@/utils/unicodeToKrutiDev";
import {
  isKapFont,
  KAP_PUNCTUATION_MAP,
} from "@/utils/uni-to-kap";

// ==========================================
// Unicode & Font Detection (All 20 Languages)
// ==========================================

export function hasGujaratiUnicode(text?: string | null): boolean {
  if (!text) return false;
  return /[\u0A80-\u0AFF]/.test(text);
}

export function hasDevanagariUnicode(text?: string | null): boolean {
  if (!text) return false;
  return /[\u0900-\u097F]/.test(text);
}

export function hasTamilUnicode(text?: string | null): boolean {
  if (!text) return false;
  return /[\u0B80-\u0BFF]/.test(text);
}

export function hasTeluguUnicode(text?: string | null): boolean {
  if (!text) return false;
  return /[\u0C00-\u0C7F]/.test(text);
}

export function hasKannadaUnicode(text?: string | null): boolean {
  if (!text) return false;
  return /[\u0C80-\u0CFF]/.test(text);
}

export function hasMalayalamUnicode(text?: string | null): boolean {
  if (!text) return false;
  return /[\u0D00-\u0D7F]/.test(text);
}

export function hasPunjabiUnicode(text?: string | null): boolean {
  if (!text) return false;
  return /[\u0A00-\u0A7F]/.test(text);
}

export function hasBengaliUnicode(text?: string | null): boolean {
  if (!text) return false;
  return /[\u0980-\u09FF]/.test(text);
}

export function hasOdiaUnicode(text?: string | null): boolean {
  if (!text) return false;
  return /[\u0B00-\u0B7F]/.test(text);
}

export function hasArabicUnicode(text?: string | null): boolean {
  if (!text) return false;
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text);
}

export function hasIndicUnicode(text?: string | null): boolean {
  if (!text) return false;
  return /[\u0900-\u0D7F\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text);
}

export function isDevanagariNewFont(fontName?: string | null): boolean {
  if (!fontName) return false;
  return fontName.toLowerCase().includes("devanagari new");
}

// Devanagari New has no bracket glyphs (those codes draw matras/conjuncts), so full-width
// forms are used: the font lacks them too, so the browser draws them from a fallback font.
const DEVANAGARI_NEW_BRACKET_MAP: Record<string, string> = {
  "(": "\uFF08", // （
  ")": "\uFF09", // ）
  "[": "\uFF3B", // ［
  "]": "\uFF3D", // ］
  "{": "\uFF5B", // ｛
  "}": "\uFF5D", // ｝
};

const DEVANAGARI_NEW_PUNCTUATION_MAP: Record<string, string> = {
  ".": "û",
  ",": "ú",
  "?": "ü",
  ";": "ù",
  ":": '"',
  "|": "-",
  "-": "\u2013", // –
  "+": "\uFF0B", // ＋ (no plus or slash glyph in this font)
  "/": "\uFF0F", // ／
  ...DEVANAGARI_NEW_BRACKET_MAP,
};

/** True for legacy Hindi/Marathi fonts that draw ASCII letters and digits as Devanagari. */
export function isLegacyDevanagariFont(fontSpec?: string | null): boolean {
  return isDevanagariNewFont(fontSpec) || isKrutiDevEncodedFont(fontSpec);
}

/**
 * Maps a single ASCII digit/punctuation/special character to its legacy font glyph
 * when typing directly in KAP, KrutiDev, or Devanagari New Normal fields.
 * Returns the character unchanged for all Unicode/standard fonts.
 */
export function mapSpecialCharForFont(ch: string, fontSpec?: string | null): string {
  if (!ch || !fontSpec) return ch;
  if (isKapFont(fontSpec)) {
    return KAP_PUNCTUATION_MAP[ch] ?? ch;
  }
  if (/^[0-9]$/.test(ch) && isLegacyDevanagariFont(fontSpec)) {
    return toLegacyFontSafeLatin(ch);
  }
  if (isDevanagariNewFont(fontSpec)) {
    return DEVANAGARI_NEW_PUNCTUATION_MAP[ch] ?? ch;
  }
  if (isKrutiDevFont(fontSpec)) {
    if (isKrutiDevEncodedFont(fontSpec) && ch in KRUTIDEV_BRACKET_MAP) {
      return KRUTIDEV_BRACKET_MAP[ch];
    }
    return KRUTIDEV_PUNCTUATION_MAP[ch] ?? ch;
  }
  return ch;
}

const REGIONAL_FONT_KEYWORDS = [
  "kruti",
  "kap",
  "dev010",
  "chanakya",
  "shree",
  "k10",
  "k010",
  "gujarati",
  "guj",
  "hindi",
  "marathi",
  "tamil",
  "telugu",
  "kannada",
  "malayalam",
  "punjabi",
  "gurmukhi",
  "bengali",
  "bangla",
  "assamese",
  "odia",
  "oriya",
  "sanskrit",
  "urdu",
  "nastaliq",
  "nastaleeq",
  "jameel",
  "nafees",
  "fajer",
  "paktype",
  "gulzar",
  "amiri",
  "lateef",
  "scheherazade",
  "arabic",
  "kashmiri",
  "nepali",
  "konkani",
  "maithili",
  "dogri",
  "bodo",
];

/**
 * Returns true if the font name indicates a regional or legacy encoded font
 * across all 20 supported languages.
 */
export function isRegionalFont(fontName?: string | null): boolean {
  if (!fontName) return false;
  const fn = fontName.toLowerCase();
  if (isKrutiDevFont(fn) || isDevanagariNewFont(fn)) return true;
  return REGIONAL_FONT_KEYWORDS.some((kw) => fn.includes(kw));
}

export function getLayerFontSpec(layer?: EditableLayer | null): string | undefined {
  if (!layer) return undefined;
  return layer.templateFontFile?.trim() || layer.lottieFontName?.trim() || undefined;
}

export function getEffectiveFontSpec(
  layer?: EditableLayer | null,
  allLayers?: EditableLayer[] | null,
): string | undefined {
  const direct = getLayerFontSpec(layer);
  if (direct) return direct;
  if (allLayers) {
    for (const sibling of allLayers) {
      const sFont = getLayerFontSpec(sibling);
      if (sFont) return sFont;
    }
  }
  return undefined;
}

/**
 * Returns true if a text layer is regional (any of the 20 regional languages or legacy fonts).
 * Checks the layer field-wise first; only falls back to sibling layers if the field itself
 * has no regional font and no letters in its current or original value.
 */
export function isRegionalLayer(
  layer?: EditableLayer | null,
  allLayers?: EditableLayer[] | null,
): boolean {
  const checkSingle = (l?: EditableLayer | null): boolean | null => {
    if (!l || l.type !== "text") return false;
    const spec = getLayerFontSpec(l);
    if (isRegionalFont(spec)) return true;

    const currentVal = l.value?.trim();
    const rawOrigVal = l.originalValue?.trim();
    const origVal = rawOrigVal && !/^editable_text_\d+$/i.test(rawOrigVal) ? rawOrigVal : "";
    if (currentVal && currentVal !== "-" && hasIndicUnicode(currentVal)) return true;
    if (origVal && origVal !== "-" && hasIndicUnicode(origVal)) return true;

    const val = currentVal && currentVal !== "-" ? currentVal : origVal && origVal !== "-" ? origVal : "";
    if (val && /[a-zA-Z]/.test(val)) return false;
    return null;
  };

  const selfResult = checkSingle(layer);
  if (selfResult !== null) return selfResult;

  if (allLayers) {
    for (const sibling of allLayers) {
      if (checkSingle(sibling) === true) return true;
    }
  }
  return false;
}

// ==========================================
// Language Code Detection (All 20 Languages)
// ==========================================

function detectLanguageFromFont(fontRaw: string): string | null {
  const font = fontRaw.toLowerCase();
  if (!font) return null;

  if (font.includes("kap") || font.includes("guj") || font.includes("gujar")) return "gu";
  if (font.includes("marathi") || /(?:^|[^a-z])mr(?:[^a-z]|$)/.test(font)) return "mr";
  if (font.includes("tamil")) return "ta";
  if (font.includes("telugu")) return "te";
  if (font.includes("kannada")) return "kn";
  if (font.includes("malayalam")) return "ml";
  if (font.includes("punjabi") || font.includes("gurmukhi")) return "pa";
  if (font.includes("bengali") || font.includes("bangla")) return "bn";
  if (font.includes("assamese") || /(?:^|[^a-z])as(?:[^a-z]|$)/.test(font)) return "as";
  if (font.includes("odia") || font.includes("oriya")) return "or";
  if (font.includes("sanskrit") || /(?:^|[^a-z])sa(?:[^a-z]|$)/.test(font)) return "sa";
  if (
    font.includes("urdu") ||
    font.includes("nastaliq") ||
    font.includes("nastaleeq") ||
    font.includes("jameel") ||
    font.includes("nafees") ||
    font.includes("fajer") ||
    font.includes("paktype") ||
    font.includes("gulzar") ||
    font.includes("amiri") ||
    font.includes("lateef") ||
    font.includes("scheherazade") ||
    font.includes("arabic")
  ) return "ur";
  if (font.includes("kashmiri")) return "ur";
  if (font.includes("nepali") || font.includes("nep")) return "ne";
  if (font.includes("konkani")) return "mr";
  if (font.includes("maithili") || font.includes("dogri") || font.includes("bodo")) return "hi";
  if (
    font.includes("kruti") ||
    font.includes("dev010") ||
    font.includes("chanakya") ||
    font.includes("hindi") ||
    font.includes("devanagari")
  ) {
    return "hi";
  }

  return null;
}

function detectLanguageFromText(val?: string | null): string | null {
  if (!val || !val.trim()) return null;
  if (hasGujaratiUnicode(val)) return "gu";
  if (hasTamilUnicode(val)) return "ta";
  if (hasTeluguUnicode(val)) return "te";
  if (hasKannadaUnicode(val)) return "kn";
  if (hasMalayalamUnicode(val)) return "ml";
  if (hasPunjabiUnicode(val)) return "pa";
  if (hasBengaliUnicode(val)) return "bn";
  if (hasOdiaUnicode(val)) return "or";
  if (hasArabicUnicode(val)) return "ur";
  if (hasDevanagariUnicode(val)) return "hi";
  return null;
}

/**
 * Detects the Google Input Tools language code field-wise for a layer.
 * Only falls back to sibling layers when the layer itself has no regional font
 * and no letters in its current or original value.
 */
export function getLanguageCode(
  layer?: EditableLayer | null,
  allLayers?: EditableLayer[] | null,
): string {
  if (!layer && !allLayers) return "hi";

  // 1. Check this layer's own font for explicit language keywords or legacy fonts
  const ownFont = getLayerFontSpec(layer) || "";
  const fromOwnFont = detectLanguageFromFont(ownFont);
  if (fromOwnFont) return fromOwnFont;
  if (isKapFont(ownFont)) return "gu";
  if (isKrutiDevFont(ownFont)) return "hi";

  // 2. Detect script from this layer's own text value (and preserve originalValue's script even if cleared or English typed)
  const currentVal = layer?.value?.trim() || "";
  const rawOrigVal = layer?.originalValue?.trim() || "";
  const origVal = rawOrigVal && !/^editable_text_\d+$/i.test(rawOrigVal) ? rawOrigVal : "";

  if (currentVal && currentVal !== "-") {
    const fromCurrent = detectLanguageFromText(currentVal);
    if (fromCurrent) return fromCurrent;
  }
  if (origVal && origVal !== "-") {
    const fromOrig = detectLanguageFromText(origVal);
    if (fromOrig) return fromOrig;
  }

  const ownVal =
    currentVal && currentVal !== "-"
      ? currentVal
      : origVal && origVal !== "-"
        ? origVal
        : "";
  if (ownVal && /[a-zA-Z]/.test(ownVal)) return "en";

  // 3. Field has no regional font and no letters — fall back to sibling layers
  if (allLayers) {
    const siblingFont = getEffectiveFontSpec(null, allLayers) || "";
    const fromSiblingFont = detectLanguageFromFont(siblingFont);
    if (fromSiblingFont) return fromSiblingFont;

    for (const sibling of allLayers) {
      if (sibling?.type !== "text") continue;
      const fromSibling = detectLanguageFromText(sibling.value);
      if (fromSibling) return fromSibling;
    }

    if (isKapFont(siblingFont)) return "gu";
    if (isKrutiDevFont(siblingFont)) return "hi";
  }

  return "en";
}

// ==========================================
// Phonetic Reordering for Indic Transliteration
// ==========================================

const VIRAMA_BY_LANG: Record<string, string> = {
  ta: "\u0BCD", // Tamil Pulli
  ml: "\u0D4D", // Malayalam Chandrakkala
  te: "\u0C4D", // Telugu Virama
  kn: "\u0CCD", // Kannada Virama
  bn: "\u09CD", // Bengali Virama
  pa: "\u0A4D", // Gurmukhi Virama
  or: "\u0B4D", // Odia Virama
};

/**
 * Phonetically reorders transliteration candidates for Indian languages.
 * Promotes virama-terminated candidate to index 0 when English query ends with a consonant.
 */
const NATIVE_ZERO_CODE_BY_LANG: Record<string, number> = {
  hi: 0x0966, // ०-९ Devanagari
  mr: 0x0966,
  sa: 0x0966,
  ne: 0x0966,
  gu: 0x0ae6, // ૦-૯ Gujarati
  pa: 0x0a66, // ੦-੯ Gurmukhi
  bn: 0x09e6, // ০-৯ Bengali
  as: 0x09e6, // ০-৯ Assamese
  or: 0x0b66, // ୦-୯ Odia
  ta: 0x0be6, // ௦-௯ Tamil
  te: 0x0c66, // ౦-౯ Telugu
  kn: 0x0ce6, // ೦-೯ Kannada
  ml: 0x0d66, // ൦-൯ Malayalam
  ur: 0x06f0, // ۰-۹ Extended Arabic-Indic
};

export function withNativeNumeralSuggestions(
  query: string,
  langCode: string,
  suggestions: string[],
): string[] {
  const zeroCode = NATIVE_ZERO_CODE_BY_LANG[langCode];
  if (!zeroCode || !/\d/.test(query)) return suggestions;

  const nativeVariant = query.replace(/[0-9]/g, (d) =>
    String.fromCharCode(zeroCode + d.charCodeAt(0) - 48),
  );
  if (nativeVariant === query) return suggestions;

  return Array.from(new Set([nativeVariant, ...suggestions, query]));
}

export function reorderSuggestionsForPhoneticAccuracy(
  query: string,
  langCode: string,
  suggestions: string[],
): string[] {
  if (suggestions.length <= 1) return suggestions;
  const q = query.trim();
  if (!q) return suggestions;

  const lastChar = q[q.length - 1].toLowerCase();
  const endsInConsonant = /[a-z]/.test(lastChar) && !"aeiou".includes(lastChar);
  if (!endsInConsonant) return suggestions;

  const virama = VIRAMA_BY_LANG[langCode];
  if (!virama) return suggestions;

  const result = [...suggestions];
  const top = result[0];
  if (!top || !top.endsWith(virama)) {
    for (let i = 1; i < result.length; i++) {
      const candidate = result[i];
      if (candidate && candidate.endsWith(virama)) {
        result.splice(i, 1);
        result.unshift(candidate);
        break;
      }
    }
  }
  return result;
}

// ==========================================
// Dynamic Arabic, Urdu & Persian Lottie Shaping & BiDi Reordering
// ==========================================

interface ArabicGlyph {
  isolated: string;
  finalForm: string;
  initial: string;
  medial: string;
  conn: 0 | 1 | 2;
}

const g2 = (
  isolated: string,
  finalForm: string,
  initial: string,
  medial: string,
): ArabicGlyph => ({ isolated, finalForm, initial, medial, conn: 2 });

const g1 = (isolated: string, finalForm: string): ArabicGlyph => ({
  isolated,
  finalForm,
  initial: isolated,
  medial: finalForm,
  conn: 1,
});

const ARABIC_GLYPHS: Record<string, ArabicGlyph> = {
  "\u0621": { isolated: "\uFE80", finalForm: "\uFE80", initial: "\uFE80", medial: "\uFE80", conn: 0 }, // Hamza
  "\u0622": g1("\uFE81", "\uFE82"), // Alef Madda
  "\u0623": g1("\uFE83", "\uFE84"), // Alef Hamza Above
  "\u0624": g1("\uFE85", "\uFE86"), // Waw Hamza
  "\u0625": g1("\uFE87", "\uFE88"), // Alef Hamza Below
  "\u0626": g2("\uFE89", "\uFE8A", "\uFE8B", "\uFE8C"), // Yeh Hamza
  "\u0627": g1("\uFE8D", "\uFE8E"), // Alef
  "\u0628": g2("\uFE8F", "\uFE90", "\uFE91", "\uFE92"), // Beh
  "\u0629": g1("\uFE93", "\uFE94"), // Teh Marbuta
  "\u062A": g2("\uFE95", "\uFE96", "\uFE97", "\uFE98"), // Teh
  "\u062B": g2("\uFE99", "\uFE9A", "\uFE9B", "\uFE9C"), // Theh
  "\u062C": g2("\uFE9D", "\uFE9E", "\uFE9F", "\uFEA0"), // Jeem
  "\u062D": g2("\uFEA1", "\uFEA2", "\uFEA3", "\uFEA4"), // Hah
  "\u062E": g2("\uFEA5", "\uFEA6", "\uFEA7", "\uFEA8"), // Khah
  "\u062F": g1("\uFEA9", "\uFEAA"), // Dal
  "\u0630": g1("\uFEAB", "\uFEAC"), // Thal
  "\u0631": g1("\uFEAD", "\uFEAE"), // Reh
  "\u0632": g1("\uFEAF", "\uFEB0"), // Zain
  "\u0633": g2("\uFEB1", "\uFEB2", "\uFEB3", "\uFEB4"), // Seen
  "\u0634": g2("\uFEB5", "\uFEB6", "\uFEB7", "\uFEB8"), // Sheen
  "\u0635": g2("\uFEB9", "\uFEBA", "\uFEBB", "\uFEBC"), // Sad
  "\u0636": g2("\uFEBD", "\uFEBE", "\uFEBF", "\uFEC0"), // Dad
  "\u0637": g2("\uFEC1", "\uFEC2", "\uFEC3", "\uFEC4"), // Tah
  "\u0638": g2("\uFEC5", "\uFEC6", "\uFEC7", "\uFEC8"), // Zah
  "\u0639": g2("\uFEC9", "\uFECA", "\uFECB", "\uFECC"), // Ain
  "\u063A": g2("\uFECD", "\uFECE", "\uFECF", "\uFED0"), // Ghain
  "\u0641": g2("\uFED1", "\uFED2", "\uFED3", "\uFED4"), // Feh
  "\u0642": g2("\uFED5", "\uFED6", "\uFED7", "\uFED8"), // Qaf
  "\u0643": g2("\uFED9", "\uFEDA", "\uFEDB", "\uFEDC"), // Kaf
  "\u0644": g2("\uFEDD", "\uFEDE", "\uFEDF", "\uFEE0"), // Lam
  "\u0645": g2("\uFEE1", "\uFEE2", "\uFEE3", "\uFEE4"), // Meem
  "\u0646": g2("\uFEE5", "\uFEE6", "\uFEE7", "\uFEE8"), // Noon
  "\u0647": g2("\uFEE9", "\uFEEA", "\uFEEB", "\uFEEC"), // Heh
  "\u0648": g1("\uFEED", "\uFEEE"), // Waw
  "\u0649": g2("\uFEEF", "\uFEF0", "\uFBE8", "\uFBE9"), // Alef Maksura
  "\u064A": g2("\uFEF1", "\uFEF2", "\uFEF3", "\uFEF4"), // Yeh

  // Urdu & Persian specific letters
  "\u067E": g2("\uFB56", "\uFB57", "\uFB58", "\uFB59"), // Peh
  "\u0679": g2("\uFB66", "\uFB67", "\uFB68", "\uFB69"), // Tteh
  "\u0686": g2("\uFB7A", "\uFB7B", "\uFB7C", "\uFB7D"), // Tcheh / Che
  "\u0688": g1("\uFB88", "\uFB89"), // Ddal
  "\u0691": g1("\uFB8C", "\uFB8D"), // Rreh
  "\u0698": g1("\uFB8A", "\uFB8B"), // Zheh
  "\u06A9": g2("\uFB8E", "\uFB8F", "\uFB90", "\uFB91"), // Keheh (Urdu Kaf)
  "\u06AF": g2("\uFB92", "\uFB93", "\uFB94", "\uFB95"), // Gaf
  "\u06BA": g1("\uFB9E", "\uFB9F"), // Noon Ghunna
  "\u06BE": g2("\uFBAA", "\uFBAB", "\uFBAC", "\uFBAD"), // Do-chashmi Heh
  "\u06C1": g2("\uFBA6", "\uFBA7", "\uFBA8", "\uFBA9"), // Goal Heh
  "\u06CC": g2("\uFBFC", "\uFBFD", "\uFBFE", "\uFBFF"), // Farsi/Urdu Yeh
  "\u06D2": g1("\uFBAE", "\uFBAF"), // Yeh Barree
};

function canConnectNext(c: string): boolean {
  const g = ARABIC_GLYPHS[c];
  return g !== undefined && g.conn === 2;
}

function canConnectPrev(c: string): boolean {
  const g = ARABIC_GLYPHS[c];
  return g !== undefined && (g.conn === 1 || g.conn === 2);
}

export function shapeArabicWord(word: string): string {
  if (!word) return word;
  let sb = "";
  const len = word.length;

  for (let i = 0; i < len; i++) {
    const c = word[i];

    // Handle Lam-Alef ligatures
    if (c === "\u0644" && i + 1 < len) {
      const next = word[i + 1];
      let laGlyph = "";
      const prevConn = i > 0 && canConnectNext(word[i - 1]);
      if (next === "\u0622") laGlyph = prevConn ? "\uFEF6" : "\uFEF5";
      else if (next === "\u0623") laGlyph = prevConn ? "\uFEF8" : "\uFEF7";
      else if (next === "\u0625") laGlyph = prevConn ? "\uFEFA" : "\uFEF9";
      else if (next === "\u0627") laGlyph = prevConn ? "\uFEFC" : "\uFEFB";

      if (laGlyph) {
        sb += laGlyph;
        i++; // skip alef
        continue;
      }
    }

    const g = ARABIC_GLYPHS[c];
    if (!g) {
      sb += c;
      continue;
    }

    const prevConnects = i > 0 && canConnectNext(word[i - 1]);
    const nextConnects = i + 1 < len && canConnectPrev(word[i + 1]);

    if (g.conn === 2) {
      if (prevConnects && nextConnects) {
        sb += g.medial;
      } else if (prevConnects) {
        sb += g.finalForm;
      } else if (nextConnects) {
        sb += g.initial;
      } else {
        sb += g.isolated;
      }
    } else if (g.conn === 1) {
      sb += prevConnects ? g.finalForm : g.isolated;
    } else {
      sb += g.isolated;
    }
  }

  return sb;
}

export function shapeArabicForLottie(text: string): string {
  if (!text) return text;
  const lines = text.split(/\r\n|\r|\n/);
  const resultLines: string[] = [];

  for (const line of lines) {
    if (!hasArabicUnicode(line)) {
      resultLines.push(line);
      continue;
    }

    const tokens: string[] = [];
    const isArabicList: boolean[] = [];
    let cur = "";
    let curIsArabic: boolean | null = null;

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      const code = ch.charCodeAt(0);
      const isAr =
        (code >= 0x0600 && code <= 0x06ff) ||
        (code >= 0xfb50 && code <= 0xfdff) ||
        (code >= 0xfe70 && code <= 0xfeff);
      const isWs = /\s/.test(ch);

      if (isWs) {
        if (cur.length > 0) {
          tokens.push(cur);
          isArabicList.push(Boolean(curIsArabic));
          cur = "";
        }
        tokens.push(ch);
        isArabicList.push(false);
        curIsArabic = null;
      } else {
        if (curIsArabic === null) {
          curIsArabic = isAr;
        } else if (curIsArabic !== isAr) {
          tokens.push(cur);
          isArabicList.push(curIsArabic);
          cur = "";
          curIsArabic = isAr;
        }
        cur += ch;
      }
    }
    if (cur.length > 0) {
      tokens.push(cur);
      isArabicList.push(Boolean(curIsArabic));
    }

    const shapedTokens: string[] = [];
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      if (isArabicList[i]) {
        const shaped = shapeArabicWord(token);
        shapedTokens.push(shaped.split("").reverse().join(""));
      } else {
        shapedTokens.push(token);
      }
    }

    shapedTokens.reverse();
    resultLines.push(shapedTokens.join(""));
  }

  return resultLines.join("\r");
}

// ==========================================
// Tamil SVG Text Cluster Fixing (Lottie SVG Preview & Export)
// ==========================================

/**
 * Groups split Tamil SVG text nodes by their visual line (Y coordinate) and merges
 * characters on the same line into the line's first node. Preserves exact line
 * breaks, Y positions, and centering while eliminating both dotted circles (◌) and
 * per-syllable advance-width gaps. Strictly no-ops on non-Tamil text.
 */
export function fixTamilSvgTextClusters(svg: SVGSVGElement): void {
  const getLineKeyFromElement = (el: Element): string => {
    const yAttr = el.getAttribute("y");
    if (yAttr !== null) {
      const yNum = parseFloat(yAttr);
      return Number.isFinite(yNum) ? yNum.toFixed(1) : yAttr;
    }
    const tf = el.getAttribute("transform") || "";
    const match = tf.match(/matrix\([^,]+,[^,]+,[^,]+,[^,]+,[^,]+,\s*([^)]+)\)/);
    if (match) {
      const yNum = parseFloat(match[1]);
      return Number.isFinite(yNum) ? yNum.toFixed(1) : match[1].trim();
    }
    const trMatch = tf.match(/translate\([^,]+,\s*([^)]+)\)/);
    if (trMatch) {
      const yNum = parseFloat(trMatch[1]);
      return Number.isFinite(yNum) ? yNum.toFixed(1) : trMatch[1].trim();
    }
    return "0";
  };

  const getNodeX = (el: Element): number | null => {
    const xAttr = el.getAttribute("x");
    if (xAttr !== null) {
      const xNum = parseFloat(xAttr);
      if (Number.isFinite(xNum)) return xNum;
    }
    const tf = el.getAttribute("transform") || "";
    const match = tf.match(/matrix\([^,]+,[^,]+,[^,]+,[^,]+,\s*([^,]+),/);
    if (match) {
      const xNum = parseFloat(match[1]);
      if (Number.isFinite(xNum)) return xNum;
    }
    const trMatch = tf.match(/translate\(\s*([^,)]+)/);
    if (trMatch) {
      const xNum = parseFloat(trMatch[1]);
      if (Number.isFinite(xNum)) return xNum;
    }
    return null;
  };

  const setNodeCenterX = (el: Element, centerX: number): void => {
    el.setAttribute("text-anchor", "middle");
    if (el.hasAttribute("x")) {
      el.setAttribute("x", String(centerX));
      return;
    }
    const tf = el.getAttribute("transform") || "";
    if (/matrix\(/.test(tf)) {
      el.setAttribute(
        "transform",
        tf.replace(
          /matrix\(([^,]+,[^,]+,[^,]+,[^,]+,)\s*[^,]+,/,
          `matrix($1${centerX},`,
        ),
      );
    } else if (/translate\(/.test(tf)) {
      el.setAttribute(
        "transform",
        tf.replace(/translate\(\s*[^,)]+/, `translate(${centerX}`),
      );
    }
  };

  const centerIfNeeded = (lineNodes: Element[]): void => {
    if (lineNodes.length <= 1) return;
    const anchor = lineNodes[0];
    if (anchor.getAttribute("data-tamil-centered") === "1") return;

    const firstX = getNodeX(anchor);
    const lastNode = lineNodes[lineNodes.length - 1];
    const lastX = getNodeX(lastNode);
    if (firstX === null || lastX === null) return;

    let lastW = 0;
    try {
      if (typeof (lastNode as SVGGraphicsElement).getBBox === "function") {
        lastW = (lastNode as SVGGraphicsElement).getBBox().width || 0;
      }
    } catch {
      lastW = 0;
    }

    const lastEndX = lastX + lastW;
    const span = lastEndX - firstX;
    // Center-aligned Lottie lines span symmetrically around X=0 (firstX < 0 and lastEndX > 0)
    if (span > 0 && firstX < -1 && lastEndX > 1) {
      const midX = (firstX + lastEndX) / 2;
      setNodeCenterX(anchor, midX);
      anchor.setAttribute("data-tamil-centered", "1");
    }
  };

  // Case 1: <text> with multiple <tspan> children
  const textEls = svg.querySelectorAll("text");
  textEls.forEach((textEl) => {
    const raw = textEl.textContent || "";
    if (!hasTamilUnicode(raw) && !hasPunjabiUnicode(raw)) return;

    const tspans = Array.from(textEl.children).filter(
      (el): el is SVGTSpanElement => el.tagName.toLowerCase() === "tspan",
    );
    if (tspans.length <= 1) return;

    const lines: SVGTSpanElement[][] = [];
    let currentLineKey: string | null = null;

    for (const tspan of tspans) {
      const curr = tspan.textContent || "";
      if (!curr) continue;

      const lineKey: string = tspan.hasAttribute("y")
        ? getLineKeyFromElement(tspan)
        : currentLineKey ?? "0";

      if (lines.length === 0 || lineKey !== currentLineKey) {
        currentLineKey = lineKey;
        lines.push([tspan]);
      } else {
        lines[lines.length - 1].push(tspan);
      }
    }

    for (const lineNodes of lines) {
      if (lineNodes.length <= 1) continue;
      centerIfNeeded(lineNodes);
      const anchor = lineNodes[0];
      let combined = "";
      for (let i = 0; i < lineNodes.length; i++) {
        combined += lineNodes[i].textContent || "";
        if (i > 0) lineNodes[i].textContent = "";
      }
      anchor.textContent = combined;
    }
  });

  // Case 2: <g> with per-character <text> children (animated text layers)
  const groups = svg.querySelectorAll("g");
  groups.forEach((g) => {
    const textChildren = Array.from(g.children).filter(
      (el): el is SVGTextElement => el.tagName.toLowerCase() === "text",
    );
    if (textChildren.length <= 1) return;

    const groupText = textChildren.map((t) => t.textContent || "").join("");
    if (!hasTamilUnicode(groupText) && !hasPunjabiUnicode(groupText)) return;

    const lines: SVGTextElement[][] = [];
    let currentLineKey: string | null = null;

    for (const tEl of textChildren) {
      const curr = tEl.textContent || "";
      if (!curr) continue;

      const lineKey = getLineKeyFromElement(tEl);

      if (lines.length === 0 || lineKey !== currentLineKey) {
        currentLineKey = lineKey;
        lines.push([tEl]);
      } else {
        lines[lines.length - 1].push(tEl);
      }
    }

    for (const lineNodes of lines) {
      if (lineNodes.length <= 1) continue;
      centerIfNeeded(lineNodes);
      const anchor = lineNodes[0];
      let combined = "";
      for (let i = 0; i < lineNodes.length; i++) {
        combined += lineNodes[i].textContent || "";
        if (i > 0) {
          const currTspan = lineNodes[i].querySelector("tspan");
          if (currTspan) currTspan.textContent = "";
          else lineNodes[i].textContent = "";
        }
      }
      const anchorTspan = anchor.querySelector("tspan");
      if (anchorTspan) anchorTspan.textContent = combined;
      else anchor.textContent = combined;
    }
  });
}

// ==========================================
// Dynamic Marathi (Devanagari New Normal) Font Conversion
// ==========================================

export function convertToDevanagari(unicodeText: string): string {
  if (!unicodeText) return "";
  if (!/[\u0900-\u097F]/.test(unicodeText)) {
    return unicodeText;
  }

  // Must run before the glyph mapping below, whose output reuses ASCII codes.
  let modified = toLegacyFontSafeLatin(unicodeText).replace(/[(){}[\]]/g, (ch) => DEVANAGARI_NEW_BRACKET_MAP[ch]);
  const arrayOne: string[] = [
    "द्म", ":", "रु", "रू", "त्त", "ौ", "ँ", ".", "त्र", "क्त्र", "ं", "ा", "ृ", "ी", "ी", "ू", "ै", "्र", "े", "ि", "ो", "ु", "े", "्र",
    "ु", "ू", "ै", "ैॅ", "ौॅ", "ॅ", "्र", "ैॅ",
    "ध्व", "द्व", "द्ध", "द्घ", "ह्म", "श्व", "क्ष", "ज्ञ",
    "क्ष्", "ख्", "ण्", "भ्", "ध्", "ब्", "च्", "फ्", "ग्", "ञ्", "ज्", "क्", "ल्", "म्", "न्", "प्",
    "थ्", "स्", "त्", "व्", "य्", "ष्", "श्", "त्र्", "घ्", "ण्", "घ्", "भ्",
    "ढ", "ठ", "ट", "ख", "झ", "भ", "ध", "ड", "र", "छ", "घ", "ब", "च",
    "द", "फ", "ग", "ह", "ज", "क", "ल", "म", "न", "प", "थ", "स", "त", "व", "श", "य",
    "ष", "ञ", "ध",
    "त्न", "द्ग", "द्द", "द्ब", "द्भ", "त्त्", "श्च", "ॐ", "ष्ट", "ॐ", "ऌ", "ळ",
    "ॡ", "कृ", "क्ल", "क्क", "क्त", "क्त्व", "क्न", "क्र", "ङ्क", "ङ्ख", "ङ्ग", "ङग्र", "ङ्घ",
    "ङ्क्त", "ङ्क्ष", "च्च", "च्ञ", "ज्ज", "ञ्च", "ञ्ज", "ट्ट", "ट्ठ", "ट्व", "ड्ग", "ड्ड",
    "ड्ढ", "ड्भ", "ड्व", "ढ्व", "त्त्", "त्न", "द्ग", "द्घ", "द्द", "द्ध",
    "द्ब", "द्भ", "द्य", "द्व", "न्न", "प्त", "प्ल", "म्ल", "ल्ल", "श्",
    "श्", "श्च", "श्ल", "श्व", "ष्ट", "ष्ट्व", "ष्ठ", "स्त्र", "स्न", "स्र", "ह्द", "ह्ण", "ह्न",
    "ह्य", "ह्ल", "ह्व",
    "०", "१", "२", "३", "४", "५", "६", "७", "८", "९",
    "अ", "आ", "ए", "औ", "इ", "ई", "उ", "ऊ", "ऋ", "ॠ",
    "‘", "’", "|", "ङ", "ऽ", "“", "”", "–", "—", "_", ";", ",", "|",
    "?", "ण", "्",
  ];

  const arrayTwo: string[] = [
    "Ú", '"', "ä", "å", "Ò", "O", "\\", "û", "]", "¶", "'", "a", "*", "I", "¢", "U", "W", "[", "e", "i", "o", "u", "w", "™",
    "¦", "§", "®", "¯", "±", "â", "ã", "˚",
    "Ý", "Ü", "†", "„", "õ", " ", "=", "D",
    "+", ":", "<", ">", "?", "B", "C", "F", "G", "H", "J", "K", "L", "M", "N", "P",
    "Q", "S", "T", "V", "Y", "Z", "X", "}", "~", "‹", "˜", "›",
    "!", "#", "$", "%", "&", ".", "/", "@", "r", "^", "`", "b", "c",
    "d", "f", "g", "h", "j", "k", "l", "m", "n", "p", "q", "s", "t", "v", "x", "y",
    "z", "Å", "⁄",
    "‚", "ƒ", "…", "‡", "ˆ", "‰", "Š", "Ž", "•", "œ", "¥", "ª", "¬",
    "«", "²", "³", "´", "µ", "∙", "¸", "¹", "»", "¼", "½", "¾", "¿",
    "À", "Á", "Â", "Ã", "Ä", "Æ", "Ç", "È", "É", "Ê", "Ë", "Ì",
    "Í", "Î", "Ï", "Ð", "Ñ", "Ó", "Ô", "Õ", "Ö", "×",
    "Ø", "Ù", "Û", "Þ", "ß", "à", "á", "æ", "ç",
    "è", "é", "ê", "ë", "ì", "í", "î", "ï", "ð", "ñ", "ò", "ó", "ô",
    "ö", "÷", "ø",
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
    "A", "Aa", "E", "O", "š", "¡", "£", "¤", "¨", "©",
    "‘", "’", "-", ";", "_", "“", "”", "–", "—", "Ÿ", "ù", "ú", "−",
    "ü", ",", "(",
  ];

  modified = modified.replace(/क़/, "क़");
  modified = modified.replace(/ख़‌/g, "ख़");
  modified = modified.replace(/ग़/g, "ग़");
  modified = modified.replace(/ज़/g, "ज़");
  modified = modified.replace(/ड़/g, "ड़");
  modified = modified.replace(/ढ़/g, "ढ़");
  modified = modified.replace(/ऩ/g, "ऩ");
  modified = modified.replace(/फ़/g, "फ़");
  modified = modified.replace(/य़/g, "य़");
  modified = modified.replace(/ऱ/g, "ऱ");
  modified = modified.replace(/ं/g, "'");
  modified = modified.replace(/ः/g, ":");
  modified = modified.replace(/ॉ/g, "a");

  let posF = modified.indexOf("ि");
  while (posF !== -1) {
    const charLeft = modified.charAt(posF - 1);
    modified = modified.replace(charLeft + "ि", "i" + charLeft);
    posF = posF - 1;
    while (modified.charAt(posF - 1) === "्" && posF !== 0) {
      const strReplace = modified.charAt(posF - 2) + "्";
      modified = modified.replace(strReplace + "i", "i" + strReplace);
      posF = posF - 2;
    }
    posF = modified.search(/ि/);
  }

  const setOfMatras = "ािीुूृेैोौं:ँॅ";
  modified += "  ";
  let posHalfR = modified.indexOf("र्");
  while (posHalfR > 0) {
    let probPosZ = posHalfR + 2;
    let charRight = modified.charAt(probPosZ + 1);
    while (setOfMatras.indexOf(charRight) !== -1) {
      probPosZ = probPosZ + 1;
      charRight = modified.charAt(probPosZ + 1);
    }
    const strReplace = modified.substr(posHalfR + 2, probPosZ - posHalfR - 1);
    modified = modified.replace("र्" + strReplace, strReplace + "R");
    posHalfR = modified.indexOf("र्");
  }
  modified = modified.substr(0, modified.length - 2);

  for (let i = 0; i < arrayOne.length; i++) {
    let idx = modified.indexOf(arrayOne[i]);
    while (idx !== -1) {
      modified = modified.replace(arrayOne[i], arrayTwo[i]);
      idx = modified.indexOf(arrayOne[i]);
    }
  }
  return modified;
}
