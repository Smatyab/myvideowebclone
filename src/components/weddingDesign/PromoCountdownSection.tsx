"use client";
import { Box,Button,Span,Typography } from "@/components/ui-elements";
import { Flame,Rocket } from "lucide-react";

import { IOfferApiResponse } from "@/interface/pricePlan";
import { useSharedCountdownTimer } from "@/utils/useCountdown";

interface Props {
  data?: IOfferApiResponse;
}

export default function PromoCountdownSection({ data }: Props) {
  const timeLeft = useSharedCountdownTimer();
  const symbol = data?.ipData?.symbol || '₹';
  const offerPriceStr = data?.offer?.offer_price || (data?.offer?.price ? `${symbol}${data.offer.price}` : '₹299');
  const actualPriceStr = data?.offer?.actual_price || '₹999';

  const padZero = (num: number) => String(num).padStart(2, "0");

  return (
    <Box
      className="w-full max-w-5xl mx-auto my-8 px-3 sm:px-6 relative z-10"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <Box
        className="w-full rounded-3xl py-8 px-4 sm:px-10 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-2xl border-2 border-[#D4AF37]/80"
        style={{
          background: "linear-gradient(145deg, #7A001E 0%, #580012 50%, #3D0303 100%)",
        }}
      >
        <Typography
          className="text-[24px] xs:text-[28px] sm:text-[36px] md:text-[42px] font-extrabold text-white tracking-tight leading-[1.25] mt-2 relative z-10 drop-shadow-md"
        >
          यह Offer{" "}
          <Span className="text-[#FFD700] font-black drop-shadow-lg">
            जल्द खत्म हो जाएगा
          </Span>
        </Typography>

        <Typography
          textSize="text-[14px] sm:text-[16px]"
          className="text-amber-100/90 max-w-xl leading-relaxed mt-2.5 px-2 relative z-10 font-medium"
        >
          <Span className="line-through text-white/60 font-semibold">{actualPriceStr}</Span> का Premium Videos आज सिर्फ{" "}
          <Span className="text-[#FFD700] font-extrabold text-[16px] sm:text-[18px] drop-shadow-sm">{offerPriceStr}</Span> में — सीमित समय का विशेष डिस्काउंट।
        </Typography>

        <Box className="flex items-center justify-center gap-2.5 sm:gap-4 mt-6 w-full max-w-md relative z-10">
          <Box className="flex flex-col items-center flex-1 max-w-[85px] sm:max-w-[100px]">
            <Box className="w-full aspect-square rounded-2xl flex flex-col items-center justify-center bg-gradient-to-b from-[#FFFDF8] via-[#FFEBD7] to-[#FAD6A5] border-2 border-[#D4AF37] shadow-[0_6px_20px_rgba(0,0,0,0.3)]">
              <Typography className="text-[26px] xs:text-[30px] sm:text-[38px] font-black text-[#4A0404] leading-none tracking-tight">
                {padZero(timeLeft.hours)}
              </Typography>
              <Typography className="text-[11px] sm:text-xs font-bold text-[#800020] uppercase mt-1">
                घंटे
              </Typography>
            </Box>
          </Box>

          <Box className="text-[26px] sm:text-[34px] font-extrabold text-[#FFD700] pb-2 drop-shadow-sm">:</Box>

          <Box className="flex flex-col items-center flex-1 max-w-[85px] sm:max-w-[100px]">
            <Box className="w-full aspect-square rounded-2xl flex flex-col items-center justify-center bg-gradient-to-b from-[#FFFDF8] via-[#FFEBD7] to-[#FAD6A5] border-2 border-[#D4AF37] shadow-[0_6px_20px_rgba(0,0,0,0.3)]">
              <Typography className="text-[26px] xs:text-[30px] sm:text-[38px] font-black text-[#4A0404] leading-none tracking-tight">
                {padZero(timeLeft.minutes)}
              </Typography>
              <Typography className="text-[11px] sm:text-xs font-bold text-[#800020] uppercase mt-1">
                मिनट
              </Typography>
            </Box>
          </Box>

          <Box className="text-[26px] sm:text-[34px] font-extrabold text-[#FFD700] pb-2 drop-shadow-sm">:</Box>

          <Box className="flex flex-col items-center flex-1 max-w-[85px] sm:max-w-[100px]">
            <Box className="w-full aspect-square rounded-2xl flex flex-col items-center justify-center bg-gradient-to-b from-[#FFFDF8] via-[#FFEBD7] to-[#FAD6A5] border-2 border-[#D4AF37] shadow-[0_6px_20px_rgba(0,0,0,0.3)]">
              <Typography className="text-[26px] xs:text-[30px] sm:text-[38px] font-black text-[#4A0404] leading-none tracking-tight">
                {padZero(timeLeft.seconds)}
              </Typography>
              <Typography className="text-[11px] sm:text-xs font-bold text-[#800020] uppercase mt-1">
                सेकंड
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box className="w-full max-w-md mx-auto mt-6 px-1 relative z-10">
          <Box className="flex justify-between items-center text-[12px] sm:text-[13px] font-semibold text-white mb-2">
            <Span className="flex items-center gap-1.5 text-amber-100">
              <Flame className="w-4 h-4 text-[#FFD700]" />
              37 Order बचे
            </Span>
            <Span className="text-[#FFD700] font-extrabold">87% बुक हो चुका</Span>
          </Box>
          <Box className="w-full h-3 rounded-full bg-black/50 overflow-hidden relative border border-[#D4AF37]/50 p-0.5 shadow-inner">
            <Box
              className="h-full rounded-full bg-gradient-to-r from-amber-400 via-[#FFD700] to-yellow-300 relative shadow-sm"
              style={{ width: "87%" }}
            />
          </Box>
        </Box>

        <Box className="mt-6 relative z-10 w-full max-w-xs sm:w-auto">
          <Button
            onClick={() => window.dispatchEvent(new CustomEvent("open-purchase-modal"))}
            className="w-full sm:w-auto px-7 py-3.5 sm:px-10 sm:py-4 rounded-full text-[#67002C] font-black text-[14px] sm:text-[17px] tracking-wide flex items-center justify-center gap-2.5 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border-0 bg-gradient-to-r from-[#FFF8E1] via-white to-[#FFE082] shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:shadow-[0_14px_35px_rgba(255,215,0,0.45)] group"
          >
            <Rocket className="w-4 h-4 sm:w-5 sm:h-5 text-[#880E4F] shrink-0 group-hover:rotate-12 transition-transform duration-300" strokeWidth={2.5} />
            <Span className="uppercase tracking-wider">अभी ऑफर प्राप्त करें</Span>
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
