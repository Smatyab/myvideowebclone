"use client"
import { useState, useEffect } from 'react'
import { Box, Span, Typography, Button } from '@/components/ui-elements'
import { Clock, Sparkles, Zap, ArrowRight } from 'lucide-react'
import PurchaseModal from '@/components/common/PurchaseModal'
import { IOfferApiResponse } from '@/interface/pricePlan';
import { useSharedCountdownTimer } from '@/utils/useCountdown';

interface Props {
  data?: IOfferApiResponse;
}

export default function PurchaseStickyAndModal({ data }: Props) {
  const rawPackageName = data?.offer?.package_name;
  const planName = (!rawPackageName || rawPackageName === 'custom-order')
    ? "Premium Invitation Video"
    : rawPackageName;
  const planAmount = typeof data?.offer?.price === 'number' ? data.offer.price : (parseFloat(data?.offer?.price || '299') || 299);
  const originalPrice = data?.offer?.actual_price || "₹999";
  const symbol = data?.ipData?.symbol || "₹";
  const offerPriceStr = data?.offer?.offer_price || `${symbol}${planAmount}`;

  const [showSticky, setShowSticky] = useState(false);

  const stickyTime = useSharedCountdownTimer();

  const pad = (n: number) => String(n).padStart(2, '0');

  useEffect(() => {
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.position = 'absolute';
    sentinel.style.top = '300px';
    sentinel.style.left = '0';
    sentinel.style.width = '1px';
    sentinel.style.height = '1px';
    sentinel.style.pointerEvents = 'none';
    sentinel.style.opacity = '0';
    document.body.appendChild(sentinel);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
      sentinel.remove();
    };
  }, []);

  const showOriginalPrice = originalPrice && originalPrice !== offerPriceStr;

  return (
    <>
      <Box
        className={`fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-[#2D0202] via-[#4A0404] to-[#2D0202] border-t-2 border-[#D4AF37]/70 shadow-[0_-8px_30px_rgba(0,0,0,0.4)] py-2.5 sm:py-3.5 px-3 sm:px-6 md:px-8 transition-all duration-300 ease-in-out ${showSticky ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
          }`}
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        <Box className="max-w-7xl mx-auto flex items-center justify-between gap-2.5 sm:gap-6">
          {/* Left Side: Product Info */}
          <Box className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 sm:flex-initial">
            <Box className="hidden xs:flex w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-tr from-[#D4AF37] via-[#FFF099] to-[#D4AF37] items-center justify-center text-[#4A0404] shadow-md shrink-0 border border-[#FFD700]">
              <Sparkles className="w-5 h-5 text-[#4A0404] animate-pulse" />
            </Box>
            <Box className="flex flex-col text-left min-w-0">
              <Typography className="text-white font-bold text-xs sm:text-base leading-tight truncate">
                {planName}
              </Typography>

              <Box className="flex items-center gap-1.5 sm:gap-2 mt-0.5 sm:mt-1">
                <Typography className="text-[#FFD700] font-black text-lg sm:text-2xl leading-none drop-shadow-sm">
                  {offerPriceStr}
                </Typography>
                {showOriginalPrice && (
                  <Typography className="line-through text-white/60 text-[11px] sm:text-sm font-medium leading-none">
                    {originalPrice}
                  </Typography>
                )}

              </Box>
            </Box>
          </Box>

          <Box className="hidden md:flex items-center gap-2.5 bg-black/60 border border-[#D4AF37]/70 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full shadow-inner shrink-0 h-11 sm:h-12">
            <Clock className="w-4 h-4 text-[#FFD700] shrink-0" />
            <Typography className="text-xs sm:text-sm font-semibold text-white/95 whitespace-nowrap">
              ऑफ़र समाप्त होने में: <Span className="font-extrabold font-mono text-[#FFD700] ml-1 text-sm sm:text-base tracking-wider">{pad(stickyTime.hours)}:{pad(stickyTime.minutes)}:{pad(stickyTime.seconds)}</Span>
            </Typography>
            <Span className="text-white/40 font-light px-0.5">|</Span>
            <Box className="flex items-center text-xs sm:text-sm font-bold text-white/95 whitespace-nowrap">
              <Span className="w-2 h-2 rounded-full bg-emerald-400 mr-1.5 animate-ping shrink-0" />
              <span>37 Order बचे</span>
            </Box>
          </Box>

          <Button
            onClick={() => window.dispatchEvent(new CustomEvent("open-purchase-modal"))}
            className="group relative overflow-hidden h-11 sm:h-12 px-4 sm:px-7 lg:px-9 rounded-full flex items-center justify-center gap-1.5 sm:gap-2 shrink-0 bg-gradient-to-r from-[#8B0E2E] via-[#C2183B] to-[#8B0E2E] text-white font-black text-xs sm:text-base lg:text-lg border-2 border-[#FFD700] shadow-[0_4px_20px_rgba(194,24,59,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer whitespace-nowrap"
          >
            <Span
              className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-transparent via-[#FFD700]/40 to-transparent pointer-events-none animate-button-shine"
              style={{ transform: "skewX(-20deg)" }}
            />
            <Span className="relative z-10 flex items-center gap-1.5 sm:gap-2">
              <Zap className="w-4 sm:w-5 h-4 sm:h-5 fill-[#FFD700] text-[#FFD700] shrink-0" />
              <span>अभी ऑर्डर करें <Span className="hidden xs:inline">— <span className="text-[#FFD700]">{offerPriceStr}</span></Span></span>
              <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 text-white group-hover:translate-x-1 transition-transform shrink-0" />
            </Span>
          </Button>
        </Box>
      </Box>

      <PurchaseModal data={data} />
    </>
  );
}
