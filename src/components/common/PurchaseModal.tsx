"use client"
import React, { useState, useEffect, useRef } from 'react'
import { Box, Span, Typography, Button, Label, Input } from '@/components/ui-elements'
import { X, ShoppingBag, ChevronDown, ShieldCheck, User, Mail } from 'lucide-react'
import { RazorpayPage } from '@/payment/Razorpay'
import { IOfferApiResponse } from '@/interface/pricePlan'
import ThankYouModal from '@/components/common/ThankYouModal'
import PhoneInputField from "@/components/ui-elements/PhoneInputField";
import { isValidPhoneNumber } from "react-phone-number-input";



export interface PurchaseModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  data?: IOfferApiResponse;
  listenToGlobalEvent?: boolean;
  buttonText?: string;
}

export default function PurchaseModal({
  isOpen: externalIsOpen,
  onClose: externalOnClose,
  data,
  listenToGlobalEvent = true,
  buttonText,
}: PurchaseModalProps) {
  const planStringId = String(data?.offer?.id || "4dpf3mup67");
  const planAmount = typeof data?.offer?.price === 'number' ? data.offer.price : (parseFloat(data?.offer?.price || '299') || 299);
  const planName = data?.offer?.package_name || "Premium Invitation Video Bundle";
  const symbol = data?.ipData?.symbol || "₹";
  const btnTitle = buttonText || data?.btn_title || "अभी ऑर्डर करें";
  const currency = data?.offer?.currency || data?.ipData?.cur || "INR";

  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [checkoutDirectly, setCheckoutDirectly] = useState(false);

  const isModalOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;

  const handleClose = () => {
    setInternalIsOpen(false);
    setCheckoutDirectly(false);
    if (externalOnClose) externalOnClose();
  };

  // Add-ons state
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [isAddOnsOpen, setIsAddOnsOpen] = useState(true);

  const handleAddOnChange = (key: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const addOnsTotal = selectedAddOns.reduce((sum, key) => {
    const addOn = data?.add_ons?.find((item) => item.key === key);
    return sum + (addOn ? parseFloat(String(addOn.amount)) || 0 : 0);
  }, 0);

  const finalTotalNumber = planAmount + addOnsTotal;
  const finalTotalStr = `${symbol}${finalTotalNumber}`;

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; mobile?: string }>({});

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isModalOpen) {
      const timer = setTimeout(() => {
        nameInputRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isModalOpen]);

  useEffect(() => {
    if (!listenToGlobalEvent) return;

    const handleOpenModal = () => {
      setInternalIsOpen(true);
      setCheckoutDirectly(false);
    };

    window.addEventListener('open-purchase-modal', handleOpenModal);
    return () => {
      window.removeEventListener('open-purchase-modal', handleOpenModal);
    };
  }, [listenToGlobalEvent]);

  useEffect(() => {
    if (!isModalOpen) {
      setCheckoutDirectly(false);
    }
  }, [isModalOpen]);

  // Helper to ensure country code
  const formatMobileWithCountryCode = (num: string) => {
    const trimmed = num.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('+')) return trimmed;
    const digits = trimmed.replace(/\D/g, '');
    if (digits.length === 10) return `+91${digits}`;
    if (digits.startsWith('91') && digits.length === 12) return `+${digits}`;
    return `+91${digits}`;
  };

  // ── Validation ─────────────────────────────────────────────────────────────
  const validate = () => {
    const e: typeof errors = {};
    if (!name.trim()) e.name = 'नाम जरूरी है';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) e.email = 'सही ईमेल दर्ज करें';
    if (!mobile.trim() || !isValidPhoneNumber(mobile)) e.mobile = '10 अंकों का वैध मोबाइल नंबर दर्ज करें';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setCheckoutDirectly(true);
    }
  };

  const handleSuccess = (webhookData?: any) => {
    handleClose();
    setCheckoutDirectly(false);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-thankyou-modal', {
          detail: {
            orderId: webhookData?.userData?.session?.dvi || webhookData?.transaction_id || undefined,
            planName: planName,
            amount: finalTotalNumber,
            symbol: symbol,
            name: name,
            email: email,
            mobile: formattedMobile,
            addOns: selectedAddOns.length,
            upgrade: data?.upgrade,
          },
        })
      );
    }
  };

  const formattedMobile = formatMobileWithCountryCode(mobile);

  return (
    <>
      {/* ── Purchase Modal ──────────────────────────────────────────────────── */}
      {isModalOpen && (
        <Box
          className="font-poppins fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all duration-300"
          onClick={handleClose}
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          <Box
            className="w-full max-w-full sm:max-w-[500px] h-[92vh] sm:h-auto max-h-[92vh] sm:max-h-[90vh] rounded-t-[28px] sm:rounded-3xl p-4 sm:p-5 pt-2.5 sm:pt-5 pb-6 sm:pb-5 relative flex flex-col gap-2.5 sm:gap-4 bg-white shadow-2xl animate-in slide-in-from-bottom-5 sm:slide-in-from-bottom-0 fade-in sm:zoom-in-95 duration-200 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Bottom Sheet Handle Bar */}
            <Box className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto sm:hidden shrink-0 mt-0.5 mb-0.5" />

            <Button
              onClick={handleClose}
              className="absolute top-2.5 right-3.5 sm:top-4 sm:right-4 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white border border-gray-200 text-gray-500 shadow-sm transition-all duration-200 hover:bg-[#FFF5F6] hover:border-[#C2183B]/30 hover:text-[#C2183B] cursor-pointer z-10"
              aria-label="Close"
            >
              <X className="h-4 w-4" strokeWidth={2.5} />
            </Button>

            {/* Header (Hidden on mobile to save vertical space and prevent button hiding) */}
            <Box className="hidden sm:flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-500" />
              <Box className="flex flex-col">
                <Typography
                  className="font-bold leading-none"
                  textSize="text-xl"
                >
                  Secure Checkout
                </Typography>
              </Box>
            </Box>

            <Box className="hidden sm:block">
              <Box className="h-px w-full bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
            </Box>

            <form onSubmit={handleProceed} className="flex flex-col gap-2">
              <Box className="flex flex-col gap-1">
                <Typography className="mb-0.5 ml-1 text-xs font-semibold text-black">
                  Full Name
                </Typography>
                <Box className="relative">
                  <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 z-10 pointer-events-none" />
                  <Input
                    ref={nameInputRef}
                    autoFocus
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className="h-11 sm:h-12 w-full rounded-xl border border-[#E7EAF0] bg-[#FAFBFC] pl-10 pr-4 text-[14px] font-medium text-[#1F2937] placeholder:text-[#9CA3AF] shadow-none transition-all duration-200 focus:bg-white focus:border-[#C2183B] focus:ring-2 focus:ring-[#C2183B]/10"
                  />
                </Box>

                {errors.name && (
                  <Typography className="text-xs font-medium text-red-500">
                    {errors.name}
                  </Typography>
                )}
              </Box>

              <Box className="flex flex-col gap-0">
                <Typography className="mb-0.5 ml-1 text-xs font-semibold text-black">
                  Email Address
                </Typography>
                <Box className="relative">
                  <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 z-10 pointer-events-none" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="example@gmail.com"
                    className="h-11 sm:h-12 w-full rounded-xl border border-[#E7EAF0] bg-[#FAFBFC] pl-10 pr-4 text-[14px] font-medium text-[#1F2937] placeholder:text-[#9CA3AF] shadow-none transition-all duration-200 focus:bg-white focus:border-[#C2183B] focus:ring-2 focus:ring-[#C2183B]/10"
                  />
                </Box>

                {errors.email && (
                  <Typography className="text-xs font-medium text-red-500">
                    {errors.email}
                  </Typography>
                )}
              </Box>

              {/* <Box className="flex flex-col gap-1.5">
                <Typography className="mb-1 ml-1 text-xs font-semibold text-black">
                  Phone Number
                </Typography>
                <Input
                  type="tel"
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value);
                    setErrors((p) => ({ ...p, mobile: undefined }));
                  }}
                  placeholder="+91 98765 43210"
                  className="h-12 w-full rounded-xl border border-[#E7EAF0] bg-[#FAFBFC] px-4 text-[14px] font-medium text-[#1F2937] placeholder:text-[#9CA3AF] shadow-none transition-all duration-200 focus:bg-white focus:border-[#C2183B] focus:ring-2 focus:ring-[#C2183B]/10"
                />

                {errors.mobile && (
                  <Typography className="text-xs font-medium text-red-500">
                    {errors.mobile}
                  </Typography>
                )}
              </Box> */}

              <Box>
                <Typography className="mb-1 ml-1 text-xs font-semibold text-black">
                  Phone Number
                </Typography>
                <PhoneInputField
                  value={mobile}
                  onChange={(val) => {
                    setMobile(val || '');
                    setErrors((p) => ({ ...p, mobile: undefined }));
                  }}
                  defaultCountry="IN"
                  placeholder="Enter Mobile No"
                  hasError={Boolean(errors.mobile || (mobile && !isValidPhoneNumber(mobile)))}
                />
                {errors.mobile ? (
                  <Typography className="text-xs font-medium text-red-500 mt-1">
                    {errors.mobile}
                  </Typography>
                ) : mobile && !isValidPhoneNumber(mobile) ? (
                  <Typography className="text-xs font-medium text-red-500 mt-1">
                    Please enter valid mobile number
                  </Typography>
                ) : null}
              </Box>

              {data?.add_ons && data.add_ons.length > 0 && (
                <Box className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs transition-all duration-200">
                  <Box
                    onClick={() => setIsAddOnsOpen((prev) => !prev)}
                    className="flex items-center justify-between px-4 py-3 cursor-pointer select-none bg-slate-50/80 hover:bg-slate-100/70 transition-colors"
                  >
                    <Box className="flex items-center gap-2">
                      <Typography className="text-sm font-bold text-black flex items-center gap-1.5">
                        <Span>🎁</Span> Recommended Extras
                      </Typography>
                    </Box>

                    <Box className="flex items-center gap-2.5">
                      {data.add_on_discount && (
                        <Span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-bold text-white shrink-0">
                          Save {data.add_on_discount}
                        </Span>
                      )}
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 transition-transform duration-200 shrink-0 ${isAddOnsOpen ? "rotate-180" : ""
                          }`}
                      />
                    </Box>
                  </Box>

                  {/* Inner Expandable Add-ons inside SAME Container */}
                  {isAddOnsOpen && (
                    <Box className="divide-y divide-slate-100 border-t border-slate-200/80 bg-white">
                      {data.add_ons.map((addon) => {
                        const isChecked = selectedAddOns.includes(addon.key);
                        return (
                          <Box
                            key={addon.key}
                            onClick={() => handleAddOnChange(addon.key)}
                            className={`p-3.5 transition-colors duration-150 flex items-start gap-3 cursor-pointer ${isChecked
                              ? "bg-amber-50/60"
                              : "hover:bg-slate-50/80"
                              }`}
                          >
                            <Input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => { }}
                              readOnly
                              className="mt-0.5 w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500 cursor-pointer shrink-0 pointer-events-none"
                            />

                            <Box className="flex-1 min-w-0">
                              <Box className="flex items-start justify-between gap-2">
                                <Typography className="text-xs font-bold text-slate-800 leading-tight">
                                  {addon.title}
                                </Typography>
                                <Typography className="text-xs font-bold shrink-0 whitespace-nowrap">
                                  {addon.old_amount && (
                                    <Span className="line-through text-slate-400 font-medium mr-1 text-[11px]">
                                      {addon.old_amount}
                                    </Span>
                                  )}
                                  <Span className="text-green-700 font-semibold">
                                    +{addon.amount_str || addon.amount}
                                  </Span>
                                </Typography>
                              </Box>

                              {(addon.msg || addon.desc) && (
                                <Typography className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                                  {addon.msg || addon.desc}
                                </Typography>
                              )}
                            </Box>
                          </Box>
                        );
                      })}
                    </Box>
                  )}
                </Box>
              )}

              {/* Hidden Razorpay trigger when checkoutDirectly is true */}
              <RazorpayPage
                hideModal={handleClose}
                currentData={planStringId}
                amount={finalTotalNumber}
                name={planName}
                currency={currency}
                selectedAddOns={selectedAddOns}
                upgrade={data?.upgrade}
                hideButton={true}
                className="hidden"
                formData={{
                  name: name,
                  email: email,
                  number: formattedMobile,
                }}
                autoTrigger={checkoutDirectly}
                onSuccess={handleSuccess}
                onFailure={() => setCheckoutDirectly(false)}
              />

              <Button
                type="submit"
                disabled={checkoutDirectly}
                className="w-full mt-1 bg-gradient-to-r from-[#B31312] via-[#C2183B] to-[#800020] text-white font-semibold text-sm sm:text-lg py-3 sm:py-3.5 rounded-2xl shadow-lg shadow-[#B31312]/25 hover:shadow-xl hover:shadow-[#B31312]/35 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 border border-[#FFD700]/30 disabled:opacity-80 disabled:cursor-not-allowed"
              >
                {checkoutDirectly ? (
                  <>
                    <Span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                    <Span>Payment Processing...</Span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5 text-[#FFD700]" />
                    <Span>
                      {buttonText ? `${buttonText} — ${finalTotalStr}` : `${btnTitle} — ${finalTotalStr} Pay करें`}
                    </Span>
                  </>
                )}
              </Button>
            </form>

            {/* Footer Security Badges */}
            <Box className="flex justify-center gap-2 flex-wrap">
              <Span className="rounded-full bg-gray-100 font-semibold px-3 py-1 text-[11px] font-medium text-gray-800">
                🎯 Your payment is 100% secure with encrypted processing.
              </Span>
            </Box>
          </Box>
        </Box>
      )}

      {/* ── Thank You Modal ─────────────────────────────────────────────────── */}
      <ThankYouModal />
    </>
  );
}
