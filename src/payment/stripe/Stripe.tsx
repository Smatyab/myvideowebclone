import React, { useEffect, useState } from 'react';
import {
    CardNumberElement,
    AddressElement,
    useElements, useStripe
} from '@stripe/react-stripe-js';
import api from "@/payment/stripe/utils/stripe-api";
import toast from "react-hot-toast";
import { Address, PmProps } from "@/payment/stripe/utils/stripe-interface";
import StripeCheckout from "@/payment/stripe/StripeCheckout";
import AddPaymentButton from "@/payment/stripe/AddPaymentButton";
import StripeAdd from "@/payment/stripe/StripeAdd";
import StripeHeader from "@/payment/stripe/StripeHeader";
import StripeEdit from "@/payment/stripe/StripeEdit";
import { hideLoader, showLoader } from "@/utils/element-utils";
import { ExtendedPaymentProps, OfferPlan } from "@/payment/payment_props";
import { IP } from "@/interface/base";
import { Box, Button, Span } from "@/components/ui-elements";
import { CreatePaymentMethodCardData } from "@stripe/stripe-js/dist/stripe-js/payment-intents";
import { PaymentIntentResult } from "@stripe/stripe-js";
import { IPackageData } from "@/interface/pricePlan";
import { ISubplan } from "@/interface/iPricePlan";
import { ArrowRight } from "lucide-react";
import { IUserBase } from "@/interface/iUser";
import { TranscationData } from "@/payment/PaymentGateway";
import { verifyWebHook } from "@/payment/pay-utils";

export interface Props {
    pmData: PmProps[],
    moduleId?: number,
    userDetails?: {
        name?: string;
        email?: string;
        number?: string;
    };
    ipData: IP,
    method: string,
    email: string,
    paymentData: ExtendedPaymentProps[] | IPackageData | ISubplan | OfferPlan | any,
    code: string,
    amount: string,
    scroll?: boolean,
    offer?: boolean,
    showAmount?: boolean,
    addOns?: string[],
    beginCheckoutEvent: (data: TranscationData) => void,
    onSuccess: (data: { msg: string, userData: IUserBase }) => void,
    onFailure: (data: { msg: string, data?: any }) => void,
}

export default function Stripe({
    scroll = true,
    ...props
}: Props) {
    const stripe = useStripe();
    const elements = useElements();
    const [type, setType] = useState<string>("checkout");
    const [editPmObj, setPmObj] = useState<PmProps | undefined>(undefined);
    const [defaultId, setDefaultId] = useState<string>("");
    const [pmList, setPmList] = useState<PmProps[]>(props.pmData);
    const [expanded, setExpanded] = useState<boolean>(type === "checkout" && pmList.length == 0);
    const [isInitiating, setIsInitiating] = useState<boolean>(false);

    useEffect(() => {
        if (expanded && scroll) {
            const timer = setTimeout(() => {
                const container = document.getElementById("paymentBox");
                const stripeContainer = document.getElementById("stipeContainer");
                if (container && stripeContainer) {
                    container.scrollTo({
                        top: container.scrollHeight,
                        behavior: "smooth"
                    });
                }
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [expanded, type]);

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        if (!expanded) {
            setExpanded(true);
            return;
        }

        let templateIds: string[] | undefined = [];
        let piData: string;
        if (Array.isArray(props.paymentData)) {
            piData = JSON.stringify(props.paymentData);
        } else if ("string_id" in props.paymentData) {
            piData = props.paymentData.string_id;
            templateIds = props.paymentData.templateIds;
        } else {
            piData = props.paymentData.id.toString();
            templateIds = props.paymentData.templateIds;
        }

        if (type === "checkout" && pmList.length !== 0) {
            if (!defaultId) {
                toast.error("Please select payment method.");
                return;
            }
            setIsInitiating(true);
            // showLoader();
            startPayment(defaultId, piData, templateIds);
        } else {
            await createPm(piData, templateIds);
        }
    };

    async function createPm(piData: string, templateIds: string[] | undefined = undefined) {
        setIsInitiating(true);
        // showLoader();

        const billing_details: {
            name: string,
            email: string,
            address: Address | undefined,
            phone: string | undefined
        } = { name: "", email: props.email, address: undefined, phone: undefined };

        if (stripe == null || elements == null) {
            toast.error("Something went wrong, please try again later");
            setIsInitiating(false);
            // hideLoader();
            return;
        }

        const addressElement = await elements.getElement(AddressElement)!.getValue();
        if (addressElement.complete) {
            billing_details.name = addressElement.value.name;
            billing_details.address = addressElement.value.address;
            billing_details.phone = addressElement.value.phone;
        } else {
            toast.error("Please provide details.");
            setIsInitiating(false);
            // hideLoader();
            return;
        }

        const data = await stripe.createPaymentMethod({
            type: "card",
            card: elements.getElement(CardNumberElement),
            billing_details: billing_details,
        } as CreatePaymentMethodCardData);

        if (!data.error) {
            try {
                const { id } = data.paymentMethod;
                startPayment(id, piData, templateIds);
            } catch (err) {
                failed(err);
            }
        } else {
            failed(data.error, data.error.message);
        }
    }

    function startPayment(id: string, piData: string, templateIds: string[] | undefined = undefined) {
        api.createOrder({
            id: id,
            ids: templateIds,
            p: piData,
            code: props.code.trim() ?? undefined,
            offer: props.offer,
            add_ons: props.addOns,
            name: props.userDetails?.name,
            email: props.userDetails?.email,
            number: props.userDetails?.number
        }).then(async (c) => {
            if (c.success) {
                const details: TranscationData = {
                    amount: c.amount,
                    crafty_id: c.crafty_id,
                    currency: c.currency
                };

                props.beginCheckoutEvent(details);
                const activeModuleId = c.data?.notes?.module_id || c.module_id || props.moduleId;

                stripe?.confirmCardPayment(c.data.client_secret, { payment_method: id }).then((data: PaymentIntentResult) => {
                    if (data.error) {
                        failed(data.error, data.error.message);
                        // hideLoader();
                        type !== "checkout" && window.location.reload();
                    } else {
                        verifyWebHook({
                            transaction_id: data.paymentIntent.id,
                            method: props.method,
                            module_id: activeModuleId,
                            onSuccess: (res) => {
                                setIsInitiating(false);
                                props.onSuccess(res);
                            },
                            onFailure: (err) => {
                                setIsInitiating(false);
                                props.onFailure(err);
                            },
                        });
                    }
                }).catch((err) => {
                    failed(err);
                })
            } else {
                failed(undefined, c.msg);
            }
        }).catch((err) => {
            failed(err);
        })
    }

    function failed(err?: any, msg: string = "Something went wrong"): void {
        setIsInitiating(false);
        // hideLoader();
        props.onFailure({ msg: msg, data: err });
    }

    return (
        <Box style={{ position: "relative", width: "100%" }}>
            <Box
                className={`center_div payment-container bg-white border rounded-xl p-4 `}
                style={{ height: "auto" }}>

                <StripeHeader expanded={expanded} setExpanded={setExpanded} type={type} setType={setType} />

                {expanded &&
                    <Box id="stipeContainer">
                        <Box className={`border-l border-r border-b border-[#d8dae0] rounded-b-xl px-4 mb-4`}>

                            {type === "checkout" && pmList.length !== 0 &&
                                <>
                                    <StripeCheckout
                                        pmList={pmList}
                                        setPmList={setPmList}
                                        defaultId={defaultId}
                                        setDefaultId={setDefaultId}
                                        setType={setType} setPmObj={setPmObj} />
                                    <AddPaymentButton pmList={pmList} defaultId={defaultId} setType={setType} />
                                </>
                            }

                            {(type === "add" || pmList.length === 0) && <StripeAdd cc={props.ipData.cc} contact_no={props.userDetails?.number} />}

                            {type === "edit" && (
                                <StripeEdit elements={elements} emailId={props.email} editPmObj={editPmObj}
                                    setType={setType} />
                            )}

                        </Box>
                    </Box>
                }

                {
                    type !== "edit" &&
                    <Button
                        type="button"
                        disabled={isInitiating}
                        onClick={handleSubmit}
                        className={`payBtn !w-full !max-w-none !cursor-pointer !h-[54px] !rounded-full ${isInitiating ? "opacity-90 !cursor-not-allowed" : ""}`}>
                        {isInitiating ? (
                            <Span className="flex items-center gap-2 justify-center">
                                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                                Download...
                            </Span>
                        ) : (
                            <Span className="flex items-center gap-2 justify-center">
                                Download
                                {props.showAmount && (
                                    <>
                                        <Span className="w-[1px] bg-white h-[20px] opacity-60" />
                                        <Span>${props.amount}</Span>
                                    </>
                                )}
                                <Box className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white">
                                    <ArrowRight size={14} className="text-rose-500" />
                                </Box>
                            </Span>
                        )}
                    </Button>
                }
            </Box>
        </Box>
    )
}
