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
      className="relative min-h-[78svh] w-full overflow-hidden bg-[#121614] text-[#F5F2EB] flex items-end"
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
              referrerPolicy="no-referrer"
              style={{ objectPosition: season.objectPosition ?? 'center center' }}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
                isCurrent ? 'opacity-100' : 'opacity-0'
              }`}
            />
          );
        })}

        {/* Measured Contrast Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#121614]/92 via-[#121614]/45 to-[#121614]/35"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Foreground Switcher & Seasonal Story */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B87A4B] font-medium mb-3">
              {t.eyebrow}
            </p>
            <h2
              className="font-editorial font-normal text-[#F5F2EB] leading-[1.06]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.75rem)' }}
            >
              {t.title}
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#F5F2EB]/72 font-light max-w-xl">
              {t.subtitle}
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={130}>
          {/* Interactive 4-Season Tabs */}
          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="mt-10 flex flex-wrap items-center gap-2 sm:gap-3 border-b border-white/15 pb-5"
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
                  className={`px-5 py-2.5 min-h-[44px] text-sm font-medium tracking-wide rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#B87A4B] text-[#F5F2EB]'
                      : 'bg-white/8 hover:bg-white/16 text-[#F5F2EB]/80 hover:text-white backdrop-blur-sm border border-white/15'
                  }`}
                >
                  {season.label[lang]}
                </button>
              );
            })}
          </div>

          {/* Active Season Atmospheric Narrative */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.18em] uppercase text-[#F5F2EB]/60 mb-2">
                {current.period[lang]}
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl font-normal italic text-[#F5F2EB] leading-tight">
                {current.headline[lang]}
              </h3>
            </div>
            <div className="lg:col-span-7">
              <p className="text-sm sm:text-base text-[#F5F2EB]/85 leading-relaxed font-light max-w-2xl">
                {current.description[lang]}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
