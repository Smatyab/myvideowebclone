import { ICtaBase, ICtaImage } from "@/interface/iCategory";
import {
    ALink,
    Box,
    Button,
    NonDraggableImage,
    Typography,
} from "@/components/ui-elements";
import { calculatePaddingBottom } from "@/utils/screen-size";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'

export default function HeroCta({ data }: { data: ICtaBase }) {
    return (
        <>
            <Box
                className="px-[20px] xl:px-[7%] w-full mx-auto max-w-600 my-14 max-sm:my-7"
            >
                <Box className="flex max-md:flex-col gap-8 max-sm:gap-0 items-center mx-auto rounded-2xl md:p-10 p-6"
                    style={{
                        ...getBackgroundStyle(data.bg, {
                            background: "linear-gradient(to right, #f3fcfc, #f0f2fe)",
                        }),
                    }}>
                    {data.image &&
                        <Box className="md:w-[50%] flex justify-center max-sm:mb-5 w-full">
                            <Box className="md:w-[500px] max-lg:w-[350px] w-full">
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
                                        className={`object-contain absolute top-0 left-0 w-full h-full`}
                                    />
                                </Box>
                            </Box>
                        </Box>
                    }
                    <Box className="md:w-[50%] w-full md:text-left text-center">
                        <Typography className="text-[#1C3048] font-semibold mb-4"
                            variant="h3"
                            textSize="text-[32px] max-xs:text-[24px]">
                            {data.title}
                        </Typography>
                        {data.button && (
                            <ALink
                                href={data.button.link}
                                {...(data.button.target == 1 && { target: "_blank" })}
                                {...(data.button.rel == 1 && { rel: "nofollow" })}
                            >
                                <Button className="bg_linear w-max hover_button text-[16px] text-white font-[500] p-2.5 px-8 rounded-md">
                                    {data.button.name}
                                </Button>
                            </ALink>
                        )}
                    </Box>
                </Box>
            </Box>
        </>
    );
}
