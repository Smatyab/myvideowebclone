"use client"
import { Span, Typography, BR, Box } from '@/components/ui-elements'

export default function HeroSection() {
    return (
        <Box
            className="relative overflow-hidden py-5 sm:py-7 flex items-center px-4"
            style={{
                background:
                    "linear-gradient(180deg, hsl(350 100% 98%) 0%, hsl(340 80% 95%) 70%, #ffffff 100%)",
            }}
        >
            <Box className="max-w-6xl mx-auto text-center">

                <Typography
                    variant="h1"
                    textSize="text-[26px] sm:text-[34px] md:text-[44px] lg:text-[52px]"
                    className="font-bold text-[#1A1A1A] leading-tight tracking-tight text-balance"
                >
                    Make Memorable Invitation Video {" "}
                    <Span
                        className="block text_linear bg-clip-text text-transparent"
                        style={{
                            backgroundImage:
                                "linear-gradient(90deg, #f472b6, #f43f5e, #e11d48)",
                        }}
                    >
                        for Your Special Events
                    </Span>
                </Typography>

                <Typography
                    variant="p"
                    textSize="text-[14px] sm:text-[15px] md:text-[17px]"
                    className="mt-2.5 max-w-3xl mx-auto text-[#1A1A1A] leading-relaxed"
                >
                    Create unforgettable invites with our invitation video maker. Design personalized wedding, birthday, or celebration videos using your photos, music, and text in just minutes.
                </Typography>
            </Box>
        </Box>
    )
}
