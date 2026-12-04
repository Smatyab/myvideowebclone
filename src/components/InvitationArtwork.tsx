import React from 'react';
import { ArtworkVariant } from '../utils/invitationData';

interface InvitationArtworkProps {
  variant: ArtworkVariant;
  headerText: string;
  namesText: string;
  monogramText: string;
  dateText: string;
  venueText: string;
  isPlaying?: boolean;
}

/**
 * High-craft 9:16 vertical invitation artwork renderer matching the 6 flagship
 * wedding cards in the reference image plus ceremonial designs for all categories.
 */
export const InvitationArtwork: React.FC<InvitationArtworkProps> = ({
  variant,
  headerText,
  namesText,
  monogramText,
  dateText,
  venueText,
  isPlaying = false,
}) => {
  switch (variant) {
    case 'bridal-alta-steps':
      // Card 1 from reference: Traditional Bridal Alta & Golden Payal Feet on yellow-white checkered palace tiles
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#FDF8EC] select-none flex flex-col justify-between">
          {/* Checkered Palace Floor SVG */}
          <svg
            viewBox="0 0 300 533"
            className="absolute inset-0 w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <pattern id="palaceCheckers" width="50" height="36" patternUnits="userSpaceOnUse">
                <rect width="25" height="18" fill="#E8BE36" />
                <rect x="25" width="25" height="18" fill="#FFFDF7" />
                <rect y="18" width="25" height="18" fill="#FFFDF7" />
                <rect x="25" y="18" width="25" height="18" fill="#E8BE36" />
              </pattern>
              <linearGradient id="sareeCrimson" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#B80F1A" />
                <stop offset="50%" stopColor="#D91E2A" />
                <stop offset="100%" stopColor="#7C0A10" />
              </linearGradient>
              <linearGradient id="zariGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#C9932B" />
                <stop offset="50%" stopColor="#FCE38A" />
                <stop offset="100%" stopColor="#B57E1A" />
              </linearGradient>
            </defs>

            {/* Perspective checkered floor */}
            <rect width="300" height="533" fill="url(#palaceCheckers)" opacity="0.92" />
            <rect width="300" height="533" fill="rgba(89, 23, 27, 0.06)" />

            {/* Bridal Crimson Silk Lehenga/Saree Drape at top */}
            <path
              d="M15 0 H225 C215 65 205 110 192 140 C150 154 90 148 32 132 C22 95 18 45 15 0 Z"
              fill="url(#sareeCrimson)"
            />
            {/* Intricate Zari Embroidery Border */}
            <path
              d="M30 120 Q112 138 195 126 L191 142 Q112 154 33 136 Z"
              fill="url(#zariGold)"
            />
            <path
              d="M31 128 Q112 146 193 134"
              stroke="#FFF8DC"
              strokeWidth="2"
              strokeDasharray="3 4"
              fill="none"
            />

            {/* Left Bridal Foot with Crimson Alta & Gold Payal */}
            <g className={isPlaying ? 'animate-float-slow' : ''}>
              <path
                d="M106 142 L104 205 C92 242 92 276 112 286 C132 292 148 278 148 246 L142 144 Z"
                fill="#F4C39A"
              />
              {/* Red Alta design on foot */}
              <circle cx="122" cy="228" r="9.5" fill="#C4121A" />
              <path
                d="M95 256 C96 276 110 288 128 286 C142 284 148 272 147 255 C135 264 110 264 95 256 Z"
                fill="#C4121A"
              />
              {/* Golden Payal Anklet */}
              <path
                d="M102 192 Q124 202 145 192"
                stroke="url(#zariGold)"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="110" cy="199" r="2.5" fill="#FCE38A" />
              <circle cx="123" cy="201" r="2.5" fill="#FCE38A" />
              <circle cx="136" cy="199" r="2.5" fill="#FCE38A" />
            </g>

            {/* Right Bridal Foot stepping forward */}
            <g>
              <path
                d="M148 138 L148 258 C142 308 148 345 172 352 C194 356 208 338 204 298 L188 135 Z"
                fill="#F1BA8E"
              />
              {/* Golden Heavy Kada & Payal */}
              <rect x="143" y="152" width="46" height="18" rx="6" fill="url(#zariGold)" />
              <rect x="145" y="173" width="44" height="12" rx="5" fill="url(#zariGold)" />
              {/* Red Alta */}
              <circle cx="176" cy="278" r="10.5" fill="#C4121A" />
              <path
                d="M147 315 C148 342 164 355 184 352 C198 349 205 332 203 312 C188 323 162 323 147 315 Z"
                fill="#C4121A"
              />
            </g>

            {/* Brass Pooja Thali with Kumkum & Flowers at bottom left */}
            <ellipse cx="90" cy="482" rx="68" ry="38" fill="url(#zariGold)" stroke="#8B5A00" strokeWidth="2" />
            <ellipse cx="90" cy="482" rx="54" ry="28" fill="#D9A33A" />
            <circle cx="75" cy="476" r="14" fill="#B80F1A" />
            <circle cx="106" cy="485" r="9" fill="#FFF8E7" />
          </svg>

          {/* Bottom Royal Crimson & Gold Plaque for Couple Details */}
          <div className="relative z-10 mt-auto m-2.5 p-3 rounded-xl bg-gradient-to-b from-[#59171B]/95 to-[#3A0D10]/95 text-[#FFF8F0] border border-[#E8BE36]/60 shadow-lg text-center">
            <p className="text-[9px] tracking-widest uppercase text-[#F5D376] truncate">
              {headerText}
            </p>
            <p className="font-display text-base font-bold leading-tight text-white mt-0.5 truncate">
              {namesText}
            </p>
            <p className="text-[10px] text-[#F7E3C6] mt-0.5 truncate">{dateText}</p>
          </div>
        </div>
      );

    case 'lion-peacock-monogram':
      // Card 2 from reference: Watercolor floral diamond lattice with Lion, Peacock & A | K monogram
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#FDF9F7] select-none flex flex-col items-center justify-between p-3 text-center">
          {/* Soft pastel palace lattice & sunburst background */}
          <svg
            viewBox="0 0 300 533"
            className="absolute inset-0 w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="pastelGlow" cx="50%" cy="55%" r="55%">
                <stop offset="0%" stopColor="#FFFDFB" />
                <stop offset="65%" stopColor="#F8EAE6" />
                <stop offset="100%" stopColor="#EDD6D2" />
              </radialGradient>
            </defs>
            <rect width="300" height="533" fill="url(#pastelGlow)" />
            {/* Subtle diamond geometric lines */}
            <path
              d="M150 0 L300 150 L150 300 L0 150 Z M150 233 L300 383 L150 533 L0 383 Z"
              stroke="#D9B8B4"
              strokeWidth="0.8"
              fill="none"
              opacity="0.55"
            />
            {/* Botanical Wreath */}
            <circle
              cx="150"
              cy="285"
              r="76"
              stroke="#2D7A58"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              fill="rgba(255,255,255,0.75)"
            />
            {/* Crimson Roses at top of crest */}
            <circle cx="135" cy="210" r="9" fill="#C21E48" />
            <circle cx="152" cy="206" r="11" fill="#E0436B" />
            <circle cx="168" cy="212" r="8" fill="#9B3534" />
            {/* Heritage Lion Emblem on Left */}
            <path
              d="M66 285 C62 268 74 252 90 256 C102 260 108 276 102 294 C98 308 82 316 70 306 Z"
              fill="#A66B32"
            />
            <circle cx="84" cy="276" r="13" fill="#C98A4B" />
            <circle cx="80" cy="273" r="2" fill="#2A1708" />
            <circle cx="89" cy="273" r="2" fill="#2A1708" />
            {/* Royal Peacock Emblem on Right */}
            <path
              d="M215 256 C225 248 236 258 230 274 C224 290 218 308 200 322 C192 310 198 286 215 256 Z"
              fill="#0E7C7B"
            />
            <circle cx="218" cy="252" r="8" fill="#135E96" />
            <circle cx="206" cy="306" r="6" fill="#E6AF2E" />
            <circle cx="218" cy="296" r="5" fill="#2E933C" />
          </svg>

          <div className="relative z-10 pt-3">
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#7A494B] font-medium block">
              {headerText}
            </span>
          </div>

          {/* Center A | K Monogram inside the floral crest */}
          <div className="relative z-10 my-auto pt-6">
            <div className="font-display text-3xl font-bold tracking-wider text-[#2D6A4F]">
              {monogramText}
            </div>
            <div className="w-12 h-[1px] bg-[#9B3534]/40 mx-auto my-1.5" />
            <p className="font-display text-sm font-semibold text-[#59171B]">{namesText}</p>
          </div>

          <div className="relative z-10 pb-2">
            <p className="text-[10px] font-medium text-[#59171B]">{dateText}</p>
            <p className="text-[9px] text-[#7A5C5D] truncate max-w-[170px]">{venueText}</p>
          </div>
        </div>
      );

    case 'bandhani-canopy':
      // Card 3 from reference: Rajasthani Pink & Gold Bandhani Umbrella Canopy Matrix
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#E5989B] select-none flex flex-col justify-between p-3 text-center">
          <svg
            viewBox="0 0 300 533"
            className="absolute inset-0 w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <pattern id="bandhaniUmbrella" width="110" height="110" patternUnits="userSpaceOnUse">
                <circle cx="55" cy="55" r="52" fill="#F2BAC0" stroke="#7A2026" strokeWidth="2" />
                <circle cx="55" cy="55" r="38" fill="none" stroke="#C88D32" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="55" cy="55" r="18" fill="#9B3534" stroke="#FCE38A" strokeWidth="1.5" />
                <path
                  d="M55 3 L55 107 M3 55 L107 55 M18 18 L92 92 M92 18 L18 92"
                  stroke="#7A2026"
                  strokeWidth="1.2"
                />
                <circle cx="55" cy="55" r="5" fill="#FCE38A" />
              </pattern>
              <radialGradient id="bandhaniVignette" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#59171B" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#59171B" stopOpacity="0.38" />
              </radialGradient>
            </defs>
            <rect width="300" height="533" fill="#DDA3A8" />
            <rect width="300" height="533" fill="url(#bandhaniUmbrella)" />
            <rect width="300" height="533" fill="url(#bandhaniVignette)" />
          </svg>

          {/* Center Royal Medallion Overlay */}
          <div className="relative z-10 my-auto mx-auto w-[92%] py-5 px-3 rounded-2xl bg-[#FFF9F5]/95 border-2 border-[#C9932B] shadow-xl">
            <p className="text-[9px] uppercase tracking-[0.18em] text-[#9B3534] font-semibold">
              {headerText}
            </p>
            <div className="my-2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-brand-gradient text-[#FCE38A] font-display text-base font-bold border border-[#E8BE36]">
              {monogramText}
            </div>
            <h4 className="font-display text-lg font-bold text-[#59171B] leading-snug">
              {namesText}
            </h4>
            <p className="text-[10px] font-medium text-[#7A3E40] mt-1">{dateText}</p>
            <p className="text-[9px] text-[#8C6566] mt-0.5 truncate">{venueText}</p>
          </div>
        </div>
      );

    case 'ganesh-palace-arch':
      // Card 4 from reference: White marble palace arch, hanging floral birdcages, Lord Ganesha & SP oval crest with couple portrait
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#F4F3F8] select-none flex flex-col justify-between p-3 text-center">
          <svg
            viewBox="0 0 300 533"
            className="absolute inset-0 w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Soft Palace Arch Window Background */}
            <rect width="300" height="533" fill="#F6F5FA" />
            <path
              d="M35 533 V190 C35 110 150 65 150 65 C150 65 265 110 265 190 V533 Z"
              fill="#FFFFFF"
              stroke="#E2DFEC"
              strokeWidth="3"
            />
            <path
              d="M150 65 V533 M35 240 H265 M35 360 H265"
              stroke="#ECEAF4"
              strokeWidth="1.5"
            />

            {/* Hanging Floral Cages from top */}
            <g stroke="#4E594A" strokeWidth="1.5" fill="#E3E7DF">
              <line x1="38" y1="0" x2="38" y2="95" />
              <rect x="24" y="95" width="28" height="38" rx="14" />
              <circle cx="28" cy="110" r="6" fill="#E899A8" stroke="none" />

              <line x1="78" y1="0" x2="78" y2="52" />
              <rect x="64" y="52" width="28" height="38" rx="14" />
              <circle cx="88" cy="75" r="6" fill="#E899A8" stroke="none" />

              <line x1="224" y1="0" x2="224" y2="48" />
              <rect x="210" y="48" width="28" height="38" rx="14" />
              <circle cx="215" cy="72" r="6" fill="#E899A8" stroke="none" />

              <line x1="262" y1="0" x2="262" y2="85" />
              <rect x="248" y="85" width="28" height="38" rx="14" />
              <circle cx="270" cy="100" r="6" fill="#E899A8" stroke="none" />
            </g>

            {/* Line-art Lord Ganesha icon in royal plum */}
            <g transform="translate(132, 128)" stroke="#61336E" strokeWidth="2" fill="none">
              <path d="M18 4 L24 14 H12 Z" />
              <circle cx="18" cy="22" r="9" />
              <path d="M18 24 C18 34 26 36 28 31" strokeLinecap="round" />
              <path d="M8 18 C3 18 2 26 8 28 M28 18 C33 18 34 26 28 28" />
            </g>

            {/* Double Oval Frame around SP Monogram */}
            <ellipse
              cx="162"
              cy="325"
              rx="52"
              ry="74"
              fill="#FFFFFF"
              stroke="#61336E"
              strokeWidth="1.8"
            />
            <ellipse
              cx="162"
              cy="325"
              rx="47"
              ry="68"
              fill="none"
              stroke="#61336E"
              strokeWidth="0.8"
              strokeDasharray="3 3"
            />

            {/* Illustrated Couple at Bottom Left */}
            <g transform="translate(22, 365)">
              {/* Groom in Pastel Blue Suit */}
              <circle cx="28" cy="24" r="11" fill="#EAC0A2" />
              <path d="M17 20 C17 11 39 11 39 20 Z" fill="#2B1E1B" />
              <path d="M12 40 C12 36 44 36 44 40 L48 135 H8 Z" fill="#8DA9C4" />
              {/* Bride in Royal Plum Floral Lehenga */}
              <circle cx="64" cy="34" r="10.5" fill="#EAC0A2" />
              <path d="M54 30 C54 21 75 21 75 30 L78 58 H51 Z" fill="#2B1E1B" />
              <path d="M46 52 L82 52 L96 135 H34 Z" fill="#61336E" />
              <circle cx="60" cy="85" r="5" fill="#F2B5D4" />
              <circle cx="72" cy="102" r="6" fill="#F2B5D4" />
            </g>
          </svg>

          {/* Top Ganesh Invocation */}
          <div className="relative z-10 mt-28">
            <p className="text-[9px] font-semibold tracking-wider text-[#61336E]">
              {headerText}
            </p>
          </div>

          {/* Center SP Monogram */}
          <div className="relative z-10 my-auto pl-5 pt-2">
            <span className="font-display text-4xl font-bold text-[#61336E] tracking-tight">
              {monogramText.replace(/\s*\|\s*/, '')}
            </span>
            <p className="text-[9px] font-medium text-[#61336E] mt-1">{namesText}</p>
            <p className="text-[8px] text-[#7B6B85]">{dateText}</p>
          </div>

          <div className="relative z-10 pb-1 text-right pr-2">
            <span className="text-[8px] text-[#61336E]/80 font-medium">{venueText}</span>
          </div>
        </div>
      );

    case 'gujarati-golden-kankotri':
      // Card 5 from reference: Golden Parchment Gujarati Kankotri Scroll with Botanical Leaves & Palace Procession
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#D5BE7E] select-none flex flex-col justify-between p-3 text-center">
          <svg
            viewBox="0 0 300 533"
            className="absolute inset-0 w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="goldParchment" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E4CF93" />
                <stop offset="50%" stopColor="#D2B872" />
                <stop offset="100%" stopColor="#C1A459" />
              </linearGradient>
            </defs>
            <rect width="300" height="533" fill="url(#goldParchment)" />

            {/* Top Creamy Floral Header Arch */}
            <path d="M0 0 H300 V72 Q150 32 0 72 Z" fill="#FBF5E6" />
            <circle cx="38" cy="24" r="14" fill="#E8B4A6" />
            <circle cx="262" cy="24" r="14" fill="#E8B4A6" />

            {/* Hanging Golden Temple Lanterns */}
            <line x1="42" y1="55" x2="42" y2="145" stroke="#7A4B12" strokeWidth="1.5" />
            <rect x="33" y="145" width="18" height="28" rx="4" fill="#9B3534" stroke="#FCE38A" strokeWidth="1.5" />
            <line x1="258" y1="55" x2="258" y2="145" stroke="#7A4B12" strokeWidth="1.5" />
            <rect x="249" y="145" width="18" height="28" rx="4" fill="#9B3534" stroke="#FCE38A" strokeWidth="1.5" />

            {/* Tropical Palm & Mango Leaf Borders at Bottom Sides */}
            <path
              d="M0 360 C45 375 65 420 55 485 L0 485 Z"
              fill="#3A7D5C"
              opacity="0.75"
            />
            <path
              d="M300 360 C255 375 235 420 245 485 L300 485 Z"
              fill="#3A7D5C"
              opacity="0.75"
            />

            {/* Bottom Crimson Wedding Mandap Illustration */}
            <rect x="85" y="458" width="130" height="75" rx="6" fill="#7A181D" stroke="#FCE38A" strokeWidth="2" />
            <circle cx="132" cy="495" r="12" fill="#F5C368" />
            <circle cx="168" cy="495" r="12" fill="#E0436B" />
          </svg>

          {/* Traditional Kankotri Typography Hierarchy */}
          <div className="relative z-10 pt-7">
            <div className="w-7 h-7 mx-auto rounded-full bg-[#7A181D] text-[#FCE38A] flex items-center justify-center text-xs font-bold shadow">
              ॐ
            </div>
            <p className="text-[9px] font-semibold text-[#59171B] mt-1">{headerText}</p>
            <p className="font-display text-xs font-bold text-[#4A1215] mt-1">
              માવાણી પરિવારનું સ્નેહભર્યું નિમંત્રણ
            </p>
          </div>

          {/* Ornamented Shubh Vivah Calligraphic Seal */}
          <div className="relative z-10 my-auto">
            <div className="inline-block px-3 py-1 rounded-full border border-[#7A181D]/40 bg-[#FFF8E7]/60 text-[10px] font-bold text-[#7A181D]">
              શુભ વિવાહ • {monogramText}
            </div>
            <h4 className="font-display text-base font-bold text-[#264E36] mt-2 leading-snug">
              {namesText}
            </h4>
            <p className="text-[10px] font-semibold text-[#59171B] mt-1">{dateText}</p>
            <p className="text-[8.5px] text-[#4A2E1B] mt-0.5 px-2 line-clamp-2">{venueText}</p>
          </div>

          <div className="relative z-10 h-12" />
        </div>
      );

    case 'pichwai-mughal-arch':
      // Card 6 from reference: Cream & Sage Pichwai Scalloped Mughal Arch with Temple Chhatri, Camel/Elephant & Peacocks
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#FBF6EA] select-none flex flex-col justify-between p-3 text-center">
          <svg
            viewBox="0 0 300 533"
            className="absolute inset-0 w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="300" height="533" fill="#FAF3E3" />
            {/* Botanical Corner Florals */}
            <circle cx="28" cy="28" r="18" fill="#D96B43" opacity="0.35" />
            <circle cx="272" cy="45" r="22" fill="#4A7C59" opacity="0.35" />

            {/* Scalloped Mughal Arch Frame */}
            <path
              d="M24 520 V175 C24 120 85 88 150 58 C215 88 276 120 276 175 V520 Z"
              fill="#F5EBD6"
              stroke="#B58B4C"
              strokeWidth="2.5"
            />
            <path
              d="M32 520 V180 C32 128 90 96 150 68 C210 96 268 128 268 180 V520 Z"
              fill="none"
              stroke="#C9A66B"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {/* Faint Rajasthani Chhatri Pavilion in center background */}
            <path
              d="M115 170 C115 148 185 148 185 170 Z M122 170 V215 M150 170 V215 M178 170 V215 M108 215 H192"
              stroke="#D8C8A8"
              strokeWidth="2"
              fill="none"
            />

            {/* Cute Royal Elephant & Camel Procession */}
            <circle cx="132" cy="235" r="9" fill="#5B82A6" />
            <circle cx="172" cy="234" r="8" fill="#D98A3C" />

            {/* Temple Silhouette & Peacocks at Bottom */}
            <path d="M0 475 L65 445 L115 475 L115 533 H0 Z" fill="#C49A6C" opacity="0.65" />
            <path
              d="M225 462 C238 450 252 462 245 480 C238 498 220 515 205 522 Z"
              fill="#0F6E6D"
            />
          </svg>

          <div className="relative z-10 pt-14">
            <div className="w-6 h-6 mx-auto rounded-full bg-[#9B3534]/15 text-[#59171B] flex items-center justify-center text-[10px] font-bold">
              શ્રી
            </div>
            <p className="text-[8.5px] font-semibold text-[#59171B] mt-1">{headerText}</p>
          </div>

          <div className="relative z-10 my-auto pt-10">
            <h4 className="font-display text-base font-bold text-[#2D5A3C] leading-snug">
              {namesText}
            </h4>
            <div className="w-10 h-[1px] bg-[#B58B4C] mx-auto my-1.5" />
            <p className="text-[10px] font-semibold text-[#59171B]">{dateText}</p>
            <p className="text-[8.5px] text-[#5C4B3B] mt-0.5 px-2 line-clamp-2">{venueText}</p>
          </div>

          <div className="relative z-10 pb-2">
            <span className="text-[8px] uppercase tracking-widest text-[#8C6D46] font-semibold">
              {monogramText} • શુભ લગ્નોત્સવ
            </span>
          </div>
        </div>
      );

    case 'royal-ring-ceremony':
    case 'golden-jubilee-toast':
    case 'grand-ribbon-opening':
    case 'pastel-cradle-shower':
    case 'sacred-kalash-pooja':
    case 'tier-cake-celebration':
    default:
      // Royal Burgundy & Gold Heritage Frame with Dynamic Event Crest
      return (
        <div className="relative w-full h-full overflow-hidden bg-brand-gradient select-none flex flex-col justify-between p-3.5 text-center text-white">
          <svg
            viewBox="0 0 300 533"
            className="absolute inset-0 w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect
              x="14"
              y="14"
              width="272"
              height="505"
              rx="18"
              fill="none"
              stroke="#F3D078"
              strokeWidth="1.6"
              opacity="0.65"
            />
            <path
              d="M28 505 V145 C28 92 92 52 150 28 C208 52 272 92 272 145 V505 Z"
              fill="rgba(255, 248, 240, 0.07)"
              stroke="#F3D078"
              strokeWidth="1.2"
            />
            <circle cx="150" cy="245" r="64" fill="rgba(255,255,255,0.08)" stroke="#F3D078" strokeWidth="1.2" strokeDasharray="4 4" />
          </svg>

          <div className="relative z-10 pt-6">
            <p className="text-[9px] uppercase tracking-[0.18em] text-[#F5D376] font-semibold">
              {headerText}
            </p>
          </div>

          <div className="relative z-10 my-auto">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#FFF9F2]/15 border border-[#F5D376] flex items-center justify-center font-display text-2xl font-bold text-[#FCE38A] shadow-inner">
              {monogramText}
            </div>
            <h4 className="font-display text-lg font-bold text-white mt-3 leading-snug">
              {namesText}
            </h4>
            <p className="text-[10px] text-[#FCE38A] font-medium mt-1">{dateText}</p>
            <p className="text-[9px] text-white/80 mt-0.5 px-2 truncate">{venueText}</p>
          </div>

          <div className="relative z-10 pb-2">
            <span className="text-[8.5px] tracking-widest uppercase text-[#F5D376]/90">
              Royal HD Video Invite
            </span>
          </div>
        </div>
      );
  }
};
