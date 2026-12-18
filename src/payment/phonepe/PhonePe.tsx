"use client";
import { Box, Button, NonDraggableImage, Span, Typography } from '@/components/ui-elements';
import { checkIsMobileOrTablet, getPublicAssetPath } from "@/utils/utils";
import { calculatePaddingBottom } from "@/utils/screen-size";
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom';
import { OrderApiProps, UpiIntentApp } from "@/payment/stripe/utils/stripe-api";
import { VerifiedIcon } from "@/assets/svg/phonepay-icon/VerifiedIcon"
import { PhonePeIcon } from "@/assets/svg/phonepay-icon/PhonePeIcon"
import { GPayIcon } from "@/assets/svg/phonepay-icon/GPayIcon"
import { PhonePeSIcon } from "@/assets/svg/phonepay-icon/PhonePeSIcon"
import { BhimIcon } from "@/assets/svg/phonepay-icon/BhimIcon"
import { PaytmIcon } from "@/assets/svg/phonepay-icon/PaytmIcon"
import { CreditScoreIcon } from "@/assets/svg/phonepay-icon/CreditScoreIcon"
import { ShieldCheckIcon } from "@/assets/svg/phonepay-icon/ShieldCheckIcon"
import { QRCode } from "@/assets/svg/phonepay-icon/QRCode"
import { ChevronLeft, Lock, X, Clock, LayoutGrid } from "lucide-react";
import { QRCode as ReactQRCode } from 'react-qr-code';
import { AnyUpiIcon } from '@/assets/svg/phonepay-icon/AnyUpiIcon';

const showMoneyBack = true;

interface PhonePeProps {
    isOpen: boolean;
    onClose: () => void;
    state: OrderApiProps;
    timeLeft: number,
    isIOS: boolean
    showPaymentWaitingUI: boolean;
    onCancelPayment: () => void,
    amount?: number,
    number?: string,
    setCheckStatus: (checkStatus: boolean) => void
}
export default function PhonePe({
    isOpen,
    onClose,
    state,
    timeLeft,
    isIOS,
    showPaymentWaitingUI,
    onCancelPayment,
    amount,
    setCheckStatus,
    number
}: PhonePeProps) {

    const [showCancelConfirm, setShowCancelConfirm] = useState(false);
    const [showQrPopup, setShowQrPopup] = useState(false);
    const [isUpiPaymentFlow, setIsUpiPaymentFlow] = useState(false);
    const upiApps = isIOS
        ? state.data.qr_code.upi_apps?.ios
        : state.data.qr_code.upi_apps?.android;

    useEffect(() => {
        if (!isOpen) {
            setShowQrPopup(false);
            setIsUpiPaymentFlow(false);
        }
    }, [isOpen]);

    const closeQrPopup = () => {
        setShowQrPopup(false);
        setCheckStatus(false);
    };

    function formatTime(ms: number) {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    }

    return (
        isOpen &&
        (createPortal(
            <>
                {checkIsMobileOrTablet() ?
                    <Box className="fixed inset-0 flex items-start md:items-center justify-center bg-black/50 backdrop-blur-sm z-[99999999] overflow-y-auto md:p-6">

                        <Box
                            className="w-full h-dvh md:h-auto md:max-w-md md:max-h-[90dvh] md:rounded-2xl md:overflow-y-auto flex flex-col bg-[#6930ca]">
                            <Box className="flex gap-2 w-full justify-between items-center px-3 py-2">

                                <Box className="flex gap-2 items-center">
                                    <Button
                                        onClick={onClose}
                                        className="w-7 h-7 flex justify-center items-center bg-transparent rounded-full">
                                        <ChevronLeft size={16} color="white" />
                                    </Button>
                                    <Box className="flex items-center justify-center p-1.5 bg-white rounded-lg">
                                        <NonDraggableImage
                                            src={getPublicAssetPath("/logo/logoo.svg")}
                                            alt="MyVideoInvites"
                                            className="w-7 h-7 object-contain"
                                            width={28}
                                            height={28}
                                        />
                                    </Box>

                                    <Box>
                                        <Typography
                                            textSize="text-[24px] max-sm:text-[20px]"
                                            className="text-white text-left -mt-1">
                                            Myvideoinvites
                                        </Typography>

                                        <Box className="flex items-center gap-1.5 text-white">
                                            <VerifiedIcon svgProps={{ width: 14, height: 14, color: "#fff" }} />
                                            <Span className="text-[10px] tracking-wider uppercase">
                                                Verified Merchant
                                            </Span>
                                        </Box>
                                    </Box>
                                </Box>
                                <Box>
                                    <Box className="flex justify-center items-center gap-1 text-white text-[10px]">
                                        Secured by
                                        <PhonePeIcon svgProps={{ color: "#fff" }} />
                                    </Box>
                                    <Typography
                                        textSize="text-[32px] max-sm:text-[20px]"
                                        className="font-medium text-white tracking-tight text-end">
                                        ₹{amount}
                                    </Typography>

                                </Box>
                            </Box>
                            {/* </Box> */}

                            {/* BODY */}
                            <Box
                                className="flex-1 bg-white rounded-t-xl md:rounded-t md:rounded-b-2xl border-t border-[#efefef] flex flex-col px-3 py-1.5">

                                {number && (
                                    <Box
                                        className="w-full flex justify-between items-center mb-2 pb-1 border-b border-gray-200">
                                        <Typography>
                                            Payment Options for{" "}
                                            <Span className="font-semibold">
                                                {number}
                                            </Span>
                                        </Typography>
                                    </Box>
                                )}

                                {/* UPI APPS */}
                                <Box className="flex flex-col items-center w-full">

                                    {upiApps && (
                                        <Box className="w-full flex flex-col gap-2 mx-auto">
                                            {upiApps &&
                                                <Box className="w-full flex flex-col gap-2 mx-auto">
                                                    {upiApps.map((item: UpiIntentApp) => {
                                                        return (
                                                            <Button
                                                                key={item.name}
                                                                onClick={() => {
                                                                    window.location.href = item.intent_url;
                                                                    setIsUpiPaymentFlow(true);
                                                                    setCheckStatus(true)
                                                                }}
                                                                className="w-full group bg-white border-2 border-gray-100 hover:border-[#5935C9] hover:shadow-md py-2 px-3 rounded-2xl flex items-center justify-between transition-all active:scale-[0.98]">
                                                                <Box className="flex items-center gap-4">
                                                                    <Box
                                                                        className="w-10 h-10 flex items-center justify-center">
                                                                        <NonDraggableImage src={item.icon} alt={item.name} />
                                                                    </Box>
                                                                    <Span
                                                                        className="font-bold text-gray-800 text-[17px]">{item.name}</Span>
                                                                </Box>
                                                                <Span
                                                                    className="bg-[#5935C9]/10 text-[#5935C9] px-3 py-1.5 rounded-lg text-sm font-bold group-hover:bg-[#5935C9] group-hover:text-white transition-colors">Pay
                                                                    Now</Span>
                                                            </Button>
                                                        );
                                                    })}
                                                </Box>
                                            }
                                        </Box>
                                    )}
                                </Box>

                                <Button
                                    type="button"
                                    onClick={() => {
                                        setIsUpiPaymentFlow(false);
                                        setShowQrPopup(true);
                                        setCheckStatus(true);
                                    }}
                                    className='w-full p-3 my-2.5 flex items-center gap-2 justify-center font-semibold border-2 bg-gray-50 border-gray-200 rounded-2xl border-dashed'>
                                    <QRCode svgProps={{ color: "#5935C9" }} /> Pay with QR code
                                </Button>

                                <Box className="flex flex-col mr-auto gap-2">
                                    <Box className="flex items-start gap-2 text-left">
                                        <Box className="bg-[#5935C9]/20 text-[#5935C9] rounded-full p-1.5 mt-0.5">
                                            <ShieldCheckIcon svgProps={{ width: 18, height: 18, color: "#4f2fb1" }} />
                                        </Box>
                                        <Box>
                                            <Typography textSize='text-[14px]' className="font-bold text-[#4928ae]">100%
                                                Safe & Secure</Typography>
                                            <Typography textSize='text-[12px]' className="text-[#4928ae]">256-bit SSL
                                                encrypted checkout</Typography>
                                        </Box>
                                    </Box>

                                    {showMoneyBack && (
                                        <Box className="flex items-start gap-2 text-left">
                                            <Box className="bg-[#5935C9]/20 text-[#5935C9] rounded-full p-1.5 mt-0.5">
                                                <CreditScoreIcon svgProps={{ width: 20, height: 20, color: "#4f2fb1" }} />
                                            </Box>
                                            <Box>
                                                <Typography textSize='text-[14px]' className="font-bold text-[#4928ae]">7-Day
                                                    Money Back</Typography>
                                                <Typography textSize='text-[12px]' className="text-[#4928ae]">No
                                                    questions asked refund policy</Typography>
                                            </Box>
                                        </Box>
                                    )}

                                </Box>

                                {/* FOOTER */}
                                <Box className="mt-auto pt-2 text-center w-full">
                                    <Box
                                        className="bg-orange-50 w-max mx-auto px-3 py-1 rounded-full flex items-center justify-center gap-2 border border-orange-100">
                                        <Clock size={16} className="text-orange-600" />
                                        <Span className="text-gray-700 text-sm font-medium">Session expires in</Span>
                                        <Span
                                            className="text-orange-600 font-extrabold text-base tabular-nums">{formatTime(timeLeft)}</Span>
                                    </Box>
                                    <Box className='w-full flex justify-center mt-2'>
                                        <AnyUpiIcon />
                                    </Box>
                                    <Box className="flex items-center justify-center gap-2">
                                        <Box className="bg-gray-200 rounded-full p-1">
                                            <Lock size={16} className="text-gray-600" />
                                        </Box>
                                        <Span className="text-gray-500 font-medium text-[14px] tracking-wide">Payments securely processed via NPCI</Span>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                    :
                    <Box
                        className={'fixed flex items-center top-0 left-0 right-0 bottom-0 z-[99999999] overflow-hidden bg-black/50 backdrop-blur-sm justify-center'}>
                        <Box
                            className='relative flex max-sm:fixed bottom-0 box-border bg-white sm:rounded-xl max-sm:rounded-t-none max-sm:w-full overflow max-sm:h-full'>
                            <Box
                                className="absolute top-0 -right-8"
                            >
                                <Button
                                    onClick={onClose}
                                    className={'w-7 h-7 flex justify-center items-center bg-[rgba(17,23,29,.6)] max-sm:bg-transparent rounded-[100px]'}
                                >
                                    <X size={16} color="white" />
                                </Button>
                            </Box>
                            <Box
                                className="gap-4 lg:min-w-5xl max-sm:w-full flex overflow-y-auto bg-[#f8fafc] h-full max-h-auto text-start max-sm:flex-col p-4 max-sm:p-3 rounded-xl shadow-lg overflow-auto scroll_none">
                                <Box
                                    className="text-white max-md:w-full w-[45%] flex flex-col relative md:overflow-hidden p-2 max-sm:p-0 bg-[#eae4f4] rounded-xl justify-between">
                                    <Box>
                                        <Box
                                            className="flex flex-col items-center text-center p-5 rounded-xl relative z-10 bg-[#6930ca]">
                                            <Button
                                                onClick={onClose}
                                                className={'w-full h-7 flex justify-start items-center bg-transparent rounded-[100px]'}>
                                                <ChevronLeft size={16} color="white" />
                                            </Button>
                                            <Box className='flex flex-col items-center w-full gap-0.5'>
                                                <Box className="relative rounded-xl flex items-center justify-center p-2 bg-white mb-2 shadow-sm">
                                                    <NonDraggableImage
                                                        src={getPublicAssetPath("/logo/logoo.svg")}
                                                        alt="MyVideoInvites"
                                                        className="w-10 h-10 object-contain"
                                                        width={40}
                                                        height={40}
                                                    />
                                                </Box>
                                                <Typography textSize='text-[24px] max-sm:text-[20px]'
                                                    className="text-white">MyVideoInvites</Typography>
                                            </Box>
                                            <Box
                                                className="flex items-center gap-1.5 text-white bg-white/10 px-2 py-0.5 max-sm:p-1 -mt-0.5 rounded-full border border-green-500/30">
                                                <Box
                                                    className="w-4 h-4 rounded-full bg-white flex items-center justify-center">
                                                    <VerifiedIcon svgProps={{ width: 14, height: 14, color: "#16a34a" }} />
                                                </Box>
                                                <Span className="text-[10px] tracking-wider uppercase">Verified
                                                    Merchant</Span>
                                            </Box>

                                            <Box
                                                className="bg-white/10 w-full rounded-2xl py-1 shadow-inner backdrop-blur-sm relative mt-4">
                                                <Typography textSize='text-[32px] max-sm:text-[20px]'
                                                    className="font-medium text-white tracking-tight flex items-center justify-center gap-1">
                                                    ₹{amount}
                                                </Typography>
                                            </Box>

                                        </Box>


                                        <Box className="hidden sm:flex flex-col gap-4 py-6 px-3">
                                            <Box className="flex items-start gap-2">
                                                <Box
                                                    className="bg-[#5935C9]/20 text-[#5935C9] rounded-full p-1.5 mt-0.5">
                                                    <ShieldCheckIcon svgProps={{ width: 18, height: 18, color: "#4f2fb1" }} />
                                                </Box>
                                                <Box>
                                                    <Typography className="font-bold text-[#4928ae]">100% Safe &
                                                        Secure</Typography>
                                                    <Typography textSize='text-[14px]' className="text-[#4928ae]">256-bit
                                                        SSL encrypted checkout</Typography>
                                                </Box>
                                            </Box>


                                            {showMoneyBack && (
                                                <Box className="flex items-start gap-2">
                                                    <Box
                                                        className="bg-[#5935C9]/20 text-[#5935C9] rounded-full p-1.5 mt-0.5">
                                                        <CreditScoreIcon svgProps={{ width: 20, height: 20, color: "#4f2fb1" }} />
                                                    </Box>
                                                    <Box>
                                                        <Typography className="font-bold text-[#4928ae]">7-Day Money Back</Typography>
                                                        <Typography textSize='text-[14px]' className="text-[#4928ae]">No questions asked refund policy</Typography>
                                                    </Box>
                                                </Box>
                                            )}

                                        </Box>
                                    </Box>

                                    <Box
                                        className='hidden sm:flex justify-center items-center gap-1 text-[#504e4f] text-[12px]'>
                                        Secured by
                                        <PhonePeIcon />
                                    </Box>

                                </Box>

                                <Box className="max-md:w-full w-[55%] max-sm:bg-white rounded-xl max-sm:shadow-[0_0_8px_#0000000d]
                         max-sm:max-h-full max-sm:h-full border-[#efefef] max-sm:border-t flex flex-col justify-between overflow-y-auto max-h-[90dvh] custom_scroll p-3">
                                    {number &&
                                        <Box
                                            className="w-full flex justify-between items-center mb-3 pb-3 max-sm:mb-0 max-sm:border-transparent border-b border-gray-200">
                                            <Typography className="text-[#2B2D42]">Payment Options for <Span
                                                className="font-semibold">{number}</Span></Typography>
                                        </Box>
                                    }

                                    <Box className="flex flex-col items-center w-full mb-20 max-sm:mb-0">
                                        <Typography textSize='text-[20px] max-sm:text-[18px]'
                                            className="text-gray-800 font-extrabold mb-2">Scan to
                                            Pay</Typography>

                                        <Box
                                            className="w-56 h-56 bg-white p-3 rounded-2xl shadow-[0_5px_25px_rgba(0,0,0,0.08)] border border-gray-200 mb-3 relative group overflow-hidden">
                                            <Box className="relative w-[200px] h-[200px] overflow-hidden">
                                                {state.data.qr_code ? (
                                                    <ReactQRCode
                                                        value={state.data.qr_code.intent_url}
                                                        size={200}
                                                        bgColor="#ffffff"
                                                        fgColor="#000000"
                                                        className="mx-auto"
                                                    />
                                                ) : (
                                                    <Box
                                                        className="w-full h-full flex items-center justify-center bg-gray-50 rounded-xl">
                                                        <Box
                                                            className="w-8 h-8 border-4 border-[#5935C9] border-t-transparent rounded-full animate-spin"></Box>
                                                    </Box>
                                                )}
                                                <Box
                                                    className="absolute top-0 left-0 w-full h-0.5 bg-[#5935C9] shadow-[0_0_15px_#5935C9] animate-scan opacity-80 pointer-events-none"></Box>
                                            </Box>
                                        </Box>

                                        <Typography textSize='text-[14px]' className="text-gray-600 font-medium mb-1">Scan
                                            the QR using any UPI App</Typography>
                                        <Box className="flex gap-3 mb-2 pointer-events-none">
                                            <Box
                                                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center p-1">
                                                <GPayIcon />
                                            </Box>

                                            <Box
                                                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center">
                                                <PhonePeSIcon />
                                            </Box>
                                            <Box
                                                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center px-0.5 text-[#002970] font-bold text-[8px]">
                                                <PaytmIcon />
                                            </Box>
                                            <Box
                                                className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center p-0.5">
                                                <AnyUpiIcon />
                                            </Box>
                                        </Box>

                                        <Box
                                            className="bg-orange-50 w-max mx-auto px-5 py-1.5 rounded-full flex items-center justify-center gap-2 border border-orange-100">
                                            <Clock size={16} className="text-orange-600" />
                                            <Span className="text-gray-700 text-sm font-medium">Session expires
                                                in</Span>
                                            <Span
                                                className="text-orange-600 font-extrabold text-base tabular-nums">{formatTime(timeLeft)}</Span>
                                        </Box>
                                    </Box>


                                    <Box className="mt-auto pt-2 text-center w-full">

                                        <Box className="max-sm:flex hidden flex-col items-center w-full">


                                            <Box className="sm:hidden flex flex-col gap-4 p-3">
                                                <Box className="flex items-start gap-2 text-left">
                                                    <Box
                                                        className="bg-[#5935C9]/20 text-[#5935C9] rounded-full p-1.5 mt-0.5">
                                                        <ShieldCheckIcon svgProps={{ width: 18, height: 18, color: "#4f2fb1" }} />
                                                    </Box>
                                                    <Box>
                                                        <Typography textSize='text-[14px]'
                                                            className="font-bold text-[#4928ae]">100% Safe &
                                                            Secure</Typography>
                                                        <Typography textSize='text-[12px]' className="text-[#4928ae]">256-bit
                                                            SSL encrypted checkout</Typography>
                                                    </Box>
                                                </Box>

                                                {showMoneyBack && (
                                                    <Box className="flex items-start gap-2 text-left">
                                                        <Box
                                                            className="bg-[#5935C9]/20 text-[#5935C9] rounded-full p-1.5 mt-0.5">
                                                            <CreditScoreIcon svgProps={{ width: 20, height: 20, color: "#4f2fb1" }} />
                                                        </Box>
                                                        <Box>
                                                            <Typography textSize='text-[14px]' className="font-bold text-[#4928ae]">7-Day Money Back</Typography>
                                                            <Typography textSize='text-[12px]' className="text-[#4928ae]">No questions asked refund policy</Typography>
                                                        </Box>
                                                    </Box>
                                                )}

                                            </Box>
                                        </Box>

                                        <Box className='w-full flex justify-center mt-2'>
                                            <AnyUpiIcon />
                                        </Box>

                                        <Box className="flex items-center justify-center gap-2">
                                            <Box className="bg-gray-200 rounded-full p-1.5">
                                                <Lock size={16} className="text-gray-600" />
                                            </Box>
                                            <Span className="text-gray-500 font-medium text-[14px] tracking-wide">Payments securely processed via NPCI</Span>
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                }

                {
                    showPaymentWaitingUI && isUpiPaymentFlow && (
                        <Box className="fixed inset-0 z-[99999999] flex items-center justify-center bg-black/40">
                            <Box className="bg-white rounded-2xl shadow-2xl p-4 w-[95%] max-w-[360px] text-center">
                                <Box className="flex flex-col items-center justify-center gap-3 text-center p-4 rounded-xl">
                                    <Typography textSize='text-[18px]' className="font-medium">
                                        Complete your payment on your UPI app
                                    </Typography>

                                    <Typography className="text-gray-600" textSize='text-[14px]'>
                                        Please accept the payment request from myvideoinvites.com in your chosen app
                                    </Typography>

                                    <Button
                                        onClick={() => setShowCancelConfirm(true)}
                                        className="text-[#4d0b93] px-4 py-2 rounded-lg mt-2 font-semibold">
                                        Cancel Payment
                                    </Button>
                                </Box>
                            </Box>
                        </Box>
                    )
                }

                {
                    showQrPopup && (
                        <Box
                            className="fixed inset-0 z-[99999999] backdrop-blur-sm flex items-center justify-center bg-black/50 px-3">
                            <Box className="bg-white rounded-2xl shadow-2xl p-4 w-full max-w-[360px] text-center">
                                <Box className="flex items-center justify-between mb-3 border-b border-gray-200 pb-2">
                                    <Typography textSize='text-[18px]' className="font-semibold text-gray-800">Scan to
                                        Pay</Typography>
                                    <Button
                                        onClick={closeQrPopup}
                                        className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-100"
                                    >
                                        <X size={16} color="#222" />
                                    </Button>
                                </Box>

                                <Box
                                    className="w-56 h-56 bg-white p-3 rounded-2xl shadow-[0_5px_25px_rgba(0,0,0,0.08)] border border-gray-200 mb-3 mx-auto relative overflow-hidden">
                                    <Box className="relative w-[200px] h-[200px] overflow-hidden">
                                        {state.data.qr_code ? (
                                            <ReactQRCode
                                                value={state.data.qr_code.intent_url}
                                                size={200}
                                                bgColor="#ffffff"
                                                fgColor="#000000"
                                                className="mx-auto"
                                            />
                                        ) : (
                                            <Box
                                                className="w-full h-full flex items-center justify-center bg-gray-50 rounded-xl">
                                                <Box
                                                    className="w-8 h-8 border-4 border-[#5935C9] border-t-transparent rounded-full animate-spin"></Box>
                                            </Box>
                                        )}
                                        <Box
                                            className="absolute top-0 left-0 w-full h-0.5 bg-[#5935C9] shadow-[0_0_15px_#5935C9] animate-scan opacity-80 pointer-events-none"></Box>
                                    </Box>
                                </Box>

                                <Typography textSize='text-[14px]' className="text-gray-600 font-medium mb-2">Scan the QR using any UPI App</Typography>

                                <Box className="flex gap-3 mb-4 pointer-events-none justify-center">
                                    <Box
                                        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center p-1">
                                        <GPayIcon />
                                    </Box>

                                    <Box
                                        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center">
                                        <PhonePeSIcon />
                                    </Box>
                                    <Box
                                        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center px-0.5 text-[#002970] font-bold text-[8px]">
                                        <PaytmIcon />
                                    </Box>
                                    <Box
                                        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center p-0.5">
                                        <AnyUpiIcon />
                                    </Box>

                                </Box>

                                <Box
                                    className="bg-orange-50 w-max mx-auto px-4 py-1.5 rounded-full flex items-center justify-center gap-2 border border-orange-100">
                                    <Clock size={16} className="text-orange-600" />
                                    <Span className="text-gray-700 text-sm font-medium">Session expires in</Span>
                                    <Span
                                        className="text-orange-600 font-extrabold text-base tabular-nums">{formatTime(timeLeft)}</Span>
                                </Box>
                            </Box>
                        </Box>
                    )
                }

                {
                    showCancelConfirm && (
                        <Box className="fixed inset-0 z-[99999999] flex items-center justify-center bg-black/40">
                            <Box
                                className="bg-white rounded-2xl shadow-2xl px-4 py-8 w-[95%] max-w-[360px] text-center flex flex-col items-center gap-3">
                                <Box className="w-20">
                                    <Box
                                        className="relative w-full h-full"
                                        style={{
                                            paddingBottom: calculatePaddingBottom(400, 400),
                                        }}>
                                       <NonDraggableImage
                                            src={"/images/cancel-payment.png"}
                                            alt={"Payment failed"}
                                            className="object-contain absolute top-0 left-0 w-full h-full" />

                                    </Box>
                                </Box>
                                <Typography textSize='text-[18px]' className="font-semibold">Cancel Payment?</Typography>

                                <Typography textSize='text-[14px]' className="text-gray-600">
                                    Your payment may be ongoing. Are you sure you want to cancel the payment?
                                </Typography>

                                <Button
                                    onClick={() => setShowCancelConfirm(false)}
                                    className="w-full bg-[#670fc4] text-white py-3 text-[18px] rounded-lg">
                                    No, wait
                                </Button>

                                <Button
                                    onClick={() => {
                                        setCheckStatus(false)
                                        onCancelPayment();
                                        setShowCancelConfirm(false);
                                    }}
                                    className="text-[#670fc4] font-semibold">
                                    Yes, cancel
                                </Button>

                            </Box>
                        </Box>
                    )
                }
            </>

            , document.body))
    )
}

