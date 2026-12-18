"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/services/api";
import toast from "react-hot-toast";
import { IProductPageData } from "@/interface/iIVideoTemplate";
import { EditableLayer } from "@/interface/iLottieJson";
import { Box, Typography, Button, NonDraggableImage } from "@/components/ui-elements/index";
import { Trash2 } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";

interface LocalDraft {
    id: string;
    templateId: number;
    stringId: string;
    formValues?: Record<string, string>;
    textLayers?: EditableLayer[];
    imageLayers?: EditableLayer[];
    updatedAt: string;
}

interface DraftItem {
    key: string;
    draft: LocalDraft;
    template?: IProductPageData;
}

export default function DraftList() {
    const [drafts, setDrafts] = useState<DraftItem[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [paginationData, setPaginationData] = useState<any>(null);
    const router = useRouter();
    const [draftToDelete, setDraftToDelete] = useState<DraftItem | null>(null);
    const userInfo = useSelector((state: RootState) => state.actions.userInfo);
    // const draftOwnerId = useMemo(
    //     () =>
    //         authUser?.uid ||
    //         getSession() ||
    //         userInfo?.user?.uid ||
    //         userInfo?.user_details?.uid ||
    //         "",
    //     [authUser?.uid, userInfo?.user?.uid, userInfo?.user_details?.uid],
    // );

    const draftOwnerId = userInfo?.user?.uid;

    useEffect(() => {
        if (!draftOwnerId) {
            setIsLoading(false);
            return;
        }

        /* Commented out old local storage draft loading
        if (typeof window === "undefined") return;
        const collected: DraftItem[] = [];
        const prefix = `videoDraft:${draftOwnerId}:`;

        for (let i = 0; i < window.localStorage.length; i++) {
            const key = window.localStorage.key(i);
            if (!key || !key.startsWith(prefix)) continue;

            const raw = window.localStorage.getItem(key);
            if (!raw) continue;

            try {
                const draft = JSON.parse(raw) as LocalDraft;
                collected.push({ key, draft });
            } catch (e) {
                // console.error("Failed to parse draft from localStorage", e);
            }
        }

        collected.sort((a, b) => {
            const aTime = new Date(a.draft.updatedAt).getTime();
            const bTime = new Date(b.draft.updatedAt).getTime();
            return bTime - aTime;
        });

        setDrafts(collected);

        if (collected.length === 0) {
            setIsLoading(false);
            return;
        }

        Promise.all(
            collected.map(async (item) => {
                try {
                    const res = await api.getTemplate({ slug: item.draft.stringId });
                    return { key: item.key, template: res.data };
                } catch {
                    return null;
                }
            })
        )
            .then((results) => {
                setDrafts((prev) =>
                    prev.map((d) => {
                        const match = results.find((r) => r && r.key === d.key);
                        return match ? { ...d, template: match.template } : d;
                    })
                );
            })
            .finally(() => setIsLoading(false));
        */

        // New API Call to load drafts list from backend
        setIsLoading(true);
        api.getDraftList({ page: currentPage })
            .then((res) => {
                if (res && res.success && Array.isArray(res.drafts)) {
                    const mappedDrafts: DraftItem[] = res.drafts.map((bItem: any) => ({
                        key: `backendDraft:${bItem.string_id}`,
                        draft: {
                            id: bItem.string_id, // string_id is used for editing url /draft/[draftId]
                            templateId: bItem.template_id,
                            stringId: bItem.template_id,
                            updatedAt: bItem.last_updated_at,
                        },
                        template: {
                            success: true,
                            statusCode: 200,
                            msg: "",
                            type: "product_page",
                            data: {
                                video_id: bItem.template_id,
                                video_name: bItem.template_name,
                                video_thumb: bItem.template_thumb,
                                string_id: bItem.template_id,
                                payment: 0,
                                is_premium: 0,
                            }
                        }
                    }));
                    setDrafts(mappedDrafts);
                    setPaginationData(res.pagination || null);
                } else {
                    setDrafts([]);
                    setPaginationData(null);
                }
            })
            .catch(() => {
                setDrafts([]);
                setPaginationData(null);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [draftOwnerId, currentPage]);

    const handleContinue = (item: DraftItem) => {
        router.push(`/draft/${item.draft.id}`);
    };

    const handleDelete = (item: DraftItem) => {

        // window.localStorage.removeItem(item.key);
        // setDrafts((prev) => prev.filter((d) => d.key !== item.key));


        // New API delete logic
        api.deleteDraft({ draft_id: item.draft.id })
            .then((res) => {
                if (res && res.success) {
                    setDrafts((prev) => prev.filter((d) => d.key !== item.key));
                    toast.success("Draft deleted successfully.");
                } else {
                    toast.error(res?.msg || "Failed to delete draft.");
                }
            })
            .catch(() => {
                toast.error("Failed to delete draft.");
            });
    };

    const handlePageChange = (page: number) => {
        if (page >= 1 && paginationData && page <= paginationData.last_page) {
            setCurrentPage(page);
        }
    };

    const formatDate = (iso: string) => {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return iso || "-";
        return d.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };


    return (
        <Box className="min-h-screen bg-[#f5f5f7]">
            <Box className="max-w-6xl mx-auto px-4 py-10">
                <Typography
                    variant="h1"
                    textSize="max-sm:text-[32px] md:text-[56px]"
                    className="font-bold text-[#111827] mb-6"
                >
                    My Drafts

                </Typography>

                {/* DESKTOP TABLE */}
                <Box className="hidden md:block bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                    <Box className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto] gap-4 px-6 py-3 bg-gray-50 border-b border-gray-100">
                        <Typography variant="p" textSize="text-xs" className="font-semibold text-gray-500 uppercase">
                            Template
                        </Typography>
                        <Typography variant="p" textSize="text-xs" className="font-semibold text-gray-500 uppercase">
                            Saved On
                        </Typography>
                        <Typography variant="p" textSize="text-xs" className="font-semibold text-gray-500 uppercase text-right">
                            Action
                        </Typography>
                    </Box>

                    {isLoading ? (
                        <Box className="px-6 py-10 text-center">
                            <Typography variant="p" textSize="text-sm" className="text-gray-400">
                                Loading drafts...
                            </Typography>
                        </Box>
                    ) : drafts.length === 0 ? (
                        <Box className="px-6 py-10 text-center">
                            <Typography variant="p" textSize="text-sm" className="text-gray-400">
                                You don&apos;t have any drafts yet.
                            </Typography>
                        </Box>
                    ) : (
                        drafts.map((item) => (
                            <Box
                                key={item.key}
                                className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto] gap-4 px-6 py-4 items-center border-t hover:bg-gray-50"
                            >
                                <Box className="flex items-center gap-4">
                                    <Box className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 border relative">
                                        {item.template?.data.video_thumb ? (
                                            <NonDraggableImage
                                                src={item.template.data.video_thumb}
                                                alt={item.template.data.video_name || "Draft thumbnail"}
                                                width={56}
                                                height={56}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : null}
                                    </Box>
                                    <Box>
                                        <Typography variant="p" textSize="text-sm" className="font-semibold">
                                            {item.template?.data.video_name}
                                        </Typography>
                                        <Button
                                            onClick={() => handleContinue(item)}
                                            className="text-rose-700 font-semibold mt-1"
                                        >
                                            Continue Editing →
                                        </Button>
                                    </Box>
                                </Box>

                                <Typography variant="p" textSize="text-sm" className="text-gray-600">
                                    {formatDate(item.draft.updatedAt)}
                                </Typography>

                                <Button
                                    onClick={() => setDraftToDelete(item)}
                                    className="text-red-500 flex items-center gap-1 justify-end text-center"
                                >
                                    <Trash2 size={20} className="text-red-500" />
                                    Delete
                                </Button>
                            </Box>
                        ))
                    )}
                </Box>
                <Box className="md:hidden space-y-4" aria-busy={isLoading}>
                    {isLoading ? (
                        [0, 1, 2].map((i) => (
                            <Box
                                key={`draft-mobile-skeleton-${i}`}
                                className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 overflow-hidden"
                            >
                                <Box
                                    className="rounded-xl bg-gray-200 mb-3 h-40 w-full shrink-0 animate-pulse"
                                    aria-hidden
                                />
                                <Box className="h-4 bg-gray-200 rounded-md w-4/5 max-w-sm mb-2 animate-pulse" aria-hidden />
                                <Box className="h-3 bg-gray-200 rounded-md w-2/5 max-w-45 mb-4 animate-pulse" aria-hidden />
                                <Box className="flex justify-between items-center mt-3 gap-3">
                                    <Box className="h-4 bg-gray-200 rounded-md w-32 animate-pulse" aria-hidden />
                                    <Box className="h-9 w-9 bg-gray-200 rounded-md shrink-0 animate-pulse" aria-hidden />
                                </Box>
                            </Box>
                        ))
                    ) : drafts.length === 0 ? (
                        <Box className="bg-white rounded-2xl shadow-md border border-gray-100 px-4 py-10 text-center">
                            <Typography variant="p" textSize="text-sm" className="text-gray-400">
                                You don&apos;t have any drafts yet.
                            </Typography>
                        </Box>
                    ) : (
                        drafts.map((item, index) => (
                            <Box
                                key={item.key}
                                className="bg-white rounded-2xl shadow-md border border-gray-100 p-4"
                            >
                                <Box className="rounded-xl overflow-hidden mb-3 h-40 min-h-40 bg-gray-100 shrink-0 relative">
                                    {item.template?.data.video_thumb ? (
                                        <NonDraggableImage
                                            src={item.template.data.video_thumb}
                                            alt={item.template.data.video_name || "Draft thumbnail"}
                                            width={400}
                                            height={160}
                                            className="w-full h-40 object-cover"
                                            loading={index === 0 ? "eager" : "lazy"}
                                        />
                                    ) : null}
                                </Box>

                                <Typography variant="p" textSize="text-sm" className="font-semibold">
                                    IM{item.template?.data.video_id ?? item.draft.templateId} |{" "}
                                    {item.template?.data.video_name}
                                </Typography>

                                <Typography variant="p" textSize="text-xs" className="text-gray-500 mt-1">
                                    Saved on {formatDate(item.draft.updatedAt)}
                                </Typography>

                                <Box className="flex justify-between items-center mt-3 min-h-11">
                                    <Button
                                        onClick={() => handleContinue(item)}
                                        className="text-rose-700 font-semibold"
                                    >
                                        Continue Editing →
                                    </Button>

                                    <Button
                                        onClick={() => setDraftToDelete(item)}
                                        className="text-red-500 min-h-11 min-w-11 flex items-center justify-center"
                                        aria-label="Delete draft"
                                    >
                                        <Trash2 size={20} className="text-red-500" />

                                    </Button>
                                </Box>
                            </Box>
                        ))
                    )}
                </Box>

                {/* PAGINATION UI */}
                {paginationData && paginationData.last_page > 1 && (
                    <Box className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                        <Typography variant="p" textSize="text-sm" className="text-gray-500">
                            Showing <span className="font-semibold text-gray-900">{paginationData.from || 0}</span> to{" "}
                            <span className="font-semibold text-gray-900">{paginationData.to || 0}</span> of{" "}
                            <span className="font-semibold text-gray-900">{paginationData.total || 0}</span> drafts
                        </Typography>
                        <Box className="flex items-center gap-1 sm:gap-2 flex-wrap">
                            <Button
                                disabled={currentPage === 1}
                                onClick={() => handlePageChange(currentPage - 1)}
                                className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition ${currentPage === 1
                                    ? "bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed"
                                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                                    }`}
                            >
                                Prev
                            </Button>
                            {paginationData.links?.map((link: any, idx: number) => {
                                if (typeof link.page !== 'number') return null;
                                return (
                                    <Button
                                        key={`page-link-${idx}`}
                                        onClick={() => handlePageChange(link.page)}
                                        className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition ${link.active
                                            ? "bg_linear text-white border border-white"
                                            : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                                            }`}
                                    >
                                        {link.label}
                                    </Button>
                                );
                            })}
                            <Button
                                disabled={currentPage === paginationData.last_page}
                                onClick={() => handlePageChange(currentPage + 1)}
                                className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition ${currentPage === paginationData.last_page
                                    ? "bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed"
                                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                                    }`}
                            >
                                Next
                            </Button>
                        </Box>
                    </Box>
                )}

                <Box className="mt-6 max-w-sm min-h-35">
                    <Box className="bg-white border rounded-2xl shadow-sm p-4">
                        <Typography variant="p" textSize="text-sm" className="font-semibold mb-1">
                            Draft Actions
                        </Typography>
                        <Typography variant="p" textSize="text-md" className="text-gray-500">
                            You can save drafts while editing and come back later to continue
                            from where you left off. Only text changes are stored in drafts.
                        </Typography>
                    </Box>
                </Box>
            </Box>
            {draftToDelete && (
                <Box className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
                    <Box className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200">
                        <Box className="flex justify-center mb-4">
                            <Box className="w-14 h-14 flex items-center justify-center rounded-full bg-red-100">
                                <Trash2 size={22} className="text-red-500" />
                            </Box>
                        </Box>
                        <Typography
                            variant="p"
                            textSize="text-lg"
                            className="font-semibold text-gray-900 text-center"
                        >
                            Delete Draft?
                        </Typography>
                        <Typography
                            variant="p"
                            textSize="text-sm"
                            className="text-gray-500 text-center mt-2 leading-relaxed"
                        >
                            You are about to permanently delete
                            <span className="font-semibold text_linear">
                                {" "}
                                {draftToDelete?.template?.data?.video_name ||
                                    `IM${draftToDelete?.draft.templateId}`}
                            </span>
                            . This action cannot be undone.
                        </Typography>
                        <Box className="flex gap-3 mt-6">
                            <Button
                                onClick={() => setDraftToDelete(null)}
                                className="flex-1 py-2.5 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={() => {
                                    handleDelete(draftToDelete);
                                    setDraftToDelete(null);
                                }}
                                className="flex-1 py-2.5 rounded-xl bg-red-600 text-white  transition shadow-sm"
                            >
                                Delete
                            </Button>
                        </Box>
                    </Box>
                </Box>
            )}
        </Box>
    );
}
