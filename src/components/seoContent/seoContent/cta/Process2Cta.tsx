import { ICtaBase } from "@/interface/iCategory";
import React, { useEffect, useRef, useState } from "react";
import {
    ALink,
    Box,
    Button,
    NonDraggableImage,
    Span,
    Typography,
} from "@/components/ui-elements";
import { X } from "lucide-react";
import { appendClassToDynamicTag } from "@/styles/font-size";
import { calculatePaddingBottom } from "@/utils/screen-size";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'

export default function Process2Cta({ data }: { data: ICtaBase }) {
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const toggleAccordion = (index: number) => {
        if (index !== activeIndex) {
            setActiveIndex(index);
        }
    };

    useEffect(() => {
        contentRefs.current = contentRefs.current.slice(
            0,
            data.stepsection && data.stepsection.length
        );
    }, [data.stepsection]);

    return (
        <Box
            className="relative overflow-hidden my-14 max-sm:my-7"
            style={{
                ...getBackgroundStyle(data.bg, {
                    background: "#F4F7FE",
                }),
            }}
        >
            <Box className="absolute -bottom-8 left-5 -rotate-90 invisible lg:visible">
                <X size={150} color="#E3EAFA80" />
            </Box>
            <Box className="px-[20px] xl:px-[7%] w-full mx-auto max-w-600 py-14 max-sm:py-7">
                <Typography
                    variant="h2"
                    className="text-[#1C3048] font-[800] text-center mb-3"
                >
                    {data.title ? (
                        data.title
                    ) : (
                        <>
                            Place Your <Span className="text_linear">Custom Order</Span>
                        </>
                    )}
                </Typography>
                <Typography
                    textSize={"text-[16px]"}
                    className="text-[#1C3048] font-[500] w-full md:w-[60%] text-center mx-auto"
                >
                    {data.desc}
                </Typography>
                <Box
                    className={`flex flex-col lg:flex-row gap-8 md:pt-8 pt-4 px-[20px] max-sm:px-0 relative z-[1px] ${Number(data.imgposition) === 1 ? "flex-row-reverse" : ""
                        }`}
                >
                    <Box className="flex justify-center lg:w-[50%] w-full">
                        <Box className="w-[550px] max-lg:w-[400px] max-sm:w-full">
                            {data.stepsection &&
                                data.stepsection[activeIndex] &&
                                data.stepsection[activeIndex].image && (
                                    <Box
                                        className="relative w-full h-full"
                                        style={{
                                            paddingBottom: calculatePaddingBottom(
                                                data.stepsection[activeIndex].image.width,
                                                data.stepsection[activeIndex].image.height
                                            ),
                                        }}
                                    >
                                        <NonDraggableImage
                                            src={data.stepsection[activeIndex].image.src}
                                            alt={data.stepsection[activeIndex].image.alt}
                                            className={`object-contain absolute top-0 left-0 w-full h-full ${activeIndex !== null
                                                ? "opacity-100 translate-y-0 scale-100"
                                                : "opacity-0 translate-y-8 scale-90"
                                                }`}
                                        />
                                    </Box>
                                )}
                        </Box>
                    </Box>

                    <Box className="flex flex-col gap-2 h-min lg:w-[50%] w-full">
                        <Box className="w-full relative special_box">
                            <Box className="absolute left-[23px] top-1 h-[90%] border-l border-dashed border-[#ABB2C7]"></Box>
                            <Box className="timeline">
                                {data.stepsection?.map((step, index) => (
                                    <Box
                                        key={index}
                                        className="timeline-item items-start mb-6 relative cursor-pointer"
                                        onClick={() => toggleAccordion(index)}
                                    >
                                        <Box className={"max-lg:px-0"}>
                                            <Box className="mr-4 gap-3 relative rounded-full w-full flex border-2 border-transparent bg-clip-text">
                                                {activeIndex !== index && (
                                                    <Box className="text-[20px] w-10 h-10 capitalize border_linear overflow-hidden absolute rounded-full justify-center flex items-center">
                                                        <Span className="bg-[#F4F7FE] w-10 h-10 flex justify-center items-center">
                                                            <Span className="text_linear">
                                                                {index + 1}
                                                            </Span>
                                                        </Span>
                                                    </Box>
                                                )}
                                                <Button
                                                    className={`min-w-10 h-10 text-[20px] capitalize flex justify-center items-center ${activeIndex === index
                                                        ? "bg-gradient-to-r from-blue-600 to-teal-400 text-white rounded-full"
                                                        : "linear_border"
                                                        }`}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        toggleAccordion(index);
                                                    }}
                                                >
                                                    {index + 1}
                                                </Button>
                                                <Typography
                                                    variant="h3"
                                                    textSize={"text-[16px]"}
                                                    className="text-[#1C3048] font-bold mt-2"
                                                >
                                                    {step.title}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Box
                                            ref={(el) => {
                                                contentRefs.current[index] = el;
                                            }}
                                            style={{
                                                maxHeight:
                                                    activeIndex === index
                                                        ? `${contentRefs.current[index]?.scrollHeight}px`
                                                        : "0px",
                                                transition:
                                                    "max-height 0.5s ease-in-out, opacity 0.3s ease-in-out",
                                                opacity: activeIndex === index ? 1 : 0,
                                                overflow: "hidden",
                                            }}
                                            className="ml-[52px]"
                                        >
                                            {typeof step.desc === "string" && step.desc && (
                                                <Box
                                                    className="font-[400] mt-2"
                                                    dangerouslySetInnerHTML={{
                                                        __html: appendClassToDynamicTag(step.desc),
                                                    }}
                                                />
                                            )}
                                        </Box>

                                    </Box>
                                ))}
                            </Box>
                        </Box>
                        {data.button && (
                            <ALink
                                href={data.button.link}
                                {...(data.button.target == 1 && { target: "_blank" })}
                                {...(data.button.rel == 1 && { rel: "nofollow" })}
                                className="bg_linear w-fit lg:m-0 m-auto font-semibold text-white! text-[16px] flex p-3 px-8 rounded-md capitalize"
                            >
                                {data.button.name}
                            </ALink>
                        )}
                    </Box>
                </Box>
            </Box>
            <Box className="absolute rotate-90 -top-8 right-5 invisible lg:visible">
                <X size={150} color="#E3EAFA80" />
            </Box>
        </Box>
    );
}
