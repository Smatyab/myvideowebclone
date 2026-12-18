

export interface FontItem {
  name: string;
  url: string;
  fontWeight: number;
  supportItalic: boolean;
}

export type SharedFontEntry = {
  name: string;
  buffer: ArrayBuffer;
  weight: string;
  style: string;
};

declare global {
  interface Document {
    sharedFontData?: SharedFontEntry[];
  }
}

const defaultItem = (font: Partial<FontItem> & Pick<FontItem, "name" | "url">): FontItem => ({
  name: font.name,
  url: font.url,
  fontWeight: font.fontWeight ?? 400,
  supportItalic: font.supportItalic ?? false,
});

export async function loadFontsFromItems(fonts: FontItem[]): Promise<void> {
  if (typeof document === "undefined") return;

  document.sharedFontData = [];

  const items = fonts.map((f) => defaultItem(f));
  const results = await Promise.all(
    items.map(async (font) => {
      try {
        const fontBuffer = await fetch(font.url.replaceAll(" ", "%20"));
        const fontData = await fontBuffer.arrayBuffer();
        document.sharedFontData!.push({
          name: font.name,
          buffer: fontData,
          weight: String(font.fontWeight),
          style: font.supportItalic ? "italic" : "normal",
        });
        return await new FontFace(font.name, fontData, {
          weight: String(font.fontWeight),
          style: font.supportItalic ? "italic" : "normal",
        }).load();
      } catch {
        return null;
      }
    }),
  );

  for (const face of results) {
    if (face?.family) {
      try {
        document.fonts.add(face);
      } catch {
      }
    }
  }
}
