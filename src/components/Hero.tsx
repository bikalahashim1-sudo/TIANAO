import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES } from '../assets/images';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroProps {
  onExplore: () => void;
  onRequestQuote: () => void;
  onOpenCatalogue: () => void;
  onSelectCategory?: (category: 'all' | 'sofas' | 'recliners' | 'beds' | 'dining') => void;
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
    badgeModel: 'TA-9844',
    productId: 'ta-minimalist-walnut-boucle-sofa',
  },
  {
    id: 'slide-3-office-suite',
    image: IMAGES.officeSofaSuite,
    imageAlt: 'TIANAO Cognac Saddle Leather 1+1+3 Office and Executive Sofa Suite',
    badgeModel: 'TA-9829',
    productId: 'ta-ex02-office-reception-suite',
  },
  {
    id: 'slide-4-dining-space',
    image: IMAGES.dining04,
    imageAlt: 'TIANAO Travertine Stone and Fluted Walnut 12-Seater Dining Suite',
    badgeModel: '1038',
    productId: 'dining-04-host-suite',
  },
  {
    id: 'slide-5-bedroom-suite',
    image: IMAGES.ta2576,
    imageAlt: 'TIANAO Two-Tone Saddle Leather and Linen Master Platform Bed',
    badgeModel: 'TA-2576',
    productId: 'ta2576-luxury-upholstered-bed',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onExplore,
  onRequestQuote,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const { t, dir } = useLanguage();

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDE_MEDIA.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [activeSlide]);

  const currentCopy = t.hero.slides[activeSlide] || t.hero.slides[0];
  const isLastSlide = activeSlide === HERO_SLIDE_MEDIA.length - 1;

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
              ? 'bg-gradient-to-l from-black/45 via-black/20 to-transparent'
              : 'bg-gradient-to-r from-black/45 via-black/20 to-transparent'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-black/15 to-transparent"
        />

        {/* Foreground Overlaid Editorial Copy at Top-Left */}
        <div className="relative z-20 max-w-7xl mx-auto h-full px-5 sm:px-10 pt-8 sm:pt-11 pb-32 sm:pb-24 flex flex-col justify-start">
          {/* Main Editorial Statement Over Image */}
          <div className="max-w-3xl space-y-2.5 sm:space-y-3 py-1">
            <h1 className="font-editorial text-[32px] sm:text-[43px] lg:text-[54px] font-bold tracking-tight text-white leading-[1.06] text-balance drop-shadow-sm max-w-2xl">
              {currentCopy.title}
            </h1>

            <p className="text-[14.5px] sm:text-[18px] text-stone-100 font-normal leading-relaxed max-w-xl drop-shadow-xs">
              {currentCopy.subtitle}
            </p>
          </div>
        </div>

        {/* Bottom Bar: CTA Button Far Bottom-Left + Centered Slider Navigation with Clear Space Between */}
        <div className="absolute bottom-5 sm:bottom-6 inset-x-0 z-30">
          <div className="max-w-7xl mx-auto px-5 sm:px-10 flex flex-col-reverse sm:grid sm:grid-cols-3 items-start sm:items-center gap-3.5 sm:gap-4">
            <div className="justify-self-start flex items-center">
              {!isLastSlide ? (
                <button
                  type="button"
                  onClick={onExplore}
                  className="px-[22px] py-3 bg-[#005EA8] hover:bg-[#00457C] text-white text-xs sm:text-[13px] font-bold uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer shadow-md whitespace-nowrap shrink-0"
                >
                  <span>{t.cta.exploreCollection}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="px-5 py-3 bg-[#F7D117] hover:bg-amber-300 text-[#191919] text-xs sm:text-[13px] font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-md"
                >
                  {t.cta.requestQuote}
                </button>
              )}
            </div>

            <div
              dir="ltr"
              className="self-center sm:justify-self-center flex items-center justify-center gap-3"
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.hero.prevSlideAria}
                className="w-9 h-9 rounded-full bg-black/35 hover:bg-[#005EA8] text-white border border-white/35 backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div
                className="flex items-center gap-2.5"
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

              <button
                type="button"
                onClick={handleNext}
                aria-label={t.hero.nextSlideAria}
                className="w-9 h-9 rounded-full bg-black/35 hover:bg-[#005EA8] text-white border border-white/35 backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="hidden sm:block" aria-hidden="true" />
          </div>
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
