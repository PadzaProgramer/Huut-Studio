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
      className="bg-[#F5F2EB] text-[#1A1E1C] py-20 sm:py-28 border-t border-[#1A1E1C]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Dominant Visual Column: Interactive Architectural Slider */}
          <Reveal className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[420px] sm:min-h-[540px] lg:min-h-full overflow-hidden rounded-md bg-[#121614]">
              {CABIN_SLIDES.map((slide, idx) => (
                <img
                  key={slide.id}
                  src={slide.src}
                  alt={slide.label[lang]}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
                    idx === slideIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              ))}

              {/* Subtle Bottom Scrim for Slide Caption & Controls */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#121614]/84 via-transparent to-[#121614]/20 pointer-events-none"
                aria-hidden="true"
              />

              {/* Top Right Tabular Slide Counter */}
              <div className="absolute top-5 right-5 text-xs tracking-[0.2em] text-[#F5F2EB]/90 bg-[#121614]/55 backdrop-blur-sm px-3 py-1.5 rounded-sm tabular-nums">
                {String(slideIndex + 1).padStart(2, '0')} /{' '}
                {String(CABIN_SLIDES.length).padStart(2, '0')}
              </div>

              {/* Bottom Caption & Navigation Controls */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                <div className="text-[#F5F2EB]">
                  <h3 className="font-editorial text-2xl sm:text-3xl font-normal leading-tight">
                    {currentSlide.label[lang]}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#F5F2EB]/78 font-light">
                    {currentSlide.detail[lang]}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t.prevSlide}
                    className="min-w-[44px] min-h-[44px] rounded-full bg-[#121614]/60 hover:bg-[#B87A4B] border border-white/25 hover:border-[#B87A4B] text-[#F5F2EB] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t.nextSlide}
                    className="min-w-[44px] min-h-[44px] rounded-full bg-[#121614]/60 hover:bg-[#B87A4B] border border-white/25 hover:border-[#B87A4B] text-[#F5F2EB] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Thin Architectural Slide Selector Strip */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3">
              {CABIN_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={slide.label[lang]}
                  className="py-2 text-left cursor-pointer group"
                >
                  <span
                    className={`block h-[2px] w-full transition-colors duration-300 ${
                      idx === slideIndex
                        ? 'bg-[#B87A4B]'
                        : 'bg-[#1A1E1C]/15 group-hover:bg-[#1A1E1C]/35'
                    }`}
                  />
                  <span
                    className={`mt-2 block text-[11px] truncate transition-colors ${
                      idx === slideIndex ? 'text-[#1A1E1C] font-medium' : 'text-[#646B66]'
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
              <p className="text-xs tracking-[0.22em] uppercase text-[#B87A4B] font-medium mb-3">
                {t.eyebrow}
              </p>
              <h2
                className="font-editorial font-normal text-[#1A1E1C] leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 3.5vw, 3.2rem)' }}
              >
                {t.title}
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-[#646B66] leading-relaxed">
                {t.lead}
              </p>

              {/* Clean Architectural Specifications Strip (Unboxed Editorial Metadata) */}
              <div className="grid grid-cols-3 gap-4 py-6 my-7 border-y border-[#1A1E1C]/12">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.15em] text-[#646B66]">
                    {t.specs.capacityLabel}
                  </span>
                  <span className="mt-1 block text-sm sm:text-[15px] font-medium text-[#1A1E1C] tabular-nums">
                    {t.specs.capacityValue}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.15em] text-[#646B66]">
                    {t.specs.bedroomsLabel}
                  </span>
                  <span className="mt-1 block text-sm sm:text-[15px] font-medium text-[#1A1E1C]">
                    {t.specs.bedroomsValue}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.15em] text-[#646B66]">
                    {t.specs.ratingLabel}
                  </span>
                  <span className="mt-1 block text-sm sm:text-[15px] font-medium text-[#1A1E1C] tabular-nums">
                    {t.specs.ratingValue}
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#646B66] mb-6 leading-relaxed tabular-nums">
                {t.awardNote}
              </p>

              {/* Comforts & Architectural Amenities */}
              <p className="text-xs tracking-[0.18em] uppercase text-[#646B66] font-medium mb-4">
                {t.amenitiesTitle}
              </p>

              <ul className="divide-y divide-[#1A1E1C]/8">
                {amenities.map(({ key, icon: Icon, title, desc }) => (
                  <li key={key} className="py-3.5 flex items-start gap-3.5">
                    <Icon
                      className="w-[18px] h-[18px] text-[#B87A4B] shrink-0 mt-0.5"
                      strokeWidth={1.6}
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-medium text-[#1A1E1C]">{title}</h3>
                      <p className="mt-0.5 text-xs sm:text-[13px] text-[#646B66] leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <a
                href="#booking"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#121614] hover:bg-[#B87A4B] text-[#F5F2EB] text-sm font-medium tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap"
              >
                <span>{t.cta}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
