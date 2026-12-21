export const KRUTIDEV_PUNCTUATION_MAP: Record<string, string> = {
    ".": "-",
    ",": "]",
    "=": "\u00BE", // ¾
    "?": "\\",
    "/": "@",
    "\\": "@",
    "-": "&",
    ":": "%",
    ";": "(",
    '"': "\u00DE", // Þ
    "'": "*",
    "‘": "^",
    "|": "A",
    "+": "$",
    "॰": "\u0152", // Œ
};

export const KRUTIDEV_BRACKET_MAP: Record<string, string> = {
    "(": "\u00BC", // ¼
    ")": "\u00BD", // ½
    "[": "\uFF3B", // ［
    "]": "\uFF3D", // ］
    "{": "\u00BF", // ¿
    "}": "\u00C0", // À
};

export function isKrutiDevEncodedFont(fontName?: string | null): boolean {
    if (!fontName) return false;
    const fn = fontName.toLowerCase();
    return fn.includes("kruti") || fn.includes("krdev");
}

/**
 * Legacy Devanagari fonts draw ASCII digits as Devanagari numerals and ASCII letters as
 * Devanagari glyphs. This swaps them for Unicode sans-serif look-alikes, which those fonts
 * lack, so the browser draws real English digits/letters from a fallback font.
 */
export function toLegacyFontSafeLatin(text: string): string {
    return text.replace(/[0-9A-Za-z]/g, (ch) => {
        const code = ch.charCodeAt(0);
        if (code <= 0x39) return String.fromCodePoint(0x1d7e2 + code - 0x30);
        if (code <= 0x5a) return String.fromCodePoint(0x1d5a0 + code - 0x41);
        return String.fromCodePoint(0x1d5ba + code - 0x61);
    });
}

export function convertUnicodeToKrutiDev(unicodeText: string, fontSpec?: string | null): string {
    if (!unicodeText) return "";
    if (!/[\u0900-\u097F\u0A80-\u0AFF]/.test(unicodeText)) {
        return unicodeText;
    }
    let text = unicodeText.replace(/[\u0A80-\u0AFF]/g, (char) => {
        return String.fromCharCode(char.charCodeAt(0) - 384);
    });
    // Must run before the glyph mapping below, whose output reuses ASCII letters and digits.
    if (isKrutiDevEncodedFont(fontSpec)) {
        text = toLegacyFontSafeLatin(text);
    }

    const mapping: [RegExp, string][] = [
        [/क़/g, "d"], [/ख़/g, "[k"], [/ग़/g, "x"], [/ज़/g, "t"], [/ड़/g, "M+"], [/ढ/g, "<+"], [/फ़/g, "Q"], [/य़/g, ";"], [/ऱ/g, "j"], [/ऩ/g, "u"],

        [/क्ष्(?=[\u0915-\u0939])/g, "{"], [/क्ष/g, "{k"],
        [/त्र्(?=[\u0915-\u0939])/g, "«"], [/त्र/g, "="],
        [/ज्ञ्(?=[\u0915-\u0939])/g, "K"], [/ज्ञ/g, "K"],
        [/श्र्(?=[\u0915-\u0939])/g, "J"], [/श्र/g, "J"],
        [/द्ध/g, ")"],
        [/द्व/g, "}"],
        [/द्य/g, "|"],
        [/द्म/g, "ù"],
        [/ह्न/g, "à"],
        [/ह्य/g, "á"],
        [/हृ/g, "â"],
        [/ह्म/g, "ã"],
        [/ह्र/g, "ºz"],
        [/ह्(?=[\u0915-\u0939])/g, "º"],
        [/द्द/g, "í"],
        [/त्त्/g, "Ù"],
        [/त्त/g, "Ùk"],
        [/क्त/g, "Dr"],
        [/दृ/g, "–"],
        [/कृ/g, "—"],
        [/ट्र/g, "Vª"],
        [/ड्र/g, "Mª"],
        [/ढ्र/g, "<ªª"],
        [/छ्र/g, "Nª"],
        [/क्र/g, "Ø"],
        [/फ्र/g, "Ý"],
        [/द्र/g, "æ"],
        [/प्र/g, "iz"],
        [/ग्र/g, "xz"],
        [/रु/g, "#"],
        [/रू/g, ":"],
        [/क्(?=[\u0915-\u0939])/g, "D"],
        [/ख्(?=[\u0915-\u0939])/g, "["],
        [/ग्(?=[\u0915-\u0939])/g, "X"],
        [/घ्(?=[\u0915-\u0939])/g, "?"],
        [/च्(?=[\u0915-\u0939])/g, "P"],
        [/ज्(?=[\u0915-\u0939])/g, "T"],
        [/त्(?=[\u0915-\u0939])/g, "R"],
        [/थ्(?=[\u0915-\u0939])/g, "F"],
        [/ध्(?=[\u0915-\u0939])/g, "/"],
        [/न्(?=[\u0915-\u0939])/g, "U"],
        [/प्(?=[\u0915-\u0939])/g, "I"],
        [/फ्(?=[\u0915-\u0939])/g, "¶"],
        [/ब्(?=[\u0915-\u0939])/g, "C"],
        [/भ्(?=[\u0915-\u0939])/g, "H"],
        [/म्(?=[\u0915-\u0939])/g, "E"],
        [/य्(?=[\u0915-\u0939])/g, "¸"],
        [/ल्(?=[\u0915-\u0939])/g, "Y"],
        [/व्(?=[\u0915-\u0939])/g, "O"],
        [/श्(?=[\u0915-\u0939])/g, "'"],
        [/ष्(?=[\u0915-\u0939])/g, "\""],
        [/स्(?=[\u0915-\u0939])/g, "L"],

        [/ा/g, "k"], [/ी/g, "h"], [/ु/g, "q"], [/ू/g, "w"], [/ृ/g, "`"], [/े/g, "s"], [/ै/g, "S"], [/ो/g, "ks"], [/ौ/g, "kS"], [/ं/g, "a"], [/ः/g, "%"], [/ँ/g, "¡"],
        [/अ/g, "v"], [/आ/g, "vk"], [/इ/g, "b"], [/ई/g, "bZ"], [/उ/g, "m"], [/ऊ/g, "Å"], [/ऋ/g, "_"], [/ए/g, " ,"], [/ऐ/g, " S"], [/ओ/g, "vks"], [/औ/g, "vkS"],
        [/क/g, "d"], [/ख/g, "[k"], [/ग/g, "x"], [/घ/g, "?k"], [/ङ/g, "\u0026"],
        [/च/g, "p"], [/छ/g, "N"], [/ज/g, "t"], [/झ/g, ">"], [/ञ/g, "\u0027"],
        [/ट/g, "V"], [/ठ/g, "B"], [/ड/g, "M"], [/ढ/g, "<"], [/ण्/g, "."], [/ण/g, ".k"],
        [/त/g, "r"], [/थ/g, "Fk"], [/द/g, "n"], [/ध/g, "/k"], [/न/g, "u"],
        [/प/g, "i"], [/फ/g, "Q"], [/ब/g, "c"], [/भ/g, "Hk"], [/म/g, "e"],
        [/य/g, ";"], [/र/g, "j"], [/ल/g, "y"], [/व/g, "o"], [/श/g, "'k"], [/ष/g, "\"k"], [/स/g, "l"], [/ह/g, "g"], [/ळ/g, "G"],
        [/।/g, "|"],
        [/०/g, "0"], [/१/g, "1"], [/२/g, "2"], [/३/g, "3"], [/४/g, "4"], [/५/g, "5"], [/६/g, "6"], [/७/g, "7"], [/८/g, "8"], [/९/g, "9"],
        [/्/g, "~"], [/़/g, ""],
    ];

    text = text.replace(/इ/g, "b").replace(/ई/g, "bZ");

    text = text.replace(/[.,?\/=\-:;"'‘|॰\\]/g, (ch) => KRUTIDEV_PUNCTUATION_MAP[ch] ?? ch);
    if (isKrutiDevEncodedFont(fontSpec)) {
        text = text.replace(/[(){}\[\]]/g, (ch) => KRUTIDEV_BRACKET_MAP[ch] ?? ch);
    }

    text = text.replace(/([\u0915-\u0939]्[\u0915-\u0939]्[\u0915-\u0939])ि/g, "f$1");
    text = text.replace(/([\u0915-\u0939]्[\u0915-\u0939])ि/g, "f$1");
    text = text.replace(/([\u0915-\u0939])ि/g, "f$1");

    for (const [regex, repl] of mapping) {
        text = text.replace(regex, repl);
    }

    let rIdx = text.indexOf("j~");
    while (rIdx !== -1) {
        text = text.replace("j~", "");
        let idx = rIdx;

        if (idx < text.length && text[idx] === "f") {
            idx++;
        }

        const halfConsonants = /^[A-Y\[\?F\/H'"{«]$/;
        while (idx < text.length && halfConsonants.test(text[idx])) {
            idx++;
        }

        if (idx < text.length) {
            idx++;
        }

        const trailingMatras = ["k", "h", "q", "w", "`", "s", "S", "a", "%", "¡", "ks", "kS"];
        while (idx < text.length && trailingMatras.includes(text[idx])) {
            idx++;
        }

        text = text.slice(0, idx) + "Z" + text.slice(idx);

        rIdx = text.indexOf("j~");
    }

    text = text.replace(/f([d[xgpVtBM<rFkn/huiQcHke;yov'klg])/g, "f$1");

    return text;
}


export function isKrutiDevFont(fontName?: string | null): boolean {
    if (!fontName) return false;
    const fn = fontName.toLowerCase();
    return (
        fn.includes("kruti") ||
        fn.includes("kap") ||
        fn.includes("dev010") ||
        fn.includes("chanakya") ||
        fn.includes("shree") ||
        fn.includes("k10") ||
        fn.includes("k010")
    );
}