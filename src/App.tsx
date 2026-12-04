/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FourSeasons } from './components/FourSeasons';
import { GuestTestimonials } from './components/GuestTestimonials';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PhotoGallery } from './components/PhotoGallery';
import { ReelsShowcase } from './components/ReelsShowcase';
import { VacationHomes } from './components/VacationHomes';
import { Language } from './data/media';
import { TRANSLATIONS } from './data/translations';
import { useZlatiborWeather } from './hooks/useZlatiborWeather';

export default function App() {
  const [lang, setLang] = useState<Language>('sr');
  const [activeReelIndex, setActiveReelIndex] = useState<number | null>(null);
  const weather = useZlatiborWeather();
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#182B21] overflow-x-clip">
      <Navbar lang={lang} onLanguageChange={setLang} t={t.nav} />

      <main>
        <Hero
          lang={lang}
          t={t.hero}
          pauseVideo={activeReelIndex !== null}
          weather={weather}
        />
        <ReelsShowcase
          lang={lang}
          t={t.reels}
          activeIndex={activeReelIndex}
          onActiveIndexChange={setActiveReelIndex}
        />
        <PhotoGallery lang={lang} t={t.gallery} />
        <VacationHomes lang={lang} t={t.homes} />
        <FourSeasons lang={lang} t={t.seasons} />
        <GuestTestimonials t={t.testimonials} />
        <BookingSection lang={lang} t={t.booking} />
      </main>

      <Footer lang={lang} t={t.footer} nav={t.nav} weather={weather} />
    </div>
  );
}
