import { Box, Typography } from "@/components/ui-elements";
import { FaWhatsapp } from "react-icons/fa";
import { ICtaBase } from "@/interface/iCategory";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'
import { appendClassToDynamicTag } from "@/styles/font-size";

export default function HelpCta({ data }: { data: ICtaBase }) {
    return (
        <>
            <Box
                style={{
                    ...getBackgroundStyle(data.bg, {
                        background: "#DDE4FF",
                    }),
                }}
                className="text-center special_box py-10 max-sm:py-5 mx-[20px] my-14 max-sm:my-7 rounded-[6px] max-sm:rounded-[10px] grid gap-4 px-3"
            >
                <Box className="flex justify-center items-center gap-1 md:w-[70%] w-full mx-auto">
                    <FaWhatsapp className="w-7 h-7 text-[#25D366] shrink-0" />
                    <Typography
                        variant="h3"
                        className="text-[#252E39] font-semibold"
                        style={{ textShadow: "0px 2px 3px 0px rgba(0, 0, 0, 0.2)" }}
                    >
                        {data.title}
                    </Typography>
                </Box>
                {/* <Typography
                    className="italic font-[500] md:w-[85%] w-full mx-auto"
                    textSize={"text-[18px]"}
                >
                    {data.desc}
                </Typography> */}
                {typeof data.desc === "string" && data.desc && (
                    <Box
                        className="italic font-[500] md:w-[85%] w-full mx-auto"
                        dangerouslySetInnerHTML={{
                            __html: appendClassToDynamicTag(data.desc),
                        }}
                    />
                )}
                <Typography className="mb-1 md:w-[85%] w-full mx-auto">
                    {data.info}
                </Typography>
                <Box className="w-[60px] h-[1px] bg-[#252E39] mx-auto rounded-xl"></Box>
            </Box>
        </>
    );
}
