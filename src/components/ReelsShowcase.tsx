import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { BRAND_LINKS, Language, REELS_DATA, ReelItem } from '../data/media';
import { Translations } from '../data/translations';
import { Reveal } from './Reveal';

interface ReelsShowcaseProps {
  lang: Language;
  t: Translations['reels'];
  activeIndex: number | null;
  onActiveIndexChange: (index: number | null) => void;
}

interface ReelCardProps {
  reel: ReelItem;
  index: number;
  lang: Language;
  watchLabel: string;
  pausePreview: boolean;
  onSelect: () => void;
}

/**
 * Isolated vertical 9:16 Reel card with viewport-aware playback and zero poster/video bleed-through.
 */
const ReelCard: React.FC<ReelCardProps> = ({
  reel,
  index,
  lang,
  watchLabel,
  pausePreview,
  onSelect,
}) => {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoErrored, setVideoErrored] = useState(false);

  // Only decode and play card preview video while card is visible in viewport
  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || videoErrored) return;

    if (inView && !pausePreview) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [inView, pausePreview, videoErrored]);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onSelect}
      aria-label={`${watchLabel}: ${reel.title[lang]}`}
      className="group block relative flex-none w-[62vw] max-w-[250px] sm:w-[44vw] sm:max-w-[320px] lg:w-full lg:max-w-none snap-center aspect-[9/16] overflow-hidden rounded-lg bg-black text-left cursor-pointer focus-visible:outline-[#C6A65F] isolate"
    >
      {/* Unified media viewport wrapper so scale never creates seams between layers */}
      <div className="absolute inset-0 overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03]">
        {/* Poster shown strictly until the MP4 renders its first clean frame */}
        {(!videoReady || videoErrored) && (
          <img
            src={reel.posterUrl}
            alt={reel.title[lang]}
            referrerPolicy="no-referrer"
            style={{ objectPosition: reel.objectPosition ?? 'center center' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Authentic @huut_zlatibor vertical 9:16 MP4 preview (slight scale-104 crops baked letterbox edges) */}
        {!videoErrored && (
          <video
            ref={videoRef}
            src={reel.videoUrl}
            muted
            loop
            playsInline
            preload="metadata"
            onLoadedData={() => setVideoReady(true)}
            onError={() => setVideoErrored(true)}
            className={`absolute inset-0 w-full h-full object-cover scale-[1.04] transition-opacity duration-300 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>

      {/* Subtle neutral bottom-only scrim strictly behind caption (zero green tint over video) */}
      <div
        className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-black/70 via-black/25 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Top quiet metadata: index & tabular duration */}
      <div className="absolute top-4 inset-x-4 flex items-center justify-between text-xs text-white/95 tabular-nums tracking-wider pointer-events-none">
        <span className="font-light text-white/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="font-medium bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-sm border border-white/15">
          {reel.duration}
        </span>
      </div>

      {/* Center subtle play affordance */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-md border border-white/30 flex items-center justify-center transition-all duration-200 group-hover:scale-110 group-hover:bg-[#C6A65F] group-hover:border-[#C6A65F]">
          <Play className="w-5 h-5 text-white group-hover:text-[#162B20] fill-current ml-0.5 transition-colors duration-200" />
        </span>
      </div>

      {/* Bottom editorial reel title & caption */}
      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 pointer-events-none">
        <p className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#C6A65F] mb-1 sm:mb-1.5">
          {BRAND_LINKS.instagramHandle}
        </p>
        <h3 className="font-editorial text-xl sm:text-2xl font-normal text-[#F7F4EC] leading-tight">
          {reel.title[lang]}
        </h3>
        <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-xs text-[#F7F4EC]/80 line-clamp-2 font-light leading-relaxed">
          {reel.subtitle[lang]}
        </p>
      </div>
    </button>
  );
};

export const ReelsShowcase: React.FC<ReelsShowcaseProps> = ({
  lang,
  t,
  activeIndex,
  onActiveIndexChange,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoErrored, setVideoErrored] = useState(false);

  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const activeReel: ReelItem | null = activeIndex !== null ? REELS_DATA[activeIndex] : null;

  const openReel = (index: number) => {
    setIsPlaying(true);
    setProgress(0);
    setVideoLoaded(false);
    setVideoErrored(false);
    onActiveIndexChange(index);
  };

  const closeReel = useCallback(() => {
    onActiveIndexChange(null);
    setProgress(0);
  }, [onActiveIndexChange]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    setIsPlaying(true);
    setProgress(0);
    setVideoLoaded(false);
    setVideoErrored(false);
    onActiveIndexChange((activeIndex + 1) % REELS_DATA.length);
  }, [activeIndex, onActiveIndexChange]);

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    setIsPlaying(true);
    setProgress(0);
    setVideoLoaded(false);
    setVideoErrored(false);
    onActiveIndexChange((activeIndex - 1 + REELS_DATA.length) % REELS_DATA.length);
  }, [activeIndex, onActiveIndexChange]);

  // Reset playback readiness whenever activeIndex changes externally (e.g. from Hero)
  useEffect(() => {
    if (activeIndex !== null) {
      setIsPlaying(true);
      setProgress(0);
      setVideoLoaded(false);
      setVideoErrored(false);
    }
  }, [activeIndex]);

  // Keyboard navigation & scroll lock when lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeReel();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeReel, goNext, goPrev]);

  // Sync play/pause & mute state on modal HTML5 video element
  useEffect(() => {
    const vid = modalVideoRef.current;
    if (!vid || videoErrored || activeIndex === null) return;

    vid.muted = isMuted;
    if (isPlaying) {
      vid.play().catch(() => {
        // If browser blocks unmuted autoplay, gracefully fall back to muted playback
        if (!vid.muted) {
          vid.muted = true;
          setIsMuted(true);
          vid.play().catch(() => {});
        }
      });
    } else {
      vid.pause();
    }
  }, [isPlaying, isMuted, activeIndex, videoErrored]);

  const handleTimeUpdate = () => {
    const vid = modalVideoRef.current;
    if (!vid || !vid.duration || Number.isNaN(vid.duration)) return;
    setProgress((vid.currentTime / vid.duration) * 100);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    setProgress(ratio * 100);
    if (modalVideoRef.current && modalVideoRef.current.duration && !videoErrored) {
      modalVideoRef.current.currentTime = ratio * modalVideoRef.current.duration;
    }
  };

  return (
    <section
      id="reels"
      className="bg-[#162B20] text-[#F7F4EC] py-12 sm:py-20 lg:py-28 border-t border-[#C6A65F]/20"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8 mb-6 sm:mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C6A65F] font-medium mb-2 sm:mb-3">
                {t.eyebrow}
              </p>
              <h2
                className="font-editorial font-normal text-[#F7F4EC] leading-[1.08]"
                style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.4rem)' }}
              >
                {t.title}
              </h2>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-[15px] text-[#F7F4EC]/75 leading-relaxed font-light max-w-xl">
                {t.subtitle}
              </p>
            </div>

            <a
              href={BRAND_LINKS.instagramReelsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3.5 min-h-[44px] border border-[#C6A65F]/35 hover:border-[#C6A65F] bg-[#2B533F]/50 hover:bg-[#2B533F] text-[#F7F4EC] text-xs sm:text-sm font-medium tracking-wide rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 self-start lg:self-end"
            >
              <Instagram className="w-4 h-4 text-[#C6A65F]" strokeWidth={1.7} />
              <span>{t.followCta}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.6} />
            </a>
          </div>
        </Reveal>

        {/* Mobile swipe hint */}
        <p className="lg:hidden text-[11px] uppercase tracking-[0.16em] text-[#C6A65F]/80 mb-3">
          {t.swipeHint}
        </p>

        {/* Horizontal snap-scroll carousel on mobile, balanced 3-column editorial grid on desktop */}
        <Reveal delayMs={120}>
          <div className="flex lg:grid lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
            {REELS_DATA.map((reel, idx) => (
              <ReelCard
                key={reel.id}
                reel={reel}
                index={idx}
                lang={lang}
                watchLabel={t.watchLabel}
                pausePreview={activeIndex !== null}
                onSelect={() => openReel(idx)}
              />
            ))}
          </div>
        </Reveal>
      </div>

      {/* Fullscreen Vertical 9:16 Video Lightbox Modal */}
      {activeReel && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0D1B14]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title[lang]}
          onClick={closeReel}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeReel}
            aria-label={t.close}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 min-w-[44px] min-h-[44px] rounded-full bg-[#2B533F]/60 hover:bg-[#C6A65F] text-[#F7F4EC] hover:text-[#162B20] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.8} />
          </button>

          {/* Desktop Prev Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label={t.prevReel}
            className="hidden sm:inline-flex items-center justify-center min-w-[48px] min-h-[48px] rounded-full bg-[#2B533F]/60 hover:bg-[#C6A65F] text-[#F7F4EC] hover:text-[#162B20] mr-5 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.6} />
          </button>

          {/* Strict 9:16 Vertical Player Frame (Height-driven so aspect ratio never breaks on short viewports) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-[min(84svh,760px)] aspect-[9/16] max-w-[calc(100vw-2rem)] rounded-lg overflow-hidden bg-black border border-white/15 shadow-2xl isolate"
          >
            {/* Poster shown strictly until the video frame is ready or if playback errors */}
            {(!videoLoaded || videoErrored) && (
              <img
                src={activeReel.posterUrl}
                alt={activeReel.title[lang]}
                referrerPolicy="no-referrer"
                style={{ objectPosition: activeReel.objectPosition ?? 'center center' }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}

            {/* Authentic Vertical MP4 Stream — 100% opaque, zero double-exposure */}
            {!videoErrored && (
              <video
                key={activeReel.id}
                ref={modalVideoRef}
                src={activeReel.videoUrl}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="auto"
                onLoadedData={() => setVideoLoaded(true)}
                onTimeUpdate={handleTimeUpdate}
                onError={() => setVideoErrored(true)}
                className={`absolute inset-0 w-full h-full object-cover scale-[1.04] transition-opacity duration-200 ${
                  videoLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            {/* Neutral Edge-Only Scrims for Controls & Caption (zero green tint over video) */}
            <div
              className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/50 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Top Progress Bar & Reel Header */}
            <div className="absolute top-0 inset-x-0 p-4 z-10">
              <div
                onClick={handleSeek}
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
                className="w-full h-1.5 bg-white/25 rounded-full overflow-hidden cursor-pointer mb-3.5"
              >
                <div
                  className="h-full bg-[#C6A65F] transition-[width] duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-[#F7F4EC]/90">
                <span className="font-medium tracking-wide">{BRAND_LINKS.instagramHandle}</span>
                <span className="tabular-nums text-[#F7F4EC]/75">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(REELS_DATA.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Tap Center to Play/Pause */}
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? t.pause : t.play}
              className="absolute inset-0 z-0 flex items-center justify-center cursor-pointer"
            >
              {!isPlaying && (
                <span className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-md border border-white/35 flex items-center justify-center">
                  <Play className="w-6 h-6 text-white fill-current ml-0.5" />
                </span>
              )}
            </button>

            {/* Bottom Controls & Story Caption */}
            <div className="absolute bottom-0 inset-x-0 p-5 z-10">
              <h3 className="font-editorial text-2xl font-normal text-[#F7F4EC] leading-snug">
                {activeReel.title[lang]}
              </h3>
              <p className="mt-1 text-xs text-[#F7F4EC]/80 leading-relaxed font-light">
                {activeReel.subtitle[lang]}
              </p>

              <div className="mt-4 pt-3.5 border-t border-[#C6A65F]/20 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? t.pause : t.play}
                    className="min-w-[40px] min-h-[40px] rounded-full bg-[#2B533F]/70 hover:bg-[#C6A65F] text-[#F7F4EC] hover:text-[#162B20] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? t.unmute : t.mute}
                    className="min-w-[40px] min-h-[40px] rounded-full bg-[#2B533F]/70 hover:bg-[#C6A65F] text-[#F7F4EC] hover:text-[#162B20] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>

                <a
                  href={activeReel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F7F4EC] hover:text-[#C6A65F] transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#C6A65F]" />
                  <span>{t.openOnInstagram}</span>
                </a>
              </div>

              {/* Mobile Prev/Next Row */}
              <div className="flex sm:hidden items-center justify-between mt-3 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1 text-xs text-[#F7F4EC]/75 min-h-[40px] px-2 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{t.prevReel}</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1 text-xs text-[#F7F4EC]/75 min-h-[40px] px-2 cursor-pointer"
                >
                  <span>{t.nextReel}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Next Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label={t.nextReel}
            className="hidden sm:inline-flex items-center justify-center min-w-[48px] min-h-[48px] rounded-full bg-[#2B533F]/60 hover:bg-[#C6A65F] text-[#F7F4EC] hover:text-[#162B20] ml-5 transition-colors cursor-pointer shrink-0"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={1.6} />
          </button>
        </div>
      )}
    </section>
  );
};
