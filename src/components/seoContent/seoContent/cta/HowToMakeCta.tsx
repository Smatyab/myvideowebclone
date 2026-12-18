import React, { useEffect, useRef, useState } from "react";
import { Box, Button, NonDraggableImage, Typography } from "@/components/ui-elements";
import { ICtaBase } from "@/interface/iCategory";
import { appendClassToDynamicTag, getFontSizeCss } from "@/styles/font-size";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'

export default function HowToMakeCta({ data }: { data: ICtaBase }) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [showPrevButton, setShowPrevButton] = useState(false);
    const [showNextButton, setShowNextButton] = useState(false);

    const handleScroll = (e: Event) => {
        const container = e.target as HTMLElement;
        setShowPrevButton(container.scrollLeft > 0);
        setShowNextButton(
            Math.ceil(container.scrollLeft) < container.scrollWidth - container.clientWidth - 1
        );
    };

    useEffect(() => {
        const handleZoom = () => {
            const container = containerRef.current;
            handleScroll({ target: container } as unknown as Event);
        };
        window.addEventListener("resize", handleZoom);
        return () => {
            window.removeEventListener("resize", handleZoom);
        };
    }, []);

    useEffect(() => {
        const container = containerRef.current;
        if (container) {
            container.addEventListener("scroll", handleScroll);
            handleScroll({ target: container } as unknown as Event);
            return () => container.removeEventListener("scroll", handleScroll);
        }

    }, [containerRef, handleScroll]);

    const handleNextClick = () => {
        const container = containerRef.current;
        if (container) {
            container.scrollBy({
                left: container.offsetWidth,
                behavior: "smooth",
            });
        }
    };

    const handlePrevClick = () => {
        const container = containerRef.current;
        if (container) {
            container.scrollBy({
                left: -container.offsetWidth,
                behavior: "smooth",
            });
        }
    };

    return (
        <Box
            className="special_box relative overflow-hidden py-14 max-xs:py-7 my-14 max-sm:my-7"
            style={{
                ...getBackgroundStyle(data.bg, {
                    background: "#ffffff",
                }),
            }}
        >
            <Box className="mx-4">
                <Typography
                    variant="h2"
                    className="text-[#1C3048] text-center font-semibold mb-3"
                >
                    {data.title}
                </Typography>
                <Typography className="text-center md:w-[60%] font-semibold mx-auto text-[#1C3048]">
                    {data.desc}
                </Typography>
            </Box>

            <Box className="relative px-[7%] max-xs:px-[2%] w-full mx-auto max-w-600 mt-10 max-sm:mt-5">
                {showPrevButton && (
                    <Button
                        type="button"
                        aria-label="Previous step"
                        className={`border-2 pre_button z-[5] top-[50%] left-[6%] max-xs:left-[2%] border-[#1C3048] bg-white w-10 h-10 rounded-full transition-opacity flex items-center justify-center`}
                        onClick={handlePrevClick}
                    >
                        <ChevronLeft size={16} color="#1C3048" />
                    </Button>
                )}

                <Box
                    ref={containerRef}
                    className="flex overflow-x-auto scroll_none"
                >
                    <Box className="flex w-full xl:w-[90%] justify-between z-[1] gap-[30px] max-xs:gap-0 items-stretch">
                        {data.stepsection && data.stepsection.map((step, index) => (
                            <Box
                                key={index}
                                className="w-[32%] bg-white max-sm:bg-transparent max-lg:w-[100%] min-w-[525px] max-xs:min-w-[100%] md:mt-20 sm:mt-0 md:mb-2"
                            >
                                <Box className="max-xs:mx-5 max-sm:bg-white p-5 flex flex-col justify-center gap-5 max-sm:h-full">
                                    <Box className="w-[220px] h-[300px] md:mt-[-90px] mx-auto">
                                        <NonDraggableImage
                                            src={step.image.src}
                                            alt={step.image.alt}
                                            className="object-contain w-full h-full"
                                        />
                                    </Box>

                                    <Typography
                                        // variant="h2"
                                        variant="h3"
                                        textSize={getFontSizeCss("small_h1")}
                                        className="text-center text-[#1C3048] font-semibold w-[90%] mx-auto"
                                    >
                                        {step.title}
                                    </Typography>
                                    {step.desc &&
                                        <Box
                                            className="text-center font-[500] w-[90%] mx-auto"
                                            dangerouslySetInnerHTML={{
                                                __html: appendClassToDynamicTag(
                                                    step.desc
                                                ),
                                            }}
                                        />
                                    }
                                </Box>
                            </Box>
                        ))}
                    </Box>
                </Box>
                {showNextButton && (
                    <Button
                        type="button"
                        aria-label="Next step"
                        className={`border-2 border-[#1C3048] bg-white z-[1] next_button top-[50%] right-[6%] max-xs:right-[2%] w-10 h-10 rounded-full transition-opacity flex items-center justify-center`}
                        onClick={handleNextClick}
                    >
                        <ChevronRight size={16} color="#1C3048" />
                    </Button>
                )}
            </Box>
        </Box>
    );
}
