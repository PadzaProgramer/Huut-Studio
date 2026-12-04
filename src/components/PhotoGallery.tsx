import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Images, Maximize2, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryCategory, Language, REELS_DATA } from '../data/media';
import { Translations } from '../data/translations';
import { ReelsShowcase } from './ReelsShowcase';
import { Reveal } from './Reveal';

export type GalleryMediaTab = 'photos' | 'videos';

interface PhotoGalleryProps {
  lang: Language;
  t: Translations['gallery'];
  reelsT: Translations['reels'];
  activeTab: GalleryMediaTab;
  onTabChange: (tab: GalleryMediaTab) => void;
  activeReelIndex: number | null;
  onActiveReelIndexChange: (index: number | null) => void;
}

const FILTER_KEYS: GalleryCategory[] = ['all', 'exterior', 'interior', 'details', 'night'];
const MOBILE_PREVIEW_COUNT = 6;

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  lang,
  t,
  reelsT,
  activeTab,
  onTabChange,
  activeReelIndex,
  onActiveReelIndexChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const dragOffsetRef = useRef(0);
  const swipeAxisRef = useRef<'x' | 'y' | null>(null);
  const didSwipeRef = useRef(false);

  const visiblePhotos = useMemo(() => {
    if (selectedCategory === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setDragOffsetX(0);
    setIsDragging(false);
    dragStartRef.current = null;
    dragOffsetRef.current = 0;
    swipeAxisRef.current = null;
  }, []);

  const showPrev = useCallback(() => {
    setDragOffsetX(0);
    dragOffsetRef.current = 0;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setDragOffsetX(0);
    dragOffsetRef.current = 0;
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visiblePhotos.length));
  }, [visiblePhotos.length]);

  const beginSwipe = (clientX: number, clientY: number, target: EventTarget | null) => {
    if (visiblePhotos.length <= 1) return;
    if (target instanceof HTMLElement && target.closest('button')) return;
    dragStartRef.current = { x: clientX, y: clientY };
    dragOffsetRef.current = 0;
    swipeAxisRef.current = null;
    didSwipeRef.current = false;
    setIsDragging(true);
  };

  const moveSwipe = (clientX: number, clientY: number) => {
    if (!dragStartRef.current) return;
    const dx = clientX - dragStartRef.current.x;
    const dy = clientY - dragStartRef.current.y;

    if (swipeAxisRef.current === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      swipeAxisRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }

    if (swipeAxisRef.current === 'x') {
      didSwipeRef.current = true;
      dragOffsetRef.current = dx;
      setDragOffsetX(dx);
    }
  };

  const endSwipe = () => {
    if (!dragStartRef.current) return;
    const threshold = 48;
    const finalOffset = dragOffsetRef.current;
    const axis = swipeAxisRef.current;

    dragStartRef.current = null;
    dragOffsetRef.current = 0;
    swipeAxisRef.current = null;
    setIsDragging(false);
    setDragOffsetX(0);

    if (axis === 'x' && Math.abs(finalOffset) >= threshold) {
      if (finalOffset < 0) {
        showNext();
      } else {
        showPrev();
      }
    }
  };

  const handleLightboxTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    beginSwipe(touch.clientX, touch.clientY, e.target);
  };

  const handleLightboxTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    moveSwipe(touch.clientX, touch.clientY);
  };

  const handleLightboxMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    beginSwipe(e.clientX, e.clientY, e.target);
  };

  const handleLightboxMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    moveSwipe(e.clientX, e.clientY);
  };

  const handleLightboxBackdropClick = () => {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
    closeLightbox();
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;
  const hasMoreOnMobile = visiblePhotos.length > MOBILE_PREVIEW_COUNT;

  return (
    <section id="gallery" className="bg-[#F7F4EC] text-[#182B21] py-12 sm:py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Top-Level Photos / Videos Division */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8 mb-6 sm:mb-8">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#2B533F] font-semibold mb-2 sm:mb-3">
                {t.eyebrow}
              </p>
              <h2
                className="font-editorial font-normal text-[#182B21] leading-[1.08]"
                style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.4rem)' }}
              >
                {t.title}
              </h2>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-[15px] text-[#4D6357] leading-relaxed max-w-xl">
                {t.subtitle}
              </p>
            </div>

            {/* Primary Gallery Media Switcher: Slike vs Video */}
            <div
              role="tablist"
              aria-label={t.eyebrow}
              className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 bg-[#ECE7D9] rounded-md border border-[#2B533F]/18 w-full sm:w-auto self-start lg:self-end"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'photos'}
                onClick={() => onTabChange('photos')}
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 min-h-[42px] text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                  activeTab === 'photos'
                    ? 'bg-[#2B533F] text-[#F7F4EC] shadow-xs'
                    : 'text-[#4D6357] hover:text-[#182B21]'
                }`}
              >
                <Images
                  className={`w-4 h-4 shrink-0 ${
                    activeTab === 'photos' ? 'text-[#C6A65F]' : 'text-[#8C6F30]'
                  }`}
                  strokeWidth={1.7}
                />
                <span>{t.tabs.photos}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    activeTab === 'photos' ? 'text-[#F7F4EC]/75' : 'text-[#4D6357]/70'
                  }`}
                >
                  ({GALLERY_PHOTOS.length})
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'videos'}
                onClick={() => onTabChange('videos')}
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 min-h-[42px] text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                  activeTab === 'videos'
                    ? 'bg-[#2B533F] text-[#F7F4EC] shadow-xs'
                    : 'text-[#4D6357] hover:text-[#182B21]'
                }`}
              >
                <Film
                  className={`w-4 h-4 shrink-0 ${
                    activeTab === 'videos' ? 'text-[#C6A65F]' : 'text-[#8C6F30]'
                  }`}
                  strokeWidth={1.7}
                />
                <span>{t.tabs.videos}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    activeTab === 'videos' ? 'text-[#F7F4EC]/75' : 'text-[#4D6357]/70'
                  }`}
                >
                  ({REELS_DATA.length})
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        {activeTab === 'photos' ? (
          <>
            {/* Photo Category Sub-Filter Tabs (single horizontal row on mobile) */}
            <div className="mb-5 sm:mb-7">
              <div
                role="tablist"
                aria-label={t.tabs.photos}
                className="inline-flex flex-nowrap sm:flex-wrap items-center gap-1 sm:gap-1.5 p-1 bg-[#ECE7D9]/80 rounded-md border border-[#2B533F]/14 max-w-full overflow-x-auto no-scrollbar"
              >
                {FILTER_KEYS.map((key) => {
                  const isActive = selectedCategory === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setSelectedCategory(key);
                        setLightboxIndex(null);
                        setShowAllMobile(false);
                      }}
                      className={`px-3 sm:px-3.5 py-1.5 sm:py-2 min-h-[36px] text-xs sm:text-[13px] font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#2B533F] text-[#F7F4EC]'
                          : 'text-[#4D6357] hover:text-[#182B21]'
                      }`}
                    >
                      {t.filters[key]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact 2-col preview grid on mobile; full asymmetric 4-col editorial bento on md+ */}
            <div
              className={
                selectedCategory === 'all'
                  ? 'grid grid-cols-2 md:grid-cols-4 md:auto-rows-[205px] lg:auto-rows-[235px] gap-2.5 sm:gap-4'
                  : 'grid grid-cols-2 md:grid-cols-2 gap-2.5 sm:gap-4'
              }
            >
              {visiblePhotos.map((photo, index) => {
                const hiddenOnMobile = !showAllMobile && index >= MOBILE_PREVIEW_COUNT;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`${t.openPhoto}: ${photo.title[lang]}`}
                    className={`${
                      hiddenOnMobile ? 'hidden md:block' : 'block'
                    } group w-full relative overflow-hidden rounded-md bg-[#ECE7D9] text-left cursor-pointer focus-visible:outline-[#C6A65F] ${
                      selectedCategory === 'all'
                        ? `aspect-[4/3] ${photo.gridClass} md:aspect-auto md:h-full`
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title[lang]}
                      width={1200}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Subtle Editorial Caption Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#162B20]/88 via-[#162B20]/18 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3 sm:p-5">
                      <div className="flex justify-end">
                        <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#162B20]/65 backdrop-blur-sm border border-[#C6A65F]/35 text-[#F7F4EC] inline-flex items-center justify-center">
                          <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.6} />
                        </span>
                      </div>

                      <div className="hidden sm:block">
                        <p className="text-[11px] tracking-[0.18em] uppercase text-[#C6A65F] mb-1">
                          {t.filters[photo.category]}
                        </p>
                        <h3 className="font-editorial text-2xl font-normal text-[#F7F4EC] leading-snug">
                          {photo.title[lang]}
                        </h3>
                        <p className="mt-1 text-xs text-[#F7F4EC]/78 line-clamp-2 font-light">
                          {photo.caption[lang]}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mobile Expand / Collapse Button */}
            {hasMoreOnMobile && (
              <div className="mt-4 md:hidden">
                <button
                  type="button"
                  onClick={() => setShowAllMobile((prev) => !prev)}
                  className="w-full py-3 min-h-[44px] border border-[#2B533F]/25 hover:border-[#2B533F] bg-[#ECE7D9]/65 hover:bg-[#ECE7D9] text-[#182B21] text-xs font-medium tracking-wide rounded-sm transition-colors cursor-pointer tabular-nums"
                >
                  {showAllMobile
                    ? t.showFewerPhotos
                    : `${t.showAllPhotos} (${visiblePhotos.length})`}
                </button>
              </div>
            )}
          </>
        ) : (
          <ReelsShowcase
            lang={lang}
            t={reelsT}
            activeIndex={activeReelIndex}
            onActiveIndexChange={onActiveReelIndexChange}
          />
        )}
      </div>

      {/* Fullscreen Editorial Photo Lightbox (swipe enabled only while opened) */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[60] bg-[#0D1B14]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 touch-pan-y select-none"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[lang]}
          onClick={handleLightboxBackdropClick}
          onTouchStart={handleLightboxTouchStart}
          onTouchMove={handleLightboxTouchMove}
          onTouchEnd={endSwipe}
          onTouchCancel={endSwipe}
          onMouseDown={handleLightboxMouseDown}
          onMouseMove={handleLightboxMouseMove}
          onMouseUp={endSwipe}
          onMouseLeave={endSwipe}
        >
          {/* Lightbox Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between text-[#F7F4EC] max-w-[1440px] w-full mx-auto"
          >
            <div className="flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#F7F4EC]/75 tabular-nums">
              <span>
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(visiblePhotos.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#C6A65F]">{t.filters[activePhoto.category]}</span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t.closeLightbox}
              className="min-w-[44px] min-h-[44px] rounded-full bg-[#2B533F]/60 hover:bg-[#C6A65F] text-[#F7F4EC] hover:text-[#162B20] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.7} />
            </button>
          </div>

          {/* Center Image + Prev/Next Controls */}
          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0 overflow-hidden">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label={t.prevPhoto}
              className="absolute left-0 sm:left-2 z-10 min-w-[44px] min-h-[44px] sm:min-w-[48px] sm:min-h-[48px] rounded-full bg-[#2B533F]/70 hover:bg-[#C6A65F] border border-[#C6A65F]/30 text-[#F7F4EC] hover:text-[#162B20] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={1.6} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                transform: `translate3d(${dragOffsetX}px, 0, 0)`,
              }}
              className={`max-w-5xl max-h-[72svh] flex items-center justify-center px-12 sm:px-20 ${
                isDragging ? '' : 'transition-transform duration-200 ease-out'
              }`}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title[lang]}
                width={1600}
                height={1200}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                draggable={false}
                className="max-w-full max-h-[72svh] object-contain rounded-sm shadow-2xl pointer-events-none"
              />
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label={t.nextPhoto}
              className="absolute right-0 sm:right-2 z-10 min-w-[44px] min-h-[44px] sm:min-w-[48px] sm:min-h-[48px] rounded-full bg-[#2B533F]/70 hover:bg-[#C6A65F] border border-[#C6A65F]/30 text-[#F7F4EC] hover:text-[#162B20] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={1.6} />
            </button>
          </div>

          {/* Caption Footer */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl mx-auto text-center text-[#F7F4EC]"
          >
            <h3 className="font-editorial text-2xl sm:text-3xl font-normal">
              {activePhoto.title[lang]}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#F7F4EC]/75 font-light">
              {activePhoto.caption[lang]}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
