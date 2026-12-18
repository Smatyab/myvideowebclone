import { ALink, Box, Span, Typography } from '@/components/ui-elements'// import { ICtaBase } from '@/interface/iCta'
import { appendClassToDynamicTag } from '@/styles/font-size'
import { ChevronRight } from 'lucide-react'
import { ICtaBase } from '@/interface/iCategory'
import { getBackgroundStyle } from '@/components/seoContent/seoContent/cta/utils'

export default function MoreTemplateCta({ data, }: { data: ICtaBase, }) {
    return (
        <Box
            style={{
                ...getBackgroundStyle(data.bg, {
                    background:
                        "linear-gradient(268deg, #5961f836 -0.66%, #15d8c536 100%, #15d8c53b 100%)",
                }),
            }}
            className="my-14 max-sm:my-7 mx-5 rounded-[8px] max-sm:mx-3"
        >
            <Box className='w-full pt-8 pb-2 px-8 max-sm:px-3'>
                <Box className='flex justify-between items-center'>
                    <Typography
                        //  variant='h2'
                        textSize='text-[32px] max-xs:text-[24px]'
                        variant='h3'
                        className='font-semibold'>{data.title}</Typography>
                    {data.slug &&
                        <ALink
                            enableLegacy={false}
                            scroll={true}
                            href={data.virtualType === "url" ? `/${data.slug}` : ""}
                        >
                            <Box
                                className={
                                    "normal-case flex items-center px-1 rounded hover:bg-[#eaeaea] transition-all duration-100"
                                }>
                                <Typography
                                    textSize={"text-[14px]"}
                                    className="text_linear font-semibold flex items-center">
                                    see all
                                </Typography>
                                <ChevronRight size={14} className="text-[#6930ca] max-sm:hidden ml-1" />
                            </Box>
                        </ALink>
                    }
                </Box>

                {typeof data.desc === "string" && data.desc && (
                    <Box
                        className="font-[400] my-4 special_box w-full"
                        dangerouslySetInnerHTML={{
                            __html: appendClassToDynamicTag(data.desc),
                        }}
                    />
                )}

                {/* {data.data && <ScrollableContainer
                    data={data.data}
                    templateBox={true}
                    variantTag="h4"
                />} */}

            </Box>
        </Box >
    )
}