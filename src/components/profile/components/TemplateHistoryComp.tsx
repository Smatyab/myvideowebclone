"use client";

import Link from "next/link";
import { Box, NonDraggableImage, Typography, Span, Button, ALink } from "@/components/ui-elements";
import { IPurchaseHistory } from "@/interface/iUser";
import LoadMoreButton from "@/components/pagination/LoadMoreButton";
import { Clock, CalendarDays, Pencil } from "lucide-react"

export interface TemplateHistoryLoadMoreProps {
    isLoading: boolean;
    isLastPage: boolean;
    pageNo: number;
    hasError: boolean;
    onLoadMore: (nextPage: number) => void;
    onRetryLoadMore: () => void;
}

export interface TemplateHistoryCompProps {
    items: IPurchaseHistory[];
    loadMore?: TemplateHistoryLoadMoreProps;
}
export default function TemplateHistoryComp({
    items,
    loadMore,
}: TemplateHistoryCompProps) {
    return (
        <Box className="w-full max-w-full sm:bg-linear-to-br sm:from-rose-50 sm:to-rose-100/40 sm:border sm:border-rose-100 sm:backdrop-blur-xl sm:rounded-[36px] sm:shadow-xl sm:shadow-rose-100/30 sm:p-8">
            <Typography variant="h2" className="font-bold text-slate-900 mb-1">
                Template purchase history
            </Typography>

            <Typography textSize="text-slate-700" className=" mb-6">
                View all your purchased templates in one place.
            </Typography>

            {items.length === 0 ? (
                <Box className="rounded-[28px] border border-slate-100 bg-white p-8 text-center">
                    <Typography className="mb-4 font-semibold text-slate-800">
                        You haven&apos;t purchased any templates yet!
                    </Typography>
                    <Link
                        href="/"
                        className="inline-flex rounded-2xl bg-linear-to-r from-[#FF8FA3] to-[#FF5B5B] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-rose-200/50 hover:opacity-95"
                    >
                        Explore more templates
                    </Link>
                </Box>
            ) : (
                <Box className="space-y-3 w-full">
                    <Box className="hidden grid-cols-[80px_3.5fr_1.8fr_1.8fr_1fr_1fr_1.2fr] gap-6 rounded-[28px] border border-slate-100 bg_linear px-5 py-4 text-sm font-semibold text-white lg:grid">
                        <Typography>Template</Typography>
                        <Typography>Name</Typography>
                        <Typography className="whitespace-nowrap">Transaction Id</Typography>
                        <Typography>Date</Typography>
                        <Typography>Amount</Typography>
                        <Typography>Status</Typography>
                        <Typography>Action</Typography>
                    </Box>
                    {items.map((item, index) => {
                        const product = item.products?.[0];
                        const productImage = product?.image || item.image || "";
                        const productName = product?.name || item.name || "-";
                        const templateId = product?.id || item.id || "";
                        const purchaseDate = String(item.purchase_date ?? "").split(" ");
                        const time = purchaseDate[1];
                        const date = purchaseDate[0];
                        const slug = product?.slug || "";
                        // const editUrl = slug ? (slug.startsWith("/") ? slug : `/${slug}`) : `/templates/p/${templateId}`;
                        const editUrl = slug ? (slug.startsWith("/") ? slug : `/${slug}`) : `/${templateId}`;

                        return (
                            <Box
                                key={`${item.transaction_id}-${templateId || index}-${index}`}
                                className="rounded-[28px] border border-slate-100 bg-white p-3 transition-all hover:shadow-md sm:p-5"
                            >
                                <Box className="flex items-center gap-3 lg:hidden">
                                    <Box className="h-21.25 w-21.25 shrink-0 overflow-hidden rounded-2xl shadow-sm bg-slate-100">
                                        <NonDraggableImage
                                            src={productImage}
                                            alt={productName}
                                            className="h-full w-full object-cover"
                                        />
                                    </Box>

                                    <Box className="flex-1 min-w-0">
                                        <Typography
                                            className="font-bold text-slate-900 leading-snug line-clamp-2"
                                            textSize="text-sm"
                                        >
                                            {productName}
                                        </Typography>
                                        <Typography className="text-slate-500 text-xs mt-0.5 truncate">
                                            {item.transaction_id}
                                        </Typography>
                                        <Box className="flex items-center gap-2 mt-1 flex-wrap">
                                            {date && (
                                                <Typography className="flex items-center gap-1 text-xs text-slate-500">
                                                    <CalendarDays className="h-3.5 w-3.5" />

                                                    <Span className="truncate">
                                                        {date}
                                                    </Span>
                                                </Typography>
                                            )}
                                            {time && (
                                                <Typography className="flex items-center gap-1 text-xs text-slate-500">
                                                    <Clock className="h-3.5 w-3.5" />

                                                    <Span className="truncate">
                                                        {time}
                                                    </Span>
                                                </Typography>
                                            )}
                                        </Box>
                                    </Box>

                                    <Box className="flex items-center gap-2 shrink-0">
                                        <Box className="flex flex-col items-end gap-2">
                                            <Typography className="inline-flex items-center rounded-full border border-rose-200 bg-linear-to-r from-rose-50 to-pink-50 px-3 py-1 text-sm font-bold text-rose-600 shadow-sm">
                                                {item.amount}
                                            </Typography>
                                            <Typography
                                                className="font-semibold uppercase text-xs"
                                                style={{ color: item.color }}
                                            >
                                                {item.status}
                                            </Typography>
                                            <Link
                                                href={editUrl}
                                                className="inline-flex items-center justify-center rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 transition-colors duration-150 hover:bg-rose-100"
                                            >
                                                Edit
                                            </Link>
                                        </Box>
                                    </Box>
                                </Box>


                                <Box className="hidden lg:grid lg:grid-cols-[80px_3.5fr_1.8fr_1.8fr_1fr_1fr_1.2fr] lg:items-center lg:gap-4">
                                    <Box className="h-16 w-16 overflow-hidden rounded-2xl shadow-sm bg-slate-100">
                                        <NonDraggableImage
                                            src={productImage}
                                            alt={productName}
                                            className="h-full w-full object-cover"
                                        />
                                    </Box>
                                    <Box className="min-w-0 pr-5 ">
                                        <Typography
                                            className="font-bold text-slate-900 line-clamp-2"
                                            textSize="text-md"
                                            title={productName}
                                        >
                                            {productName}
                                        </Typography>
                                    </Box>
                                    <Typography className="text-slate-700 truncate" title={item.transaction_id}>
                                        {item.transaction_id}
                                    </Typography>
                                    <Typography className="text-slate-700 truncate" title={item.purchase_date}>
                                        {item.purchase_date}
                                    </Typography>
                                    <Typography className="inline-flex max-w-fit items-center rounded-full border border-rose-200 bg-linear-to-r from-rose-50 to-pink-50 px-4 py-1.5 text-sm font-bold text-rose-600 shadow-sm">
                                        {item.amount}
                                    </Typography>
                                    <Typography
                                        className="font-semibold uppercase"
                                        style={{ color: item.color }}
                                    >
                                        {item.status}
                                    </Typography>
                                    <Box className="flex justify-end">
                                        <ALink
                                            href={editUrl}
                                            className="group relative inline-flex items-center justify-center gap-2 h-11 px-4 rounded-2xl border border-rose-200/80 bg-linear-to-br from-rose-50 via-white to-pink-50 text-rose-600 font-semibold text-sm shadow-sm shadow-rose-100/60 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-md hover:shadow-rose-200/50 hover:bg-rose-100 active:scale-[0.96] focus:outline-none focus:ring-2 focus:ring-rose-200"
                                        >
                                            <Pencil className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                                            <Span>
                                                Edit
                                            </Span>
                                        </ALink>
                                    </Box>
                                </Box>
                            </Box>
                        );
                    })}
                </Box>
            )}

            {loadMore && items.length > 0 && (
                <LoadMoreButton
                    isLoading={loadMore.isLoading}
                    isLastPage={loadMore.isLastPage}
                    onClick={(_paginate, nextPage) => {
                        loadMore.onLoadMore(Number(nextPage));
                    }}
                    isLoggedIn={true}
                    currentPage={loadMore.pageNo}
                    hasError={loadMore.hasError}
                    onRetryClick={loadMore.onRetryLoadMore}
                />
            )}
        </Box>
    );
}
