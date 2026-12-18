import React from "react";
import { ALink, Box, Button, Span, Typography } from "@/components/ui-elements";
import { steps } from "@/components/landingSection/constant";

const Steps: React.FC = () => {
    return (
        <Box className="py-16 md:py-24 min-h-105 md:min-h-120 px-4 bg-[rgb(255_241_242)]">
            <Box className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
                <Box className="w-full md:w-1/2 text-center md:text-left">
                    <Typography
                        variant="h2"
                        textSize="text-[28px] md:text-[44px] font-[Playfair_Display]"
                        className="font-bold leading-tight text-[#1a1a1a] tracking-tight"
                    >
                        Create Your Video in <br />
                        <Span className="text_linear font-[Playfair_Display] font-bold">3 Simple Steps</Span>
                    </Typography>

                    <Typography className="text-gray-600 mt-4 text-[14px] md:text-[18px] leading-6 max-w-md">
                        No design skills needed. Our platform makes it incredibly
                        easy to create professional invitations in minutes.
                    </Typography>

                    {/* BUTTON */}
                    <Box className="flex flex-col md:flex-row gap-3 mt-6 justify-center md:justify-start">
                        <ALink href="/wedding-invitation-video">
                            <Button className="w-full md:w-auto flex items-center justify-center gap-2 px-5 py-4 rounded-full font-bold bg-black text-white text-[18px] hover:scale-105 transition">
                                👉 Create Now wedding template
                            </Button>
                        </ALink>
                    </Box>
                </Box>


                {/* RIGHT STEPS */}
                <Box className="w-full md:w-[50%] space-y-5 h-full">
                    {steps.map((step, index) => (
                        <Box key={step.title} className="flex items-start gap-4 bg-white p-5 rounded-xl shadow-sm h-full">
                            <Box
                                className={`w-14 h-14 flex items-center justify-center text-[24px] rounded-full ${step.numberBg} ${step.numberText} font-bold`}
                            >
                                {index + 1}
                            </Box>
                            <Box>
                                <Typography className="font-semibold text-[18px] font-[Playfair_Display] tracking-tight">
                                    {step.title}
                                </Typography>
                                <Typography className="text-gray-500 text-[14px]">
                                    {step.description}
                                </Typography>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

export default Steps;