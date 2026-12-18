"use client"
import React, { useState, useEffect } from 'react'
import { Box, Span, Typography, Button, ALink } from '@/components/ui-elements'
import { X, Sparkles, CheckCircle, FileText, Download, ChevronDown } from 'lucide-react'
import { RazorpayPage } from '@/payment/Razorpay'
import { IPackageData } from '@/interface/pricePlan'
import toast from 'react-hot-toast'

export interface OrderDetails {
  orderId?: string;
  planName?: string;
  amount?: string | number;
  symbol?: string;
  name?: string;
  email?: string;
  mobile?: string;
  pdfUrl?: string;
  addOns?: number;
  upgrade?: IPackageData;
  is_trial?: boolean;
  days?: number;
  pdfApi?: boolean;
}

export function showThankYou(props: any) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<OrderDetails>("open-thankyou-modal", {
        detail: {
          name: props.formData?.name,
          email: props.formData?.email,
          mobile: props.formData?.number,
          upgrade: props.upgrade,
          symbol: props.symbol || (props.currency === "INR" ? "₹" : props.currency || "₹"),
          amount: props.amount,
          pdfUrl: props.pdfUrl,
          is_trial: props.is_trial,
          days: props.days,
          pdfApi: props.weddingPdfApi,
        },
      })
    );
  }
}

export interface ThankYouModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  title?: string;
  subtitle?: string;
  orderDetails?: OrderDetails;
  actionBtnTitle?: string;
  onActionClick?: () => void;
  listenToGlobalEvent?: boolean;
}

function useOfferTimer(durationMinutes = 90) {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    const duration = durationMinutes * 60 * 1000;
    const savedEndTime = typeof window !== "undefined" ? localStorage.getItem("offerEndTime") : null;
    let endTime: number;

    if (savedEndTime && Number(savedEndTime) > Date.now()) {
      endTime = Number(savedEndTime);
    } else {
      endTime = Date.now() + duration;
      if (typeof window !== "undefined") {
        localStorage.setItem("offerEndTime", endTime.toString());
      }
    }

    setTimeLeft(Math.max(0, Math.floor((endTime - Date.now()) / 1000)));

    const timer = setInterval(() => {
      const diff = endTime - Date.now();
      if (diff <= 0) {
        endTime = Date.now() + duration;
        if (typeof window !== "undefined") {
          localStorage.setItem("offerEndTime", endTime.toString());
        }
        setTimeLeft(duration / 1000);
      } else {
        setTimeLeft(Math.floor(diff / 1000));
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [durationMinutes]);

  const hours = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  return { hours, minutes, seconds };
}

function useThankYouModalLogic(
  initialOrderDetails: OrderDetails | undefined,
  listenToGlobalEvent: boolean,
  externalOnClose?: () => void
) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [orderDetails, setOrderDetails] = useState<OrderDetails | undefined>(initialOrderDetails);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [upgradeCompleted, setUpgradeCompleted] = useState(false);
  const [isStepsOpen, setIsStepsOpen] = useState(true);

  useEffect(() => {
    setOrderDetails(initialOrderDetails);
    setUpgradeCompleted(false);
    setIsUpgrading(false);
  }, [initialOrderDetails]);

  useEffect(() => {
    if (!listenToGlobalEvent) return;

    const handleOpenModal = (event: CustomEvent<OrderDetails>) => {
      if (event.detail) setOrderDetails(event.detail);
      setUpgradeCompleted(false);
      setIsUpgrading(false);
      setInternalIsOpen(true);
    };

    window.addEventListener('open-thankyou-modal', handleOpenModal as EventListener);
    return () => window.removeEventListener('open-thankyou-modal', handleOpenModal as EventListener);
  }, [listenToGlobalEvent]);

  const handleClose = () => {
    setInternalIsOpen(false);
    setIsUpgrading(false);
    if (externalOnClose) externalOnClose();
  };

  const handleUpgradeSuccess = (webhookData?: any) => {
    setIsUpgrading(false);
    setUpgradeCompleted(true);
    toast.success(webhookData?.msg || "Upgrade successful!");
  };

  return {
    internalIsOpen,
    orderDetails,
    isUpgrading,
    setIsUpgrading,
    upgradeCompleted,
    isStepsOpen,
    setIsStepsOpen,
    handleClose,
    handleUpgradeSuccess,
  };
}

export default function ThankYouModal({
  isOpen: externalIsOpen,
  onClose: externalOnClose,
  orderDetails: initialOrderDetails,
  listenToGlobalEvent = true,
}: ThankYouModalProps) {
  const { hours, minutes, seconds } = useOfferTimer(90);
  const {
    internalIsOpen,
    orderDetails,
    isUpgrading,
    setIsUpgrading,
    upgradeCompleted,
    isStepsOpen,
    setIsStepsOpen,
    handleClose,
    handleUpgradeSuccess,
  } = useThankYouModalLogic(initialOrderDetails, listenToGlobalEvent, externalOnClose);

  const isModalOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const effectivePdfUrl = orderDetails?.pdfUrl;

  // const triggerPdfDownload = () => {
  //   if (!effectivePdfUrl) return;
  //   window.open(effectivePdfUrl, '_blank', 'noopener,noreferrer');
  // };

  // const getPdfName = (url?: string) => {
  //   if (!url) return 'Download PDF';
  //   return url.split('/').pop() || 'Download PDF';
  // };

  if (!isModalOpen) return null;

  const symbol = orderDetails?.symbol || "₹";
  const upgradeData = orderDetails?.upgrade;
  const upgradePriceNumber = upgradeData
    ? (typeof upgradeData.price === 'number' && !isNaN(upgradeData.price)
      ? upgradeData.price
      : parseFloat(String(upgradeData.price ?? upgradeData.offer_price ?? upgradeData.actual_price).replace(/[^0-9.]/g, '')) || 1)
    : 1;
  const customerName = orderDetails?.name?.trim() || "User";

  const daysPlanText = orderDetails?.is_trial && orderDetails?.days
    ? `${orderDetails.days} Trial Plan`
    : orderDetails?.days
      ? `${orderDetails.days} Days Plan`
      : "";

  return (
    <Box
      className="fixed inset-0 z-[999] flex items-center justify-center p-4 max-sm:p-0 max-sm:items-end transition-all duration-300"
      style={{
        backgroundColor: "rgba(28, 39, 48, 0.5)",
        backdropFilter: "blur(4px)"
      }}
    >
      <Box
        className="w-full max-w-[580px] rounded-3xl max-sm:rounded-t-3xl max-sm:rounded-b-none bg-white shadow-2xl relative overflow-hidden flex flex-col max-h-[92vh] max-sm:max-h-[100vh] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          onClick={handleClose}
          className="absolute top-4 right-4 z-50 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white text-slate-400 hover:text-slate-700 cursor-pointer border border-slate-200"
          aria-label="Close"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </Button>

        <Box className="overflow-y-auto custom_scroll max-h-full">
          <Box className="px-4 pt-5 pb-1 bg-white border-b border-slate-100">

            <Box className="flex items-start gap-3">
              <Box className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 border border-rose-100">
                <Sparkles
                  className="h-5 w-5 text-rose-500"
                  strokeWidth={1.8}
                />
              </Box>

              <Box className="flex-1">
                <Typography className="text-slate-900 font-semibold"
                  textSize='text-2xl sm:text-[28px] '>
                  Welcome,{" "}
                  <Span className="text-rose-600">{customerName}</Span> !!
                </Typography>

                <Typography className="text-sm sm:text-base text-slate-500 leading-relaxed">
                  Your creative journey starts here
                </Typography>
              </Box>
            </Box>

            {orderDetails?.days ? (
              <Box className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />

                <Typography className="text-xs sm:text-sm text-slate-700 font-medium">
                  You've unlocked{" "}
                  <Span className="font-bold text-emerald-700">
                    {orderDetails.is_trial
                      ? `${orderDetails.days} Day Trial`
                      : `${orderDetails.days} Days Plan`}
                  </Span>
                </Typography>
              </Box>
            ) : null}
          </Box>
          {/* 
          {effectivePdfUrl && (
            <Box
              className="my-2 w-full flex max-sm:flex-col gap-3 items-center justify-between px-4 py-3 rounded-xl"
              style={{
                background: "#fff",
                border: "1px solid #E5E7EB",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
              }}
            >
              <Box className="flex items-center gap-3 text-left">
                <Box className="w-10 h-10 rounded-lg flex items-center justify-center bg-red-100 text-red-600 shrink-0">
                  <FileText className="w-6 h-6" />
                </Box>

                <Box>
                  <Typography className="font-semibold text-gray-900 text-sm">
                    {getPdfName(effectivePdfUrl)}
                  </Typography>
                  <Typography className="text-xs text-gray-500">
                    Wedding Checklist — Instant Download
                  </Typography>
                </Box>
              </Box>

              <Button
                onClick={triggerPdfDownload}
                className="flex items-center justify-center gap-2 px-4 py-2 sm:w-auto w-full rounded-lg text-white font-bold text-xs"
                style={{
                  background: "#B90000",
                  border: "none",
                  cursor: "pointer"
                }}
              >
                <Download className="w-4 h-4 text-white" />
                <Span className="text-white">Download PDF</Span>
              </Button>
            </Box>
          )} */}

          <Box className="px-5 pt-3 pb-4 flex flex-col gap-2">

            <Box className="flex flex-col gap-2.5">
              <Box className="flex items-center justify-center gap-2 mx-auto mt-1">
                <Box className="h-0.5 w-16 sm:w-20 bg-gradient-to-r from-transparent via-slate-300 to-slate-400" />
                <Typography className="text-slate-800 font-semibold"
                  textSize='sm:text-lg'>
                  Start Your Journey
                </Typography>
                <Box className="h-0.5 w-16 sm:w-20 bg-gradient-to-r via-slate-300 to-slate-400 to-transparent" />
              </Box>

              <Box className="flex flex-col gap-2">
                <Box
                  onClick={() => setIsStepsOpen(!isStepsOpen)}
                  className="group relative overflow-hidden rounded-2xl border border-rose-100 bg-gradient-to-r from-white to-rose-50/40 p-4 shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
                >
                  <Box className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-rose-500 to-pink-400 rounded-r-full" />

                  <Box className="flex items-center gap-4">
                    <Box className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-50">
                      <FileText className="h-7 w-7 text-rose-500" />

                      <Box className="absolute -bottom-0 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-white">
                        <CheckCircle className="h-3 w-3 text-white" />
                      </Box>
                    </Box>

                    <Box className="flex-1">
                      <Typography
                        textSize="text-base sm:text-lg"
                        className="font-bold text-slate-900"
                      >
                        Your Next Steps
                      </Typography>

                      <Typography
                        textSize="text-xs sm:text-sm"
                        className="mt-1 text-slate-500"
                      >
                        बस 2 आसान स्टेप्स और आप शुरू करने के लिए तैयार हैं।
                      </Typography>
                    </Box>

                    <Box className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-300 group-hover:bg-rose-50">
                      <ChevronDown
                        className={`h-5 w-5 text-slate-500 transition-transform duration-300 ${isStepsOpen ? "rotate-180" : ""
                          }`}
                      />
                    </Box>
                  </Box>
                </Box>

                {isStepsOpen && (
                  <>
                    <Box className="w-full bg-white rounded-xl border border-rose-100 shadow-[0_2px_10px_-4px_rgba(225,29,72,0.1)] relative overflow-hidden flex min-h-[72px] animate-in slide-in-from-top-2 fade-in duration-200">
                      <Box className="w-10 sm:w-12 bg-rose-50/50 flex flex-col items-center pt-3 relative shrink-0">
                        <Box className="w-5 h-5 rounded-full bg-[#f43f5e] text-white flex items-center justify-center text-[14px] sm:text-xs font-bold z-10">
                          1
                        </Box>
                        <Box className="w-0 flex-1 border-l border-dashed border-rose-300 my-1" />
                        <Box className="w-1 h-1 rounded-full bg-rose-400 mb-3" />
                      </Box>
                      <Box className="flex-1 p-2 sm:p-3 flex items-center gap-2.5 sm:gap-3">
                        <Typography
                          className="text-black leading-relaxed"
                          textSize="text-[11.5px] sm:text-[18px]"
                        >
                          Check your Email for{" "}
                          <Span className="font-semibold text_linear text-lg">
                            ID & Password
                          </Span>{" "}
                          <Span className="text-slate-500">
                            (check your Spam folder if you don't see it)
                          </Span>{" "}
                          and{" "}
                          <Span className="font-semibold text_linear text-lg ">
                            log in to your account.
                          </Span>
                        </Typography>
                      </Box>
                    </Box>

                    <Box className="w-full bg-white rounded-xl border border-rose-100 shadow-[0_2px_10px_-4px_rgba(225,29,72,0.1)] relative overflow-hidden flex min-h-[72px] animate-in slide-in-from-top-2 fade-in duration-300">
                      <Box className="w-10 sm:w-12 bg-rose-50/50 flex flex-col items-center pt-3 relative shrink-0">
                        <Box className="w-5 h-5 rounded-full bg-[#f43f5e] text-white flex items-center justify-center text-[10px] sm:text-xs font-bold z-10">
                          2
                        </Box>
                        <Box className="w-0 flex-1 border-l border-dashed border-rose-300 my-1" />
                        <Box className="w-1 h-1 rounded-full bg-rose-400 mb-3" />
                      </Box>
                      <Box className="flex-1 p-2 sm:p-3 flex items-center gap-2.5 sm:gap-3">
                        <Typography
                          className="text-black leading-relaxed"
                          textSize="text-[11.5px] sm:text-[18px]"
                        >
                          Start creating {" "}
                          <Span className="font-semibold text_linear text-lg">
                            Invitations
                          </Span>{" "}
                          for Weddings, Birthdays, Baby Showers, Pujas, Anniversaries, and more!{" "}
                        </Typography>
                      </Box>
                    </Box>
                  </>
                )}
              </Box>
            </Box>

            {upgradeData && !upgradeCompleted && (
              <Box className="flex flex-col gap-2">
                <Box className="flex items-center justify-center gap-2 mx-auto mt-1">
                  <Box className="h-0.5 w-12 sm:w-20 bg-gradient-to-r from-transparent via-slate-300 to-slate-400" />
                  <Typography className="text-slate-800 font-extrabold"
                    textSize='text-base sm:text-lg'>
                    अपने प्लान को और बेहतर बनाएं
                  </Typography>
                  <Box className="h-0.5 w-12 sm:w-20 bg-gradient-to-r from-slate-400 via-slate-300 to-transparent" />
                </Box>

                <Box
                  className="rounded-2xl border border-rose-300 bg-gradient-to-r from-white to-rose-50/40 w-full relative p-3 sm:p-4 text-center shadow-sm flex flex-col items-center overflow-hidden"
                >
                  {/* Left Accent */}
                  <Box className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-rose-500 to-pink-400 rounded-r-full" />

                  <Typography
                    className="inline-flex items-center justify-center mx-auto mb-1.5 mt-0.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-medium text-amber-700"
                    textSize="text-sm"
                  >
                    ⚡ सीमित समय का ऑफ़र
                  </Typography>

                  <Typography
                    className="mt-1 text-black "
                    textSize="text-[15px] sm:text-base"
                  >
                    🚀 सिर्फ आज के ऑफ़र में{" "}
                    <Span className="font-bold text-emerald-700 text-base sm:text-lg">
                      {orderDetails?.days || 30} दिनों
                    </Span>{" "}
                    की बजाय पूरे{" "}
                    <Span className="font-bold text-emerald-700 text-lg sm:text-xl">
                      1 साल
                    </Span>{" "}
                    का प्रीमियम एक्सेस{" "}
                    {/* <Span className="font-bold text-rose-600 text-xl">₹1</Span>{" "}
                    में पाएं। */}
                  </Typography>

                  <Typography className="text-slate-900 font-extrabold mt-1.5"
                    textSize='text-lg sm:text-xl'>
                    <Span className="text-black">यह खास ऑफ़र सिर्फ आपके लिए</Span>{" "}
                  </Typography>

                  <Box className="flex items-center justify-center gap-2 py-2.5">
                    <Box className="flex h-14 w-14 sm:h-16 sm:w-16 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 shadow-sm">
                      <Span className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums leading-none">
                        {String(hours).padStart(2, "0")}
                      </Span>
                      <Span className="mt-0.5 text-[9px] sm:text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
                        Hours
                      </Span>
                    </Box>

                    <Span className="mb-3 text-xl sm:text-2xl font-bold text-slate-300">:</Span>

                    <Box className="flex h-14 w-14 sm:h-16 sm:w-16 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 shadow-sm">
                      <Span className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums leading-none">
                        {String(minutes).padStart(2, "0")}
                      </Span>
                      <Span className="mt-0.5 text-[9px] sm:text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
                        Minutes
                      </Span>
                    </Box>

                    <Span className="mb-3 text-xl sm:text-2xl font-bold text-slate-300">:</Span>

                    <Box className="flex h-14 w-14 sm:h-16 sm:w-16 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 shadow-sm">
                      <Span className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums leading-none">
                        {String(seconds).padStart(2, "0")}
                      </Span>
                      <Span className="mt-0.5 text-[9px] sm:text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
                        Seconds
                      </Span>
                    </Box>
                  </Box>

                  <Button
                    onClick={() => setIsUpgrading(true)}
                    disabled={isUpgrading}
                    className="group relative overflow-hidden mt-1 h-12 sm:h-14 px-6 sm:px-8 rounded-full flex items-center justify-center gap-2 whitespace-nowrap bg-gradient-to-r from-[#8B0E2E] via-[#C2183B] to-[#8B0E2E] text-white font-bold text-sm sm:text-base border border-[#FFD700]/40 shadow-lg shadow-[#8B0E2E]/30 hover:scale-105 hover:shadow-xl hover:shadow-[#C2183B]/40 transition-all duration-300 active:scale-95 cursor-pointer"
                  >
                    {isUpgrading ? (
                      <Span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                    ) : (
                      <Span className="flex items-center justify-center gap-1.5">
                        🚀 <Span> अभी ऑर्डर करें — <Span className="text-[#FFE082] font-extrabold text-2xl">{symbol}{upgradePriceNumber}/-</Span></Span>
                      </Span>
                    )}
                  </Button>
                </Box>
              </Box>
            )}

            {upgradeCompleted && (
              <Box className="w-full rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center justify-center gap-2 text-emerald-800 text-xs font-bold">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <Span>Upgrade Package Activated Successfully! 🎉</Span>
              </Box>
            )}

            <Box className="text-center text-[#be123c] pb-2 flex flex-col gap-0.5">
              <Typography className="text-xs sm:text-sm font-medium text-slate-600">
                😊  Thank you for trusting us! can’t wait to see your designs.
              </Typography>
            </Box>

          </Box>
        </Box>

        {upgradeData && (
          <RazorpayPage
            hideModal={() => setIsUpgrading(false)}
            currentData={String(upgradeData.id || "")}
            amount={upgradePriceNumber}
            name={upgradeData.package_name || "Upgrade Package"}
            currency={upgradeData.currency || "INR"}
            className="hidden"
            formData={{
              name: orderDetails?.name || "",
              email: orderDetails?.email || "",
              number: orderDetails?.mobile || "",
            }}
            autoTrigger={isUpgrading}
            onSuccess={handleUpgradeSuccess}
            onFailure={() => setIsUpgrading(false)}
          />
        )}
      </Box>
    </Box>
  );
}
