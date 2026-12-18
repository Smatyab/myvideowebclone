import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  Image as ImageIcon,
  Type,
  Upload,
  Heart,
  SquarePen,
  WandSparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { EditableLayer, ZipEntry } from "@/interface/iLottieJson";
import { ALink, Box, Button, Span, Typography, Ul, Li, Input } from "@/components/ui-elements/index";
import { ImUndo2 } from "react-icons/im";
import { RiDraftFill } from "react-icons/ri";
import {
  ensureTemplateEditorFontLoaded,
  textareaFontStyle,
} from "@/utils/templateEditorFonts";
import { isKrutiDevFont, convertUnicodeToKrutiDev } from "@/utils/unicodeToKrutiDev";
import { hasGujaratiUnicode } from "@/utils/gujToKap";
import { uniToKap } from "@/utils/uni-to-kap";
import ImageCropModal from "@/components/lottie/ImageCropModal";
import type { ImageCropModalVariant } from "@/components/lottie/ImageCropModal";
import { getCaretCoordinates, Coordinates } from "@/utils/caret";
import axios from "axios";

const MAX_IMAGE_UPLOAD_BYTES = 5 * 1024 * 1024;

const IMAGE_EXTENSIONS = new Set([
  "jpg",
  "jpeg",
  "png",
  "gif",
  "webp",
  "bmp",
  "avif",
  "heic",
  "heif",
  "svg",
]);

function isImageFileForReplace(file: File): boolean {
  const mime = (file.type || "").toLowerCase();
  if (mime.startsWith("image/")) return true;
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  return IMAGE_EXTENSIONS.has(ext);
}

function exportMimeTypeForUploadedImage(file: File): "image/jpeg" | "image/png" {
  const t = (file.type || "").toLowerCase();
  if (t === "image/jpeg" || t === "image/jpg") return "image/jpeg";
  return "image/png";
}

const getSmartPlaceholder = (
  name: string | null | undefined,
  langCode?: string
): string => {
  if (!name) {
    if (langCode === "gu") return "અહીં લખો...";
    if (langCode === "hi" || langCode === "mr") return "यहाँ लिखें...";
    return "Type here...";
  }
  const lower = name.toLowerCase();

  if (langCode === "gu") {
    if (lower.includes("bride")) return "દા.ત. અંકિતા";
    if (lower.includes("groom")) return "દા.ત. હિરેન";
    if (lower.includes("date")) return "દા.ત. ૧૨ ડિસેમ્બર ૨૦૨૬";
    if (lower.includes("time")) return "દા.ત. બપોરે ૧૨:૦૦ કલાકે";
    if (
      lower.includes("venue") ||
      lower.includes("place") ||
      lower.includes("location") ||
      lower.includes("address") ||
      lower.includes("સ્થળ")
    ) {
      return "દા.ત. સ્થળ વિગત, સરનામું...";
    }
    if (lower.includes("function") || lower.includes("event")) return "દા.ત. ચાંદલા વિધિ / સગાઈ પ્રસંગ";
    if (lower.includes("name")) return "દા.ત. નામ લખો";
    return "અહીં લખો...";
  }

  if (langCode === "hi" || langCode === "mr") {
    if (lower.includes("bride")) return "जैसे: पूजा";
    if (lower.includes("groom")) return "जैसे: राहुल";
    if (lower.includes("date")) return "जैसे: १२ दिसंबर २०२६";
    if (lower.includes("time")) return "जैसे: दोपहर १२:०० बजे";
    if (
      lower.includes("venue") ||
      lower.includes("place") ||
      lower.includes("location") ||
      lower.includes("address")
    ) {
      return "जैसे: स्थान एवं पता...";
    }
    if (lower.includes("function") || lower.includes("event")) return "जैसे: शुभ विवाह / सगाई";
    if (lower.includes("name")) return "जैसे: नाम लिखें";
    return "यहाँ लिखें...";
  }

  if (lower.includes("date")) return "e.g. 12 December 2026";
  if (lower.includes("time")) return "e.g. 12:00 PM";
  if (
    lower.includes("venue") ||
    lower.includes("place") ||
    lower.includes("location") ||
    lower.includes("address")
  ) {
    return "e.g. Grand Palace, Jaipur";
  }
  if (lower.includes("bride")) return "e.g. Yuvika";
  if (lower.includes("groom")) return "e.g. Yuvraj";
  if (lower.includes("name")) return "e.g. Rohan";
  if (
    lower.includes("message") ||
    lower.includes("text") ||
    lower.includes("quote") ||
    lower.includes("invitation")
  ) {
    return "Together with our families, we invite you to celebrate...";
  }
  return "Type here...";
};

const getEditorFontSpec = (layer: EditableLayer): string | undefined =>
  layer.templateFontFile?.trim() || layer.lottieFontName?.trim() || undefined;

const isLegacyRegionalFont = (fontSpec?: string, value?: string): boolean => {
  if (!fontSpec || !value) return false;
  if (!isKrutiDevFont(fontSpec)) return false;
  return (
    /[^\u0000-\u007F]/.test(value) ||
    value.includes("zL") ||
    value.includes("FF ") ||
    value.includes("\\\\") ||
    value.includes("\\") ||
    value.includes("vkea")
  );
};

interface EditorPanelProps {
  layers: EditableLayer[];
  isEditableTextV2?: boolean;
  replaceableImageRefIds?: string[];
  onLayerUpdate: (id: string, newValue: string) => void;
  onExport: () => void;
  isFileLoaded: boolean;
  onExportVideo: () => Promise<void>;
  exportProgress?: number;
  onFileUpload?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  zipContents?: ZipEntry[] | null;
  isLoading?: boolean;
  loadError?: string | null;
  onRetryLoad?: () => void;
  onSaveDraft?: () => void | Promise<void>;
}

const EditorPanel: React.FC<EditorPanelProps> = ({
  layers,
  isEditableTextV2 = false,
  replaceableImageRefIds,
  onLayerUpdate,
  onExport,
  isFileLoaded,
  onFileUpload,
  onExportVideo,
  exportProgress = 0,
  isLoading = false,
  loadError = null,
  onRetryLoad,
  onSaveDraft,
}) => {
  const [activeTab, setActiveTab] = useState<"text" | "image">("text");
  const [originalImages, setOriginalImages] = useState<Record<string, string>>(
    {},
  );
  const [fontLoadEpoch, setFontLoadEpoch] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [activePageKey, setActivePageKey] = useState<string | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    setIsMobile(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const getFieldKey = (layer: EditableLayer): string =>
    layer.pageKey ? `${layer.pageKey}::${layer.id}` : layer.id;

  // Suggestion/Translation State
  const [activeLayerId, setActiveLayerId] = useState<string | null>(null);
  const [suggestionInputValue, setSuggestionInputValue] = useState<string>("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState<number>(0);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const [caretPosition, setCaretPosition] = useState<Coordinates>({ top: 0, left: 0, height: 0 });
  const [selection, setSelection] = useState<{ start: number; end: number }>({ start: 0, end: 0 });

  const suggestionInputRef = useRef<HTMLInputElement | null>(null);
  const pageTabsRef = useRef<HTMLDivElement | null>(null);
  const [pageTabScroll, setPageTabScroll] = useState({ left: false, right: false });
  const textareaRefs = useRef<Record<string, HTMLTextAreaElement | null>>({});
  const suggestionItemRefs = useRef<Record<number, HTMLLIElement | null>>({});

  const resizeTextarea = (target: HTMLTextAreaElement) => {
    target.style.height = "auto";
    const borderY = target.offsetHeight - target.clientHeight;
    target.style.height = `${Math.max(48, target.scrollHeight + borderY)}px`;
  };

  const focusActiveTextarea = (cursorPosition?: number, layerId?: string) => {
    const targetId = layerId || activeLayerId;
    if (!targetId) return;
    const inputTextEle = textareaRefs.current[targetId];
    if (inputTextEle) {
      const applyFocusAndCursor = () => {
        inputTextEle.focus();
        if (cursorPosition !== undefined) {
          inputTextEle.setSelectionRange(cursorPosition, cursorPosition);
        }
        resizeTextarea(inputTextEle);
      };

      applyFocusAndCursor();
      requestAnimationFrame(() => {
        applyFocusAndCursor();
      });
      setTimeout(() => {
        applyFocusAndCursor();
      }, 50);
    }
  };

  const getLanguageForFont = (spec?: string): string => {
    if (!spec) return "hi";
    const s = spec.toLowerCase();
    if (s.includes("kap") || s.includes("guj") || s.includes("gujar")) return "gu";
    if (s.includes("devanagari") || s.includes("mr") || s.includes("marathi")) return "mr";
    return "hi";
  };

  const updateCaretPosition = (element: HTMLTextAreaElement) => {
    const clientRect = element.getBoundingClientRect();
    const coordinates = getCaretCoordinates(element, element.selectionEnd);
    setCaretPosition({
      left: clientRect.x + coordinates.left,
      top: clientRect.y + coordinates.top + coordinates.height,
      height: coordinates.height,
    });
  };

  const scrollToLayerTop = (layerId: string | null) => {
    if (!layerId) return;
    const container =
      document.getElementById(`layer-container-${layerId}`) ||
      textareaRefs.current[layerId];
    if (container) {
      container.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleInputChangeText = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
    layerId: string,
    currentValue: string,
    overrideInputChar?: string,
    overrideSelectionStart?: number
  ) => {
    const value = e.target.value;
    let inputChar = overrideInputChar || "";
    if (!inputChar) {
      if (e.nativeEvent instanceof InputEvent && e.nativeEvent.inputType === "insertFromPaste") {
        inputChar = value;
      } else {
        for (let i = 0; i < value.length; i++) {
          if (value[i] !== currentValue[i]) {
            inputChar = value[i];
            break;
          }
        }
      }
    }

    if (inputChar.includes("\n") || inputChar.includes("\r")) {
      return;
    }

    const selStart =
      overrideSelectionStart !== undefined
        ? overrideSelectionStart
        : Math.max(0, (e.target.selectionStart ?? 0) - inputChar.length);
    const selEnd =
      overrideSelectionStart !== undefined
        ? overrideSelectionStart
        : (e.target.selectionEnd ?? 0);

    setActiveLayerId(layerId);
    setSuggestionInputValue(inputChar);
    setSelectedSuggestionIndex(0);
    setSelection({
      start: selStart,
      end: selEnd,
    });

    updateCaretPosition(e.target);

    setShowSuggestions(true);
    scrollToLayerTop(layerId);
  };

  // Returns true if the font is KAP024 (Gujarati legacy encoding)
  const isKapFont = (fontSpec: string): boolean =>
    fontSpec.toLowerCase().includes("kap");

  // Returns true if text contains Devanagari Unicode (Hindi/Marathi, U+0900–U+097F)
  const hasDevanagariUnicode = (text: string): boolean =>
    /[\u0900-\u097F]/.test(text);

  const handleSuggestionClick = (clickedIndex?: number) => {
    if (!activeLayerId) return;
    const targetLayerId = activeLayerId;
    const inputTextEle = textareaRefs.current[targetLayerId];
    if (inputTextEle) {
      const textVal = inputTextEle.value;
      const start = selection.start;
      const end = selection.end;

      const resolvedIndex = clickedIndex !== undefined ? clickedIndex : selectedSuggestionIndex;
      let suggestedWord = suggestions[resolvedIndex] || suggestionInputValue;

      const activeLayer = layers.find((l) => getFieldKey(l) === targetLayerId);
      const fontSpec = activeLayer ? getEditorFontSpec(activeLayer) : undefined;
      if (fontSpec && isKrutiDevFont(fontSpec)) {
        if (hasGujaratiUnicode(suggestedWord)) {
          suggestedWord = uniToKap(suggestedWord);
        } else if (hasDevanagariUnicode(suggestedWord)) {
          suggestedWord = convertUnicodeToKrutiDev(suggestedWord);
        }
      }

      const prefix = textVal.slice(0, start);
      const suffix = textVal.slice(end);
      const newValue = prefix + suggestedWord + " " + suffix;

      onLayerUpdate(activeLayer ? activeLayer.id : targetLayerId, newValue);

      const newCursorPosition = start + suggestedWord.length + 1;

      focusActiveTextarea(newCursorPosition, targetLayerId);

      setShowSuggestions(false);
      setSuggestions([]);
      setSuggestionInputValue("");
      setActiveLayerId(null);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedSuggestionIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedSuggestionIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    }

    if ((event.key === " " || event.key === "Enter") && suggestions.length > 0) {
      event.preventDefault();
      handleSuggestionClick();
    }

    if (event.key === "Escape") {
      const targetLayerId = activeLayerId;
      focusActiveTextarea(undefined, targetLayerId || undefined);
      setShowSuggestions(false);
      setSuggestions([]);
      setSuggestionInputValue("");
      setActiveLayerId(null);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSuggestionInputValue(value);

    if (value === "") {
      const targetLayerId = activeLayerId;
      focusActiveTextarea(undefined, targetLayerId || undefined);
      setShowSuggestions(false);
    }
  };

  const renderSuggestionBox = (isMobileVersion: boolean) => {
    if (!showSuggestions) return null;
    return (
      <Box
        className={isMobileVersion ? "mt-2 border border-slate-200 rounded-xl bg-white shadow-2xl absolute left-0 right-0 z-50 py-1.5" : "w-[200px] mt-2 border border-slate-200 rounded-xl bg-white shadow-2xl fixed py-1.5"}
        style={isMobileVersion ? { top: "100%" } : {
          zIndex: 9999,
          top: `${caretPosition.top}px`,
          left: `${Math.min(caretPosition.left, typeof window !== "undefined" ? window.innerWidth - 220 : caretPosition.left)}px`,
        }}
      >
        <Input
          onKeyDown={handleKeyDown}
          ref={suggestionInputRef}
          value={suggestionInputValue}
          onChange={handleInputChange}
          autoComplete="off"
          placeholder="Type word..."
          className="w-[calc(100%-12px)] mx-1.5 mb-1.5 border border-slate-200 rounded-lg py-1.5 px-3.5 focus:outline-none focus:border-rose-500 text-slate-800 text-sm bg-slate-50"
        />
        <Ul className="max-h-[130px] overflow-y-auto custom-scrollbar list-none p-0 m-0">
          {suggestions.map((item, index) => (
            <Li
              key={`${item}-${index}`}
              ref={(el) => {
                suggestionItemRefs.current[index] = el;
              }}
              className={`px-4 py-2 text-sm cursor-pointer transition-colors ${index === selectedSuggestionIndex
                ? "bg-rose-50 text-rose-600 font-medium"
                : "text-slate-700 hover:bg-slate-50"
                }`}
              onMouseEnter={() => setSelectedSuggestionIndex(index)}
              onTouchStart={() => setSelectedSuggestionIndex(index)}
              onClick={() => handleSuggestionClick(index)}
            >
              {item}
            </Li>
          ))}
        </Ul>
      </Box>
    );
  };

  useEffect(() => {
    if (showSuggestions && selectedSuggestionIndex >= 0) {
      const selectedItem = suggestionItemRefs.current[selectedSuggestionIndex];
      if (selectedItem) {
        selectedItem.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }
  }, [selectedSuggestionIndex, showSuggestions]);

  useEffect(() => {
    if (showSuggestions && suggestionInputRef.current) {
      suggestionInputRef.current.focus();
    }
    if (showSuggestions && activeLayerId) {
      scrollToLayerTop(activeLayerId);
      const timer1 = setTimeout(() => scrollToLayerTop(activeLayerId), 150);
      const timer2 = setTimeout(() => scrollToLayerTop(activeLayerId), 350);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [showSuggestions, activeLayerId]);

  useEffect(() => {
    if (!showSuggestions) return;

    const handleOutsideClickOrScroll = (event: Event) => {
      if (event.type === "scroll") {
        if (!isMobile) {
          const target = event.target as HTMLElement | null;
          const suggestionBox = suggestionInputRef.current?.parentElement;
          if (suggestionBox && target && suggestionBox.contains(target)) {
            return;
          }
          setShowSuggestions(false);
          setSuggestions([]);
          setSuggestionInputValue("");
          setActiveLayerId(null);
        }
        return;
      }

      const target = event.target as HTMLElement | null;
      if (!target) return;

      let clickedInsideActiveInput = false;
      if (activeLayerId) {
        const activeTextarea = textareaRefs.current[activeLayerId];
        if (activeTextarea && activeTextarea.contains(target)) {
          clickedInsideActiveInput = true;
        }
      }

      const clickedInsideSuggestionBox = suggestionInputRef.current?.parentElement?.contains(target);

      if (!clickedInsideActiveInput && !clickedInsideSuggestionBox) {
        setShowSuggestions(false);
        setSuggestions([]);
        setSuggestionInputValue("");
        setActiveLayerId(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClickOrScroll, true);
    document.addEventListener("touchstart", handleOutsideClickOrScroll, true);
    window.addEventListener("scroll", handleOutsideClickOrScroll, true);

    const editorScrollContainer = document.querySelector(".lg\\:overflow-y-auto");
    if (editorScrollContainer) {
      editorScrollContainer.addEventListener("scroll", handleOutsideClickOrScroll, true);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClickOrScroll, true);
      document.removeEventListener("touchstart", handleOutsideClickOrScroll, true);
      window.removeEventListener("scroll", handleOutsideClickOrScroll, true);
      if (editorScrollContainer) {
        editorScrollContainer.removeEventListener("scroll", handleOutsideClickOrScroll, true);
      }
    };
  }, [showSuggestions, activeLayerId, isMobile]);

  const suggestionCacheRef = useRef<Map<string, string[]>>(new Map());

  useEffect(() => {
    const trimmedInput = suggestionInputValue.trim();
    if (!trimmedInput || !activeLayerId) {
      setSuggestions([]);
      return;
    }

    const activeLayer = layers.find((l) => getFieldKey(l) === activeLayerId);
    const spec = activeLayer ? getEditorFontSpec(activeLayer) : undefined;
    const langCode = getLanguageForFont(spec);
    const cacheKey = `${langCode}:${trimmedInput.toLowerCase()}`;

    if (suggestionCacheRef.current.has(cacheKey)) {
      setSuggestions(suggestionCacheRef.current.get(cacheKey)!);
      return;
    }

    const controller = new AbortController();
    const url = `https://inputtools.google.com/request?text=${encodeURIComponent(
      trimmedInput
    )}&itc=${langCode}-t-i0-und&num=5&cp=0&cs=1&ie=utf-8&oe=utf-8`;

    axios
      .get(url, { signal: controller.signal })
      .then((response) => {
        if (
          response.data &&
          response.data.length > 1 &&
          response.data[1].length > 0 &&
          response.data[1][0].length > 0
        ) {
          const fetched = response.data[1][0][1] as string[];
          const resultList = Array.from(
            new Set([fetched, trimmedInput].flat())
          );
          suggestionCacheRef.current.set(cacheKey, resultList);
          setSuggestions(resultList);
        } else {
          const fallback = [trimmedInput];
          suggestionCacheRef.current.set(cacheKey, fallback);
          setSuggestions(fallback);
        }
      })
      .catch((error) => {
        if (!axios.isCancel(error)) {
          console.error("Google Input Tools API error:", error);
        }
      });

    return () => {
      controller.abort();
    };
  }, [suggestionInputValue, activeLayerId, layers]);

  const [cropSession, setCropSession] = useState<{
    layerId: string;
    url: string;
    variant: ImageCropModalVariant;
    aspectRatio: number;
    outputSize?: { w: number; h: number };
    exportMimeType: "image/jpeg" | "image/png";
  } | null>(null);
  const cropBlobUrlRef = useRef<string | null>(null);

  const revokeCropBlobUrl = () => {
    if (cropBlobUrlRef.current) {
      URL.revokeObjectURL(cropBlobUrlRef.current);
      cropBlobUrlRef.current = null;
    }
  };

  useEffect(() => {
    return () => revokeCropBlobUrl();
  }, []);

  const normImgId = (id: string): string =>
    id.match(/(\d+)$/)?.[1] ?? id.toLowerCase();

  const canReplaceImage = (layer: EditableLayer) => {
    if (layer.type !== "image") return false;
    if (replaceableImageRefIds === undefined) return true;
    const refId = layer.refId;
    if (!refId) return false;
    const normRef = normImgId(refId);
    return replaceableImageRefIds.some((key) => normImgId(key) === normRef);
  };


  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    layerId: string,
  ) => {
    const targetLayer = layers.find((l) => l.id === layerId);
    if (targetLayer?.type === "image" && !canReplaceImage(targetLayer)) {
      e.target.value = "";
      return;
    }
    const file = e.target.files?.[0];
    if (file) {
      if (!isImageFileForReplace(file)) {
        toast.error(
          "Only image files are allowed (JPG, PNG, GIF, WebP, etc.). PDF and other file types cannot be used.",
        );
        e.target.value = "";
        return;
      }
      if (file.size > MAX_IMAGE_UPLOAD_BYTES) {
        toast.error(
          "Image size must be 5 MB or less. Please use a smaller or compressed image.",
        );
        e.target.value = "";
        return;
      }
      revokeCropBlobUrl();
      const url = URL.createObjectURL(file);
      cropBlobUrlRef.current = url;

      const imgLayer =
        targetLayer?.type === "image" ? targetLayer : undefined;
      const cover = imgLayer?.imageCoverShape;
      const ls = imgLayer?.layerSize;
      const exportMimeType = exportMimeTypeForUploadedImage(file);
      if (cover === "ellipse" && ls && ls.w > 0 && ls.h > 0) {
        setCropSession({
          layerId,
          url,
          variant: "oval",
          aspectRatio: ls.w / ls.h,
          outputSize: { w: ls.w, h: ls.h },
          exportMimeType,
        });
      } else if (cover === "rect" && ls && ls.w > 0 && ls.h > 0) {
        setCropSession({
          layerId,
          url,
          variant: "rect",
          aspectRatio: ls.w / ls.h,
          outputSize: { w: ls.w, h: ls.h },
          exportMimeType,
        });
      } else {
        setCropSession({
          layerId,
          url,
          variant: "circle",
          aspectRatio: 1,
          exportMimeType,
        });
      }
      e.target.value = "";
    }
  };

  const closeCropModal = () => {
    revokeCropBlobUrl();
    setCropSession(null);
  };

  const applyCroppedImage = async (layerId: string, dataUrl: string) => {
    setOriginalImages((prev) => {
      if (!prev[layerId]) {
        const currentLayer = layers.find((l) => l.id === layerId);
        return {
          ...prev,
          [layerId]: currentLayer?.value || "",
        };
      }
      return prev;
    });
    onLayerUpdate(layerId, dataUrl);
    closeCropModal();
  };
  const [isExportingVideo, setIsExportingVideo] = useState(false);

  const handleVideoExportClick = async () => {
    if (isExportingVideo) return;
    setIsExportingVideo(true);
    try {
      await onExportVideo();
    } catch (e) {
      // console.error(e);
      alert("Failed to export video.");
    } finally {
      setIsExportingVideo(false);
    }
  };

  const textLayers = layers.filter((l) => l.type === "text");
  const imageLayers = layers.filter((l) => l.type === "image");
  const hasImages = imageLayers.length > 0;

  const isRegionalTextLayer = (layer: EditableLayer): boolean => {
    const spec = getEditorFontSpec(layer);
    return (
      layer.type === "text" &&
      (layer.value.trim() === "-"
        ? false
        : /[\u0900-\u0D7F]/.test(layer.value) ||
        Boolean(spec && isKrutiDevFont(spec)))
    );
  };

  useEffect(() => {
    const specs = new Set<string>();
    for (const l of layers) {
      if (l.type !== "text") continue;
      const s = getEditorFontSpec(l);
      if (s) specs.add(s);
    }
    if (specs.size === 0) return;

    let cancelled = false;
    void (async () => {
      for (const spec of specs) {
        try {
          await ensureTemplateEditorFontLoaded(spec);
        } catch {
          /* FontFace may still fall back to <style> in util */
        }
      }
      try {
        await document.fonts.ready;
      } catch {
        /* ignore */
      }
      if (!cancelled) setFontLoadEpoch((n) => n + 1);
    })();

    return () => {
      cancelled = true;
    };
  }, [layers]);

  // Initialize textarea heights for all screen sizes and dynamic window resize
  useEffect(() => {
    const initHeights = () => {
      const textareas = document.querySelectorAll('textarea[data-auto-expand]');
      textareas.forEach((textarea) => {
        resizeTextarea(textarea as HTMLTextAreaElement);
      });
    };
    initHeights();
    const rafId = requestAnimationFrame(initHeights);
    const timerId = setTimeout(initHeights, 100);
    window.addEventListener('resize', initHeights);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      window.removeEventListener('resize', initHeights);
    };
  }, [layers, activeTab, fontLoadEpoch, isFileLoaded, isMobile, activePageKey]);

  const updatePageTabScroll = () => {
    const el = pageTabsRef.current;
    if (!el) return;
    setPageTabScroll({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    updatePageTabScroll();
    const rafId = requestAnimationFrame(updatePageTabScroll);
    window.addEventListener("resize", updatePageTabScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updatePageTabScroll);
    };
  }, [layers, activeTab, isFileLoaded, isMobile]);
  if (!isFileLoaded) {
    if (loadError && !isLoading) {
      return (
        <Box className="w-full h-full flex items-center justify-center bg-white border border-[#E5E7EB] rounded-2xl px-6">
          <Box className="flex flex-col items-center justify-center gap-4 py-14 text-center max-w-sm">
            <Typography className="text-sm font-medium text-slate-600">
              {loadError}
            </Typography>
            {onRetryLoad && (
              <Button
                type="button"
                onClick={onRetryLoad}
                className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg_linear shadow-sm hover:opacity-95 transition"
              >
                Retry
              </Button>
            )}
          </Box>
        </Box>
      );
    }

    return (
      <Box className="w-full h-full flex items-center justify-center bg-white border border-[#E5E7EB] rounded-2xl">
        <Box className="flex flex-col items-center justify-center gap-6 py-16">
          <Box className="relative flex items-center justify-center">
            <Box
              className="absolute h-28 w-28 rounded-full 
                          border-2 border-rose-200 
                          animate-pulse"
            />

            <Box
              className="absolute h-24 w-24 rounded-full 
                          border-2 border-dashed border-rose-300 
                          animate-spin"
              style={{ animationDuration: "4s" }}
            />
            <svg
              className="h-20 w-20 animate-spin"
              viewBox="0 0 80 80"
              fill="none"
              style={{ animationDuration: "2s" }}
            >
              <circle
                cx="40"
                cy="40"
                r="34"
                stroke="#f9a8d4"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="120 100"
                opacity="0.5"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                stroke="#f43f5e"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="60 160"
              />
            </svg>
            <Box className="absolute animate-pulse">
              <Heart className="h-7 w-7 text-rose-700 fill-rose-700" />
            </Box>
          </Box>
          <Box className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <Box
                key={i}
                className="h-2 w-2 rounded-full bg-rose-500 animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </Box>
          <Typography className="text-sm font-medium tracking-wide text-gray-500">
            Loading your invitation…
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box className="lg:bg-[#F2F4F7] lg:rounded-3xl lg:p-3 lg:border lg:border-[#E5E7EB] bg-transparent p-0 border-none">
      {cropSession ? (
        <ImageCropModal
          imageSrc={cropSession.url}
          title="Adjust Photo"
          variant={cropSession.variant}
          aspectRatio={cropSession.aspectRatio}
          outputSize={cropSession.outputSize}
          exportMimeType={cropSession.exportMimeType}
          onCancel={closeCropModal}
          onComplete={(dataUrl) => applyCroppedImage(cropSession.layerId, dataUrl)}
        />
      ) : null}

      {showConfirmModal && (
        <Box className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <Box className="fixed inset-0" onClick={() => setShowConfirmModal(false)} />

          <Box className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200">
            <Box className="h-1.5 w-full bg_linear" />

            <Button
              onClick={() => setShowConfirmModal(false)}
              className="absolute top-4 right-4 h-7 w-7 rounded-full bg-slate-500 hover:bg-slate-600 text-white flex items-center justify-center transition-colors shadow-sm"
              aria-label="Close modal"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </Button>

            <Box className="p-4">
              {/* Content */}
              <Box className="flex items-start gap-4 mt-1">
                <Box className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-50 shadow-inner">
                  <RiDraftFill size={22} className="text-rose-500" />
                </Box>

                <Box className="flex-1 text-left">
                  <Typography
                    variant="h3"
                    className="text-lg font-bold text-slate-900 leading-tight"
                  >
                    Save Draft
                  </Typography>

                  <Typography className="mt-1.5 text-sm leading-relaxed text-slate-500">
                    Save your progress now and continue editing anytime from your profile.
                  </Typography>
                </Box>
              </Box>

              <Box className="my-3 h-px w-full bg-slate-100" />

              <Box className="flex gap-3">
                <Button
                  onClick={() => setShowConfirmModal(false)}
                  className="h-12 flex-1 rounded-2xl border border-slate-200 bg-white font-bold text-slate-600 hover:bg-slate-50 transition-colors text-sm"
                >
                  Cancel
                </Button>

                <Button
                  onClick={async () => {
                    setShowConfirmModal(false);
                    if (onSaveDraft) {
                      await onSaveDraft();
                    }
                  }}
                  className="h-12 flex-1 rounded-2xl bg_linear font-bold text-white shadow-[0_4px_12px_rgba(244,63,94,0.25)] hover:shadow-[0_6px_16px_rgba(244,63,94,0.35)] transition-all text-sm"
                >
                  Save Draft
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      )}

      <Box className="bg-transparent lg:bg-white rounded-2xl border-none shadow-none lg:shadow-sm lg:max-h-120 lg:overflow-y-auto lg:custom-scrollbar">
        <Box className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-gray-100">
          <Box className="flex px-0 py-2 sm:py-2 sm:pl-3 sm:pr-2">
            <Box className="flex flex-1 items-center gap-1 lg:gap-0 bg-gray-100/80 rounded-full p-1">
              <Button
                onClick={() => setActiveTab("text")}
                className={`flex-1 py-2 lg:py-3 rounded-full text-sm sm:text-base font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 whitespace-nowrap
                               ${activeTab === "text"
                    ? "bg_linear text-white shadow-[0_4px_12px_rgba(244,63,94,0.25)]"
                    : "bg-transparent text-slate-900 lg:hover:bg-white/60"
                  }`}
              >
                <Type size={15} className="hidden sm:block" /> Edit Your Details
              </Button>

              {hasImages && (
                <>
                  <span className="block lg:hidden w-px h-5 bg-gray-300 mx-1 shrink-0" />

                  <Button
                    onClick={() => setActiveTab("image")}
                    className={`flex-1 py-2 lg:py-3 rounded-full text-sm sm:text-base font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 whitespace-nowrap
                                  ${activeTab === "image"
                        ? "bg_linear text-white shadow-[0_4px_12px_rgba(244,63,94,0.25)]"
                        : "bg-transparent text-slate-900 lg:hover:bg-white/60"
                      }`}
                  >
                    <ImageIcon size={15} className="hidden sm:block" />
                    {imageLayers?.length > 1 ? "Change Images" : "Change Image"}
                  </Button>
                </>
              )}
              <Box className="flex sm:hidden items-center ml-auto pl-1 border-l border-gray-300">
                <Button
                  onClick={() => setShowConfirmModal(true)}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white rounded-full bg_linear shadow-sm"
                  aria-label="Save Draft"
                >
                  Save
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Content */}
        <Box className="flex-1 px-1 lg:pl-3 lg:pr-2 pb-4 pt-3 space-y-3.5">
          {activeTab === "text" && textLayers.length === 0 && (
            <Box className="text-center text-slate-400 py-10">
              No text layers found.
            </Box>
          )}

          {activeTab === "image" && imageLayers.length === 0 && (
            <Box className="text-center text-slate-400 py-10">
              No image assets found.
            </Box>
          )}

          {(activeTab === "text" ? textLayers : imageLayers).length > 0 && (() => {
            const renderLayerField = (layer: EditableLayer, index: number) => {
              const fieldKey = getFieldKey(layer);
              const cleanLabel = layer.type === "image"
                ? (imageLayers.length > 1 ? `Photo ${index + 1}` : "Photo")
                : (layer.name || "")
                  .replace(/_/g, " ")
                  .replace(/\b(layer|text)\b/gi, "")
                  .trim();

              return (
                <Box
                  key={fieldKey}
                  id={`layer-container-${fieldKey}`}
                  className="space-y-1 scroll-mt-24 lg:scroll-mt-4"
                >
                  <Box className="flex items-center justify-between gap-2">
                    <label className="min-w-0 truncate text-sm font-bold uppercase tracking-wider text-slate-700">
                      {cleanLabel}
                    </label>
                    {layer.type === "image" && canReplaceImage(layer) && (
                      <Box className="flex items-center gap-2.5 md:hidden">
                        <label
                          htmlFor={`replace-image-${layer.id}`}
                          className="flex shrink-0 cursor-pointer items-center gap-1 text-pink-600 duration-200"
                          aria-label="Replace image"
                        >
                          <SquarePen size={14} strokeWidth={2.25} aria-hidden />
                          <Span className="text-[10px] font-bold uppercase tracking-wide">
                            Replace
                          </Span>
                        </label>
                        <Span className="text-slate-300 text-[10px] font-bold">|</Span>
                        <ALink
                          href="https://www.craftyartapp.com/caricature-maker"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex shrink-0 items-center gap-1 text-rose-600 duration-200"
                          aria-label="Generate Your Own Caricature"
                        >
                          <WandSparkles size={13} className="animate-pulse" />
                          <Span className="text-[10px] font-bold uppercase tracking-wide">
                            Generate Your Own Caricature
                          </Span>
                        </ALink>
                      </Box>
                    )}
                  </Box>

                  {layer.type === "text" ? (
                    <Box className={`relative group/input ${activeLayerId === fieldKey ? "z-20" : "z-10"}`}>
                      <textarea
                        ref={(el) => {
                          textareaRefs.current[fieldKey] = el;
                        }}
                        id={`textarea-${fieldKey}`}
                        value={layer.value}
                        onChange={(e) => {
                          const newValue = e.target.value;
                          const oldValue = layer.value;

                          if (isRegionalTextLayer(layer) && newValue.length > oldValue.length) {
                            const selStart = e.target.selectionStart;
                            const cursorBefore = Math.max(
                              0,
                              (selStart ?? newValue.length) - (newValue.length - oldValue.length)
                            );
                            const addedChar = newValue.slice(
                              cursorBefore,
                              selStart ?? newValue.length
                            );

                            if (addedChar === " " || addedChar === "\n" || addedChar === "\r") {
                              onLayerUpdate(layer.id, newValue);
                            } else {
                              handleInputChangeText(e, fieldKey, oldValue, addedChar, cursorBefore);
                            }
                          } else {
                            onLayerUpdate(layer.id, newValue);
                          }
                        }}
                        onSelect={(e) => {
                          setSelection({
                            start: e.currentTarget.selectionStart,
                            end: e.currentTarget.selectionEnd,
                          });
                        }}
                        onFocus={(e) => {
                          setActiveLayerId(fieldKey);
                          setSelection({
                            start: e.currentTarget.selectionStart,
                            end: e.currentTarget.selectionEnd,
                          });
                          if (isMobile || isRegionalTextLayer(layer)) {
                            scrollToLayerTop(fieldKey);
                          }
                        }}
                        placeholder={getSmartPlaceholder(
                          layer.name,
                          getLanguageForFont(getEditorFontSpec(layer))
                        )}
                        className="w-full min-h-[48px] bg-[#F8FAFC] focus:bg-white border border-slate-300 hover:border-slate-400 focus:border-rose-500 rounded-xl pl-4 pr-11 py-3 text-slate-800 text-base lg:text-[15px] leading-relaxed focus:ring-4 focus:ring-rose-500/10 transition-[border-color,background-color,box-shadow] outline-none resize-none overflow-hidden lg:shadow-inner"
                        style={
                          (() => {
                            const spec = getEditorFontSpec(layer);
                            return spec &&
                              (isRegionalTextLayer(layer) ||
                                isLegacyRegionalFont(spec, layer.value))
                              ? textareaFontStyle(spec)
                              : undefined;
                          })()
                        }
                        data-auto-expand="true"
                        rows={1}
                        spellCheck={false}
                        onInput={(e) => {
                          const target = e.target as HTMLTextAreaElement;
                          requestAnimationFrame(() => {
                            resizeTextarea(target);
                          });
                        }}
                      />
                      <Box className="absolute right-3.5 top-3.5 text-slate-400 group-hover/input:text-slate-500 group-focus-within/input:text-rose-500 transition-colors pointer-events-none">
                        <SquarePen size={14} />
                      </Box>

                      {isMobile && activeLayerId === fieldKey && renderSuggestionBox(true)}
                    </Box>
                  ) : (
                    <Box className="space-y-2">
                      {canReplaceImage(layer) && (
                        <input
                          id={`replace-image-${layer.id}`}
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, layer.id)}
                        />
                      )}
                      <Box
                        className={`w-full h-28 bg-white border border-slate-200 hover:border-slate-300 rounded-xl flex items-center justify-center overflow-hidden relative ${canReplaceImage(layer) ? "group cursor-pointer" : ""
                          }`}
                      >
                        <img
                          src={layer.value}
                          alt={cleanLabel}
                          className="max-w-full max-h-full object-contain"
                        />
                        {canReplaceImage(layer) && (
                          <Box
                            className="pointer-events-none absolute inset-0 hidden items-center justify-center gap-3 bg-black/40 opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100 md:flex"
                          >
                            <label
                              htmlFor={`replace-image-${layer.id}`}
                              className="flex cursor-pointer items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-indigo-700 active:scale-95 transition-all"
                            >
                              <Upload size={12} aria-hidden /> Replace
                            </label>
                            <ALink
                              href="https://www.craftyartapp.com/caricature-maker"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-indigo-700 active:scale-95 transition-all"
                            >
                              <WandSparkles size={14} className="animate-pulse" /> Generate Your Own Caricature
                            </ALink>
                          </Box>
                        )}
                      </Box>

                      {canReplaceImage(layer) &&
                        originalImages[layer.id] &&
                        layer.value !== originalImages[layer.id] && (
                          <Box className="relative group inline-flex items-center mt-1 px-1">
                            <Button
                              onClick={() =>
                                onLayerUpdate(layer.id, originalImages[layer.id])
                              }
                              className="p-2 text-red-500 hover:bg-red-50 rounded-full transition"
                            >
                              <ImUndo2 size={16} />
                            </Button>
                            <Span
                              className="absolute -top-6 left-6/3 -translate-x-1/2 whitespace-nowrap text-xs bg-gray-900 text-white px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition pointer-events-none"
                            >
                              Restore Original
                            </Span>
                          </Box>
                        )}
                    </Box>
                  )}
                </Box>
              );
            };

            const showPageSections =
              activeTab === "text" &&
              (isEditableTextV2 || textLayers.some((l) => Boolean(l.pageKey)));

            if (!showPageSections) {
              return (activeTab === "text" ? textLayers : imageLayers).map(
                renderLayerField,
              );
            }

            const pageGroups: Array<{
              pageKey: string;
              pageLabel: string;
              layers: EditableLayer[];
            }> = [];
            const groupMap = new Map<
              string,
              { pageKey: string; pageLabel: string; layers: EditableLayer[] }
            >();

            for (const layer of textLayers) {
              const pageKey = layer.pageKey || "__other__";
              const pageLabel = layer.pageLabel || "Other Details";
              let group = groupMap.get(pageKey);
              if (!group) {
                group = { pageKey, pageLabel, layers: [] };
                groupMap.set(pageKey, group);
                pageGroups.push(group);
              }
              group.layers.push(layer);
            }

            const resolvedActivePageKey =
              activePageKey && groupMap.has(activePageKey)
                ? activePageKey
                : (pageGroups[0]?.pageKey ?? null);

            const activeGroup =
              pageGroups.find((g) => g.pageKey === resolvedActivePageKey) ??
              pageGroups[0];

            const activeSortedLayers = activeGroup
              ? [...activeGroup.layers].sort(
                (a, b) =>
                  (a.sequenceNumber ?? Number.MAX_SAFE_INTEGER) -
                  (b.sequenceNumber ?? Number.MAX_SAFE_INTEGER),
              )
              : [];

            const hasPageOverflow = pageTabScroll.left || pageTabScroll.right;

            return (
              <Box className="space-y-2">
                <Box className="flex items-center gap-1.5">
                  {hasPageOverflow && (
                    <Button
                      type="button"
                      aria-label="Scroll pages left"
                      disabled={!pageTabScroll.left}
                      onClick={() =>
                        pageTabsRef.current?.scrollBy({
                          left: -180,
                          behavior: "smooth",
                        })
                      }
                      className={`w-7 h-7 rounded-full border border-rose-100 bg-rose-50/60 flex items-center justify-center shrink-0 transition-all duration-200 ${pageTabScroll.left
                        ? "text-slate-600 hover:text-rose-600 hover:border-rose-300 opacity-100"
                        : "text-slate-300 opacity-40 cursor-default"
                        }`}
                    >
                      <ChevronLeft size={14} />
                    </Button>
                  )}

                  <Box
                    ref={pageTabsRef}
                    onScroll={updatePageTabScroll}
                    role="tablist"
                    aria-label="Invitation pages"
                    className="relative flex-1 flex items-center gap-2 overflow-x-auto py-0.5 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                  >
                    {pageGroups.map((group) => {
                      const isSelected = group.pageKey === resolvedActivePageKey;

                      return (
                        <Button
                          key={group.pageKey}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={(e) => {
                            const container = pageTabsRef.current;
                            const btn = e.currentTarget;
                            setActivePageKey(group.pageKey);
                            setShowSuggestions(false);
                            if (container) {
                              const targetLeft =
                                btn.offsetLeft -
                                container.clientWidth / 2 +
                                btn.offsetWidth / 2;
                              container.scrollTo({
                                left: Math.max(0, targetLeft),
                                behavior: "smooth",
                              });
                            }
                          }}
                          className={`shrink-0 px-3.5 py-1.5 rounded-full border text-xs font-semibold whitespace-nowrap transition-all duration-200 ${isSelected
                            ? "bg_linear text-white border-transparent shadow-[0_2px_8px_rgba(244,63,94,0.28)]"
                            : "bg-rose-50/60 text-slate-600 border-rose-100 hover:border-rose-300 hover:text-rose-600"
                            }`}
                        >
                          {group.pageLabel}
                        </Button>
                      );
                    })}
                  </Box>

                  {hasPageOverflow && (
                    <Button
                      type="button"
                      aria-label="Scroll pages right"
                      disabled={!pageTabScroll.right}
                      onClick={() =>
                        pageTabsRef.current?.scrollBy({
                          left: 180,
                          behavior: "smooth",
                        })
                      }
                      className={`w-7 h-7 rounded-full border border-rose-100 bg-rose-50/60 flex items-center justify-center shrink-0 transition-all duration-200 ${pageTabScroll.right
                        ? "text-slate-600 hover:text-rose-600 hover:border-rose-300 opacity-100"
                        : "text-slate-300 opacity-40 cursor-default"
                        }`}
                    >
                      <ChevronRight size={14} />
                    </Button>
                  )}
                </Box>

                {/* Active page fields */}
                {activeGroup && (
                  <Box
                    key={activeGroup.pageKey}
                    role="tabpanel"
                    className="space-y-3.5"
                  >
                    {activeSortedLayers.map((layer, index) =>
                      renderLayerField(layer, index),
                    )}
                  </Box>
                )}
              </Box>
            );
          })()}
        </Box>
      </Box>

      {!isMobile && renderSuggestionBox(false)}
    </Box>
  );
};

export default EditorPanel;
