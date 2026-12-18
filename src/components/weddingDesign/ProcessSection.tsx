"use client"
import { Box, Span, Typography } from '@/components/ui-elements'
import { Image, FileText, Wand2 } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { weddingVideoConstant } from '@/app/limited-time-offer/constant'

const STEP_ICONS = [Image, FileText, Wand2, FaWhatsapp];

export default function ProcessSection() {
  const steps = weddingVideoConstant.processSteps;

  return (
    <Box
      className="w-full font-poppins relative py-6 px-3 sm:px-6 md:px-8 my-2"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <Box className="max-w-6xl mx-auto flex flex-col items-center text-center gap-2 relative z-10">

        {/* Heading */}
        <Typography
          textSize="text-[22px] sm:text-[30px] md:text-[38px]"
          className="font-semibold text-black tracking-tight leading-snug"
        >
          MyVideoInvites{" "}
          <Span className="inline-block text-[#800020]">
            कैसे काम करता है?
          </Span>
        </Typography>

        {/* Subtitle */}
        <Typography
          textSize="text-[13px] sm:text-[15px]"
          className="text-[#67001A]/80 font-medium max-w-xl leading-normal px-2 mb-2"
        >
          सिर्फ 4 आसान कदम — और आपकी शानदार Invitation Video तैयार।
        </Typography>

        {/* Unified Stepper Container */}
        <Box className="w-full bg-white border border-[#D4AF37]/50 rounded-3xl p-4 sm:p-8 shadow-sm">
          <Box className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative">
            {steps.map((item, index) => {
              const IconComponent = STEP_ICONS[index] || FileText;
              const isLastOdd = index === steps.length - 1 && steps.length % 2 !== 0;

              return (
                <Box
                  key={index}
                  className={`flex flex-col items-center text-center relative group z-10 ${isLastOdd ? "col-span-2 lg:col-span-1 max-w-[200px] sm:max-w-none mx-auto lg:mx-0" : ""
                    }`}
                >
                  <Box className="relative mb-2.5 flex items-center justify-center">
                    <Box className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FFEBD7] border-2 border-[#D4AF37]/80 flex items-center justify-center text-[#800020] shadow-xs group-hover:scale-105 transition-transform duration-200">
                      {index === 3 ? (
                        <FaWhatsapp className="w-8 h-8 sm:w-9 sm:h-9 text-[#0acc51]" />
                      ) : (
                        <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-[#800020]" />
                      )}
                    </Box>
                    <Span className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#800020] text-white text-[11px] sm:text-xs font-black flex items-center justify-center border border-[#D4AF37] shadow-xs">
                      {index + 1}
                    </Span>
                  </Box>

                  <Typography className="font-semibold text-[#800020] text-xs sm:text-base leading-snug mb-0.5">
                    {item.title}
                  </Typography>

                  <Typography className="text-black font-medium text-[11px] sm:text-xs leading-relaxed max-w-[190px]">
                    {item.desc}
                  </Typography>

                  {index !== steps.length - 1 && (
                    <Box className="hidden lg:block absolute top-7 -right-6 w-12 h-[2px] bg-[#D4AF37]/40 z-0 pointer-events-none" />
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>

      </Box>
    </Box>
  );
}
