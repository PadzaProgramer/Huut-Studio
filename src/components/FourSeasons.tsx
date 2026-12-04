import React, { useState } from 'react';
import { Language, SEASONS_DATA, SeasonKey } from '../data/media';
import { Translations } from '../data/translations';
import { Reveal } from './Reveal';

interface FourSeasonsProps {
  lang: Language;
  t: Translations['seasons'];
}

export const FourSeasons: React.FC<FourSeasonsProps> = ({ lang, t }) => {
  const [activeSeason, setActiveSeason] = useState<SeasonKey>('winter');
  const current = SEASONS_DATA.find((s) => s.key === activeSeason) ?? SEASONS_DATA[0];

  return (
    <section
      id="seasons"
      className="relative min-h-[58svh] sm:min-h-[74svh] lg:min-h-[78svh] w-full overflow-hidden bg-[#162B20] text-[#F7F4EC] flex items-end"
    >
      {/* Cross-fading Full-Bleed Seasonal Photographs */}
      <div className="absolute inset-0">
        {SEASONS_DATA.map((season) => {
          const isCurrent = season.key === activeSeason;
          return (
            <img
              key={season.key}
              src={season.imageUrl}
              alt={`${season.label[lang]} — ${season.headline[lang]}`}
              width={1600}
              height={1067}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              style={{ objectPosition: season.objectPosition ?? 'center center' }}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
                isCurrent ? 'opacity-100' : 'opacity-0'
              }`}
            />
          );
        })}

        {/* Measured Forest-Green Contrast Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#162B20]/94 via-[#162B20]/46 to-[#162B20]/35"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Foreground Switcher & Seasonal Story */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-20 lg:py-24">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#C6A65F] font-medium mb-2 sm:mb-3">
              {t.eyebrow}
            </p>
            <h2
              className="font-editorial font-normal text-[#F7F4EC] leading-[1.06]"
              style={{ fontSize: 'clamp(1.95rem, 4.2vw, 3.75rem)' }}
            >
              {t.title}
            </h2>
            <p className="mt-2.5 sm:mt-3 text-xs sm:text-[15px] text-[#F7F4EC]/75 font-light max-w-xl">
              {t.subtitle}
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={130}>
          {/* Interactive 4-Season Tabs (single horizontal row on mobile) */}
          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="mt-6 sm:mt-10 flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-3 border-b border-[#C6A65F]/20 pb-4 sm:pb-5 overflow-x-auto no-scrollbar"
          >
            {SEASONS_DATA.map((season) => {
              const isSelected = season.key === activeSeason;
              return (
                <button
                  key={season.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSeason(season.key)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 min-h-[40px] sm:min-h-[44px] text-xs sm:text-sm tracking-wide rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#C6A65F] text-[#162B20] font-semibold'
                      : 'bg-[#2B533F]/45 hover:bg-[#2B533F]/75 text-[#F7F4EC]/85 hover:text-white font-medium backdrop-blur-sm border border-[#C6A65F]/25'
                  }`}
                >
                  {season.label[lang]}
                </button>
              );
            })}
          </div>

          {/* Active Season Atmospheric Narrative */}
          <div className="mt-5 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-end">
            <div className="lg:col-span-5">
              <p className="text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#C6A65F]/85 mb-1.5 sm:mb-2">
                {current.period[lang]}
              </p>
              <h3 className="font-editorial text-2xl sm:text-4xl font-normal italic text-[#F7F4EC] leading-tight">
                {current.headline[lang]}
              </h3>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-base text-[#F7F4EC]/86 leading-relaxed font-light max-w-2xl">
                {current.description[lang]}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
