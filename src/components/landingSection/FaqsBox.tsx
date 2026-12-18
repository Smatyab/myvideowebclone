"use client";
import { Box, Button, Span, Typography } from "@/components/ui-elements/index";
import { ChevronDown } from "lucide-react";
import { IFaqs } from "@/interface/iCategory";
import { appendClassToDynamicTag } from "@/styles/font-size";
import { useState } from "react";


export default function FaqsBox({ faqs, faqsTitle }: { faqs: IFaqs, faqsTitle?: string }) {

  const [openIndex, setOpenIndex] = useState<number>(-1);

  return (
    <Box
      className="py-2 sm:py-2 lg:py-5"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, hsl(350 100% 98%) 30%, hsl(340 80% 95%) 50%, hsl(350 100% 98%) 70%, #ffffff 100%)",
      }}
    >
      <Box className="max-w-5xl mx-auto px-4 sm:px-6">
        <Box className="text-center mb-10 sm:mb-12">
          <Typography
            variant="h2"
            textSize='text-[26px] md:text-[45px] lg:text-[40px]'
            className="mt-4 tracking-tight leading-tight text-[#111827] font-[Playfair_Display] font-bold"
          >
            {faqsTitle}
          </Typography>

          <Typography
            textSize="text-[14px]"
            className="mt-2 font-medium text-[#6B7280] max-w-160 mx-auto">
            Everything you need to know about crafting your perfect invitation.
          </Typography>
        </Box>

        {/* Accordion */}
        <Box className="space-y-4 sm:space-y-5">
          {faqs.data
            .filter((item) => item.question?.trim() && item.answer)
            .map((item, idx) => {
              const isOpen = idx === openIndex;
              return (
                <Box
                  key={`${item.question}-${idx}`}
                  className={[
                    "bg-white/85 backdrop-blur rounded-2xl border shadow-sm",
                    isOpen
                      ? "border-[#E8D6BF] shadow-[0_6px_24px_rgba(17,24,39,0.08)]"
                      : "border-[#EEE6DC]",
                  ].join(" ")}
                >
                  <Button
                    type="button"
                    onClick={() => setOpenIndex((prev) => (prev === idx ? -1 : idx))}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 sm:py-6 text-left"
                  >
                    <Typography
                      variant="h3"
                      textSize="text-[14px] 2sm:text-[16px] sm:text-[18px]"
                      className={[
                        "font-[Playfair_Display] transition-colors duration-200",
                        isOpen ? "text_linear" : "text-[#111827]",
                      ].join(" ")}
                    >
                      {item.question}
                    </Typography>

                    <ChevronDown
                      className={[
                        "w-5 h-5 shrink-0 transition-transform duration-200",
                        isOpen ? "rotate-180 text_linear" : "text-[#6B7280]",
                      ].join(" ")}
                      aria-hidden
                    />
                  </Button>
                  <Box
                    className={[
                      "grid transition-[grid-template-rows] duration-200 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    ].join(" ")}
                  >
                    <Box className="overflow-hidden">
                      <Box className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1">
                        <Box
                          className="text-[#2F1150] max-sm:text-[15px] max-2sm:text-[13px]"
                        >
                          {typeof item.answer === "string" ? (
                            <Box
                              dangerouslySetInnerHTML={{
                                __html: appendClassToDynamicTag(item.answer),
                              }}
                            />
                          ) : (
                            <Box>{item.answer}</Box>
                          )}
                        </Box>
                      </Box>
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
