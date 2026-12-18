"use client";

import {useRef, useState} from "react";
import ReactDOM from "react-dom/client";
import PhonePe from "@/payment/phonepe/PhonePe";
import PaymentStatusPopup from "@/payment/phonepe/PaymentStatusPopup";
import {usePhonePePolling} from "@/payment/phonepe/phonepe-utils";
import {OrderApiProps} from "@/payment/stripe/utils/stripe-api";
import {IUserBase} from "@/interface/iUser";

interface ShowPhonePeFlowProps {
    state: OrderApiProps;
    amount?: number;
    number?: string;
    isIOS: boolean;
    onSuccess: (data: { msg: string, userData: IUserBase }) => void,
    onFailed: (data: { msg: string, data?: any }) => void,
    onRetry: () => void;
}

interface PhonePeFlowContainerProps extends ShowPhonePeFlowProps {
    onCloseRoot: () => void;
}

let currentRoot: ReactDOM.Root | null = null;

const getModalContainer = () => {
    let container = document.getElementById("global-phonepe-modal-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "global-phonepe-modal-container";
        document.body.appendChild(container);
    }
    return container;
};

function PhonePeFlowContainer({
                                  state,
                                  amount,
                                  isIOS,
                                  number,
                                  onSuccess,
                                  onFailed,
                                  onRetry,
                                  onCloseRoot
                              }: PhonePeFlowContainerProps) {
    const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);
    const [showPhonePePayment, setShowPhonePePayment] = useState(true);
    const [showPhonePeRetry, setShowPhonePeRetry] = useState(false);
    const [showPhonePeSuccess, setShowPhonePeSuccess] = useState(false);
    const [showPaymentWaitingUI, setShowPaymentWaitingUI] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);
    const [checkStatus, setCheckStatus] = useState(false);

    const clearPolling = () => {
        if (pollingIntervalRef.current) {
            clearInterval(pollingIntervalRef.current);
            pollingIntervalRef.current = null;
        }
    };

    const closeFlow = () => {
        clearPolling();
        onCloseRoot();
    };

    const {
        showWebhookRetry,
        webhookErrorMessage,
        retryWebhook,
        closeWebhookRetry,
    } = usePhonePePolling({
        pollingIntervalRef,
        state,
        checkStatus,
        setShowPaymentWaitingUI,
        setShowPhonePePayment,
        setShowPhonePeRetry,
        setShowPhonePeSuccess,
        setTimeLeft,
        success: onSuccess,
        failed: onFailed
    });

    return (
        <>
            <PhonePe
                isOpen={showPhonePePayment}
                onClose={closeFlow}
                state={state}
                timeLeft={timeLeft}
                isIOS={isIOS}
                showPaymentWaitingUI={showPaymentWaitingUI}
                onCancelPayment={() => setShowPaymentWaitingUI(false)}
                setCheckStatus={setCheckStatus}
                amount={amount}
                number={number}
            />

            <PaymentStatusPopup
                open={showPhonePeSuccess}
                status="SUCCESS"
                onClose={closeFlow}
            />

            <PaymentStatusPopup
                open={showPhonePeRetry}
                status="FAILED"
                onClose={closeFlow}
                onRetry={() => {
                    closeFlow();
                    onRetry();
                }}
            />

            <PaymentStatusPopup
                open={showWebhookRetry}
                status="FAILED"
                message={webhookErrorMessage}
                retryLabel="Retry"
                onClose={() => {
                    closeWebhookRetry();
                    closeFlow();
                }}
                onRetry={retryWebhook}
            />
        </>
    );
}

export function showPhonePeFlow(props: ShowPhonePeFlowProps) {
    if (currentRoot) {
        currentRoot.unmount();
        currentRoot = null;
    }

    const container = getModalContainer();
    currentRoot = ReactDOM.createRoot(container);

    const closeRoot = () => {
        currentRoot?.unmount();
        currentRoot = null;
    };

    currentRoot.render(<PhonePeFlowContainer {...props} onCloseRoot={closeRoot}/>);
}
