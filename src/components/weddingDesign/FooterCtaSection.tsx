"use client"
import { weddingVideoConstant } from '@/app/limited-time-offer/constant';
import { Box,Button,Span,Typography } from '@/components/ui-elements';
import { IOfferApiResponse } from '@/interface/pricePlan';

interface Props {
  data?: IOfferApiResponse;
}

export default function FooterCtaSection({ data }: Props) {
  const cta = weddingVideoConstant.footerCta;
  const symbol = data?.ipData?.symbol || '₹';
  const offerPriceStr = data?.offer?.offer_price || (data?.offer?.price ? `${symbol}${data.offer.price}` : '₹299');
  const btnTitle = data?.btn_title || 'अभी ऑर्डर करें';

  return (
    <Box className="w-full relative pt-2 pb-30 px-4 md:px-8 my-4 text-center overflow-hidden rounded-[2.5rem]s" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Decorative glows */}
      <Box className="absolute top-[-10%] left-[10%] w-[350px] h-[350px] rounded-full bg-[oklch(0.96_0.02_80)]/20 blur-[100px] pointer-events-none z-0" />
      <Box className="absolute top-[20%] right-[-15%] w-[450px] h-[450px] rounded-full bg-[oklch(0.95_0.03_45)]/20 blur-[120px] pointer-events-none z-0" />
      <Box className="absolute bottom-[-10%] right-[10%] w-[350px] h-[350px] rounded-full bg-[oklch(0.92_0.12_65)]/20 blur-[100px] pointer-events-none z-0" />

      <Box className="max-w-5xl mx-auto flex flex-col items-center gap-4 relative z-10">
        {/* <Box
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#B45353] text-md font-semibold mb-1"
        >

          <Heart className="w-4 h-4 fill-[#E57373] text-[#E57373]" />
          {cta.badge}
        </Box> */}

        <Typography
          textSize="text-[34px] sm:text-[46px] md:text-[56px] lg:text-[64px]"
          className="font-bold leading-[1.15] tracking-tight text-[#2D1B2D] max-w-4xl mx-auto px-2 mt-2"
        >
          अपने मेहमानों पर{" "}
          <Span
            className="px-1 inline-block text-[#B31312] drop-shadow-md"
          >
            शानदार पहला प्रभाव
          </Span>{" "} छोड़िए।
        </Typography>

        <Typography
          textSize="text-[14px] sm:text-[16px]"
          className="text-[#67001A]/80 max-w-2xl mx-auto leading-relaxed mt-2 font-semibold"
        >
          {cta.desc}
        </Typography>

        {/* <Button
          onClick={() => window.dispatchEvent(new CustomEvent('open-purchase-modal'))}
          className="hover:scale-105 active:scale-95 transition-all duration-300 text-white font-bold text-[16px] sm:text-[18px] px-12 py-4 rounded-full mt-2 flex items-center gap-2.5 cursor-pointer border-0 bg-gradient-to-r from-pink-400 via-rose-500 to-pink-600 hover:scale-[1.02] hover:shadow-lg hover:from-pink-500 hover:via-rose-600 hover:to-pink-700 "
        >
          <Span>🎉</Span>
          <Span>{cta.buttonText}</Span>
        </Button> */}

        <Button
          onClick={() => window.dispatchEvent(new CustomEvent("open-purchase-modal"))}
          className="group relative overflow-hidden h-14 sm:h-16 px-8 sm:px-10 rounded-full flex items-center justify-center gap-2 whitespace-nowrap bg-gradient-to-r from-[#8B0E2E] via-[#C2183B] to-[#8B0E2E] text-white font-bold text-base sm:text-lg border border-[#FFD700]/40 shadow-xl shadow-[#8B0E2E]/30 hover:scale-105 hover:shadow-2xl hover:shadow-[#C2183B]/40 transition-all duration-300 active:scale-95"
        >
          <Span
            className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-transparent via-[#FFD700]/30 to-transparent pointer-events-none animate-button-shine"
            style={{ transform: "skewX(-20deg)" }}
          />

          <Span className="relative z-10 flex items-center gap-2">
            🚀 <Span>अभी ऑर्डर करें — <span className="text-[#FFE082]">{offerPriceStr}</span></Span>
          </Span>
        </Button>

        <Typography
          textSize="text-[11px] sm:text-[12px]"
          className="text-[#8C7A8C] font-medium tracking-wide mt-2"
        >
          {cta.trustInfo}
        </Typography>

      </Box>
    </Box>
  );
}
