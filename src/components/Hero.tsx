import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, MapPin, Play } from 'lucide-react';
import { BRAND_LINKS, Language, REELS_DATA, ReelItem } from '../data/media';
import { Translations } from '../data/translations';
import { HuutLogo } from './HuutLogo';
import { HeroWeatherInline } from './WeatherWidget';
import { ZlatiborWeatherState } from '../hooks/useZlatiborWeather';

interface NetworkInformationLike {
  saveData?: boolean;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
}

interface NavigatorWithConnection extends Navigator {
  connection?: NetworkInformationLike;
}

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
  loadVideo: boolean;
  isPrimaryPoster?: boolean;
  onActivate?: () => void;
}

/**
 * Lightweight video/poster tile:
 * - Renders only an eager poster image until `loadVideo` becomes true.
 * - Uses native `<video preload="none" poster={reel.posterUrl}>` once activated.
 */
const HeroVideoPanel: React.FC<HeroVideoPanelProps> = ({
  reel,
  lang,
  shouldPlay,
  loadVideo,
  isPrimaryPoster = false,
  onActivate,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
  }, [reel.id]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !loadVideo || videoFailed) return;

    if (shouldPlay) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [shouldPlay, loadVideo, videoFailed, reel.id]);

  const showStaticPoster = !loadVideo || videoFailed;

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-black"
      onMouseEnter={onActivate}
      onClick={onActivate}
    >
      {showStaticPoster ? (
        <img
          src={reel.posterUrl}
          alt={reel.title[lang]}
          width={900}
          height={1600}
          loading="eager"
          decoding="async"
          fetchPriority={isPrimaryPoster ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          style={{ objectPosition: reel.objectPosition ?? 'center center' }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <video
          key={reel.id}
          ref={videoRef}
          src={reel.videoUrl}
          poster={reel.posterUrl}
          muted
          loop
          playsInline
          preload="none"
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.04]"
        />
      )}
    </div>
  );
};

const getSaveDataEnabled = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as NavigatorWithConnection).connection;
  return Boolean(conn?.saveData);
};

const getReducedMotionEnabled = (): boolean => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
  const [mobileVideoRequested, setMobileVideoRequested] = useState(false);
  const [activatedDesktopPanels, setActivatedDesktopPanels] = useState<Record<number, boolean>>({
    0: true,
  });
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const [posterOnlyMode, setPosterOnlyMode] = useState<boolean>(
    () => getSaveDataEnabled() || getReducedMotionEnabled()
  );

  // Respect prefers-reduced-motion and navigator.connection.saveData at all times
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const conn = (navigator as NavigatorWithConnection).connection;

    const updatePreferences = () => {
      setPosterOnlyMode(Boolean(conn?.saveData) || motionMq.matches);
    };

    updatePreferences();
    motionMq.addEventListener('change', updatePreferences);
    conn?.addEventListener?.('change', updatePreferences);

    return () => {
      motionMq.removeEventListener('change', updatePreferences);
      conn?.removeEventListener?.('change', updatePreferences);
    };
  }, []);

  // Match desktop triptych (>= 1024px) vs mobile single background (< 1024px)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Pause active Hero video when scrolled out of view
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

  const shouldPlay = inView && !pauseVideo && !posterOnlyMode;
  const activeMobileReel = REELS_DATA[mobileVideoIndex] ?? REELS_DATA[0];

  const handleActivateDesktopPanel = (index: number) => {
    if (posterOnlyMode) return;
    setActivatedDesktopPanels((prev) => (prev[index] ? prev : { ...prev, [index]: true }));
  };

  const handlePrevMobileVideo = () => {
    setMobileVideoRequested(false);
    setMobileVideoIndex((prev) => (prev - 1 + REELS_DATA.length) % REELS_DATA.length);
  };

  const handleNextMobileVideo = () => {
    setMobileVideoRequested(false);
    setMobileVideoIndex((prev) => (prev + 1) % REELS_DATA.length);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-[90svh] sm:min-h-[100svh] w-full overflow-hidden bg-black text-[#F7F4EC] flex flex-col justify-end isolate"
    >
      {/* Background Video Stage:
          - Desktop: 3-column triptych; only 1st video auto-plays, 2nd & 3rd stay static posters until hover/click.
          - Mobile: poster + discreet Play button (no autoplay; video loads only on tap).
          - Save-Data / Reduced-Motion: always static poster only. */}
      <div className="absolute inset-0 overflow-hidden">
        {isDesktop ? (
          <div className="grid grid-cols-3 w-full h-full divide-x divide-white/10">
            {REELS_DATA.map((reel, idx) => {
              const isPanelActive = !posterOnlyMode && Boolean(activatedDesktopPanels[idx]);
              return (
                <HeroVideoPanel
                  key={reel.id}
                  reel={reel}
                  lang={lang}
                  isPrimaryPoster={idx === 0}
                  loadVideo={isPanelActive}
                  shouldPlay={shouldPlay && isPanelActive}
                  onActivate={idx > 0 ? () => handleActivateDesktopPanel(idx) : undefined}
                />
              );
            })}
          </div>
        ) : (
          <HeroVideoPanel
            reel={activeMobileReel}
            lang={lang}
            isPrimaryPoster
            loadVideo={!posterOnlyMode && mobileVideoRequested}
            shouldPlay={shouldPlay && mobileVideoRequested}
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

      {/* Subtle minimalist top-right weather indicator (replaces 01 / 03 slide pill) */}
      <div className="absolute top-[76px] sm:top-[84px] right-5 sm:right-8 lg:right-12 z-20">
        <HeroWeatherInline lang={lang} weather={weather} />
      </div>

      {/* Mobile / Tablet Controls (< 1024px): Discreet Play button + clean bare chevron arrows */}
      {!isDesktop && (
        <>
          {!posterOnlyMode && !mobileVideoRequested && (
            <button
              type="button"
              onClick={() => setMobileVideoRequested(true)}
              aria-label={lang === 'sr' ? 'Pusti pozadinski video' : 'Play background video'}
              className="absolute left-1/2 top-[36%] -translate-x-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-black/45 hover:bg-black/65 active:scale-95 backdrop-blur-md border border-white/30 text-white inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current text-[#C6A65F] ml-0.5" />
            </button>
          )}

          {REELS_DATA.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevMobileVideo}
                aria-label={t.prevVideo}
                className="absolute left-2 sm:left-5 top-[36%] -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] text-white opacity-70 hover:opacity-100 active:scale-95 inline-flex items-center justify-center transition-all duration-200 drop-shadow-[0_1px_5px_rgba(0,0,0,0.65)] cursor-pointer"
              >
                <ChevronLeft className="w-7 h-7" strokeWidth={1.35} />
              </button>

              <button
                type="button"
                onClick={handleNextMobileVideo}
                aria-label={t.nextVideo}
                className="absolute right-2 sm:right-5 top-[36%] -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] text-white opacity-70 hover:opacity-100 active:scale-95 inline-flex items-center justify-center transition-all duration-200 drop-shadow-[0_1px_5px_rgba(0,0,0,0.65)] cursor-pointer"
              >
                <ChevronRight className="w-7 h-7" strokeWidth={1.35} />
              </button>
            </>
          )}
        </>
      )}

      {/* Editorial Foreground Content (pointer-events-none wrapper preserves hover/click on desktop right panels) */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-20 pt-24 sm:pt-32 pointer-events-none">
        <div className="max-w-3xl [text-shadow:0_2px_14px_rgba(0,0,0,0.65)] pointer-events-auto">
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
            <a
              href={BRAND_LINKS.bookingComUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tabular-nums text-[#F7F4EC]/90 hover:text-[#C6A65F] underline decoration-[#C6A65F]/50 underline-offset-4 transition-colors duration-200"
            >
              {t.ratingTag}
            </a>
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
            className="pointer-events-auto inline-flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#F7F4EC]/80 hover:text-[#C6A65F] transition-colors duration-200"
          >
            <span>{t.scrollLabel}</span>
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  );
};
