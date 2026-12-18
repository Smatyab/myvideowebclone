import React, { useEffect, useState } from 'react';
import { Elements } from "@stripe/react-stripe-js";
import Stripe from "@/payment/stripe/Stripe";
import { hideLoader, showLoader } from "@/utils/element-utils";
import { loadStripe } from "@stripe/stripe-js";
import { ExtendedPaymentProps, OfferPlan } from "@/payment/payment_props";
import { IPackageData } from "@/interface/pricePlan";
import { ISubplan } from "@/interface/iPricePlan";
import DialogModal from "@/components/modals/DialogModal";
import { Box } from "@/components/ui-elements";
import { StripeData } from "@/payment/stripe/utils/stripe-api";
import { IUserBase } from "@/interface/iUser";
import { TranscationData } from "@/payment/PaymentGateway";

interface Props {
    method: string,
    moduleId?: number,
    userDetails?: {
        name?: string;
        email?: string;
        number?: string;
    };
    paymentData: ExtendedPaymentProps[] | IPackageData | ISubplan | OfferPlan | any,
    amount: string,
    code: string,
    scroll?: boolean,
    contact_no?: string | null,
    offer?: boolean,
    showAmount?: boolean,
    addOns?: string[]
    stripeData: StripeData,
    beginCheckoutEvent: (data: TranscationData) => void,
    onSuccess: (data: { msg: string, userData: IUserBase }) => void,
    onFailure: (data: { msg: string, data?: any }) => void,
    onClose: () => void,
}

let stripePromiseSingleton: ReturnType<typeof loadStripe> | null = null;

const getStripePromise = () => {
    if (!stripePromiseSingleton) {
        const PUBLIC_KEY = process.env.NEXT_PUBLIC_STRIPE_KEY || "";
        if (PUBLIC_KEY) {
            stripePromiseSingleton = loadStripe(PUBLIC_KEY).catch(() => null);
        }
    }
    return stripePromiseSingleton;
};

export default function StripeElement(props: Props) {
    const [stripeTestPromise] = useState<any>(() => getStripePromise());

    return (
        <DialogModal open={true} onClose={props.onClose}>
            <Box
                className="rounded-[8px] p-[20px] max-sm:p-2 bg-[#F4F7FE] overflow-auto custom_scroll max-h-[calc(100vh-100px)] w-[100%] sm:w-[530px]">
                <Elements stripe={stripeTestPromise}>
                    <Stripe
                        method={props.method}
                        moduleId={props.moduleId}
                        userDetails={props.userDetails}
                        pmData={props.stripeData.pmData.data}
                        email={props.stripeData.email || ""}
                        ipData={props.stripeData.ip}
                        paymentData={props.paymentData}
                        code={props.code}
                        amount={props.amount}
                        offer={props.offer}
                        showAmount={props.showAmount}
                        addOns={props.addOns}
                        beginCheckoutEvent={props.beginCheckoutEvent}
                        onSuccess={props.onSuccess}
                        onFailure={props.onFailure}
                    />
                </Elements>
            </Box>
        </DialogModal>
    )
}
