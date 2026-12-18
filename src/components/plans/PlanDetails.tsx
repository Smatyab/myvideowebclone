"use client"
import React, { useState } from "react";
import { Box, Button, NonDraggableImage, Span, Typography } from "@/components/ui-elements";
import { ChevronUp, X } from "lucide-react";
import { Iappearance, IDetails, INewPlan } from "@/interface/iPricePlan";

interface PlaningProps {
    onGetStarted?: () => void;
    details?: IDetails
    plan: INewPlan;
}

export const PlanDetails: React.FC<PlaningProps> = ({
    plan,
    onGetStarted,
    details,
}) => {

    const [showFeatures, setShowFeatures] = useState<boolean>(false);

    return (
        <Box className={`relative rounded-3xl w-full bg-white my-4 3xl:max-w-88.75 max-w-81.25 max-sm:max-w-full ${plan.is_recommended ? "plan_border" : "border border-slate-200 shadow-sm "}`}>
            {plan.is_recommended && (
                <Box className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg_linear border border-gray-200 text-white w-max
                 px-3 py-0.5 text-[14px] tracking-widest rounded-full shadow-md z-1">
                    Most Popular
                </Box>
            )}
            <Box className="flex flex-col justify-between h-full">
                <Box className="p-6">
                    <Box className="flex items-center gap-2 py-1 rounded-t-xl mb-1">
                        <Box className="bg-[#e1e6f3] p-1.5 rounded-xl">
                            <NonDraggableImage src={plan.icon} className="w-6.5 h-6.5 object-contain" alt="Plan Icon" />
                        </Box>
                        <Typography textSize="text-[24px] max-xs:text-[20px]" className="font-bold text-[#5763f6]">
                            {plan.name}
                        </Typography>
                    </Box>

                    <Box className="flex gap-2 flex-wrap items-center">
                        <Box className="flex gap-2 items-center">
                            {details?.final_price && !plan.is_free_type ? (
                                <Typography textSize="text-[30px]" className="font-bold">
                                    {details.curSymbol}{details.final_price}
                                </Typography>
                            ) : (
                                <Box className="flex gap-2 items-center justify-between w-full">
                                    <Typography textSize="text-[30px]" className="font-bold">
                                        {details?.curSymbol}0
                                    </Typography>
                                    {plan.is_free_type && <Typography textSize="text-[14px]" className="bg-green-600 size-fit text-right text-white flex justify-end px-2 rounded-xl">Free Plan</Typography>}
                                </Box>
                            )}
                        </Box>
                        {details?.base_price &&
                            <Span className="relative inline-block text-[20px] text-[#808080]">
                                {details.curSymbol}{details.base_price}
                                <Span className="absolute left-0 top-[38%] w-full h-0.5 bg-[#808080] rotate-[-10deg]" />
                            </Span>
                        }
                    </Box>

                    {plan.description &&
                        <Typography className="text-gray-500" textSize="text-[15px]">{plan.description}</Typography>
                    }

                    {plan.btn_name &&
                        <Button
                            className="my-2.5 w-full bg-[#5763f6] text-white py-2.5 rounded-xl hover:bg-blue-700"
                            onClick={onGetStarted}
                        >
                            {plan.btn_name}
                        </Button>
                    }

                    <Box>
                        {plan.sub_title && (
                            <>
                                <Button
                                    type="button"
                                    onClick={() => setShowFeatures(prev => !prev)}
                                    className="flex w-full items-center justify-between gap-3 text-left sm:hidden"
                                    aria-expanded={showFeatures}
                                >
                                    <Typography
                                        textSize={"text-[18px]"}
                                        className="font-semibold text-black"
                                    >
                                        {plan.sub_title}
                                    </Typography>
                                    <ChevronUp
                                        size={18}
                                        className={`text-[#1C3048] transition-transform duration-200 ${showFeatures ? "rotate-180" : ""}`}
                                    />
                                </Button>

                                <Typography
                                    textSize={"text-[18px]"}
                                    className="hidden font-semibold text-black sm:block"
                                >
                                    {plan.sub_title}
                                </Typography>
                            </>
                        )}

                        {Array.isArray(plan.appearance) && plan.appearance.length > 0 && (
                            <>
                                {showFeatures && (
                                    <Box className="pt-3 text-black sm:hidden">
                                        {plan.appearance.map((featureObj: Iappearance, index: number) =>
                                            featureObj.meta_value === 1 ?
                                                <Box key={index}>
                                                    <Box className={'mb-2 flex gap-1.5 items-start'}>
                                                        {/* <Box className={'w-5 mt-1.25'}>
                                                            <Icons.PriceArrow />
                                                        </Box> */}
                                                        <Typography
                                                            className="text-black"
                                                            textSize={"text-[16px] max-sm:text-[14px] max-lg:text max-2sm:text-[14px]"}>
                                                            {featureObj.meta_appearance} {" "}
                                                            {featureObj.sub_name &&
                                                                <Span className="text-[12px] font-semibold text-amber-700 bg-amber-100 px-1 py-0.5 rounded-xl tracking-wide">{" "} ({featureObj.sub_name})</Span>
                                                            }
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                                :
                                                <Box key={index}>
                                                    <Box className={'mb-2 flex gap-1.5 items-start'}>
                                                        <Box className={'w-5 mt-0.5'}>
                                                            <X size={18} className="text-red-500" />
                                                        </Box>
                                                        <Typography
                                                            className="text-red-500"
                                                            textSize={"text-[16px] max-sm:text-[14px] max-lg:text max-2sm:text-[14px]"}>
                                                            {featureObj.meta_appearance}
                                                            {featureObj.sub_name &&
                                                                <Span className="text-red-500">{" "} ({featureObj.sub_name})</Span>
                                                            }
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                        )}
                                    </Box>
                                )}

                                <Box className="hidden pt-3 text-black sm:block">
                                    {plan.appearance.map((featureObj: Iappearance, index: number) =>
                                        featureObj.meta_value === 1 ?
                                            <Box key={index}>
                                                <Box className={'mb-2 flex gap-1.5 items-start'}>
                                                    {/* <Box className={'w-5 mt-1.25'}>
                                                        <Icons.PriceArrow />
                                                    </Box> */}
                                                    <Typography
                                                        className="text-black"
                                                        textSize={"text-[16px] max-sm:text-[14px] max-lg:text max-2sm:text-[14px]"}>
                                                        {featureObj.meta_appearance} {" "}
                                                        {featureObj.sub_name &&
                                                            <Span className="text-[12px] font-semibold text-amber-700 bg-amber-100 px-1 py-0.5 rounded-xl tracking-wide">{" "} ({featureObj.sub_name})</Span>
                                                        }
                                                    </Typography>
                                                </Box>
                                            </Box>
                                            :
                                            <Box key={index}>
                                                <Box className={'mb-2 flex gap-1.5 items-start'}>
                                                    <Box className={'w-5 mt-0.5'}>
                                                        <X size={18} className="text-red-500" />
                                                    </Box>
                                                    <Typography
                                                        className="text-red-500"
                                                        textSize={"text-[16px] max-sm:text-[14px] max-lg:text max-2sm:text-[14px]"}>
                                                        {featureObj.meta_appearance}
                                                        {featureObj.sub_name &&
                                                            <Span className="text-red-500">{" "} ({featureObj.sub_name})</Span>
                                                        }
                                                    </Typography>
                                                </Box>
                                            </Box>
                                    )}
                                </Box>
                            </>
                        )}
                    </Box>
                </Box>
                <Box className="px-6 pb-6 max-sm:hidden">
                    <Typography textSize="text-[14px]" className="bg-green-600 size-fit ml-auto text-white px-2 rounded-xl">For 1 User</Typography>
                </Box>
            </Box>
        </Box>
    );
};

