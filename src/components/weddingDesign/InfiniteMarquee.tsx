"use client"
import { Box } from '@/components/ui-elements';

const marqueeItems = [
  "22 राज्यों में 20,000+ खुश परिवार",
  "1000+ प्रीमियम वेडिंग टेम्पलेट्स",
  "12+ भारतीय भाषाओं में उपलब्ध",
  "व्हाट्सएप पर एक क्लिक में शेयर",
  "100% सुरक्षित और आसान सेवा"
];

export default function InfiniteMarquee() {
  const doubledItems = [...marqueeItems, ...marqueeItems];

  return (
    <Box
      className="w-[calc(100%+2rem)] mx-[-1rem] xl:w-[calc(100%+3rem)] xl:mx-[-1.5rem] max-sm:w-full max-sm:mx-0 overflow-hidden py-3.5 border-t-2 border-b-2 border-[#D4AF37] relative z-20 my-6 shadow-lg"
      style={{
        background: "linear-gradient(90deg, #4A0404 0%, #800020 50%, #4A0404 100%)",
        fontFamily: "'Poppins', sans-serif"
      }}
    >
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 25s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}} />

      <Box className="marquee-track flex items-center gap-10 sm:gap-14">
        {doubledItems.map((item, index) => {
          return (
            <Box
              key={index}
              className="flex items-center gap-2 sm:gap-3 shrink-0"
            >
              <span className="text-lg">⭐</span>
              <span
                className="text-md tracking-wide text-white transition-all duration-300"
              >
                {item}
              </span>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
