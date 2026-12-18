"use client";
import { ALink, Box, Span, Typography } from "@/components/ui-elements";
import CustomHead from "@/components/seo-meta/CustomHead";
import Footer from "@/components/footer/Footer";
import { ISitemapNode, SiteMap } from "@/interface/iSitemap";
import { getPublicDomain } from "@/utils/utils";
import { Sparkles } from "lucide-react";

function SitemapTree({ category }: { category: ISitemapNode }) {
  const subs = category.childs ?? [];

  return (
    <Box className="mb-12 w-full">

      <Box className="w-full">
        {subs.map((sub) => {
          const nested = sub.childs ?? [];
          const hasNested = nested.length > 0;
          return (
            <Box key={sub.link} className="mb-5 w-full">
              <ALink
                href={sub.link}
                className="group flex flex-wrap items-center gap-2 text-[17px] font-semibold text-gray-900 transition-colors hover:text-rose-600 max-sm:text-[15px]"
              >
                <Span>• {sub.title}</Span>
                <Span className="-translate-x-1.25 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 max-sm:hidden">
                  →
                </Span>
              </ALink>
              {hasNested ? (
                <Box className="mt-3 w-full space-y-2 border-l border-gray-200 pl-5 sm:pl-6">
                  {nested.map((v) => (
                    <Box key={v.link} className="flex gap-2">
                      <Span className="text-gray-400">•</Span>
                      <ALink
                        href={v.link}
                        className="text-[15px] text-gray-700 underline-offset-2 transition-colors hover:text-rose-600 hover:underline max-sm:text-[14px]"
                      >
                        {v.title}
                      </ALink>
                    </Box>
                  ))}
                </Box>
              ) : null}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

export default function HtmlSitemap(props: { data: SiteMap | undefined }) {
  const roots = props.data?.datas?.categories ?? [];

  return (
    <>
      <CustomHead
        title="Invitation Video Sitemap | MyVideoInvites"
        description="Explore MyVideoInvites and discover video invitation templates for every special occasion, celebration and memorable moment."
        canonical={`${getPublicDomain()}/html-sitemap`}
        url={`${getPublicDomain()}/html-sitemap`}
      />
      {props.data && (
        <Box className="w-full px-12.5 py-5 max-sm:px-2.5">
          <Box className="relative mx-auto w-full max-sm:px-2.5">
            <Box className="relative z-1 w-full px-2 text-center sm:px-4">
              <Typography
                variant="h1"
                textSize="text-4xl sm:text-5xl md:text-6xl lg:text-6xl"
                className="leading-tight text_linear"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Myvideoinvites{" "}
                <Span className="bg-linear-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
                  Sitemap
                </Span>
              </Typography>
              <Typography
                textSize="text-[16px] max-xs:text-[14px]"
                className="mx-auto mt-3 max-w-180 text-gray-500"
              >
                Explore all invitation categories and pages in one place.
              </Typography>
            </Box>

            <Box className="mt-10 w-full px-2 sm:px-4 md:px-6">
              <Box className="flex items-center gap-3 mb-6">
                <Sparkles className="w-5 h-5 text-rose-500" />

                <Typography
                  variant="h2"
                  textSize="text-[20px]"
                  className="font-semibold bg-linear-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent"
                >
                  Explore Categories
                </Typography>
              </Box>

              <Box className="w-full">
                {roots.map((cat) => (
                  <SitemapTree key={cat.link} category={cat} />
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      )}
      <Footer />
    </>
  );
}
