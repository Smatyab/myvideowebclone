"use client";
import React, { useEffect, useState, useSyncExternalStore } from "react";
import { User, Mail, Sparkles, X, Phone, ArrowRight } from "lucide-react";
import { isValidPhoneNumber } from "react-phone-number-input";
import PhoneInputField from "@/components/ui-elements/PhoneInputField";
import DialogModal from "@/components/modals/DialogModal";
import { Box, Button, Input, Typography, Divider, Span } from "../ui-elements";
import { IPayment } from "@/interface/iIVideoTemplate";
import { IPromoCode } from "@/interface/iOrder";
import { RazorpayPage } from "@/payment/Razorpay";
import { IUserBase } from "@/interface/iUser";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux";
import { setPurHistory, setUserInfo } from "@/redux/reducer/actionDataReducer";
import { setCookieValWithoutEnc, setPremium, setCC } from "@/utils/auth-datas";
import { StripePayment } from "@/payment/StripePayment";
import { IPmProps } from "@/payment/stripe/utils/stripe-interface";
import { IP } from "@/interface/base";
import paymentApi from "@/services/payment-api";
import toast from "react-hot-toast";
import api from "@/services/api";
import { INewPlanResponse, ISubplan } from "@/interface/iPricePlan";
import emitter from "@/utils/emitter";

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

interface Props {
  open: boolean;
  onClose: () => void;
  templateInfo: {
    name: string;
    payment?: IPayment;
    stringId: string;
  };
  currency?: string;
  onPaymentSuccess?: (userData?: any, targetWindow?: Window | null) => void;
}

export interface UserDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  coupon: string;
}

const DownloadDetailsPopup: React.FC<Props> = ({
  open,
  onClose,
  templateInfo,
  currency,
  onPaymentSuccess,
}) => {
  const mobileBottomSheet = useIsMobileBottomSheet();

  const activeCurrency = currency || "INR";
  const [promoData, setPromoData] = useState<IPromoCode | undefined>();
  const [promoCode, setPromoCode] = useState("");
  const pmData: IPmProps[] = [];
  const ipData: IP = { cc: "IN" } as IP;

  const [viewportStyle, setViewportStyle] = useState({ height: '100vh', top: '0px' });

  useEffect(() => {
    if (!open || typeof window === 'undefined' || !window.visualViewport) return;
    const onResize = () => {
      if (window.visualViewport) {
        setViewportStyle({
          height: `${window.visualViewport.height}px`,
          top: `${window.visualViewport.offsetTop}px`
        });
      }
    };
    window.visualViewport.addEventListener('resize', onResize);
    window.visualViewport.addEventListener('scroll', onResize);
    onResize();
    return () => {
      window.visualViewport?.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('scroll', onResize);
    };
  }, [open]);



  const dispatch = useDispatch();
  const [showOtpView, setShowOtpView] = useState(false);
  const [otpVal, setOtpVal] = useState("");
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [checkoutDirectly, setCheckoutDirectly] = useState(false);
  const [purchasingPlan, setPurchasingPlan] = useState<ISubplan | null>(null);
  const [purchasingPlanName, setPurchasingPlanName] = useState<string>("");
  const [offerPackageId, setOfferPackageId] = useState<string>("");
  const [isRecommendedPlanPurchase, setIsRecommendedPlanPurchase] = useState<boolean>(false);
  const [offerPackageAmount, setOfferPackageAmount] = useState<number | null>(null);
  const [offerPackageName, setOfferPackageName] = useState<string>("");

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

  useEffect(() => {
    if (!open) {
      setShowOtpView(false);
      setOtpVal("");
      setCheckoutDirectly(false);
      setPurchasingPlan(null);
      setPurchasingPlanName("");
      setOfferPackageId("");
      setOfferPackageAmount(null);
      setOfferPackageName("");
    }
  }, [open]);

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

  useEffect(() => {
    if (open) {
      const loadScript = (src: string): Promise<boolean> => {
        return new Promise((resolve) => {
          if (document.querySelector(`script[src="${src}"]`)) {
            resolve(true);
            return;
          }
          const script = document.createElement("script");
          script.src = src;
          script.onload = () => resolve(true);
          script.onerror = () => resolve(false);
          document.body.appendChild(script);
        });
      };

      void Promise.all([
        loadScript("https://checkout.razorpay.com/v1/checkout.js"),
        loadScript("https://mercury.phonepe.com/web/bundle/checkout.js")
      ]);
    }
  }, [open]);

  const handleCheckEligibility = async () => {
    const fullName = details.firstName.trim();
    if (!fullName) {
      toast.error("Please enter your name");
      return;
    }

    if (!details.email.trim()) {
      toast.error("Please enter your email");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(details.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!contactNo || !isValidPhoneNumber(contactNo)) {
      toast.error("Please enter a valid phone number");
      return;
    }

    setIsCheckingEligibility(true);
    try {
      const payload = {
        name: fullName,
        email: details.email.trim(),
        number: contactNo,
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
                  typeof offerData.offer.price === "number"
                    ? offerData.offer.price
                    : parseFloat(String(offerData.offer.price)) || 299;
                const offerName = offerData.offer.package_name || "Premium Invitation Video";

                setOfferPackageId(offerId);
                setIsRecommendedPlanPurchase(true);
                setOfferPackageAmount(offerPrice);
                setOfferPackageName(offerName);
                setCheckoutDirectly(true);
              } else {
                toast.error("Failed to load offer package details.");
              }
            } catch (offerErr) {
              toast.error("Failed to load offer package details.");
            }
          } else {
            setCheckoutDirectly(true);
          }
        } else if (response.needToPurchase === false) {
          setShowOtpView(true);
        } else {
          setCheckoutDirectly(true);
        }
      } else {
        toast.error(response.msg || "Eligibility check failed.");
      }
    } catch (error: any) {
      toast.error(error?.message || "Failed to check eligibility");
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

  const handleVerifyOtp = async () => {
    if (otpVal.length !== 6) {
      toast.error("Please enter 6-digit OTP");
      return;
    }

    const newWindow = window.open("", "_blank");
    if (newWindow) {
      newWindow.document.write("<html><head><title>Preparing Download...</title></head><body style='display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;color:#555;'><div><h2>Preparing your download, please wait...</h2></div></body></html>");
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
        onPaymentSuccess?.(res.userData || res, newWindow);
      } else {
        toast.error(res.msg || "OTP verification failed");
        if (newWindow) newWindow.close();
      }
    } catch (error: any) {
      toast.error(error?.message || "Failed to verify OTP");
      if (newWindow) newWindow.close();
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  useEffect(() => {
    if (userBase) {
      const nameParts = userBase.user.name.split(" ");
      setDetails((prev) => ({
        ...prev,
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" ") || prev.lastName,
        email: userBase.user.email || prev.email,
        phone: userBase.user.contact_no || prev.phone,
      }));
      if (userBase.user.contact_no) {
        setContactNo(userBase.user.contact_no);
      }
    }
  }, [userBase]);

  const handleChange = (field: keyof UserDetails, value: string) => {
    setDetails((prev) => ({ ...prev, [field]: value }));
  };

  const inputClass =
    "w-full px-4 py-2 sm:py-3 rounded-xl border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 outline-none transition-all text-base bg-white";

  const finalAmountDisplay = purchasingPlan
    ? (activeCurrency === "INR" ? `₹${purchasingPlan.details.final_price}` : `$${purchasingPlan.details.final_price}`)
    : promoData?.amountStr ??
    (currency === "INR"
      ? templateInfo.payment?.inrAmount
      : templateInfo.payment?.usdAmount) ??
    "N/A";

  const finalAmountNumber = purchasingPlan
    ? Number(purchasingPlan.details.final_price)
    : promoData?.amount
      ? Number(promoData.amount)
      : currency === "INR"
        ? (templateInfo.payment?.inrVal ?? 0)
        : (templateInfo.payment?.usdVal ?? 0);

  const originalAmount = purchasingPlan
    ? Number(purchasingPlan.details.base_price || purchasingPlan.details.final_price)
    : activeCurrency === "INR"
      ? (templateInfo.payment?.inrVal ?? 0)
      : (templateInfo.payment?.usdVal ?? 0);

  const discountAmount = promoData?.amount
    ? originalAmount - Number(promoData.amount)
    : purchasingPlan
      ? Number(purchasingPlan.details.base_price || 0) - Number(purchasingPlan.details.final_price)
      : 0;

  const isPhoneValid = () => {
    if (!contactNo || !isValidPhoneNumber(contactNo)) {
      return false;
    }
    return true;
  };

  const payButtonClassName = mobileBottomSheet
    ? "payBtn !mx-0 !w-full !max-w-none"
    : undefined;

  const hasSavedContact = !!(userBase && userBase.user.contact_no && isValidPhoneNumber(userBase.user.contact_no));

  const checkoutBody = (
    <>
      {!mobileBottomSheet && (
        <Button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full border border-gray-200 bg-white p-2 shadow-sm transition-all duration-200 hover:bg-gray-50 hover:shadow-md sm:right-5 sm:top-5"
        >
          <X className="h-4 w-4 text-gray-500" />
        </Button>
      )}

      {/* Redesigned Two-Column View with Decreased Padding */}
      <Box
        className={
          mobileBottomSheet
            ? "flex min-w-0 flex-col gap-4 pt-2"
            : "flex min-w-0 flex-col gap-6 pt-0 lg:flex-row lg:gap-8"
        }
      >
        <Box className="min-w-0 flex-1">
          {showOtpView ? (
            <Box className="flex flex-col gap-4 py-2">
              <Box className="flex flex-col gap-1.5">
                <Box className="flex items-center gap-2.5 mb-0.5">
                  <Box className="rounded-lg bg-rose-50 p-1.5 shrink-0 mb-3">
                    <Sparkles className="h-5 w-5 text-rose-400" />
                  </Box>
                  <Typography className="font-bold text-gray-800 leading-tight mb-3"
                    textSize="text-base lg:text-lg">
                    Verify Your Email
                  </Typography>
                </Box>
                <Typography className="text-sm text-gray-500 leading-snug">
                  We've sent a 6-digit verification code to your email. Please enter it below to start your video download.
                </Typography>
              </Box>

              <form
                className="flex flex-col gap-5 mt-2"
                onSubmit={(e) => e.preventDefault()}
              >
                <Box className="flex flex-col gap-4">
                  <Box>
                    <Typography className="mb-1.5 ml-1 text-xs font-bold uppercase tracking-wider text-gray-400">
                      Email Address
                    </Typography>
                    <Box className="relative">
                      <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        className={`${inputClass} pl-11! bg-gray-100 text-gray-500 border-gray-200/80 cursor-not-allowed select-none rounded-xl`}
                        type="email"
                        value={details.email}
                        readOnly={true}
                        disabled={true}
                      />
                    </Box>
                  </Box>

                  <Box>
                    <Box className="flex justify-between items-center mb-1.5">
                      <Typography className="ml-1 text-xs font-bold uppercase tracking-wider text-gray-400">
                        Enter 6-Digit OTP
                      </Typography>
                      <Button
                        onClick={() => {
                          setShowOtpView(false);
                          setOtpVal("");
                        }}
                        className="text-xs font-semibold text-rose-500 hover:text-rose-600 transition-colors"
                      >
                        Change Email
                      </Button>
                    </Box>
                    <Box className="relative">
                      <Input
                        className={`${inputClass} text-center font-extrabold tracking-[0.4em] text-2xl focus:border-rose-500 focus:ring-4 focus:ring-rose-50 rounded-xl py-3.5`}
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
              <Box className="mb-2 flex items-center gap-2.5">
                <Box className="rounded-lg bg-rose-50 p-1.5 shrink-0">
                  <Sparkles className="h-5 w-5 text-rose-600" />
                </Box>
                <Typography
                  id="checkout-details-title"
                  className="text-base font-bold text-black pr-8 leading-tight"
                >
                  Fill the details and Download your Video
                </Typography>
              </Box>

              <form
                className="flex flex-col gap-2"
                onSubmit={(e) => e.preventDefault()}
              >
                <Box className="flex flex-col gap-2">
                  <Box>
                    <Typography className="mb-1 ml-1 text-xs font-semibold text-black">
                      Name
                    </Typography>
                    <Box className="relative">
                      <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <Input
                        className={`${inputClass} pl-10!`}
                        placeholder="Enter your name"
                        value={details.firstName}
                        onChange={(e) => handleChange("firstName", e.target.value)}
                        required
                        autoFocus
                      />
                    </Box>
                  </Box>

                  <Box>
                    <Typography className="mb-1 ml-1 text-xs font-semibold text-black">
                      Email Address
                    </Typography>
                    <Box className="relative">
                      <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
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
                    <Typography className="mb-1 ml-1 text-xs font-semibold text-black">
                      Phone Number
                    </Typography>
                    <PhoneInputField
                      value={contactNo}
                      onChange={(val) => setContactNo(val)}
                      defaultCountry="IN"
                      placeholder="Enter Mobile No"
                      hasError={contactNo ? !isValidPhoneNumber(contactNo) : false}
                    />
                    {contactNo && !isValidPhoneNumber(contactNo) && (
                      <Typography className="text-xs text-red-500 mt-1">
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

      <Box className="mt-2 min-w-0 sm:mt-5 sticky bottom-0 bg-white z-10 pb-6 pt-2 sm:pb-0 sm:pt-0 sm:relative">
        {showOtpView ? (
          <Button
            onClick={handleVerifyOtp}
            className={`${payButtonClassName || "payBtn"} !w-full !max-w-none justify-center gap-2 rounded-xl py-3.5`}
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
                  <ArrowRight className="h-3.5 w-3.5 text-rose-500" />
                </Box>
              </Span>
            )}
          </Button>
        ) : (!checkoutDirectly) ? (
          <Button
            onClick={handleCheckEligibility}
            className={payButtonClassName || "payBtn  w-full! max-w-none! cursor-pointer h-[54px] rounded-full"}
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
            hideModal={onClose}
            currentData={offerPackageId || (purchasingPlan ? purchasingPlan.string_id : paymentData)}
            amount={offerPackageAmount ?? finalAmountNumber}
            name={offerPackageName || (purchasingPlan ? purchasingPlanName : templateInfo.name)}
            code={promoCode}
            preContactNo={contactNo}
            preContactNoShow={!isPhoneValid()}
            className={payButtonClassName}
            formData={{
              name:
                details.firstName +
                (details.lastName ? " " + details.lastName : ""),
              email: details.email,
              number: contactNo,
            }}
            onSuccess={(webhookData?: any) => {
              onClose();
              onPaymentSuccess?.(webhookData, null);
            }}
            onFailure={handlePaymentFailure}
            autoTrigger={checkoutDirectly}
            isRecommendedPlanPurchase={isRecommendedPlanPurchase}
          />
        ) : (
          <StripePayment
            hideModal={onClose}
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
            onSuccess={(webhookData?: any) => {
              onClose();
              onPaymentSuccess?.(webhookData, null);
            }}
            onFailure={handlePaymentFailure}
            autoTrigger={checkoutDirectly}
            isRecommendedPlanPurchase={isRecommendedPlanPurchase}
          />
        )}
      </Box>
    </>
  );

  const modalMaxWidthClass = showOtpView ? "max-w-lg" : "max-w-md sm:max-w-xl";
  const modalPaddingClass = "p-4 sm:p-6 lg:p-7";


  if (mobileBottomSheet) {
    return open ? (
      <Box
        className="fixed inset-x-0 z-[99999] flex items-end justify-center bg-black/60 backdrop-blur-xs"
        style={viewportStyle}
      >
        <Box className="absolute inset-0" onClick={onClose} />
        <Box
          className="relative w-full bg-white rounded-t-[32px] shadow-2xl z-10 overflow-y-auto scroll_hidden pt-4 px-3 animate-in slide-in-from-bottom duration-300"
          style={{ maxHeight: '85dvh' }}
        >
          <Box className="mx-auto w-12 h-1.5 bg-slate-200 rounded-full" />
          <Button
            onClick={onClose}
            className="absolute right-5 top-5 h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors shadow-sm"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </Button>

          {checkoutBody}
        </Box>
      </Box>
    ) : null;
  }

  return (
    <DialogModal open={open} onClose={onClose} showCloseIcon={false}>
      <Box className={`relative w-full min-w-0 ${modalMaxWidthClass} rounded-3xl border border-rose-100 bg-white ${modalPaddingClass} shadow-xl max-h-[90vh] overflow-y-auto scroll_hidden`}>
        {checkoutBody}
      </Box>
    </DialogModal>
  );
};

export default DownloadDetailsPopup;
