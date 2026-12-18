import React, {useState} from 'react';
import {Box, Typography} from "@/components/ui-elements";
import {PmProps} from "@/payment/stripe/utils/stripe-interface";
import {capitalizeFirstLetter, formatExpiryDate, getCardIconSvg} from "@/payment/stripe/utils/utils";
import api from "@/payment/stripe/utils/stripe-api";
import toast from "react-hot-toast";
import {showLoader, hideLoader} from "@/utils/element-utils";
import DeleteModel from "@/payment/stripe/DeleteModel";
import {Pencil, Trash2} from "lucide-react";

interface StripeCheckoutProps {
    pmList: PmProps[],
    setPmList: React.Dispatch<React.SetStateAction<PmProps[]>>
    defaultId: string,
    setDefaultId: React.Dispatch<React.SetStateAction<string>>
    setType: React.Dispatch<React.SetStateAction<string>>
    setPmObj: React.Dispatch<React.SetStateAction<PmProps | undefined>>
}

export default function StripeCheckout(props: StripeCheckoutProps) {

    const [state, setState] = useState<{ isDelete: boolean, pmObj: PmProps | undefined, pmIndex: number }>({
        isDelete: false,
        pmObj: undefined,
        pmIndex: -1
    });

    function deletePm() {
        showLoader();
        if (state.pmObj && state.pmIndex !== -1) {
            api.detach({pm: state.pmObj.id}).then((data) => {
                if (!data.success) {
                    hideLoader();
                    toast.error("Something went wrong.");
                    return;
                }
                const pmList: PmProps[] = [];
                props.pmList.forEach((pm, index) => {
                    if (state.pmIndex !== index)
                        pmList.push(pm);
                })
                props.setPmList(pmList);
                toast.success("Deleted");
            }).catch(() => {
                toast.error("Something went wrong, try again later");
            }).finally(() => {
                hideLoader();
                setState({isDelete: false, pmObj: undefined, pmIndex: -1});
            })
        } else {
            toast.error("Something went wrong, try again later");
            setState({isDelete: false, pmObj: undefined, pmIndex: -1});
        }
    }

    return (
        <>
            {
                props.pmList.map((pm, index) => {
                    const CardIconSvg = getCardIconSvg(pm.card.brand);

                    return (
                        <Box
                            key={index}
                            className={`flex items-center justify-between pl-3 pr-2 py-2 rounded-xl mb-4 cursor-pointer transition-all ${
                                pm.id === props.defaultId
                                    ? "border_linear"
                                    : "border_normal"
                            } bg-white`}
                            onClick={() => props.setDefaultId(pm.id)}
                        >
                            <Box className="flex items-center gap-3">
                                <Box className="flex items-center justify-center w-[53px] min-w-[53px] shrink-0">
                                    {<CardIconSvg svgProps={{width: 53, height: 35}}/>}
                                </Box>
                                <Box className="py-[4px]">
                                    <Typography className="text-[14px] font-semibold">
                                        {capitalizeFirstLetter(pm.card.brand)} ending in {pm.card.last4}
                                    </Typography>
                                    <Box className="flex items-center gap-5">
                                        <Typography className="text-[13px] flex opacity-50 font-semibold">
                                            Exp.date{" "}
                                            {formatExpiryDate(
                                                pm.card.exp_month || 0,
                                                pm.card.exp_year || 0
                                            )}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                            <Box className="flex items-center gap-1 pl-[10px]">
                                <div
                                    className="flex items-center justify-center w-[36px] h-[36px] rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        props.setPmObj(pm);
                                        props.setType("edit");
                                    }}
                                    title="Edit"
                                >
                                    <Pencil size={18} />
                                </div>

                                <div
                                    className="flex items-center justify-center w-[36px] h-[36px] rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setState({isDelete: true, pmObj: pm, pmIndex: index});
                                    }}
                                    title="Delete"
                                >
                                    <Trash2 size={18} />
                                </div>
                            </Box>
                        </Box>
                    )
                })
            }

            <DeleteModel state={state} setState={setState} deletePm={deletePm}/>
        </>
    )
}
