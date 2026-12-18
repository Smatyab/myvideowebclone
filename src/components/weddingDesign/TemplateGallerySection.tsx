"use client";
import React, { useState } from "react";
import { Box, Span, Typography, Button } from "@/components/ui-elements";
import { ShoppingBag } from "lucide-react";
import { GALLERY_VIDEOS } from "./constant";

function TemplateCard({
  videoUrl,
  index,
}: {
  videoUrl: string;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      className="group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer bg-[#FFFDF7] border-2 transition-all duration-300"
      style={{
        borderColor: "#D4AF37",
        boxShadow: hovered
          ? "0 16px 40px rgba(128,0,32,0.25)"
          : "0 4px 16px rgba(74,4,4,0.06)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => {
        window.dispatchEvent(new CustomEvent("open-purchase-modal"));
      }}
    >
      <Box className="relative aspect-[3/4] overflow-hidden bg-[#FFEBD7]">
        <video
          src={videoUrl}
          className="absolute inset-0 w-full h-full object-cover"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
        />
      </Box>

      <Box className="px-3.5 pt-3 pb-3.5 flex flex-col gap-2 bg-white">
        <Button
          onClick={(e) => {
            e.stopPropagation();
            window.dispatchEvent(new CustomEvent("open-purchase-modal"));
          }}
          className="group relative flex h-10 sm:h-11 w-full items-center justify-between overflow-hidden rounded-xl bg-gradient-to-r from-[#B31312] via-[#C2183B] to-[#800020] px-3.5 text-white font-extrabold text-xs sm:text-sm shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-95 cursor-pointer border border-[#B31312]"
        >
          <Span className="flex items-center gap-1.5">
            <ShoppingBag className="w-4 h-4 text-[#FFD700]" />
            <Span>Order Now</Span>
          </Span>

          {/* <Span className="bg-[#FFD700] text-[#4A0404] text-xs font-black px-2 py-0.5 rounded-md shadow-2xs">
            ₹299
          </Span> */}
        </Button>
      </Box>
    </Box>
  );
}

export default function TemplateGallerySection() {
  return (
    <section
      id="templates-gallery-section"
      className="relative w-full font-poppins pt-6 pb-4 px-4 sm:px-6 xl:px-10"
      style={{ maxWidth: "1400px", margin: "0 auto", fontFamily: "'Poppins', sans-serif" }}
    >
      <Box className="text-center mb-5">
        <Typography
          textSize="text-[26px] sm:text-[34px] md:text-[42px]"
          className="text-black font-semibold"
        >
          चुनें अपना{" "}
          <Span className="px-1 inline-block mt-1 xs:mt-0 text-[#800020]">
            पसंदीदा Video
          </Span>
        </Typography>

        <Typography
          className="mt-2 max-w-xl text-[#67001A]/80 mx-auto text-sm sm:text-base leading-relaxed font-medium"
        >
          अपना पसंदीदा Design चुनें और 24 घंटे में WhatsApp पर HD Invitation Video पाएं।
        </Typography>
      </Box>

      <Box className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
        {GALLERY_VIDEOS.map((url, i) => (
          <TemplateCard key={i} videoUrl={url} index={i} />
        ))}
      </Box>

      {/* <Box className="mt-6 text-center">
        <Typography className="mt-3 text-xs font-semibold text-[#800020]">
          18000+ templates उपलब्ध हैं • नए templates हर हफ्ते add होते हैं
        </Typography>
      </Box> */}
    </section>
  );
}

