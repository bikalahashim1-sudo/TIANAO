import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { IMAGES } from '../assets/images';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroProps {
  onExplore: () => void;
  onRequestQuote: () => void;
  onOpenCatalogue: () => void;
  onSelectCategory?: (category: 'all' | 'sofas' | 'recliners' | 'beds' | 'chairs-tables') => void;
  onSelectProductById?: (id: string) => void;
}

interface HeroSlideMedia {
  id: string;
  image: string;
  imageAlt: string;
  badgeModel: string;
  productId?: string;
}

const HERO_SLIDE_MEDIA: HeroSlideMedia[] = [
  {
    id: 'slide-1-executive',
    image: IMAGES.executiveSuite1,
    imageAlt: 'TIANAO Espresso Leather 1+1+3 Executive and Lounge Sofa Suite',
    badgeModel: 'TA-EX01',
    productId: 'ta-executive-reception-suite',
  },
  {
    id: 'slide-2-boucle-sofa',
    image: IMAGES.boucleSofaRoom,
    imageAlt: 'TIANAO Sculpted Walnut and Ivory Boucle 3-Seater Sofa in living room',
    badgeModel: 'TA-M04',
    productId: 'ta-minimalist-walnut-boucle-sofa',
  },
  {
    id: 'slide-3-office-suite',
    image: IMAGES.officeSofaSuite,
    imageAlt: 'TIANAO Cognac Saddle Leather 1+1+3 Office and Executive Sofa Suite',
    badgeModel: 'TA-EX02',
    productId: 'ta-ex02-office-reception-suite',
  },
  {
    id: 'slide-4-dining-space',
    image: IMAGES.diningSpace,
    imageAlt: 'TIANAO Travertine Stone and Fluted Walnut 9-Piece Dining Suite',
    badgeModel: 'DINING-06',
    productId: 'dining-06-architectural-host-suite',
  },
  {
    id: 'slide-5-bedroom-suite',
    image: IMAGES.ta2576,
    imageAlt: 'TIANAO Two-Tone Saddle Leather and Linen Master Platform Bed',
    badgeModel: 'TA2576',
    productId: 'ta2576-luxury-upholstered-bed',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onExplore,
  onRequestQuote,
  onOpenCatalogue,
  onSelectProductById,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const { t, dir } = useLanguage();

  useEffect(() => {
    if (!isAutoPlaying) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDE_MEDIA.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, activeSlide]);

  const currentMedia = HERO_SLIDE_MEDIA[activeSlide];
  const currentCopy = t.hero.slides[activeSlide] || t.hero.slides[0];

  const handlePrev = () =>
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDE_MEDIA.length) % HERO_SLIDE_MEDIA.length);
  const handleNext = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDE_MEDIA.length);

  return (
    <section className="w-full bg-[#141312] text-[#191919] overflow-hidden">
      {/* Tall Full-Bleed Architectural Hero Carousel with White Editorial Text Overlay */}
      <div className="relative w-full h-[72vh] min-h-[540px] sm:min-h-[600px] lg:min-h-[630px] max-h-[720px] bg-[#141312] overflow-hidden">
        {/* Sliding Photographic Background Track (locked dir="ltr" for translate3d stability) */}
        <div
          dir="ltr"
          className="absolute inset-0 flex w-full h-full transition-transform duration-700 ease-out"
          style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
        >
          {HERO_SLIDE_MEDIA.map((slide) => (
            <div key={slide.id} className="relative w-full h-full shrink-0 overflow-hidden bg-[#141312]">
              <img
                src={slide.image}
                alt={slide.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Measured Editorial Contrast Scrim (adapts direction cleanly for LTR and RTL) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 ${
            dir === 'rtl'
              ? 'bg-gradient-to-l from-[#141312]/80 via-[#141312]/46 to-black/15'
              : 'bg-gradient-to-r from-[#141312]/80 via-[#141312]/46 to-black/15'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#141312]/78 via-transparent to-[#141312]/25"
        />

        {/* Foreground Overlaid Editorial Copy & Primary Action */}
        <div className="relative z-20 max-w-7xl mx-auto h-full px-5 sm:px-10 pt-6 sm:pt-8 pb-16 sm:pb-20 flex flex-col justify-between">
          {/* Top Subtle Model Label + Clean Slide Controls (never collides with copy) */}
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-stone-100/95 truncate">
              5GOOD · {currentMedia.badgeModel} · {currentCopy.badgeLabel}
            </span>
            <div dir="ltr" className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.hero.prevSlideAria}
                className="w-9 h-9 bg-black/35 hover:bg-[#005EA8] text-white border border-white/25 backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.hero.nextSlideAria}
                className="w-9 h-9 bg-black/35 hover:bg-[#005EA8] text-white border border-white/25 backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? t.hero.autoOn : t.hero.autoPaused}
                className="h-9 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/95 hover:text-white bg-black/35 hover:bg-black/55 backdrop-blur-xs px-3 border border-white/25 transition-colors cursor-pointer"
              >
                {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{isAutoPlaying ? t.hero.autoOn : t.hero.autoPaused}</span>
              </button>
            </div>
          </div>

          {/* Main Editorial Statement + CTA Over Image */}
          <div className="max-w-3xl space-y-3.5 sm:space-y-4 my-auto py-2">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#F7D117] max-w-xl">
              {currentCopy.kicker}
            </p>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] text-balance drop-shadow-sm max-w-2xl">
              {currentCopy.title}
            </h1>

            <p className="text-base sm:text-xl text-stone-100 font-normal leading-relaxed max-w-xl drop-shadow-xs">
              {currentCopy.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExplore}
                className="px-7 py-4 bg-[#005EA8] hover:bg-[#00457C] text-white text-sm sm:text-base font-bold uppercase tracking-wider flex items-center gap-2.5 transition-colors cursor-pointer shadow-md whitespace-nowrap shrink-0"
              >
                <span>{t.cta.exploreCollection}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>

              {currentMedia.productId && onSelectProductById && (
                <button
                  type="button"
                  onClick={() => onSelectProductById(currentMedia.productId!)}
                  className="px-5 py-4 bg-black/35 hover:bg-black/55 backdrop-blur-xs text-white border border-white/40 text-sm sm:text-base font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>
                    {t.cta.inspectModel} {currentMedia.badgeModel}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#F7D117] rtl:-scale-x-100" />
                </button>
              )}

              <button
                type="button"
                onClick={onRequestQuote}
                className="hidden sm:inline-flex px-5 py-4 bg-[#F7D117] hover:bg-amber-300 text-[#191919] text-sm sm:text-base font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-md"
              >
                {t.cta.requestQuote}
              </button>
            </div>
          </div>

          <div aria-hidden="true" className="h-2" />
        </div>

        {/* Centered Circular Dot Pagination Indicators at Bottom Center */}
        <div
          dir="ltr"
          className="absolute bottom-5 sm:bottom-6 inset-x-0 z-30 flex items-center justify-center gap-3"
          role="tablist"
          aria-label="Hero showcase slides"
        >
          {HERO_SLIDE_MEDIA.map((slide, idx) => {
            const slideLabel = t.hero.slides[idx]?.badgeLabel || slide.badgeModel;
            const isActive = idx === activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSlide(idx)}
                aria-label={`${idx + 1}: ${slideLabel}`}
                className={`w-3 h-3 rounded-full border border-white transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-white scale-110 shadow-sm'
                    : 'bg-transparent hover:bg-white/40'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Words Running Dynamically Right-to-Left Right Below the Hero Section */}
      <div
        dir="ltr"
        className="marquee-wrapper bg-[#F7F6F2] text-[#005EA8] border-y border-[#E8E6E1] py-4 overflow-hidden select-none"
        aria-label={t.hero.marquee}
      >
        <div className="animate-tianao-marquee flex items-center">
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex items-center shrink-0">
              {[0, 1, 2].map((idx) => (
                <div key={`${dupIndex}-${idx}`} className="flex items-center shrink-0">
                  <span
                    dir={dir}
                    className="text-base sm:text-lg font-medium tracking-wide px-6 whitespace-nowrap"
                  >
                    {t.hero.marquee}
                  </span>
                  <span
                    className="w-2 h-2 bg-[#005EA8] rotate-45 inline-block shrink-0"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Full-Width 4-Column Proof Metrics Ribbon with Living Room Backdrop */}
      <div className="relative w-full overflow-hidden border-b border-[#E8E6E1] bg-[#141312]">
        <img
          src={IMAGES.heroLiving}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141312]/78 via-[#141312]/68 to-[#141312]/78"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-9 sm:py-12 grid grid-cols-2 sm:grid-cols-4 gap-6 text-white">
          <div className="bg-black/25 sm:bg-black/20 backdrop-blur-[2px] p-4 border-s-2 border-[#F7D117]">
            <span className="tabular-nums text-2xl sm:text-3xl font-bold text-white block">
              20,000 m²
            </span>
            <span className="text-sm sm:text-base text-stone-100 font-medium mt-1 block">
              {t.hero.metrics.factoryLabel}
            </span>
          </div>
          <div className="bg-black/25 sm:bg-black/20 backdrop-blur-[2px] p-4 border-s-2 border-[#F7D117]">
            <span className="tabular-nums text-2xl sm:text-3xl font-bold text-white block">
              1,000 m²
            </span>
            <span className="text-sm sm:text-base text-stone-100 font-medium mt-1 block">
              {t.hero.metrics.showroomLabel}
            </span>
          </div>
          <div className="bg-black/25 sm:bg-black/20 backdrop-blur-[2px] p-4 border-s-2 border-[#F7D117]">
            <span className="tabular-nums text-2xl sm:text-3xl font-bold text-white block">
              100+
            </span>
            <span className="text-sm sm:text-base text-stone-100 font-medium mt-1 block">
              {t.hero.metrics.staffLabel}
            </span>
          </div>
          <div className="bg-black/25 sm:bg-black/20 backdrop-blur-[2px] p-4 border-s-2 border-[#F7D117]">
            <span className="tabular-nums text-2xl sm:text-3xl font-bold text-[#F7D117] block">
              {t.hero.metrics.fiveGoodTitle}
            </span>
            <span className="text-sm sm:text-base text-stone-100 font-medium mt-1 block">
              {t.hero.metrics.fiveGoodLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
