import React from 'react';
import { Eye, CreditCard, Share2, Download, Headphones, Languages, LayoutTemplate, BadgeDollarSign, LucideIcon } from 'lucide-react';
import { Box, Span, Typography } from '@/components/ui-elements/index';

const FeatureCard = ({ icon: Icon, title, desc }: { icon: LucideIcon; title: string; desc: string }) => (
    <Box className="w-full group bg-white rounded-2xl shadow-[0_10px_30px_rgba(15,23,42,0.06)] border border-[#ffe0da] p-5 md:p-7 flex flex-col gap-3 hover:shadow-[0_18px_45px_rgba(15,23,42,0.12)] hover:-translate-y-1 transition-all duration-300">

        <Box className="w-11 h-11 rounded-xl bg-[#FDE2E8] text-[#B8325E] flex items-center justify-center mb-1">
            <Icon size={22} strokeWidth={2.3} />
        </Box>

        <Typography
            variant="h3"
            textSize="text-[16px] md:text-[17px]"
            className="font-semibold text-[#111827]"
        >
            {title}
        </Typography>

        <Typography
            variant="p"
            textSize="text-[13px] md:text-[14px]"
            className="text-[#6b7280]"
        >
            {desc}
        </Typography>
    </Box>
);

const WhyUs: React.FC = () => {
    return (
        <Box className="bg-[#fdf7f5]">
            <Box
                className="py-6 px-4 sm:px-6 lg:px-8"
                style={{
                    background:
                        "linear-gradient(180deg, #ffffff 0%, hsl(350 100% 98%) 30%, hsl(340 80% 95%) 50%, hsl(350 100% 98%) 70%, #ffffff 100%)",
                }}
            >
                <Box className="max-w-6xl mx-auto">
                    <Box className="text-center mb-2">
                        <Typography
                            variant="h2"
                            textSize='text-[26px] md:text-[45px] lg:text-[40px]'
                            className="font-black text-[#1A1A1A]"
                        >
                            Why Choose
                            <Span className="ml-2 text_linear">
                                Myvideoinvites?
                            </Span>
                        </Typography>
                    </Box>

                    <Box className="mb-6 flex justify-center px-2">
                        <Typography
                            textSize="text-[14px] md:text-[16px]"
                            className="max-w-150 text-[#6B7280] text-center leading-relaxed"
                        >
                            Start making invitation videos today with Myvideoinvites!
                        </Typography>
                    </Box>

                    <Box className="grid grid-cols-2 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

                        <FeatureCard
                            icon={Languages}
                            title="Multi-Language Support"
                            desc="Easily make video invitations in any language."
                        />

                        <FeatureCard
                            icon={LayoutTemplate}
                            title="Multiple Templates"
                            desc="Choose from various templates when making invitation videos."
                        />

                        <FeatureCard
                            icon={Eye}
                            title="Real-Time Preview"
                            desc="Preview your online invitation video before finalizing."
                        />

                        <FeatureCard
                            icon={CreditCard}
                            title="Edit First, Pay Later"
                            desc="Create a video invite and pay only when you're satisfied."
                        />

                        <FeatureCard
                            icon={BadgeDollarSign}
                            title="Cost-Effective Pricing"
                            desc="Affordable pricing for high-quality video invitations."
                        />

                        <FeatureCard
                            icon={Download}
                            title="HD Download"
                            desc="Download your HD video invitation for top-quality sharing."
                        />

                        <FeatureCard
                            icon={Share2}
                            title="Quick Share"
                            desc="Instantly share your WhatsApp invite video or digital invite video."
                        />

                        <FeatureCard
                            icon={Headphones}
                            title="24/7 Support"
                            desc="Get assistance anytime while creating your video invitation."
                        />
                    </Box>

                </Box>
            </Box>
        </Box>
    );
};

export default WhyUs;