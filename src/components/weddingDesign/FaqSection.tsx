"use client"
import React, { useState } from 'react'
import { Box, Span, Typography } from '@/components/ui-elements'
import { HelpCircle, ChevronDown } from 'lucide-react'
import { weddingVideoConstant } from '@/app/limited-time-offer/constant'

export default function FaqSection() {
  const faqs = weddingVideoConstant.hindiFaqs;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <Box
      className="w-full relative py-8 px-4"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <Box className="max-w-7xl mx-auto flex flex-col items-center text-center gap-2 relative z-10">
        {/* <Box
          className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#FFEBD7] text-[#800020] text-xs sm:text-sm font-bold border border-[#D4AF37]/50 shadow-sm mb-1"
        >
          <HelpCircle className="w-3.5 h-3.5 text-[#800020]" />
          <Span>अक्सर पूछे जाने वाले सवाल</Span>
        </Box> */}

        <Typography
          textSize="text-[24px] sm:text-[32px] md:text-[40px]"
          className="font-semibold text-black max-w-3xl mx-auto px-2 mt-1"
        >
          आपके सवाल,{" "}
          <Span className="px-1 inline-block text-[#800020]">
            हमारे जवाब
          </Span>
        </Typography>

        <Box className="w-full max-w-3xl mx-auto flex flex-col gap-3 mt-4 text-left">
          {faqs.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <Box
                key={index}
                onClick={() => toggleIndex(index)}
                className="w-full rounded-2xl px-5 sm:px-7 py-4.5 border border-[#D4AF37]/50 bg-white transition-all duration-200 cursor-pointer relative overflow-hidden flex flex-col shadow-xs hover:shadow-sm"
              >
                <Box className="flex items-center justify-between gap-3 select-none">
                  <Typography
                    textSize="text-[15px] sm:text-[17px]"
                    className="font-bold text-[#4A0404] leading-snug"
                  >
                    {index + 1}. {item.question}
                  </Typography>
                  <ChevronDown
                    className="w-4 h-4 text-[#800020] transition-transform duration-200 shrink-0"
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)"
                    }}
                  />
                </Box>
                <Box
                  className="grid transition-all duration-200 ease-in-out overflow-hidden"
                  style={{
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    opacity: isOpen ? 1 : 0
                  }}
                >
                  <Box className="min-h-0">
                    <Typography
                      textSize="text-[13px] sm:text-[14px]"
                      className="text-[#800020] font-semibold leading-relaxed pt-3 border-t border-[#D4AF37]/30 mt-3"
                    >
                      {item.answer}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>

      </Box>
    </Box>
  );
}
