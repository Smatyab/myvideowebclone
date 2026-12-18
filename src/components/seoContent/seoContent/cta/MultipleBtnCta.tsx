import React, { useEffect, useRef, useState } from "react";
import {
    ALink,
    Box,
    Button,
    NonDraggableImage,
    Typography,
} from "@/components/ui-elements";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ICtaBase } from "@/interface/iCategory";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'

export default function MultipleBtnCta({ data }: { data: ICtaBase }) {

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
                // left: container.offsetWidth,
                left: Math.min(container.scrollWidth - container.clientWidth - container.scrollLeft, container.clientWidth),
                behavior: "smooth",
            });
        }
    };

    const handlePrevClick = () => {
        const container = containerRef.current;
        if (container) {
            container.scrollBy({
                // left: -container.offsetWidth,
                left: -Math.min(container.scrollLeft, container.clientWidth),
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
            className="my-14 max-sm:my-7 py-10 max-sm:py-5 flex flex-col items-center gap-6"
        >
            <Box className="px-[5%] w-[100%] grid gap-4">
                <Typography
                    // variant="h2"
                    variant="h3"
                    textSize="text-[32px] max-xs:text-[24px]"
                    className="font-semibold text-[#1C3048] text-center md:w-[70%] w-full mx-auto"
                >
                    {data.title}
                </Typography>
                <Typography className="text-[#1C3048] text-center md:w-[85%] w-full mx-auto">
                    {data.desc}
                </Typography>
            </Box>

            <Box className="relative px-[5%] w-[100%] mx-auto max-w-600">
                <Button
                    onClick={handlePrevClick}
                    className="pre_button left-[2%] sm:left-[2%] h-[76px] w-[50px] sm:w-[150px] px-3 flex items-center justify-center"
                    style={{
                        background: `linear-gradient(270deg, rgba(255, 255, 255, 0.00), ${data.bg?.color || "#F4F7FE"} 45.05%, ${data.bg?.color || "#F4F7FE"} 48.06%)`,

                        boxShadow: "none",
                        display: !showPrevButton ? "none" : "flex",
                    }}
                    aria-label="Prev"
                >
                    <ChevronLeft size={16} color="#1C3048" />
                </Button>

                <Box
                    className="flex h-[76px] mx-auto overflow-x-auto gap-[30px] items-center scroll_none max-md:gap-[30px] max-sm:w-[100%]"
                    ref={containerRef}
                >
                    {data.stepsection && data.stepsection.map((item, index: number) => {
                        return (
                            <ALink
                                href={item.btn?.link}
                                key={index}
                                {...(item.btn?.target == 1 && { target: "_blank" })}
                                {...(item.btn?.rel == 1 && { rel: "nofollow" })}
                                className={`flex flex-row items-center gap-4 p-4 ${Number(data.imgposition) === 1 ? "flex-row-reverse" : ""
                                    } bg-white w-fit py-[5px] px-[10px] gap-3 rounded-[4px] h-[60px] transition-transform duration-300 ease-in-out hover:scale-105`}
                                style={{
                                    boxShadow: "0px 3px 4px 0px rgba(0, 0, 0, 0.10)",
                                }}
                            >
                                <Box
                                    className={`flex flex-row items-center gap-4 ${Number(data.imgposition) === 1 ? "flex-row-reverse" : ""
                                        }  w-max px-[10px] gap-3`}
                                >
                                    <NonDraggableImage
                                        src={item.image.src}
                                        alt={item.image.alt}
                                        className="w-[30px] h-[30px]"
                                    />
                                    <Typography className="font-[500] w-max text-[#1C3048]">
                                        {item.btn?.name}
                                    </Typography>
                                </Box>
                            </ALink>
                        );
                    })}
                </Box>

                <Button
                    onClick={handleNextClick}
                    className="next_button right-[2%] sm:right-[2%] h-[76px] w-[50px] sm:w-[150px] px-3 flex items-center justify-center"
                    style={{
                        background: `linear-gradient(90deg, rgba(255, 255, 255, 0.00), ${data.bg?.color || "#F4F7FE"} 45.05%, ${data.bg?.color || "#F4F7FE"} 48.06%)`,

                        boxShadow: "none",
                        display: !showNextButton ? "none" : "flex",
                    }}
                    aria-label="Next"
                >
                    <ChevronRight size={16} color="#1C3048" />
                </Button>
            </Box>
        </Box >
    );
}