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
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#121614] text-[#F5F2EB] flex flex-col justify-end isolate"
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

        {/* Full-bleed edge-to-edge muted ambient background video at 100% opacity */}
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

        {/* Measured cinematic dark vignette scrim for crisp WCAG AA legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#121614]/90 via-[#121614]/38 to-[#121614]/45 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#121614]/70 via-[#121614]/20 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Foreground Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-32">
        <div className="max-w-3xl">
          {/* Subtle architectural emblem & unboxed location metadata */}
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-[13px] tracking-[0.18em] uppercase text-[#F5F2EB]/85 mb-6">
            <HuutLogo variant="emblem" tone="light" className="opacity-90" />
            <span aria-hidden="true" className="w-6 h-px bg-[#B87A4B]" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#B87A4B]" strokeWidth={1.8} />
              {t.locationTag}
            </span>
            <span aria-hidden="true" className="text-[#F5F2EB]/40">
              ·
            </span>
            <span className="tabular-nums text-[#F5F2EB]/75">{t.ratingTag}</span>
            <HeroWeatherInline lang={lang} weather={weather} />
          </div>

          {/* Primary Editorial Display Headline */}
          <h1
            className="font-editorial font-normal text-[#F5F2EB] leading-[1.03] tracking-[-0.015em]"
            style={{ fontSize: 'clamp(2.75rem, 6vw, 5.25rem)' }}
          >
            <span className="block">{t.headlineLine1}</span>
            <span className="block italic text-[#F5F2EB]/92">{t.headlineLine2}</span>
          </h1>

          <p className="mt-6 max-w-xl text-sm sm:text-base text-[#F5F2EB]/82 leading-relaxed font-light tracking-[0.01em]">
            {t.subheadline}
          </p>

          {/* Actions: 1 Primary CTA + 1 Glassmorphic Reels Button */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="inline-flex items-center justify-center px-7 py-3.5 min-h-[48px] bg-[#B87A4B] hover:bg-[#A2673B] text-[#F5F2EB] text-sm font-medium tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {t.primaryCta}
            </a>

            <a
              href="#reels"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/25 text-[#F5F2EB] text-sm font-medium tracking-wide rounded-sm transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#B87A4B]" />
              <span>{t.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Quiet Editorial Scroll Anchor */}
        <div className="hidden sm:flex items-center justify-end mt-10">
          <a
            href="#reels"
            className="inline-flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#F5F2EB]/65 hover:text-[#F5F2EB] transition-colors duration-200"
          >
            <span>{t.scrollLabel}</span>
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  );
};
