import { LottieJSON, LottieLayer, EditableLayer, ZipEntry } from '@/interface/iLottieJson';
import JSZip from 'jszip';
import type { FontItem } from '@/utils/loadFontsFromItems';
import { loadFontsFromItems } from '@/utils/loadFontsFromItems';
import {
    clearZipTemplateEditorFontMappings,
    registerZipTemplateEditorFontAliases,
    displayCssFontFamily,
    resolveTemplateFontPublicPath,
} from '@/utils/templateEditorFonts';
import { convertUnicodeToKrutiDev, isKrutiDevFont } from '@/utils/unicodeToKrutiDev';
import { uniToKap } from '@/utils/uni-to-kap';

let _lastZipFontCss = '';
export function getLastZipFontCss(): string { return _lastZipFontCss; }
export function clearLastZipFontCss(): void { _lastZipFontCss = ''; }

function registerZipFontAliasesFromLottieTextLayers(
    lottieData: LottieJSON,
    normFn: (s: string) => string,
): void {
    const list = lottieData.fonts?.list;
    if (!list?.length) return;

    const resolveDef = (fStr: string) =>
        list.find(
            (def) =>
                normFn(fStr) === normFn(def.fName) ||
                normFn(fStr) === normFn(def.fFamily),
        );

    const considerF = (f: unknown) => {
        if (typeof f !== 'string' || !f.trim()) return;
        const fStr = f.trim();
        const fontDef = resolveDef(fStr);
        if (!fontDef) return;
        registerZipTemplateEditorFontAliases(fontDef.fName.trim(), [
            fStr,
            `${fStr}.ttf`,
        ]);
        if (
            fontDef.fFamily?.trim() &&
            fontDef.fFamily !== fontDef.fName &&
            normFn(fStr) === normFn(fontDef.fFamily)
        ) {
            registerZipTemplateEditorFontAliases(fontDef.fFamily.trim(), [
                fStr,
                `${fStr}.ttf`,
            ]);
        }
    };

    const walkKeyframeDoc = (doc: unknown) => {
        if (!doc || typeof doc !== 'object') return;
        const d = doc as { s?: { f?: unknown } };
        if (d.s && typeof d.s.f !== 'undefined') considerF(d.s.f);
    };

    const walkK = (k: unknown) => {
        if (!k || typeof k !== 'object') return;
        if (Array.isArray(k)) {
            for (const item of k) walkKeyframeDoc(item);
            return;
        }
        const ko = k as { k?: unknown };
        if (Array.isArray(ko.k)) {
            for (const item of ko.k as unknown[]) walkKeyframeDoc(item);
            return;
        }
        walkKeyframeDoc(k);
    };

    const assetsMap: Record<string, { layers?: LottieLayer[] }> = {};
    lottieData.assets?.forEach((a: { id?: string }) => {
        if (a.id) assetsMap[a.id] = a as { layers?: LottieLayer[] };
    });

    const walkLayers = (layers: LottieLayer[] | undefined) => {
        if (!layers) return;
        for (const layer of layers) {
            if (layer.ty === 5 && layer.t?.d?.k) {
                walkK(layer.t.d.k);
            } else if (layer.ty === 0 && layer.refId) {
                const asset = assetsMap[layer.refId];
                if (asset?.layers) walkLayers(asset.layers);
            }
        }
    };

    walkLayers(lottieData.layers);
}


export const parseLottieZip = async (file: File): Promise<{ lottieData: LottieJSON; zipContents: ZipEntry[]; audioUrl: string | null }> => {
    if (typeof document !== 'undefined') {
        clearZipTemplateEditorFontMappings();
        clearLastZipFontCss();
    }
    const zip = await JSZip.loadAsync(file);

    const zipContents: ZipEntry[] = Object.values(zip.files)
        .map((f: any) => ({
            path: f.name,
            isDir: f.dir
        }))
        .sort((a, b) => {
            if (a.isDir !== b.isDir) return a.isDir ? -1 : 1;
            return a.path.localeCompare(b.path);
        });
    let audioUrl: string | null = null;

    const audioExtensions = ['.mp3', '.wav', '.ogg', '.m4a', '.aac'];
    const audioFile = Object.values(zip.files).find((f: any) =>
        !f.dir && !f.name.includes('__MACOSX') && audioExtensions.some((ext) => f.name.toLowerCase().endsWith(ext))
    );

    if (audioFile) {
        const blob = await audioFile.async('blob');
        audioUrl = URL.createObjectURL(blob);
    }
    // 1. Find the main JSON file
    const jsonFile = Object.values(zip.files).find((f: any) => f.name.toLowerCase().endsWith('.json') && !f.dir && !f.name.includes('__MACOSX'));

    if (!jsonFile) {
        throw new Error("No JSON file found in the ZIP archive.");
    }

    const jsonStr = await jsonFile.async('string');
    const lottieData = JSON.parse(jsonStr) as LottieJSON;

    // 2. Process Assets (Images)
    if (lottieData.assets) {
        for (const asset of lottieData.assets) {
            if (asset.p && !asset.p.startsWith('data:')) {
                const folder = asset.u || '';
                const filename = asset.p;

                let imageFile = zip.file(folder + filename);
                if (!imageFile) {
                    imageFile = Object.values(zip.files).find((f: any) => f.name.endsWith(filename) && !f.dir) || null;
                }

                if (imageFile) {
                    const blob = await imageFile.async('blob');
                    const blobUrl = URL.createObjectURL(blob);

                    asset.u = '';
                    asset.p = blobUrl;
                    asset.e = 1;
                }
            }
        }
    }

    // 3. Process Fonts
    if (lottieData.fonts && lottieData.fonts.list) {
        const fontFiles = Object.values(zip.files).filter((f: any) =>
            (f.name.toLowerCase().endsWith('.ttf') || f.name.toLowerCase().endsWith('.otf') || f.name.toLowerCase().endsWith('.woff') || f.name.toLowerCase().endsWith('.woff2'))
            && !f.dir && !f.name.includes('__MACOSX')
        );

        if (fontFiles.length > 0) {
            const style = document.createElement('style');
            style.id = `lottie-zip-fonts-${Date.now()}`;
            let css = '';

            const norm = (str: string) => str.toLowerCase().replace(/[^a-z0-9]/g, '');
            const processedFiles = new Set<string>();
            const fontItems: FontItem[] = [];
            const fontItemKeys = new Set<string>();
            const fontLoadPromises: Promise<void>[] = [];
            const enqueueZipFont = (nameRaw: string | undefined, url: string) => {
                if (!nameRaw?.trim()) return;
                const name = nameRaw.trim();
                const key = `${name}\0${url}`;
                if (fontItemKeys.has(key)) return;
                fontItemKeys.add(key);
                fontItems.push({ name, url, fontWeight: 400, supportItalic: false });
            };

            for (const fontDef of lottieData.fonts.list) {
                let match = fontFiles.find((f: any) => {
                    const fileName = f.name.split('/').pop() || '';
                    // Handle double extensions like .ttf.TTF
                    const baseName = fileName.replace(/\.(ttf|otf|woff|woff2)\.ttf$/i, '.$1').replace(/\.(ttf|otf|woff|woff2)$/i, '');
                    const fName = baseName.split('.')[0] || '';
                    return norm(fName) === norm(fontDef.fName);
                });

                if (!match) {
                    match = fontFiles.find((f: any) => {
                        const fileName = f.name.split('/').pop() || '';
                        // Handle double extensions like .ttf.TTF
                        const baseName = fileName.replace(/\.(ttf|otf|woff|woff2)\.ttf$/i, '.$1').replace(/\.(ttf|otf|woff|woff2)$/i, '');
                        const fName = baseName.split('.')[0] || '';
                        return norm(fName) === norm(fontDef.fFamily);
                    });
                }

                if (!match) {
                    match = fontFiles.find((f: any) => {
                        const fileName = f.name.split('/').pop() || '';
                        // Handle double extensions like .ttf.TTF
                        const baseName = fileName.replace(/\.(ttf|otf|woff|woff2)\.ttf$/i, '.$1').replace(/\.(ttf|otf|woff|woff2)$/i, '');
                        const fName = baseName.split('.')[0] || '';
                        return norm(fName).includes(norm(fontDef.fFamily));
                    });
                }

                if (match) {
                    const blob = await match.async('blob');
                    const url = URL.createObjectURL(blob);
                    processedFiles.add(match.name);
                    enqueueZipFont(fontDef.fName, url);
                    if (fontDef.fFamily && fontDef.fFamily !== fontDef.fName) {
                        enqueueZipFont(fontDef.fFamily, url);
                    }

                    const zipBasename = match.name.split('/').pop() || match.name;
                    const fPath = typeof fontDef.fPath === 'string' ? fontDef.fPath : '';
                    registerZipTemplateEditorFontAliases(fontDef.fName.trim(), [
                        match.name,
                        zipBasename,
                        fontDef.fName,
                        ...(fPath.trim() ? [fPath] : []),
                    ]);
                    if (fontDef.fFamily?.trim() && fontDef.fFamily !== fontDef.fName) {
                        registerZipTemplateEditorFontAliases(fontDef.fFamily.trim(), [
                            fontDef.fFamily,
                        ]);
                    }

                    if (typeof window !== 'undefined' && typeof FontFace !== 'undefined') {
                        try {
                            const fontName = fontDef.fName?.trim();
                            if (fontName) {
                                const face = new FontFace(fontName, `url(${url})`);
                                fontLoadPromises.push(
                                    face.load().then(() => {
                                        document.fonts.add(face);
                                    }).catch(err => {
                                        console.warn(`Failed to register FontFace globally for ${fontName}:`, err);
                                    })
                                );
                            }
                        } catch (err) {
                            console.warn("SyntaxError/Error creating FontFace for fName:", fontDef.fName, err);
                        }

                        if (fontDef.fFamily && fontDef.fFamily !== fontDef.fName) {
                            try {
                                const familyName = fontDef.fFamily.trim();
                                if (familyName) {
                                    const familyFace = new FontFace(familyName, `url(${url})`);
                                    fontLoadPromises.push(
                                        familyFace.load().then(() => {
                                            document.fonts.add(familyFace);
                                        }).catch(err => {
                                            console.warn(`Failed to register FontFace globally for ${familyName}:`, err);
                                        })
                                    );
                                }
                            } catch (err) {
                                console.warn("SyntaxError/Error creating FontFace for fFamily:", fontDef.fFamily, err);
                            }
                        }
                    }

                    css += `
                        @font-face {
                            font-family: '${fontDef.fName}';
                            src: url('${url}');
                        }
                    `;

                    if (fontDef.fFamily && fontDef.fFamily !== fontDef.fName) {
                        css += `
                            @font-face {
                                font-family: '${fontDef.fFamily}';
                                src: url('${url}');
                            }
                        `;
                    }

                    // Update fontDef so lottie-web uses the blob URL
                    fontDef.fPath = url;
                    fontDef.origin = 1;
                }
            }

            for (const file of fontFiles) {
                if (!processedFiles.has(file.name)) {
                    const blob = await file.async('blob');
                    const url = URL.createObjectURL(blob);
                    const fileName = file.name.split('/').pop() || '';
                    // Handle double extensions like .ttf.TTF
                    const baseName = fileName.replace(/\.(ttf|otf|woff|woff2)\.ttf$/i, '.$1').replace(/\.(ttf|otf|woff|woff2)$/i, '');
                    const name = baseName.split('.')[0];
                    if (name) {
                        enqueueZipFont(name, url);
                        registerZipTemplateEditorFontAliases(name, [file.name, name]);

                        if (typeof window !== 'undefined' && typeof FontFace !== 'undefined') {
                            try {
                                const faceName = name.trim();
                                if (faceName) {
                                    const face = new FontFace(faceName, `url(${url})`);
                                    fontLoadPromises.push(
                                        face.load().then(() => {
                                            document.fonts.add(face);
                                        }).catch(err => {
                                            console.warn(`Failed to register FontFace globally for ${faceName}:`, err);
                                        })
                                    );
                                }
                            } catch (err) {
                                console.warn("SyntaxError/Error creating FontFace for name:", name, err);
                            }
                        }

                        css += `
                            @font-face {
                                font-family: '${name}';
                                src: url('${url}');
                            }
                        `;
                    }
                }
            }

            registerZipFontAliasesFromLottieTextLayers(lottieData, norm);

            if (fontLoadPromises.length > 0) {
                // Preload fonts in background to avoid blocking the editor page load
                Promise.all(fontLoadPromises).catch(err => {
                    console.warn("Error preloading ZIP fonts in background:", err);
                });
            }

            if (fontItems.length > 0) {
                await loadFontsFromItems(fontItems);
            }

            if (css) {
                _lastZipFontCss = css;
                style.appendChild(document.createTextNode(css));
                document.head.appendChild(style);
            }
        }
    }

    return { lottieData, zipContents, audioUrl };
};

/**
 * Extract editable text and image layers from Lottie JSON, recursively traversing Precomps.
 */
export const extractEditableLayers = (data: LottieJSON | null): EditableLayer[] => {
    const editables: EditableLayer[] = [];
    if (!data || !data.layers) return editables;

    const assetsMap: Record<string, any> = {};
    data.assets?.forEach(a => {
        assetsMap[a.id] = a;
    });

    const traverse = (layers: LottieLayer[], pathPrefix: string) => {
        layers.forEach((layer, index) => {
            // Use array index strictly for ID generation to ensure consistency
            const uniqueId = `${pathPrefix}${index}`;

            // Text Layer (ty = 5)
            if (layer.ty === 5 && layer.t?.d?.k) {
                let textValue = '';
                let lottieFontName: string | undefined;
                const k = layer.t.d.k;

                if (Array.isArray(k) && k.length > 0) {
                    textValue = k[0].s?.t;
                    const ff = k[0].s?.f;
                    if (typeof ff === 'string' && ff.trim()) {
                        lottieFontName = ff.trim();
                    }
                } else if (typeof k === 'object') {
                    // Case 1: Standard keyframe object with 's' (start value)
                    if ((k as any).s?.t) {
                        textValue = (k as any).s.t;
                        const ff = (k as any).s?.f;
                        if (typeof ff === 'string' && ff.trim()) {
                            lottieFontName = ff.trim();
                        }
                    }
                    // Case 2: Static value object
                    else if ((k as any).t && typeof (k as any).t === 'string') {
                        textValue = (k as any).t;
                    }
                }

                if (typeof textValue === 'string') {
                    const textKey = textValue.trim();
                    const nmKey = (layer.nm || '').trim();
                    const templateKeyFromText = /^editable_text_\d+$/.test(textKey) ? textKey : undefined;
                    const templateKeyFromNm = /^editable_text_\d+$/.test(nmKey) ? nmKey : undefined;
                    const templateKey = templateKeyFromText ?? templateKeyFromNm;
                    const cleanedValue = textValue.replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/\\r/g, "\n").replace(/\\n/g, "\n");
                    editables.push({
                        id: uniqueId,
                        name: layer.nm || `Text Layer ${index}`,
                        type: 'text',
                        value: cleanedValue,
                        originalValue: cleanedValue,
                        ...(templateKey ? { templateKey } : {}),
                        ...(lottieFontName ? { lottieFontName } : {})
                    });
                }
            }

            // Image Layer (ty = 2)
            else if (layer.ty === 2 && layer.refId) {
                const asset = assetsMap[layer.refId];
                if (asset) {
                    let val = '';
                    if (asset.p?.startsWith('data:') || asset.p?.startsWith('blob:')) {
                        val = asset.p;
                    } else if (asset.u && asset.p) {
                        val = asset.u + asset.p;
                    } else if (asset.p) {
                        val = asset.p;
                    }
                    const lw =
                        typeof layer.w === "number" && layer.w > 0
                            ? layer.w
                            : typeof asset.w === "number" && asset.w > 0
                                ? asset.w
                                : undefined;
                    const lh =
                        typeof layer.h === "number" && layer.h > 0
                            ? layer.h
                            : typeof asset.h === "number" && asset.h > 0
                                ? asset.h
                                : undefined;
                    editables.push({
                        id: uniqueId,
                        name: layer.nm || `Image Layer ${index}`,
                        type: 'image',
                        value: val,
                        originalValue: val,
                        refId: layer.refId,
                        ...(lw !== undefined && lh !== undefined
                            ? { layerSize: { w: lw, h: lh } }
                            : {}),
                    });
                }
            }

            // Precomp Layer (ty = 0)
            else if (layer.ty === 0 && layer.refId) {
                const asset = assetsMap[layer.refId];
                if (asset && asset.layers) {
                    traverse(asset.layers, `${uniqueId}::${layer.refId}::`);
                }
            }
        });
    };

    traverse(data.layers, '');
    return editables;
};

export function normalizeLineBreaksForLottie(text: string): string {
    return text.replace(/\r\n/g, '\r').replace(/\n/g, '\r');
}

function setKeyframeDocumentText(item: unknown, text: string): void {
    if (!item || typeof item !== "object") return;
    const doc = item as {
        s?: {
            t?: string;
        };
    };
    if (doc.s && typeof doc.s === "object" && typeof doc.s.t === "string") {
        doc.s.t = text;
    }
}

function setLayerTextValue(layer: LottieLayer, text: string): void {
    if (layer.ty !== 5 || !layer.t?.d) return;
    const holder = layer.t.d as { k?: unknown };
    const k = holder.k;
    if (k === undefined || k === null) return;

    if (Array.isArray(k)) {
        for (const item of k) {
            setKeyframeDocumentText(item, text);
        }
        return;
    }

    if (typeof k === "object" && "k" in k) {
        const inner = (k as { k: unknown }).k;
        if (Array.isArray(inner)) {
            for (const item of inner) {
                setKeyframeDocumentText(item, text);
            }
            return;
        }
        if (inner && typeof inner === "object" && !Array.isArray(inner)) {
            const doc = inner as { s?: { t?: string }; t?: string };
            if (doc.s?.t !== undefined) {
                setKeyframeDocumentText(doc, text);
                return;
            }
            if (typeof doc.t === "string") {
                doc.t = text;
            }
            return;
        }
    }

    const ko = k as { s?: { t?: string }; t?: string };
    if (ko.s?.t !== undefined) {
        setKeyframeDocumentText(ko, text);
        return;
    }
    if (typeof ko.t === "string") {
        ko.t = text;
    }
}


export const applyModifications = (
    originalData: LottieJSON | null,
    modifications: EditableLayer[]
): LottieJSON | null => {
    if (!originalData) return null;
    const newData = JSON.parse(JSON.stringify(originalData)) as LottieJSON;

    if (!newData.layers) return newData;

    const assetsMap: Record<string, any> = {};
    newData.assets?.forEach(a => {
        assetsMap[a.id] = a;
    });

    const traverseAndUpdate = (layers: LottieLayer[], pathPrefix: string) => {
        layers.forEach((layer: LottieLayer, index: number) => {
            const uniqueId = `${pathPrefix}${index}`;
            const newLayer = JSON.parse(JSON.stringify(layer)) as LottieLayer;

            const textMod = modifications.find(
                (m) => m.id === uniqueId && m.type === 'text',
            );
            if (textMod && newLayer.ty === 5) {
                let val = textMod.value;

                const fontName = (textMod.lottieFontName || textMod.templateFontFile || "").toLowerCase();
                if (fontName.includes("kap")) {
                    val = uniToKap(val);
                } else if (isKrutiDevFont(textMod.lottieFontName) || isKrutiDevFont(textMod.templateFontFile)) {
                    val = convertUnicodeToKrutiDev(val);
                }

                setLayerTextValue(
                    newLayer,
                    normalizeLineBreaksForLottie(val),
                );
            }

            layers[index] = newLayer;

            const mod = modifications.find(m => m.id === uniqueId);

            if (mod) {
                const hasChanged = mod.value !== mod.originalValue;
                if (hasChanged) {
                    if (mod.type === 'image' && newLayer.ty === 2 && newLayer.refId) {
                        const asset = assetsMap[newLayer.refId];
                        if (asset) {
                            if (mod.value.startsWith('data:') || mod.value.startsWith('blob:')) {
                                asset.u = '';
                                asset.p = mod.value;
                                asset.e = 1;
                            }
                        }
                    }
                }
            }

            if (newLayer.ty === 0 && newLayer.refId) {
                const asset = assetsMap[newLayer.refId];
                if (asset && asset.layers) {
                    traverseAndUpdate(asset.layers, `${uniqueId}::${newLayer.refId}::`);
                }
            }
        });
    };
    traverseAndUpdate(newData.layers, '');

    // Map fonts in Lottie JSON to the CSS font-family/files loaded by the Editor
    if (newData.fonts && newData.fonts.list && Array.isArray(newData.fonts.list)) {
        for (const mod of modifications) {
            if (mod.type === 'text' && (mod.lottieFontName || mod.templateFontFile)) {
                // Check if we have a specific font file/path from the API/Editor for this layer
                const spec = mod.templateFontFile || mod.lottieFontName;
                if (!spec) continue;

                const cssFamily = displayCssFontFamily(spec);
                const publicPath = resolveTemplateFontPublicPath(spec);

                // Only perform name-mangling and re-mapping for KrutiDev/legacy fonts
                // Standard English fonts should remain with original names to avoid breaking system font resolution
                if (cssFamily && (isKrutiDevFont(mod.lottieFontName) || isKrutiDevFont(mod.templateFontFile))) {
                    const fontDef = newData.fonts.list.find((f: any) =>
                        f.fName === mod.lottieFontName || f.fFamily === mod.lottieFontName
                    );
                    if (fontDef) {
                        // Update the font definition so the renderer uses the correct legacy font
                        fontDef.fFamily = cssFamily;
                        if (publicPath) {
                            fontDef.fPath = publicPath;
                            fontDef.origin = 1; // 1 = remote/loaded
                        }
                    }
                }
            }
        }
    }

    if (newData.chars) {
        delete newData.chars;
    }

    return newData;
}
