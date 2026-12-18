"use client";
import { Box,Span,Typography } from "@/components/ui-elements";

const LANGUAGES = [
  { name: "हिंदी", englishName: "Hindi" },
  { name: "English", englishName: "English" },
  { name: "ગુજરાતી", englishName: "Gujarati" },
  { name: "મરાઠી", englishName: "Marathi" },
  { name: "ਪੰਜਾਬੀ", englishName: "Punjabi" },
  { name: "বাংলা", englishName: "Bengali" },
  { name: "தமிழ்", englishName: "Tamil" },
  { name: "తెలుగు", englishName: "Telugu" },
  { name: "ಕನ್ನಡ", englishName: "Kannada" },
  { name: "മലയാളം", englishName: "Malayalam" },
  { name: "ଓଡ଼ିଆ", englishName: "Odia" },
  { name: "मारवाड़ी", englishName: "Marwadi" },];

export default function LanguagesSection() {
  return (
    <Box
      className="w-full relative py-6 px-4 sm:px-6 md:px-8 my-2"
      style={{
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <Box className="max-w-6xl mx-auto flex flex-col items-center text-center gap-3 relative z-10">
        {/* Badge */}
        {/* <Box className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#FFEBD7] text-[#800020] text-xs sm:text-sm font-bold border border-[#D4AF37]/50 shadow-sm">
          <Globe className="w-3.5 h-3.5 text-[#800020]" />
          <span>बहुभाषी सुविधा / Multi-Language</span>
        </Box> */}

        {/* Main Title */}
        <Typography
          textSize="text-[24px] sm:text-[32px] md:text-[40px]"
          className="font-semibold leading-tight text-black max-w-3xl mx-auto px-2"
        >
          सभी भाषाओं में{" "}
          <Span className="inline-block text-[#800020]">
            वीडियो उपलब्ध
          </Span>
        </Typography>

        {/* Subtitle */}
        <Typography
          textSize="text-[13px] sm:text-[15px]"
          className="text-[#67001A]/80 max-w-2xl mx-auto leading-relaxed font-medium px-2"
        >
          आपकी अपनी पसंदीदा क्षेत्रीय भाषा में निमंत्रण वीडियो बनाएं। अपनी संस्कृति और परंपरा के अनुसार किसी भी भाषा में आसानी से ऑर्डर करें!
        </Typography>

        {/* Language Cards Grid */}
        <Box className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 mt-4">
          {LANGUAGES.map((lang, index) => (
            <Box
              key={index}
              className="flex flex-col items-center justify-center p-3.5 sm:p-4 rounded-2xl border border-[#D4AF37]/50 bg-white transition-all duration-200 hover:-translate-y-1 shadow-xs hover:shadow-sm"
            >
              <Typography className="text-base sm:text-lg font-extrabold text-[#4A0404] leading-snug">
                {lang.name}
              </Typography>
              <Typography className="text-[11px] font-semibold text-[#67001A]/70 mt-0.5">
                {lang.englishName}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Bottom Note */}
        {/* <Typography className="mt-3 text-xs sm:text-sm font-semibold text-[#800020] bg-[#FFEBD7] px-4 py-2 rounded-full border border-[#D4AF37]/50">
          किसी अन्य भाषा या बोली के लिए भी संपर्क कर सकते हैं — पूरा सपोर्ट उपलब्ध है!
        </Typography> */}
      </Box>
    </Box>
  );
}
