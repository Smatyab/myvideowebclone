import { useRef, useState } from "react";
import {
  Box,
  Button,
  NonDraggableImage,
  Video,
} from "@/components/ui-elements";
import { appendClassToDynamicTag } from "@/styles/font-size";
import { ISContent, ISContentItem } from "@/interface/iCategory";
import RightImageVideo from "@/components/seoContent/seoContent/RightImageVideo";
import LeftImageVideo from "@/components/seoContent/seoContent/LeftImageVideo";

export type ContentBoxVariant = "default" | "subcategoryHero";

const subcategoryHeroH3Title =
  "[&_h3]:!text-lg sm:[&_h3]:!text-xl md:[&_h3]:!text-[22px] lg:[&_h3]:!text-2xl [&_h3]:!font-medium [&_h3]:mt-4 [&_h3]:mb-2 [&_h3]:leading-snug [&_h3]:!text-gray-800";

function splitLeadingH2(html: string): {
  headline: string | null;
  body: string;
} {
  const trimmed = html.trim();
  const m = trimmed.match(/^(\s*<h2\b[^>]*>[\s\S]*?<\/h2>)\s*([\s\S]*)$/i);
  if (m) {
    return { headline: m[1], body: m[2].trim() };
  }
  return { headline: null, body: trimmed };
}

function stripLeadingH2(html: string): string {
  const m = html.trim().match(/^\s*<h2\b[^>]*>[\s\S]*?<\/h2>\s*/i);
  return m ? html.trim().slice(m[0].length).trim() : html;
}

function buildContentSections(value: ISContent): ISContentItem[] {
  const allContent = value?.content || [];
  if (allContent.length > 1) {
    return allContent;
  }
  if (allContent.length === 1) {
    const htmlContent = allContent[0].value;
    const h2Sections = htmlContent.match(
      /<h2[^>]*>.*?<\/h2>[\s\S]*?(?=<h2|$)/gi,
    );
    if (h2Sections && h2Sections.length > 0) {
      return h2Sections.map((section, idx) => ({
        key: `section-${idx}`,
        value: section,
      }));
    }
    const pSections = htmlContent
      .split(/(?=<(?:ul|ol|h[1-6]|div[^>]*class="[^"]*"[^>]*)>)/i)
      .filter((s) => s.trim());
    if (pSections.length > 1) {
      return pSections.map((section, idx) => ({
        key: `para-${idx}`,
        value: section,
      }));
    }
    return allContent;
  }
  return [];
}

export function ContentBox({
  value,
  hasBgImage,
  index,
  variant = "default",
}: {
  value: ISContent;
  hasBgImage: boolean;
  index: number;
  variant?: ContentBoxVariant;
}) {
  const [isContentExpanded, setIsContentExpanded] = useState(false);

  const Component = index % 2 == 0 ? RightImageVideo : LeftImageVideo;
  const contentSections = buildContentSections(value);
  const contentToShow = isContentExpanded
    ? contentSections
    : [contentSections[0]].filter(Boolean);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const hasMedia = Boolean(value.images || value.video);
  const useSubcategoryHero = variant === "subcategoryHero" && !hasMedia;

  if (useSubcategoryHero) {
    return (
      <Box
        className="w-full py-8 sm:py-10 px-4 sm:px-6 md:px-8"
        style={{
          background:
            "linear-gradient(180deg, hsl(350 100% 98%) 0%, #ffffff 45%, hsl(350 100% 99%) 100%)",
        }}
      >
        <Box
          ref={contentRef}
          className="max-w-6xl mx-auto bg-white rounded-[14px] sm:rounded-2xl px-6 py-8 sm:px-10 sm:py-8 md:py-8"
          style={{ boxShadow: "0 8px 40px rgba(0, 0, 0, 0.07)" }}
        >
          <Box className="relative seo-rich-html">
            {contentToShow.map((e: ISContentItem, secIndex: number) => {
              const key = e.key || `subcat-${secIndex}-${e.value.slice(0, 12)}`;
              if (secIndex === 0 && value.h2?.trim()) {
                const bodyOnly = stripLeadingH2(e.value);
                return (
                  <Box key={key}>
                    <Box
                      className="text-center mb-6 md:mb-[24px] font-extrabold text-2xl md:text-[28px] lg:text-[32px] text-[#1A1A1A] leading-tight [&_h2]:m-0 [&_h2]:text-center [&_h2]:font-bold [&_*]:text-center [&_*]:text-inherit"
                      dangerouslySetInnerHTML={{
                        __html: appendClassToDynamicTag(value.h2 && value.h2.trim().startsWith("<h") ? value.h2 : `<h2>${value.h2}</h2>`),
                      }}
                    />
                    <Box
                      className={`text-left text-[15px] md:text-[16px] text-[#374151] leading-relaxed [&_p]:mb-2.5 [&_ul]:mt-2 [&_ul]:mb-3 [&_ol]:mt-2 [&_ol]:mb-3 [&_li]:my-0.5 ${subcategoryHeroH3Title} [&_h2]:font-bold`}
                      dangerouslySetInnerHTML={{
                        __html: appendClassToDynamicTag(bodyOnly || e.value),
                      }}
                    />
                  </Box>
                );
              }
              const { headline, body } = splitLeadingH2(e.value);
              return (
                <Box
                  key={key}
                  className={secIndex > 0 ? "mt-2 md:mt-2" : ""}
                >
                  {headline && (
                    <Box
                      className="text-left mb-4 md:mb-5 [&_h2]:m-0 [&_h2]:text-left [&_h2]:text-2xl md:[&_h2]:text-[28px] lg:[&_h2]:text-[32px] [&_h2]:font-bold [&_h2]:text-[#1A1A1A] [&_h2]:leading-snug"
                      dangerouslySetInnerHTML={{
                        __html: appendClassToDynamicTag(headline),
                      }}
                    />
                  )}
                  <Box
                    className={`text-left text-[15px] md:text-[16px] text-[#374151] leading-relaxed [&_p]:mb-2.5 [&_ul]:mt-2 [&_ul]:mb-3 [&_ol]:mt-2 [&_ol]:mb-3 [&_li]:my-0.5 ${subcategoryHeroH3Title} [&_h2]:font-bold`}
                    dangerouslySetInnerHTML={{
                      __html: appendClassToDynamicTag(body || e.value),
                    }}
                  />
                </Box>
              );
            })}
            {!isContentExpanded && contentSections.length > 1 && (
              <Box className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-white rounded-b-[14px] sm:rounded-b-2xl" />
            )}
          </Box>
          {contentSections.length > 1 && (
            <Box className="mt-6 text-left">
              <Button
                type="button"
                onClick={() => {
                  setIsContentExpanded(!isContentExpanded);
                  if (isContentExpanded) {
                    contentRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }
                }}
                className="text_linear hover:!text-[#b01a38] bg-transparent p-0 font-semibold text-base shadow-none hover:shadow-none hover:scale-100 transition-colors underline-offset-2 hover:underline"
              >
                {isContentExpanded ? "Read Less" : "Read More"}
              </Button>
            </Box>
          )}
        </Box>
      </Box>
    );
  }

  return (
    <Component
      title={value.h2}
      hasBgImage={hasBgImage}
      openInNewPage={value.button?.openinnewtab == 1}
      noFollow={value.button?.nofollow == 1}
      point={
        <Box ref={contentRef}>
          <Box className="relative seo-rich-html">
            {contentToShow?.map((e: ISContentItem, i: number) => {
              return (
                <Box key={e.key || e.value + i} className="special_box">
                  <Box
                    dangerouslySetInnerHTML={{
                      __html: appendClassToDynamicTag(e.value),
                    }}
                  />
                </Box>
              );
            })}
            {!isContentExpanded && (
              <Box className="pointer-events-none absolute bottom-0 left-0 w-full h-16 bg-gradient-to-b from-transparent to-white"></Box>
            )}
          </Box>
          {contentSections.length > 1 && (
            <Box className="mt-4 text-left">
              <Button
                type="button"
                onClick={() => {
                  setIsContentExpanded(!isContentExpanded);

                  if (isContentExpanded) {
                    contentRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }
                }}
                className="text_linear bg-transparent p-0 font-semibold text-md shadow-none hover:shadow-none hover:scale-100 transition-none"
              >
                {isContentExpanded ? "Read Less" : "Read More"}
              </Button>
            </Box>
          )}
        </Box>
      }
      buttonName={value.button?.value}
      buttonSpace={"0px"}
      path={value.button?.link}
      imageSection={
        (value.images || value.video) && value.images ? (
          <NonDraggableImage
            src={value.images.link}
            alt={value.images.alt}
            className="object-contain w-[500px] max-sm:w-[90%]"
          />
        ) : (
          value.video && (
            <Video
              src={value.video.link}
              autoPlay
              loop
              muted
              playsInline
              preload={"none"}
              className="object-contain w-[550px] max-lg:w-[400px] max-sm:w-full"
            />
          )
        )
      }
    />
  );
}

export default ContentBox;
