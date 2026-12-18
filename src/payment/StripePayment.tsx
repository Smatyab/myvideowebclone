"use client";
import { PaymentGateway } from "@/payment/PaymentGateway";

export function StripePayment({
    hideModal,
    currentData,
    amount,
    name,
    code,
    emailId,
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
    className,
    btnTitle,
    btnName,
    ...rest
}: any) {
    return (
        <PaymentGateway
            currency="USD"
            paymentData={typeof currentData === "string" ? { string_id: currentData } : currentData}
            amount={String(amount || "")}
            code={code}
            userDetails={formData || { email: emailId, name: "", number: "" }}
            btnClassName={className || "payBtn !w-full !max-w-none !cursor-pointer !h-[54px] !rounded-full"}
            btnTitle={btnTitle || btnName || (amount ? `Pay $${amount}` : "Download")}
            autoTrigger={autoTrigger}
            isRecommendedPlanPurchase={isRecommendedPlanPurchase}
            url={url}
            numberOfUsers={numberOfUsers}
            addOns={selectedAddOns}
            templateId={templateId}
            from={from}
            onSuccess={onSuccess || (() => { })}
            onFailure={onFailure}
            {...rest}
        />
    );
}

export default StripePayment;
