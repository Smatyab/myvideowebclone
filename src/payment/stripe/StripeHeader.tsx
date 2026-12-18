import React from 'react';
import { Box, Span, Typography } from "@/components/ui-elements";
import { CreditDebitCardIcon } from "@/assets/svg/stripe-utills/CreditDebitCardIcon";
import { ArrowLeft, ChevronDown, X } from "lucide-react";

interface StripeHeaderProps {
    type: string,
    setType: React.Dispatch<React.SetStateAction<string>>
    expanded: boolean
    setExpanded: React.Dispatch<React.SetStateAction<boolean>>
}

export default function StripeHeader(props: StripeHeaderProps) {

    return (
        <>
            {
                props.type !== "checkout" ? (
                    <Box
                        textSize={'text-[12px]'}
                        className={"flex items-center gap-3 font-[600] bg-white border-t border-l border-r rounded-t-xl"}
                        style={{
                            height: 50,
                        }}>
                        <Box className={"flex items-center justify-center p-3 cursor-pointer hover:bg-gray-50 rounded-tl-xl transition-colors"}
                            style={{ width: 50, height: 50 }}
                            onClick={(): void => {
                                if (props.type === "add" || props.type === "edit") {
                                    props.setType('checkout');
                                }
                            }}>

                            {
                                props.type === "add" || props.type === "edit" ? (
                                    <ArrowLeft size={20} className="text-gray-700" />
                                ) : (
                                    <X size={20} className="text-gray-700" />
                                )
                            }

                        </Box>

                        <Typography textSize={'text-[14px]'} className="font-semibold">
                            {
                                props.type === "add" ? "Add payment method" : props.type === "edit" ? "Edit payment method" : "Checkout page"
                            }
                        </Typography>
                    </Box>
                ) : (
                    <Box onClick={() => props.setExpanded(!props.expanded)} className={`flex items-center justify-between w-full p-4 cursor-pointer transition-all ${props.expanded ? "border-t border-l border-r rounded-t-xl " : "mb-[18px] border rounded-xl"} bg-white`}>
                        <Span className="font-[600] text-[#000] text-[16px] max-sm:text-[14px]">
                            Card
                        </Span>
                        <Box className="flex items-center justify-center gap-2 max-sm:gap-0">
                            <CreditDebitCardIcon />
                            <Box className='hover:bg-rose-50 rounded-md size-[32px] flex justify-center items-center transition-colors'>
                                <ChevronDown
                                    size={20}
                                    className={`transition-transform duration-200 text-[#8f2d48] ${props.expanded ? "rotate-180" : "rotate-0"}`}
                                />
                            </Box>
                        </Box>
                    </Box>
                )
            }
        </>
    )
}

