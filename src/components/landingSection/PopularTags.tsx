"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Box, Span, Typography } from '@/components/ui-elements/index';
import { ICategoryHierarchy } from '@/interface/iCategory';

const TAG_COLOR_PALETTE = [
    '#43C29E', '#B088FF', '#FF5B8C', '#FFB800', '#FF5B5B', '#E065B0',
    '#FF7A45', '#5A8FBA', '#D276F2', '#7E7BD9',
] as const;

type TagRowItem = { name: string; color: string; href?: string };


const tagsRow1: TagRowItem[] = [
    { name: 'Wedding Invitation Video', color: '#43C29E' },
    { name: 'Engagement Invitation Video', color: '#B088FF' },
    { name: 'Birthday Invitation Video', color: '#FF5B8C' },
    { name: 'Baby Shower Invitation Video', color: '#FFB800' },
    { name: 'Naming Invitation Video', color: '#FF5B5B' },
    { name: 'Party Invitation Video', color: '#E065B0' },
    { name: 'Anniversary Invitation Video', color: '#FFB800' },
    { name: 'Half Sarees Invitation Video', color: '#FF7A45' },
    { name: 'Inauguration Invitation Video', color: '#5A8FBA' },
    { name: 'Puja Invitation Video', color: '#E065B0' },
    { name: 'Hindu Invitation Video', color: '#43C29E' },
    { name: 'Godh Bharai Video', color: '#B088FF' },
];

const tagsRow2: TagRowItem[] = [
    { name: 'Mundan Invitation Video', color: '#D276F2' },
    { name: 'Dhoti Invitation Video', color: '#7E7BD9' },
    { name: 'Thread Invitation Video', color: '#FF5B5B' },
    { name: 'Save The Date Video', color: '#FF5B5B' },
    { name: 'Haldi Invitation Video', color: '#FF5B5B' },
    { name: 'Mehndi Invitation Video', color: '#5A8FBA' },
    { name: 'Sangeet Invitation Video', color: '#43C29E' },
    { name: 'Sakharpuda Invitation Videos', color: '#D276F2' },
    { name: 'Muslim Invitation Video', color: '#FF5B8C' },
    { name: 'Dohale Jevan Video', color: '#FF5B8C' },
    { name: 'Seemantham Video', color: '#FF5B8C' },
];


const pillClassName =
    'group flex-shrink-0 px-7 py-3.5 rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.06)] border-[1.5px] transition-all duration-300 ease-out flex items-center space-x-2.5 mx-2.5 select-none bg-white border-transparent hover:border-[#FF5B5B] hover:scale-105';

const TagPill = ({
    name,
    color,
    href,
    onHover,
    onLeave,
}: {
    name: string;
    color: string;
    href?: string;
    onHover: () => void;
    onLeave: () => void;
}) => {
    const content = (
        <>
            <Span
                style={{ color }}
                className="text-[20px] font-bold leading-none transition-transform duration-300 group-hover:rotate-2"
            >
                #
            </Span>
            <Span className="text-[15px] font-semibold transition-all duration-300 group-hover:rotate-1">
                {name}
            </Span>
        </>
    );

    if (href) {
        return (
            <Link
                href={href}
                onMouseEnter={onHover}
                onMouseLeave={onLeave}
                className={pillClassName}
            >
                {content}
            </Link>
        );
    }

    return (
        <Box onMouseEnter={onHover} onMouseLeave={onLeave} className={pillClassName}>
            {content}
        </Box>
    );
};


interface PopularTagsProps {
    category_hierarchy?: ICategoryHierarchy;
}

const PopularTags: React.FC<PopularTagsProps> = ({ category_hierarchy }) => {
    const [pauseRow1, setPauseRow1] = useState(false);
    const [pauseRow2, setPauseRow2] = useState(false);

    const dynamicTags: TagRowItem[] = (category_hierarchy?.tags ?? []).flatMap(
        (tag, i) => {
            const name = (
                tag.category_name ||
                tag.name ||
                tag.category_title ||
                ""
            ).trim();
            if (!name) return [];
            const hrefRaw = (tag.url || tag.link || "").trim();
            const item: TagRowItem = {
                name,
                color:
                    tag.color || TAG_COLOR_PALETTE[i % TAG_COLOR_PALETTE.length],
                ...(hrefRaw ? { href: hrefRaw } : {}),
            };
            return [item];
        }
    );

    const isDynamicAvailable = dynamicTags.length > 0;
    const half = Math.ceil(dynamicTags.length / 2);

    const row1Data: TagRowItem[] = isDynamicAvailable
        ? dynamicTags.slice(0, half)
        : tagsRow1;

    const row2Data: TagRowItem[] = isDynamicAvailable
        ? dynamicTags.slice(half)
        : tagsRow2;

    return (
        <Box className="relative bg-linear-to-b from-white to-[#FFF9F8] pt-8 pb-10 overflow-hidden">

            {/* Header */}
            <Box className="text-center mb-5 px-4">
                <Typography
                    variant="h2"
                    textSize='text-[26px] md:text-[45px] lg:text-[40px]'
                    className="font-black tracking-tight flex flex-wrap justify-center items-center gap-x-3"
                >
                    <Span className="text-[#1A1A1A]">Our Most</Span>
                    <Span className="bg-linear-to-r from-pink-400 via-rose-500 to-rose-600 bg-clip-text text-transparent">
                        Popular
                    </Span>
                    <Span className="text-[#1A1A1A] italic">#</Span>
                </Typography>

                <Typography variant="p" className="mt-2 text-[#7C828A] font-medium">
                    Craft Unique Video Invitations That Capture Every Moment
                </Typography>
            </Box>

            {/* Sliding Tags */}
            <Box className="flex flex-col space-y-4">

                {/* Row 1 */}
                <Box className="flex overflow-hidden">
                    <Box
                        className="flex animate-scroll-left whitespace-nowrap py-3"
                        style={{ animationPlayState: pauseRow1 ? 'paused' : 'running' }}
                    >
                        {[...row1Data, ...row1Data, ...row1Data].map((tag, idx) => (
                            <TagPill
                                key={`r1-${idx}`}
                                name={tag.name}
                                color={tag.color}
                                href={tag.href}
                                onHover={() => setPauseRow1(true)}
                                onLeave={() => setPauseRow1(false)}
                            />
                        ))}
                    </Box>
                </Box>

                {/* Row 2 */}
                <Box className="flex overflow-hidden">
                    <Box
                        className="flex animate-scroll-right whitespace-nowrap py-3"
                        style={{ animationPlayState: pauseRow2 ? 'paused' : 'running' }}
                    >
                        {[...row2Data, ...row2Data, ...row2Data].map((tag, idx) => (
                            <TagPill
                                key={`r2-${idx}`}
                                name={tag.name}
                                color={tag.color}
                                href={tag.href}
                                onHover={() => setPauseRow2(true)}
                                onLeave={() => setPauseRow2(false)}
                            />
                        ))}
                    </Box>
                </Box>

            </Box>

            {/* Animations */}
            <style>{`
                @keyframes scroll-left {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                @keyframes scroll-right {
                    0% { transform: translateX(-50%); }
                    100% { transform: translateX(0); }
                }
                .animate-scroll-left {
                    animation: scroll-left 70s linear infinite;
                }
                .animate-scroll-right {
                    animation: scroll-right 70s linear infinite;
                }
            `}</style>
        </Box>
    );
};

export default PopularTags;