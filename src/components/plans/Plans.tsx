"use client";
import React, { useEffect, useState } from "react";
import { Check, Sparkles, ArrowRight, Heart } from "lucide-react";
import { Box, Button, Span, Typography } from "@/components/ui-elements";
import PlanCheckoutModal from "@/components/plans/PlanCheckoutModal";

import { useAuth } from "@/components/authentication/AuthContext";
import { useDispatch } from "react-redux";
import { setOpenLogin } from "@/redux/reducer/actionDataReducer";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { INewPlanResponse, INewPlan, ISubplan } from "@/interface/iPricePlan";

export default function Plans({ isLoggedIn, data }: { isLoggedIn?: boolean; data?: INewPlanResponse }) {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const router = useRouter();

  const [currency, setCurrency] = useState(data?.ipData?.cur || "INR");
  const [currencySymbol, setCurrencySymbol] = useState(data?.ipData?.cur === "INR" ? "₹" : "$");
  const [selectedPlan, setSelectedPlan] = useState<INewPlan | null>(null);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");
  const [plans, setPlans] = useState<INewPlan[]>(data?.plans || []);

  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null);

  useEffect(() => {
    if (data?.plans) {
      setPlans(data.plans);
      if (data.ipData) {
        setCurrency(data.ipData.cur || "INR");
        setCurrencySymbol(data.ipData.cur === "INR" ? "₹" : "$");
      }
    }
  }, [data]);

  useEffect(() => {
    if (plans && plans.length > 0) {
      const recommended = plans.find((p) => p.is_recommended);
      if (recommended) {
        setSelectedPlanId(recommended.id);
      } else {
        setSelectedPlanId(plans[0].id);
      }
    }
  }, [plans]);

  useEffect(() => {
    if (selectedPlanId !== null) {
      const plan = plans.find((p) => p.id === selectedPlanId);
      if (plan) {
        setSelectedPlan(plan);
      }
    }
  }, [selectedPlanId, plans]);

  const handlePlanSelect = (plan: INewPlan) => {
    if (plan.is_free_type) {
      toast.success("Welcome! Explore our free templates.");
      router.push("/");
      return;
    }

    const isYearly = billingPeriod === "yearly";
    const targetDuration = isYearly ? 365 : 30;
    const subPlan = plan.sub_plan?.find((sp: ISubplan) => sp?.details?.duration === targetDuration) || plan.sub_plan?.[0];
    const details = subPlan?.details;

    if (!details || details.final_price === 0) {
      toast.success("Welcome! Explore our free templates.");
      router.push("/");
      return;
    }
    if (!user) {
      toast.error("Please login to purchase a plan");
      dispatch(setOpenLogin(true));
      return;
    }
    setSelectedPlan(plan);
    setShowCheckoutModal(true);
  };

  const activeSelectedPlan = plans.find((p) => p.id === selectedPlanId) || selectedPlan || plans[0];

  return (
    <>
      <Box className="block md:hidden w-full min-h-[calc(100vh-120px)] bg-gradient-to-b from-[#ffe4ee] via-[#fffbfd] to-white pt-3 pb-32">
        <Box className="max-w-md mx-auto px-4 flex flex-col min-h-[calc(100vh-140px)]">
          <Box>
            <Box className="text-center mb-1 max-w-sm mx-auto animate-in fade-in slide-in-from-top-4 duration-500">
              <Box className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-xs font-semibold text-[#475569] mb-2 border border-pink-200/60 shadow-sm">
                <Heart size={11} className="text-pink-500 fill-pink-500" />
                <Span className="text-[11px] font-semibold text-slate-700">Loved by 40,000+ families</Span>
              </Box>
              <Typography
                textSize="text-4xl sm:text-4xl"
                className="font-playfair font-black text-[#1d0921] leading-tight tracking-tight"
              >
                Pricing that feels like a{" "}
                <Span className="block sm:inline font-dancing text-pink-500 font-bold lowercase sm:ml-2 mt-1 sm:mt-0">
                  love letter
                </Span>
              </Typography>
              <Typography textSize="text-xs sm:text-sm" className="text-slate-400 font-semibold max-w-xs mx-auto mb-4">
                Choose a plan and create memorable moments—no hidden fees.
              </Typography>
            </Box>

            <Box className="flex justify-center mb-6 animate-in fade-in duration-500">
              <Box className="relative flex items-center bg-white/80 backdrop-blur-md border border-pink-100 rounded-full p-1 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                <Box
                  className={`absolute top-1 bottom-1 w-[48%] rounded-full bg-gradient-to-r from-[#be185d] to-pink-500 transition-all duration-300 ${billingPeriod === "yearly" ? "left-[50%]" : "left-1"
                    }`}
                />
                <Button
                  onClick={() => setBillingPeriod("monthly")}
                  className={`relative z-10 px-6 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${billingPeriod === "monthly"
                    ? "text-white"
                    : "text-slate-500 hover:text-slate-800"
                    }`}
                >
                  Monthly
                </Button>
                <Button
                  onClick={() => setBillingPeriod("yearly")}
                  className={`relative z-10 px-6 py-2 text-sm font-semibold rounded-full transition-all duration-300 flex items-center gap-2 ${billingPeriod === "yearly"
                    ? "text-white"
                    : "text-slate-500 hover:text-slate-800"
                    }`}
                >
                  Yearly
                </Button>
              </Box>
            </Box>

            <Box className="flex flex-col gap-4">
              {plans.map((plan, index) => {
                const isRecommended = plan.is_recommended;
                const isSelected = plan.id === selectedPlanId;
                const isYearly = billingPeriod === "yearly";
                const targetDuration = isYearly ? 365 : 30;
                const iconSrc = plan.icon || "/images/crown.svg";
                const subPlan = plan.sub_plan?.find((sp: ISubplan) => sp?.details?.duration === targetDuration) || plan.sub_plan?.[0];
                const details = subPlan?.details || {
                  final_price: 0,
                  base_price: 0,
                  discount: "0",
                  duration: targetDuration,
                  total_day: targetDuration,
                };

                const displayPrice = details.final_price;
                const isPlanYearly = details.duration === 365;

                const periodSuffix = details.final_price === 0 ? "/forever" : (isPlanYearly ? "/yr" : "/mo");

                return (
                  <Box
                    key={plan.id}
                    onClick={() => setSelectedPlanId(isSelected ? null : plan.id)}
                    className={`relative flex flex-col rounded-3xl bg-white p-4 transition-all duration-300 cursor-pointer select-none
                      ${isRecommended
                        ? "border-2 border-pink-500 shadow-lg shadow-pink-500/10 mt-3"
                        : isSelected
                          ? "border border-pink-400 shadow-md shadow-pink-100/50"
                          : "border border-slate-400 shadow-[0_4px_12px_rgba(15,23,42,0.02)] hover:border-slate-200"
                      }
                    `}
                  >
                    <Box className="flex items-center justify-between">
                      <Box className="flex items-center gap-3">
                        <Box
                          className={`relative w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300
                            ${isSelected
                              ? "bg-gradient-to-br from-rose-400 via-pink-500 to-rose-600 shadow-lg shadow-pink-300/50"
                              : isRecommended
                                ? "bg-gradient-to-br from-rose-100 to-pink-100 border border-pink-200"
                                : "bg-slate-50 border border-slate-100"
                            }
                          `}
                        >
                          <img
                            src={iconSrc}
                            alt={`${plan.name} preview icon`}
                            className={`w-6 h-6 object-contain ${isSelected ? "brightness-0 invert" : " "}`}
                          />
                        </Box>

                        <Box className="flex flex-col text-left">
                          <Typography textSize="text-xl" className="font-extrabold text-slate-800 font-[Playfair_Display]">
                            {plan.name}
                          </Typography>
                          <Typography textSize="text-xs" className="text-slate-400 font-medium mt-0.5">
                            {plan.description || plan.sub_title}
                          </Typography>
                        </Box>
                      </Box>

                      <Box className="text-right shrink-0 flex flex-col items-end">
                        <Box className="flex items-baseline gap-0.5">
                          <Typography textSize="text-2xl sm:text-3xl" className="font-black text-slate-900  tracking-tight">
                            {currencySymbol}{displayPrice}
                          </Typography>
                          <Typography textSize="text-xs" className="text-slate-400 font-bold lowercase">
                            {periodSuffix}
                          </Typography>
                        </Box>
                      </Box>

                      {isRecommended && (
                        <Box
                          className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-4 py-[6px] rounded-full text-white text-[10px] font-extrabold tracking-[0.14em] uppercase leading-none whitespace-nowrap"
                          style={{
                            background:
                              "linear-gradient(135deg, #ec4899 0%, #db2777 45%, #be185d 100%)",
                            boxShadow:
                              "0 8px 24px rgba(219,39,119,0.45), inset 0 1px 0 rgba(255,255,255,0.25)",
                          }}
                        >
                          <Heart size={11} className="fill-white text-white shrink-0" />
                          <Span className="tracking-[0.16em]">MOST POPULAR</Span>
                        </Box>
                      )}
                    </Box>

                    {isSelected && (
                      <Box className="animate-in fade-in slide-in-from-top-1.5 duration-200 w-full">
                        <Box className="h-[1px] bg-slate-100 my-3.5 w-full" />
                        <Box className="space-y-2.5 mb-3 text-left">
                          {(plan.appearance || []).map((feature: any, idx: number) => (
                            <Box key={idx} className="flex items-start gap-2.5">
                              <Box className="w-4 h-4 rounded-full bg-pink-500 flex items-center justify-center text-white shrink-0 mt-0.5">
                                <Check size={10} strokeWidth={3} />
                              </Box>
                              <Typography textSize="text-sm" className="text-slate-600 font-semibold flex items-center flex-wrap gap-1">
                                {feature.meta_appearance}
                                {feature.sub_name && (
                                  <Span className="text-[11px] font-semibold text-pink-600 bg-pink-50 px-1.5 py-0.5 rounded-lg border border-pink-100/50">
                                    ({feature.sub_name})
                                  </Span>
                                )}
                              </Typography>
                            </Box>
                          ))}
                        </Box>
                      </Box>
                    )}
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Box>

        <Box className="fixed bottom-0 left-0 right-0 z-50 max-w-md mx-auto px-4 pb-5">
          <Box className="rounded-[28px] bg-white/85 backdrop-blur-xl border border-white/60 shadow-[0_-8px_40px_rgba(236,72,153,0.12)] p-3">
            <Button
              onClick={() =>
                activeSelectedPlan && handlePlanSelect(activeSelectedPlan)
              }
              className="group relative w-full overflow-hidden rounded-4xl bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 py-4 text-white font-bold text-[17px] flex items-center justify-center gap-3 shadow-[0_12px_30px_rgba(236,72,153,0.45)] active:scale-[0.98] transition-all duration-300"
            >
              <Span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <Span className="relative">
                Continue with {activeSelectedPlan?.name}
              </Span>
              <ArrowRight
                size={18}
                className="relative transition-transform duration-300 group-hover:translate-x-1"
              />
            </Button>
            <Span className="mt-2 flex justify-center items-center gap-1 text-[11px] text-slate-500 font-medium">
              🔒 Secure checkout • Instant access
            </Span>
          </Box>
        </Box>
      </Box>

      {/* DESKTOP VIEW */}
      <Box className="hidden md:block w-full min-h-[calc(100vh-80px)] bg-gradient-to-b from-[#ffe4ee] via-[#fffbfd] to-white pt-3 pb-8">
        <Box className="max-w-7xl mx-auto">
          {/* Header */}
          <Box className="text-center mb-3 max-w-4xl mx-auto animate-in fade-in slide-in-from-top-4 duration-500">
            <Box className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white text-xs sm:text-sm font-semibold text-[#475569] mb-1.5 sm:mb-2 mt-2 sm:mt-3 border border-pink-200/60 shadow-sm">
              <Sparkles size={12} className="text-pink-500 fill-pink-500" />
              <Span>Simple pricing</Span>
              <Span className="text-slate-300">—</Span>
              <Span className="text-slate-500 font-medium">celebrated by 40,000+ families</Span>
            </Box>
            <Typography variant="h1" textSize="text-3xl sm:text-5xl md:text-6xl" className="font-playfair font-extrabold text-[#1d0921] leading-[1.1] mb-1.5 tracking-tight">
              Pricing that feels like a <br />
              <Span className="font-dancing text_linear block mt-1 tracking-normal font-bold lowercase">love letter</Span>
            </Typography>
            <Typography textSize="text-sm sm:text-base" className="text-slate-500 max-w-2xl mx-auto leading-relaxed font-normal">
              Choose a plan and create memorable moments—no hidden fees.
            </Typography>
          </Box>

          {/* Toggle Switch */}
          <Box className="flex justify-center mb-2.5 sm:mb-4 animate-in fade-in duration-600">
            <Box className="inline-flex items-center gap-4 bg-white px-5 py-2.5 rounded-full border border-pink-100/75 shadow-sm shadow-pink-50/20">
              <Span className={`text-sm font-semibold transition-colors duration-200 ${billingPeriod === "monthly" ? "text-slate-900" : "text-slate-400"}`}>
                Monthly
              </Span>
              <Button
                onClick={() => setBillingPeriod(billingPeriod === "monthly" ? "yearly" : "monthly")}
                className="relative inline-flex h-6.5 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out bg-[#be185d] focus:outline-none"
                aria-label="Toggle billing period"
              >
                <Span
                  className={`pointer-events-none inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${billingPeriod === "yearly" ? "translate-x-5.5" : "translate-x-0"
                    }`}
                />
              </Button>
              <Span className={`text-sm font-semibold transition-colors duration-200 ${billingPeriod === "yearly" ? "text-slate-900" : "text-slate-600"}`}>
                Yearly
              </Span>
            </Box>
          </Box>

          <Box className={`grid grid-cols-1 md:grid-cols-2 ${plans.length === 2 ? "lg:grid-cols-2 max-w-4xl" :
            plans.length === 3 ? "lg:grid-cols-3 max-w-6xl" :
              "lg:grid-cols-4 max-w-7xl"
            } gap-4 md:gap-5 items-stretch mx-auto p-3 sm:p-2.5`}>
            {plans.map((plan, index) => {
              const isRecommended = plan.is_recommended;

              const iconSrc = plan.icon || "/images/crown.svg";

              // Calculate pricing details
              const isYearly = billingPeriod === "yearly";
              const targetDuration = isYearly ? 365 : 30;
              const subPlan = plan.sub_plan?.find((sp: ISubplan) => sp?.details?.duration === targetDuration) || plan.sub_plan?.[0];
              const details = subPlan?.details || {
                final_price: 0,
                base_price: 0,
                discount: "0",
                duration: targetDuration,
                total_day: targetDuration,
              };

              const displayPrice = details.final_price;
              const isPlanYearly = details.duration === 365;

              const billingText = isPlanYearly
                ? "Billed annually"
                : "Billed monthly";

              const periodSuffix = details.final_price === 0 ? "/forever" : (isPlanYearly ? "/year" : "/month");
              const buttonType = plan.is_free_type || details.final_price === 0 ? "outline" : "solid";

              return (
                <Box
                  key={plan.id}
                  className={`relative flex flex-col justify-between rounded-[36px] bg-gradient-to-b from-white to-slate-50 transition-all duration-300 hover:-translate-y-2
                    ${isRecommended
                      ? "border-2 border-pink-500 ring-4 ring-pink-50 shadow-[0_24px_50px_rgba(244,63,94,0.16)]"
                      : "border border-slate-300 shadow-[0_12px_30px_rgba(15,23,42,0.08)] hover:border-slate-400 hover:shadow-[0_20px_40px_rgba(15,23,42,0.12)]"
                    }
                  `}
                >
                  {isRecommended && (
                    <Box className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-20">
                      <Box className="flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-600 to-pink-600 text-white text-[14px] font-bold leading-none whitespace-nowrap shadow-md">
                        <Heart
                          size={18}
                          className="fill-white text-white"
                          strokeWidth={2.5}
                        />
                        <Span>MOST POPULAR</Span>
                      </Box>
                    </Box>
                  )}

                  <Box className={`flex-1 flex flex-col justify-between p-3.5 sm:p-4 pt-5 sm:pt-4`}>
                    <Box>
                      {/* Icon & Title */}
                      <Box className="mb-3 flex items-center gap-3">
                        <Box className={`flex items-center justify-center w-11 h-11 rounded-full shrink-0
                          ${isRecommended ? "bg-[#be185d] text-white" : "bg-pink-50 text-[#be185d]"}
                        `}>
                          <img
                            src={iconSrc}
                            alt={`${plan.name} Plan Icon`}
                            className={`w-6 h-6 object-contain ${isRecommended ? "brightness-0 invert" : ""}`}
                          />
                        </Box>
                        <Box>
                          <Typography variant="h2" textSize="text-2xl" className="font-extrabold text-slate-800 font-playfair">
                            {plan.name}
                          </Typography>
                          <Typography textSize="text-xs" className="text-slate-500 mt-0.5 font-medium">
                            {plan.description || plan.sub_title}
                          </Typography>
                        </Box>
                      </Box>

                      <Box className="flex flex-col mb-4 bg-[#fffbfd] p-3.5 rounded-[28px] border border-pink-100/80 shadow-sm text-left">
                        <Box className="flex items-baseline gap-1">
                          <Typography
                            textSize="text-3xl sm:text-4xl"
                            className="font-extrabold text-slate-900 font-[Playfair_Display] tracking-tight"
                          >
                            {currencySymbol}{displayPrice}
                          </Typography>

                          <Typography
                            textSize="text-xs"
                            className="font-bold uppercase tracking-wider text-slate-400"
                          >
                            {periodSuffix}
                          </Typography>
                        </Box>

                        <Typography
                          textSize="text-[11px]"
                          className="mt-1 font-semibold text-slate-400"
                        >
                          {details.final_price === 0
                            ? "No credit card required"
                            : billingText}
                        </Typography>
                      </Box>

                      {/* Features List */}
                      <Box className="space-y-2 mb-4">
                        {(plan.appearance || []).map((feature: any, idx: number) => (
                          <Box key={idx} className="flex items-start gap-2.5">
                            <Box className={`rounded-full p-0.5 shrink-0 mt-0.5
                              ${isRecommended
                                ? "bg-pink-500 text-white"
                                : "bg-pink-50 text-pink-500"
                              }
                            `}>
                              <Check size={12} strokeWidth={3} />
                            </Box>
                            <Typography variant="p" textSize="text-[14px]" className="text-black-600 font-medium flex items-center flex-wrap gap-1">
                              {feature.meta_appearance}
                              {feature.sub_name && (
                                <Span className="text-[11px] font-semibold text-pink-600 bg-pink-50 px-1.5 py-0.5 rounded-lg border border-pink-100/50">
                                  ({feature.sub_name})
                                </Span>
                              )}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>

                    <Button
                      onClick={() => handlePlanSelect(plan)}
                      className={`w-full py-2.5 sm:py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all duration-300
                        ${buttonType === "solid"
                          ? "bg_linear text-white hover:opacity-90 shadow-md shadow-pink-200"
                          : "border-2 border-[#be185d] text-[#be185d] bg-white hover:bg-[#be185d]/5"
                        }
                      `}
                    >
                      {plan.btn_name || "Get Started"}
                      <ArrowRight size={15} />
                    </Button>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* Bottom Info text */}
          <Box className="text-center mt-6 mb-4">
            <Typography textSize="text-xs sm:text-sm" className="text-slate-500 font-semibold">
              Everything you need to create stunning invitations, all in one plan.
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Payment Details Popup modal */}
      {selectedPlan && showCheckoutModal && (
        <PlanCheckoutModal
          open={showCheckoutModal}
          onClose={() => setShowCheckoutModal(false)}
          plans={selectedPlan}
          state={{
            plans: plans,
            durations: data?.duration || [],
            selectedDuration: billingPeriod === "yearly"
              ? (data?.duration?.find((d: any) => d.is_annual === 1)?.id || 2)
              : (data?.duration?.find((d: any) => d.is_annual === 0)?.id || 1),
            currency: currency,
            contact_no: user?.contact_no,
          }}
        />
      )}
    </>
  );
}
