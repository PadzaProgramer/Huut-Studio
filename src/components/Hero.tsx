import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, MapPin, Play } from 'lucide-react';
import { BRAND_LINKS, Language, REELS_DATA, ReelItem } from '../data/media';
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
  isPrimaryPoster?: boolean;
}

/**
 * Full-bleed auto-playing ambient Hero video tile.
 * Uses a dedicated aspect-correct <img> underneath and fades the 9:16 <video> in only once
 * real frames are playing, avoiding mobile Android/iOS poster-aspect distortion, black flashes,
 * and hardware-compositor transform clipping.
 */
const HeroVideoPanel: React.FC<HeroVideoPanelProps> = ({
  reel,
  lang,
  shouldPlay,
  isPrimaryPoster = false,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
    setVideoPlaying(false);
  }, [reel.id]);

  const attemptPlay = useCallback(() => {
    const vid = videoRef.current;
    if (!vid || videoFailed || !shouldPlay) return;

    // Enforce muted & playsInline imperatively for strict mobile Chrome/Safari autoplay policies
    vid.defaultMuted = true;
    vid.muted = true;
    vid.playsInline = true;
    vid.setAttribute('muted', '');
    vid.setAttribute('playsinline', '');

    if (vid.paused) {
      vid.play().catch(() => {
        // Keep fallback image visible if OS power-saving defers autoplay until interaction
      });
    }
  }, [shouldPlay, videoFailed]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || videoFailed) return;

    if (shouldPlay) {
      attemptPlay();
    } else {
      vid.pause();
    }
  }, [shouldPlay, videoFailed, reel.id, attemptPlay]);

  // If a mobile browser deferred autoplay on initial load, unlock smoothly on first touch/pointer interaction
  useEffect(() => {
    if (!shouldPlay || videoFailed || videoPlaying) return;

    const unlockPlayback = () => {
      attemptPlay();
    };

    window.addEventListener('touchstart', unlockPlayback, { passive: true, once: true });
    window.addEventListener('pointerdown', unlockPlayback, { passive: true, once: true });
    return () => {
      window.removeEventListener('touchstart', unlockPlayback);
      window.removeEventListener('pointerdown', unlockPlayback);
    };
  }, [shouldPlay, videoFailed, videoPlaying, attemptPlay]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {/* Crisp aspect-correct fallback image underneath (prevents distorted landscape <video poster> on mobile) */}
      <img
        src={reel.posterUrl}
        alt={reel.title[lang]}
        width={1024}
        height={768}
        loading="eager"
        decoding="async"
        fetchPriority={isPrimaryPoster ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        style={{ objectPosition: reel.objectPosition ?? 'center center' }}
        className="absolute inset-0 z-0 w-full h-full object-cover select-none pointer-events-none"
      />

      {!videoFailed && (
        <video
          key={reel.id}
          ref={videoRef}
          src={reel.videoUrl}
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          preload="auto"
          aria-hidden="true"
          onLoadedMetadata={attemptPlay}
          onLoadedData={attemptPlay}
          onCanPlay={attemptPlay}
          onPlaying={() => setVideoPlaying(true)}
          onTimeUpdate={(e) => {
            if (!videoPlaying && e.currentTarget.currentTime > 0) {
              setVideoPlaying(true);
            }
          }}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 z-[1] w-full h-full object-cover object-center pointer-events-none transition-opacity duration-500 ease-out ${
            videoPlaying ? 'opacity-100' : 'opacity-0'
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
      className="relative min-h-[90svh] sm:min-h-[100svh] w-full overflow-hidden bg-black text-[#F7F4EC] flex flex-col isolate"
    >
      {/* Background Video Stage: 3 side-by-side auto-playing videos on desktop, 1 switchable auto-playing video on mobile */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {isDesktop ? (
          <div className="grid grid-cols-3 w-full h-full divide-x divide-white/10">
            {REELS_DATA.map((reel, idx) => (
              <HeroVideoPanel
                key={reel.id}
                reel={reel}
                lang={lang}
                isPrimaryPoster={idx === 0}
                shouldPlay={shouldPlay}
              />
            ))}
          </div>
        ) : (
          <HeroVideoPanel
            reel={activeMobileReel}
            lang={lang}
            isPrimaryPoster
            shouldPlay={shouldPlay}
          />
        )}

        {/* Neutral black bottom & lower-left scrim strictly behind foreground text (zero green tint) */}
        <div
          className="absolute inset-x-0 bottom-0 z-[2] h-[72%] bg-gradient-to-t from-black/84 via-black/48 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-[2] bg-gradient-to-tr from-black/52 via-black/15 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Subtle minimalist top-right weather indicator */}
      <div className="absolute top-[76px] sm:top-[84px] right-5 sm:right-8 lg:right-12 z-20">
        <HeroWeatherInline lang={lang} weather={weather} />
      </div>

      {/* Upper Spacer & Mobile/Tablet Slider Chevrons (< 1024px) centered exactly between the top navbar logo and the middle Hero emblem */}
      <div className="relative z-20 flex-1 min-h-[124px] sm:min-h-[140px] pt-[72px] sm:pt-[80px] flex items-center justify-between px-2 sm:px-5 pointer-events-none">
        {!isDesktop && REELS_DATA.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevMobileVideo}
              aria-label={t.prevVideo}
              className="pointer-events-auto min-w-[44px] min-h-[44px] text-white opacity-70 hover:opacity-100 active:scale-95 inline-flex items-center justify-center transition-all duration-200 drop-shadow-[0_1px_5px_rgba(0,0,0,0.65)] cursor-pointer"
            >
              <ChevronLeft className="w-7 h-7" strokeWidth={1.35} />
            </button>

            <button
              type="button"
              onClick={handleNextMobileVideo}
              aria-label={t.nextVideo}
              className="pointer-events-auto min-w-[44px] min-h-[44px] text-white opacity-70 hover:opacity-100 active:scale-95 inline-flex items-center justify-center transition-all duration-200 drop-shadow-[0_1px_5px_rgba(0,0,0,0.65)] cursor-pointer"
            >
              <ChevronRight className="w-7 h-7" strokeWidth={1.35} />
            </button>
          </>
        )}
      </div>

      {/* Editorial Foreground Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-20 pt-2 sm:pt-4">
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
