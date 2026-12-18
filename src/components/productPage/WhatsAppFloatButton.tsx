"use client";

import React, { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { X } from "lucide-react";
import { ALink, Box, Button, Span } from "@/components/ui-elements/index";
import { handleClickWhatsapp } from '@/utils/utils';


export default function WhatsAppFloatButton(): React.JSX.Element {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
      setShowTooltip(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowTooltip(false);
  };

  return (
    <Box className="hidden sm:flex fixed bottom-6 right-6 z-[60] flex-col items-end pointer-events-none">
      <Box
        className={`relative mb-3 mr-1 max-w-[230px] bg-white text-gray-800 text-[13px] font-medium py-2.5 px-3.5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.15)] border border-neutral-100 flex items-center gap-2 pointer-events-auto transition-all duration-500 transform ${showTooltip && isMounted
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-2 scale-95 pointer-events-none"
          }`}
      >
        <Span>Order Now</Span>
        <Button
          onClick={handleClose}
          className="text-gray-400 hover:text-gray-600 transition-colors p-0.5 rounded-full hover:bg-gray-100 cursor-pointer"
          aria-label="Close tooltip"
        >
          <X size={14} />
        </Button>
        <Box className="absolute -bottom-1.5 right-5 w-3 h-3 bg-white border-r border-b border-neutral-100 rotate-45"></Box>
      </Box>

      <ALink
        href={handleClickWhatsapp()}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white shadow-[0_6px_18px_rgba(37,211,102,0.28)] transition-all duration-300 hover:scale-105 active:scale-95 group relative overflow-hidden cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <Span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping group-hover:animate-none pointer-events-none"></Span>

        <FaWhatsapp className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12 relative z-10" />
      </ALink>
    </Box>
  );
}
