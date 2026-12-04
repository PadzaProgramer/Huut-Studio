import React, { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Car,
  Compass,
  Map,
  MapPin,
  Mountain,
  Plane,
  ShoppingBag,
  Utensils,
} from 'lucide-react';
import { BRAND_LINKS, PHOTO_ASSETS } from '../data/media';
import { Translations } from '../data/translations';
import { Reveal } from './Reveal';

interface LocationSectionProps {
  t: Translations['locationSection'];
}

export const LocationSection: React.FC<LocationSectionProps> = ({ t }) => {
  const [mapLoaded, setMapLoaded] = useState(false);

  const renderDistanceIcon = (
    icon: Translations['locationSection']['distances'][number]['icon']
  ) => {
    const cls = 'w-4 h-4 text-[#8C6F30] shrink-0';
    switch (icon) {
      case 'center':
        return <Compass className={cls} strokeWidth={1.7} />;
      case 'gondola':
        return <Mountain className={cls} strokeWidth={1.7} />;
      case 'shop':
        return <ShoppingBag className={cls} strokeWidth={1.7} />;
      case 'dining':
        return <Utensils className={cls} strokeWidth={1.7} />;
      case 'city':
        return <Building2 className={cls} strokeWidth={1.7} />;
      case 'highway':
        return <Car className={cls} strokeWidth={1.7} />;
      case 'airport':
        return <Plane className={cls} strokeWidth={1.7} />;
    }
  };

  return (
    <section
      id="location"
      aria-labelledby="location-section-heading"
      className="bg-[#F7F4EC] text-[#182B21] py-12 sm:py-20 lg:py-28 border-b border-[#2B533F]/14"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-8 mb-7 sm:mb-10">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#2B533F] font-semibold mb-2 sm:mb-3">
                {t.eyebrow}
              </p>
              <h2
                id="location-section-heading"
                className="font-editorial font-normal text-[#182B21] leading-[1.08]"
                style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.35rem)' }}
              >
                {t.title}
              </h2>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-[15px] text-[#4D6357] leading-relaxed max-w-xl">
                {t.subtitle}
              </p>
            </div>

            <a
              href={BRAND_LINKS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 min-h-[44px] bg-[#2B533F] hover:bg-[#1E3D2D] text-[#F7F4EC] text-xs sm:text-sm font-medium tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap self-start lg:self-end shrink-0"
            >
              <MapPin className="w-4 h-4 text-[#C6A65F] shrink-0" strokeWidth={1.8} />
              <span>{t.openMapsBtn}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-75 shrink-0" strokeWidth={1.7} />
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left Column: Click-to-Load Lazy Google Maps Embed */}
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-md border border-[#2B533F]/18 bg-[#162B20] aspect-[16/10] sm:aspect-[16/10] lg:aspect-[4/3]">
              {mapLoaded ? (
                <iframe
                  title={t.addressLabel}
                  src={BRAND_LINKS.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <>
                  <img
                    src={PHOTO_ASSETS.summerPanorama}
                    alt={t.addressLabel}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#162B20]/90 via-[#162B20]/45 to-[#162B20]/30"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-7 text-[#F7F4EC]">
                    <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#F7F4EC]/90">
                      <MapPin className="w-3.5 h-3.5 text-[#C6A65F] shrink-0" strokeWidth={1.8} />
                      <span className="tabular-nums">{t.addressLabel}</span>
                    </div>

                    <div className="flex flex-col items-start gap-3">
                      <p className="text-xs sm:text-sm text-[#F7F4EC]/85 max-w-md font-light">
                        {t.mapPreviewNote}
                      </p>
                      <button
                        type="button"
                        onClick={() => setMapLoaded(true)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#C6A65F] hover:bg-[#D5B975] text-[#162B20] text-xs sm:text-sm font-semibold tracking-wide rounded-sm transition-colors duration-200 cursor-pointer"
                      >
                        <Map className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                        <span>{t.loadMapBtn}</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </Reveal>

          {/* Right Column: Compact Distances — Horizontal snap carousel on mobile, clean 2-col grid on lg+ */}
          <Reveal delayMs={110} className="lg:col-span-6">
            <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
              <p className="text-xs tracking-[0.18em] uppercase text-[#2B533F] font-semibold">
                {t.distancesTitle}
              </p>
              <span className="lg:hidden text-[11px] text-[#4D6357]">{t.swipeHint}</span>
            </div>

            <div className="flex lg:grid lg:grid-cols-2 gap-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 lg:pb-0 -mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
              {t.distances.map((item) => (
                <article
                  key={item.id}
                  className="flex-none w-[68vw] max-w-[235px] sm:w-[240px] lg:w-auto lg:max-w-none snap-start bg-[#FBF9F4] border border-[#2B533F]/16 rounded-md p-4 flex flex-col justify-between gap-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="w-8 h-8 rounded-sm bg-[#ECE7D9]/80 border border-[#2B533F]/14 inline-flex items-center justify-center shrink-0">
                      {renderDistanceIcon(item.icon)}
                    </span>
                    <span className="text-xs font-semibold text-[#2B533F] tabular-nums whitespace-nowrap pt-1">
                      {item.time}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-[#182B21] leading-snug">
                      {item.place}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#4D6357] leading-relaxed">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
