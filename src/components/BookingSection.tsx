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
    <section id="booking" className="bg-[#F5F2EB] text-[#1A1E1C] py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Heading + Direct Concierge Actions */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#B87A4B] font-medium mb-3">
                {t.eyebrow}
              </p>
              <h2
                className="font-editorial font-normal text-[#1A1E1C] leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.35rem)' }}
              >
                {t.title}
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-[#646B66] leading-relaxed max-w-md">
                {t.subtitle}
              </p>
            </div>

            {/* Direct Concierge Actions */}
            <div className="mt-10 pt-8 border-t border-[#1A1E1C]/12">
              <h3 className="text-xs tracking-[0.2em] uppercase text-[#1A1E1C] font-medium mb-2.5">
                {t.directTitle}
              </h3>
              <p className="text-sm text-[#646B66] leading-relaxed max-w-md">
                {t.directBody}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row lg:flex-col gap-3 max-w-md">
                <a
                  href={BRAND_LINKS.instagramReelsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-5 py-3.5 min-h-[48px] bg-[#121614] hover:bg-[#1A201D] text-[#F5F2EB] text-sm font-medium rounded-sm transition-colors duration-200"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Instagram className="w-4 h-4 text-[#B87A4B]" strokeWidth={1.7} />
                    <span>{t.instagramBtn}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.6} />
                </a>

                <a
                  href={BRAND_LINKS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-5 py-3.5 min-h-[48px] bg-transparent hover:bg-[#EAE4D8] border border-[#1A1E1C]/20 text-[#1A1E1C] text-sm font-medium rounded-sm transition-colors duration-200"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#B87A4B]" strokeWidth={1.7} />
                    <span>{t.mapsBtn}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-50" strokeWidth={1.6} />
                </a>
              </div>
            </div>

            {/* Stay Essentials */}
            <div className="mt-10 pt-8 border-t border-[#1A1E1C]/12 space-y-3 text-xs sm:text-[13px] text-[#646B66]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#1A1E1C] font-medium mb-3">
                {t.stayDetailsTitle}
              </p>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#B87A4B] shrink-0" strokeWidth={1.6} />
                <span className="tabular-nums">{t.checkInOutTime}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#B87A4B] shrink-0" strokeWidth={1.6} />
                <span>{t.privateLocation}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B87A4B] shrink-0" strokeWidth={1.6} />
                <span>{t.petPolicy}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#B87A4B] shrink-0" strokeWidth={1.6} />
                <span>{t.responseTime}</span>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Streamlined Reservation Inquiry Form / Instant Confirmation */}
          <Reveal delayMs={140} className="lg:col-span-7">
            <div className="bg-[#FAF8F4] border border-[#1A1E1C]/10 rounded-md p-6 sm:p-10">
              {submitted ? (
                <div className="py-4">
                  <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#B87A4B] font-medium mb-4">
                    <CheckCircle2 className="w-4 h-4" strokeWidth={1.8} />
                    <span>{t.confirmation.eyebrow}</span>
                  </div>

                  <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1A1E1C] leading-tight">
                    {t.confirmation.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#646B66] leading-relaxed max-w-xl">
                    {t.confirmation.message}
                  </p>

                  {/* Summary Details */}
                  <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-5 py-6 border-y border-[#1A1E1C]/12">
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-[#646B66]">
                        {t.confirmation.referenceLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#1A1E1C] tabular-nums">
                        {submitted.reference}
                      </dd>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-[#646B66]">
                        {t.confirmation.datesLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#1A1E1C] tabular-nums">
                        {formatDateDisplay(submitted.checkIn)} —{' '}
                        {formatDateDisplay(submitted.checkOut)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-[#646B66]">
                        {t.confirmation.nightsLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#1A1E1C] tabular-nums">
                        {submitted.nights}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-[#646B66]">
                        {t.confirmation.guestsLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#1A1E1C] tabular-nums">
                        {submitted.guests}{' '}
                        {submitted.guests === 1 ? t.guestSingular : t.guestPlural}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 min-h-[46px] bg-[#121614] hover:bg-[#B87A4B] text-[#F5F2EB] text-sm font-medium rounded-sm transition-colors duration-200 cursor-pointer"
                    >
                      {t.confirmation.newInquiry}
                    </button>

                    <a
                      href={BRAND_LINKS.instagramReelsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#1A1E1C] hover:text-[#B87A4B] transition-colors px-2 py-2"
                    >
                      <Instagram className="w-4 h-4 text-[#B87A4B]" />
                      <span>{BRAND_LINKS.instagramHandle}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Dates Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-checkin"
                        className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#646B66] font-medium mb-2"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#B87A4B]" strokeWidth={1.7} />
                        <span>{t.checkIn}</span>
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
                        className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F5F2EB] border border-[#1A1E1C]/15 focus:border-[#B87A4B] rounded-sm text-sm text-[#1A1E1C] tabular-nums transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-checkout"
                        className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#646B66] font-medium mb-2"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#B87A4B]" strokeWidth={1.7} />
                        <span>{t.checkOut}</span>
                      </label>
                      <input
                        id="booking-checkout"
                        type="date"
                        min={checkIn || today}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        required
                        className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F5F2EB] border border-[#1A1E1C]/15 focus:border-[#B87A4B] rounded-sm text-sm text-[#1A1E1C] tabular-nums transition-colors"
                      />
                    </div>
                  </div>

                  {/* Guest Stepper */}
                  <div>
                    <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#646B66] font-medium mb-2">
                      <Users className="w-3.5 h-3.5 text-[#B87A4B]" strokeWidth={1.7} />
                      <span>{t.guests}</span>
                    </span>
                    <div className="flex items-center justify-between min-h-[48px] px-3.5 py-2 bg-[#F5F2EB] border border-[#1A1E1C]/15 rounded-sm">
                      <span className="text-sm text-[#1A1E1C] font-medium tabular-nums">
                        {guests} {guests === 1 ? t.guestSingular : t.guestPlural}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          disabled={guests <= 1}
                          aria-label={lang === 'sr' ? 'Smanji broj gostiju' : 'Decrease guests'}
                          className="w-9 h-9 rounded-sm border border-[#1A1E1C]/15 hover:border-[#B87A4B] disabled:opacity-35 inline-flex items-center justify-center text-[#1A1E1C] transition-colors cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(6, g + 1))}
                          disabled={guests >= 6}
                          aria-label={lang === 'sr' ? 'Povećaj broj gostiju' : 'Increase guests'}
                          className="w-9 h-9 rounded-sm border border-[#1A1E1C]/15 hover:border-[#B87A4B] disabled:opacity-35 inline-flex items-center justify-center text-[#1A1E1C] transition-colors cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Name & Contact Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs uppercase tracking-[0.14em] text-[#646B66] font-medium mb-2"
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
                        className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F5F2EB] border border-[#1A1E1C]/15 focus:border-[#B87A4B] rounded-sm text-sm text-[#1A1E1C] placeholder:text-[#646B66]/60 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-contact"
                        className="block text-xs uppercase tracking-[0.14em] text-[#646B66] font-medium mb-2"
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
                        className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F5F2EB] border border-[#1A1E1C]/15 focus:border-[#B87A4B] rounded-sm text-sm text-[#1A1E1C] placeholder:text-[#646B66]/60 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Optional Note */}
                  <div>
                    <label
                      htmlFor="booking-note"
                      className="block text-xs uppercase tracking-[0.14em] text-[#646B66] font-medium mb-2"
                    >
                      {t.note}
                    </label>
                    <textarea
                      id="booking-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={t.notePlaceholder}
                      className="w-full px-3.5 py-3 bg-[#F5F2EB] border border-[#1A1E1C]/15 focus:border-[#B87A4B] rounded-sm text-sm text-[#1A1E1C] placeholder:text-[#646B66]/60 transition-colors resize-none"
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
                    className="w-full py-4 min-h-[52px] bg-[#B87A4B] hover:bg-[#A2673B] text-[#F5F2EB] text-sm font-medium tracking-wide rounded-sm transition-colors duration-200 cursor-pointer"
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
