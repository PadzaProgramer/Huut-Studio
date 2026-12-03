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
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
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
    { href: '#reels', label: t.reels },
    { href: '#gallery', label: t.gallery },
    { href: '#homes', label: t.homes },
    { href: '#seasons', label: t.experience },
    { href: '#location', label: t.location },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#121614]/88 backdrop-blur-md border-b border-white/10 py-3.5'
            : 'bg-gradient-to-b from-[#121614]/70 via-[#121614]/30 to-transparent py-5'
        }`}
      >
        {/* Thin Editorial Scroll Progress Indicator Bar */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[2px] bg-white/10 pointer-events-none overflow-hidden"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#B87A4B] via-[#D49A6A] to-[#B87A4B] will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#top"
            aria-label={BRAND_LINKS.brandName}
            className="whitespace-nowrap shrink-0 focus-visible:outline-[#B87A4B]"
          >
            <HuutLogo variant="compact" tone="light" />
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-[13px] font-medium tracking-wide text-[#F5F2EB]/85"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#B87A4B] hover:after:w-full after:transition-all after:duration-200"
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
              className="flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#F5F2EB]/60"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('sr')}
                className={`px-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'sr' ? 'text-white font-semibold' : 'hover:text-[#F5F2EB]'
                }`}
                aria-pressed={lang === 'sr'}
              >
                SR
              </button>
              <span aria-hidden="true" className="text-[#F5F2EB]/30">
                /
              </span>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'en' ? 'text-white font-semibold' : 'hover:text-[#F5F2EB]'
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
              className="p-2 text-[#F5F2EB]/80 hover:text-[#B87A4B] transition-colors duration-200 shrink-0"
            >
              <Instagram className="w-[18px] h-[18px]" strokeWidth={1.7} />
            </a>

            <a
              href="#booking"
              className="px-5 py-2.5 text-[13px] font-medium tracking-wide bg-[#B87A4B] hover:bg-[#A2673B] text-[#F5F2EB] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {t.book}
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onLanguageChange(lang === 'sr' ? 'en' : 'sr')}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-xs font-medium tracking-wider text-[#F5F2EB]/90 hover:text-white cursor-pointer"
              aria-label={lang === 'sr' ? 'Switch to English' : 'Prebaci na srpski'}
            >
              {lang === 'sr' ? 'EN' : 'SR'}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.closeMenu : t.openMenu}
              aria-expanded={mobileOpen}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#F5F2EB] hover:text-[#B87A4B] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" strokeWidth={1.6} /> : <Menu className="w-6 h-6" strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#121614] text-[#F5F2EB] flex flex-col justify-between px-6 pt-24 pb-10 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-3.5 border-b border-white/10 font-editorial text-3xl font-normal text-[#F5F2EB] hover:text-[#B87A4B] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4">
            <a
              href="#booking"
              onClick={handleNavClick}
              className="w-full py-3.5 text-center text-sm font-medium tracking-wide bg-[#B87A4B] hover:bg-[#A2673B] text-[#F5F2EB] rounded-sm transition-colors"
            >
              {t.book}
            </a>

            <div className="flex items-center justify-between pt-2 text-sm text-[#F5F2EB]/70">
              <a
                href={BRAND_LINKS.instagramReelsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#B87A4B] transition-colors min-h-[44px]"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.7} />
                <span>{BRAND_LINKS.instagramHandle}</span>
              </a>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onLanguageChange('sr')}
                  className={`min-h-[44px] px-2 cursor-pointer ${
                    lang === 'sr' ? 'text-white font-semibold' : 'text-[#F5F2EB]/55'
                  }`}
                >
                  SR
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  className={`min-h-[44px] px-2 cursor-pointer ${
                    lang === 'en' ? 'text-white font-semibold' : 'text-[#F5F2EB]/55'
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
