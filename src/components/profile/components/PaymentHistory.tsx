"use client";

import { useState } from "react";
import { Box, Typography, Span, Button, Table, THead, TBody, Tr, Th, Td } from "@/components/ui-elements";
import { ISubPlan, IUserBase } from "@/interface/iUser";
import { Download, Calendar, Users, Star } from "lucide-react";
import toast from "react-hot-toast";
import { generateInvoicePDF } from "./Invoice";

interface Props {
    items: ISubPlan[];
    userBase: IUserBase;
}

export default function PaymentHistory({ items, userBase }: Props) {
    const [downloadingInvoiceKey, setDownloadingInvoiceKey] = useState<string | null>(null);

    const handleDownloadInvoice = async (item: ISubPlan, invoiceKey: string) => {
        if (downloadingInvoiceKey) return;

        setDownloadingInvoiceKey(invoiceKey);
        try {
            await generateInvoicePDF(item, userBase);
        } catch (error) {
            toast.error("Failed to generate invoice");
        } finally {
            setDownloadingInvoiceKey(null);
        }
    };

    return (
        <Box className="w-full max-w-full sm:bg-linear-to-br sm:from-rose-50 sm:to-rose-100/40 sm:border sm:border-rose-100 sm:backdrop-blur-xl sm:rounded-[36px] sm:shadow-xl sm:shadow-rose-100/30 sm:p-8">
            <Typography variant="h2" className="font-bold text-slate-900 mb-1">
                Transaction History
            </Typography>

            <Typography className="text-slate-500 mb-6 text-sm">
                All your subscription payments
            </Typography>

            {items.length === 0 ? (
                <Box className="rounded-[28px] border border-slate-100 bg-white p-8 text-center">
                    <Typography className="font-semibold text-slate-800">
                        No subscription history found!
                    </Typography>
                </Box>
            ) : (
                <Box className="w-full overflow-x-auto">
                    {/* Desktop View (Table Layout) */}
                    <Box className="hidden md:block overflow-x-auto rounded-2xl border border-rose-100/50 shadow-xs mb-4" >
                        <Table className="w-full text-sm border-collapse" id="txTable">
                            <THead className="sticky top-0 z-1">
                                <Tr className="bg_linear text-white">
                                    <Th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider rounded-tl-2xl">Plan Name</Th>
                                    <Th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Transaction ID</Th>
                                    <Th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Start Date</Th>
                                    <Th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">End Date</Th>
                                    <Th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Validity</Th>
                                    <Th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Users</Th>
                                    <Th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Payment Method</Th>
                                    <Th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Status</Th>
                                    <Th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Price</Th>
                                    <Th className="text-center px-4 py-3.5 text-xs font-semibold uppercase tracking-wider rounded-tr-2xl">Invoice</Th>
                                </Tr>
                            </THead>
                            <TBody>
                                {items.map((item: ISubPlan, index: number) => {
                                    const startDate = item.purchase_date ? item.purchase_date.split(" ")[0] : "-";
                                    const endDate = item.billing_date ? item.billing_date.split(" ")[0] : "-";
                                    const invoiceKey = `${item.transaction_id || "invoice"}-${index}`;
                                    const isDownloading = downloadingInvoiceKey === invoiceKey;

                                    return (
                                        <Tr key={index} className={`bg-[#FFFFFF] hover:bg-[#5961f80a] ${index % 2 === 0 ? 'border-b border-gray-50 bg-gray-50' : ''}`}>
                                            <Td className="px-6 py-4 text-[16px] flex gap-2 items-center whitespace-nowrap font-semibold text-gray-900 tracking-wide">
                                                <Span className="bg_linear p-1 rounded-lg"><Star className="w-[18px] h-[18px] text-white" /></Span> {item.package_name}
                                            </Td>
                                            <Td className="px-3 py-4 whitespace-nowrap text-gray-500">
                                                {item.transaction_id}
                                            </Td>
                                            <Td className="px-3 py-4 whitespace-nowrap text-gray-500">
                                                {startDate}
                                            </Td>
                                            <Td className="px-3 py-4 whitespace-nowrap text-gray-500">
                                                {endDate}
                                            </Td>
                                            <Td className="px-3 py-4 whitespace-nowrap text-gray-500">
                                                {item.validity}
                                            </Td>
                                            <Td className="px-3 py-4 whitespace-nowrap text-gray-500">
                                                1 User
                                            </Td>
                                            <Td className="px-3 py-4 whitespace-nowrap text-gray-500 uppercase">
                                                {item.method}
                                            </Td>
                                            <Td className="px-3 py-4 whitespace-nowrap">
                                                <Span
                                                    className="text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase inline-block text-center whitespace-nowrap"
                                                    style={{
                                                        backgroundColor: `${item.color}15`,
                                                        color: item.color,
                                                        border: `1px solid ${item.color}30`
                                                    }}
                                                >
                                                    {item.status}
                                                </Span>
                                            </Td>
                                            <Td className="px-3 py-4 whitespace-nowrap text-rose-600 font-bold">
                                                {item.amount}
                                            </Td>
                                            <Td className="px-3 py-4 whitespace-nowrap text-center">
                                                <Button
                                                    onClick={() => handleDownloadInvoice(item, invoiceKey)}
                                                    className="group relative inline-flex items-center justify-center rounded-2xl border border-rose-200/80 bg-linear-to-br from-rose-50 via-white to-pink-50 text-rose-600 font-semibold p-2 shadow-sm shadow-rose-100/60 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-md hover:shadow-rose-200/50 hover:bg-rose-100 active:scale-[0.96] focus:outline-none"
                                                    title="Download Invoice"
                                                    disabled={isDownloading}
                                                >
                                                    {isDownloading ? (
                                                        <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-rose-600"></span>
                                                    ) : (
                                                        <Download className="h-4 w-4" />
                                                    )}
                                                </Button>
                                            </Td>
                                        </Tr>
                                    );
                                })}
                            </TBody>
                        </Table>
                    </Box>

                    {/* Mobile View (Card List Layout) */}
                    <Box className="flex flex-col gap-3 md:hidden">
                        {items.map((item, index) => {
                            const startDate = item.purchase_date ? item.purchase_date.split(" ")[0] : "-";
                            const endDate = item.billing_date ? item.billing_date.split(" ")[0] : "-";
                            const invoiceKey = `${item.transaction_id || "invoice"}-${index}-mob`;
                            const isDownloading = downloadingInvoiceKey === invoiceKey;

                            return (
                                <Box
                                    key={`${item.transaction_id}-${index}-mob`}
                                    className="rounded-[28px] border border-slate-100 bg-white p-4 transition-all hover:shadow-md"
                                >
                                    <Box className="flex flex-col gap-3">
                                        <Box className="flex items-center justify-between border-b border-slate-100 pb-2">
                                            <Box className="flex items-center gap-2">
                                                <Box className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-[#be185d]">
                                                    <Star className="w-[18px] h-[18px] text-[#be185d]" />
                                                </Box>
                                                <Typography className="font-bold text-slate-900 text-base">
                                                    {item.package_name}
                                                </Typography>
                                            </Box>
                                            <Span
                                                className="text-xs font-bold px-2.5 py-1 rounded-full uppercase"
                                                style={{
                                                    backgroundColor: `${item.color}15`,
                                                    color: item.color,
                                                    border: `1px solid ${item.color}30`
                                                }}
                                            >
                                                {item.status}
                                            </Span>
                                        </Box>

                                        <Box className="grid grid-cols-2 gap-2 text-xs">
                                            <Box>
                                                <Typography className="text-slate-400 font-medium">Transaction ID</Typography>
                                                <Typography className="text-slate-800 font-semibold truncate max-w-[150px]">
                                                    {item.transaction_id}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography className="text-slate-400 font-medium">Price</Typography>
                                                <Typography className="text-rose-600 font-bold">
                                                    {item.amount}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography className="text-slate-400 font-medium">Start Date</Typography>
                                                <Typography className="text-slate-700 font-semibold flex items-center gap-1">
                                                    <Calendar size={12} className="text-slate-400" /> {startDate}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography className="text-slate-400 font-medium">End Date</Typography>
                                                <Typography className="text-slate-700 font-semibold flex items-center gap-1">
                                                    <Calendar size={12} className="text-slate-400" /> {endDate}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography className="text-slate-400 font-medium">Validity</Typography>
                                                <Typography className="text-slate-700 font-semibold">
                                                    {item.validity}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography className="text-slate-400 font-medium">Payment Method</Typography>
                                                <Typography className="text-slate-700 font-semibold uppercase">
                                                    {item.method}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Box className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                                            <Box className="flex items-center gap-1.5 text-xs text-slate-500">
                                                <Users size={14} className="text-[#be185d]" />
                                                <Span>1 User</Span>
                                            </Box>
                                            <Button
                                                onClick={() => handleDownloadInvoice(item, invoiceKey)}
                                                className="flex items-center gap-1 rounded-xl bg-rose-50 border border-rose-200 text-[#be185d] px-3.5 py-1.5 text-xs font-bold hover:bg-rose-100 transition-colors"
                                                disabled={isDownloading}
                                            >
                                                {isDownloading ? (
                                                    <span className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-[#be185d]"></span>
                                                ) : (
                                                    <Download size={14} />
                                                )}
                                                Invoice
                                            </Button>
                                        </Box>
                                    </Box>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>
            )}
        </Box>
    );
}
