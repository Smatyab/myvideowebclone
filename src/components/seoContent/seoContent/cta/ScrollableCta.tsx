import { ICtaBase } from "@/interface/iCategory";
import React, { useEffect, useRef, useState } from "react";
import {
    ALink,
    Box,
    Button,
    NonDraggableImage,
    Typography,
} from "@/components/ui-elements";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { appendClassToDynamicTag } from "@/styles/font-size";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'

export default function ScrollableCta({ data }: { data: ICtaBase }) {

    const ref = useRef<HTMLDivElement | null>(null);
    const [showPrevButton, setShowPrevButton] = useState(false);
    const [showNextButton, setShowNextButton] = useState(false);

    const handleScroll = (e: Event) => {
        const container = e.target as HTMLElement;
        setShowPrevButton(container.scrollLeft > 0);
        setShowNextButton(
            container.scrollLeft < container.scrollWidth - container.clientWidth
        );
    };

    useEffect(() => {
        const container = ref.current;
        if (container) {
            container.addEventListener("scroll", handleScroll);
            handleScroll({ target: container } as unknown as Event);
            return () => container.removeEventListener("scroll", handleScroll);
        }
    }, []);

    const handleNextClick = () => {
        const container = ref.current as HTMLElement;
        if (container) {
            container.scrollBy({
                left: container.offsetWidth,
                behavior: "smooth",
            });
        }
    };

    const handlePrevClick = () => {
        const container = ref.current as HTMLElement;
        if (container) {
            container.scrollBy({
                left: -container.offsetWidth,
                behavior: "smooth",
            });
        }
    };

    return (
        <Box
            style={{
                ...getBackgroundStyle(data.bg, {
                    background: "#F4F7FE",
                }),
            }}
            className={`mx-auto  px-4 lg:pl-32 max-w-600 py-10 max-sm:py-5 my-14 max-sm:my-7`}
        >
            <Box className="special_box container">
                <Box className="flex justify-between">
                    <Typography
                        // variant="h2"
                        variant="h3"
                        textSize="text-[32px] max-xs:text-[24px]"
                        className="mb-3 font-bold text-[#1C3048]">
                        {data.title}
                    </Typography>
                    <Box className="flex md:justify-end justify-center gap-2 max-sm:mt-3">
                        <Button
                            type="button"
                            aria-label="Previous items"
                            onClick={handlePrevClick}
                            disabled={!showPrevButton}
                            className={`flex items-center justify-center border-2 border-[#1C3048] rounded-full w-10 h-10 p-2 ${!showPrevButton ? 'opacity-50 cursor-not-allowed' : ''
                                } `}
                        >
                            <ChevronLeft size={16} color="#1C3048" />
                        </Button>

                        <Button
                            type="button"
                            aria-label="Next items"
                            onClick={handleNextClick}
                            disabled={!showNextButton}
                            className={`flex items-center justify-center bg-[#1C3048] rounded-full w-10 h-10 p-2 ${!showNextButton ? 'opacity-50 cursor-not-allowed' : ''
                                } `}
                        >
                            <ChevronRight size={16} color="#ffffff" />
                        </Button>
                    </Box>
                </Box>

                {typeof data.desc === "string" && data.desc && (
                    <Box
                        className="lg:w-[60%] w-full"
                        dangerouslySetInnerHTML={{
                            __html: appendClassToDynamicTag(data.desc),
                        }}
                    />
                )}

            </Box>

            <Box
                ref={ref}
                className="flex overflow-x-auto scroll_none gap-4 mt-5 scroll-smooth lg:-mr-4"
            >
                {data.images && data.images.map((image, index) => (
                    <Box key={index} className="flex-shrink-0">
                        <ALink
                            href={image.link}
                            {...(image.target == 1 && { target: "_blank" })}
                            {...(image.rel == 1 && { rel: "nofollow" })}
                        >
                            <Box className="relative w-full h-full">
                                <NonDraggableImage
                                    src={image.src}
                                    alt={image.alt}
                                    className="h-[280px] w-full hover_button object-cover rounded-lg transition-all duration-500 ease-in-out"
                                />
                            </Box>
                        </ALink>
                    </Box>
                ))}
            </Box>
            {data.button && (
                <Box className="mt-10 max-sm:mt-5 text-center">
                    <ALink
                        enableRipple={false}
                        href={data.button.link}
                        {...(data.button.target == 1 && { target: "_blank" })}
                        {...(data.button.rel == 1 && { rel: "nofollow" })}
                    >
                        <Button className="bg_linear text-white rounded-md p-2.5 px-8 hover_button">
                            {data.button.name}
                        </Button>
                    </ALink>
                </Box>
            )}
        </Box>
    );
}
