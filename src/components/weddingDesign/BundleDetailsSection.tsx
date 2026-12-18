"use client"
import React from 'react'
import { Box, Span, Typography } from '@/components/ui-elements'
import { Sparkles, Download, Edit3, Music, Smartphone, ShieldCheck, Star, Gift } from 'lucide-react'
import { weddingVideoConstant } from '@/app/limited-time-offer/constant'
import { IOfferApiResponse } from '@/interface/pricePlan'

const ICON_MAP: Record<number, React.ElementType> = {
  0: Sparkles,
  1: Download,
  2: Edit3,
  3: Music,
  4: Smartphone,
  5: Smartphone,
  6: ShieldCheck,
  7: Star,
  8: Gift,
};

interface Props {
  data?: IOfferApiResponse;
}

export default function BundleDetailsSection({ data }: Props) {
  const items = weddingVideoConstant.bundleDetails;
  const symbol = data?.ipData?.symbol || '₹';
  const offerPriceStr = data?.offer?.offer_price || (data?.offer?.price ? `${symbol}${data.offer.price}` : '₹299');

  return (
    <Box
      className="w-full relative py-4 px-3 sm:px-6 md:px-8 my-1"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <Box className="max-w-6xl mx-auto flex flex-col items-center text-center gap-1.5 relative z-10">

        {/* Heading */}
        <Typography
          textSize="text-[22px] sm:text-[30px] md:text-[38px]"
          className="font-semibold text-black tracking-tight leading-snug"
        >
          {offerPriceStr} में आपको{" "}
          <Span className="inline-block text-[#800020]">
            क्या मिलेगा?
          </Span>
        </Typography>

        {/* Subtitle */}
        <Typography
          textSize="text-[12px] sm:text-[14px]"
          className="text-[#67001A]/80 font-medium max-w-xl leading-normal px-2 mb-2"
        >
          एक छोटी सी कीमत में वो सब कुछ जो आपकी शादी के डिजिटल कार्ड को बनाए यादगार।
        </Typography>

        {/* Horizontal Feature Cards Grid */}
        <Box className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 mt-2 text-left">
          {items.map((item, index) => {
            const IconComponent = ICON_MAP[index] || Sparkles;

            return (
              <Box
                key={index}
                className="w-full rounded-2xl p-4 text-left border border-[#D4AF37]/50 bg-white transition-all duration-200 hover:-translate-y-0.5 shadow-xs hover:shadow-md flex items-start gap-3.5 group"
              >
                {/* Icon Circle */}
                <Box className="w-11 h-11 rounded-full bg-[#FFEBD7] border border-[#D4AF37]/60 flex items-center justify-center text-[#800020] shrink-0 group-hover:scale-105 transition-transform duration-200 mt-0.5">
                  <IconComponent className="w-5 h-5 text-[#800020]" />
                </Box>

                {/* Text Content */}
                <Box className="flex flex-col gap-0.5 flex-1">
                  <Typography className="font-semibold text-[#4A0404] text-sm sm:text-base leading-snug">
                    {item.title}
                  </Typography>
                  <Typography className="text-gray-600 font-medium text-xs sm:text-[13px] leading-relaxed">
                    {item.desc}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>

      </Box>
    </Box>
  );
}
