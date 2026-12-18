"use client";
import React, { useEffect, useState, useMemo, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Heart, User, Mail, Sparkles, X, ShieldCheck, Check, Minus, Plus } from "lucide-react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import DialogModal from "@/components/modals/DialogModal";
import { Box, Button, Input, Typography, NonDraggableImage, Span } from "../ui-elements";
import { RazorpayPage } from "@/payment/Razorpay";
import { IUserBase } from "@/interface/iUser";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";
import { StripePayment } from "@/payment/StripePayment";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { IP } from "@/interface/base";
import { hideBodyScroll, showBodyScroll } from "@/utils/element-utils";
import { CouponBox } from '@/components/plans/CouponBox';
import DurationToggle from '@/components/plans/DurationToggle';
import FinalAmount from '@/components/plans/FinalAmount';
import { INewPlan, ISubplan } from '@/interface/iPricePlan';
import { IPlanStateProps } from '@/components/plans/PlanBox';
import { IPromoCode } from "@/interface/iOrder";
import toast from "react-hot-toast";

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
  plans: INewPlan;
  state: IPlanStateProps;
  autoTrigger?: boolean;
  onSuccess?: () => void;
}

export interface UserDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

const PlanCheckoutModal: React.FC<Props> = ({
  open,
  onClose,
  plans,
  state,
  autoTrigger,
  onSuccess,
}) => {
  const mobileBottomSheet = useIsMobileBottomSheet();
  const activeCurrency = state.currency || "INR";
  const [stripePromise, setStripePromise] = useState<ReturnType<typeof loadStripe> | null>(null);

  const iconSrc = plans.icon || "/images/crown.svg";

  const userBase: IUserBase | undefined = useSelector(
    (state: RootState) => state.actions.userInfo,
  );

  // Dynamic state management
  const [numberOfUsers, setNumberOfUsers] = useState<number>(1);
  const [modalDuration, setModalDuration] = useState<number>(state.selectedDuration || 0);
  const [promoData, setPromoData] = useState<IPromoCode | undefined>(state.promoData);
  const [promoCode, setPromoCode] = useState<string>(state.promoCode || "");
  const [showSuccess, setShowSuccess] = useState<boolean>(!!state.promoData);
  const [showPhoneInput, setShowPhoneInput] = useState<boolean>(false);

  const isFirstRender = React.useRef(true);

  useEffect(() => {
    if (!open || activeCurrency === "INR") return;
    const key = process.env.NEXT_PUBLIC_STRIPE_KEY;
    if (!key) return;
    setStripePromise((prev) => prev ?? loadStripe(key).catch(() => null));
  }, [open, activeCurrency]);

  useEffect(() => {
    if (!open) return;
    hideBodyScroll();
    return () => {
      showBodyScroll();
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      const hasPhone = !!userBase?.user?.contact_no && isValidPhoneNumber(userBase.user.contact_no);
      setShowPhoneInput(!hasPhone);
    }
  }, [open, userBase]);

  // Reset coupon state when plan inputs change
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setPromoData(undefined);
    setPromoCode("");
    setShowSuccess(false);
  }, [numberOfUsers, modalDuration, plans.string_id]);



  const [email, setEmail] = useState(userBase?.user?.email || state.prefilledEmail || "");
  const [name, setName] = useState(userBase?.user?.name || state.prefilledName || "");
  const [contactNo, setContactNo] = useState(userBase?.user?.contact_no || state.contact_no || "");

  useEffect(() => {
    if (userBase) {
      if (userBase.user.contact_no) {
        setContactNo(userBase.user.contact_no);
      }
      if (userBase.user.email) {
        setEmail(userBase.user.email);
      }
      if (userBase.user.name) {
        setName(userBase.user.name);
      }
    }
  }, [userBase]);

  const isPhoneValid = () => {
    if (!contactNo || !isValidPhoneNumber(contactNo)) {
      return false;
    }
    return true;
  };

  const handleUserChange = (type: "increment" | "decrement") => {
    setNumberOfUsers(prev =>
      type === "increment" ? prev + 1 : Math.max(1, prev - 1)
    );
  };

  const handleUserChangeInput = (value: number) => {
    setNumberOfUsers(Math.max(1, value));
  };

  const validDurations = state.durations.filter((d) =>
    plans.sub_plan?.some((sp) => sp.duration_id === d.id)
  );

  const selectedSubPlan = useMemo<ISubplan | undefined>(() => {
    return plans.sub_plan?.find(sp => sp.duration_id === modalDuration);
  }, [plans, modalDuration]);

  // Dynamic price calculation
  const finalPrice = selectedSubPlan ? selectedSubPlan.details.final_price : 0;
  const itemTotal = finalPrice * numberOfUsers;
  const additionalUserCharge = numberOfUsers > 1 ? finalPrice * (numberOfUsers - 1) : 0;
  const payableAmount = promoData ? promoData.amount : itemTotal;


  const checkoutBody = (
    <>
      <Button
        type="button"
        onClick={onClose}
        className={
          mobileBottomSheet
            ? "absolute right-3 top-2.5 z-20 rounded-full border border-slate-100 bg-white p-2 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:shadow-md"
            : "absolute right-4 top-4 z-20 rounded-full border border-slate-100 bg-white p-2 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:shadow-md sm:right-6 sm:top-6"
        }
      >
        <X className="h-4 w-4 text-slate-500" />
      </Button>

      <Box className={mobileBottomSheet ? "flex flex-col gap-4 pt-4" : "flex flex-col gap-4 lg:flex-row lg:gap-6 pt-1"}>
        {/* Left Column: Form Details / Customizations */}
        <Box className="flex-1 min-w-0 flex flex-col gap-3">
          <Box className="flex items-center gap-3">

            {/* ICON */}
            <Box className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-100 to-pink-100 border border-pink-200 flex items-center justify-center shrink-0">
              <NonDraggableImage
                src={iconSrc}
                alt={`${plans.name} Plan Icon`}
                width={24}
                height={24}
                className="w-6 h-6 object-contain"
              />
            </Box>

            {/* TEXT CONTENT */}
            <Box className="flex flex-col">

              {/* TITLE */}
              <Typography
                textSize="text-xl"
                className="font-[Playfair_Display] font-extrabold text-[#1d0921] leading-tight">
                Get <Span className="text-[#be185d]">{plans.name}</Span>
              </Typography>

              {/* DESCRIPTION (NOW BELOW) */}
              <Typography textSize="text-xs" className="text-slate-400 font-medium mt-0.5">
                {plans.description || plans.sub_title}
              </Typography>

            </Box>

          </Box>

          {/* Seats / User Counter & Duration - Horizontal Layout */}
          <Box className="bg-white border border-slate-200 rounded-2xl p-3 shadow-sm">
            <Box className="flex items-center justify-between gap-6">
              {/* USERS Section */}
              <Box className="flex-1 flex flex-col items-center gap-2">
                <Typography textSize="text-xs" className="font-bold uppercase tracking-wider text-slate-600">
                  Number of Users
                </Typography>
                <Box className="flex items-center border border-slate-200 rounded-lg bg-slate-50/50 overflow-hidden">
                  <Button
                    type="button"
                    className={`flex justify-center items-center text-sm transition-all size-8 hover:bg-slate-100/80 hover:text-[#be185d] ${numberOfUsers === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
                    disabled={numberOfUsers === 1}
                    onClick={() => handleUserChange("decrement")}>
                    <Minus size={14} />
                  </Button>
                  <Input
                    type="number"
                    min={1}
                    max={1000}
                    value={numberOfUsers}
                    onChange={(e) => {
                      let newValue = Number(e.target.value);
                      if (isNaN(newValue)) newValue = 1;
                      if (newValue < 1) newValue = 1;
                      if (newValue > 1000) newValue = 1000;
                      handleUserChangeInput(newValue);
                    }}
                    className="w-12 text-center text-sm font-semibold outline-none bg-transparent appearance-none border-0 p-0 [&::-webkit-inner-spin-button]:appearance-none focus:ring-0 focus:outline-none"
                  />
                  <Button
                    type="button"
                    className={`flex justify-center items-center text-sm size-8 hover:bg-slate-50 ${numberOfUsers === 1000 ? "opacity-50 cursor-not-allowed" : ""}`}
                    disabled={numberOfUsers === 1000}
                    onClick={() => handleUserChange("increment")}
                  >
                    <Plus size={14} />
                  </Button>
                </Box>
              </Box>

              {/* Divider */}
              <Box className="h-12 w-px bg-slate-200" />

              {/* BILLING Section */}
              <Box className="flex-1 flex flex-col items-center gap-2">
                <Typography textSize="text-xs" className="font-bold uppercase tracking-wider text-slate-600">
                  Billing
                </Typography>
                <DurationToggle
                  durations={validDurations}
                  selectedDuration={modalDuration}
                  onDurationChange={setModalDuration}
                  flexCol={false}
                  color='text-[#000]'
                />
              </Box>
            </Box>
          </Box>

          {/* Coupon Code Validation Card */}
          {/* <Box className="bg-white border border-slate-200 rounded-2xl p-3 shadow-sm">
            <Typography className="text-sm font-semibold text-slate-700 mb-2">🎟️ Promo Code</Typography>
            <CouponBox
              promoCode={promoCode}
              setPromoCode={setPromoCode}
              price={itemTotal}
              promoData={promoData}
              setPromoData={setPromoData}
              showSuccess={showSuccess}
              setShowSuccess={setShowSuccess}
              type={2}
            />
          </Box> */}

          {/* User Details Section (without login) */}
          {!userBase && (
            <Box className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm flex flex-col gap-3">
              <Typography className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                <User className="h-4.5 w-4.5 text-rose-500" />
                Fill details for payment confirmation
              </Typography>

              <Box>
                <Typography className="mb-1 text-xs font-semibold text-gray-500">
                  Name <span className="text-red-500 font-bold">*</span>
                </Typography>
                <Input
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 outline-none text-sm bg-white disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={!!state.prefilledName}
                  required
                />
              </Box>

              <Box>
                <Typography className="mb-1 text-xs font-semibold text-gray-500">
                  Email Address <span className="text-red-500 font-bold">*</span>
                </Typography>
                <Input
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 outline-none text-sm bg-white disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={!!state.prefilledEmail}
                  required
                />
              </Box>
            </Box>
          )}

          {/* Phone verification input */}
          {showPhoneInput && (
            <Box className="bg-white border border-slate-200 rounded-2xl p-3 shadow-sm">
              <Typography className="text-sm font-semibold text-slate-700">
                Phone Number <span className="text-red-500 font-bold">*Required</span>
              </Typography>
              <Typography className="text-xs text-slate-400 mb-2">
                Required for payment confirmation
              </Typography>
              <Box className="w-full text-sm [&_.PhoneInput]:flex [&_.PhoneInput]:w-full [&_.PhoneInput]:items-center [&_.PhoneInput]:gap-1.5 [&_.PhoneInput]:rounded-xl [&_.PhoneInput]:border [&_.PhoneInput]:border-slate-200 [&_.PhoneInput]:bg-white [&_.PhoneInput]:px-3.5 [&_.PhoneInput]:py-1.5 [&_.PhoneInput]:outline-none [&_.PhoneInput]:transition-all [&_.PhoneInput]:focus-within:border-[#be185d] [&_.PhoneInput]:focus-within:ring-2 [&_.PhoneInput]:focus-within:ring-pink-100 [&_.PhoneInputCountry]:shrink-0 [&_.PhoneInputCountry]:self-center [&_.PhoneInputCountryIcon]:box-border [&_.PhoneInputInput]:min-h-0 [&_.PhoneInputInput]:h-8 [&_.PhoneInputInput]:min-w-0 [&_.PhoneInputInput]:flex-1 [&_.PhoneInputInput]:border-0 [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:py-0 [&_.PhoneInputInput]:leading-none [&_.PhoneInputInput]:text-xs [&_.PhoneInputInput]:outline-none [&_.PhoneInputInput]:ring-0 sm:[&_.PhoneInputInput]:h-9 sm:[&_.PhoneInputInput]:text-sm [&_.PhoneInputInput]:text-slate-800">
                <PhoneInput
                  placeholder="Enter phone number"
                  value={contactNo}
                  onChange={(value) => setContactNo(value ?? "")}
                  defaultCountry="IN"
                  disabled={!!state.contact_no}
                  countries={["IN"]}
                  addInternationalOption={false}
                  countryCallingCodeEditable={false}
                  className="PhoneInput w-full"
                />
              </Box>
              {contactNo && !isValidPhoneNumber(contactNo) && (
                <Typography className="ml-1 mt-1 text-xs text-red-500 font-medium">
                  Please enter valid mobile number
                </Typography>
              )}
            </Box>
          )}
        </Box>

        {/* Right Column: Order Summary & Payment */}
        <Box className="w-full lg:w-96 shrink-0 flex flex-col gap-3 rounded-3xl border border-pink-100 bg-gradient-to-b from-[#ffe4ee]/30 via-white to-white p-4 shadow-md shadow-pink-50/20">
          <Box className="flex items-center gap-2">
            <Heart className="h-5 w-5 fill-[#be185d] text-[#be185d]" />
            <Typography variant="h3" textSize="text-base" className="font-extrabold text-[#1d0921]">
              Order Summary
            </Typography>
          </Box>

          {/* <Box className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-sm flex flex-col gap-2">
            <Box>
              <Typography className="text-xs font-bold uppercase tracking-wider text-[#be185d]">
                Active Subscription
              </Typography>
              <Typography className="text-lg font-black text-slate-800 leading-tight">
                {plans.name}
              </Typography>
              <Typography className="text-xs font-medium text-slate-400 mt-1 capitalize">
                Billing cycle: {selectedSubPlan?.duration_id === 2 ? "Yearly" : "Monthly"}
              </Typography>
            </Box>

            <Box className="h-[1px] bg-slate-100 my-2" />

            <Box className="space-y-1.5">
              <Box className="flex items-center gap-2 text-slate-600 text-xs">
                <Check size={14} className="text-[#be185d]" />
                <Span>Full templates access</Span>
              </Box>
              <Box className="flex items-center gap-2 text-slate-600 text-xs">
                <Check size={14} className="text-[#be185d]" />
                <Span>Priority support channels</Span>
              </Box>
            </Box>
          </Box> */}

          {/* Dynamic Final summary with End Date and Prices */}
          {selectedSubPlan && (
            <FinalAmount
              numberOfUsers={numberOfUsers}
              planDetail={selectedSubPlan}
              promoData={promoData}
              currency={state.currency}
              itemTotal={itemTotal}
              additionalUserCharge={additionalUserCharge}
              payableAmount={payableAmount}
              basePrice={Number(selectedSubPlan.details.base_price) || 0}
            />
          )}

          {/* Pay Buttons Section using download-style .payBtn */}
          <Box className="mt-2 min-w-0">
            {selectedSubPlan && (activeCurrency === "INR" ? (
              <RazorpayPage
                hideModal={onClose}
                currentData={selectedSubPlan.string_id}
                amount={payableAmount}
                name={`${plans.name} (${selectedSubPlan.duration_id === 2 ? "Annual" : "Monthly"})`}
                code={promoCode}
                preContactNo={contactNo}
                preContactNoShow={showPhoneInput}
                className="payBtn !w-full !max-w-none cursor-pointer"
                btnTitle="Proceed to Pay"
                formData={{
                  name: name,
                  email: email,
                  number: contactNo,
                }}
                numberOfUsers={numberOfUsers}
                onSuccess={() => {
                  onClose();
                  toast.success(`Plan ${plans.name} purchased successfully!`);
                  if (onSuccess) {
                    onSuccess();
                  } else {
                    window.location.reload();
                  }
                }}
                autoTrigger={autoTrigger}
              />
            ) : (
              stripePromise && (
                <Elements stripe={stripePromise}>
                  <StripePayment
                    hideModal={onClose}
                    currentData={selectedSubPlan.string_id}
                    amount={payableAmount}
                    name={`${plans.name} (${selectedSubPlan.duration_id === 2 ? "Annual" : "Monthly"})`}
                    code={promoCode}
                    emailId={email}
                    pmData={[]}
                    ipData={{ cc: "US" } as IP}
                    numberOfUsers={numberOfUsers}
                    btnTitle="Proceed to Pay"
                    formData={{
                      name: name,
                      email: email,
                      number: contactNo,
                    }}
                    onSuccess={() => {
                      onClose();
                      toast.success(`Plan ${plans.name} purchased successfully!`);
                      if (onSuccess) {
                        onSuccess();
                      } else {
                        window.location.reload();
                      }
                    }}
                  />
                </Elements>
              )
            ))}
          </Box>
          {/* Security Guarantee Footer */}
          <Box className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-medium mt-3">
            <ShieldCheck size={14} className="text-[#be185d]" />
            <Span>Your payment is 100% secure with encrypted processing.</Span>
          </Box>
        </Box>
      </Box>
    </>
  );

  if (!open) return null;

  if (mobileBottomSheet) {
    return createPortal(
      <>
        <Box
          className="fixed inset-0 z-999 bg-black/50 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
          onClick={onClose}
          aria-hidden
        />
        <Box
          role="dialog"
          aria-modal
          aria-labelledby="checkout-details-title"
          className="fixed inset-x-0 bottom-0 z-1000 w-full max-h-[90vh] overflow-y-auto overscroll-contain rounded-t-[28px] bg-white pb-[env(safe-area-inset-bottom,0px)] shadow-2xl animate-in slide-in-from-bottom-5 duration-400"
        >
          <Box className="sticky top-0 z-10 flex shrink-0 justify-center rounded-t-[28px] bg-white pb-1 pt-2">
            <Box className="h-1.5 w-12 rounded-full bg-gray-300" aria-hidden />
          </Box>
          <Box className="relative min-w-0 px-3 pb-3 pt-0.5">{checkoutBody}</Box>
        </Box>
      </>,
      document.body,
    );
  }

  return (
    <DialogModal open={open} onClose={onClose} showCloseIcon={false}>
      <Box className="relative w-full min-w-0 max-w-240 rounded-[32px] border border-pink-100 bg-white p-4 sm:p-5 lg:p-6 shadow-2xl max-h-[90vh] overflow-y-auto scroll_hidden">
        {checkoutBody}
      </Box>
    </DialogModal>
  );
};

export default PlanCheckoutModal;
