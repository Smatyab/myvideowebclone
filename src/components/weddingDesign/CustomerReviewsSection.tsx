"use client"
import { useState } from 'react'
import { Box, NonDraggableImage, Span, Typography } from '@/components/ui-elements'
import { Star, Users, Check } from 'lucide-react'
import { weddingVideoConstant } from '@/app/limited-time-offer/constant'

export default function CustomerReviewsSection() {
  const reviews = weddingVideoConstant.customerReviews;
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <Box
      className="w-full relative py-3 sm:py-4 my-1 px-3 sm:px-6 md:px-8"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <Box className="max-w-8xl mx-auto flex flex-col items-center text-center gap-2 relative z-10">

        {/* Badge */}
        {/* <Box
          className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#FFEBD7] text-[#800020] text-xs sm:text-sm font-bold border border-[#D4AF37]/50 shadow-sm mb-1"
        >
          <Users className="w-3.5 h-3.5 text-[#800020]" />
          <span>20,000+ खुश ग्राहक</span>
        </Box> */}

        {/* Heading */}
        <Typography
          textSize="text-[24px] sm:text-[32px] md:text-[40px]"
          className="font-semibold  text-black max-w-3xl mx-auto px-2"
        >
          हमारे ग्राहक{" "}
          <Span className="px-1 inline-block mt-1 xs:mt-0 text-[#800020] ">
            क्या कहते हैं:
          </Span>
        </Typography>

        {/* Subtitle */}
        <Typography
          textSize="text-[13px] sm:text-[15px]"
          className="text-[#67001A]/80 max-w-2xl mx-auto leading-relaxed font-medium"
        >
          असली लोग, असली Reviews — जिनकी यादों को हमने खास बनाया।
        </Typography>

        {/* Reviews Grid */}
        <Box className="w-full grid grid-cols-1 md:grid-cols-3 gap-5 max-w-7xl mx-auto mt-6">
          {reviews.map((item, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <Box
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="w-full rounded-2xl p-5 sm:p-6 text-left border border-[#D4AF37]/50 bg-white transition-all duration-200 hover:-translate-y-1 group relative overflow-hidden flex flex-col gap-3.5 shadow-sm hover:shadow-md"
              >
                <span className="absolute top-2 right-6 text-5xl font-serif text-[#D4AF37]/20 pointer-events-none select-none">“</span>

                <Box className="flex items-center gap-4 relative z-10">
                  <Box className="relative shrink-0">
                    <NonDraggableImage
                      src={item.img}
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#D4AF37]"
                      alt={item.name}
                    />
                    <Box
                      className="absolute bottom-0 right-0 rounded-full bg-[#800020] text-[#FFD700] p-0.5 border border-[#D4AF37] flex items-center justify-center"
                    >
                      <Check className="w-2.5 h-2.5 text-[#FFD700]" />
                    </Box>
                  </Box>

                  <Box className="flex flex-col">
                    <Typography
                      textSize="text-[16px]"
                      className="font-extrabold text-[#4A0404] leading-tight mb-0.5"
                    >
                      {item.name}
                    </Typography>
                    <Typography
                      textSize="text-[11px]"
                      className="text-[#67001A]/70 font-semibold leading-none mb-1.5"
                    >
                      {item.location}
                    </Typography>

                    <Box className="flex items-center gap-0.5">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                      ))}
                    </Box>
                  </Box>
                </Box>

                <Typography
                  textSize="text-[13px] sm:text-[14px]"
                  className="text-[#4A0404] font-medium leading-relaxed relative z-10"
                >
                  {item.text}
                </Typography>

              </Box>
            );
          })}
        </Box>

      </Box>
    </Box>
  );
}
