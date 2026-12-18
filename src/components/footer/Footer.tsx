"use client";

import { PlayStoreIcon } from "@/assets/svg/app-icon/PlayStoreIcon";
import { ALink, Box, Li, NonDraggableImage, Span, Typography, Ul } from "@/components/ui-elements";
import { useNavContext } from "@/context/NavContext";
import { INavbarResponse } from "@/interface/iNavbar";
import { handleSupportWhatsapp, handleEmailClick } from "@/utils/utils";
import { Heart, Mail, Phone } from "lucide-react";
import React, { useMemo } from "react";
import { videoTemplates as defaultTemplates, footerLinks, pages, social } from "./constant";

const getCategoriesFromHierarchy = (response?: INavbarResponse | null) => {
  if (!response || !response.success) return defaultTemplates;
  const list: { label: string; link: string }[] = [];
  const seenHrefs = new Set<string>();

  const addCategory = (title: string, href: string) => {
    if (!href || seenHrefs.has(href)) return;
    seenHrefs.add(href);
    list.push({ label: title, link: href });
  };

  if (response.wedding && response.wedding.length > 0) {
    addCategory(response.wedding[0].title, response.wedding[0].href);
  }
  if (response.engagement && response.engagement.length > 0) {
    addCategory(response.engagement[0].title, response.engagement[0].href);
  }
  if (response.birthday && response.birthday.length > 0) {
    addCategory(response.birthday[0].title, response.birthday[0].href);
  }
  if (response.baby && response.baby.length > 0) {
    addCategory(response.baby[0].title, response.baby[0].href);
  }

  if (response.more && response.more.length > 0) {
    response.more.forEach((item) => {
      addCategory(item.title, item.href);
    });
  }

  return list.length > 0 ? list : defaultTemplates;
};

const Footer: React.FC = () => {
  const { headerHierarchy } = useNavContext();
  const categories = useMemo(() => getCategoriesFromHierarchy(headerHierarchy), [headerHierarchy]);

  return (
    <Box className="relative">
      <Box className="absolute top-0 left-0 w-full overflow-hidden leading-none -mb-1 ">
        <svg
          className="block w-full h-20"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,64 C360,120 1080,0 1440,64 L1440,0 L0,0 Z"
            fill="hsl(345, 55%, 82%)"
          />
        </svg>
      </Box>

      {/* Footer */}
      <Box
        className="pt-24 pb-25 sm:pb-10 mt-12.5"
        style={{ background: "var(--gradient-footer)" }}
      >

        <Box className="max-w-7xl mx-auto px-6">
          <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-5">
            <Box className="min-w-0 overflow-hidden">
              {/* <Box className="flex items-center space-x-2.5 group cursor-pointer mb-2">
                <NonDraggableImage
                  src="/logo/logo.svg"
                  alt="MyVideoInvites"
                  className="h-12 md:h-12 lg:h-14 w-auto block leading-none"
                />
              </Box> */}

              <Box className="flex items-center cursor-pointer">
                {/* Logo icon */}
                <Box className="shrink-0">
                  <NonDraggableImage
                    src="/logo/logoo.svg"
                    alt="MyVideoInvites"
                    className="h-10 md:h-12 lg:h-14 w-auto"
                    width={333}
                    height={291}
                  />
                </Box>


                {/* Logo text */}
                <Box className="flex items-center -ml-1 md:-ml-2">

                  <NonDraggableImage
                    src="/logo/name.svg"
                    alt="MyVideoInvites"
                    className="h-10 w-auto mt-2.5"
                    width={300}
                    height={80}

                  />
                  {/* <Icons.logoNameIcon svgProps={{ className: "h-6 md:h-8 lg:h-10 w-auto text-[#EC4899]" }} /> */}
                </Box>
              </Box>

              <Typography textSize="text-[14px]" className="text-[14px] font-medium text-gray-900 mt-0 leading-relaxed">
                Myvideoinvites offers personalized digital invitation videos for wedding, birthday, baby shower, engagement, and special events that are stylish, modern, and easy to share.
              </Typography>

              <Box className="flex flex-wrap gap-3 mt-6">
                {social.map((item) => (
                  <ALink
                    key={item.name}
                    target="_blank"
                    rel="nofollow"
                    href={item.href}
                    className="min-h-11 min-w-11 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#6B7280] hover:text-[#E85D5D] hover:border-[#E85D5D] transition"
                    aria-label={item.name}
                    title={item.title}
                  >
                    {item.icon}
                    <Span className="sr-only">{item.name}</Span>
                  </ALink>
                ))}
              </Box>

              <Box className="mt-6">
                <Typography textSize="text-[18px]" className="font-bold text-black mb-1 tracking-wide">
                  <Span className="text-[#dd646d]">GET</Span> OUR APP
                </Typography>
                <Typography textSize="text-[13px]" className="text-gray-600 font-medium mb-3 leading-snug">
                  Create, edit &amp; share invitations on the go. Download the app now!
                </Typography>

                <ALink
                  href="https://play.google.com/store/apps/details?id=com.video.invitationmaker"
                  target="_blank"
                  rel="nofollow"
                  title="Download on Google Play"
                  aria-label="Download MyVideoInvites on Google Play Store"
                  className="inline-flex items-center gap-3 px-3 py-3 rounded-xl bg-[#1a1a2e] hover:bg-[#252542] hover:shadow-lg hover:shadow-[#E85D5D]/10 hover:-translate-y-0.5 transition-all duration-300"
                >
                  {/* <Icons.PlayStoreIcon svgProps={{ width: 30, height: 30, className: "shrink-0" }} /> */}
                  <PlayStoreIcon />
                  <Box className="flex flex-col leading-tight">
                    <Span className="text-[10px] text-gray-400 font-normal uppercase tracking-widest">GET IT ON</Span>
                    <Span className="text-[17px] text-white font-semibold tracking-wide">Google Play</Span>
                  </Box>
                </ALink>
              </Box>
            </Box>

            <Box>
              <Typography textSize="text-[14px]" className="font-semibold tracking-wider text-black mt-1 mb-4">
                QUICK LINKS
              </Typography>
              <Box className="space-y-1 text-[14px] font-medium text-gray-900">
                {pages.map((item) => (
                  <Box key={item.name} className="flex items-center gap-2 min-h-11">
                    <Span className="w-1.5 h-1.5 bg-[#E85D5D] rounded-full shrink-0" />

                    <ALink
                      href={item.href}
                      enableLegacy={false}
                      className="inline-flex items-center min-h-11 py-2 hover:text-[#E85D5D] transition"
                      title={item.name}
                    >
                      {item.name}
                    </ALink>
                  </Box>
                ))}
              </Box>
            </Box>

            <Box className="lg:col-span-2">
              <Typography
                textSize="text-[14px]"
                className="font-semibold tracking-wider text-black mb-4"
              >
                VIDEO TEMPLATES
              </Typography>

              <Box className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-[14px] font-medium text-gray-900">
                {categories.map((item) => (
                  <Ul key={item.link}>
                    <Li className="min-h-11 flex items-center">
                      <ALink
                        href={item.link}
                        enableLegacy={false}
                        className="inline-flex items-center min-h-11 py-2 hover:text-[#E85D5D] transition text-[14px] text-gray-900"
                        title={item.label}
                      >
                        {item.label}
                      </ALink>
                    </Li>
                  </Ul>
                ))}
              </Box>
            </Box>

            <Box>
              <Typography textSize="text-[14px]" className="font-semibold tracking-wider text-black mb-4">
                CONTACT US
              </Typography>

              <Typography textSize="text-[14px]" className="text-[14px] font-medium text-gray-900 mb-2">
                Have questions? We&apos;re here to help.
              </Typography>

              {/* Email + Phone */}
              <Box className="flex flex-col space-y-2 mb-4 text-sm text-gray-700">

                <ALink
                  href={handleEmailClick()}
                  target="_blank"
                  enableRipple={false}
                  rel="nofollow"
                  className="cursor-pointer flex items-center gap-2 min-h-11 py-2"
                  title="Email"
                >
                  <Mail size={16} className="text-rose-700 shrink-0" />
                  <Span className="text_linear">support@myvideoinvites.com</Span>
                </ALink>

                <ALink
                  href={handleSupportWhatsapp()}
                  target="_blank"
                  enableRipple={false}
                  rel="nofollow"
                  className="cursor-pointer flex items-center gap-2 min-h-11 py-2"
                  title="Whatsapp"
                >
                  <Phone size={16} className="text-rose-700 shrink-0" />
                  <Span className="text_linear">+91 81609 48207</Span>
                </ALink>

              </Box>

              <ALink
                href="/contact-us"
                enableLegacy={false}
                enableRipple={false}
                className="inline-flex items-center justify-center gap-2 min-h-11 min-w-11 px-6 py-3 rounded-full bg-linear-to-r from-[#E85D5D] to-[#D16BA5] text-white text-[14px] font-medium shadow-sm hover:opacity-90 transition"
                title="Customer Support"
              >
                <Mail size={16} className="shrink-0" aria-hidden />
                Customer Support
              </ALink>
            </Box>

          </Box>

          <Box className="border-t border-[#E5E7EB] pt-6 flex flex-col md:flex-row justify-between items-center text-[13px] text-[#9CA3AF] font-medium">
            <Span className="text-center md:text-left">
              © 2026 Myvideoinvites. Made with <Heart className="inline-block text-red-500" size={14} /> All rights reserved. | Powered by KK Infotech
            </Span>
            <Box className="flex items-center justify-center mt-4 md:mt-0 flex-wrap gap-x-3 gap-y-2">
              {footerLinks.map((link, index) => (
                <React.Fragment key={link.href}>
                  <ALink
                    href={link.href}
                    enableLegacy={false}
                    className="inline-flex items-center justify-center min-h-11 px-3 py-2 hover:text-rose-400 transition text-rose-400"
                    title={link.label}
                  >
                    {link.label}
                  </ALink>

                  {index < footerLinks.length - 1 && (
                    <Span className="text-gray-400 hidden sm:inline" aria-hidden>|</Span>
                  )}
                </React.Fragment>
              ))}
            </Box>
          </Box>

        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
