import { ALink, Box, Button, Typography } from "@/components/ui-elements";
import { ICtaBase } from "@/interface/iCategory";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'

export default function GeneralCta({ data }: { data: ICtaBase }) {
    return (
        <Box
            style={{
                ...getBackgroundStyle(data.bg, {
                    background:
                        "linear-gradient(268.03deg, #5961F8 -0.66%, #15D8C5 100%, #15D8C5 100%)",
                }),
            }}
        >
            <Box className="container grid gap-4 text-center py-10 max-sm:py-5 mx-auto my-14 max-sm:my-7">
                <Typography
                    // variant={"h2"}
                    variant="h3"
                    textSize="text-[32px] max-xs:text-[24px]"
                    className="text-white md:w-[80%] w-full mx-auto"
                >
                    {data.title}
                </Typography>
                <Typography className="text-white md:w-[90%] w-full mx-auto">
                    {data.desc}
                </Typography>
                {data.button && (
                    <ALink
                        className="bg-white p-3 hover_button px-8 md:mt-4 rounded-md m-auto"
                        href={data.button.link}
                        {...(data.button.target == 1 && { target: "_blank" })}
                        {...(data.button.rel == 1 && { rel: "nofollow" })}
                    >
                        <Button className="text_linear font-[500]">
                            {data.button.name}
                        </Button>
                    </ALink>
                )}
            </Box>
        </Box>
    );
}
