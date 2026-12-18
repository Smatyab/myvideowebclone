import React from 'react';
import toast from "react-hot-toast";
import { DefaultCC } from "@/assets/svg/payment-icon/DefaultCC";
import { PmProps } from "@/payment/stripe/utils/stripe-interface";
import { Box, Typography } from "@/components/ui-elements";

interface AddPaymentButtonProps {
    pmList: PmProps[],
    defaultId: string,
    setType: React.Dispatch<React.SetStateAction<string>>
}

export default function AddPaymentButton(props: AddPaymentButtonProps) {

    return (

        <Box
            className={`flex items-center justify-between px-4 py-2 mb-4 rounded-xl cursor-pointer ${props.defaultId === "add"
                ? "border_linear"
                : "border_normal"
                }  bg-white`}
            onClick={(): void => {
                if (props.pmList.length >= 10) {
                    toast.error("You can add max 10 card");
                    return;
                }
                props.setType("add");
            }}>
            <Box className="py-[4px]">
                <Box className="flex items-center gap-3">
                    <DefaultCC svgProps={{ width: 45, height: 30 }} />
                    <Typography textSize={'text-[14px]'} className="font-medium">
                        Add Payment Method
                    </Typography>
                </Box>
            </Box>
        </Box>
    )
}
