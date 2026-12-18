"use client";
import {hideLoader, showLoader} from "@/utils/element-utils";
import React, {useEffect, useState} from "react";
import toast from "react-hot-toast";
import api, {OrderApiProps} from "@/payment/stripe/utils/stripe-api";
import {checkIsMobileOrTablet} from "@/utils/utils";
import {IUserBase} from "@/interface/iUser";
import {verifyWebHook} from "@/payment/pay-utils";

interface Props {
    pollingIntervalRef: React.RefObject<NodeJS.Timeout | null>;
    state: OrderApiProps;
    setShowPaymentWaitingUI: React.Dispatch<React.SetStateAction<boolean>>;
    setShowPhonePePayment: React.Dispatch<React.SetStateAction<boolean>>;
    setShowPhonePeRetry: React.Dispatch<React.SetStateAction<boolean>>;
    setShowPhonePeSuccess: React.Dispatch<React.SetStateAction<boolean>>;
    checkStatus: boolean;
    success: (data: { msg: string, userData: IUserBase }) => void,
    failed: (data: { msg: string, data?: any }) => void,
    setTimeLeft: React.Dispatch<React.SetStateAction<number>>;
}

export const usePhonePePolling = ({
                                      pollingIntervalRef,
                                      state,
                                      setShowPhonePePayment,
                                      setShowPhonePeRetry,
                                      setShowPhonePeSuccess,
                                      setShowPaymentWaitingUI,
                                      success,
                                      failed,
                                      setTimeLeft,
                                      checkStatus,
                                  }: Props) => {

    const [showWebhookRetry, setShowWebhookRetry] = useState(false);
    const [webhookRetryData, setWebhookRetryData] = useState<any>(null);

    const invokeWebhook = async (orderId: string) => {
        const finalModuleId = state.data?.notes?.module_id || state.module_id;
        try {

            await verifyWebHook({
                transaction_id: orderId,
                method: state.type,
                module_id: finalModuleId,
                onSuccess: (data: { msg: string, userData: IUserBase }) => {
                    toast.success("Payment Successful");
                    setShowWebhookRetry(false);
                    setWebhookRetryData(null);
                    setShowPhonePePayment(false);
                    setShowPhonePeSuccess(true);
                    success(data);
                },
                onFailure: (data: { msg: string, data?: any }) => {
                    failed(data);
                },
            });
        } catch (error) {
            console.error("Webhook verification error:", error);
            setShowPhonePePayment(false);
            setWebhookRetryData({
                orderId,
                message: "Unable to verify payment right now. Please retry.",
            });
            setShowWebhookRetry(true);
        }
    };

    const retryWebhook = async () => {
        if (!webhookRetryData?.orderId) return;
        showLoader();
        try {
            await invokeWebhook(webhookRetryData.orderId);
        } finally {
            hideLoader();
        }
    };

    useEffect(() => {
        if (!state?.data?.qr_expires_at) return;

        const expiry = new Date(state.data.qr_expires_at).getTime();

        const interval = setInterval(() => {
            const now = new Date().getTime();
            const diff = expiry - now;

            if (diff <= 0) {
                clearInterval(interval);
                setTimeLeft(0);

                if (pollingIntervalRef.current) {
                    clearInterval(pollingIntervalRef.current);
                    pollingIntervalRef.current = null;
                }

                setShowPhonePePayment(false);

                setShowPhonePeRetry(true);
                return;
            }

            setTimeLeft(diff);
        }, 1000);

        return () => clearInterval(interval);
    }, [state?.data?.qr_expires_at]);

    useEffect(() => {
        const orderId = state?.data?.order_id;

        if (!orderId) return;

        if (pollingIntervalRef.current) {
            clearInterval(pollingIntervalRef.current);
            pollingIntervalRef.current = null;
        }

        pollingIntervalRef.current = setInterval(async () => {
            try {

                if (checkIsMobileOrTablet()) {
                    if (checkStatus) {
                        setShowPaymentWaitingUI(true);
                    } else {
                        hideLoader()
                        return;
                    }
                }

                const res = await api.phonePeCheckStatus({
                    order_id: orderId,
                    type: state.type
                });

                const paymentState = res.status;

                if (paymentState === "ACTIVE") {
                    if (pollingIntervalRef.current) {
                        clearInterval(pollingIntervalRef.current);
                        pollingIntervalRef.current = null;
                    }
                    await invokeWebhook(orderId);
                    return;
                }

                if (paymentState === "EXPIRED" || paymentState === "FAILED") {
                    if (pollingIntervalRef.current) {
                        clearInterval(pollingIntervalRef.current);
                        pollingIntervalRef.current = null;
                    }

                    setShowPhonePePayment(false);
                    setShowPhonePeRetry(true);

                    failed({msg: res.msg})
                    return;
                }

            } catch (err) {
                console.error("Polling error:", err);
            }
        }, 3000);

        return () => {
            if (pollingIntervalRef.current) {
                clearInterval(pollingIntervalRef.current);
                pollingIntervalRef.current = null;
            }
        };
    }, [state?.data?.order_id, state.type, checkStatus]);

    return {
        showWebhookRetry,
        webhookErrorMessage: webhookRetryData?.message || "",
        retryWebhook,
        closeWebhookRetry: () => {
            setShowWebhookRetry(false);
            setWebhookRetryData(null);
        },
    };
};
