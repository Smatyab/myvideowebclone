"use client";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, AlertTriangle, ChevronDown, Check } from "lucide-react";
import { Box, Button, Typography, Span } from "@/components/ui-elements/index";
import { getSupportedVideoRes } from "@/exporter/video-utils";
import type { VideoResolution } from "@/exporter/video-utils";

interface Props {
    open: boolean;
    onClose: () => void;
    onConfirm: (videoRes: VideoResolution) => void;
    width: number;
    height: number;
    isExporting?: boolean;
    exportProgress?: number;
    onCancelExport?: () => void;
}

export default function ResolutionSelectModal({
    open,
    onClose,
    onConfirm,
    width,
    height,
    isExporting = false,
    exportProgress = 0,
    onCancelExport,
}: Props) {
    const [selectedLabel, setSelectedLabel] = useState<string>("HD");
    const [supportedResolutions, setSupportedResolutions] = useState<VideoResolution[]>([]);
    const [isLoadingResolutions, setIsLoadingResolutions] = useState<boolean>(false);
    const [showConfirmClose, setShowConfirmClose] = useState<boolean>(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (!open) return;

        let isMounted = true;

        Promise.resolve().then(() => {
            if (!isMounted) return;

            setShowConfirmClose(false);
            setIsDropdownOpen(false);
        });

        return () => {
            isMounted = false;
        };
    }, [open]);

    useEffect(() => {
        if (!open) return;

        let isMounted = true;
        const loadSupportedResolutions = async () => {
            await Promise.resolve();
            if (!isMounted) return;

            setIsLoadingResolutions(true);
            setSupportedResolutions([]);

            try {
                const resolutions = await getSupportedVideoRes(width, height, true);
                if (!isMounted) return;

                setSupportedResolutions(resolutions);
                setSelectedLabel((currentLabel) => {
                    if (resolutions.length === 0 || resolutions.some((opt) => opt.label === currentLabel)) {
                        return currentLabel;
                    }

                    return resolutions[1]?.label ?? resolutions[0].label;
                });
            } catch {
                if (isMounted) setSupportedResolutions([]);
            } finally {
                if (isMounted) setIsLoadingResolutions(false);
            }
        };

        void loadSupportedResolutions();

        return () => {
            isMounted = false;
        };
    }, [open, width, height]);

    if (!open) return null;

    const selectedOpt = supportedResolutions.find((opt) => opt.label === selectedLabel) || supportedResolutions[1] || supportedResolutions[0];

    const handleDownload = () => {
        if (!selectedOpt) return;

        onConfirm(selectedOpt);
    };

    const handleCloseClick = () => {
        setShowConfirmClose(true);
    };

    const confirmCancel = () => {
        setShowConfirmClose(false);
        if (isExporting && onCancelExport) {
            onCancelExport();
        }
        onClose();
    };

    const cancelCancel = () => {
        setShowConfirmClose(false);
    };

    const getBadgeClass = (name: string) => {
        switch (name) {
            case "SD":
                return "bg-gray-100 text-gray-700 border border-gray-200";
            case "HD":
                return "bg-blue-50 text-blue-700 border border-blue-100";
            case "FHD":
                return "bg-indigo-50 text-indigo-700 border border-indigo-100";
            case "QHD":
                return "bg-purple-50 text-purple-700 border border-purple-100";
            case "UHD":
                return "bg-rose-50 text-rose-700 border border-rose-100 animate-pulse";
            default:
                return "bg-gray-50 text-gray-600";
        }
    };

    return createPortal(
        <Box
            className="fixed inset-0 z-9999 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            aria-hidden="false"
        >
            <Box className="relative w-full max-w-md overflow-visible rounded-3xl border border-gray-150 bg-white p-6 shadow-2xl transition-all duration-300">
                {!showConfirmClose ? (
                    <Box className="flex flex-col gap-5">
                        <Box className="flex items-center justify-between pb-1">
                            <Typography textSize={"text-[20px]"} className="font-bold text-gray-800">
                                Resolution
                            </Typography>
                            <Button
                                type="button"
                                onClick={handleCloseClick}
                                className="rounded-full border border-gray-100 bg-gray-50 p-1.5 text-gray-500 hover:bg-gray-100 transition-colors"
                            >
                                <X className="h-4.5 w-4.5" />
                            </Button>
                        </Box>

                        <Box className="relative flex flex-col gap-2" ref={dropdownRef}>
                            <Typography textSize={"text-[14px]"} className="font-semibold text-gray-600">
                                Choose video resolution
                            </Typography>
                            <Box className="relative">
                                <Button
                                    type="button"
                                    disabled={isExporting || isLoadingResolutions || !selectedOpt}
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className={`flex w-full items-center justify-between rounded-2xl border-2 px-4 py-3 text-sm font-medium text-gray-700 transition-all outline-none bg-white ${isDropdownOpen
                                        ? "border-rose-500 ring-2 ring-rose-50"
                                        : "border-gray-200 hover:border-gray-300"
                                        } ${isExporting || isLoadingResolutions || !selectedOpt ? "bg-gray-50 cursor-not-allowed opacity-75" : ""}`}
                                >
                                    <Typography textSize={"text-[14px]"} className="flex items-center gap-2.5">
                                        {selectedOpt ? (
                                            <>
                                                <Span className="font-semibold">{selectedOpt.width} x {selectedOpt.height} px</Span>
                                                <Span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${getBadgeClass(selectedOpt.label)}`}>
                                                    {selectedOpt.label}
                                                </Span>
                                            </>
                                        ) : (
                                            <Span className="font-semibold">
                                                {isLoadingResolutions ? "Checking supported resolutions..." : "No supported resolution found"}
                                            </Span>
                                        )}
                                    </Typography>
                                    <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? "rotate-180 text-rose-500" : ""}`} />
                                </Button>

                                {isDropdownOpen && !isExporting && selectedOpt && (
                                    <Box className="absolute left-0 right-0 z-50 mt-2 max-h-60 overflow-y-auto rounded-2xl border border-gray-100 bg-white p-1.5 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150">
                                        {supportedResolutions.map((opt) => {
                                            const isSelected = opt.label === selectedLabel;
                                            return (
                                                <Button
                                                    key={opt.label}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedLabel(opt.label);
                                                        setIsDropdownOpen(false);
                                                    }}
                                                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-all hover:bg-gray-50 text-left ${isSelected
                                                        ? "bg-rose-100/60 font-semibold text-rose-950"
                                                        : "text-gray-700"
                                                        }`}
                                                >
                                                    <Typography textSize={"text-[14px]"} className="flex items-center gap-2.5">
                                                        <Span>{opt.width} x {opt.height} px</Span>
                                                        <Span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getBadgeClass(opt.label)}`}>
                                                            {opt.label}
                                                        </Span>
                                                    </Typography>
                                                    {isSelected && (
                                                        <Check className="h-4.5 w-4.5 text-rose-500" />
                                                    )}
                                                </Button>
                                            );
                                        })}
                                    </Box>
                                )}
                            </Box>
                        </Box>

                        {isExporting && (
                            <Box className="flex flex-col gap-3 py-1 bg-rose-50/10 rounded-2xl p-3 border border-rose-100/50">

                                <Box className="flex justify-between items-center">
                                    <Typography textSize={"text-[14px]"} className="font-semibold text-gray-600 animate-pulse">
                                        {exportProgress === 0
                                            ? "Preparing download..."
                                            : exportProgress < 100
                                                ? "Processing video..."
                                                : "Finalizing download..."}
                                    </Typography>
                                    <Typography textSize={"text-[14px]"} className="font-bold text-rose-600">{exportProgress}%</Typography>
                                </Box>

                                <Box className={`relative w-full h-3 rounded-full overflow-hidden border border-gray-100 shadow-inner ${exportProgress === 0 ? "bg-gray-200" : "bg-gray-100"
                                    }`}>
                                    {exportProgress === 0 && (
                                        <Box
                                            className="absolute top-0 bottom-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-prepare"
                                        />
                                    )}
                                    <Box
                                        className={`absolute top-0 left-0 h-full bg_linear rounded-full ${exportProgress > 0 ? "transition-[width] duration-300" : ""
                                            }`}
                                        style={{ width: `${exportProgress}%` }}
                                    />
                                    {exportProgress > 0 && exportProgress < 100 && (
                                        <Box
                                            className="absolute top-0 bottom-0 w-2.5 bg-white/40 blur-[1px] animate-pulse transition-[left] duration-300"
                                            style={{ left: `calc(${exportProgress}% - 8px)` }}
                                        />
                                    )}
                                </Box>

                                <Typography textSize={"text-[11px]"} className="text-gray-400 text-center">
                                    Please do not close this window while we build your high-quality video.
                                </Typography>
                            </Box>
                        )}

                        {/* Download Button */}
                        <Box className="mt-1">
                            <Button
                                disabled={isExporting || isLoadingResolutions || !selectedOpt}
                                onClick={handleDownload}
                                className={`w-full rounded-2xl py-3 text-sm font-bold text-white shadow-md transition-all ${isExporting || isLoadingResolutions || !selectedOpt
                                    ? "bg_linear opacity-70 cursor-not-allowed!"
                                    : "bg_linear hover:scale-[1.01] hover:shadow-lg active:scale-[0.99]"
                                    }`}
                            >
                                {isExporting ? "Downloading..." : isLoadingResolutions ? "Checking..." : "Download"}
                            </Button>
                        </Box>
                    </Box>
                ) : (
                    <Box className="flex flex-col items-center gap-4 text-center py-2 animate-in fade-in zoom-in-95 duration-200">
                        <Box className="rounded-full bg-amber-50 p-3 text-amber-500 animate-pulse">
                            <AlertTriangle className="h-10 w-10" />
                        </Box>
                        <Box className="flex flex-col gap-1.5">
                            <Typography textSize={"text-[18px]"} className="font-bold text-gray-800">
                                Cancel Download?
                            </Typography>
                            <Typography textSize={"text-[14px]"} className="text-gray-500 px-4">
                                {isExporting
                                    ? "Are you sure you want to abort the download? Your video export progress will be lost."
                                    : "Are you sure you want to close? Your video invites downloading will not start."}
                            </Typography>
                        </Box>
                        <Box className="flex w-full gap-3 mt-3">
                            <Button
                                onClick={cancelCancel}
                                className="flex-1 rounded-xl border border-gray-200 bg-gray-50 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors">
                                No, Go Back
                            </Button>
                            <Button
                                onClick={confirmCancel}
                                className="flex-1 rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700 shadow-sm transition-colors">
                                Yes, Cancel
                            </Button>
                        </Box>
                    </Box>
                )}
            </Box>
        </Box>,
        document.body
    );
}
