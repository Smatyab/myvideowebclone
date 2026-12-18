import { Box, Span, Typography } from "@/components/ui-elements";
import { ICtaBase } from "@/interface/iCategory";
import { appendClassToDynamicTag } from "@/styles/font-size";
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'

export default function SuggestionCta({ data }: { data: ICtaBase }) {
    return (
        <Box className="relative special_box md:max-w-[750px] w-full mx-auto container my-14 max-sm:my-7">
            <Span className="absolute top-1/2 -translate-y-1/2 z-[5] -left-[1.5px] h-[90%] w-[5px] bg-gradient-to-b from-[#15D8C5] to-[#5961F8] rounded-full"></Span>
            <Box
                style={{
                    ...getBackgroundStyle(data.bg, {
                        background: "linear-gradient(to right, #f0f2fe, #f3fcfc)",
                    }),
                    boxShadow: "0px 0px 4px 3px #0000000A",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
                className="relative p-8 max-sm:p-4 rounded-[10px] overflow-hidden"
            >
                <Box
                    className={`flex gap-3 ${Number(data.titleposition) === 1 ? "flex-col" : ""}`}>
                    <Typography
                        // variant="h3"
                        textSize="text-[24px] max-xs:text-[20px]"
                        className={`text-[#1C3048] font-semibold ${Number(data.titleposition) === 1 ? "text-center" : "min-w-fit"}`}>
                        {data.title}
                    </Typography>
                    {typeof data.desc === "string" && data.desc && (
                        <Box
                            dangerouslySetInnerHTML={{
                                __html: appendClassToDynamicTag(data.desc),
                            }}
                        />
                    )}
                </Box>
            </Box>
        </Box>
    );
}
