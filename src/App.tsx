/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FourSeasons } from './components/FourSeasons';
import { GuestTestimonials } from './components/GuestTestimonials';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { GalleryMediaTab, PhotoGallery } from './components/PhotoGallery';
import { VacationHomes } from './components/VacationHomes';
import { BRAND_LINKS, Language } from './data/media';
import { TRANSLATIONS } from './data/translations';
import { useZlatiborWeather } from './hooks/useZlatiborWeather';

const LANG_STORAGE_KEY = 'huut_lang';

const getLanguageFromPath = (pathname: string): Language | null => {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/en' || normalized.startsWith('/en/')) return 'en';
  if (normalized === '/') return 'sr';
  return null;
};

const getInitialLanguage = (): Language => {
  if (typeof window === 'undefined') return 'sr';

  const pathLang = getLanguageFromPath(window.location.pathname);
  if (pathLang === 'en') {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, 'en');
    } catch {
      // Ignore storage restrictions
    }
    return 'en';
  }

  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en') {
      window.history.replaceState({}, '', `/en${window.location.hash}`);
      return 'en';
    }
  } catch {
    // Ignore storage restrictions
  }

  return 'sr';
};

const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setLinkTag = (rel: string, href: string, hreflang?: string) => {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [galleryTab, setGalleryTab] = useState<GalleryMediaTab>('photos');
  const [activeReelIndex, setActiveReelIndex] = useState<number | null>(null);
  const weather = useZlatiborWeather();
  const t = TRANSLATIONS[lang];

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage restrictions
    }

    const targetPath = nextLang === 'en' ? '/en' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', `${targetPath}${window.location.hash}`);
    }
  }, []);

  // Keep lang state synchronized on browser Back / Forward between / and /en
  useEffect(() => {
    const onPopState = () => {
      const nextLang = getLanguageFromPath(window.location.pathname) ?? 'sr';
      setLang(nextLang);
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch {
        // Ignore storage restrictions
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Synchronize HTML lang, SEO meta tags, canonical/hreflang URLs, and FAQPage JSON-LD
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin.startsWith('http')
        ? window.location.origin
        : BRAND_LINKS.siteUrl;
    const srUrl = `${origin}/`;
    const enUrl = `${origin}/en`;
    const currentUrl = lang === 'en' ? enUrl : srUrl;
    const ogImageUrl = `${origin}${BRAND_LINKS.ogImagePath}`;

    document.documentElement.lang = lang;
    document.title = t.seo.title;

    setMetaTag('name', 'description', t.seo.description);
    setMetaTag('property', 'og:title', t.seo.ogTitle);
    setMetaTag('property', 'og:description', t.seo.ogDescription);
    setMetaTag('property', 'og:url', currentUrl);
    setMetaTag('property', 'og:image', ogImageUrl);
    setMetaTag('property', 'og:locale', lang === 'en' ? 'en_US' : 'sr_RS');
    setMetaTag('property', 'og:locale:alternate', lang === 'en' ? 'sr_RS' : 'en_US');
    setMetaTag('name', 'twitter:title', t.seo.ogTitle);
    setMetaTag('name', 'twitter:description', t.seo.ogDescription);
    setMetaTag('name', 'twitter:image', ogImageUrl);

    setLinkTag('canonical', currentUrl);
    setLinkTag('alternate', srUrl, 'sr');
    setLinkTag('alternate', enUrl, 'en');
    setLinkTag('alternate', srUrl, 'x-default');

    // Sync FAQPage JSON-LD with active language FAQ entries
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };

    let faqScript = document.getElementById('faq-jsonld') as HTMLScriptElement | null;
    if (!faqScript) {
      faqScript = document.createElement('script');
      faqScript.id = 'faq-jsonld';
      faqScript.type = 'application/ld+json';
      document.head.appendChild(faqScript);
    }
    faqScript.textContent = JSON.stringify(faqSchema);
  }, [lang, t]);

  const handleOpenGalleryVideos = () => {
    setGalleryTab('videos');
    const galleryEl = document.getElementById('gallery');
    galleryEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#182B21] overflow-x-clip">
      <Navbar lang={lang} onLanguageChange={handleLanguageChange} t={t.nav} />

      <main>
        <Hero
          lang={lang}
          t={t.hero}
          pauseVideo={activeReelIndex !== null}
          weather={weather}
          onWatchVideos={handleOpenGalleryVideos}
        />
        <PhotoGallery
          lang={lang}
          t={t.gallery}
          reelsT={t.reels}
          activeTab={galleryTab}
          onTabChange={setGalleryTab}
          activeReelIndex={activeReelIndex}
          onActiveReelIndexChange={setActiveReelIndex}
        />
        <VacationHomes lang={lang} t={t.homes} />
        <FourSeasons lang={lang} t={t.seasons} />
        <LocationSection t={t.locationSection} />
        <GuestTestimonials t={t.testimonials} />
        <FaqSection t={t.faq} />
        <BookingSection lang={lang} t={t.booking} />
      </main>

      <Footer lang={lang} t={t.footer} nav={t.nav} weather={weather} />
      <MobileStickyBar t={t.stickyBar} />
    </div>
  );
}
