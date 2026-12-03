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
    <footer id="location" className="bg-[#121614] text-[#F5F2EB] border-t border-white/8">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Brand Column */}
          <Reveal className="lg:col-span-4 space-y-6">
            <a href="#top" aria-label={BRAND_LINKS.brandName} className="inline-block">
              <HuutLogo variant="full" tone="light" />
            </a>

            <p className="text-sm text-[#F5F2EB]/68 leading-relaxed max-w-sm font-light">
              {t.tagline}
            </p>

            <a
              href={BRAND_LINKS.instagramReelsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm text-[#F5F2EB]/85 hover:text-[#B87A4B] transition-colors py-1"
            >
              <Instagram className="w-4 h-4 text-[#B87A4B]" strokeWidth={1.7} />
              <span>{t.instagramBtn}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
          </Reveal>

          {/* Navigation Mirror */}
          <Reveal delayMs={80} className="lg:col-span-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#F5F2EB]/50 mb-5">
              {t.navTitle}
            </p>
            <ul className="space-y-3 text-sm text-[#F5F2EB]/78">
              <li>
                <a href="#reels" className="hover:text-[#B87A4B] transition-colors">
                  {nav.reels}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#B87A4B] transition-colors">
                  {nav.gallery}
                </a>
              </li>
              <li>
                <a href="#homes" className="hover:text-[#B87A4B] transition-colors">
                  {nav.homes}
                </a>
              </li>
              <li>
                <a href="#seasons" className="hover:text-[#B87A4B] transition-colors">
                  {nav.experience}
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#B87A4B] transition-colors">
                  {nav.book}
                </a>
              </li>
            </ul>
          </Reveal>

          {/* Sleek Architectural Location Card */}
          <Reveal delayMs={150} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-md border border-white/12 bg-[#1A201D]">
              <div className="relative h-44 sm:h-48 overflow-hidden">
                <img
                  src={PHOTO_ASSETS.gardenPathway}
                  alt={t.locationCardTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1A201D] via-[#1A201D]/40 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute top-4 left-5 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#F5F2EB]/85">
                  <MapPin className="w-3.5 h-3.5 text-[#B87A4B]" strokeWidth={1.8} />
                  <span>{t.locationCardLabel}</span>
                </div>
              </div>

              <div className="p-6 pt-3">
                <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-[#F5F2EB]">
                  {t.locationCardTitle}
                </h3>
                <p className="mt-1 text-xs tracking-wide text-[#B87A4B]">
                  {t.locationCardAddress}
                </p>
                <p className="mt-2.5 text-xs sm:text-sm text-[#F5F2EB]/70 leading-relaxed font-light">
                  {t.locationCardDesc}
                </p>

                <LocationWeatherPanel lang={lang} weather={weather} />

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={BRAND_LINKS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] bg-[#B87A4B] hover:bg-[#A2673B] text-[#F5F2EB] text-xs sm:text-sm font-medium tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4" strokeWidth={1.7} />
                    <span>{t.openMapsBtn}</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.7} />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F5F2EB]/50">
          <p>{t.copyright}</p>
          <p className="tracking-wide">{BRAND_LINKS.brandName}</p>
        </div>
      </div>
    </footer>
  );
};
