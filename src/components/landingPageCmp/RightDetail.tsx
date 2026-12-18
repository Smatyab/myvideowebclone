import { ALink, Box, NonDraggableImage, Typography, Video } from "@/components/ui-elements";
import React from "react";


interface RightDetailProps {
    className?: string;
    title?: string;
    description?: string;
    centerTitle?: boolean;
    point?: React.ReactNode;
    media?: { isVideo?: boolean, src: string, posterSrc?: string, width: number, height: number };
    buttonName?: string;
    buttonColor?: string;
    navigate?: { link: string, noFollow?: boolean, openInNewPage?: boolean }
    alt: string;
    left: boolean
}

export default function RightDetail({
    className,
    title,
    description,
    centerTitle,
    point,
    media,
    buttonName,
    buttonColor,
    navigate,
    alt,
    left
}: RightDetailProps) {
    return (
        <Box className={className}>
            <Box
                className={`flex flex-col ${media ? 'items-center justify-center' : ''} gap-4 py-7.5 sm:py-12.5 px-5 xl:px-[7%] w-full mx-auto max-w-600`}>
                {title && centerTitle && (
                    <Typography
                        className="font-semibold text-[#2F1150] max-sm:text-center"
                        variant="h2">
                        {title}
                    </Typography>
                )}

                {description && centerTitle && (
                    <Typography className="font-medium">
                        {description}
                    </Typography>
                )}

                <Box
                    className={`flex items-center max-w-7xl gap-5 w-full mx-auto ${left ? 'lg:flex-row-reverse' : ''} max-lg:flex-col`}>
                    <Box
                        className={`${media ? 'col-span-1' : 'lg:col-span-2'} flex flex-col items-center justify-center py-7.5 max-lg:pb-0 lg:py-0 max-lg:order-2 max-lg:w-full`}>
                        <Box
                            className={`${media ? 'w-[90%]' : 'w-full '} flex flex-col gap-5 max-lg:w-[80%] max-sm:w-full`}>

                            {title && !centerTitle && (
                                <Typography
                                    className="font-semibold text-[#2F1150] max-sm:text-center"
                                    variant="h2">
                                    {title}
                                </Typography>
                            )}

                            {description && !centerTitle && (
                                <Typography className="font-medium">
                                    {description}
                                </Typography>
                            )}

                            {point}

                            {buttonName && navigate &&
                                <ALink
                                    className={'max-lg:mx-auto w-max'}
                                    enableRipple={false}
                                    href={navigate.link}
                                    {...(navigate.openInNewPage && { target: "_blank" })}
                                    {...(navigate.noFollow && { rel: "nofollow" })}>
                                    {buttonName}
                                </ALink>
                            }
                        </Box>
                    </Box>

                    <Box className={`flex justify-center max-lg:w-full ${left ? 'order-2' : 'order-1'}`}>
                        {media && (
                            <Box className="w-162.5 max-lg:w-125 max-sm:w-full">

                                <Box className="relative w-full h-112.5 rounded-[30px] overflow-hidden">

                                    {!media.isVideo ? (
                                        <NonDraggableImage
                                            src={media.src}
                                            alt={alt}
                                            className="object-cover absolute top-0 left-0 w-full h-full"
                                        />
                                    ) : (
                                        <Video
                                            src={media.src}
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            className="object-cover absolute top-0 left-0 w-full h-full"
                                        />
                                    )}

                                </Box>

                            </Box>
                        )}
                    </Box>

                </Box>
            </Box>
        </Box>
    );
}
