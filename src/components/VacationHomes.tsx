import React, { useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  Car,
  ChevronLeft,
  ChevronRight,
  Flame,
  Maximize,
  PawPrint,
  UtensilsCrossed,
  Wifi,
} from 'lucide-react';
import { CABIN_SLIDES, Language } from '../data/media';
import { Translations } from '../data/translations';
import { Reveal } from './Reveal';

interface VacationHomesProps {
  lang: Language;
  t: Translations['homes'];
}

export const VacationHomes: React.FC<VacationHomesProps> = ({ lang, t }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [showDetailsMobile, setShowDetailsMobile] = useState(false);
  const currentSlide = CABIN_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + CABIN_SLIDES.length) % CABIN_SLIDES.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % CABIN_SLIDES.length);
  };

  const amenities = [
    {
      key: 'panoramicGlass',
      icon: Maximize,
      ...t.amenities.panoramicGlass,
    },
    {
      key: 'twoBedrooms',
      icon: BedDouble,
      ...t.amenities.twoBedrooms,
    },
    {
      key: 'privateTerrace',
      icon: Flame,
      ...t.amenities.privateTerrace,
    },
    {
      key: 'petFriendly',
      icon: PawPrint,
      ...t.amenities.petFriendly,
    },
    {
      key: 'equippedKitchen',
      icon: UtensilsCrossed,
      ...t.amenities.equippedKitchen,
    },
    {
      key: 'highSpeedWifi',
      icon: Wifi,
      ...t.amenities.highSpeedWifi,
    },
    {
      key: 'privateParking',
      icon: Car,
      ...t.amenities.privateParking,
    },
  ];

  return (
    <section
      id="homes"
      className="bg-[#F7F4EC] text-[#182B21] py-12 sm:py-20 lg:py-28 border-t border-[#2B533F]/14"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Dominant Visual Column: Interactive Architectural Slider */}
          <Reveal className="lg:col-span-7 flex flex-col">
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label={t.eyebrow}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  handlePrev();
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  handleNext();
                }
              }}
              className="relative w-full aspect-[4/3] overflow-hidden rounded-md bg-[#162B20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B533F]"
            >
              {CABIN_SLIDES.map((slide, idx) => (
                <img
                  key={slide.id}
                  src={slide.src}
                  alt={slide.label[lang]}
                  width={slide.width}
                  height={slide.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: slide.objectPosition ?? 'center center' }}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
                    idx === slideIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              ))}

              {/* Subtle Bottom Scrim for Slide Caption */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#162B20]/88 via-transparent to-[#162B20]/20 pointer-events-none"
                aria-hidden="true"
              />

              {/* Top Right Tabular Slide Counter */}
              <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 text-xs tracking-[0.2em] text-[#F7F4EC]/90 bg-[#162B20]/65 backdrop-blur-sm border border-[#C6A65F]/25 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-sm tabular-nums">
                {String(slideIndex + 1).padStart(2, '0')} /{' '}
                {String(CABIN_SLIDES.length).padStart(2, '0')}
              </div>

              {/* Vertically Centered Left / Right Slider Arrows */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#162B20]/70 hover:bg-[#C6A65F] border border-[#C6A65F]/35 hover:border-[#C6A65F] text-[#F7F4EC] hover:text-[#162B20] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#162B20]/70 hover:bg-[#C6A65F] border border-[#C6A65F]/35 hover:border-[#C6A65F] text-[#F7F4EC] hover:text-[#162B20] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
              </button>

              {/* Bottom Left Caption */}
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-8 pointer-events-none">
                <div className="text-[#F7F4EC] min-w-0 max-w-xl">
                  <h3 className="font-editorial text-xl sm:text-3xl font-normal leading-tight">
                    {currentSlide.label[lang]}
                  </h3>
                  <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-[#F7F4EC]/80 font-light line-clamp-2">
                    {currentSlide.detail[lang]}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Thin Architectural Slide Selector Strip (compact bars on mobile, wrapping full labels on sm+/lg+) */}
            <div className="grid grid-cols-6 gap-1.5 sm:flex sm:flex-wrap sm:gap-x-5 sm:gap-y-2 mt-2.5 sm:mt-3">
              {CABIN_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={slide.label[lang]}
                  aria-current={idx === slideIndex ? 'true' : undefined}
                  className="py-2 text-left cursor-pointer group"
                >
                  <span
                    className={`block h-[2px] w-full transition-colors duration-300 ${
                      idx === slideIndex
                        ? 'bg-[#2B533F]'
                        : 'bg-[#2B533F]/18 group-hover:bg-[#2B533F]/45'
                    }`}
                  />
                  <span
                    className={`hidden sm:block mt-2 text-[11px] leading-snug transition-colors ${
                      idx === slideIndex ? 'text-[#182B21] font-medium' : 'text-[#4D6357]'
                    }`}
                  >
                    {slide.label[lang]}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          {/* Right Editorial Details & Amenities Column */}
          <Reveal delayMs={140} className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#2B533F] font-semibold mb-2 sm:mb-3">
                {t.eyebrow}
              </p>
              <h2
                className="font-editorial font-normal text-[#182B21] leading-[1.08]"
                style={{ fontSize: 'clamp(1.95rem, 3.5vw, 3.2rem)' }}
              >
                {t.title}
              </h2>
              <p className="mt-3 sm:mt-4 text-xs sm:text-[15px] text-[#4D6357] leading-relaxed">
                {t.lead}
              </p>

              {/* Clean Architectural Specifications Strip (Unboxed Editorial Metadata) */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 py-4 my-5 sm:py-6 sm:my-7 border-y border-[#2B533F]/16">
                <div>
                  <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#4D6357]">
                    {t.specs.capacityLabel}
                  </span>
                  <span className="mt-1 block text-xs sm:text-[15px] font-medium text-[#182B21] tabular-nums">
                    {t.specs.capacityValue}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#4D6357]">
                    {t.specs.bedroomsLabel}
                  </span>
                  <span className="mt-1 block text-xs sm:text-[15px] font-medium text-[#182B21]">
                    {t.specs.bedroomsValue}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#4D6357]">
                    {t.specs.ratingLabel}
                  </span>
                  <span className="mt-1 block text-xs sm:text-[15px] font-medium text-[#2B533F] tabular-nums">
                    {t.specs.ratingValue}
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#4D6357] mb-4 sm:mb-6 leading-relaxed tabular-nums">
                {t.awardNote}
              </p>

              {/* Comforts & Architectural Amenities (Grouped 2-col compact grid on mobile, full list on sm+) */}
              <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                <p className="text-xs tracking-[0.18em] uppercase text-[#4D6357] font-medium">
                  {t.amenitiesTitle}
                </p>
                <button
                  type="button"
                  onClick={() => setShowDetailsMobile((prev) => !prev)}
                  className="sm:hidden py-1.5 text-[11px] font-medium text-[#2B533F] underline underline-offset-4 cursor-pointer"
                >
                  {showDetailsMobile ? t.hideAmenityDetails : t.showAmenityDetails}
                </button>
              </div>

              <ul
                className={
                  showDetailsMobile
                    ? 'divide-y divide-[#2B533F]/10'
                    : 'grid grid-cols-2 gap-x-3 gap-y-2.5 sm:block sm:divide-y sm:divide-[#2B533F]/10'
                }
              >
                {amenities.map(({ key, icon: Icon, title, desc }) => (
                  <li
                    key={key}
                    className={
                      showDetailsMobile
                        ? 'py-2.5 sm:py-3.5 flex items-start gap-3'
                        : 'py-1.5 sm:py-3.5 flex items-start gap-2.5 sm:gap-3.5 last:col-span-2 sm:last:col-span-1'
                    }
                  >
                    <Icon
                      className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#8C6F30] shrink-0 mt-0.5"
                      strokeWidth={1.6}
                    />
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-medium text-[#182B21] leading-snug">
                        {title}
                      </h3>
                      <p
                        className={`${
                          showDetailsMobile ? 'block' : 'hidden sm:block'
                        } mt-0.5 text-xs sm:text-[13px] text-[#4D6357] leading-relaxed`}
                      >
                        {desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 sm:mt-8 pt-2">
              <a
                href="#booking"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] sm:min-h-[48px] bg-[#2B533F] hover:bg-[#1E3D2D] text-[#F7F4EC] text-sm font-medium tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap"
              >
                <span>{t.cta}</span>
                <ArrowRight className="w-4 h-4 text-[#C6A65F]" strokeWidth={1.8} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
