"use client";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux";
import { IPurchaseHistory, IUserBase } from "@/interface/iUser";
import { setPurHistory, setUserInfo } from "@/redux/reducer/actionDataReducer";
import { setPremium, setCC, getCookies, getSessionVal, setCookies } from "@/utils/auth-datas";
import emitter from "@/utils/emitter";
import { showThankYou } from "@/components/common/ThankYouModal";
import { getPurchaseDetail } from "@/utils/payment-utils";
import { ExtendedPaymentProps, OfferPlan } from "@/payment/payment_props";
import { IPackageData } from "@/interface/pricePlan";
import { ISubplan } from "@/interface/iPricePlan";
import { Box, Button, Span } from "@/components/ui-elements";
import { ArrowRight } from "lucide-react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import { toast } from "react-hot-toast";
import api, { OrderApiProps, StripeData } from "@/payment/stripe/utils/stripe-api";
import StripeElement from "@/payment/stripe/StripeElement";
import { startRazorpay } from "@/payment/Razorpay";
import { getPublicDomain, sendToNative } from "@/utils/utils";
import { startPhonePePG } from "@/payment/phonepe/PhonePePG";

interface PropsType {
    currency: string,
    reactNativeData?: any
    paymentData: ExtendedPaymentProps[] | IPackageData | ISubplan | OfferPlan | any,
    setContactNo?: React.Dispatch<React.SetStateAction<string>>
    amount: string,
    code?: string,
    name?: string,
    scroll?: boolean,
    contact_no?: string | null,
    offer?: boolean,
    showAmount?: boolean,
    autoTrigger?: boolean,
    addOns?: string[],
    userDetails?: {
        name: string;
        email: string;
        number: string;
    };
    url?: string,
    isRecommendedPlanPurchase?: boolean,
    numberOfUsers?: number,
    from?: string,
    templateId?: string,
    hideButton?: boolean,
    btnClassName?: string,
    btnTitle?: string,
    upgrade?: IPackageData,
    isAlreadyPurchased?: boolean,
    hideModal?: () => void,
    onSuccess: (data?: any) => void,
    onFailure?: (data?: any) => void,
}

export interface TranscationData {
    amount?: number,
    crafty_id?: string,
    currency?: string
}

export function PaymentGateway({
    currency,
    paymentData,
    amount,
    code = "",
    scroll = true,
    offer = false,
    showAmount = false,
    autoTrigger = false,
    addOns = [],
    userDetails,
    hideButton = false,
    url,
    isRecommendedPlanPurchase = false,
    numberOfUsers,
    from,
    templateId,
    ...props
}: PropsType) {

    const dispatch = useDispatch();
    const purchaseHistories: IPurchaseHistory[] = useSelector((state: RootState) => state.actions.purHistory);
    const userData: IUserBase | undefined = useSelector((state: RootState) => state.actions.userInfo);
    const [contactNo, setContactNo] = useState<string>(props.contact_no ?? userDetails?.number ?? "");
    const [stripeData, setStripeData] = useState<StripeData | undefined>(undefined);
    const [gatewayType, setGatewayType] = useState<string | undefined>(undefined);
    const [moduleId, setModuleId] = useState<number | undefined>(undefined);
    const [isInitiating, setIsInitiating] = useState<boolean>(autoTrigger || false);
    const paymentDetails = useRef<TranscationData | undefined>(undefined);
    const autoTriggered = useRef<boolean>(false);

    const loginUser = (userResp: any) => {
        const data = userResp?.userData || userResp;
        if (data && data.session) {
            Object.entries(data.session).forEach(([key, val]) => {
                if (val) {
                    setCookies(key, val as string, true);
                }
            });
        }
        if (data && data.user) {
            setPremium(data.user.is_premium?.toString() || "1");
            dispatch(setUserInfo(data));
            dispatch(setPurHistory(data.purHistory || []));
        }
        if (data && data.ipData?.cur) {
            setCC(data.ipData.cur);
        }
    };

    useEffect(() => {
        if (props.contact_no) {
            setContactNo(props.contact_no);
        } else if (userDetails?.number) {
            setContactNo(userDetails.number);
        }
    }, [props.contact_no, userDetails?.number]);

    useEffect(() => {
        if (!autoTrigger || autoTriggered.current) return;
        autoTriggered.current = true;
        handleSubmit().finally();
    }, [autoTrigger]);

    const handleSubmit = async (event?: any) => {
        event?.preventDefault();

        if (props.isAlreadyPurchased) {
            toast.error("You have already purchased this template.");
            return;
        }

        const activeNumber = (contactNo || props.contact_no || userDetails?.number || "").trim();
        if (activeNumber) {
            const isNumValid = isValidPhoneNumber(activeNumber, "IN") || isValidPhoneNumber(activeNumber) || activeNumber.replace(/\D/g, "").length >= 10;
            if (!isNumValid) {
                toast.error("Number is invalid");
                return;
            }
        }

        const key = "payment_version";
        const firstVal = getCookies(key, "1");
        const paymentVersion = getSessionVal(key, firstVal);
        if (paymentVersion == "1" && props.reactNativeData && sendToNative(props.reactNativeData)) {
            return;
        }

        setIsInitiating(true);
        // showLoader();

        let templateIds: string[] | undefined = [];
        let piData: string;
        if (Array.isArray(paymentData)) {
            piData = JSON.stringify(paymentData);
        } else if (typeof paymentData === "string") {
            piData = paymentData;
        } else if (paymentData && typeof paymentData === "object" && "string_id" in paymentData) {
            piData = paymentData.string_id;
            templateIds = (paymentData as any).templateIds;
        } else if (paymentData && typeof paymentData === "object" && "id" in paymentData) {
            piData = (paymentData as any).id.toString();
            templateIds = (paymentData as any).templateIds;
        } else {
            piData = String(paymentData || "");
        }

        const resolvedUrl = url || (isRecommendedPlanPurchase
            ? `${getPublicDomain()}/recommended-plan`
            : (typeof window !== "undefined" ? `${getPublicDomain()}${window.location.pathname}${window.location.search || ""}` : getPublicDomain()));

        const orderPayload: any = {
            p: piData,
            code: code.trim() ? code.trim() : "",
            add_ons: addOns || [],
            name: userDetails?.name,
            email: userDetails?.email,
            number: activeNumber,
            url: resolvedUrl,
        };

        if (offer) {
            orderPayload.offer = true;
        }
        if (templateIds && templateIds.length > 0) {
            orderPayload.ids = templateIds;
        }
        const effectiveFrom = from || getCookies("from") || undefined;
        if (effectiveFrom) {
            orderPayload.from = effectiveFrom;
        }
        if (numberOfUsers) {
            orderPayload.seats = numberOfUsers;
        }


        api.createOrder(orderPayload).then((data: OrderApiProps) => {
            if (data.success) {
                const details: TranscationData = {
                    amount: data.amount || Number(amount) || 0,
                    crafty_id: data.crafty_id,
                    currency: data.currency || currency || "INR"
                };

                beginCheckoutEvent(details);

                const activeModuleId = data.data?.notes?.module_id || data.module_id;
                setModuleId(activeModuleId);
                setStripeData(data.stripe_data);
                setGatewayType(data.type);

                if (data.type === 'razorpay') {
                    startRazorpay({
                        moduleId: activeModuleId,
                        data: data.data,
                        method: data.type,
                        prefill: {
                            contact: activeNumber,
                            name: userDetails?.name,
                            email: userDetails?.email,
                        },
                        onSuccess: successed,
                        onFailure: failed,
                    });
                } else if (data.type === 'phonepe_pg') {
                    startPhonePePG({
                        data: data,
                        number: activeNumber,
                        onSuccess: successed,
                        onFailure: failed,
                        onRetry: handleSubmit,
                    });
                } else if (data.type === 'stripe') {
                }

            } else {
                const isAlready = (data as any)?.is_already_purchased || (data as any)?.statusCode === 402 || data.msg?.toLowerCase().includes("already");
                failed({ msg: data.msg, isAlreadyPurchased: isAlready });
            }
        }).catch((err) => {
            failed({ msg: "Something went wrong, please try again later." });
        }).finally(() => {
            setIsInitiating(false);
            // hideLoader();
        });
    };

    function successed(data: { msg: string, userData?: IUserBase, [key: string]: any }) {
        purchaseEvent(data);
        toast.success(data.msg || "Payment successful!");
        setIsInitiating(false);
        // hideLoader();

        const rawData = data?.userData || data;
        if (rawData && ((rawData as any).session || (rawData as any).user)) {
            loginUser(rawData);
            emitter.emit("loginSuccess");
        }

        if (typeof paymentData === "string" || (paymentData && typeof paymentData === "object" && "string_id" in paymentData)) {
            setPremium('1');
        } else if (Array.isArray(paymentData)) {
            const purDatas = [...purchaseHistories];
            paymentData.forEach((tempData: any): void => {
                purDatas.push(getPurchaseDetail(tempData));
            });
            dispatch(setPurHistory(purDatas));
        }

        if (userDetails) {
            showThankYou({
                formData: userDetails,
                upgrade: props.upgrade,
                currency: currency,
                is_trial: (data as any)?.is_trial,
                days: (data as any)?.days,
                amount: amount,
            });
        }

        localStorage.setItem("tabClosed", Date.now().toString());
        props.onSuccess(data);
    }

    function failed(data: { msg: string, data?: any, isDismissed?: boolean, isAlreadyPurchased?: boolean }) {
        if (!data?.isDismissed) {
            toast.error(data.msg || "Something went wrong");
        }
        setIsInitiating(false);
        // hideLoader();
        sendToNative({ type: "payment_failed" });
        props.onFailure?.(data);
    }

    function beginCheckoutEvent(data: TranscationData) {
        paymentDetails.current = data;

        const eventAmount = data.amount || Number(amount) || 0;
        const eventCurrency = data.currency || currency || "INR";
        const eventTemplateId = templateId || (Array.isArray(paymentData) ? paymentData[0]?.id : (typeof paymentData === "object" && paymentData ? (paymentData.id || paymentData.string_id) : String(paymentData || "")));
        const resolvedName = props.name || (paymentData as any)?.title || (paymentData as any)?.name || (paymentData as any)?.package_name || "";

        sendToNative({
            type: "begin_checkout",
            data: {
                templateId: eventTemplateId,
                name: resolvedName,
                currency: eventCurrency,
                amount: eventAmount,
            }
        });

        if (typeof (window as any).gtag === "function") {
            (window as any).gtag('event', 'begin_checkout', {
                currency: eventCurrency,
                value: eventAmount,
            });
        }
    }

    function purchaseEvent(webhookData?: any) {
        const data = paymentDetails.current;
        const currentCurrency = data?.currency || currency || (gatewayType === "stripe" ? "USD" : "INR");
        const currentAmount = data?.amount || Number(amount) || 0;
        const currentTxnId = data?.crafty_id || webhookData?.transaction_id || webhookData?.crafty_id || "";
        const eventTemplateId = templateId || (Array.isArray(paymentData) ? paymentData[0]?.id : (typeof paymentData === "object" && paymentData ? (paymentData.id || paymentData.string_id) : String(paymentData || "")));
        const resolvedName = props.name || (paymentData as any)?.title || (paymentData as any)?.name || (paymentData as any)?.package_name || "";

        const successPayload = {
            templateId: eventTemplateId,
            name: resolvedName,
            currency: currentCurrency,
            amount: currentAmount,
            transaction_id: currentTxnId,
            userData: webhookData?.userData || undefined,
        };

        sendToNative({
            type: "payment_success",
            data: successPayload
        });

        if (typeof (window as any).gtag === "function" && currentTxnId) {
            (window as any).gtag('event', 'purchase', {
                value: currentAmount,
                currency: currentCurrency,
                transaction_id: currentTxnId,
            });
        }
    }

    return (
        <Box className="flex flex-col w-full gap-3.5">
            {!hideButton && !isValidPhoneNumber(props.contact_no ?? "", "IN") && (
                <Box className="w-full">
                    <PhoneInput
                        placeholder="Enter Mobile No"
                        value={contactNo}
                        onChange={(value) => {
                            setContactNo(value ?? "");
                            props.setContactNo && props.setContactNo(value ?? "");
                        }}
                        defaultCountry={"IN"}
                        countryCallingCodeEditable={true}
                        // countries={["IN"]}
                        addInternationalOption={false}
                        className="border border-gray-200 bg-white outline-none rounded-xl px-4 py-3 w-full focus-within:border-rose-400 focus-within:ring-2 focus-within:ring-rose-100 transition-all text-sm sm:text-base text-gray-800 shadow-xs"
                    />
                </Box>
            )}

            {!hideButton && (
                <Button
                    type="button"
                    disabled={isInitiating}
                    className={`${props.btnClassName ?? "payBtn !w-full !max-w-none !cursor-pointer !h-[54px] !rounded-full"} ${isInitiating ? "opacity-90 !cursor-not-allowed" : ""}`}
                    onClick={handleSubmit}
                >
                    {isInitiating ? (
                        <Span className="flex items-center gap-2 justify-center">
                            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                            {props.btnTitle ? "Processing..." : "Download..."}
                        </Span>
                    ) : (
                        <Span className="flex items-center gap-2 justify-center">
                            {props.btnTitle ?? "Download"}
                            {showAmount && (
                                <>
                                    <Span className="w-[1px] bg-white h-[20px] opacity-60" />
                                    <Span>{currency === "INR" ? `₹${amount}` : `$${amount}`}</Span>
                                </>
                            )}
                            <Box className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white">
                                <ArrowRight size={14} className="text-rose-500" />
                            </Box>
                        </Span>
                    )}
                </Button>
            )}

            {gatewayType === "stripe" && stripeData && (
                <StripeElement
                    method={gatewayType}
                    moduleId={moduleId}
                    userDetails={{ ...userDetails, number: contactNo }}
                    paymentData={paymentData}
                    amount={amount}
                    code={code}
                    scroll={scroll}
                    offer={offer}
                    showAmount={showAmount}
                    addOns={addOns}
                    stripeData={stripeData}
                    beginCheckoutEvent={beginCheckoutEvent}
                    onClose={() => {
                        setGatewayType(undefined);
                        setStripeData(undefined);
                        setModuleId(undefined);
                    }}
                    onSuccess={successed}
                    onFailure={failed}
                />
            )}
        </Box>
    );
}
