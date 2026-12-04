import React from 'react';
import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { BRAND_LINKS, Language, PHOTO_ASSETS } from '../data/media';
import { Translations } from '../data/translations';
import { ZlatiborWeatherState } from '../hooks/useZlatiborWeather';
import { HuutLogo } from './HuutLogo';
import { Reveal } from './Reveal';
import { LocationWeatherPanel } from './WeatherWidget';

interface FooterProps {
  lang: Language;
  t: Translations['footer'];
  nav: Translations['nav'];
  weather: ZlatiborWeatherState;
}

export const Footer: React.FC<FooterProps> = ({ lang, t, nav, weather }) => {
  return (
    <footer
      id="weather-location"
      className="bg-[#162B20] text-[#F7F4EC] border-t border-[#C6A65F]/20 pb-[72px] lg:pb-0"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Brand Column */}
          <Reveal className="lg:col-span-4 space-y-4 sm:space-y-6">
            <a href="#top" aria-label={BRAND_LINKS.brandName} className="inline-block">
              <HuutLogo variant="full" tone="light" />
            </a>

            <p className="text-xs sm:text-sm text-[#F7F4EC]/72 leading-relaxed max-w-sm font-light">
              {t.tagline}
            </p>

            <div className="flex flex-col items-start gap-1.5">
              <a
                href={BRAND_LINKS.instagramReelsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-[#F7F4EC]/88 hover:text-[#C6A65F] transition-colors py-1"
              >
                <Instagram className="w-4 h-4 text-[#C6A65F]" strokeWidth={1.7} />
                <span>{t.instagramBtn}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href={BRAND_LINKS.bookingComUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#F7F4EC]/82 hover:text-[#C6A65F] transition-colors py-1 tabular-nums"
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C6A65F]" aria-hidden="true" />
                <span>{t.bookingComLink}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </Reveal>

          {/* Navigation Mirror (inline wrapped row on mobile/tablet, vertical list on lg) */}
          <Reveal delayMs={80} className="lg:col-span-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C6A65F]/80 mb-3 lg:mb-5">
              {t.navTitle}
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:block lg:space-y-3 text-xs sm:text-sm text-[#F7F4EC]/80">
              <li>
                <a href="#gallery" className="hover:text-[#C6A65F] transition-colors">
                  {nav.gallery}
                </a>
              </li>
              <li>
                <a href="#homes" className="hover:text-[#C6A65F] transition-colors">
                  {nav.homes}
                </a>
              </li>
              <li>
                <a href="#seasons" className="hover:text-[#C6A65F] transition-colors">
                  {nav.experience}
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#C6A65F] transition-colors">
                  {nav.testimonials}
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#C6A65F] transition-colors">
                  {nav.book}
                </a>
              </li>
            </ul>
          </Reveal>

          {/* Sleek Architectural Location Card */}
          <Reveal delayMs={150} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-md border border-[#C6A65F]/25 bg-[#214030]">
              <div className="relative h-32 sm:h-44 lg:h-48 overflow-hidden">
                <img
                  src={PHOTO_ASSETS.gardenPathway}
                  alt={t.locationCardTitle}
                  width={800}
                  height={533}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#214030] via-[#214030]/40 to-transparent"
                  aria-hidden="true"
                />
                <a
                  href={BRAND_LINKS.bookingComUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3.5 left-4 sm:top-4 sm:left-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#F7F4EC]/92 hover:text-[#C6A65F] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C6A65F]" strokeWidth={1.8} />
                  <span>{t.locationCardLabel}</span>
                </a>
              </div>

              <div className="p-5 sm:p-6 pt-2.5 sm:pt-3">
                <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-[#F7F4EC]">
                  {t.locationCardTitle}
                </h3>
                <p className="mt-1 text-xs tracking-wide text-[#C6A65F]">
                  {t.locationCardAddress}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#F7F4EC]/74 leading-relaxed font-light">
                  {t.locationCardDesc}
                </p>

                <LocationWeatherPanel lang={lang} weather={weather} />

                <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={BRAND_LINKS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#C6A65F] hover:bg-[#D5B975] text-[#162B20] text-xs sm:text-sm font-semibold tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4" strokeWidth={1.8} />
                    <span>{t.openMapsBtn}</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-[#C6A65F]/18 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 text-xs text-[#F7F4EC]/55">
          <p>{t.copyright}</p>
          <p className="tracking-wide">{BRAND_LINKS.brandName}</p>
        </div>
      </div>
    </footer>
  );
};
