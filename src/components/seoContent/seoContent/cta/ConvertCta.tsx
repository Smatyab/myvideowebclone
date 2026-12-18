import {
    ALink,
    Box,
    NonDraggableImage,
    Typography,
} from "@/components/ui-elements";
import { ICtaBase, ICtaImage } from "@/interface/iCategory";
import { calculatePaddingBottom } from "@/utils/screen-size";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'

export default function ConvertCta({ data }: { data: ICtaBase }) {
    return (
        <>
            <Box
                style={{
                    ...getBackgroundStyle(data.bg, {
                        background: "#DDE4FF",
                    }),
                }}
                className="lg:h-[361px] h-full flex flex-row-reverse my-14 max-sm:my-7"
            >
                <Box className="container justify-between mx-auto w-full py-12 max-sm:py-8 relative lg:flex items-center lg:bg-transparent md:bg-transparent md:px-10">
                    <Box className="w-full lg:w-1/2 flex flex-col items-center justify-center text-white relative">
                        <Box className="grid text-center items-center lg:text-left gap-3 w-full">
                            <Typography variant="h3" className="font-semibold text-[#1C3048]">
                                {data.title}
                            </Typography>
                            <Typography className="text-[#5C626A] w-[100%] lg:w-[80%]">
                                {data.desc}
                            </Typography>
                            {data.button && (
                                <ALink
                                    href={data.button.link}
                                    {...(data.button.target == 1 && { target: "_blank" })}
                                    {...(data.button.rel == 1 && { rel: "nofollow" })}
                                    className="bg-[#7F51F2] hover_button lg:m-0 m-auto text-white text-[16px] flex p-3 px-8 rounded capitalize"
                                >
                                    {data.button.name}
                                </ALink>
                            )}
                        </Box>
                    </Box>
                    {data.image &&
                        <Box className="flex justify-center max-lg:pt-8 max-lg:w-[100%] lg:bg-transparent md:bg-transparent">
                            <Box className="w-[450px] xl:w-[600px] max-sm:w-full">
                                <Box
                                    className="relative w-full h-full"
                                    style={{
                                        paddingBottom: calculatePaddingBottom(
                                            (data.image as ICtaImage).width,
                                            (data.image as ICtaImage).height
                                        ),
                                    }}
                                >
                                    <NonDraggableImage
                                        src={data.image.src}
                                        alt={data.image.alt}
                                        className="object-contain absolute top-0 left-0 w-full h-full"
                                    />
                                </Box>
                            </Box>
                        </Box>
                    }
                </Box>
            </Box>
        </>
    );
}
