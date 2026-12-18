"use client";
import React, { useEffect, useState, useRef, useSyncExternalStore } from "react";
import { User, Mail, Sparkles, ArrowRight, X } from "lucide-react";
import { isValidPhoneNumber } from "react-phone-number-input";
import PhoneInputField from "@/components/ui-elements/PhoneInputField";
import { Box, Button, Input, Typography, Span } from "@/components/ui-elements";
import { IProductPage } from "@/interface/iIVideoTemplate";
import { RazorpayPage } from "@/payment/Razorpay";
import { IUserBase } from "@/interface/iUser";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux";
import { StripePayment } from "@/payment/StripePayment";
import { setPurHistory, setUserInfo } from "@/redux/reducer/actionDataReducer";
import { setCookieValWithoutEnc, setPremium, setCC } from "@/utils/auth-datas";
import emitter from "@/utils/emitter";
import toast from "react-hot-toast";
import paymentApi from "@/services/payment-api";
import api from "@/services/api";
import { INewPlanResponse, ISubplan } from "@/interface/iPricePlan";
import { sendToNative } from "@/utils/utils";

function useIsMobileBottomSheet(): boolean {
    return useSyncExternalStore(
        (onStoreChange) => {
            const mq = window.matchMedia("(max-width: 639px)");
            mq.addEventListener("change", onStoreChange);
            return () => mq.removeEventListener("change", onStoreChange);
        },
        () => window.matchMedia("(max-width: 639px)").matches,
        () => false,
    );
}

export interface UserDetails {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    coupon: string;
}

interface Props {
    templatePage?: IProductPage;
    slug: string;
}

export default function VideoPage(props: Props): React.JSX.Element {
    const mobileBottomSheet = useIsMobileBottomSheet();

    // IProductPage.data = IProductPageData, IProductPageData.data = IVideoTemplate
    const videoData = props.templatePage?.data.data;
    const activeCurrency = props.templatePage?.data.currency || "INR";

    const templateInfo = {
        name: videoData?.video_name || "",
        payment: videoData?.payment,
        stringId: videoData?.string_id || props.slug || "",
    };

    const promoData: any = undefined;
    const promoCode = "";
    const pmData: any[] = [];
    const ipData: any = { cc: "US" };

    const paymentData = [{ id: templateInfo.stringId, type: "video" }];

    const userBase: IUserBase | undefined = useSelector(
        (state: RootState) => state.actions.userInfo,
    );

    const [details, setDetails] = useState<UserDetails>({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        coupon: "",
    });
    const [contactNo, setContactNo] = useState(userBase?.user.contact_no || "");
    const [isCheckingEligibility, setIsCheckingEligibility] = useState(false);
    const [plansData, setPlansData] = useState<INewPlanResponse | null>(null);
    const dispatch = useDispatch();
    const autoCheckedRef = useRef(false);
    const [checkoutDirectly, setCheckoutDirectly] = useState(false);
    const [purchasingPlan, setPurchasingPlan] = useState<ISubplan | null>(null);
    const [purchasingPlanName, setPurchasingPlanName] = useState<string>("");
    const [showOtpView, setShowOtpView] = useState(false);
    const [otpVal, setOtpVal] = useState("");
    const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
    const [offerPackageId, setOfferPackageId] = useState<string>("");
    const [offerPackageAmount, setOfferPackageAmount] = useState<number | null>(null);
    const [offerPackageName, setOfferPackageName] = useState<string>("");
    const [isRecommendedPlanPurchase, setIsRecommendedPlanPurchase] = useState<boolean>(false);

    const loginUser = (userData: any) => {
        const data = userData?.userData || userData;
        if (data && data.session) {
            Object.entries(data.session).forEach(([key, val]) => {
                if (val) {
                    setCookieValWithoutEnc(key, val as string, true);
                }
            });
        }
        if (data && data.user) {
            setPremium(data.user.is_premium.toString());
            dispatch(setUserInfo(data));
            dispatch(setPurHistory(data.purHistory || []));
        }
        if (data && data.ipData?.cur) {
            setCC(data.ipData.cur);
        }
    };

    const handleVerifyOtp = async () => {
        if (otpVal.length !== 6) {
            toast.error("Please enter 6-digit OTP");
            return;
        }

        setIsVerifyingOtp(true);
        try {
            const res = await paymentApi.purchaseEligibilityVerifyOtp({
                email: details.email.trim(),
                otp: otpVal,
            });

            if (res.success) {
                loginUser(res.userData || res);
                emitter.emit("loginSuccess");
                toast.success(res.msg || "OTP verified successfully!");
                setShowOtpView(false);
                sendToNative({ type: "payment_success", data: res.userData });
            } else {
                toast.error(res.msg || "OTP verification failed");
            }
        } catch (error: any) {
            toast.error(error?.message || "Failed to verify OTP");
        } finally {
            setIsVerifyingOtp(false);
        }
    };

    useEffect(() => {
        /* CODE COMMENTED OUT - OLD PLAN FETCHING:
        api.getNewPlan({}).then((res) => {
            if (res.success) {
                setPlansData(res);
            }
        }).catch((err) => {
            console.error("Failed to load plans:", err);
        });
        */
    }, []);

    const handleCheckEligibility = async (
        overrideData?: { name?: string; email?: string; number?: string },
        isAutoCheck: boolean = false
    ) => {
        const fullName = (overrideData?.name ?? details.firstName).trim();
        if (!fullName) {
            if (!isAutoCheck) toast.error("Please enter your name");
            return;
        }

        const email = (overrideData?.email ?? details.email).trim();
        if (!email) {
            if (!isAutoCheck) toast.error("Please enter your email");
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            if (!isAutoCheck) toast.error("Please enter a valid email address");
            return;
        }

        const phone = (overrideData?.number ?? contactNo).trim();
        if (!phone || !isValidPhoneNumber(phone)) {
            if (!isAutoCheck) toast.error("Please enter a valid phone number");
            return;
        }

        setIsCheckingEligibility(true);
        try {
            const payload = {
                name: fullName,
                email: email,
                number: phone,
                template_id: templateInfo.stringId,
            };
            const response = await paymentApi.purchaseEligibility(payload);

            if (response.success) {
                if (response.needToPurchase) {
                    const typeFromResponse = response.purchase_type || response.data?.purchase_type;

                    const planId = response.data?.plan_id || response.plan_id;
                    const durationId = response.data?.duration_id || response.duration_id;

                    if (typeFromResponse === "plan") {
                        let currentPlansData = plansData;
                        if (!currentPlansData) {
                            try {
                                currentPlansData = await api.getNewPlan({});
                                setPlansData(currentPlansData);
                            } catch (fetchErr) {
                                console.error("Failed to fetch plans:", fetchErr);
                            }
                        }

                        const matchedPlan = currentPlansData?.plans?.find(
                            (p) => p.string_id === planId
                        );
                        if (matchedPlan) {
                            const matchedSubPlan = matchedPlan.sub_plan?.find(
                                (sp) => sp.duration_id === durationId
                            );
                            if (matchedSubPlan) {
                                setPurchasingPlan(matchedSubPlan);
                                setPurchasingPlanName(
                                    `${matchedPlan.name} (${matchedSubPlan.duration_id === 2 ? "Annual" : "Monthly"})`
                                );
                                setCheckoutDirectly(true);
                            } else {
                                toast.error("Recommended plan duration not found.");
                            }
                        } else {
                            toast.error("Recommended plan not found.");
                        }
                    } else if (typeFromResponse === "package" || typeFromResponse === "offer_package") {
                        const packageSlug = response.data?.slug || response.slug || "recommended-plan";
                        try {
                            const offerData = await api.offerPackage({ slug: packageSlug });
                            if (offerData && offerData.success && offerData.offer) {
                                const offerId = String(offerData.offer.id);
                                const offerPrice =
                                    typeof offerData.offer.price === 'number'
                                        ? offerData.offer.price
                                        : parseFloat(String(offerData.offer.price)) || 299;
                                const offerName = offerData.offer.package_name || "Premium Invitation Video";

                                setOfferPackageId(offerId);
                                setOfferPackageAmount(offerPrice);
                                setOfferPackageName(offerName);
                                setIsRecommendedPlanPurchase(true);
                                setCheckoutDirectly(true);
                            } else {
                                toast.error("Failed to load offer package details.");
                            }
                        } catch (offerErr) {
                            toast.error("Failed to load offer package details.");
                        }
                    } else {
                        // Standard / template direct purchase fallback
                        setCheckoutDirectly(true);
                    }
                } else if (response.needToPurchase === false) {
                    if (userBase) {
                        sendToNative({ type: "payment_success" });
                    } else {
                        setShowOtpView(true);
                    }
                } else {
                    setCheckoutDirectly(true);
                }
            } else {
                if (!isAutoCheck) toast.error(response.msg || "Eligibility check failed.");
            }
        } catch (error: any) {
            if (!isAutoCheck) toast.error(error?.message || "Failed to check eligibility");
        } finally {
            setIsCheckingEligibility(false);
        }
    };

    const handlePaymentFailure = async (err?: any) => {
        setCheckoutDirectly(false);
        if (err?.isAlreadyPurchased || err?.msg?.toLowerCase().includes("already")) {
            try {
                const fullName = (details.firstName + (details.lastName ? " " + details.lastName : "")).trim();
                await paymentApi.purchaseEligibility({
                    name: fullName,
                    email: details.email.trim(),
                    number: contactNo.trim(),
                });
            } catch (e) {
                console.error("Error sending OTP on already purchased error:", e);
            }
            setShowOtpView(true);
        }
    };

    // Auto-fill form when user is logged in
    useEffect(() => {
        if (userBase) {
            const nameParts = userBase.user.name?.split(" ") ?? [];
            setDetails((prev) => ({
                ...prev,
                firstName: userBase.user.name || nameParts[0] || prev.firstName,
                lastName: nameParts.slice(1).join(" ") || prev.lastName,
                email: userBase.user.email || prev.email,
                phone: userBase.user.contact_no || prev.phone,
            }));
            setContactNo(userBase.user.contact_no || "");
        }
    }, [userBase]);



    const handleChange = (field: keyof UserDetails, value: string) => {
        setDetails((prev) => ({ ...prev, [field]: value }));
    };

    const inputClass =
        "w-full px-4 py-2.5 sm:py-3 rounded-xl border border-[#f3f4f6] focus:border-[#e03a60] focus:ring-2 focus:ring-[#ffe3e8]/50 focus:bg-white outline-none transition-all text-base bg-gray-50 text-gray-900 font-medium placeholder-[#a3a3c2]";

    const payButtonClassName = mobileBottomSheet
        ? "payBtn !mx-0 !w-full !max-w-none !h-[48px]"
        : undefined;

    // if (!props.templatePage || !videoData) {
    //     return <NotFoundPage />;
    // }

    const finalAmountNumber = purchasingPlan
        ? Number(purchasingPlan.details?.final_price || 0)
        : promoData?.amount
            ? Number(promoData.amount)
            : activeCurrency === "INR"
                ? (templateInfo.payment?.inrVal ?? 0)
                : (templateInfo.payment?.usdVal ?? 0);

    const finalAmountDisplay = purchasingPlan
        ? (activeCurrency === "INR"
            ? `₹${purchasingPlan.details?.final_price || 0}`
            : `$${purchasingPlan.details?.final_price || 0}`)
        : promoData?.amountStr ??
        (activeCurrency === "INR"
            ? templateInfo.payment?.inrAmount
            : templateInfo.payment?.usdAmount) ??
        "N/A";

    const originalAmount =
        activeCurrency === "INR"
            ? (templateInfo.payment?.inrVal ?? 0)
            : (templateInfo.payment?.usdVal ?? 0);

    const discountAmount = promoData?.amount
        ? originalAmount - Number(promoData.amount)
        : 0;

    const isPhoneValid = () => {
        if (!contactNo || !isValidPhoneNumber(contactNo)) {
            return false;
        }
        return true;
    };



    const handleClose = () => {
        sendToNative({ type: "navigate_back" });
    };

    const checkoutBody = (
        <>
            <Button
                type="button"
                onClick={handleClose}
                className={
                    mobileBottomSheet
                        ? "absolute right-3.5 top-3 z-20 rounded-full border border-slate-100 bg-white p-2 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:shadow-md"
                        : "absolute right-4 top-4 z-20 rounded-full border border-slate-100 bg-white p-2 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:shadow-md sm:right-6 sm:top-6"
                }
                aria-label="Close"
            >
                <X className="h-4 w-4 text-slate-500" />
            </Button>

            <Box className="flex min-w-0 flex-col gap-4 pt-0 lg:flex-row lg:gap-10">

                <Box className="min-w-0 flex-1">
                    {showOtpView ? (
                        <Box className="flex flex-col py-2">
                            <Box className="mb-2 flex items-center gap-2.5 border-b border-gray-100/50 pb-2 pr-10">
                                <Box className="rounded-xl bg-rose-50 p-2 shrink-0 flex items-center justify-center">
                                    <Sparkles className="h-5 w-5 text-[#e03a60] animate-pulse" />
                                </Box>
                                <Typography
                                    className="text-base font-bold text-gray-800 leading-snug"
                                    textSize="sm:text-[17px]">
                                    Verify Your Email
                                </Typography>
                            </Box>

                            <Typography className="text-sm text-gray-500 mb-2 leading-relaxed">
                                We&apos;ve sent a 6-digit verification code to your email. Please enter it below to complete verification.
                            </Typography>

                            <form
                                className="flex flex-col gap-5 mt-2"
                                onSubmit={(e) => e.preventDefault()}
                            >
                                <Box className="flex flex-col gap-4">
                                    <Box>
                                        <Typography className="mb-2.5 ml-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#8E8E9F]">
                                            Email Address
                                        </Typography>
                                        <Box className="relative">
                                            <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                            <Input
                                                className={`${inputClass} pl-12! bg-gray-100 text-gray-500 border-gray-200/80 cursor-not-allowed select-none rounded-[14px]`}
                                                type="email"
                                                value={details.email}
                                                readOnly={true}
                                                disabled={true}
                                            />
                                        </Box>
                                    </Box>

                                    <Box>
                                        <Box className="flex justify-between items-center mb-1.5">
                                            <Typography className="ml-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#8E8E9F]">
                                                Enter 6-Digit OTP
                                            </Typography>
                                            <Button
                                                type="button"
                                                onClick={() => {
                                                    setShowOtpView(false);
                                                    setOtpVal("");
                                                }}
                                                className="text-xs font-semibold text-[#e03a60] hover:text-rose-600 transition-colors"
                                            >
                                                Change Email
                                            </Button>
                                        </Box>
                                        <Box className="relative">
                                            <Input
                                                className={`${inputClass} text-center font-extrabold tracking-[0.4em] text-2xl focus:border-[#e03a60] focus:ring-4 focus:ring-rose-50 rounded-[14px] py-3.5`}
                                                type="text"
                                                maxLength={6}
                                                value={otpVal}
                                                onChange={(e) => setOtpVal(e.target.value.replace(/\D/g, ""))}
                                                placeholder="••••••"
                                                required
                                                autoFocus
                                            />
                                        </Box>
                                    </Box>
                                </Box>
                            </form>
                        </Box>
                    ) : (
                        <>
                            <Box className="mb-2 sm:mb-4 flex items-center gap-2.5 border-b border-gray-100/50 pb-2 pr-10">
                                <Box className="rounded-xl bg-rose-50 p-1.5 shrink-0 flex items-center justify-center">
                                    <Sparkles className="h-4.5 w-4.5 text-[#e03a60]" />
                                </Box>
                                <Typography
                                    id="checkout-details-title"
                                    className="text-sm sm:text-base font-bold text-gray-900 leading-snug"
                                >
                                    Fill the details and Download your Video
                                </Typography>
                            </Box>

                            <form onSubmit={(e) => e.preventDefault()}>
                                <Box className="flex flex-col gap-2 sm:gap-4">

                                    <Box>
                                        <Typography className="mb-1 sm:mb-2 ml-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-black">
                                            Full Name
                                        </Typography>
                                        <Box className="relative">
                                            <User className="absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#a3a3c2]" />
                                            <Input
                                                className={`${inputClass} pl-10!`}
                                                placeholder="Enter your name"
                                                value={details.firstName}
                                                onChange={(e) => handleChange("firstName", e.target.value)}
                                                required
                                            />
                                        </Box>
                                    </Box>

                                    <Box>
                                        <Typography className="mb-1 sm:mb-2 ml-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-black">
                                            Email Address
                                        </Typography>
                                        <Box className="relative">
                                            <Mail className="absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#a3a3c2]" />
                                            <Input
                                                className={`${inputClass} pl-10!`}
                                                type="email"
                                                value={details.email}
                                                onChange={(e) => handleChange("email", e.target.value)}
                                                placeholder="Enter your email"
                                                required
                                            />
                                        </Box>
                                    </Box>

                                    <Box>
                                        <Typography className="mb-1 sm:mb-2 ml-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-black">
                                            Phone Number
                                        </Typography>
                                        <PhoneInputField
                                            value={contactNo}
                                            onChange={(val) => setContactNo(val)}
                                            defaultCountry="IN"
                                            placeholder="Enter your phone number"
                                            hasError={contactNo ? !isValidPhoneNumber(contactNo) : false}
                                            className="w-full"
                                        />
                                        {contactNo && !isValidPhoneNumber(contactNo) && (
                                            <Typography className="text-xs text-red-500 ml-1 mt-1">
                                                Please enter valid mobile number
                                            </Typography>
                                        )}
                                    </Box>
                                </Box>
                            </form>
                        </>
                    )}
                </Box>
            </Box>

            <Box className="mt-3 sm:mt-8 min-w-0">
                {showOtpView ? (
                    <Button
                        type="button"
                        onClick={handleVerifyOtp}
                        className={payButtonClassName || "payBtn w-full! max-w-none! justify-center gap-2 rounded-full h-[54px]"}
                        disabled={isVerifyingOtp}
                    >
                        {isVerifyingOtp ? (
                            <Span className="flex items-center gap-2 justify-center">
                                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                                Verifying OTP...
                            </Span>
                        ) : (
                            <Span className="flex items-center gap-1.5 justify-center">
                                Verify & Download Video
                                <Box className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white">
                                    <ArrowRight className="h-3.5 w-3.5 text-[#e03a60]" />
                                </Box>
                            </Span>
                        )}
                    </Button>
                ) : (!checkoutDirectly) ? (
                    <Button
                        type="button"
                        onClick={() => handleCheckEligibility()}
                        className={payButtonClassName || "payBtn w-full! max-w-none! cursor-pointer h-[54px] rounded-full"}
                        disabled={isCheckingEligibility}
                    >
                        {isCheckingEligibility ? (
                            <Span className="flex items-center gap-2">
                                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                                Download...
                            </Span>
                        ) : (
                            <>
                                Download
                                <Box className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white">
                                    <ArrowRight className="h-3.5 w-3.5 text-rose-500" />
                                </Box>
                            </>
                        )}
                    </Button>
                ) : activeCurrency === "INR" ? (
                    <RazorpayPage
                        hideModal={() => { }}
                        currentData={offerPackageId || (purchasingPlan ? purchasingPlan.string_id : paymentData)}
                        amount={offerPackageAmount ?? finalAmountNumber}
                        name={offerPackageName || (purchasingPlan ? purchasingPlanName : templateInfo.name)}
                        code={promoCode}
                        preContactNo={contactNo}
                        preContactNoShow={!isPhoneValid()}
                        className={payButtonClassName}
                        formData={{
                            name: details.firstName + (details.lastName ? " " + details.lastName : ""),
                            email: details.email,
                            number: contactNo,
                        }}
                        templateId={templateInfo.stringId}
                        currency={activeCurrency}
                        onSuccess={() => {
                            sendToNative({ type: "payment_success" });
                        }}
                        onFailure={handlePaymentFailure}
                        autoTrigger={checkoutDirectly}
                        isRecommendedPlanPurchase={isRecommendedPlanPurchase}
                    />
                ) : (
                    <StripePayment
                        hideModal={() => { }}
                        currentData={offerPackageId || (purchasingPlan ? purchasingPlan.string_id : templateInfo.stringId)}
                        amount={offerPackageAmount ?? finalAmountNumber}
                        name={offerPackageName || (purchasingPlan ? purchasingPlanName : templateInfo.name)}
                        code={promoCode}
                        emailId={details.email}
                        pmData={pmData}
                        ipData={ipData}
                        formData={{
                            name:
                                details.firstName +
                                (details.lastName ? " " + details.lastName : ""),
                            email: details.email,
                            number: contactNo,
                        }}
                        onSuccess={() => {
                            sendToNative({ type: "payment_success" });
                        }}
                        onFailure={handlePaymentFailure}
                        autoTrigger={checkoutDirectly}
                        isRecommendedPlanPurchase={isRecommendedPlanPurchase}
                    />
                )}
            </Box>
        </>
    );

    return mobileBottomSheet ? (
        <Box className="fixed inset-0 z-999 flex items-end justify-center bg-black/60 backdrop-blur-xs">
            <Box className="relative w-full bg-white rounded-t-[28px] shadow-2xl z-10 max-h-[92vh] overflow-y-auto scroll_hidden pb-5 pt-3 px-5 animate-in slide-in-from-bottom duration-300">
                <Box className="mx-auto w-10 h-1 bg-slate-200 rounded-full mb-2" />
                {checkoutBody}
            </Box>
        </Box>
    ) : (
        <Box className="w-full min-h-screen flex flex-col justify-center items-center bg-[#FFF5F6] bg-gradient-to-b from-[#FFF0F2] to-[#FFFFFF] py-12">
            <Box className="relative mx-auto w-full max-w-md rounded-[32px] border border-[#FFF0F2] bg-white p-6 shadow-[0_12px_40px_rgba(244,63,94,0.06)] md:max-w-lg">
                {checkoutBody}
            </Box>
        </Box>
    );
}
