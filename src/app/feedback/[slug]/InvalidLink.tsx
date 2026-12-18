import { ALink, Box, NonDraggableImage, Span, Typography } from "@/components/ui-elements";
import { handleClickWhatsapp } from "@/utils/utils";
import { Phone, X } from "lucide-react";

export default function InvalidLink() {
    return (
        <Box
            className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden"
            style={{
                background: 'radial-gradient(ellipse at 50% 0%, #fff1f2 0%, #fdf2f8 35%, #fff7ed 70%, #ffffff 100%)',
                minHeight: '100vh'
            }}
        >
            <Box className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-rose-200/35 rounded-full blur-[100px] pointer-events-none" />
            <Box className="absolute bottom-[-60px] right-[-60px] w-[320px] h-[320px] bg-pink-100/40 rounded-full blur-[80px] pointer-events-none" />

            <Box
                className="w-full rounded-[28px] bg-white border border-rose-100/80 shadow-[0_20px_50px_-15px_rgba(225,29,72,0.12)] text-center animate-fade-in relative z-10 overflow-hidden"
                style={{
                    maxWidth: '440px',
                }}
            >
                <Box className="h-1.5 w-full bg_linear" />

                <Box className="p-8 sm:p-10">
                    <ALink href="/" className="inline-flex items-center justify-center cursor-pointer mb-6 hover:opacity-90 transition-opacity">
                        <NonDraggableImage
                            src="/logo/logoo.svg"
                            alt="MyVideoInvites"
                            className="h-10 w-auto"
                            height={333}
                            width={291}
                        />
                        <NonDraggableImage
                            src="/logo/name.svg"
                            alt="MyVideoInvites"
                            className="h-7 w-auto mt-1 -ml-1"
                            width={300}
                            height={80}
                        />
                    </ALink>

                    <Box className="mx-auto w-16 h-16 mb-4 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 shadow-xs">
                        <X size={30} strokeWidth={2.5} />
                    </Box>

                    <Typography textSize="text-[24px] sm:text-[26px]" className="font-bold text-slate-900 mb-2">
                        Invalid Link
                    </Typography>
                    <Typography textSize="text-[14px]" className="text-slate-500 mb-6">
                        This feedback link is expired or invalid. Please contact support if you need assistance.
                    </Typography>

                    <Box className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-rose-50/60 border border-rose-100 text-slate-700 text-sm">
                        <Phone className="text-rose-500" size={15} />
                        <ALink
                            href={handleClickWhatsapp()}
                            className="text-rose-600 font-semibold cursor-pointer hidden sm:inline hover:underline"
                            rel="nofollow"
                            target="_blank">
                            +91 92745 78205
                        </ALink>
                        <ALink
                            href="tel:+919274578205"
                            className="text-rose-600 font-semibold cursor-pointer inline sm:hidden hover:underline"
                            rel="nofollow"
                            target="_blank">
                            +91 92745 78205
                        </ALink>
                    </Box>
                </Box>
            </Box>

            <Typography textSize='text-[12px]' className="uppercase tracking-[0.12em] text-slate-400 font-semibold mt-6 relative z-10">
                Crafted with love ❤️ by MyVideoInvites
            </Typography>
        </Box>
    );
}
