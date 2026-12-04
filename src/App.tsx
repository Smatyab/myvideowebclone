/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useMemo } from 'react';
import {
  Search,
  Heart,
  Volume2,
  VolumeX,
  ChevronRight,
  ChevronLeft,
  Crown,
  Sparkles,
  Play,
  SlidersHorizontal,
  X,
  CheckCircle2,
  Clock,
  Download,
  ShieldCheck,
} from 'lucide-react';
import {
  CategoryId,
  EVENT_CATEGORIES,
  INVITATION_TEMPLATES,
  InvitationTemplate,
  filterInvitations,
  formatDuration,
  getCategoryMeta,
} from './utils/invitationData';
import { CategoryIconSvg } from './components/CategoryIconSvg';
import { InvitationArtwork } from './components/InvitationArtwork';
import { CustomizeModal } from './components/CustomizeModal';

interface CustomOverride {
  headerText: string;
  namesText: string;
  monogramText: string;
  dateText: string;
  venueText: string;
  musicTrack: string;
}

const STYLE_FILTERS = [
  'All Styles',
  'Royal Traditional',
  'Regional Kankotri',
  'Modern Minimal',
  'Illustrated Caricature',
] as const;

const POPULAR_SEARCHES = [
  { label: 'Gujarati Kankotri', query: 'gujarati kankotri' },
  { label: 'Royal Palace Arch', query: 'ganesh arch' },
  { label: 'Rajasthani Bandhani', query: 'bandhani' },
  { label: 'Peacock Monogram', query: 'peacock' },
  { label: 'Griha Pravesh Pooja', query: 'pooja' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('wedding');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStyleTag, setActiveStyleTag] = useState<string>('All Styles');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([
    'wed-lion-peacock',
    'wed-gujarati-kankotri',
  ]);
  const [unmutedCardId, setUnmutedCardId] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<InvitationTemplate | null>(null);
  const [customOverrides, setCustomOverrides] = useState<Record<string, CustomOverride>>({});
  const [heroTheme, setHeroTheme] = useState<'blush-canvas' | 'crimson-velvet'>('blush-canvas');
  const [logoError, setLogoError] = useState(false);

  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const showcaseSectionRef = useRef<HTMLElement>(null);

  // Web Audio gentle ceremonial harp chime when unmuting a card preview
  const playCeremonialChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.09);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + idx * 0.09 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.09 + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.09);
        osc.stop(ctx.currentTime + idx * 0.09 + 0.7);
      });
    } catch {
      // AudioContext blocked or unsupported in headless environment
    }
  };

  const handleToggleAudio = (e: React.MouseEvent, cardId: string) => {
    e.stopPropagation();
    if (unmutedCardId === cardId) {
      setUnmutedCardId(null);
    } else {
      setUnmutedCardId(cardId);
      playCeremonialChime();
    }
  };

  const handleToggleFavorite = (e: React.MouseEvent, cardId: string) => {
    e.stopPropagation();
    setFavoriteIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const handleSelectCategory = (catId: CategoryId) => {
    setActiveCategory(catId);
    setOnlyFavorites(false);
    // If search query named a different category, clear it so the clicked category displays cleanly
    if (searchQuery.trim()) {
      setSearchQuery('');
    }
  };

  const scrollCategories = (direction: 'left' | 'right') => {
    if (!categoryScrollRef.current) return;
    const offset = direction === 'left' ? -320 : 320;
    categoryScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const filteredTemplates = useMemo(() => {
    return filterInvitations(INVITATION_TEMPLATES, {
      category: activeCategory,
      searchQuery,
      styleTag: activeStyleTag,
      onlyFavorites,
      favoriteIds,
    });
  }, [activeCategory, searchQuery, activeStyleTag, onlyFavorites, favoriteIds]);

  const currentCategoryMeta = useMemo(
    () => getCategoryMeta(activeCategory),
    [activeCategory]
  );

  const handleSaveCustomization = (customData: {
    templateId: string;
    headerText: string;
    namesText: string;
    monogramText: string;
    dateText: string;
    venueText: string;
    musicTrack: string;
  }) => {
    setCustomOverrides((prev) => ({
      ...prev,
      [customData.templateId]: {
        headerText: customData.headerText,
        namesText: customData.namesText,
        monogramText: customData.monogramText,
        dateText: customData.dateText,
        venueText: customData.venueText,
        musicTrack: customData.musicTrack,
      },
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F5] text-[#1C1213]">
      {/* Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EBE0DC]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Lockup */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleSelectCategory('wedding');
            }}
            className="flex items-center gap-2.5 shrink-0 focus:outline-none"
            aria-label="Invitation Card Maker Home"
          >
            {!logoError ? (
              <img
                src="/assets/aistudio/image_8138740a.png"
                alt="Invitation Card Maker"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-9 sm:h-11 w-auto object-contain"
              />
            ) : (
              <span className="font-display text-2xl font-bold tracking-tight text-brand-gradient whitespace-nowrap">
                Invitation Card Maker
              </span>
            )}
          </a>

          {/* Zone 2: Primary Navigation Links (Single-line, clean hover underline) */}
          <nav
            aria-label="Primary Event Categories"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3D2527]"
          >
            <button
              type="button"
              onClick={() => handleSelectCategory('wedding')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeCategory === 'wedding' && !onlyFavorites
                  ? 'border-[#59171B] text-[#59171B] font-semibold'
                  : 'border-transparent hover:text-[#9B3534]'
              }`}
            >
              Wedding
            </button>
            <button
              type="button"
              onClick={() => handleSelectCategory('engagement')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeCategory === 'engagement' && !onlyFavorites
                  ? 'border-[#59171B] text-[#59171B] font-semibold'
                  : 'border-transparent hover:text-[#9B3534]'
              }`}
            >
              Engagement
            </button>
            <button
              type="button"
              onClick={() => handleSelectCategory('birthday')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeCategory === 'birthday' && !onlyFavorites
                  ? 'border-[#59171B] text-[#59171B] font-semibold'
                  : 'border-transparent hover:text-[#9B3534]'
              }`}
            >
              Birthday
            </button>
            <button
              type="button"
              onClick={() => handleSelectCategory('baby-shower')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeCategory === 'baby-shower' && !onlyFavorites
                  ? 'border-[#59171B] text-[#59171B] font-semibold'
                  : 'border-transparent hover:text-[#9B3534]'
              }`}
            >
              Baby Shower
            </button>
            <button
              type="button"
              onClick={() => handleSelectCategory('all')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeCategory === 'all' && !onlyFavorites
                  ? 'border-[#59171B] text-[#59171B] font-semibold'
                  : 'border-transparent hover:text-[#9B3534]'
              }`}
            >
              Explore All Events
            </button>
          </nav>

          {/* Zone 3: Header Search & Primary CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Compact Header Search on Desktop */}
            <div className="relative hidden xl:block w-64">
              <Search className="w-4 h-4 text-[#8C6769] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label="Quick search invitation designs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search invitation designs..."
                className="w-full pl-9 pr-7 py-1.5 text-xs bg-[#FAF5F4] border border-[#E3D1CD] rounded-full text-[#1C1213] placeholder:text-[#8C6769] focus:outline-none focus:border-[#9B3534] focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C6769] hover:text-[#59171B] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Favorites Drawer Toggle Button */}
            <button
              type="button"
              onClick={() => setOnlyFavorites((prev) => !prev)}
              aria-label={`Saved Favorites (${favoriteIds.length})`}
              aria-pressed={onlyFavorites}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                onlyFavorites
                  ? 'bg-[#59171B] text-white border-[#59171B]'
                  : 'bg-[#FAF5F4] text-[#59171B] border-[#E3D1CD] hover:border-[#9B3534]'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  onlyFavorites ? 'fill-white text-white' : 'fill-[#9B3534] text-[#9B3534]'
                }`}
              />
              <span className="tabular-nums">{favoriteIds.length}</span>
            </button>

            {/* Primary Conversion Action with linear-gradient(135deg, #59171B 0%, #9B3534 100%) */}
            <button
              type="button"
              onClick={() => setSelectedTemplate(filteredTemplates[0] ?? INVITATION_TEMPLATES[0])}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-brand-gradient bg-brand-gradient-hover rounded-full shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <Crown className="w-3.5 h-3.5 text-[#F5D376]" />
              <span>Create Video Invite</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* REDESIGNED HERO SECTION */}
        <section
          aria-labelledby="hero-main-heading"
          className={`relative overflow-hidden transition-colors duration-300 ${
            heroTheme === 'crimson-velvet'
              ? 'bg-brand-gradient text-white'
              : 'bg-gradient-to-b from-[#F7E8E7] via-[#FBF3F2] to-[#FAF7F5] text-[#1C1213]'
          }`}
        >
          {/* Subtle Architectural Mandala & Radial Glow Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className={`absolute -top-28 left-1/2 -translate-x-1/2 w-[920px] h-[360px] rounded-full blur-3xl ${
                heroTheme === 'crimson-velvet'
                  ? 'bg-[#C9932B]/15'
                  : 'bg-gradient-to-r from-[#59171B]/10 via-[#9B3534]/12 to-[#59171B]/10'
              }`}
            />
          </div>

          <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 pb-4">
            {/* Hero Top Bar: Editorial Kicker + Hero Surface Mode Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-2.5">
              <div
                className={`inline-flex items-center gap-2 text-xs font-medium ${
                  heroTheme === 'crimson-velvet' ? 'text-[#FCE38A]' : 'text-[#59171B]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>600+ Handcrafted 1080p Vertical Video Invitations</span>
                <span aria-hidden="true">·</span>
                <span>Instant WhatsApp & Instagram Delivery</span>
              </div>

              {/* Subtle Backdrop Toggle so user can preview both Light Blush & Full Crimson Gradient Hero */}
              <div
                role="group"
                aria-label="Hero backdrop style"
                className={`inline-flex items-center p-0.5 rounded-full text-[11px] border ${
                  heroTheme === 'crimson-velvet'
                    ? 'bg-black/25 border-white/20 text-white'
                    : 'bg-white/80 border-[#DECBC7] text-[#59171B]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setHeroTheme('blush-canvas')}
                  className={`px-2.5 py-0.5 rounded-full font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    heroTheme === 'blush-canvas'
                      ? 'bg-brand-gradient text-white'
                      : 'hover:text-white/90'
                  }`}
                >
                  Royal Blush Hero
                </button>
                <button
                  type="button"
                  onClick={() => setHeroTheme('crimson-velvet')}
                  className={`px-2.5 py-0.5 rounded-full font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    heroTheme === 'crimson-velvet'
                      ? 'bg-white text-[#59171B]'
                      : 'hover:text-[#9B3534]'
                  }`}
                >
                  Deep Burgundy Hero
                </button>
              </div>
            </div>

            {/* Primary Hero Headline & Value Proposition (Strict 2-Line Desktop Lockup) */}
            <div className="max-w-4xl mx-auto text-center">
              <h1
                id="hero-main-heading"
                className="font-display font-bold tracking-tight leading-[1.1] text-[clamp(2.1rem,3.8vw,3.5rem)]"
              >
                <span
                  className={`block sm:whitespace-nowrap ${
                    heroTheme === 'crimson-velvet' ? 'text-white' : 'text-[#1C1213]'
                  }`}
                >
                  Make Memorable Invitation Video
                </span>
                <span
                  className={`block mt-0.5 sm:whitespace-nowrap ${
                    heroTheme === 'crimson-velvet'
                      ? 'text-[#FCE38A]'
                      : 'text-brand-gradient'
                  }`}
                >
                  for Your Special Events
                </span>
              </h1>

              <p
                className={`mt-2.5 max-w-2xl mx-auto text-xs sm:text-[15px] leading-relaxed [text-wrap:balance] ${
                  heroTheme === 'crimson-velvet' ? 'text-white/90' : 'text-[#4E3839]'
                }`}
              >
                Create unforgettable invites with our invitation video maker. Design
                personalized wedding, birthday, or celebration videos using your photos,
                music, and text in just minutes.
              </p>
            </div>

            {/* Conversion-Focused Search & Instant Action Bar */}
            <div className="mt-4 max-w-3xl mx-auto">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  showcaseSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`max-w-2xl mx-auto flex items-center p-1.5 rounded-full shadow-md border transition-all ${
                  heroTheme === 'crimson-velvet'
                    ? 'bg-white text-[#1C1213] border-white/40'
                    : 'bg-white text-[#1C1213] border-[#DFC9C5] focus-within:border-[#59171B]'
                }`}
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#9B3534] ml-3.5 mr-2.5 shrink-0" />
                <input
                  type="search"
                  aria-label="Search invitation video templates by event, style, or language"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search wedding kankotri, engagement, baby shower, or birthday..."
                  className="w-full py-1.5 text-xs sm:text-sm bg-transparent text-[#1C1213] placeholder:text-[#8C6769] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Reset search input"
                    className="p-1.5 text-[#8C6769] hover:text-[#59171B] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-brand-gradient bg-brand-gradient-hover rounded-full shadow-xs transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  Explore Designs
                </button>
              </form>

              {/* Quick Trending Search Triggers (Single clean row) */}
              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs">
                <span
                  className={
                    heroTheme === 'crimson-velvet' ? 'text-white/75' : 'text-[#7A585A]'
                  }
                >
                  Popular:
                </span>
                {POPULAR_SEARCHES.map((item, idx) => (
                  <React.Fragment key={item.label}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory('all');
                        setSearchQuery(item.query);
                      }}
                      className={`font-medium underline-offset-4 hover:underline transition-colors cursor-pointer whitespace-nowrap ${
                        heroTheme === 'crimson-velvet'
                          ? 'text-[#FCE38A] hover:text-white'
                          : 'text-[#59171B] hover:text-[#9B3534]'
                      }`}
                    >
                      {item.label}
                    </button>
                    {idx < POPULAR_SEARCHES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={
                          heroTheme === 'crimson-velvet'
                            ? 'text-white/35'
                            : 'text-[#C8B2AE]'
                        }
                      >
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* EVENT CATEGORY CIRCULAR ICON CAROUSEL (Matches Image 2 concept with royal finish) */}
            <div className="mt-5 relative">
              <div className="flex items-center">
                {/* Left Carousel Scroll Button */}
                <button
                  type="button"
                  onClick={() => scrollCategories('left')}
                  aria-label="Scroll categories left"
                  className="hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#59171B] border border-[#E2CECA] shadow-sm hover:bg-[#FAF0EE] transition-colors shrink-0 mr-2 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Scrollable 11 Event Category Badges */}
                <div
                  ref={categoryScrollRef}
                  role="tablist"
                  aria-label="Event Invitation Categories"
                  className="flex items-start justify-start lg:justify-between gap-4 sm:gap-5 overflow-x-auto no-scrollbar py-2 px-1 w-full"
                >
                  {EVENT_CATEGORIES.map((cat) => {
                    const isSelected = activeCategory === cat.id && !onlyFavorites;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleSelectCategory(cat.id)}
                        className="group flex flex-col items-center text-center shrink-0 w-[76px] sm:w-[84px] focus:outline-none cursor-pointer"
                      >
                        <div
                          style={{
                            background: isSelected
                              ? 'linear-gradient(135deg, #59171B 0%, #9B3534 100%)'
                              : cat.badgeGradient,
                          }}
                          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white shadow-md transition-transform duration-150 group-hover:scale-105 ${
                            isSelected
                              ? 'ring-3 ring-offset-2 ring-[#9B3534] scale-105'
                              : 'opacity-92 group-hover:opacity-100'
                          }`}
                        >
                          <CategoryIconSvg categoryId={cat.id} className="w-7 h-7 sm:w-8 sm:h-8" />
                        </div>
                        <span
                          className={`mt-2 text-xs leading-tight font-medium transition-colors [text-wrap:balance] ${
                            heroTheme === 'crimson-velvet'
                              ? isSelected
                                ? 'text-[#FCE38A] font-bold'
                                : 'text-white/90 group-hover:text-white'
                              : isSelected
                              ? 'text-[#59171B] font-bold'
                              : 'text-[#2E1E1F] group-hover:text-[#9B3534]'
                          }`}
                        >
                          {cat.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Right Carousel Scroll Button */}
                <button
                  type="button"
                  onClick={() => scrollCategories('right')}
                  aria-label="Scroll categories right"
                  className="hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#59171B] border border-[#E2CECA] shadow-sm hover:bg-[#FAF0EE] transition-colors shrink-0 ml-2 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* INVITATION VIDEO SHOWCASE SECTION (6-column vertical 9:16 cards) */}
        <section
          ref={showcaseSectionRef}
          aria-labelledby="category-showcase-heading"
          className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14"
        >
          {/* Section Header + Style Filter Bar + View All */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#EAE0DC]">
            <div>
              <div className="flex items-center gap-2.5">
                <h2
                  id="category-showcase-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-brand-gradient tracking-tight"
                >
                  {onlyFavorites
                    ? 'Your Saved Invitation Videos'
                    : currentCategoryMeta.sectionTitle}
                </h2>
                <span className="text-xs font-medium text-[#7A585A] tabular-nums">
                  · {filteredTemplates.length} {filteredTemplates.length === 1 ? 'Design' : 'Designs'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#5C4344] mt-1">
                {onlyFavorites
                  ? 'Click any saved template below to customize names, event dates, and music.'
                  : currentCategoryMeta.seoSubtitle}
              </p>
            </div>

            {/* Interactive Style Filter Tabs & View All Action */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Filter by design style"
                className="inline-flex items-center gap-1 p-1 bg-[#F2EAE7] rounded-lg border border-[#E3D3CF] overflow-x-auto no-scrollbar max-w-full"
              >
                {STYLE_FILTERS.map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setActiveStyleTag(style)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      activeStyleTag === style
                        ? 'bg-brand-gradient text-white shadow-xs'
                        : 'text-[#4E3436] hover:text-[#59171B]'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>

              {activeCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setActiveStyleTag('All Styles');
                    setOnlyFavorites(false);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#59171B] hover:text-[#9B3534] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>View All</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* 6-Column Vertical 9:16 Video Invitation Grid */}
          {filteredTemplates.length === 0 ? (
            <div className="my-10 p-10 rounded-2xl bg-white border border-[#E6DAD6] text-center max-w-lg mx-auto">
              <SlidersHorizontal className="w-8 h-8 text-[#9B3534] mx-auto mb-3" />
              <h3 className="font-display text-xl font-bold text-[#1C1213]">
                No Matching Invitation Videos Found
              </h3>
              <p className="text-xs sm:text-sm text-[#644D4E] mt-1.5">
                We couldn&apos;t find templates matching &ldquo;{searchQuery || activeStyleTag}&rdquo;.
                Try resetting the filters or browsing all 11 event categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveStyleTag('All Styles');
                  setOnlyFavorites(false);
                  setActiveCategory('wedding');
                }}
                className="mt-4 px-5 py-2 text-xs font-semibold text-white bg-brand-gradient rounded-full shadow-xs cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
              {filteredTemplates.map((template) => {
                const override = customOverrides[template.id];
                const isFavorited = favoriteIds.includes(template.id);
                const isUnmuted = unmutedCardId === template.id;

                return (
                  <article
                    key={template.id}
                    className="group flex flex-col rounded-2xl bg-white border border-[#E6DAD6] hover:border-[#9B3534] shadow-xs hover:shadow-xl transition-all duration-200 overflow-hidden"
                  >
                    {/* 9:16 Vertical Video Preview Frame */}
                    <div
                      onClick={() => setSelectedTemplate(template)}
                      className="relative w-full aspect-[9/16] overflow-hidden cursor-pointer bg-[#F5ECEA]"
                    >
                      <InvitationArtwork
                        variant={template.artworkVariant}
                        headerText={override?.headerText ?? template.defaultHeader}
                        namesText={override?.namesText ?? template.defaultNames}
                        monogramText={override?.monogramText ?? template.defaultMonogram}
                        dateText={override?.dateText ?? template.defaultDate}
                        venueText={override?.venueText ?? template.defaultVenue}
                        isPlaying={isUnmuted}
                      />

                      {/* Top-Left Audio Mute / Unmute Button (Matches reference screenshot) */}
                      <button
                        type="button"
                        onClick={(e) => handleToggleAudio(e, template.id)}
                        aria-label={
                          isUnmuted
                            ? `Mute preview audio for ${template.title}`
                            : `Play ceremonial audio for ${template.title}`
                        }
                        className={`absolute top-2.5 left-2.5 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-sm cursor-pointer ${
                          isUnmuted
                            ? 'bg-brand-gradient text-white ring-2 ring-[#FCE38A]'
                            : 'bg-black/55 hover:bg-black/75 text-white'
                        }`}
                      >
                        {isUnmuted ? (
                          <Volume2 className="w-4 h-4" />
                        ) : (
                          <VolumeX className="w-4 h-4" />
                        )}
                      </button>

                      {/* Top-Right Favorite Heart Button (Matches reference screenshot) */}
                      <button
                        type="button"
                        onClick={(e) => handleToggleFavorite(e, template.id)}
                        aria-label={
                          isFavorited
                            ? `Remove ${template.title} from favorites`
                            : `Save ${template.title} to favorites`
                        }
                        className="absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-white text-[#59171B] flex items-center justify-center shadow-sm transition-transform active:scale-95 cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            isFavorited
                              ? 'fill-[#9B3534] text-[#9B3534]'
                              : 'text-[#59171B]'
                          }`}
                        />
                      </button>

                      {/* Hover / Focus Instant Customize Overlay */}
                      <div className="absolute inset-x-0 bottom-0 z-20 p-2.5 bg-gradient-to-t from-black/80 via-black/45 to-transparent opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity flex items-center justify-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTemplate(template);
                          }}
                          className="w-full py-2 px-3 rounded-lg bg-brand-gradient text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md cursor-pointer whitespace-nowrap"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Customize Video</span>
                        </button>
                      </div>
                    </div>

                    {/* Clean Unboxed Card Metadata Footer */}
                    <div className="p-3 flex flex-col justify-between flex-1 bg-white">
                      <div>
                        <h3 className="text-xs sm:text-sm font-semibold text-[#1C1213] line-clamp-1 group-hover:text-[#9B3534] transition-colors">
                          {template.title}
                        </h3>
                        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#6E5253] tabular-nums">
                          <span>{template.language}</span>
                          <span aria-hidden="true">·</span>
                          <span>{formatDuration(template.durationSeconds)}</span>
                          {override && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#1E6338] font-semibold">Edited</span>
                            </>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label={`Personalize ${template.title}`}
                        onClick={() => setSelectedTemplate(template)}
                        className="mt-2.5 w-full py-1.5 px-3 text-xs font-semibold text-[#59171B] bg-[#FAF2F0] hover:bg-brand-gradient hover:text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Personalize Invite
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* CONVERSION PROOF & HOW IT WORKS SECTION (SEO & Trust Architecture) */}
        <section
          aria-labelledby="how-it-works-heading"
          className="bg-white border-t border-b border-[#EAE0DC] py-14"
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Editorial Value Proposition */}
              <div className="lg:col-span-5">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#9B3534]">
                  Designed for Instant Conversion
                </span>
                <h2
                  id="how-it-works-heading"
                  className="font-display text-3xl sm:text-4xl font-bold text-[#1C1213] mt-1.5 leading-tight [text-wrap:balance]"
                >
                  From Royal Kankotri Template to WhatsApp Invite in 3 Minutes
                </h2>
                <p className="text-sm text-[#5C4344] mt-3 leading-relaxed">
                  No video editing software required. Every invitation template is crafted in
                  true 9:16 vertical Full HD (1080×1920) with authentic regional calligraphy
                  and licensed ceremonial instruments.
                </p>

                {/* Quantitative Proof Strip */}
                <div className="mt-6 pt-6 border-t border-[#EAE0DC] grid grid-cols-3 gap-4 tabular-nums">
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-brand-gradient">
                      14,820+
                    </p>
                    <p className="text-xs text-[#6E5253] mt-0.5">Celebrations Invited</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-brand-gradient">
                      &lt; 3 Min
                    </p>
                    <p className="text-xs text-[#6E5253] mt-0.5">Customization Time</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-brand-gradient">
                      1080p HD
                    </p>
                    <p className="text-xs text-[#6E5253] mt-0.5">WhatsApp Ready MP4</p>
                  </div>
                </div>
              </div>

              {/* Right Column: 3-Step Numbered Editorial Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-[#FAF7F5] border border-[#E6DAD6]">
                  <div className="w-9 h-9 rounded-lg bg-brand-gradient text-white flex items-center justify-center font-bold text-xs">
                    01
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1C1213] mt-4">
                    01. Select Event Design
                  </h3>
                  <p className="text-xs text-[#5C4344] mt-1.5 leading-relaxed">
                    Browse 11 event categories from Gujarati & Marwari wedding kankotris to
                    engagement, baby shower, and Griha Pravesh pooja invites.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAF7F5] border border-[#E6DAD6]">
                  <div className="w-9 h-9 rounded-lg bg-brand-gradient text-white flex items-center justify-center font-bold text-xs">
                    02
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1C1213] mt-4">
                    02. Edit Names & Music
                  </h3>
                  <p className="text-xs text-[#5C4344] mt-1.5 leading-relaxed">
                    Enter bride & groom names, auspicious headers, venue coordinates, and choose
                    from traditional Shehnai, Sitar, or acoustic tracks.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAF7F5] border border-[#E6DAD6]">
                  <div className="w-9 h-9 rounded-lg bg-brand-gradient text-white flex items-center justify-center font-bold text-xs">
                    03
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1C1213] mt-4">
                    03. Share in Full HD
                  </h3>
                  <p className="text-xs text-[#5C4344] mt-1.5 leading-relaxed">
                    Download your watermark-free vertical MP4 video immediately and share with
                    family and guests across WhatsApp and Instagram.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet SEO Footer */}
      <footer className="bg-[#1C1213] text-[#D9C7C5] py-10 text-xs">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-bold text-white">
              Invitation Card Maker
            </span>
            <span aria-hidden="true">·</span>
            <span>Custom Wedding, Engagement & Ceremony Video Invitations</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[#B8A2A0]">
            <button
              type="button"
              onClick={() => handleSelectCategory('wedding')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Wedding Video Invites
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleSelectCategory('engagement')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Engagement Invites
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleSelectCategory('baby-shower')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Baby Shower
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleSelectCategory('pooja')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Griha Pravesh Pooja
            </button>
          </div>
        </div>
      </footer>

      {/* Live Video Invitation Customizer Studio Modal */}
      <CustomizeModal
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
        onSaveCustomization={handleSaveCustomization}
      />
    </div>
  );
}
