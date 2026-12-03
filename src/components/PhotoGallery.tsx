import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryCategory, Language } from '../data/media';
import { Translations } from '../data/translations';
import { Reveal } from './Reveal';

interface PhotoGalleryProps {
  lang: Language;
  t: Translations['gallery'];
}

const FILTER_KEYS: GalleryCategory[] = ['all', 'exterior', 'interior', 'details', 'night'];

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ lang, t }) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (selectedCategory === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visiblePhotos.length));
  }, [visiblePhotos.length]);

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

  return (
    <section id="gallery" className="bg-[#F5F2EB] text-[#1A1E1C] py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Category Filter Tabs */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#B87A4B] font-medium mb-3">
                {t.eyebrow}
              </p>
              <h2
                className="font-editorial font-normal text-[#1A1E1C] leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)' }}
              >
                {t.title}
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-[#646B66] leading-relaxed max-w-xl">
                {t.subtitle}
              </p>
            </div>

            {/* Interactive Category Filter Controls */}
            <div
              role="tablist"
              aria-label={t.eyebrow}
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EAE4D8]/85 rounded-md border border-[#1A1E1C]/8 self-start lg:self-end"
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
                    }}
                    className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-[13px] font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#121614] text-[#F5F2EB]'
                        : 'text-[#646B66] hover:text-[#1A1E1C]'
                    }`}
                  >
                    {t.filters[key]}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Bento / Masonry Grid */}
        <Reveal delayMs={120}>
          <div
            className={
              selectedCategory === 'all'
                ? 'grid grid-cols-1 md:grid-cols-4 md:auto-rows-[235px] gap-4'
                : 'grid grid-cols-1 md:grid-cols-2 gap-4'
            }
          >
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`${t.openPhoto}: ${photo.title[lang]}`}
              className={`group block w-full relative overflow-hidden rounded-md bg-[#EAE4D8] text-left cursor-pointer focus-visible:outline-[#B87A4B] ${
                selectedCategory === 'all'
                  ? `${photo.gridClass} ${photo.aspectClass}`
                  : 'aspect-[4/3]'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.title[lang]}
                referrerPolicy="no-referrer"
                style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle Editorial Caption Overlay on Hover */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#121614]/82 via-[#121614]/15 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5"
              >
                <div className="flex justify-end">
                  <span className="w-9 h-9 rounded-full bg-[#121614]/55 backdrop-blur-sm text-[#F5F2EB] inline-flex items-center justify-center">
                    <Maximize2 className="w-4 h-4" strokeWidth={1.6} />
                  </span>
                </div>

                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#B87A4B] mb-1">
                    {t.filters[photo.category]}
                  </p>
                  <h3 className="font-editorial text-2xl font-normal text-[#F5F2EB] leading-snug">
                    {photo.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs text-[#F5F2EB]/75 line-clamp-2 font-light">
                    {photo.caption[lang]}
                  </p>
                </div>
              </div>
            </button>
          ))}
          </div>
        </Reveal>
      </div>

      {/* Fullscreen Editorial Photo Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0A0D0B]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[lang]}
          onClick={closeLightbox}
        >
          {/* Lightbox Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between text-[#F5F2EB] max-w-[1440px] w-full mx-auto"
          >
            <div className="flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#F5F2EB]/75 tabular-nums">
              <span>
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(visiblePhotos.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#B87A4B]">{t.filters[activePhoto.category]}</span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t.closeLightbox}
              className="min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-[#F5F2EB] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.7} />
            </button>
          </div>

          {/* Center Image + Prev/Next Controls */}
          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label={t.prevPhoto}
              className="absolute left-0 sm:left-2 z-10 min-w-[48px] min-h-[48px] rounded-full bg-[#121614]/70 hover:bg-[#121614] border border-white/15 text-[#F5F2EB] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={1.6} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl max-h-[72svh] flex items-center justify-center px-12 sm:px-20"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title[lang]}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[72svh] object-contain rounded-sm shadow-2xl"
              />
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label={t.nextPhoto}
              className="absolute right-0 sm:right-2 z-10 min-w-[48px] min-h-[48px] rounded-full bg-[#121614]/70 hover:bg-[#121614] border border-white/15 text-[#F5F2EB] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={1.6} />
            </button>
          </div>

          {/* Caption Footer */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl mx-auto text-center text-[#F5F2EB]"
          >
            <h3 className="font-editorial text-2xl sm:text-3xl font-normal">
              {activePhoto.title[lang]}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#F5F2EB]/72 font-light">
              {activePhoto.caption[lang]}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
