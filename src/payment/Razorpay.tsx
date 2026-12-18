import { toast } from "react-hot-toast";
import "react-phone-number-input/style.css";
import { IUserBase } from "@/interface/iUser";
import { verifyWebHook } from "@/payment/pay-utils";

const url: string = "https://checkout.razorpay.com/v1/checkout.js";

interface Props {
    data: any,
    method: string,
    moduleId?: number,
    prefill?: {
        contact?: string;
        name?: string;
        email?: string;
    },
    onSuccess: (data: { msg: string, userData: IUserBase }) => void,
    onFailure: (data: { msg: string, data?: any, isDismissed?: boolean }) => void,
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

export function startRazorpay(props: Props) {
    if (!scriptExists(url)) {
        loadScript(url).then(() => {
            handleSubmit(props).finally();
        }).catch(() => {
            toast.error("Razorpay script failed to load");
        });
    } else {
        handleSubmit(props).finally();
    }
}

const handleSubmit = async (props: Props) => {
    const options = {
        ...props.data,
        prefill: {
            ...(props.data as any)?.prefill,
            contact: props.prefill?.contact || (props.data as any)?.prefill?.contact,
            name: props.prefill?.name || (props.data as any)?.prefill?.name,
            email: props.prefill?.email || (props.data as any)?.prefill?.email,
        },
        handler: (response: any) => {
            // showLoader();
            const transactionId = response.razorpay_payment_id || response.razorpay_subscription_id || response.razorpay_order_id;
            const finalModuleId = props.moduleId || props.data?.notes?.module_id;
            verifyWebHook({
                transaction_id: transactionId,
                method: props.method,
                module_id: finalModuleId,
                onSuccess: props.onSuccess,
                onFailure: props.onFailure,
            });
        },
        modal: {
            ...(props.data as any)?.modal,
            ondismiss: function () {
                props.onFailure({ msg: "Checkout cancelled by user", isDismissed: true });
            }
        }
    };

    const RazorpayConstructor = (window as any).Razorpay;
    if (!RazorpayConstructor) {
        toast.error("Razorpay SDK not loaded");
        // hideLoader();
        return;
    }

    const rzp = new RazorpayConstructor(options);
    rzp.on('payment.failed', function (resp: any) {
        props.onFailure({ msg: resp.error?.description || "Payment failed", data: resp.error });
    });
    rzp.open();
    // if (rzp) hideLoader();
};

export function RazorpayPage({
    hideModal,
    currentData,
    amount,
    name,
    code,
    preContactNo,
    className,
    btnTitle,
    btnName,
    formData,
    onSuccess,
    onFailure,
    autoTrigger,
    isRecommendedPlanPurchase,
    url,
    numberOfUsers,
    selectedAddOns,
    templateId,
    from,
    upgrade,
    isAlreadyPurchased,
    ...rest
}: any) {
    const { PaymentGateway } = require("@/payment/PaymentGateway");
    return (
        <PaymentGateway
            currency="INR"
            paymentData={typeof currentData === "string" ? { string_id: currentData } : currentData}
            amount={String(amount || "")}
            code={code}
            name={name}
            contact_no={preContactNo || formData?.number}
            userDetails={formData}
            btnClassName={className || "payBtn !w-full !max-w-none !cursor-pointer !h-[54px] !rounded-full"}
            btnTitle={btnTitle || btnName || "Download"}
            autoTrigger={autoTrigger}
            isRecommendedPlanPurchase={isRecommendedPlanPurchase}
            url={url}
            numberOfUsers={numberOfUsers}
            addOns={selectedAddOns}
            templateId={templateId}
            from={from}
            upgrade={upgrade}
            isAlreadyPurchased={isAlreadyPurchased}
            hideModal={hideModal}
            onSuccess={onSuccess || (() => { })}
            onFailure={onFailure}
            {...rest}
        />
    );
}

export default RazorpayPage;
