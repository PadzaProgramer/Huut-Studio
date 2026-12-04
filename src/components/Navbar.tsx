import React, { useEffect, useRef, useState } from 'react';
import { Instagram, Menu, X } from 'lucide-react';
import { BRAND_LINKS, Language } from '../data/media';
import { Translations } from '../data/translations';
import { HuutLogo } from './HuutLogo';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations['nav'];
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onLanguageChange, t }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 36);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (progressTrackRef.current) {
        progressTrackRef.current.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navItems = [
    { href: '#gallery', label: t.gallery },
    { href: '#homes', label: t.homes },
    { href: '#seasons', label: t.experience },
    { href: '#testimonials', label: t.testimonials },
    { href: '#location', label: t.location },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Slim Fixed Editorial Scroll Progress Bar at the very top of the viewport */}
      <div
        ref={progressTrackRef}
        role="progressbar"
        aria-label={lang === 'sr' ? 'Napredak čitanja stranice' : 'Page scroll progress'}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        className="fixed top-0 inset-x-0 z-50 h-[3px] bg-black/20 pointer-events-none overflow-hidden"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#C6A65F] via-[#E5CE94] to-[#C6A65F] shadow-[0_0_8px_rgba(198,166,95,0.45)] will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#162B20]/92 backdrop-blur-md border-b border-[#C6A65F]/20 py-3'
            : 'bg-gradient-to-b from-black/45 via-black/15 to-transparent py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Official HUUT emblem & wordmark */}
          <a
            href="#top"
            aria-label={BRAND_LINKS.brandName}
            className="whitespace-nowrap shrink-0 focus-visible:outline-[#C6A65F]"
          >
            <HuutLogo variant="compact" tone="light" />
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-[13px] font-medium tracking-wide text-[#F7F4EC]/88"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C6A65F] hover:after:w-full after:transition-all after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language switcher, Instagram, Primary CTA */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className="flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#F7F4EC]/60"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('sr')}
                className={`px-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'sr' ? 'text-[#C6A65F] font-semibold' : 'hover:text-[#F7F4EC]'
                }`}
                aria-pressed={lang === 'sr'}
              >
                SR
              </button>
              <span aria-hidden="true" className="text-[#F7F4EC]/30">
                /
              </span>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'en' ? 'text-[#C6A65F] font-semibold' : 'hover:text-[#F7F4EC]'
                }`}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>

            <a
              href={BRAND_LINKS.instagramReelsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${BRAND_LINKS.instagramHandle}`}
              className="p-2 text-[#F7F4EC]/82 hover:text-[#C6A65F] transition-colors duration-200 shrink-0"
            >
              <Instagram className="w-[18px] h-[18px]" strokeWidth={1.7} />
            </a>

            <a
              href="#booking"
              className="px-5 py-2.5 text-[13px] font-semibold tracking-wide bg-[#C6A65F] hover:bg-[#D5B975] text-[#162B20] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {t.book}
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onLanguageChange(lang === 'sr' ? 'en' : 'sr')}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-xs font-medium tracking-wider text-[#F7F4EC]/90 hover:text-[#C6A65F] cursor-pointer"
              aria-label={lang === 'sr' ? 'Switch to English' : 'Prebaci na srpski'}
            >
              {lang === 'sr' ? 'EN' : 'SR'}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.closeMenu : t.openMenu}
              aria-expanded={mobileOpen}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#F7F4EC] hover:text-[#C6A65F] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" strokeWidth={1.6} /> : <Menu className="w-6 h-6" strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#162B20] text-[#F7F4EC] flex flex-col justify-between px-6 pt-24 pb-24 overflow-y-auto lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-3.5 border-b border-[#C6A65F]/18 font-editorial text-3xl font-normal text-[#F7F4EC] hover:text-[#C6A65F] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4">
            <a
              href="#booking"
              onClick={handleNavClick}
              className="w-full py-3.5 text-center text-sm font-semibold tracking-wide bg-[#C6A65F] hover:bg-[#D5B975] text-[#162B20] rounded-sm transition-colors"
            >
              {t.book}
            </a>

            <div className="flex items-center justify-between pt-2 text-sm text-[#F7F4EC]/75">
              <a
                href={BRAND_LINKS.instagramReelsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#C6A65F] transition-colors min-h-[44px]"
              >
                <Instagram className="w-4 h-4 text-[#C6A65F]" strokeWidth={1.7} />
                <span>{BRAND_LINKS.instagramHandle}</span>
              </a>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onLanguageChange('sr')}
                  className={`min-h-[44px] px-2 cursor-pointer ${
                    lang === 'sr' ? 'text-[#C6A65F] font-semibold' : 'text-[#F7F4EC]/55'
                  }`}
                >
                  SR
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  className={`min-h-[44px] px-2 cursor-pointer ${
                    lang === 'en' ? 'text-[#C6A65F] font-semibold' : 'text-[#F7F4EC]/55'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
