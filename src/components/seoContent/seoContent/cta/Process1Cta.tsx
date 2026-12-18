"use client"
import { useRef, useState } from "react";
import {
    ALink,
    Box,
    Button,
    NonDraggableImage,
    Typography,
} from "@/components/ui-elements";
import { calculatePaddingBottom, scrollToCenterIfNotVisible } from "@/utils/screen-size";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ICtaBase, IStepSection } from "@/interface/iCategory";
import { appendClassToDynamicTag } from "@/styles/font-size";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'

export default function Process1Cta({ data, margin }: { data: ICtaBase, margin?: string }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [visibleStart, setVisibleStart] = useState(0);
    const wrapperRef = useRef<HTMLDivElement | null>(null);

    const visibleCount = 5;

    const handleSliderClick = (index: number) => {
        setCurrentIndex(index);
        scrollToCenterIfNotVisible(wrapperRef.current, { mobileOffset: 140 })
    };

    const handleNext = () => {
        if (data.stepsection && currentIndex < data.stepsection.length - 1) {
            setCurrentIndex(currentIndex + 1);

            if (currentIndex + 1 >= visibleStart + visibleCount) {
                setVisibleStart(visibleStart + 1);
            }
            scrollToCenterIfNotVisible(wrapperRef.current, { mobileOffset: 140 })
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);

            if (currentIndex - 1 < visibleStart) {
                setVisibleStart(visibleStart - 1);
            }
            scrollToCenterIfNotVisible(wrapperRef.current, { mobileOffset: 140 })
        }
    };

    return (
        <Box
            className={`relative overflow-hidden ${margin || "my-14 max-sm:my-7"}`}
            style={{
                ...getBackgroundStyle(data.bg, {
                    background: "linear-gradient(to right, #f0f2fe, #f3fcfc)",
                }),
            }}
        >
            <Box className="absolute -bottom-8 left-5 -rotate-90 invisible lg:visible">
                <X size={150} color="#E3EAFA80" />
            </Box>
            <Box
                ref={wrapperRef}
                className="px-[20px] xl:px-[7%] w-full mx-auto max-w-600 py-14 max-sm:py-7">
                <Typography
                    variant="h2"
                    className="text-[#1C3048] font-[800] text-center mb-3"
                >
                    {data.title}
                </Typography>
                <Typography
                    textSize={"text-[16px]"}
                    className="text-[#1C3048] font-[500] w-full md:w-[60%] mx-auto text-center"
                >
                    {data.desc}
                </Typography>
                {data.stepsection && data.stepsection.map((stepData, index, stepArray: IStepSection[]) => {
                    return <Box key={index}
                        className={` ${index == currentIndex ? 'block' : 'hidden'} flex max-lg:flex-col flex-row md:pt-8 pt-4 px-[20px] max-sm:px-0 relative z-[1px] ${Number(data.imgposition) === 1 ? "flex-row-reverse" : ""}`}
                    >
                        <Box className="lg:w-[50%] w-full self-center">
                            <Box className="flex flex-row lg:gap-3 md:gap-4 gap-2 justify-center lg:justify-start">
                                <Button
                                    type="button"
                                    aria-label="Previous step"
                                    onClick={handlePrev}
                                    disabled={currentIndex === 0}
                                    className={`p-[14px] rounded-full ${currentIndex === 0
                                        ? "bg-[#d2d7e7] cursor-not-allowed text-[#3e4044] hover:bg-[#d2d7e7]/80 opacity-50"
                                        : "bg-[#d2d7e7] text-[#3e4044] hover:bg-[#d2d7e7]/80"
                                        }`}
                                >
                                    <ChevronLeft size={16} color="#3e4044" />
                                </Button>
                                <Box className="flex flex-row lg:gap-3 md:gap-4 gap-2">
                                    {data.stepsection
                                        ?.slice(visibleStart, visibleStart + visibleCount)
                                        .map((_, index) => (
                                            <Button
                                                key={index + visibleStart}
                                                onClick={() => handleSliderClick(index + visibleStart)}
                                                className={`rounded-full key_fea_btn ${currentIndex === index + visibleStart
                                                    ? "text-white"
                                                    : "bg-[#d2d7e7] text-[#3e4044] hover:bg-[#ccd2e3]/80"
                                                    }`}
                                                style={{
                                                    background:
                                                        currentIndex === index + visibleStart
                                                            ? "linear-gradient(90deg, #15D8C5 0%, #5961F8 100%)"
                                                            : "transparent",
                                                }}
                                            >
                                                {index + 1 + visibleStart}
                                            </Button>
                                        ))}
                                </Box>
                                <Button
                                    type="button"
                                    aria-label="Next step"
                                    onClick={handleNext}
                                    disabled={currentIndex >= stepArray.length - 1}
                                    className={`p-[14px] rounded-full ${currentIndex >= stepArray.length - 1
                                        ? "bg-[#d2d7e7] cursor-not-allowed text-[#3e4044] hover:bg-[#d2d7e7]/80 opacity-50"
                                        : "bg-[#d2d7e7] text-[#3e4044] hover:bg-[#d2d7e7]/80"
                                        }`}
                                >
                                    <ChevronRight size={16} color="#3e4044" />
                                </Button>
                            </Box>
                            <Box className={`py-10 special_box  max-md:py-7 lg:w-[85%] w-full`}>
                                <Box className="grid gap-3 text-center lg:text-start mb-5">
                                    <Typography
                                        textSize="text-[14px]"
                                        className="text-[#1C3048] lg:text-left max-lg:m-auto font-bold mb-[8px] border-b border-[#1C3048] w-fit"
                                    >
                                        Step {index + 1}
                                    </Typography>
                                    <Typography
                                        variant="h3"
                                        textSize="text-[20px]"
                                        className="text-[#1C3048] font-bold"
                                    >
                                        {stepData.title}
                                    </Typography>
                                </Box>
                                {
                                    stepData &&
                                    typeof stepData.desc === "string" && (
                                        <Box
                                            className="text-center lg:text-start mb-2"
                                            dangerouslySetInnerHTML={{
                                                __html: appendClassToDynamicTag(
                                                    stepData.desc
                                                ),
                                            }}
                                        />
                                    )}
                            </Box>
                        </Box>

                        <Box className="flex justify-center lg:w-[50%] w-full">
                            <Box className="w-[500px] max-lg:w-[400px] max-sm:w-full">
                                {stepData.image && (
                                    <Box
                                        className="relative w-full h-full"
                                        style={{
                                            paddingBottom: calculatePaddingBottom(
                                                stepData.image.width,
                                                stepData.image.height
                                            ),
                                        }}
                                    >
                                        <NonDraggableImage
                                            src={stepData.image.src}
                                            alt={stepData.image.alt}
                                            className={`object-contain absolute top-0 left-0 w-full h-full`}
                                        />
                                    </Box>
                                )}
                            </Box>
                        </Box>
                    </Box>
                })}
                {data.button && (
                    <ALink
                        href={data.button.link}
                        className="mx-auto w-max flex mt-8"
                        rel="unfollow"
                    >
                        <Button className="mx-auto lg:mx-0 p-3 rounded-md text-[#ffffff] px-6 bg_linear font-semibold">
                            {data.button.name}
                        </Button>
                    </ALink>
                )}
            </Box>

            <Box className="absolute rotate-90 -top-8 right-5 invisible lg:visible">
                <X size={150} color="#E3EAFA80" />
            </Box>
        </Box>
    );
}
