"use client";

import { useAuth } from "@/components/authentication/AuthContext";
import { Box, Button, NonDraggableImage, Typography } from "@/components/ui-elements/index";
import { IProductPageData } from "@/interface/iIVideoTemplate";
import api from "@/services/api";
import { calculatePaddingBottom } from "@/utils/screen-size";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

interface DraftItem {
    key: string;
    draft: {
        id: string;
        templateId: number;
        stringId: string;
        updatedAt: string;
    };
    template?: IProductPageData;
}

export default function RecentDesigns() {
    const [drafts, setDrafts] = useState<DraftItem[]>([]);
    const router = useRouter();
    const { user: authUser, userLoading } = useAuth();
    const draftOwnerId = useMemo(
        () => authUser?.uid ?? "",
        [authUser?.uid],
    );

    useEffect(() => {
        if (!draftOwnerId) {
            setDrafts([]);
            return;
        }
        api.getDraftList({ page: 1 })
            .then((res) => {
                if (res && res.success && Array.isArray(res.drafts)) {
                    const mappedDrafts: DraftItem[] = res.drafts
                        .slice(0, 6)
                        .map((item: any) => ({
                            key: `backendDraft:${item.string_id}`,
                            draft: {
                                id: item.string_id,
                                templateId: item.template_id,
                                stringId: item.template_id,
                                updatedAt: item.last_updated_at || item.updated_at || new Date().toISOString(),
                            },
                            template: {
                                success: true,
                                statusCode: 200,
                                msg: "",
                                type: "product_page",
                                data: {
                                    video_id: item.template_id,
                                    video_name: item.template_name,
                                    video_thumb: item.template_thumb,
                                    string_id: item.template_id,
                                    width: item.width || 1080,
                                    height: item.height || 1920,
                                    payment: 0 as any,
                                    is_premium: 0,
                                } as any,
                            },
                        }));
                    setDrafts(mappedDrafts);
                } else {
                    setDrafts([]);
                }
            })
            .catch(() => {
                setDrafts([]);
            })
            .finally(() => {
            });
    }, [draftOwnerId]);

    if (userLoading || !authUser || drafts.length === 0) return null;

    const handleContinue = (item: DraftItem) => {
        router.push(`/draft/${item.draft.id}`);
    };

    return (
        <Box className="py-4 bg-white px-4 mb-3">
            <Box className="max-w-6xl mx-auto">
                <Box className="flex justify-between items-end mb-6">
                    <Box>
                        <Typography
                            variant="h2"
                            textSize="text-[24px] md:text-[30px]"
                            className="font-bold text-[#1A1A1A] leading-tight"
                        >
                            Your Recent Designs
                        </Typography>
                        <Typography variant="p" className="text-gray-500 mt-1 text-sm">
                            Continue where you left off
                        </Typography>
                    </Box>

                    <Button
                        onClick={() => router.push("/drafts")}
                        className="text-rose-700 font-semibold hover:underline hidden md:block text-sm"
                    >
                        View All →
                    </Button>
                </Box>

                <Box className="flex overflow-x-auto gap-4 pb-4 no-scrollbar">
                    {drafts.map((item) => {
                        return (
                            <Box
                                key={item.key}
                                className="w-35 md:w-42.5 shrink-0 group cursor-pointer"
                                onClick={() => handleContinue(item)}
                            >
                                <Box
                                    className="relative w-full rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm transition-all duration-300 group-hover:shadow-lg group-hover:scale-[1.02]"
                                    style={{
                                        paddingBottom: calculatePaddingBottom(1080, 1920),
                                    }}
                                >
                                    {item.template?.data?.video_thumb ? (
                                        <NonDraggableImage
                                            src={item.template.data.video_thumb}
                                            alt={item.template.data.video_name || "Draft preview"}
                                            className="absolute inset-0 w-full h-full object-cover"
                                            width={1080}
                                            height={1920}
                                        />
                                    ) : (
                                        <Box className="absolute inset-0 w-full h-full flex items-center justify-center text-gray-300 text-sm">
                                            Loading...
                                        </Box>
                                    )}

                                    <Box className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <Box className="bg-white text-gray-900 px-4 py-1.5 text-sm rounded-full font-semibold shadow-md">
                                            Edit
                                        </Box>
                                    </Box>
                                </Box>

                                <Box className="mt-3">
                                    <Typography
                                        variant="p"
                                        className="font-semibold text-sm text-[#1A1A1A]"
                                    >
                                        {item.template?.data?.video_name ||
                                            `Draft ${item.draft.templateId}`}
                                    </Typography>

                                    <Typography
                                        variant="p"
                                        textSize="text-[11px]"
                                        className="text-gray-400 mt-1 uppercase tracking-wide"
                                    >
                                        {new Date(item.draft.updatedAt).toLocaleDateString()}
                                    </Typography>
                                </Box>
                            </Box>
                        );
                    })}
                </Box>

                <Box className="md:hidden mt-0 text-center">
                    <Button
                        onClick={() => router.push("/drafts")}
                        className="text-rose-700 font-semibold text-sm"
                    >
                        View All →
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}
