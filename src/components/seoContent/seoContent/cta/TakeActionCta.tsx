import { ALink, Box, Button, Typography } from "@/components/ui-elements";
import { ICtaBase } from "@/interface/iCategory";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'
import { getAssetUrl } from "@/utils/utils";

export default function TakeActionCta({ data }: { data: ICtaBase }) {
    return (
        <>
            <Box
                className="px-[20px] xl:px-[7%] w-full mx-auto max-w-600 my-14 max-sm:my-7"
            >
                <Box className="grid gap-6 text-center md:p-12 p-6 md:px-8 rounded-2xl overflow-hidden max-sm:gap-4"
                    style={{
                        ...getBackgroundStyle(data.bg, {
                            backgroundImage: `url(${getAssetUrl()}/w-assets/landing-page/BG_01.webp)`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }),
                    }}>
                    <Typography
                        className="font-semibold md:w-[70%] w-full mx-auto"
                        // variant="h2"
                        variant="h3"
                        textSize="text-[32px] max-xs:text-[24px]"
                    >
                        {data.title}
                    </Typography>
                    <Typography className="text-[#1C3048] md:w-[80%] w-full mx-auto font-[400]">
                        {data.desc}
                    </Typography>
                    {data.button && (
                        <ALink
                            className={"mx-auto max-sm:w-full"}
                            enableRipple={false}
                            href={data.button.link}
                            {...(data.button.target == 1 && { target: "_blank" })}
                            {...(data.button.rel == 1 && { rel: "nofollow" })}
                        >
                            <Button className="bg_linear hover_button text-[#ffffff] rounded-md p-2.5 px-8 max-sm:w-full">
                                {data.button.name}
                            </Button>
                        </ALink>
                    )}
                </Box>
            </Box>
        </>
    );
}
