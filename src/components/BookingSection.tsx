import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageSquare,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import { BRAND_LINKS, Language } from '../data/media';
import { Translations } from '../data/translations';
import { Reveal } from './Reveal';

interface BookingSectionProps {
  lang: Language;
  t: Translations['booking'];
}

interface SubmittedInquiry {
  reference: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  fullName: string;
  contact: string;
}

const getTodayIso = () => new Date().toISOString().split('T')[0];

export const BookingSection: React.FC<BookingSectionProps> = ({ lang, t }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  const today = getTodayIso();

  const calculateNights = (start: string, end: string) => {
    const startMs = new Date(start).getTime();
    const endMs = new Date(end).getTime();
    return Math.round((endMs - startMs) / (1000 * 60 * 60 * 24));
  };

  const formatDateDisplay = (iso: string) => {
    if (!iso) return '';
    const [year, month, day] = iso.split('-');
    return `${day}.${month}.${year}.`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!checkIn || !checkOut) {
      setError(t.errors.datesRequired);
      return;
    }

    const nights = calculateNights(checkIn, checkOut);
    if (nights <= 0) {
      setError(t.errors.invalidDateOrder);
      return;
    }

    if (fullName.trim().length < 2) {
      setError(t.errors.nameRequired);
      return;
    }

    const trimmedContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isPhone = /^[+]?[\d\s\-()]{7,20}$/.test(trimmedContact);
    if (!isEmail && !isPhone) {
      setError(t.errors.contactInvalid);
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmitted({
      reference: `HUUT-${randomCode}`,
      checkIn,
      checkOut,
      nights,
      guests,
      fullName: fullName.trim(),
      contact: trimmedContact,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setCheckIn('');
    setCheckOut('');
    setGuests(2);
    setFullName('');
    setContact('');
    setNote('');
    setError(null);
  };

  return (
    <section id="booking" className="bg-[#F7F4EC] text-[#182B21] py-12 sm:py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Column: Editorial Heading + Direct Concierge Actions */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#2B533F] font-semibold mb-2 sm:mb-3">
                {t.eyebrow}
              </p>
              <h2
                className="font-editorial font-normal text-[#182B21] leading-[1.08]"
                style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.35rem)' }}
              >
                {t.title}
              </h2>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-[15px] text-[#4D6357] leading-relaxed max-w-md">
                {t.subtitle}
              </p>
            </div>

            {/* Direct Concierge Actions (side-by-side 2-col on mobile/tablet, stacked on lg) */}
            <div className="mt-6 pt-5 lg:mt-10 lg:pt-8 border-t border-[#2B533F]/16">
              <h3 className="text-xs tracking-[0.2em] uppercase text-[#182B21] font-medium mb-1.5 sm:mb-2.5">
                {t.directTitle}
              </h3>
              <p className="hidden sm:block text-sm text-[#4D6357] leading-relaxed max-w-md">
                {t.directBody}
              </p>

              <div className="mt-3 sm:mt-5 grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3 lg:max-w-md">
                <a
                  href={BRAND_LINKS.instagramReelsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-3.5 sm:px-5 py-3 sm:py-3.5 min-h-[44px] sm:min-h-[48px] bg-[#162B20] hover:bg-[#2B533F] text-[#F7F4EC] text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Instagram className="w-4 h-4 text-[#C6A65F] shrink-0" strokeWidth={1.7} />
                    <span className="truncate">{t.instagramBtn}</span>
                  </span>
                  <ExternalLink className="hidden sm:block w-3.5 h-3.5 opacity-60 shrink-0" strokeWidth={1.6} />
                </a>

                <a
                  href={BRAND_LINKS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-3.5 sm:px-5 py-3 sm:py-3.5 min-h-[44px] sm:min-h-[48px] bg-transparent hover:bg-[#ECE7D9] border border-[#2B533F]/25 text-[#182B21] text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <MapPin className="w-4 h-4 text-[#8C6F30] shrink-0" strokeWidth={1.7} />
                    <span className="truncate">{t.mapsBtn}</span>
                  </span>
                  <ExternalLink className="hidden sm:block w-3.5 h-3.5 opacity-55 shrink-0" strokeWidth={1.6} />
                </a>
              </div>
            </div>

            {/* Stay Essentials (2x2 compact grid on mobile/tablet, vertical list on lg) */}
            <div className="mt-6 pt-5 lg:mt-10 lg:pt-8 border-t border-[#2B533F]/16 text-xs sm:text-[13px] text-[#4D6357]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#182B21] font-medium mb-3">
                {t.stayDetailsTitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-2.5">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#8C6F30] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <span className="tabular-nums">{t.checkInOutTime}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#8C6F30] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <span>{t.privateLocation}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8C6F30] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <span>{t.petPolicy}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#8C6F30] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <span>{t.responseTime}</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Streamlined Reservation Inquiry Form / Instant Confirmation */}
          <Reveal delayMs={140} className="lg:col-span-7">
            <div className="bg-[#FBF9F4] border border-[#2B533F]/16 rounded-md p-5 sm:p-10">
              {submitted ? (
                <div className="py-3 sm:py-4">
                  <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#2B533F] font-semibold mb-3 sm:mb-4">
                    <CheckCircle2 className="w-4 h-4 text-[#8C6F30]" strokeWidth={1.8} />
                    <span>{t.confirmation.eyebrow}</span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-4xl font-normal text-[#182B21] leading-tight">
                    {t.confirmation.title}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-xs sm:text-[15px] text-[#4D6357] leading-relaxed max-w-xl">
                    {t.confirmation.message}
                  </p>

                  {/* Summary Details */}
                  <dl className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 py-5 sm:py-6 border-y border-[#2B533F]/16">
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-[#4D6357]">
                        {t.confirmation.referenceLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#182B21] tabular-nums">
                        {submitted.reference}
                      </dd>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-[#4D6357]">
                        {t.confirmation.datesLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#182B21] tabular-nums">
                        {formatDateDisplay(submitted.checkIn)} —{' '}
                        {formatDateDisplay(submitted.checkOut)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-[#4D6357]">
                        {t.confirmation.nightsLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#182B21] tabular-nums">
                        {submitted.nights}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-[#4D6357]">
                        {t.confirmation.guestsLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#182B21] tabular-nums">
                        {submitted.guests}{' '}
                        {submitted.guests === 1 ? t.guestSingular : t.guestPlural}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 min-h-[46px] bg-[#2B533F] hover:bg-[#1E3D2D] text-[#F7F4EC] text-sm font-medium rounded-sm transition-colors duration-200 cursor-pointer"
                    >
                      {t.confirmation.newInquiry}
                    </button>

                    <a
                      href={BRAND_LINKS.instagramReelsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#182B21] hover:text-[#2B533F] transition-colors px-2 py-2"
                    >
                      <Instagram className="w-4 h-4 text-[#8C6F30]" />
                      <span>{BRAND_LINKS.instagramHandle}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-6">
                  {/* Dates Row (side-by-side even on mobile, overflow-safe at 375px) */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
                    <div className="min-w-0">
                      <label
                        htmlFor="booking-checkin"
                        className="flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#4D6357] font-medium mb-1.5 sm:mb-2"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#8C6F30] shrink-0" strokeWidth={1.7} />
                        <span className="truncate">{t.checkIn}</span>
                      </label>
                      <input
                        id="booking-checkin"
                        type="date"
                        min={today}
                        value={checkIn}
                        onChange={(e) => {
                          setCheckIn(e.target.value);
                          if (checkOut && e.target.value >= checkOut) {
                            setCheckOut('');
                          }
                        }}
                        required
                        className="w-full min-w-0 max-w-full appearance-none min-h-[44px] sm:min-h-[48px] px-2 sm:px-3.5 py-2 sm:py-2.5 bg-[#F7F4EC] border border-[#2B533F]/20 focus:border-[#2B533F] rounded-sm text-xs sm:text-sm text-[#182B21] tabular-nums transition-colors"
                      />
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="booking-checkout"
                        className="flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#4D6357] font-medium mb-1.5 sm:mb-2"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#8C6F30] shrink-0" strokeWidth={1.7} />
                        <span className="truncate">{t.checkOut}</span>
                      </label>
                      <input
                        id="booking-checkout"
                        type="date"
                        min={checkIn || today}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        required
                        className="w-full min-w-0 max-w-full appearance-none min-h-[44px] sm:min-h-[48px] px-2 sm:px-3.5 py-2 sm:py-2.5 bg-[#F7F4EC] border border-[#2B533F]/20 focus:border-[#2B533F] rounded-sm text-xs sm:text-sm text-[#182B21] tabular-nums transition-colors"
                      />
                    </div>
                  </div>

                  {/* Guest Stepper */}
                  <div>
                    <span className="flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#4D6357] font-medium mb-1.5 sm:mb-2">
                      <Users className="w-3.5 h-3.5 text-[#8C6F30]" strokeWidth={1.7} />
                      <span>{t.guests}</span>
                    </span>
                    <div className="flex items-center justify-between min-h-[44px] sm:min-h-[48px] px-3 sm:px-3.5 py-1.5 sm:py-2 bg-[#F7F4EC] border border-[#2B533F]/20 rounded-sm">
                      <span className="text-sm text-[#182B21] font-medium tabular-nums">
                        {guests} {guests === 1 ? t.guestSingular : t.guestPlural}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          disabled={guests <= 1}
                          aria-label={lang === 'sr' ? 'Smanji broj gostiju' : 'Decrease guests'}
                          className="w-9 h-9 rounded-sm border border-[#2B533F]/22 hover:border-[#2B533F] hover:bg-[#2B533F]/8 disabled:opacity-35 inline-flex items-center justify-center text-[#182B21] transition-colors cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(6, g + 1))}
                          disabled={guests >= 6}
                          aria-label={lang === 'sr' ? 'Povećaj broj gostiju' : 'Increase guests'}
                          className="w-9 h-9 rounded-sm border border-[#2B533F]/22 hover:border-[#2B533F] hover:bg-[#2B533F]/8 disabled:opacity-35 inline-flex items-center justify-center text-[#182B21] transition-colors cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Name & Contact Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#4D6357] font-medium mb-1.5 sm:mb-2"
                      >
                        {t.fullName}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.fullNamePlaceholder}
                        required
                        className="w-full min-h-[44px] sm:min-h-[48px] px-3 sm:px-3.5 py-2 sm:py-2.5 bg-[#F7F4EC] border border-[#2B533F]/20 focus:border-[#2B533F] rounded-sm text-sm text-[#182B21] placeholder:text-[#4D6357]/60 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-contact"
                        className="block text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#4D6357] font-medium mb-1.5 sm:mb-2"
                      >
                        {t.contact}
                      </label>
                      <input
                        id="booking-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder={t.contactPlaceholder}
                        required
                        className="w-full min-h-[44px] sm:min-h-[48px] px-3 sm:px-3.5 py-2 sm:py-2.5 bg-[#F7F4EC] border border-[#2B533F]/20 focus:border-[#2B533F] rounded-sm text-sm text-[#182B21] placeholder:text-[#4D6357]/60 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Optional Note */}
                  <div>
                    <label
                      htmlFor="booking-note"
                      className="block text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#4D6357] font-medium mb-1.5 sm:mb-2"
                    >
                      {t.note}
                    </label>
                    <textarea
                      id="booking-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={t.notePlaceholder}
                      className="w-full px-3 sm:px-3.5 py-2.5 sm:py-3 sm:min-h-[92px] bg-[#F7F4EC] border border-[#2B533F]/20 focus:border-[#2B533F] rounded-sm text-sm text-[#182B21] placeholder:text-[#4D6357]/60 transition-colors resize-none"
                    />
                  </div>

                  {/* Validation Error Message (paired with explicit text, never color alone) */}
                  {error && (
                    <p
                      role="alert"
                      className="text-xs sm:text-sm text-[#8F3524] bg-[#8F3524]/8 border border-[#8F3524]/25 rounded-sm px-4 py-3"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 sm:py-4 min-h-[48px] sm:min-h-[52px] bg-[#2B533F] hover:bg-[#1E3D2D] text-[#F7F4EC] text-sm font-medium tracking-wide rounded-sm border border-[#C6A65F]/35 transition-colors duration-200 cursor-pointer"
                  >
                    {t.submit}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
