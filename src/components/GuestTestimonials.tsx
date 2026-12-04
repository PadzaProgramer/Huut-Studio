import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Translations } from '../data/translations';
import { Reveal } from './Reveal';

interface GuestTestimonialsProps {
  t: Translations['testimonials'];
}

export const GuestTestimonials: React.FC<GuestTestimonialsProps> = ({ t }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const items = t.items;
  const total = items.length;
  const current = items[activeIndex] ?? items[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Gentle auto-advance while unhovered/unfocused; respects prefers-reduced-motion
  useEffect(() => {
    if (paused || total <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 7500);

    return () => window.clearInterval(timer);
  }, [paused, total]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;

    if (Math.abs(delta) > 45) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-[#F7F4EC] text-[#182B21] py-12 sm:py-20 lg:py-28 border-b border-[#2B533F]/14"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Header + Unboxed Booking.com Score Anchor */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8 pb-7 sm:pb-12 border-b border-[#2B533F]/14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#2B533F] font-semibold mb-2 sm:mb-3">
                {t.eyebrow}
              </p>
              <h2
                id="testimonials-heading"
                className="font-editorial font-normal text-[#182B21] leading-[1.06]"
                style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.4rem)' }}
              >
                {t.title}
              </h2>
            </div>

            <div className="flex items-end gap-3.5 sm:gap-4 self-start lg:self-end">
              <span className="font-editorial text-4xl sm:text-6xl font-normal text-[#2B533F] leading-[0.88] tabular-nums">
                {t.ratingSummary}
              </span>
              <div className="pb-0.5">
                <div
                  className="flex items-center gap-1 text-[#B08E43]"
                  aria-label={t.starsAriaLabel}
                >
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-3.5 h-3.5 fill-current"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1 text-[11px] sm:text-xs text-[#4D6357] tracking-wide tabular-nums">
                  {t.ratingMeta}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Clean Editorial Carousel Stage */}
        <Reveal delayMs={110}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label={t.eyebrow}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="pt-8 sm:pt-14 lg:pt-16 focus-visible:outline-[#C6A65F] rounded-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start">
              {/* Editorial Meta Column: Compact single bar on mobile, spacious left column on lg+ */}
              <div className="order-2 lg:order-1 lg:col-span-4 flex flex-col justify-between gap-5 lg:gap-8 lg:min-h-[260px]">
                <div className="flex items-end justify-between gap-4 lg:block">
                  <div>
                    <div className="hidden lg:flex items-center justify-between gap-4 mb-6">
                      <span className="text-xs tracking-[0.22em] uppercase text-[#4D6357] tabular-nums">
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(total).padStart(2, '0')}
                      </span>

                      <div
                        className="inline-flex items-center gap-1 text-[#B08E43]"
                        aria-label={t.starsAriaLabel}
                      >
                        {Array.from({ length: current.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-3.5 h-3.5 fill-current"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Guest Name & Stay Context */}
                    <p className="font-editorial text-xl sm:text-[1.75rem] font-medium text-[#182B21] leading-snug">
                      {current.author}
                    </p>
                    <p className="mt-0.5 text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#2B533F] font-medium">
                      {current.origin} ·{' '}
                      <span className="normal-case tracking-normal font-normal text-[#4D6357]">
                        {current.stayContext}
                      </span>
                    </p>
                  </div>

                  {/* Crisp Prev / Next Controls */}
                  <div className="flex items-center gap-2 shrink-0 lg:mt-8">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={t.prevLabel}
                      className="min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] rounded-full border border-[#2B533F]/25 hover:border-[#2B533F] hover:bg-[#2B533F] text-[#182B21] hover:text-[#F7F4EC] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={t.nextLabel}
                      className="min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] rounded-full border border-[#2B533F]/25 hover:border-[#2B533F] hover:bg-[#2B533F] text-[#182B21] hover:text-[#F7F4EC] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Dominant Editorial Quote Column (Cormorant Garamond) */}
              <div className="order-1 lg:order-2 lg:col-span-8 relative">
                {/* Mobile Top Stars & Index Row */}
                <div className="flex lg:hidden items-center justify-between gap-4 mb-3">
                  <div
                    className="inline-flex items-center gap-1 text-[#B08E43]"
                    aria-label={t.starsAriaLabel}
                  >
                    {Array.from({ length: current.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 fill-current"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-[#4D6357] tabular-nums">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(total).padStart(2, '0')}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:block font-editorial text-6xl sm:text-7xl leading-none text-[#C6A65F]/55 select-none -mb-5 sm:-mb-7"
                >
                  “
                </span>

                {/* Smooth Cross-Fading Stack preserves stable height with zero layout shift */}
                <div className="grid">
                  {items.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <blockquote
                        key={item.id}
                        aria-hidden={!isActive}
                        className={`col-start-1 row-start-1 transition-all duration-500 ease-out ${
                          isActive
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-2 pointer-events-none select-none'
                        }`}
                      >
                        <p
                          className="font-editorial italic font-normal text-[#182B21] leading-[1.32] tracking-[-0.005em]"
                          style={{ fontSize: 'clamp(1.38rem, 2.75vw, 2.35rem)' }}
                        >
                          {item.quote}
                        </p>
                      </blockquote>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Thin Architectural Selector Strip (single 5-column row on all viewports) */}
            <div
              role="tablist"
              aria-label={t.eyebrow}
              className="mt-7 sm:mt-14 grid grid-cols-5 gap-2 sm:gap-3"
            >
              {items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={item.author}
                    onClick={() => setActiveIndex(idx)}
                    className="py-2 text-left cursor-pointer group focus-visible:outline-[#C6A65F]"
                  >
                    <span
                      className={`block h-[2px] w-full transition-colors duration-300 ${
                        isSelected
                          ? 'bg-[#2B533F]'
                          : 'bg-[#2B533F]/16 group-hover:bg-[#C6A65F]/75'
                      }`}
                    />
                    <span className="mt-2 flex items-center justify-between gap-2">
                      <span
                        className={`hidden sm:inline text-xs truncate transition-colors ${
                          isSelected ? 'text-[#182B21] font-medium' : 'text-[#4D6357]'
                        }`}
                      >
                        {item.author}
                      </span>
                      <span
                        className={`text-[10px] tabular-nums shrink-0 transition-colors ${
                          isSelected ? 'text-[#8C6F30] font-medium' : 'text-[#4D6357]/60'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
