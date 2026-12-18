"use client"
import React from "react";
import AddFbEvent from "@/components/seo-meta/AddFbEvent";

interface CustomHeadProps {
    revisit?: boolean
    preTitle?: string
    title: string
    disableTitle?: boolean
    disableHead?: boolean
    image?: Image
    // image?: string
    description?: string
    robots?: string
    canonical?: string
    nextUrl?: string | null
    prevUrl?: string | null
    url?: string
    pixelId?: string
}

interface Image {
    link: string;
    width: number;
    height: number;
}

export default function CustomHead({
    revisit = true,
    preTitle = "",
    image,
    robots,
    description,
    title = "Untitled",
    canonical,
    nextUrl,
    prevUrl,
    url,
    pixelId
}: CustomHeadProps) {

    const finalRobots = robots || "max-image-preview:large";
    return (
        <>
            {/* <meta name="robots" content="max-image-preview:large" /> */}
            {revisit && <meta name="revisit-after" content="1 days" />}
            {/* <meta name="robots" content="noindex, nofollow, max-image-preview:large" /> */}
            <meta name="robots" content={finalRobots} />
            {/* {robots && <meta name="robots" content={robots} />} */}
            <title>{`${preTitle}${title}`}</title>
            <meta property="og:site_name" content="MyVideoInvites" />
            {description && <meta name="description" content={`${preTitle}${description}`} />}
            <meta property="og:title" content={`${preTitle}${title}`} />
            {description && <meta property="og:description" content={`${preTitle}${description}`} />}
            {image && (
                <>
                    {image.link && <meta property="og:image" content={image.link} />}
                    {image.width && <meta property="og:image:width" content={image.width.toString()} />}
                    {image.height && <meta property="og:image:height" content={image.height.toString()} />}
                </>
            )}
            {url && <meta property="og:url" content={url} />}
            <meta property="og:type" content="website" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="myvideoinvites_" />
            <meta name="twitter:creator" content="myvideoinvites_" />
            <meta name="twitter:title" content={`${preTitle}${title}`} />
            <meta name="twitter:description" content={`${preTitle}${description}`} />
            {image && image.link && <meta name="twitter:image" content={image.link} />}
            {canonical && <link rel="canonical" href={canonical} />}
            {prevUrl && <link rel="prev" href={prevUrl} />}
            {nextUrl && <link rel="next" href={nextUrl} />}
            {pixelId && <AddFbEvent pixelId={pixelId} />}
        </>
    );
}