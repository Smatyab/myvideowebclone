import {
    ALink,
    Box,
    Button,
    NonDraggableImage,
    Typography,
} from "@/components/ui-elements";
import { ICtaBase, ICtaImage } from "@/interface/iCategory";
import { calculatePaddingBottom } from "@/utils/screen-size";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'
import { getAssetUrl } from "@/utils/utils";

export default function FeatureCta({ data }: { data: ICtaBase }) {
    return (
        <Box
            style={{
                ...getBackgroundStyle(data.bg, {
                    backgroundImage: `url(${getAssetUrl()}/w-assets/landing-page/feature_bg.webp)`,
                    backgroundColor: "#5961F8",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }),
            }}
            className="container mx-auto rounded-[20px] overflow-hidden lg:p-20 md:p-10 p-4 my-14 max-sm:my-7"
        >
            <Box
                className={`flex flex-row max-md:flex-col gap-8 items-center ${Number(data.imgposition) === 0 ? "flex-row-reverse" : ""
                    }`}
            >
                <Box className="md:w-[50%] flex flex-col gap-4 md:text-left text-center w-full">
                    <Typography className="text-[#1C3048] font-semibold" variant="h3" textSize="text-[32px] max-xs:text-[24px]">
                        {data.title}
                    </Typography>
                    <Typography className="text-[#1C3048]">{data.desc}</Typography>
                    <Box className="flex items-center max-sm:flex-col gap-3 max-md:m-auto max-md:w-max">
                        {data.buttons &&
                            data.buttons.map((button, index) => (
                                <ALink
                                    href={button.link}
                                    {...(button.target == 1 && { target: "_blank" })}
                                    {...(button.rel == 1 && { rel: "nofollow" })}
                                    key={index}
                                >
                                    <Button
                                        className={`${index % 2 === 0
                                            ? "bg-[#526EF2] text-white border border-transparent"
                                            : "border-[#526EF2] border text-[#526EF2] "
                                            } text-[16px] hover_button max-md:mx-auto  font-[500] p-2 px-8 rounded-md`}
                                    >
                                        {button.name}
                                    </Button>
                                </ALink>
                            ))}
                    </Box>
                </Box>
                {data.image &&
                    <Box className="md:w-[50%] w-full max-sm:mb-5 flex justify-center">
                        <Box className="md:w-[500px] max-lg:w-[400px] w-full">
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
    );
}
