import { ALink, Box, Button, Typography } from "@/components/ui-elements";
import { ICtaBase } from "@/interface/iCategory";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'
import { getAssetUrl } from "@/utils/utils";

export default function OfferCta({ data }: { data: ICtaBase }) {
    return (
        <Box
            style={{
                ...getBackgroundStyle(data.bg, {
                    backgroundColor: "#5961F8",
                }),
                backgroundImage: `url(${getAssetUrl()}/w-assets/landing-page/offerBg.webp)`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
            className="rounded-[4px] mx-3 p-3 my-14 max-sm:my-7 flex max-md:flex-col items-center justify-between gap-[20px] max-md:gap-0"
        >
            <Box></Box>
            <Box className="flex gap-6 justify-center items-center max-md:flex-col max-md:gap-3">
                <Typography
                    textSize={"text-[18px]"}
                    className="text-[#ffffff] text-center w-fit">
                    {data.title}
                </Typography>
                {data.button && (
                    <ALink
                        className="bg-white p-3 max-sm:p-2 hover_button px-8 rounded-md m-auto"
                        href={data.button.link}
                        {...(data.button.target == 1 && { target: "_blank" })}
                        {...(data.button.rel == 1 && { rel: "nofollow" })}
                    >
                        <Button className="text-[#5961F8] font-[500]">
                            {data.button.name}
                        </Button>
                    </ALink>
                )}
            </Box>
            <Typography textSize={"text-[20px]"} className="text-[#FFFFFF] max-md:mt-3">
                {data.desc}
            </Typography>
        </Box>
    );
}