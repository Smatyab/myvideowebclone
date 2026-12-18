"use client";
import Footer from "@/components/footer/Footer";
import RightDetail from "@/components/landingPageCmp/RightDetail";
import WhyUs from "@/components/landingSection/WhyUs";
import CustomHead from "@/components/seo-meta/CustomHead";
import {
  ALink,
  Box,
  Span,
  Typography
} from "@/components/ui-elements";
import { getPublicDomain } from "@/utils/utils";
import {
  Cloud,
  DollarSign,
  RefreshCw,
  Sparkles,
  Target,
  Zap
} from "lucide-react";
import { aboutConstant } from "./constant";

const StatsCard = ({
  value,
  label,
  icon: Icon,
}: {
  value: string;
  label: string;
  icon: any;
}) => (
  <Box className="bg-white p-8 rounded-4xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
    <Box className="w-14 h-14 rounded-2xl bg-red-50 text-[#FF5B5B] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon size={28} />
    </Box>
    <Typography className="text-4xl font-black text-slate-900 mb-2 leading-none">
      {value}
    </Typography>
    <Typography
      textSize="text-xs"
      className="text-slate-400 font-bold uppercase tracking-widest"
    >
      {label}
    </Typography>
  </Box>
);

export default function AboutUs() {
  const workIcons = [Sparkles, Zap, Target, Cloud, RefreshCw, DollarSign];

  return (
    <>
      <CustomHead
        image={{ link: `${getPublicDomain()}/images/aboutus.png`, width: 473, height: 330 }}
        title={"About Us | Myvideoinvites"}
        description="Create premium invitation videos for weddings, birthdays, engagements & more. Customize, preview, and share instantly with MyVideoInvites."
        canonical={`${getPublicDomain()}/about-us`}
        url={`${getPublicDomain()}/about-us`}
      />
      <Box
        className="min-h-screen"
        style={{
          background:
            "linear-gradient(180deg, #fdf2f6 0%, #f9e8ee 70%, #ffffff 100%)",
        }}
      >
        <Box className="relative overflow-hidden pt-5 pb-5 sm:pt-10 sm:pb-10">
          <Box className="relative z-5 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <Typography
              textSize="text-3xl sm:text-5xl md:text-6xl lg:text-6xl"
              className="font-[Playfair_Display] font-semibold text-[#2b1e1e]"
            >
              Welcome to Our World of{" "}
              {/* <span className="text_linear">Invitations</span> */}
              <br />
              <Span className="text_linear">Invitation Videos!</Span>
            </Typography>
            <Typography
              textSize="text-[1.1rem] sm:text-lg"
              className="mx-auto mt-5 max-w-4xl text-gray-600 leading-9 sm:mt-6 sm:leading-relaxed"
            >
              Myvideoinvites was created with one simple purpose: to make
              invitation videos that feel premium, personal, and easy to share.
              We started with the belief that announcing your special day
              shouldn’t require editing skills or expensive studios. With the
              right design, music, and motion-anyone can send an video invite
              that truly feels special.
            </Typography>
            <Box className="mt-10 flex flex-wrap justify-center gap-4 sm:mt-14 sm:gap-6">
              {[
                // { number: "200K+", label: "Designs Created" },
                { number: "10K+", label: "Happy Users" },
                { number: "500+", label: "Templates" },
                { number: "50K+", label: "Invitations Sent" },
              ].map((item, i) => (
                <Box
                  key={i}
                  className="w-[calc(50%-0.5rem)] max-w-[calc(50%-0.5rem)] shrink-0 sm:w-55 sm:max-w-none bg-white/70 backdrop-blur-md rounded-2xl px-4 py-6 sm:px-6 sm:py-10 text-center shadow-[0_10px_40px_rgba(255,91,91,0.15)] border border-pink-100 hover:shadow-[0_20px_60px_rgba(255,91,91,0.25)] transition-all duration-300">
                  <Typography
                    textSize="text-3xl sm:text-4xl lg:text-5xl"
                    className="font-[Playfair_Display] font-semibold text-gradient-rose"
                  >
                    {item.number}
                  </Typography>
                  <Typography
                    textSize="text-sm sm:text-lg"
                    className="mt-3 font-medium text-gray-700 sm:mt-4"
                  >
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box className="bg-white">
          <RightDetail
            left={true}
            alt="About Myvideoinvites"
            media={{
              src: "/images/about-hero.webp",
              width: 700,
              height: 500,
            }}
            point={
              <Box className="space-y-6">
                <Typography
                  variant="h2"
                  className="font-[Playfair_Display] text-4xl md:text-5xl font-semibold text-[#2b1e1e]">
                  What is <Span className="text_linear">Myvideo invites?</Span>
                </Typography>
                <Typography
                  className=" leading-relaxed "
                  textSize="text-gray-600 text-md"
                >
                  Myvideoinvites is an online invitation video platform that
                  helps you create modern, share-ready video invites for all
                  kinds of events. You can choose a style, add your details
                  (names, date, time, venue, RSVP), and get a polished
                  invitation video that’s perfect for WhatsApp, Instagram, and
                  email.
                </Typography>
                <Typography
                  className="leading-relaxed"
                  textSize="text-gray-600 text-md"
                >
                  Unlike general design tools, Myvideoinvites focuses on one
                  thing only: creating high-quality invitation videos that look
                  premium, feel personal, and are easy to share.
                </Typography>
              </Box>
            }
          />
        </Box>

        <Box className="bg-linear-to-b from-rose-50 via-pink-50 to-pink-40 py-20">
          <Box className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Typography
              variant="h2"
              textSize="font-[Playfair_Display] text-4xl md:text-5xl font-semibold text-[#2b1e1e] mb-4"
            >
              Design <span className="text_linear">Everything</span> You Need
            </Typography>
            <Typography textSize="text-gray-600 mb-12 max-w-2xl mx-auto">
              From intimate gatherings to grand celebrations, create designs for
              every occasion.
            </Typography>
            <Box className="flex flex-wrap justify-center gap-4 max-w-6xl mx-auto">
              {aboutConstant.sections.flat().map((item, iIdx) => {
                const Icon = item.icons;
                return (
                  <ALink
                    key={iIdx}
                    href={item.path}
                    className="group flex items-center gap-3 px-5 py-2.5 bg-white rounded-full border border-pink-100 shadow-sm hover:shadow-md hover:-translate-y-1 hover:bg-pink-50 transition-all duration-300 text-gray-700 hover:text-pink-500 font-medium">
                    {Icon && (
                      <Icon className="w-5 h-5 transition-colors duration-300" />
                    )}
                    <Span>{item.name}</Span>
                  </ALink>
                );
              })}
            </Box>
          </Box>
        </Box>

        <Box className="bg-white">
          <RightDetail
            point={
              <Box className="space-y-6">
                <Typography
                  variant="h2"
                  className="font-[Playfair_Display] text-4xl md:text-5xl font-semibold text-[#2b1e1e]"
                >
                  Our Mission{" "}
                  <Span className="text_linear text-transparent">& Vision</Span>
                </Typography>
                <Box className="space-y-4">
                  <Box>
                    <Typography className="text-lg font-semibold text-[#3e2c2c] mb-2">
                      Our Mission
                    </Typography>
                    <Typography className="text-[#6b4f4f] leading-relaxed">
                      To deliver modern invitation videos that are effortless to
                      order, beautifully designed, and instantly
                      shareable—without any editing skills. We keep it simple:
                      fast delivery, smooth communication, and a premium final
                      video every time.
                    </Typography>
                  </Box>
                  <Box>
                    <Typography className="text-lg font-semibold text-[#3e2c2c] mb-2">
                      Our Vision
                    </Typography>
                    <Typography className="text-[#6b4f4f] leading-relaxed">
                      To be the most trusted name for invitation videos
                      only—known for clean design, refined motion, and a
                      seamless experience built for WhatsApp and social sharing.
                    </Typography>
                  </Box>
                </Box>
                <Box className="flex gap-4 pt-2">
                  <Box className="w-1/2 bg-[hsl(340_40%_95%)] border border-pink-200 rounded-2xl px-4 py-4 shadow-sm">
                    <Typography
                      textSize="text-2xl md:text-4xl lg:text-4xl text-center"
                      className="font-bold text-pink-500 font-[Playfair_Display]"
                    >
                      100%
                    </Typography>
                    <Typography
                      textSize="text-sm md:text-lg"
                      className="text-[#6b4f4f] text-center"
                    >
                      Customer Focused
                    </Typography>
                  </Box>

                  <Box className="w-1/2 bg-[hsl(340_40%_95%)] border border-pink-200 rounded-2xl px-4 py-4 shadow-sm">
                    <Typography
                      textSize="text-2xl md:text-4xl lg:text-4xl text-center"
                      className="font-bold text-pink-500 font-[Playfair_Display]"
                    >
                      24/7
                    </Typography>
                    <Typography
                      textSize="text-sm md:text-lg"
                      className="text-[#6b4f4f] text-center"
                    >
                      Support Available
                    </Typography>
                  </Box>
                </Box>
              </Box>
            }
            alt="About-us"
            media={{
              src: "/images/vision.webp",
              width: 900,
              height: 800,
            }}
            left={false}
          />
        </Box>
        <WhyUs />
        <Box className="py-15 bg-white px-4">
          <Box
            className="relative overflow-hidden max-w-4xl mx-auto rounded-3xl shadow-xl px-6 sm:px-12 py-14 sm:py-16 text-center bg-linear-to-b from-[#C33764] to-[#8E1E4F]">
            <Box className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
            <Box className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/2" />
            <Box className="relative flex flex-col items-center gap-6">
              <Typography textSize="text-3xl sm:text-5xl font-bold  text-white font-[Playfair_Display]">
                Make Beautiful Video Invitations in Minutes
              </Typography>
              <Typography textSize="text-white/80 max-w-lg mx-auto text-[16px] sm:text-[17px]">
                Choose a video template, customize your details, and download or
                share instantly-no design skills needed.
              </Typography>

              <ALink
                enableRipple={false}
                href={"/"}
                className="inline-flex items-center gap-2 px-10 py-3.5 rounded-full bg-white text-[#C33764] font-semibold text-sm shadow-lg hover:scale-105 active:scale-95 transition-all duration-300">
                Create Your Invitation →
              </ALink>
            </Box>
          </Box>
        </Box>
        <Footer />
      </Box>
    </>
  );
}
