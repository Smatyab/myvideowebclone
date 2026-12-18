import {hideLoader, showLoader} from "@/utils/element-utils";
import {toast} from "react-hot-toast";
import "react-phone-number-input/style.css";
import {IUserBase} from "@/interface/iUser";
import {verifyWebHook} from "@/payment/pay-utils";
import {showPhonePeFlow} from "@/payment/phonepe/PhonePeFlowModal";
import {OrderApiProps} from "@/payment/stripe/utils/stripe-api";
import {isIOSDevice} from "@/utils/utils";

const url: string = "https://mercury.phonepe.com/web/bundle/checkout.js";

interface Props {
    data: OrderApiProps,
    number?: string,
    onSuccess: (data: { msg: string, userData: IUserBase }) => void,
    onFailure: (data: { msg: string, data?: any }) => void,
    onRetry: () => void,
}

const loadScript = (src: string) => {
    return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = () => {
            resolve(true);
        };
        script.onerror = () => {
            resolve(false);
        };
        document.body.appendChild(script);
    });
};

function scriptExists(url: string) {
    return document.querySelectorAll(`script[src="${url}"]`).length > 0;
}

export function startPhonePePG(props: Props) {
    if (!scriptExists(url)) {
        loadScript(url).then(() => {
            handleSubmit(props).finally();
        }).catch((err) => {
            toast.error("Phonepe script failed to load");
        });
    } else {
        handleSubmit(props).finally();
    }
}

const handleSubmit = async (props: Props) => {
    if (props.data.data?.subscription) {
        if (!props.data.data.qr_code) {
            toast.error("QR code not generated");
            hideLoader();
            return;
        }

        hideLoader();
        showPhonePeFlow({
            state: props.data,
            amount: props.data.data.amount,
            number: props.number,
            isIOS: isIOSDevice(),
            onSuccess: props.onSuccess,
            onFailed: props.onFailure,
            onRetry: props.onRetry,
        });
        return;
    }

    if (!props.data.data?.redirectUrl) {
        toast.error("Something went wrong");
        hideLoader();
        return;
    }

    const phonePeCheckout = (window as any).PhonePeCheckout;
    if (!phonePeCheckout) {
        toast.error("Something went wrong");
        hideLoader();
        return;
    }

    phonePeCheckout.transact({
        tokenUrl: props.data.data.redirectUrl,
        type: "IFRAME",
        callback: (response: string) => {
            if (response === "CONCLUDED") {
                showLoader();
                const finalModuleId = props.data.data?.notes?.module_id || props.data.module_id;
                verifyWebHook({
                    transaction_id: props.data.data.transactionId,
                    method: props.data.type,
                    module_id: finalModuleId,
                    onSuccess: props.onSuccess,
                    onFailure: props.onFailure,
                });
            } else if (response === "USER_CANCEL") {
                hideLoader();
                props.onFailure({msg: "Payment cancelled by user"});
            }
        },
    });
};
