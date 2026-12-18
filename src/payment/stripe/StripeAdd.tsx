import React from 'react';
import {Box} from "@/components/ui-elements";
import {AddressElement, CardCvcElement, CardExpiryElement, CardNumberElement} from "@stripe/react-stripe-js";
import {boxStyle, inputStyle} from "@/payment/stripe/utils/stripe-utils";

interface StripeAddProps {
    cc: string
    contact_no?: string
}

export default function StripeAdd(props: StripeAddProps) {

    return (
        <div style={{paddingTop: '5px'}}>
            <Box className="mb-[10px]">
                <label className={"stripe-label"}>Card Number</label>
                <Box
                    style={boxStyle}>
                    <CardNumberElement
                        options={{

                            showIcon: true,
                            iconStyle: 'default',
                            style: {
                                base: inputStyle,
                            },
                        }}
                    />
                </Box>
            </Box>

            <Box className={"flex gap-5 mb-[10px]"}>

                <Box className="flex-1">
                    <label className={"stripe-label"}>Expiration Date</label>
                    <Box
                        style={boxStyle}>
                        <CardExpiryElement
                            options={{
                                style: {
                                    base: inputStyle,
                                },
                            }}
                        />
                    </Box>
                </Box>

                <Box className="flex-1">
                    <label className={"stripe-label"}>CVV</label>
                    <Box
                        style={boxStyle}>
                        <CardCvcElement
                            options={{
                                style: {
                                    base: inputStyle,
                                },
                            }}
                        />
                    </Box>
                </Box>
            </Box>

            <Box className="mb-5">
                <AddressElement options=
                                    {
                                        {
                                            mode: "billing",
                                            fields: {
                                                phone: "always",
                                            },
                                            validation: {
                                                phone: {
                                                    required: 'always'
                                                },
                                            },
                                            defaultValues: {
                                                address: {
                                                    country: props.cc === "INR" ? "IN" : "US"
                                                },
                                                phone: props.contact_no,
                                            }
                                        }
                                    }
                />
            </Box>

        </div>
    )
}
