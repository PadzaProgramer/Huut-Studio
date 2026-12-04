import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND_LINKS } from '../data/media';
import { Translations } from '../data/translations';

interface MobileStickyBarProps {
  t: Translations['stickyBar'];
}

/**
 * Mobile-only (< 1024px) fixed bottom contact bar with nightly starting rate,
 * direct WhatsApp CTA, and direct tel: call action.
 */
export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ t }) => {
  const whatsappUrl = `https://wa.me/${BRAND_LINKS.whatsappNumber}?text=${encodeURIComponent(
    t.whatsappPrefill
  )}`;

  return (
    <div
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-[#162B20]/95 backdrop-blur-md border-t border-[#C6A65F]/25 pb-[env(safe-area-inset-bottom)]"
      role="region"
      aria-label="Brzi kontakt"
    >
      <div className="h-[60px] max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Left: Starting nightly price */}
        <div className="min-w-0 leading-tight">
          <span className="block text-[10px] uppercase tracking-[0.14em] text-[#F7F4EC]/65">
            {t.pricePrefix}
          </span>
          <span className="text-base sm:text-lg font-semibold text-[#F7F4EC] tabular-nums whitespace-nowrap">
            {BRAND_LINKS.startingPriceEur}€{' '}
            <span className="text-xs font-normal text-[#F7F4EC]/75">{t.priceUnit}</span>
          </span>
        </div>

        {/* Right: WhatsApp (gold) + Call (tel:) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] bg-[#C6A65F] hover:bg-[#D5B975] text-[#162B20] text-xs sm:text-sm font-semibold tracking-wide rounded-sm transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>{t.whatsappBtn}</span>
          </a>

          <a
            href={BRAND_LINKS.phoneHref}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] bg-[#2B533F]/75 hover:bg-[#2B533F] border border-[#C6A65F]/40 text-[#F7F4EC] text-xs sm:text-sm font-medium tracking-wide rounded-sm transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#C6A65F] shrink-0" strokeWidth={1.8} />
            <span>{t.callBtn}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
