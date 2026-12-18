"use client";
import { Box } from "@/components/ui-elements";

export default function WithReviewBanner() {
    return (
        <Box className="py-5 w-full bg-background">
            <Box className="max-w-7xl px-4 mx-auto">
                <Box className="relative w-full rounded-[2rem] overflow-hidden">

                    {/* Background Layers */}
                    <Box className="absolute inset-0 bg-[#d67582]" />
                    <Box
                        className="absolute inset-0 opacity-30"
                        style={{
                            background:
                                "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.4), transparent 50%)",
                        }}
                    />
                    <Box className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 -translate-y-1/3" />
                </Box>
            </Box>
        </Box>
    );
}
