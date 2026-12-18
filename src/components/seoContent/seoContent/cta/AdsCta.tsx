import React from "react";
import { ALink, Box, NonDraggableImage, Typography } from "@/components/ui-elements";
import { ICtaBase, ICtaImage } from "@/interface/iCategory";
import { calculatePaddingBottom } from "@/utils/screen-size";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'


export default function AdsCta({ data }: { data: ICtaBase }) {
    return (
        <Box
            style={{
                ...getBackgroundStyle(data.bg, {
                    background:
                        "linear-gradient(268deg, #5961f836 -0.66%, #15d8c536 100%, #15d8c53b 100%)",
                }),
            }}
            className="flex w-[70%] max-xl:w-[90%] mx-auto rounded-[30px] max-lg:flex-col max-w-600 my-14 max-sm:my-7"
        >
            <Box className="flex-1 p-[40px] max-sm:p-[30px] w-full">
                <Typography
                    // variant="h2"
                    variant="h3"
                    textSize={"text-[46px] max-xs:text-[34px]"}
                    className="font-[900] mb-3 text-[#1C3048]"
                >
                    {data.title}
                </Typography>
                <Typography className="mb-3 text-[#1C3048]">{data.desc}</Typography>
                {data.button && (
                    <Box className="flex pt-[50px] max-sm:pt-[10px]">
                        <ALink
                            enableRipple={false}
                            href={data.button.link}
                            {...(data.button.target == 1 && { target: "_blank" })}
                            {...(data.button.rel == 1 && { rel: "nofollow" })}
                        >
                            <NonDraggableImage
                                src={data.button.src}
                                alt={data.button.alt}
                                className="h-[56px] w-full"
                            />
                        </ALink>
                    </Box>
                )}
            </Box>
            {data.image &&
                <Box className="flex-1 py-[40px] w-full">
                    <Box
                        className="relative w-full h-full ml-[42px] max-lg:ml-0"
                        style={{
                            paddingBottom: calculatePaddingBottom(
                                (data.image as ICtaImage).width,
                                (data.image as ICtaImage).height
                            ),
                        }}
                    >
                        <NonDraggableImage
                            src={data.image.src}
                            alt={data.image.src}
                            className="object-contain absolute top-0 left-0 w-full"
                        />
                    </Box>
                </Box>
            }
        </Box>
    );
}
