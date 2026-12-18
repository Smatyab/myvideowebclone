"use client"
import { useState, useRef } from 'react'
import { FacebookEvent, facebookEvent } from '@/components/seo-meta/AddFbEvent'
import { Box, Button, Li, NonDraggableImage, Rating, Span, Typography, Ul } from '@/components/ui-elements'
import { IOfferApiResponse } from '@/interface/pricePlan'
import store from '@/redux/store'
import { Provider } from 'react-redux'
import { getPublicDomain } from '@/utils/utils'
import CustomHead from '@/components/seo-meta/CustomHead'
import { Minus, Plus, Sparkles, Star, Download, ArrowRight, CheckCircle2, Lock, Headphones, User, Bookmark, Send, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react'
import PurchaseModal from '@/components/common/PurchaseModal'
import {
    afterEffectsWeddingConstant,
    creatorBenefits,
    GALLERY_VIDEOS,
    creatorReviews,
    faqs,
    PricingPlan,
    FAQItem
} from '@/app/wib/wedding-invitation-bundle/constant'

interface Props {
    data: IOfferApiResponse
    version: number
    slug: string
}

export default function WeddingPage({
    data,
    version,
    slug
}: Props) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [modalData, setModalData] = useState<IOfferApiResponse>(data);
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const gallerySliderRef = useRef<HTMLDivElement | null>(null);

    const scrollGallery = (direction: 'left' | 'right') => {
        if (gallerySliderRef.current) {
            const scrollAmount = direction === 'left' ? -300 : 300;
            gallerySliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    const offerPrice = data?.offer?.offer_price || "₹499";
    const actualPrice = data?.offer?.actual_price || "₹4,999";

    const openModal = (customPlan?: PricingPlan) => {
        facebookEvent(FacebookEvent.PLAN_BUTTON);
        if (customPlan && data?.offer) {
            setModalData({
                ...data,
                offer: {
                    ...data.offer,
                    price: customPlan.price,
                    offer_price: customPlan.priceString,
                    actual_price: customPlan.actualPriceString,
                    package_name: customPlan.name,
                }
            });
        } else {
            setModalData(data);
        }
        setIsOpen(true);
    };

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        } else {
            openModal();
        }
    };

    return (
        <Provider store={store}>
            <CustomHead
                title={"Trending Wedding Invites in 10 Minutes - 500+ After Effects Templates Pack"}
                description="Create stunning 4K After Effects wedding invitation videos in 10 minutes. 50+ editable templates, Hindi fonts, music & step-by-step video tutorials included."
                url={`${getPublicDomain()}/wib/wedding-invitation-bundle`}
                canonical={`${getPublicDomain()}/wib/wedding-invitation-bundle`}
                pixelId={data?.pixel_id}
            />

            <Box className="w-full min-h-screen bg-[#FFFDF9] text-[#1E1E1E] font-sans antialiased selection:bg-[#7a1b24] selection:text-white">
                <section className="relative overflow-hidden pt-4 sm:pt-4 pb-12 sm:pb-16 px-4">
                    <Box className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-b from-[#FFEACC]/60 via-[#FFF4E5]/40 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />
                    <Box className="max-w-4xl mx-auto text-center flex flex-col items-center">
                        <Box className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#FFFDFC] px-4 py-1.5 mb-5">
                            <Typography className="text-xs sm:text-sm font-semibold tracking-wide text-[#6C121D]">
                                #1 After Effects Wedding Pack
                            </Typography>
                        </Box>

                        <Typography textSize="text-3xl sm:text-5xl lg:text-6xl" className=" font-extrabold text-[#3B2023] tracking-tight leading-[1.08] mb-5">
                            Trending Wedding Invites
                            <br />
                            in <Span className="text-[#8C1724]">10 Minutes</Span>
                        </Typography>

                        <Typography textSize='text-sm sm:text-lg' className=" text-[#4B4545] max-w-2xl mx-auto leading-relaxed mb-2">
                            Editing stunning 4K After Effects wedding invites in just 10 minutes. Get 500+ editable templates, Hindi fonts, music & step-by-step tutorials — perfect even for complete beginners.
                        </Typography>

                        <Box className="w-full max-w-3xl mx-auto my-4 sm:my-6 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-[#EADBCC] bg-black aspect-video relative">
                            <style>{`
                                .video-no-volume::-webkit-media-controls-mute-button,
                                .video-no-volume::-webkit-media-controls-volume-slider,
                                .video-no-volume::-webkit-media-controls-volume-control-container {
                                    display: none !important;
                                    -webkit-appearance: none !important;
                                }
                            `}</style>
                            <video
                                src={"https://media.myvideoinvites.com/mvi/assets/video/wib-1.mp4"}
                                className="w-full h-full object-cover select-none video-no-volume"
                                autoPlay
                                loop
                                muted
                                playsInline
                                controls
                                disablePictureInPicture
                                preload="metadata"
                                controlsList="nodownload"
                                onContextMenu={(e) => e.preventDefault()}
                            />
                        </Box>

                        <Box className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 mt-6 mb-3 text-md font-semibold text-[#6C121D]">
                            {afterEffectsWeddingConstant.heroBadges.map((badge, idx) => (
                                <Box key={idx} className="flex items-center gap-1.5">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#6C121D] shrink-0" />
                                    <Span>{badge.text}</Span>
                                </Box>
                            ))}
                        </Box>

                        <Box className="flex flex-col items-center gap-4">
                            <Button
                                onClick={() => openModal()}
                                className="bg-[#6C121D] hover:bg-[#7D1825] active:scale-[0.98] text-white font-semibold text-md px-8 sm:px-9 py-3.5 rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                            >
                                <Span>Get the Pack Now — Starting at {offerPrice}</Span>
                                <ArrowRight className="w-4 h-4" />
                            </Button>

                            <Box className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                                <Box className="flex items-center gap-0.5 text-amber-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                                    ))}
                                </Box>

                                <Span className="font-bold text-gray-900">4.9/5</Span>

                                <Span>1,200+ happy creators</Span>
                            </Box>
                        </Box>
                    </Box>
                </section>

                <section className="py-4 px-4 bg-[#FBF6EE] border-y border-[#EADBCC]">
                    <Box className="max-w-6xl mx-auto text-center">

                        {/* <Box className="flex items-center justify-center gap-2 mb-6">
                            <Box className="w-8 h-px bg-[#D4AF37]" />
                            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                            <Box className="w-8 h-px bg-[#D4AF37]" />
                        </Box> */}

                        {/* Heading */}
                        <Typography
                            textSize="text-xl sm:text-2xl lg:text-3xl"
                            className="font-semibold text-[#3B2023] tracking-tight mb-7 sm:mb-8"
                        >
                            Built for Creators Who Want to Deliver Premium Invites Faster
                        </Typography>

                        {/* Benefits */}
                        <Box className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 max-w-5xl mx-auto">
                            {creatorBenefits.map((b, idx) => {
                                const IconComp = b.icon;

                                return (
                                    <Box
                                        key={idx}
                                        className="bg-white px-4 py-4 sm:px-5 sm:py-5 rounded-xl border border-[#E8DCCB] flex items-center gap-4 text-left"
                                    >
                                        <Box className="w-10 h-10 shrink-0 rounded-lg bg-[#FFF1F2] flex items-center justify-center text-[#6C121D]">
                                            <IconComp className="w-5 h-5" />
                                        </Box>

                                        <Typography textSize='text-md sm:text-[18px]' className="text-[#3B2023] leading-relaxed">
                                            {b.description}
                                        </Typography>
                                    </Box>
                                );
                            })}
                        </Box>

                        <Typography className="max-w-2xl mx-auto mt-8 sm:mt-9 text-sm sm:text-base font-semibold text-[#3B2023] leading-relaxed">
                            This pack gives you the tools to create, customise and deliver
                            premium wedding invites faster.
                        </Typography>

                        <Box className="mt-5">
                            <Button
                                onClick={() => openModal()}
                                className="bg-[#6C121D] hover:bg-[#7D1825] text-white font-semibold text-md px-7 py-3.5 rounded-xl transition-all cursor-pointer inline-flex items-center gap-2"
                            >
                                <Span>See Everything Included</Span>
                                <ArrowRight className="w-4 h-4" />
                            </Button>
                        </Box>

                    </Box>
                </section>

                <section className="py-9 px-4 bg-[#FFFDF9]">
                    <Box className="max-w-[760px] mx-auto">
                        <Box className="text-center mb-4">
                            <Box className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#FFFDFC] px-4 py-1.5 mb-4">
                                <Sparkles className="w-3.5 h-3.5 text-[#6C121D]" />
                                <Span className="text-xs sm:text-sm font-semibold tracking-wide text-[#6C121D]">
                                    Complete After Effects Wedding Bundle
                                </Span>
                            </Box>

                            <Typography
                                variant="h2"
                                className="text-3xl sm:text-4xl font-semibold text-[#3B2023]"
                            >
                                Everything You Need in One Pack
                            </Typography>
                        </Box>

                        <Box className="bg-white rounded-[20px] border border-[#E8D9C5] p-5 sm:p-[26px_22px] mt-[26px] shadow-xs text-left">
                            <Box className="bg-[#6C121D] text-white py-3.5 px-6 rounded-2xl text-center mb-6 shadow-xs">
                                <Typography className="font-semibold text-base sm:text-lg tracking-wide text-white">
                                    500+ Premium Video Invitation Templates
                                </Typography>
                            </Box>

                            <Box className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-left">
                                <Box className="flex flex-col gap-4">
                                    <Box className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-5 h-5 text-[#6C121D] shrink-0 mt-0.5" />
                                        <Typography className="text-sm sm:text-[15px] leading-snug text-[#3B2023]">
                                            <Span className="font-bold text-[#1F2937]">AI 3D Wedding Invites</Span> <Span className="text-gray-600">— 2026&apos;s most trending style, clients get impressed instantly</Span>
                                        </Typography>
                                    </Box>

                                    <Box className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-5 h-5 text-[#6C121D] shrink-0 mt-0.5" />
                                        <Typography className="text-sm sm:text-[15px] leading-snug text-[#3B2023]">
                                            <Span className="font-bold text-[#1F2937]">Caricature Style Invites</Span> <Span className="text-gray-600">— unique &amp; personalised, charge more per order</Span>
                                        </Typography>
                                    </Box>

                                    <Box className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-5 h-5 text-[#6C121D] shrink-0 mt-0.5" />
                                        <Typography className="text-sm sm:text-[15px] leading-snug text-[#3B2023]">
                                            <Span className="font-bold text-[#1F2937]">Birthday, Baby Shower &amp; House Warming</Span> <Span className="text-gray-600">— extra income all year round</Span>
                                        </Typography>
                                    </Box>
                                </Box>

                                <Box className="flex flex-col gap-4">
                                    <Box className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-5 h-5 text-[#6C121D] shrink-0 mt-0.5" />
                                        <Typography className="text-sm sm:text-[15px] leading-snug text-[#3B2023]">
                                            <Span className="font-bold text-[#1F2937]">3D Motion &amp; 2D Styles</Span> <Span className="text-gray-600">— options for every client budget</Span>
                                        </Typography>
                                    </Box>

                                    <Box className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-5 h-5 text-[#6C121D] shrink-0 mt-0.5" />
                                        <Typography className="text-sm sm:text-[15px] leading-snug text-[#3B2023]">
                                            <Span className="font-bold text-[#1F2937]">Wedding, Haldi, Mehndi, Engagement, Sangeet, Reception</Span> <Span className="text-gray-600">— one pack, the whole function covered</Span>
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>

                            {/* Works On Section */}
                            <Box className="mt-7 text-left">
                                <Typography className="text-[12px] font-bold text-[#A07020] uppercase tracking-wider mb-2.5">
                                    WORKS ON
                                </Typography>

                                <Box className="flex flex-wrap gap-2.5">
                                    <Box className="inline-flex items-center gap-2 bg-[#FBF3EA] px-3.5 py-1.5 rounded-full">
                                        <Box className="w-[22px] h-[22px] rounded-[6px] bg-[#00C4CC] text-white flex items-center justify-center font-black text-[10px] leading-none">
                                            Ca
                                        </Box>
                                        <Span className="text-[13px] font-semibold text-[#2D2522]">
                                            Canva
                                        </Span>
                                    </Box>

                                    <Box className="inline-flex items-center gap-2 bg-[#FBF3EA] px-3.5 py-1.5 rounded-full">
                                        <Box className="w-[22px] h-[22px] rounded-[6px] bg-[#6342EC] text-white flex items-center justify-center font-black text-[10px] leading-none">
                                            Pr
                                        </Box>
                                        <Span className="text-[13px] font-semibold text-[#2D2522]">
                                            Premiere Pro
                                        </Span>
                                    </Box>

                                    <Box className="inline-flex items-center gap-2 bg-[#FBF3EA] px-3.5 py-1.5 rounded-full">
                                        <Box className="w-[22px] h-[22px] rounded-[6px] bg-[#C692FF] text-[#4A148C] flex items-center justify-center font-black text-[10px] leading-none">
                                            Ae
                                        </Box>
                                        <Span className="text-[13px] font-semibold text-[#2D2522]">
                                            After Effects
                                        </Span>
                                    </Box>

                                    <Box className="inline-flex items-center gap-2 bg-[#FBF3EA] px-3.5 py-1.5 rounded-full">
                                        <Box className="w-[22px] h-[22px] rounded-[6px] bg-[#220743] text-white flex items-center justify-center font-black text-[10px] leading-none">
                                            Am
                                        </Box>
                                        <Span className="text-[13px] font-semibold text-[#2D2522]">
                                            Alight Motion
                                        </Span>
                                    </Box>
                                </Box>
                            </Box>

                            <Box className="mt-6 p-5 sm:p-6 rounded-[18px] bg-[#FFF6F0] border border-dashed border-[#DDB668] text-left">
                                <Typography className="font-extrabold text-[15px] sm:text-[16px] text-[#6C121D] mb-4 tracking-tight">
                                    Bonus Items Included
                                </Typography>

                                <Box className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                                    <Box className="flex items-center gap-3 bg-white px-3.5 py-3 rounded-[10px] border border-[#F3E7DC]/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                                        <svg className="w-4 h-4 text-[#A67C1E] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                            <rect width="18" height="18" x="3" y="3" rx="2" />
                                            <path d="M9 3v18" />
                                        </svg>
                                        <Typography className="text-[13px] text-[#2B2321] font-medium leading-snug">
                                            30+ Wedding highlight, cinematic teaser &amp; reels — project files
                                        </Typography>
                                    </Box>

                                    <Box className="flex items-center gap-3 bg-white px-3.5 py-3 rounded-[10px] border border-[#F3E7DC]/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                                        <svg className="w-4 h-4 text-[#A67C1E] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                            <rect width="18" height="18" x="3" y="3" rx="2" />
                                            <path d="M3 9h18" />
                                        </svg>
                                        <Typography className="text-[13px] text-[#2B2321] font-medium leading-snug">
                                            2,000+ latest album designing PSDs (12×36, 12×18)
                                        </Typography>
                                    </Box>

                                    <Box className="flex items-center gap-3 bg-white px-3.5 py-3 rounded-[10px] border border-[#F3E7DC]/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                                        <User className="w-4 h-4 text-[#A67C1E] shrink-0" strokeWidth={1.6} />
                                        <Typography className="text-[13px] text-[#2B2321] font-medium leading-snug">
                                            400+ Caricature PNGs
                                        </Typography>
                                    </Box>

                                    <Box className="flex items-center gap-3 bg-white px-3.5 py-3 rounded-[10px] border border-[#F3E7DC]/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                                        <Bookmark className="w-4 h-4 text-[#A67C1E] shrink-0" strokeWidth={1.6} />
                                        <Typography className="text-[13px] text-[#2B2321] font-medium leading-snug">
                                            Client Getting Guide
                                        </Typography>
                                    </Box>

                                    <Box className="flex items-center gap-3 bg-white px-3.5 py-3 rounded-[10px] border border-[#F3E7DC]/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                                        <CheckCircle2 className="w-4 h-4 text-[#A67C1E] shrink-0" strokeWidth={1.6} />
                                        <Typography className="text-[13px] text-[#2B2321] font-medium leading-snug">
                                            Step-by-step Tutorials
                                        </Typography>
                                    </Box>

                                    <Box className="flex items-center gap-3 bg-white px-3.5 py-3 rounded-[10px] border border-[#F3E7DC]/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                                        <Send className="w-4 h-4 text-[#A67C1E] shrink-0" strokeWidth={1.6} />
                                        <Typography className="text-[13px] text-[#2B2321] font-medium leading-snug">
                                            Lifetime Access + WhatsApp Support
                                        </Typography>
                                    </Box>
                                </Box>

                                {/* Extra Bonuses */}
                                {/* <Box className="mt-5">
                                    <Typography className="text-[11px] font-bold text-[#A07020] uppercase tracking-wider mb-2.5">
                                        EXTRA BONUSES
                                    </Typography>

                                    <Box className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <Box className="relative flex items-center gap-3 rounded-[12px] border border-[#B8860B] bg-[#FFFBF7] p-3 sm:p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden">
                                            <Span className="absolute top-0 right-0 rounded-bl-[6px] bg-[#16A34A] px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-white uppercase">
                                                FREE
                                            </Span>

                                            <Box className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#A67420] text-lg font-black text-white">
                                                Cp
                                            </Box>

                                            <Box className="min-w-0 pr-8">
                                                <Typography className="text-[14px] font-bold leading-tight text-[#1E1917]">
                                                    Canva Pro
                                                </Typography>

                                                <Typography className="mt-0.5 text-[11.5px] text-[#786E6A]">
                                                    1 Year FREE — Worth ₹3,999
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Box className="flex items-center gap-3 rounded-[12px] border border-[#EFE5DB] bg-white p-3 sm:p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                                            <Box className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#F7EFE6] text-lg font-black text-[#6C121D]">
                                                Ai
                                            </Box>

                                            <Box className="min-w-0">
                                                <Typography className="text-[14px] font-bold leading-tight text-[#1E1917]">
                                                    Adobe zip files
                                                </Typography>

                                                <Typography className="mt-0.5 text-[11.5px] text-[#786E6A]">
                                                    PR, AE, PS (2026, Windows)
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Box>
                                </Box> */}
                            </Box>
                        </Box>
                    </Box>
                </section>

                <section className="py-5 sm:py-7 px-1 sm:px-4 bg-[#FDF8F0] border-y border-[#EADBCC] relative">
                    <Box className="w-full max-w-[1500px] mx-auto text-center">
                        <Typography textSize='text-2xl sm:text-3xl lg:text-4xl' className="font-bold text-[#3B2023] mb-1.5">
                            See the Templates in Action
                        </Typography>
                        <Typography textSize='text-sm sm:text-base' className="text-gray-600 max-w-xl mx-auto mb-4 sm:mb-5 leading-relaxed">
                            Real previews of the 500+ templates included in the pack
                        </Typography>

                        {/* Slider Container with Left & Right Arrows placed outside the video cards */}
                        <Box className="relative group px-3 sm:px-12 md:px-14">
                            {/* Left Navigation Arrow Button */}
                            <Button
                                onClick={() => scrollGallery('left')}
                                aria-label="Scroll left"
                                className="hidden sm:flex absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 z-20 w-10 sm:w-11 h-10 sm:h-11 rounded-full bg-white hover:bg-[#FFFDF9] text-[#6C121D] border border-[#E8DCCB] shadow-xl items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                            >
                                <ChevronLeft className="w-5 sm:w-6 h-5 sm:h-6" />
                            </Button>

                            {/* Right Navigation Arrow Button */}
                            <Button
                                onClick={() => scrollGallery('right')}
                                aria-label="Scroll right"
                                className="hidden sm:flex absolute right-0 sm:right-1 top-1/2 -translate-y-1/2 z-20 w-10 sm:w-11 h-10 sm:h-11 rounded-full bg-white hover:bg-[#FFFDF9] text-[#6C121D] border border-[#E8DCCB] shadow-xl items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                            >
                                <ChevronRight className="w-5 sm:w-6 h-5 sm:h-6" />
                            </Button>

                            {/* Horizontal Scroll Track */}
                            <Box
                                ref={gallerySliderRef}
                                className="flex gap-3.5 sm:gap-5 overflow-x-auto scroll-smooth py-2 px-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                                style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                            >
                                {GALLERY_VIDEOS.map((videoUrl, idx) => (
                                    <Box
                                        key={idx}
                                        onClick={() => openModal()}
                                        className="group/card relative flex flex-col rounded-2xl overflow-hidden cursor-pointer bg-white border border-[#E8DCCB] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-[210px] sm:w-[250px] shrink-0"
                                        style={{ scrollSnapAlign: 'start' }}
                                    >
                                        <Box className="relative aspect-[9/16] overflow-hidden bg-black">
                                            <video
                                                src={videoUrl}
                                                className="absolute inset-0 w-full h-full object-cover"
                                                muted
                                                loop
                                                playsInline
                                                autoPlay
                                                preload="metadata"
                                            />
                                        </Box>

                                        <Box className="p-2.5 sm:p-3 bg-white">
                                            <Button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    openModal();
                                                }}
                                                className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#6C121D] hover:bg-[#831825] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-xs transition-all cursor-pointer"
                                            >
                                                <ShoppingBag className="w-4 h-4 text-[#FFDF80]" />
                                                <Span>Get Now</Span>
                                            </Button>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    </Box>
                </section>

                <section className="py-8 px-4 bg-[#FBF6EE]">
                    <Box className="max-w-4xl mx-auto text-center">
                        <Typography
                            textSize="text-2xl sm:text-3xl lg:text-4xl"
                            className="font-bold text-[#3B2023] tracking-tight mb-7 sm:mb-8"
                        >
                            Real Creators Are Already Earning
                        </Typography>

                        <Box className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 max-w-[760px] mx-auto text-left">
                            {creatorReviews.map((r, idx) => (
                                <Box
                                    key={idx}
                                    className="bg-[#EAF7EE] border border-[#C7E7D2] rounded-xl px-4 py-3.5 sm:px-4.5 sm:py-4"
                                >
                                    <Box className="flex items-center justify-between gap-2 mb-2.5">
                                        <Box className="inline-flex items-center gap-1 bg-[#16A34A] text-white px-2 py-1 rounded-full text-[12px] font-bold leading-none">
                                            <Span>✓</Span>
                                            <Span>Verified Buyer</Span>
                                        </Box>

                                        <Span className="text-[12px] text-[#789084] font-medium">
                                            {r.time || "10:24 AM"}
                                        </Span>
                                    </Box>

                                    <Box className="text-center px-1">
                                        <Typography className="text-[14px] font-bold text-[#241D1E] leading-tight mb-1.5">
                                            {r.name}
                                        </Typography>

                                        <Typography className="text-[13px] text-[#383333] leading-relaxed">
                                            {r.review}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Box>

                        <Box className="mt-7 sm:mt-8 max-w-[520px] mx-auto bg-white border border-[#E8D9C5] rounded-xl px-5 sm:px-6 py-4 sm:py-4.5 text-center">
                            <Typography className="text-sm sm:text-[18px] text-[#3B2023] leading-relaxed">
                                Join{" "}
                                <Span className="font-extrabold text-[#7D1825]">
                                    10,000+
                                </Span>{" "}
                                creators who are delivering premium invites and earning{" "}
                                <Span className="font-semibold text-[#3B2023]">
                                    ₹2,000 – ₹5,000
                                </Span>{" "}
                                per client.
                            </Typography>
                        </Box>

                    </Box>
                </section>

                {/* <section id="pricing-plans-section" className="py-16 px-4 bg-[#FFFDF9]">
                    <Box className="max-w-5xl mx-auto text-center">
                        <Box className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6C121D] uppercase tracking-wider mb-2">
                            <Sparkles className="w-4 h-4" />
                            <Span>Pricing Options</Span>
                        </Box>
                        <Typography variant="h2" className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-3">
                            Choose Your Plan
                        </Typography>
                        <Typography className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto mb-12">
                            One-time payment • Lifetime access • Instant download link via Email & WhatsApp
                        </Typography>

                        <Box className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left items-stretch">
                            {pricingPlans.map((plan) => {
                                const isPopular = plan.popular;
                                return (
                                    <Box
                                        key={plan.id}
                                        className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${isPopular
                                            ? 'bg-white border-2 border-[#6C121D] shadow-2xl shadow-[#6C121D]/20 scale-100 md:-translate-y-2 z-10'
                                            : 'bg-[#FFFDF9] border border-[#E5DAC7] shadow-md hover:shadow-lg'
                                            }`}
                                    >
                                        {plan.badge && (
                                            <Box className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#6C121D] text-[#FFDF80] text-[11px] font-extrabold px-4 py-1 rounded-full uppercase tracking-wider shadow-md whitespace-nowrap">
                                                {plan.badge}
                                            </Box>
                                        )}

                                        <Box>
                                            <Typography className="text-lg font-bold text-gray-900 mb-2">
                                                {plan.name}
                                            </Typography>

                                            <Box className="flex items-baseline gap-2 mb-6">
                                                <Typography className="text-3xl sm:text-4xl font-black text-gray-900">
                                                    {plan.priceString}
                                                </Typography>
                                                <Typography className="text-sm text-gray-400 line-through font-medium">
                                                    {plan.actualPriceString}
                                                </Typography>
                                            </Box>

                                            <Box className="h-px bg-gray-200 w-full mb-6" />

                                            <Ul className="space-y-3 mb-8">
                                                {plan.features.map((f, i) => (
                                                    <Li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                                                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPopular ? 'text-[#6C121D]' : 'text-emerald-600'}`} />
                                                        <Span>{f}</Span>
                                                    </Li>
                                                ))}
                                            </Ul>
                                        </Box>

                                        <Button
                                            onClick={() => openModal(plan)}
                                            className={`w-full py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${isPopular
                                                ? 'bg-[#6C121D] hover:bg-[#851825] text-white shadow-lg shadow-[#6C121D]/25'
                                                : 'bg-[#FAF0E6] hover:bg-[#F5E0D0] text-[#6C121D] border border-[#E5DAC7]'
                                                }`}
                                        >
                                            <Span>{plan.btnText}</Span>
                                            <ArrowRight className="w-4 h-4" />
                                        </Button>
                                    </Box>
                                );
                            })}
                        </Box>

                        <Box className="mt-10 p-4 rounded-2xl bg-[#FFF9F0] border border-[#ECCFA6] max-w-2xl mx-auto flex items-center justify-center gap-3">
                            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
                            <Typography className="text-xs sm:text-sm font-semibold text-gray-800 text-left">
                                100% Satisfaction Guarantee • Instant File Access on Email & WhatsApp • Safe & Encrypted Checkout
                            </Typography>
                        </Box>
                    </Box>
                </section> */}

                <section className="py-12 sm:py-14 px-4 bg-[#FBF6EE] border-y border-[#EADBCC]">
                    <Box className="max-w-3xl mx-auto">

                        {/* Header */}
                        <Box className="text-center mb-8 sm:mb-9">
                            {/* <Box className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#FFFDFC] px-4 py-1.5 mb-4">
                                <HelpCircle className="w-3.5 h-3.5 text-[#6C121D]" />
                                <Span className="text-xs sm:text-sm font-semibold tracking-wide text-[#6C121D]">
                                    Got Questions?
                                </Span>
                            </Box> */}

                            <Typography
                                variant="h2"
                                className="text-2xl sm:text-3xl font-bold text-[#3B2023] tracking-tight mb-2"
                            >
                                Frequently Asked Questions
                            </Typography>

                            <Typography className="text-sm text-gray-600 leading-relaxed">
                                Everything you need to know about the After Effects Wedding Pack.
                            </Typography>
                        </Box>

                        {/* FAQ List */}
                        <Box className="bg-white border border-[#E8DCCB] rounded-xl overflow-hidden">
                            {faqs.map((item: FAQItem, index: number) => {
                                const isItemOpen = openIndex === index;

                                return (
                                    <Box
                                        key={index}
                                        onClick={() => setOpenIndex(isItemOpen ? null : index)}
                                        className={`px-4 sm:px-5 py-4 cursor-pointer transition-colors duration-200 ${index !== faqs.length - 1
                                            ? 'border-b border-[#EEE5DA]'
                                            : ''
                                            } ${isItemOpen ? 'bg-[#FFFDFC]' : 'bg-white hover:bg-[#FFFCF9]'}`}
                                    >
                                        <Box className="flex items-center justify-between gap-4">
                                            <Typography
                                                className={`text-sm sm:text-[15px] leading-relaxed ${isItemOpen
                                                    ? 'font-semibold text-[#6C121D]'
                                                    : 'font-medium text-[#2F2928]'
                                                    }`}
                                            >
                                                {item.question}
                                            </Typography>

                                            <Box
                                                className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center transition-all duration-200 ${isItemOpen
                                                    ? 'bg-[#6C121D] text-white'
                                                    : 'bg-[#F8F1EA] text-[#6C121D]'
                                                    }`}
                                            >
                                                {isItemOpen ? (
                                                    <Minus className="w-3.5 h-3.5" />
                                                ) : (
                                                    <Plus className="w-3.5 h-3.5" />
                                                )}
                                            </Box>
                                        </Box>

                                        {/* Answer */}
                                        <Box
                                            className={`grid transition-all duration-300 ${isItemOpen
                                                ? 'grid-rows-[1fr] opacity-100 mt-3'
                                                : 'grid-rows-[0fr] opacity-0'
                                                }`}
                                        >
                                            <Box className="overflow-hidden">
                                                <Typography className="text-sm text-gray-600 leading-relaxed pr-8">
                                                    {item.answer}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Box>
                                );
                            })}
                        </Box>

                    </Box>
                </section>

                <section className="py-10 sm:py-12 px-4 bg-[#6C121D] text-white text-center">
                    <Box className="max-w-3xl mx-auto flex flex-col items-center pb-10">

                        <Typography
                            textSize="text-2xl sm:text-4xl"
                            className=" font-bold tracking-tight text-white mb-2.5"
                        >
                            Start Delivering Premium Invites Today
                        </Typography>

                        <Typography className="text-sm sm:text-base text-white/75 max-w-xl mx-auto leading-relaxed mb-5">
                            Join 10,000+ creators saving time and earning more with ready-made After Effects templates.
                        </Typography>

                        <Button
                            onClick={() => openModal()}
                            className="bg-white hover:bg-[#FFF8F5] active:scale-[0.98] text-[#6C121D] font-bold text-lg px-7 sm:px-8 py-3.5 rounded-xl transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                        >
                            <Span>Get Instant Access — {offerPrice}</Span>
                            <ArrowRight className="w-4 h-4" />
                        </Button>

                        {/* Trust Points */}
                        <Box className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-6 text-xs sm:text-sm text-white/75">
                            <Box className="flex items-center gap-1.5">
                                <Lock className="w-3.5 h-3.5 text-[#FFDF80]" />
                                <Span>Secure Checkout</Span>
                            </Box>

                            <Box className="flex items-center gap-1.5">
                                <Download className="w-3.5 h-3.5 text-[#FFDF80]" />
                                <Span>Instant Download</Span>
                            </Box>

                            <Box className="flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5 text-[#FFDF80]" />
                                <Span>Lifetime Access</Span>
                            </Box>

                            <Box className="flex items-center gap-1.5">
                                <Headphones className="w-3.5 h-3.5 text-[#FFDF80]" />
                                <Span>Dedicated Support</Span>
                            </Box>
                        </Box>

                    </Box>
                </section>


                <Box className="fixed bottom-0 left-0 right-0 bg-[#FFFDF9]/95 backdrop-blur-md py-3 px-4 z-50 md:hidden border-t border-[#E8DCCB] shadow-[0_-4px_20px_rgba(0,0,0,0.1)] flex items-center justify-between gap-3">
                    <Box className="flex flex-col">
                        <Typography className="text-[10px] uppercase font-bold text-gray-500">Special Offer</Typography>
                        <Box className="flex items-baseline gap-1.5">
                            <Typography className="text-xl font-black text-[#6C121D]">
                                {offerPrice}
                            </Typography>
                            <Typography className="text-xs text-gray-400 line-through">
                                {actualPrice}
                            </Typography>
                        </Box>
                    </Box>

                    <Button
                        onClick={() => openModal()}
                        className="flex-1 bg-[#6C121D] active:scale-95 text-white font-bold text-sm py-3 rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                        <Span>Get Templates</Span>
                        <ArrowRight className="w-4 h-4" />
                    </Button>
                </Box>

                <PurchaseModal
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                    data={modalData}
                    listenToGlobalEvent={true}
                    buttonText="Get Now"
                />
            </Box>
        </Provider>
    );
}
