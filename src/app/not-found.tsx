"use client";

import React from "react";
import Link from "next/link";
import { Home } from "lucide-react";
import { Box, Typography } from "@/components/ui-elements";
import CustomHead from "@/components/seo-meta/CustomHead";

export default function NotFoundPage(): React.JSX.Element {
  return (
    <>
      <style>{`
        #global-website-header { display: none !important; }
        main { margin-top: 0px !important; }
      `}</style>
      <CustomHead
        title="Page not found | Myvideoinvites"
        description="We could not find this page. Explore invitation video templates or return home."
        robots="noindex"
      />

      <Box
        className="flex min-h-[100dvh] w-full flex-col items-center justify-center bg-gradient-to-br from-rose-50 via-white to-pink-50/90 px-4 py-10 sm:px-6 sm:py-14 md:py-20"
        role="main"
      >
        <Box className="mx-auto flex w-full max-w-md flex-col items-center text-center sm:max-w-lg">
          {/* <Link
            href="/"
            className="mb-8 outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 rounded-lg sm:mb-10"
            aria-label="MyVideoInvites home"
          >
            <NonDraggableImage
              src="/logo/logo.svg"
              alt="MyVideoInvites"
              className="mx-auto h-9 w-auto sm:h-11"
            />
          </Link> */}

          <Box className="relative mb-4 inline-flex justify-center sm:mb-5">
            <Typography
              variant="h2"
              className="relative z-[1] font-black leading-[0.9] tracking-tight text_linear "
              textSize="text-7xl sm:text-7xl md:text-8xl lg:text-[110px]"
            >
              404
            </Typography>

            <span className="absolute inset-0 blur-2xl opacity-30 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500"></span>
          </Box>

          <Typography
            variant="h2"
            className="mt-1 font-bold text-gray-900"
            textSize="text-xl leading-snug sm:text-2xl sm:leading-tight"
          >
            Oops! This Invitation Page Isn&apos;t Available | MyVideoInvites
            {/* Oops! This page didn&apos;t make the guest list */}
          </Typography>

          <Typography
            variant="p"
            className="mt-3 max-w-[28ch] text-pretty text-gray-600 sm:max-w-prose"
            textSize="text-[15px] leading-relaxed sm:text-[16px]"
          >
            The invitation you're looking for was either misplaced or never
            sent. Let's help you find your way back to the celebration.
          </Typography>

          <Box className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="bg_linear inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-[14px] text-[16px] font-semibold text-white shadow-[0_10px_28px_-10px_rgba(244,63,94,0.55)] transition hover:shadow-[0_14px_32px_-10px_rgba(244,63,94,0.5)] active:scale-[0.98] sm:w-auto sm:min-w-[200px]"
            >
              <Home className="h-5 w-5 shrink-0" aria-hidden />
              Return to Home
            </Link>
          </Box>

          <Typography
            variant="p"
            className="mt-8 text-gray-500 sm:mt-10"
            textSize="text-[12px] leading-normal"
          >
            Need a hand?{" "}
            <Link
              href="/contact-us"
              className="text-rose-600 underline-offset-2 hover:underline"
            >
              Contact our concierge
            </Link>
          </Typography>
        </Box>
      </Box>
    </>
  );
}
