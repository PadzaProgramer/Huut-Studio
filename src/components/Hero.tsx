import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, MapPin, Play } from 'lucide-react';
import { Language, REELS_DATA, ReelItem } from '../data/media';
import { Translations } from '../data/translations';
import { HuutLogo } from './HuutLogo';
import { HeroWeatherInline } from './WeatherWidget';
import { ZlatiborWeatherState } from '../hooks/useZlatiborWeather';

interface HeroProps {
  lang: Language;
  t: Translations['hero'];
  pauseVideo?: boolean;
  weather: ZlatiborWeatherState;
  onWatchVideos: () => void;
}

interface HeroVideoPanelProps {
  reel: ReelItem;
  lang: Language;
  shouldPlay: boolean;
}

/**
 * Single natural-color full-bleed ambient video tile with zero poster/video overlap.
 */
const HeroVideoPanel: React.FC<HeroVideoPanelProps> = ({ reel, lang, shouldPlay }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Reset frame readiness cleanly whenever the active reel changes (e.g. mobile arrow switch)
  useEffect(() => {
    setVideoReady(false);
    setVideoFailed(false);
  }, [reel.id]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || videoFailed) return;

    if (shouldPlay) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [shouldPlay, videoFailed, reel.id]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {(!videoReady || videoFailed) && (
        <img
          src={reel.posterUrl}
          alt={reel.title[lang]}
          referrerPolicy="no-referrer"
          style={{ objectPosition: reel.objectPosition ?? 'center center' }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {!videoFailed && (
        <video
          key={reel.id}
          ref={videoRef}
          src={reel.videoUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center scale-[1.04] transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
};

export const Hero: React.FC<HeroProps> = ({
  lang,
  t,
  pauseVideo = false,
  weather,
  onWatchVideos,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);
  const [mobileVideoIndex, setMobileVideoIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  // Match desktop triptych (>= 1024px) vs mobile single background video (< 1024px)
  // so mobile never decodes 3 hidden desktop streams in parallel
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Pause Hero background videos when scrolled completely out of view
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

  const shouldPlay = inView && !pauseVideo;
  const activeMobileReel = REELS_DATA[mobileVideoIndex] ?? REELS_DATA[0];

  const handlePrevMobileVideo = () => {
    setMobileVideoIndex((prev) => (prev - 1 + REELS_DATA.length) % REELS_DATA.length);
  };

  const handleNextMobileVideo = () => {
    setMobileVideoIndex((prev) => (prev + 1) % REELS_DATA.length);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-[90svh] sm:min-h-[100svh] w-full overflow-hidden bg-black text-[#F7F4EC] flex flex-col justify-end isolate"
    >
      {/* Background Video Stage: 3 side-by-side auto-playing videos on desktop, 1 switchable video on mobile */}
      <div className="absolute inset-0 overflow-hidden">
        {isDesktop ? (
          <div className="grid grid-cols-3 w-full h-full divide-x divide-white/10">
            {REELS_DATA.map((reel) => (
              <HeroVideoPanel
                key={reel.id}
                reel={reel}
                lang={lang}
                shouldPlay={shouldPlay}
              />
            ))}
          </div>
        ) : (
          <HeroVideoPanel
            reel={activeMobileReel}
            lang={lang}
            shouldPlay={shouldPlay}
          />
        )}

        {/* Neutral black bottom & lower-left scrim strictly behind foreground text (zero green tint) */}
        <div
          className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-black/84 via-black/48 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-tr from-black/52 via-black/15 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Mobile / Tablet Background Video Switcher Arrows + Quiet Video Indicator (< 1024px) */}
      {!isDesktop && REELS_DATA.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrevMobileVideo}
            aria-label={t.prevVideo}
            className="absolute left-3 sm:left-6 top-[36%] -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] rounded-full bg-black/45 hover:bg-black/70 active:scale-95 backdrop-blur-md border border-white/25 text-white inline-flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={handleNextMobileVideo}
            aria-label={t.nextVideo}
            className="absolute right-3 sm:right-6 top-[36%] -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] rounded-full bg-black/45 hover:bg-black/70 active:scale-95 backdrop-blur-md border border-white/25 text-white inline-flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.7} />
          </button>

          {/* Subtle top-right active video indicator under the fixed navbar */}
          <div className="absolute top-[74px] right-5 sm:right-8 z-20 flex items-center gap-2.5 bg-black/40 backdrop-blur-md border border-white/15 rounded-sm px-2.5 py-1.5">
            <div className="flex items-center gap-1" aria-hidden="true">
              {REELS_DATA.map((reel, idx) => (
                <span
                  key={reel.id}
                  className={`block h-[2px] rounded-full transition-all duration-300 ${
                    idx === mobileVideoIndex ? 'w-4 bg-[#C6A65F]' : 'w-2 bg-white/40'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] tracking-[0.14em] text-white/90 tabular-nums">
              {String(mobileVideoIndex + 1).padStart(2, '0')} / {String(REELS_DATA.length).padStart(2, '0')}
            </span>
          </div>
        </>
      )}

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

            <button
              type="button"
              onClick={onWatchVideos}
              className="min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-7 py-3 sm:py-3.5 min-h-[46px] sm:min-h-[48px] bg-black/45 hover:bg-black/65 backdrop-blur-md border border-[#C6A65F]/45 text-[#F7F4EC] text-[11.5px] sm:text-sm font-medium tracking-wide rounded-sm transition-all duration-200 whitespace-nowrap text-center cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#C6A65F] shrink-0" />
              <span>{t.secondaryCta}</span>
            </button>
          </div>
        </div>

        {/* Quiet Editorial Scroll Anchor */}
        <div className="hidden sm:flex items-center justify-end mt-10">
          <a
            href="#gallery"
            className="inline-flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#F7F4EC]/80 hover:text-[#C6A65F] transition-colors duration-200"
          >
            <span>{t.scrollLabel}</span>
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  );
};
