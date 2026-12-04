import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, MapPin, Play } from 'lucide-react';
import { HERO_MEDIA, Language } from '../data/media';
import { Translations } from '../data/translations';
import { HuutLogo } from './HuutLogo';
import { HeroWeatherInline } from './WeatherWidget';
import { ZlatiborWeatherState } from '../hooks/useZlatiborWeather';

interface HeroProps {
  lang: Language;
  t: Translations['hero'];
  pauseVideo?: boolean;
  weather: ZlatiborWeatherState;
}

export const Hero: React.FC<HeroProps> = ({ lang, t, pauseVideo = false, weather }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Pause Hero background video when scrolled completely out of view
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Sync play/pause so Hero never competes with fullscreen Reels modal or off-screen scrolling
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || videoFailed) return;

    if (inView && !pauseVideo) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [inView, pauseVideo, videoFailed]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-[90svh] sm:min-h-[100svh] w-full overflow-hidden bg-black text-[#F7F4EC] flex flex-col justify-end isolate"
    >
      {/* Full-Viewport Background Video with Clean Zero-Overlap Poster Fallback */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Render fallback poster strictly until video delivers its first frame (never double-exposed) */}
        {(!videoReady || videoFailed) && (
          <img
            src={HERO_MEDIA.posterUrl}
            alt={HERO_MEDIA.alt[lang]}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}

        {/* Full-bleed edge-to-edge muted ambient background video in natural un-tinted color */}
        {!videoFailed && (
          <video
            ref={videoRef}
            src={HERO_MEDIA.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedData={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Neutral black bottom & lower-left scrim strictly behind foreground text (zero green tint) */}
        <div
          className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-black/82 via-black/48 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-tr from-black/50 via-black/15 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Foreground Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-20 pt-24 sm:pt-32">
        <div className="max-w-3xl [text-shadow:0_2px_14px_rgba(0,0,0,0.65)]">
          {/* Official HUUT emblem & unboxed location metadata */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 sm:gap-3 text-[11px] sm:text-[13px] tracking-[0.16em] sm:tracking-[0.18em] uppercase text-[#F7F4EC]/95 mb-4 sm:mb-6">
            <HuutLogo variant="emblem" tone="light" />
            <span aria-hidden="true" className="hidden sm:inline-block w-6 h-px bg-[#C6A65F]" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C6A65F]" strokeWidth={1.8} />
              {t.locationTag}
            </span>
            <span aria-hidden="true" className="text-[#F7F4EC]/50">
              ·
            </span>
            <span className="tabular-nums text-[#F7F4EC]/90">{t.ratingTag}</span>
            <HeroWeatherInline lang={lang} weather={weather} />
          </div>

          {/* Primary Editorial Display Headline */}
          <h1
            className="font-editorial font-normal text-[#F7F4EC] leading-[1.03] tracking-[-0.015em]"
            style={{ fontSize: 'clamp(2.45rem, 6vw, 5.25rem)' }}
          >
            <span className="block">{t.headlineLine1}</span>
            <span className="block italic text-[#F7F4EC]/95">{t.headlineLine2}</span>
          </h1>

          <p className="mt-4 sm:mt-6 max-w-xl text-sm sm:text-base text-[#F7F4EC]/92 leading-relaxed font-light tracking-[0.01em]">
            {t.subheadline}
          </p>

          {/* Actions: Side-by-side 2-col row on mobile, inline flex on sm+ */}
          <div className="mt-6 sm:mt-9 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4 max-w-md sm:max-w-none [text-shadow:none]">
            <a
              href="#booking"
              className="min-w-0 inline-flex items-center justify-center px-2.5 sm:px-7 py-3 sm:py-3.5 min-h-[46px] sm:min-h-[48px] bg-[#C6A65F] hover:bg-[#D5B975] text-[#162B20] text-[11.5px] sm:text-sm font-semibold tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap text-center"
            >
              {t.primaryCta}
            </a>

            <a
              href="#reels"
              className="min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-7 py-3 sm:py-3.5 min-h-[46px] sm:min-h-[48px] bg-black/45 hover:bg-black/65 backdrop-blur-md border border-[#C6A65F]/45 text-[#F7F4EC] text-[11.5px] sm:text-sm font-medium tracking-wide rounded-sm transition-all duration-200 whitespace-nowrap text-center"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#C6A65F] shrink-0" />
              <span>{t.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Quiet Editorial Scroll Anchor */}
        <div className="hidden sm:flex items-center justify-end mt-10">
          <a
            href="#reels"
            className="inline-flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#F7F4EC]/70 hover:text-[#C6A65F] transition-colors duration-200"
          >
            <span>{t.scrollLabel}</span>
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  );
};
