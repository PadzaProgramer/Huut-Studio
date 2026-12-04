import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Translations } from '../data/translations';
import { Reveal } from './Reveal';

interface FaqSectionProps {
  t: Translations['faq'];
}

export const FaqSection: React.FC<FaqSectionProps> = ({ t }) => {
  const [openId, setOpenId] = useState<string | null>(t.items[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#F7F4EC] text-[#182B21] py-12 sm:py-20 lg:py-24 border-b border-[#2B533F]/14"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Editorial Left Heading */}
          <Reveal className="lg:col-span-4">
            <p className="text-xs tracking-[0.22em] uppercase text-[#2B533F] font-semibold mb-2 sm:mb-3">
              {t.eyebrow}
            </p>
            <h2
              id="faq-heading"
              className="font-editorial font-normal text-[#182B21] leading-[1.08]"
              style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3.2rem)' }}
            >
              {t.title}
            </h2>
            <p className="mt-2.5 sm:mt-4 text-xs sm:text-[15px] text-[#4D6357] leading-relaxed max-w-md">
              {t.subtitle}
            </p>
          </Reveal>

          {/* Right Accordion List */}
          <Reveal delayMs={100} className="lg:col-span-8">
            <div className="divide-y divide-[#2B533F]/14 border-y border-[#2B533F]/16 bg-[#FBF9F4] rounded-md px-4 sm:px-6">
              {t.items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full py-4 sm:py-5 min-h-[52px] flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-[15px] font-medium text-[#182B21] group-hover:text-[#2B533F] transition-colors leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8C6F30] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.8}
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="pb-4 sm:pb-5 pr-6 text-xs sm:text-sm text-[#4D6357] leading-relaxed"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
