"use client";
import dynamic from 'next/dynamic';
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useMemo,
} from "react";
import api from "@/services/api";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  IProductPage,
  IProductPageData,
  IProductPreBreadcrumb,
  ISuggestedVideoTemplate,
} from "@/interface/iIVideoTemplate";
import { ICategoryPageData, ISContent, ISContentItem, ITemplateData } from "@/interface/iCategory";
import { API_TYPE } from "@/utils/enum";
import { Box, Button, NonDraggableImage, Typography } from "@/components/ui-elements/index";
import DownloadActionButton from "@/components/productPage/DownloadActionButton";
import { buildEditableLayersForTemplate } from "@/components/productPage/buildEditableLayersForTemplate";
import { applyModifications, parseLottieZip } from "@/interface/lottieService";
import type { VideoResolution } from "@/exporter/video-utils";
import type { EditableLayer } from "@/interface/iLottieJson";
import { useDispatch, useSelector } from "react-redux";
import { setOpenLogin, setPlayingVideo } from "@/redux/reducer/actionDataReducer";
import { RootState } from "@/redux";
import { useAuth } from "@/components/authentication/AuthContext";
import { IAllReviewsBase, IReviewBase } from "@/interface/iReview";
import { getPublicDomain } from "@/utils/utils";
import { copyUrlWithFallback } from "@/utils/copyUrlWithFallback";
import { initPerformanceOptimizations } from '@/utils/performance-optimization';
import {
  TEMP_DRAFT_KEY_PREFIX,
  clearTempDraftId,
  findMatchingTempDraft,
  removeTempDraft,
  saveTempDraft,
} from "@/utils/tempDraftStorage";
import { CiMusicNote1 } from "react-icons/ci";
import { RiDraftFill } from "react-icons/ri";
import { Share2, Eye } from "lucide-react";
import TemplateFav from "@/components/common/TemplateFav";

import LoadingAndErrorLayout from "@/components/loading/LoadingAndErrorLayout";
import TemplateBox from "@/components/layout/TemplateBox";

async function persistImageValue(value: string): Promise<string> {
  if (!value.startsWith("blob:")) return value;

  const response = await fetch(value);
  if (!response.ok) {
    throw new Error("An image could not be prepared for saving. Please re-upload it and try again.");
  }

  const blob = await response.blob();
  if (!blob.size) {
    throw new Error("An image could not be prepared for saving. Please re-upload it and try again.");
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("An image could not be prepared for saving. Please re-upload it and try again."));
      }
    };
    reader.onerror = () => {
      reject(new Error("An image could not be prepared for saving. Please re-upload it and try again."));
    };
    reader.readAsDataURL(blob);
  });
}

function isRestorableImageValue(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && !value.startsWith("blob:");
}

const DownloadDetailsPopup = dynamic(() => import("@/components/productPage/DownloadDetailsPopup"), {
  ssr: false,
  loading: () => null
});

const ResolutionSelectModal = dynamic(() => import("@/components/productPage/ResolutionSelectModal"), {
  ssr: false,
  loading: () => null
});

const ExporterRedirectModal = dynamic(() => import("@/components/productPage/ExporterRedirectModal"), {
  ssr: false,
  loading: () => null
});

const WritePageReview = dynamic(() => import("@/components/pageReview/WritePageReview"), {
  ssr: false,
  loading: () => <div className="h-64 bg-gray-100 rounded-lg animate-pulse" />
});

const AudioTrimmer = dynamic(() => import("@/components/productPage/AudioTrimmer"), {
  ssr: false,
  loading: () => null
});

const ProductShareFab = dynamic(() => import("@/components/productPage/ProductShareFab"), {
  ssr: false,
  loading: () => null
});

const Footer = dynamic(() => import("@/components/footer/Footer"));
const ContentBox = dynamic(() => import("@/components/seoContent/seoContent/ContentBox").then((m) => m.ContentBox), { ssr: true });
const ProductExploreHeader = dynamic(() => import("@/components/productPage/ProductExploreHeader"));

import Breadcrumb from "@/components/CategoryPage.tsx/Breadcrumb";
import CustomHead from "@/components/seo-meta/CustomHead";
import BreadCrumbSnippet from "../seo-meta/BreadCrumbSnippet";
import ProductStructuredSnippet from "../seo-meta/ProductStructuredSnippet";
import VideoObjectSnippet from "../seo-meta/VideoObjectSnippet";
import WebApplicationSnippet from "../seo-meta/WebApplicationSnippet";
import WebPageSnippet from "../seo-meta/WebPageSnippet";
import type { LottiePlaybackStats } from "@/interface/iLottieJson";

const LottiePlayer = dynamic(() => import('../lottie/LottiePlayer'));
const LottieFrameRateMeter = dynamic(() => import('../lottie/LottieFrameRateMeter'), {
  ssr: false,
  loading: () => null,
});
const EditorPanel = dynamic(() => import('../lottie/EditorPanel'), { ssr: false });
const FullscreenPreview = dynamic(() => import("@/components/productPage/FullscreenPreview"), {
  ssr: false,
  loading: () => null
});

const WhatsAppFloatButton = dynamic(() => import("@/components/productPage/WhatsAppFloatButton"), {
  ssr: false,
  loading: () => null
});

const EMPTY_REVIEW_ANALYTICS: IReviewBase = {
  total_approved_user_reviews: 0,
  overall_rating: 0,
  rating_percentages: {
    "1_star": 0,
    "2_star": 0,
    "3_star": 0,
    "4_star": 0,
    "5_star": 0,
  },
};

function formatTemplateKeywords(
  keyword: string | number[] | undefined,
): string | undefined {
  if (keyword == null) return undefined;
  if (Array.isArray(keyword)) return keyword.join(", ");
  if (typeof keyword === "string") return keyword;
  return String(keyword);
}

async function urlToFile(url: string, filename = "audio.mp3") {
  const res = await fetch(url);
  const blob = await res.blob();
  return new File([blob], filename, { type: blob.type });
}

function mapSuggestedToTemplateCard(v: ISuggestedVideoTemplate): ITemplateData {
  return {
    category_id: v.category_id,
    category_name: v.category_name,
    category_title: v.category_title ?? v.category_name,
    video_id: v.video_id,
    string_id: v.string_id,
    video_name: v.video_name,
    file_name: v.file_name ?? "",
    video_thumb: v.video_thumb,
    video_url: v.video_url,
    width: v.width,
    height: v.height,
    keyword: v.keyword ?? [],
    views: v.views,
    creation: v.creation,
    is_premium: v.is_premium,
    // template_link: v.template_link ?? `/templates/p/${v.string_id}`,
    template_link: v.template_link ?? `/${v.string_id}`,
    cat_link: v.cat_link,
    payment: v.payment,
  };
}

interface Props {
  id: string;
  templatePage?: IProductPage;
  isTouchDevice: boolean;
  isLoggedIn: boolean;
  userId?: string;
  draftId?: string;
  draftData?: unknown;
  noIndex?: boolean;
}

export interface IStateProps {
  templatePage: IProductPage | undefined;
  isLoading: boolean;
  hasError: boolean;
  statusCode: number;
}

interface PageProps {
  template: IProductPageData;
  noIndex?: boolean;
  isLoggedIn: boolean;
  userId?: string;
  draftId?: string;
  draftData?: unknown;
  isTouchDevice: boolean;
}

function headerPriceBadgeClass(
  isFree: boolean,
  slot: "mobile" | "desktop",
): string {
  const gradient = isFree
    ? "bg-gradient-to-r from-emerald-400 to-green-500"
    : "bg-gradient-to-r from-rose-500 to-pink-500";
  const base = `inline-flex items-center justify-center rounded-full font-bold text-white shadow-md tracking-wide whitespace-nowrap tabular-nums ${gradient}`;
  if (slot === "mobile") {
    return `${base} px-3 py-1 text-[15px] leading-tight ring-2 ring-white/30 max-2sm:px-2.5 max-2sm:py-1 max-2sm:text-[14px]`;
  }
  return `${base} px-2.5 py-1 text-xs sm:px-4 sm:py-1.5 sm:text-sm`;
}

const ProductPage: React.FC<Props> = (props) => {
  useEffect(() => {
    initPerformanceOptimizations();
  }, []);


  const [state, setState] = useState<IStateProps>({
    templatePage: props.templatePage,
    isLoading: !props.templatePage,
    hasError: false,
    statusCode: 200,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  function loadData(): void {
    if (props.templatePage) return;

    setState({ ...state, isLoading: true, hasError: false });
    api
      .getPage({ slug: props.id })
      .then((data: IProductPage | ICategoryPageData): void => {
        const productData = data as IProductPage;
        setState({
          templatePage: productData,
          isLoading: false,
          hasError: !productData.success,
          statusCode: productData.statusCode,
        });
      })
      .catch((): void => {
        setState({
          ...state,
          isLoading: false,
          statusCode: 404,
          hasError: true,
        });
      });
  }

  return (
    <LoadingAndErrorLayout
      isLoading={state.isLoading}
      hasError={state.hasError}
      hasData={!!state.templatePage}
      error404={state.statusCode != 200}
      onClick={loadData}
    >
      {state.templatePage && (
        <Page
          template={state.templatePage.data}
          isLoggedIn={props.isLoggedIn}
          userId={props.userId}
          draftId={props.draftId}
          draftData={props.draftData}
          isTouchDevice={props.isTouchDevice}
          noIndex={props.noIndex !== undefined ? props.noIndex : state.templatePage.noIndex}
        />
      )}
    </LoadingAndErrorLayout>
  );
};

const Page: React.FC<PageProps> = ({
  template,
  noIndex,
  isLoggedIn,
  userId: _legacyUserId,
  draftId: initialDraftId,
  draftData,
  isTouchDevice,
}) => {
  const { user: authUser } = useAuth();

  useEffect(() => {
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
  }, []);

  const router = useRouter();
  const initialFormValues = useMemo(() => {
    const defaults =
      template?.data.editable_text?.reduce(
        (acc, text) => ({ ...acc, [text.key]: text.value }),
        {},
      ) ?? {};

    if (!draftData || typeof draftData !== "object" || draftData === null) {
      return defaults;
    }

    return {
      ...defaults,
      ...(draftData as any).formValues,
    };
  }, [template?.data.editable_text, draftData]);

  const [formValues, setFormValues] = useState<Record<string, string>>(initialFormValues);

  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) return;

    const handler = () => {
      const viewport = window.visualViewport;
      if (!viewport) return;

      const stickyBar = document.getElementById("mobile-sticky-action-bar");
      if (!stickyBar) return;

      const offset = window.innerHeight - viewport.height - viewport.offsetTop;
      const keyboardHeight = window.innerHeight - viewport.height;
      const isKeyboard = keyboardHeight > 300;

      setIsKeyboardOpen(isKeyboard);

      if (isKeyboard && offset > 0) {
        stickyBar.style.transform = `translate3d(0, ${-offset}px, 0)`;
      } else {
        stickyBar.style.transform = "translate3d(0, 0, 0)";
      }
    };

    window.visualViewport.addEventListener("resize", handler);
    window.visualViewport.addEventListener("scroll", handler);

    handler();

    return () => {
      window.visualViewport?.removeEventListener("resize", handler);
      window.visualViewport?.removeEventListener("scroll", handler);
    };
  }, []);

  const [activeDraftId, setActiveDraftId] = useState<string | undefined>(initialDraftId);
  const [currency, setCurrency] = useState<string>("INR");
  const [isStarred, setIsStarred] = useState<boolean>(Boolean(template.data.isStarred));

  useEffect(() => {
    setIsStarred(Boolean(template.data.isStarred));
  }, [template.data.isStarred]);


  const userInfo = useSelector((state: RootState) => state.actions.userInfo);
  const userEmail = userInfo?.user?.email || "";
  const isAuthenticated = Boolean(authUser?.uid || userInfo?.user?.uid);

  const draftStorageUserId = useMemo(() => {
    return (
      authUser?.uid ||
      userInfo?.user?.uid ||
      ""
    );
  }, [authUser?.uid, userInfo?.user?.uid]);

  const handleInputChange = (key: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(2);

  const headerPriceLabel = useMemo((): string | null => {
    const p = template.data.payment;
    if (!p) return null;
    if (Number(p.inrVal) === 0) return "Free";
    const inr = String(p.inrAmount ?? "").trim();
    const usd = String(p.usdAmount ?? "").trim();
    if (currency === "INR" && inr) return inr;
    if (currency !== "INR" && usd) return usd;
    return inr || usd || null;
  }, [template.data.payment, currency]);

  const handleDesktopShare = useCallback(async (): Promise<void> => {
    const rawLink = template.data.template_link ?? `/template/${template.data.string_id}`;
    const url = `${getPublicDomain().replace(/\/+$/, "")}/${rawLink.replace(/^\/+/, "")}`;
    const title = template.data.video_name;
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title, url });
        return;
      }
    } catch (e) {
      if ((e as { name?: string })?.name === "AbortError") return;
    }
    try {
      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard?.writeText &&
        typeof window !== "undefined" &&
        window.isSecureContext
      ) {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied");
        return;
      }
    } catch {
      /* fall through */
    }
    if (copyUrlWithFallback(url)) toast.success("Link copied");
    else toast.error("Unable to copy link");
  }, [
    template.data.template_link,
    template.data.string_id,
    template.data.video_name,
  ]);

  const progressWidth = useMemo(() => {
    switch (currentStep) {
      case 1:
        return "25%";
      case 2:
        return "75%";
      case 3:
      default:
        return "100%";
    }
  }, [currentStep]);

  const suggestedTemplateCards = useMemo(() => {
    const list = template.suggested ?? [];
    const currentId = template.data.string_id;
    const seen = new Set<string>();
    const out: ITemplateData[] = [];
    for (const item of list) {
      if (item.string_id === currentId || seen.has(item.string_id)) continue;
      seen.add(item.string_id);
      out.push(mapSuggestedToTemplateCard(item));
    }
    return out;
  }, [template.suggested, template.data.string_id]);

  const pageReviewsPayload = useMemo((): IAllReviewsBase | null => {
    const r = template.reviews;
    if (!r) return null;
    const datas = Array.isArray(r.datas) ? r.datas : [];
    const analytics = r.analytics;
    const hasApproved =
      (analytics?.total_approved_user_reviews ?? 0) > 0 || datas.length > 0;
    const hasUserReview = r.userReview != null;
    if (!hasApproved && !hasUserReview) return null;
    return {
      success: true,
      isLastPage: Boolean(r.isLastPage),
      userReview: r.userReview ?? null,
      datas,
      analytics: analytics ?? {
        ...EMPTY_REVIEW_ANALYTICS,
        total_approved_user_reviews: datas.length,
      },
    };
  }, [template.reviews]);

  const productSeoContent = useMemo((): ISContent | null => {
    const h2 = template.seo?.h2_tag?.trim();
    const desc = template.seo?.description;
    if (!h2 || desc == null || desc === "") return null;
    const rawHtml = Array.isArray(desc)
      ? (desc as string[]).join("")
      : String(desc ?? "");
    const trimmed = rawHtml.trim();
    if (!trimmed) return null;

    const sections = trimmed
      .split(/(?=<h2[\s>])/i)
      .map((s) => s.trim())
      .filter(Boolean);

    const content: ISContentItem[] =
      sections.length > 0
        ? sections.map((value, i) => ({
          key: `product-seo-${i}`,
          value,
        }))
        : [{ key: "product-seo-0", value: trimmed }];

    return { h2, content };
  }, [template.seo?.h2_tag, template.seo?.description]);

  const isStep1Active = currentStep >= 1;
  const isStep2Active = currentStep >= 2;
  const isStep3Active = currentStep >= 3;
  const [sourceData, setSourceData] = useState<any | null>(null);
  const [zipAudioUrl, setZipAudioUrl] = useState<string | null>(null);
  const [editableLayers, setEditableLayers] = useState<EditableLayer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedAudio, setSelectedAudio] = useState<File | null>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);
  const [selectedAudioUrl, setSelectedAudioUrl] = useState<string | null>(null);
  const [showAudioTrimmer, setShowAudioTrimmer] = useState(false);
  const [pendingAudioFile, setPendingAudioFile] = useState<File | null>(null);
  const [showFullscreenPreview, setShowFullscreenPreview] = useState(false);
  const [playbackStats, setPlaybackStats] = useState<LottiePlaybackStats | null>(null);

  const uniqueEditableLayers = useMemo(() => {
    const seen = new Set<string>();
    return editableLayers.filter((l) => {
      if (l.type === "image" && l.refId) {
        const imageSuffix = l.refId.match(/(\d+)$/)?.[1] ?? l.refId.toLowerCase();
        const key = `image:${imageSuffix}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      }
      const key = l.templateKey || l.id;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [editableLayers]);

  const handleAudioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPendingAudioFile(file);
    setShowAudioTrimmer(true);
    e.target.value = "";
  };

  const handleAudioTrimConfirm = (file: File) => {
    setSelectedAudio(file);
    setSelectedAudioUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
    toast.success("Audio updated successfully");
  };

  const effectiveAudioUrl = selectedAudioUrl ?? zipAudioUrl;

  const fileToBase64 = useCallback((file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  }, []);

  const restoreDraftAudio = useCallback(async (audioValue: unknown) => {
    if (typeof audioValue !== "string" || !audioValue.trim()) return;
    try {
      const restoredFile = await urlToFile(audioValue, "custom_audio.mp3");
      setSelectedAudio(restoredFile);
      setSelectedAudioUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(restoredFile);
      });
    } catch (e) {
      // Ignore invalid or unrestorable audio payload
    }
  }, []);

  useEffect(
    () => () => {
      if (selectedAudioUrl) URL.revokeObjectURL(selectedAudioUrl);
    },
    [selectedAudioUrl],
  );

  useEffect(() => {
    if (!sourceData) {
      setEditableLayers([]);
      return;
    }

    setEditableLayers(
      buildEditableLayersForTemplate(sourceData, template.data),
    );
  }, [sourceData, template]);

  useEffect(() => {
    if (!sourceData || !draftData) return;

    const draft = draftData as any;
    const savedEditableLayers = Array.isArray(draft.editableLayers)
      ? draft.editableLayers
      : [];

    setEditableLayers((prev) =>
      prev.map((layer) => {
        if (layer.type === "text") {
          const saved =
            savedEditableLayers.find(
              (savedLayer: EditableLayer) =>
                savedLayer.id === layer.id && savedLayer.type === "text",
            ) ??
            (Array.isArray(draft.textLayers)
              ? draft.textLayers.find((t: EditableLayer) => t.id === layer.id)
              : undefined);
          return saved ? { ...layer, value: saved.value } : layer;
        }
        if (layer.type === "image") {
          const saved =
            savedEditableLayers.find(
              (savedLayer: EditableLayer) =>
                savedLayer.id === layer.id && savedLayer.type === "image",
            ) ??
            (Array.isArray(draft.imageLayers)
              ? draft.imageLayers.find((img: EditableLayer) => img.id === layer.id)
              : undefined);
          return saved && isRestorableImageValue(saved.value)
            ? { ...layer, value: saved.value }
            : layer;
        }
        return layer;
      }),
    );

    if (draft.audio) {
      void restoreDraftAudio(draft.audio);
    }
  }, [sourceData, template, draftData, restoreDraftAudio]);

  const previewData = useMemo(() => {
    if (!sourceData) return null;
    return applyModifications(sourceData, editableLayers);
  }, [sourceData, editableLayers]);

  const [isPreviewReady, setIsPreviewReady] = useState(false);

  useEffect(() => {
    setIsPreviewReady(false);
  }, [previewData]);

  const handleLayerUpdate = useCallback((id: string, newValue: string) => {
    setEditableLayers((prev) => {
      const targetLayer = prev.find((l) => l.id === id);
      if (!targetLayer) return prev;

      return prev.map((layer) => {
        const isMatch =
          layer.id === id ||
          (targetLayer.templateKey &&
            layer.templateKey === targetLayer.templateKey) ||
          (targetLayer.type === "image" &&
            targetLayer.refId &&
            layer.type === "image" &&
            layer.refId &&
            (layer.refId.match(/(\d+)$/)?.[1] ?? layer.refId.toLowerCase()) ===
              (targetLayer.refId.match(/(\d+)$/)?.[1] ?? targetLayer.refId.toLowerCase()));
        return isMatch ? { ...layer, value: newValue } : layer;
      });
    });
  }, []);

  const handleExport = () => {
    if (!previewData) return;
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(previewData));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "edited_animation.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const [showDownloadPopup, setShowDownloadPopup] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [showResolutionModal, setShowResolutionModal] = useState(false);
  const [showRedirectModal, setShowRedirectModal] = useState(false);
  const [redirectDraftId, setRedirectDraftId] = useState<string | null>(null);

  // const handleDownloadRequest = () => {
  //   if (userInfo?.user?.is_premium === 1) {
  //     handleExportVideo(true);
  //     return;
  //   }
  //   setShowDownloadPopup(true);

  const saveDraft = async ({
    noRedirect = false,
    showSuccessToast = true,
    overrideUserId,
  }: {
    noRedirect?: boolean;
    showSuccessToast?: boolean;
    overrideUserId?: string;
  } = {}): Promise<string | null> => {
    const finalUserId = overrideUserId || draftStorageUserId;
    if (!finalUserId) {
      dispatch(setOpenLogin(true));
      return null;
    }

    try {
      const isNewDraft = !activeDraftId;
      const currentDraftId = activeDraftId || `draft_${Date.now()}`;

      let audioBase64: string | null = null;
      if (selectedAudio) {
        try {
          audioBase64 = await fileToBase64(selectedAudio);
        } catch (e) {
        }
      }

      const imageLayers = await Promise.all(
        editableLayers
          .filter(
            (layer) => layer.type === "image" && layer.value !== layer.originalValue,
          )
          .map(async (layer) => ({
            ...layer,
            value: await persistImageValue(layer.value),
            originalValue: undefined,
          })),
      );

      const draft = {
        id: currentDraftId,
        templateId: template.data.video_id,
        stringId: template.data.string_id,
        formValues,
        textLayers: editableLayers.filter((layer) => layer.type === "text"),
        imageLayers,
        audio: audioBase64,
        updatedAt: new Date().toISOString(),
      };

      const payload = JSON.stringify(draft);

      // New API Call to save draft on backend
      const res = await api.storeDraft({
        template_id: template.data.string_id,
        content: payload,
        draft_id: (activeDraftId && !activeDraftId.startsWith("draft_")) ? activeDraftId : undefined,
      });

      if (res && res.success) {
        const backendDraftId = res.data?.string_id || res.string_id || res.data?.draft_id || res.draft_id || currentDraftId;

        if (isNewDraft || backendDraftId !== activeDraftId) {
          setActiveDraftId(backendDraftId);
          if (!noRedirect) {
            router.replace(`/draft/${backendDraftId}`);
          }
        }
        if (showSuccessToast) {
          toast.success(res.msg || "Draft saved successfully.");
        }
        return backendDraftId;
      } else {
        if (showSuccessToast) {
          toast.error(res?.msg || "Failed to save draft.");
        }
        return null;
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save draft.",
      );
      return null;
    }
  };

  const handleDownloadRequest = async () => {
    if (showFullscreenPreview) {
      setShowFullscreenPreview(false);
    }
    dispatch(setPlayingVideo(""));

    if (!isAuthenticated) {
      await saveTemporaryDraft();
      setShowDownloadPopup(true);
      return;
    }

    if (userInfo?.user?.is_premium === 1 || !template?.needToPurchase) {
      const savedDraftId = await saveDraft({ noRedirect: true, showSuccessToast: false });
      if (savedDraftId) {
        const isOpen = window.open(`/exporter/${savedDraftId}`, '_blank');
        if (!isOpen || isOpen.closed || typeof isOpen.closed === 'undefined') {
          setRedirectDraftId(savedDraftId);
          setShowRedirectModal(true);
        }
      }
      return;
    }
    setShowDownloadPopup(true);
  };

  const handlePaymentSuccess = async (userData?: any, targetWindow?: Window | null) => {
    setShowDownloadPopup(false);
    const overrideUserId = userData?.user?.uid || userData?.userData?.user?.uid;
    const savedDraftId = await saveDraft({ noRedirect: true, showSuccessToast: false, overrideUserId });
    if (savedDraftId) {
      if (targetWindow) {
        targetWindow.location.href = `/exporter/${savedDraftId}`;
      } else {
        const isOpen = window.open(`/exporter/${savedDraftId}`, '_blank');
        if (!isOpen || isOpen.closed || typeof isOpen.closed === 'undefined') {
          router.push(`/exporter/${savedDraftId}`);
        }
      }
    } else {
      if (targetWindow) {
        targetWindow.close();
      }
    }
  };

  const handleResolutionConfirm = async (videoRes: VideoResolution) => {
    if (isAuthenticated) {
      const saved = await saveDraft({ noRedirect: true, showSuccessToast: false });
      if (!saved) return;
    }

    handleExportVideo(true, videoRes);
  };

  const handleCancelExport = () => {
    if (exportCancelRef.current) {
      exportCancelRef.current.cancelled = true;
    }
    setShowResolutionModal(false);
  };

  const handleExportVideo = async (
    skipPurchaseCheck: boolean = false,
    videoRes?: VideoResolution
  ) => {
    if (isExportingVideo || !previewData) return;
    if (!videoRes) {
      handleDownloadRequest();
      return;
    }

    setShowDownloadPopup(false);
    if (!skipPurchaseCheck && template?.needToPurchase) {
      setShowDownloadPopup(true);
      return;
    }
    setCurrentStep(3);
    setIsExportingVideo(true);
    setExportProgress(0);
    exportCancelRef.current = { cancelled: false };

    try {
      let audioToUse: File | null = null;

      if (selectedAudio) {
        audioToUse = selectedAudio;
      } else if (zipAudioUrl) {
        audioToUse = await urlToFile(zipAudioUrl);
      }

      const { exportLottieToVideo } = await import("@/exporter/videoService");
      await exportLottieToVideo(previewData, audioToUse, videoRes, exportCancelRef.current, (progress) => {
        setExportProgress(progress);
      });

      if (exportCancelRef.current?.cancelled) {
        toast.error("Download cancelled");
      } else {
        toast.success("Video downloaded successfully 🎉");
      }
    } catch (error: any) {
      console.error(error)
      toast.error(error?.message || "Video export failed");
    } finally {
      setIsExportingVideo(false);
      setExportProgress(0);
      setShowResolutionModal(false);
      exportCancelRef.current = null;
    }
  };

  const [isExportingVideo, setIsExportingVideo] = useState(false);
  const exportCancelRef = useRef<{ cancelled: boolean } | null>(null);
  const dispatch = useDispatch();

  // Temporary draft storage for pre-login edits
  const tempDraftRestoredRef = useRef(false);
  const pendingTempDraftRef = useRef<null | {
    draft: any;
    key: string;
  }>(null);

  const getMatchingTempDraft = useCallback(() => {
    if (typeof window === "undefined") return null;
    return findMatchingTempDraft(template.data.video_id);
  }, [template.data.video_id]);

  const saveTemporaryDraft = useCallback(async () => {
    if (typeof window === "undefined") return null;

    try {
      const textLayers = editableLayers.filter((layer) => layer.type === "text");
      const imageLayers = await Promise.all(
        editableLayers
          .filter(
            (layer) =>
              layer.type === "image" && layer.value !== layer.originalValue,
          )
          .map(async (layer) => ({
            ...layer,
            value: await persistImageValue(layer.value),
            originalValue: undefined,
          })),
      );
      let audioBase64: string | null = null;
      if (selectedAudio) {
        try {
          audioBase64 = await fileToBase64(selectedAudio);
        } catch (e) {
        }
      }
      const tempDraft = {
        templateId: template.data.video_id,
        stringId: template.data.string_id,
        formValues,
        editableLayers: [...textLayers, ...imageLayers],
        textLayers,
        imageLayers,
        audio: audioBase64,
        updatedAt: new Date().toISOString(),
      };

      return saveTempDraft(tempDraft as any);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save temporary draft.",
      );
      return null;
    }
  }, [template.data.video_id, template.data.string_id, formValues, editableLayers, selectedAudio, fileToBase64]);

  const performTempDraftRestore = useCallback(
    (draft: any, key: string) => {
      if (draft.formValues) {
        setFormValues((prev) => ({ ...prev, ...draft.formValues }));
      }

      const savedLayers: EditableLayer[] =
        Array.isArray(draft.editableLayers) && draft.editableLayers.length > 0
          ? draft.editableLayers
          : [
              ...(Array.isArray(draft.textLayers) ? draft.textLayers : []),
              ...(Array.isArray(draft.imageLayers) ? draft.imageLayers : []),
            ];
      setEditableLayers((prev) =>
        prev.map((layer) => {
          const saved = savedLayers.find(
            (savedLayer) =>
              savedLayer.id === layer.id && savedLayer.type === layer.type,
          );
          if (!saved || typeof saved.value !== "string") return layer;
          if (layer.type === "image" && !isRestorableImageValue(saved.value)) {
            return layer;
          }
          return { ...layer, value: saved.value };
        }),
      );
      if (draft.audio) {
        void restoreDraftAudio(draft.audio);
      }
      try {
        clearTempDraftId();
        if (key && typeof window !== "undefined") {
          removeTempDraft(key.replace(`${TEMP_DRAFT_KEY_PREFIX}`, ""));
        }
      } catch (e) {

      }
      try {
        if (draftStorageUserId && typeof window !== "undefined") {
          const newDraftId = `draft_${Date.now()}`;
          const userDraft = {
            id: newDraftId,
            templateId: draft.templateId,
            stringId: draft.stringId,
            formValues: draft.formValues,
            textLayers: draft.textLayers,
            imageLayers: draft.imageLayers,
            updatedAt: new Date().toISOString(),
          };

          // New API Call to sync guest draft to backend
          api.storeDraft({
            template_id: draft.stringId,
            content: JSON.stringify(userDraft),
          }).then((res) => {
            if (res && res.success) {
              const backendDraftId = res.data?.string_id || res.string_id || res.data?.draft_id || res.draft_id || newDraftId;
              setActiveDraftId(backendDraftId);
            }
          }).catch((err) => {
            // console.error("Failed to sync guest draft to backend:", err);
          });
        }
      } catch (e) {

      }
      pendingTempDraftRef.current = null;
      tempDraftRestoredRef.current = true;
      toast.success("Your edits have been restored!");
    },
    [draftStorageUserId],
  );

  const restoreTemporaryDraft = useCallback(() => {
    if (typeof window === "undefined" || tempDraftRestoredRef.current) return;

    try {
      const currentTempDraft = getMatchingTempDraft();
      if (!currentTempDraft) {
        tempDraftRestoredRef.current = true;
        return;
      }

      const { draft, tempKey } = currentTempDraft;
      if (editableLayers.length === 0) {
        pendingTempDraftRef.current = { draft, key: tempKey };
        return;
      }

      performTempDraftRestore(draft, tempKey);
    } catch (error) {
    }
  }, [editableLayers.length, getMatchingTempDraft, performTempDraftRestore]);

  useEffect(() => {
    if (!tempDraftRestoredRef.current) {
      restoreTemporaryDraft();
    }
  }, [restoreTemporaryDraft]);

  useEffect(() => {
    if (pendingTempDraftRef.current && editableLayers.length > 0) {
      performTempDraftRestore(
        pendingTempDraftRef.current.draft,
        pendingTempDraftRef.current.key,
      );
    }
  }, [editableLayers.length, performTempDraftRestore]);


  const fullscreenPreviewTemplateId = `${template.data.string_id}-fullscreen`;

  const openFullscreenPreview = () => {
    dispatch(setPlayingVideo(fullscreenPreviewTemplateId));
    setShowFullscreenPreview(true);
  };

  const closeFullscreenPreview = () => {
    setShowFullscreenPreview(false);
    dispatch(setPlayingVideo(template.data.string_id));
  };

  // Auto-play when preview data is available
  useEffect(() => {
    if (previewData && template?.data?.string_id) {
      dispatch(setPlayingVideo(template.data.string_id));
    }
  }, [previewData, template?.data?.string_id, dispatch]);

  const handleSaveDraft = async () => {
    if (!isAuthenticated) {
      await saveTemporaryDraft();
    }
    await saveDraft({ noRedirect: false, showSuccessToast: true });
  };

  useEffect(() => {
    const zipUrl = template?.data?.zip_url;
    if (!zipUrl) return;

    let isTriggered = false;

    const triggerZipLoad = () => {
      if (isTriggered) return;
      isTriggered = true;
      loadZipFromUrl(zipUrl);
    };

    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "pointermove",
      "mousedown",
      "mousemove",
      "mouseenter",
      "keydown",
      "scroll",
      "touchstart",
      "focus",
    ];

    events.forEach((event) => {
      window.addEventListener(event, triggerZipLoad, {
        once: true,
        passive: true,
      });
    });

    const fallbackTimer = setTimeout(triggerZipLoad, 1500);

    return () => {
      clearTimeout(fallbackTimer);
      events.forEach((event) => {
        window.removeEventListener(event, triggerZipLoad);
      });
    };
  }, [template?.data?.zip_url]);

  const loadZipFromUrl = async (zipUrl: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(zipUrl);
      if (!response.ok) throw new Error("Failed to fetch zip");

      const blob = await response.blob();
      const file = new File([blob], "template.zip", {
        type: "application/zip",
      });

      const { lottieData, audioUrl } = await parseLottieZip(file);
      const layers = buildEditableLayersForTemplate(lottieData, template.data);
      setSourceData(lottieData);
      setEditableLayers(layers);
      setZipAudioUrl(audioUrl ?? null);
      setSelectedAudio(null);
      setSelectedAudioUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
    } catch (error) {
      // console.error(error);
      // alert("Failed to load template from backend");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileLoad = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsLoading(true);
    try {
      if (file.name.endsWith(".json")) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const json = JSON.parse(ev.target?.result as string);
            const layers = buildEditableLayersForTemplate(json, template.data);
            setSourceData(json);
            setEditableLayers(layers);
            setZipAudioUrl(null);
            setIsLoading(false);
          } catch (err) {
            // alert("Invalid JSON file");
            setIsLoading(false);
          }
        };
        reader.readAsText(file);
      } else if (file.name.endsWith(".zip") || file.name.endsWith(".lottie")) {
        try {
          const { lottieData, audioUrl } = await parseLottieZip(file);
          const layers = buildEditableLayersForTemplate(
            lottieData,
            template.data,
          );
          setSourceData(lottieData);
          setEditableLayers(layers);
          setZipAudioUrl(audioUrl ?? null);
          setSelectedAudio(null);
          setSelectedAudioUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return null;
          });
        } catch (err) {
          // console.error(err);
          // alert("Failed to parse Lottie ZIP. Ensure it contains a JSON file.");
        } finally {
          setIsLoading(false);
        }
      } else {
        // alert("Please upload a .json, .zip, or .lottie file.");
        setIsLoading(false);
      }
    } catch (error) {
      // console.error("Upload error", error);
      setIsLoading(false);
    }
  };

  const rawTemplateLink = template.data.template_link ?? `/template/${template.data.string_id}`;
  const productPageUrl = `${getPublicDomain().replace(/\/+$/, "")}/${rawTemplateLink.replace(/^\/+/, "")}`;
  const payment = template.data.payment;
  const inrPrice = payment?.inrVal ?? 0;
  const usdPrice = payment?.usdVal ?? 0;

  const robots = noIndex
    ? "noindex, max-image-preview:large"
    : "max-image-preview:large";

  return (
    <>
      <CustomHead
        disableHead={true}
        title={template.seo?.meta_title || template.data.video_name}
        description={template.seo.meta_description ?? undefined}
        url={productPageUrl}
        canonical={template.canonical_link}
        robots={robots}
        image={{
          link: template.data.video_thumb,
          width: template.data.width,
          height: template.data.height,
        }}
      />
      <WebApplicationSnippet
        name={template.data.video_name}
        description={template.seo.meta_description ?? template.data.video_name}
        url={productPageUrl}
        ratingValue={template.reviews?.analytics?.overall_rating}
        reviewCount={template.reviews?.analytics?.total_approved_user_reviews}
        reviews={template.reviews?.datas}
      />
      <WebPageSnippet
        name={template.data.video_name}
        description={template.seo.meta_description ?? template.data.video_name}
        url={productPageUrl}
      />
      <ProductStructuredSnippet
        name={template.data.video_name}
        description={
          template.seo.meta_description?.trim() || template.data.video_name
        }
        productUrl={productPageUrl}
        image={template.data.video_thumb}
        inrPrice={inrPrice}
        usdPrice={usdPrice}
        reviews={template.reviews ?? null}
      />
      <VideoObjectSnippet
        name={template.data.video_name}
        description={template.seo.meta_description ?? template.data.video_name}
        pageUrl={productPageUrl}
        thumbnailUrl={template.data.video_thumb}
        contentUrl={template.data.video_url}
        uploadTimestamp={template.data.creation}
        uploadDateStr={template.data.upload_date}
        datePublishedStr={template.data.date_published}
        viewCount={template.data.views}
        keywords={formatTemplateKeywords(template.data.keyword)}
      />
      <BreadCrumbSnippet data={template.pre_breadcrumb} />

      <Box className="font-sans text-[#333]">
        <Box className="mb-0 lg:mb-2 w-full min-w-0 max-w-full px-4">
          <Breadcrumb
            align="start"
            data={template.pre_breadcrumb.map(
              (item: IProductPreBreadcrumb, index: number) => ({
                key: index,
                name: item.value,
                path: item.link ? (item.link.startsWith("/") || item.link.startsWith("http") ? item.link : `/${item.link}`) : undefined,
                target: item.openinnewtab ?? 0,
                rel: item.nofollow ?? 0,
              }),
            )}
          />
        </Box>
        <Box className="mx-auto mt-0 lg:mt-5 min-w-0 max-w-7xl px-4 sm:px-4">
          <Box
            className="bg-white rounded-4xl border-0 md:border md:border-gray-200 p-0 sm:p-2 md:p-6 flex flex-col lg:flex-row gap-5 max-sm:gap-2 mb-2">
            {/* Mobile: Editor first, then Video Preview */}
            <Box className="flex-1 min-w-0 flex flex-col scroll_none lg:hidden">
              <Box className="hidden sm:flex flex-row items-center justify-between gap-4 mb-2">
                <Typography
                  textSize="text-sm lg:text-[18px] xl:text-[20px]"
                  className="min-w-0 flex-1 font-bold text-[#1f2937] tracking-tight leading-tight "
                >
                  {template.data.video_name}
                </Typography>
                <Box className="flex shrink-0 items-center gap-2">
                  <TemplateFav
                    isStarred={isStarred}
                    templateId={template.data.string_id}
                    onToggle={(liked) => setIsStarred(liked)}
                    className="w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md hover:shadow-lg hover:bg-neutral-50 transition-all"
                    iconSize={20}
                  />
                  <Button
                    type="button"
                    onClick={() => void handleDesktopShare()}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-md hover:shadow-lg hover:bg-neutral-50 text-slate-800 hover:text-pink-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 active:scale-90"
                    aria-label="Share this template"
                  >
                    <Share2 className="h-4.5 w-4.5" strokeWidth={2.25} />
                  </Button>
                </Box>
              </Box>
              <EditorPanel
                layers={uniqueEditableLayers}
                replaceableImageRefIds={template.data.editable_image.map(
                  (img) => img.key,
                )}
                onLayerUpdate={handleLayerUpdate}
                onExport={handleExport}
                isFileLoaded={!!sourceData}
                isLoading={isLoading}
                onFileUpload={handleFileLoad}
                onExportVideo={handleExportVideo}
                exportProgress={exportProgress}
                onSaveDraft={handleSaveDraft}
              />
              {/* Mobile audio and preview buttons */}
              <Box className="flex gap-3 sm:hidden w-full">
                <input
                  ref={audioInputRef}
                  type="file"
                  id="audioUpload"
                  accept="audio/*, .mp3, .wav, .m4a, .aac, .ogg"
                  className="hidden"
                  onChange={handleAudioChange}
                />
                <Button
                  onClick={() => audioInputRef.current?.click()}
                  className="flex-1 flex items-center justify-center gap-2 bg-white px-5 py-3 rounded-xl hover:bg-rose-50 transition-all border border-rose-200 mt-3"
                >
                  <CiMusicNote1 size={20} className="text-rose-600" />
                  <Typography className="text-slate-800 font-medium">
                    Change Audio
                  </Typography>
                </Button>
                {showAudioTrimmer && pendingAudioFile && (
                  <AudioTrimmer
                    audioFile={pendingAudioFile}
                    onConfirm={(trimmedFile) => {
                      handleAudioTrimConfirm(trimmedFile);
                      setShowAudioTrimmer(false);
                    }}
                    onCancel={() => {
                      setShowAudioTrimmer(false);
                      setPendingAudioFile(null);
                    }}
                  />
                )}
              </Box>

              {/* Desktop audio controls */}
              <Box className="hidden sm:block">
                <input
                  ref={audioInputRef}
                  type="file"
                  id="audioUpload"
                  accept="audio/*, .mp3, .wav, .m4a, .aac, .ogg"
                  className="hidden"
                  onChange={handleAudioChange}
                />
                <Button
                  onClick={() => audioInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 bg-white px-5 py-3 rounded-xl   hover:bg-rose-50 transition-all border border-rose-200 mt-5"
                >
                  <CiMusicNote1 size={20} className="text-rose-600" />
                  <Typography className="text-slate-800 font-medium">
                    Change Audio
                  </Typography>
                </Button>
                {showAudioTrimmer && pendingAudioFile && (
                  <AudioTrimmer
                    audioFile={pendingAudioFile}
                    onConfirm={(trimmedFile) => {
                      handleAudioTrimConfirm(trimmedFile);
                      setShowAudioTrimmer(false);
                    }}
                    onCancel={() => {
                      setShowAudioTrimmer(false);
                      setPendingAudioFile(null);
                    }}
                  />
                )}
              </Box>

              <Box className="mt-2 flex flex-col sm:flex-row gap-5">
                {/* Mobile: Download button with Save Draft icon (Commented out as per user request)
                <Box className="flex gap-3 sm:hidden w-full">
                  <Button
                    onClick={handleSaveDraft}
                    className="flex-1 py-4 bg-white rounded-[20px] text-[15px] font-semibold text-gray-600 border border-[#e5e7eb] shadow-sm hover:bg-[#f9fafb] transition-all flex items-center justify-center gap-2"
                  >
                    <RiDraftFill size={20} />
                    Draft
                  </Button>
                  <DownloadActionButton
                    onClick={handleDownloadRequest}
                    disabled={!previewData}
                    isExportingVideo={isExportingVideo}
                    exportProgress={exportProgress}
                    label="Download"
                    subtitle=""
                  />
                </Box>
                */}

                {/* Mobile title */}
                <Box className="relative w-full text-left sm:hidden mt-4">
                  <Typography
                    variant="p"
                    textSize="text-[20px] leading-snug max-2sm:text-[17px]"
                    className={`font-bold text-[#1f2937] tracking-tight  ${headerPriceLabel ? "pr-35 max-2sm:pr-31" : "pr-20"}`}
                  >
                    {template.data.video_name}
                  </Typography>
                  <Box className="absolute bottom-0 right-0 z-[5] flex items-center gap-2">
                    <TemplateFav
                      isStarred={isStarred}
                      templateId={template.data.string_id}
                      onToggle={(liked) => setIsStarred(liked)}
                      className="w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md hover:shadow-lg hover:bg-neutral-50 transition-all"
                      iconSize={20}
                    />
                    <ProductShareFab
                      productPageUrl={productPageUrl}
                      videoName={template.data.video_name}
                      templateId={template.data.string_id}
                      priceLabel={headerPriceLabel ?? "---"}
                    />
                  </Box>
                </Box>

                {/* Desktop: Original layout */}
                <Box className="hidden sm:flex flex-col sm:flex-row gap-5 w-full">
                  <Button
                    onClick={handleSaveDraft}
                    className="flex-1 py-4.5 px-8 bg-white rounded-[20px] text-[15px] font-semibold text-gray-600 border border-[#e5e7eb] shadow-sm hover:bg-[#f9fafb] transition-all flex items-center justify-center gap-3"
                  >
                    <RiDraftFill size={20} />
                    Save Draft
                  </Button>
                  <DownloadActionButton
                    onClick={handleDownloadRequest}
                    disabled={!previewData}
                    isExportingVideo={isExportingVideo}
                    exportProgress={exportProgress}
                    label="Download HD Video"
                    subtitle=""
                  />
                </Box>
              </Box>
            </Box>

            {/* Mobile: Video Preview second */}
            <Box
              id="product-video-preview"
              className="w-full lg:w-[30%] flex flex-col items-center justify-center scroll-mt-18 lg:hidden"
            >
              <Box
                className="relative mx-auto w-full max-w-[min(68vw,248px)] aspect-9/16 rounded-[20px] overflow-hidden shadow-[0_18px_36px_-10px_rgba(0,0,0,0.22)] sm:max-w-[min(100%,380px)] sm:rounded-3xl sm:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.25)] bg-neutral-100">
                {(!previewData || (previewData && !isPreviewReady)) && template.data.video_thumb ? (
                  <NonDraggableImage
                    src={template.data.video_thumb}
                    alt={template.data.video_name}
                    width={template.data.width || 720}
                    height={template.data.height || 1280}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="eager"
                  />
                ) : null}
                {previewData ? (
                  <Box
                    className={`relative h-full w-full min-h-0 ${!isPreviewReady ? "opacity-0 pointer-events-none" : ""}`}>
                    <LottiePlayer
                      animationData={previewData}
                      audioUrl={effectiveAudioUrl}
                      templateId={template.data.string_id}
                      onFullscreenClick={openFullscreenPreview}
                      onReady={() => setIsPreviewReady(true)}
                      onPlaybackStats={setPlaybackStats}
                    />
                  </Box>
                ) : null}
              </Box>
              {previewData && template?.display_frame_rate_meter === true ? (
                <LottieFrameRateMeter
                  targetFps={previewData.fr}
                  stats={playbackStats}
                  className="mt-2.5 mx-auto max-w-[min(68vw,248px)] sm:max-w-[min(100%,380px)]"
                />
              ) : null}
            </Box>

            {/* Desktop: Video Preview first, then Editor */}
            <Box
              id="product-video-preview"
              className="w-full lg:w-[30%]  flex-col items-center justify-center scroll-mt-18 hidden lg:flex"
            >
              <Box
                className="relative mx-auto w-full max-w-[min(68vw,248px)] aspect-9/16 rounded-[20px] overflow-hidden shadow-[0_18px_36px_-10px_rgba(0,0,0,0.22)] sm:max-w-[min(100%,380px)] sm:rounded-3xl sm:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.25)] bg-neutral-100">
                {(!previewData || (previewData && !isPreviewReady)) && template.data.video_thumb ? (
                  <NonDraggableImage
                    src={template.data.video_thumb}
                    alt={template.data.video_name}
                    width={template.data.width || 720}
                    height={template.data.height || 1280}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="eager"
                  />
                ) : null}
                {previewData ? (
                  <Box
                    className={`relative h-full w-full min-h-0 ${!isPreviewReady ? "opacity-0 pointer-events-none" : ""}`}>
                    <LottiePlayer
                      animationData={previewData}
                      audioUrl={effectiveAudioUrl}
                      templateId={template.data.string_id}
                      onFullscreenClick={openFullscreenPreview}
                      onReady={() => setIsPreviewReady(true)}
                      onPlaybackStats={setPlaybackStats}
                    />
                  </Box>
                ) : null}
              </Box>
              {previewData && template.display_frame_rate_meter === true ? (
                <LottieFrameRateMeter
                  targetFps={previewData.fr}
                  stats={playbackStats}
                  className="mt-3 mx-auto max-w-[min(68vw,248px)] sm:max-w-[min(100%,380px)]"
                />
              ) : null}
            </Box>

            {/* Desktop: Editor second */}
            <Box className="flex-1 min-w-0 flex flex-col scroll_none hidden lg:flex">
              <Box className="hidden sm:flex flex-row items-center justify-between gap-4 mb-2">
                <Typography
                  variant="h1"
                  className="min-w-0 flex-1 font-bold text-[#1f2937] tracking-tight text-sm lg:text-[18px] xl:text-[20px] leading-tight"
                >
                  {template.data.video_name}
                </Typography>
                <Box className="flex shrink-0 items-center gap-2">
                  <TemplateFav
                    isStarred={isStarred}
                    templateId={template.data.string_id}
                    onToggle={(liked) => setIsStarred(liked)}
                    className="w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md hover:shadow-lg hover:bg-neutral-50 transition-all"
                    iconSize={20}
                  />
                  <Button
                    type="button"
                    onClick={() => void handleDesktopShare()}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-md hover:shadow-lg hover:bg-neutral-50 text-slate-800 hover:text-pink-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 active:scale-90"
                    aria-label="Share this template"
                  >
                    <Share2 className="h-4.5 w-4.5" strokeWidth={2.25} />
                  </Button>
                </Box>
              </Box>
              <EditorPanel
                layers={uniqueEditableLayers}
                replaceableImageRefIds={template.data.editable_image.map(
                  (img) => img.key,
                )}
                onLayerUpdate={handleLayerUpdate}
                onExport={handleExport}
                isFileLoaded={!!sourceData}
                isLoading={isLoading}
                onFileUpload={handleFileLoad}
                onExportVideo={handleExportVideo}
                exportProgress={exportProgress}
                onSaveDraft={handleSaveDraft}
              />
              <Box>
                <input
                  ref={audioInputRef}
                  type="file"
                  id="audioUpload"
                  accept="audio/*, .mp3, .wav, .m4a, .aac, .ogg"
                  className="hidden"
                  onChange={handleAudioChange}
                />
                <Button
                  onClick={() => audioInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 bg-white px-5 py-3 rounded-xl hover:bg-rose-50 transition-all border border-rose-200 mt-5"
                >
                  <CiMusicNote1 size={20} className="text-rose-600" />
                  <Typography className="text-slate-800 font-medium">
                    Change Audio
                  </Typography>
                </Button>
                {showAudioTrimmer && pendingAudioFile && (
                  <AudioTrimmer
                    audioFile={pendingAudioFile}
                    onConfirm={(trimmedFile) => {
                      handleAudioTrimConfirm(trimmedFile);
                      setShowAudioTrimmer(false);
                    }}
                    onCancel={() => {
                      setShowAudioTrimmer(false);
                      setPendingAudioFile(null);
                    }}
                  />
                )}
              </Box>

              <Box className="mt-4 flex flex-col sm:flex-row gap-5">
                <Button
                  onClick={handleSaveDraft}
                  className="flex-1 py-4.5 px-8 bg-white rounded-[20px] text-[15px] font-semibold text-gray-800 border border-[#e5e7eb] shadow-sm hover:bg-[#f9fafb] transition-all flex items-center justify-center gap-3"
                >
                  <RiDraftFill size={20} />
                  Save Draft
                </Button>

                <DownloadActionButton
                  onClick={handleDownloadRequest}
                  disabled={!previewData}
                  isExportingVideo={isExportingVideo}
                  exportProgress={exportProgress}
                  label="Download HD Video"
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box className="mt-10 md:mt-14">
        <ProductExploreHeader
          seo={template.seo}
          videoName={template.data.video_name}
          categoryId={template.data.category_id}
          hierarchy={template.category_hierarchy}
        />
      </Box>

      {suggestedTemplateCards.length > 0 && (
        <Box
          className="max-w-7xl mx-auto mt-1 mb-1 py-3 px-2 sm:px-3 rounded-xl bg-slate-50 border border-slate-100">
          <Typography
            variant="h2"
            className="text-sm font-bold text-gray-900 mb-2"
          >
            {template.data.category_name}
          </Typography>

          <Box className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-2 sm:gap-3">
            {suggestedTemplateCards.map((card) => (
              <Box key={card.string_id} className="min-w-0 w-full">
                <TemplateBox
                  template={card}
                  isTouchDevice={isTouchDevice}
                  priority={false}
                />
              </Box>
            ))}
          </Box>
        </Box>
      )}
      {productSeoContent && (
        <ContentBox
          value={productSeoContent}
          hasBgImage={false}
          index={0}
          variant="subcategoryHero"
        />
      )}

      {pageReviewsPayload && (
        <Box className="mt-10 relative overflow-visible">
          <WritePageReview
            key={template.data.string_id}
            id={template.data.string_id}
            type={API_TYPE.TYPE_REVIEW_PRODUCT}
            data={pageReviewsPayload}
            isLoggedIn={isLoggedIn}
          />
        </Box>
      )}

      {/* Mobile Sticky Bottom Action Bar */}
      <Box id="mobile-sticky-action-bar"
        className={`fixed bottom-0 left-0 right-0 z-50 sm:hidden px-4 bg-linear-to-t from-rose-50 via-white/70 to-transparent pointer-events-none transition-[padding] duration-300 will-change-transform ${isKeyboardOpen ? "pb-3 pt-5" : "pb-6 pt-12"}`}>
        <Box
          className={`bg-white/75 backdrop-blur-2xl border border-white/60 ring-1 ring-rose-100 flex items-center pointer-events-auto transition-[padding,border-radius,gap,box-shadow] duration-300 ${isKeyboardOpen ? "rounded-[22px] p-2 gap-2 shadow-[0_-8px_30px_rgba(244,63,94,0.12)]" : "rounded-[28px] p-2.5 gap-3 shadow-[0_-12px_50px_rgba(244,63,94,0.15)]"}`}>
          <Box className="flex items-center shrink-0">
            <Box
              className={`relative overflow-hidden border border-white/70 shadow-md transition-[width,height,border-radius] duration-300 ${isKeyboardOpen ? "h-12 w-12 rounded-xl" : "h-16 w-16 rounded-2xl"}`}>
              <NonDraggableImage
                src={template.data.video_thumb}
                alt={template.data.video_name}
                className="h-full w-full object-cover"
              />
              <Box className="absolute inset-0 bg-black/3" />
            </Box>
          </Box>

          <Box
            className={`flex items-center grow transition-[gap] duration-300 ${isKeyboardOpen ? "gap-2" : "gap-2"}`}>
            <Button onClick={openFullscreenPreview}
              className={`flex-1 flex items-center justify-center gap-1.5 rounded-full border border-rose-200/80 bg-white/90 backdrop-blur-md text-rose-600 font-bold active:scale-95 transition-[padding,font-size,border-radius] duration-300 ${isKeyboardOpen ? "py-2.5 px-3 text-[12px]" : "py-3.5 px-3 sm:px-6 text-[13px]"}`}>
              <Eye size={15} strokeWidth={2.5} />
              Preview
            </Button>

            <DownloadActionButton
              onClick={handleDownloadRequest}
              disabled={!previewData}
              isExportingVideo={isExportingVideo}
              exportProgress={exportProgress}
              label="Download"
              subtitle=""
              showIcon={false}
              isCompact={isKeyboardOpen}
            />
          </Box>
        </Box>
      </Box>

      <Footer />
      {showDownloadPopup && (
        <DownloadDetailsPopup
          open={showDownloadPopup}
          onClose={() => {
            setShowDownloadPopup(false);
            dispatch(setPlayingVideo(template.data.string_id));
          }}
          // onPay={handleExportVideo}
          templateInfo={{
            name: template.data.video_name,
            payment: template.data.payment,
            stringId: template.data.string_id,
          }}
          currency={currency}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
      {showResolutionModal && (
        <ResolutionSelectModal
          open={showResolutionModal}
          onClose={() => {
            setShowResolutionModal(false);
            dispatch(setPlayingVideo(template.data.string_id));
          }}
          onConfirm={handleResolutionConfirm}
          width={template.data.width}
          height={template.data.height}
          isExporting={isExportingVideo}
          exportProgress={exportProgress}
          onCancelExport={handleCancelExport}
        />
      )}
      {showRedirectModal && (
        <ExporterRedirectModal
          open={showRedirectModal}
          onClose={() => {
            setShowRedirectModal(false);
            setRedirectDraftId(null);
          }}
          draftId={redirectDraftId}
        />
      )}
      {previewData && (
        <FullscreenPreview
          isOpen={showFullscreenPreview}
          onClose={closeFullscreenPreview}
          animationData={previewData}
          audioUrl={effectiveAudioUrl}
          templateId={fullscreenPreviewTemplateId}
          onDownloadRequest={handleDownloadRequest}
          isExportingVideo={isExportingVideo}
          exportProgress={exportProgress}
        />
      )}
      <WhatsAppFloatButton />
    </>
  );
};

export default ProductPage;
