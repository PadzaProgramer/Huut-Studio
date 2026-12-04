import React, { useState } from 'react';
import {
  Award,
  BadgePercent,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Minus,
  Plus,
  Send,
  Users,
} from 'lucide-react';
import { BRAND_LINKS, Language } from '../data/media';
import { Translations } from '../data/translations';
import { Reveal } from './Reveal';

interface BookingSectionProps {
  lang: Language;
  t: Translations['booking'];
}

interface SentInquiry {
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  childrenUnder10: number;
  fullName: string;
  contact: string;
  note: string;
  whatsappUrl: string;
  mailtoUrl: string;
}

const getTodayIso = () => new Date().toISOString().split('T')[0];

const interpolatePricing = (template: string) =>
  template
    .replaceAll('{offSeason}', BRAND_LINKS.seasonalPricing.offSeason)
    .replaceAll('{midSeason}', BRAND_LINKS.seasonalPricing.midSeason)
    .replaceAll('{peakSeason}', BRAND_LINKS.seasonalPricing.peakSeason)
    .replaceAll('{holidays}', BRAND_LINKS.seasonalPricing.holidays);

/**
 * Triggers an external anchor click cleanly on user gesture without using window.open.
 */
const triggerExternalLink = (href: string, openInNewTab: boolean) => {
  const link = document.createElement('a');
  link.href = href;
  if (openInNewTab) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const BookingSection: React.FC<BookingSectionProps> = ({ lang, t }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [childrenUnder10, setChildrenUnder10] = useState(0);
  const [childrenInput, setChildrenInput] = useState('0');
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentInquiry, setSentInquiry] = useState<SentInquiry | null>(null);
  const [openRuleId, setOpenRuleId] = useState<string | null>(null);

  const today = getTodayIso();
  const maxChildren = Math.max(0, guests - 1);

  const handleGuestsChange = (nextGuests: number) => {
    const clampedGuests = Math.min(6, Math.max(1, nextGuests));
    setGuests(clampedGuests);
    const nextMaxChildren = Math.max(0, clampedGuests - 1);
    if (childrenUnder10 > nextMaxChildren) {
      setChildrenUnder10(nextMaxChildren);
      setChildrenInput(String(nextMaxChildren));
    }
  };

  const updateChildrenCount = (nextCount: number) => {
    const clamped = Math.min(maxChildren, Math.max(0, nextCount));
    setChildrenUnder10(clamped);
    setChildrenInput(String(clamped));
  };

  const handleChildrenInputChange = (raw: string) => {
    if (raw === '') {
      setChildrenInput('');
      setChildrenUnder10(0);
      return;
    }
    const digitsOnly = raw.replace(/\D/g, '');
    if (!digitsOnly) {
      setChildrenInput('');
      setChildrenUnder10(0);
      return;
    }
    const parsed = parseInt(digitsOnly, 10);
    const clamped = Math.min(maxChildren, Math.max(0, parsed));
    setChildrenUnder10(clamped);
    setChildrenInput(String(clamped));
  };

  const handleChildrenInputBlur = () => {
    setChildrenInput(String(childrenUnder10));
  };

  const calculateNights = (start: string, end: string) => {
    const startMs = new Date(start).getTime();
    const endMs = new Date(end).getTime();
    return Math.round((endMs - startMs) / (1000 * 60 * 60 * 24));
  };

  const formatDateDisplay = (iso: string) => {
    if (!iso) return '';
    const [year, month, day] = iso.split('-');
    return `${day}.${month}.${year}`;
  };

  const formatDateSlash = (iso: string) => {
    if (!iso) return '';
    const [year, month, day] = iso.split('-');
    return `${day}/${month}/${year}`;
  };

  const openNativeDatePicker = (input: HTMLInputElement) => {
    try {
      input.showPicker?.();
    } catch {
      // Fallback for browsers where showPicker is unsupported
    }
  };

  const validateAndBuildInquiry = (): SentInquiry | null => {
    setError(null);

    if (!checkIn || !checkOut) {
      setError(t.errors.datesRequired);
      return null;
    }

    const nights = calculateNights(checkIn, checkOut);
    if (nights <= 0) {
      setError(t.errors.invalidDateOrder);
      return null;
    }

    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      setError(t.errors.nameRequired);
      return null;
    }

    const trimmedContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isPhone = /^[+]?[\d\s\-()]{7,20}$/.test(trimmedContact);
    if (!isEmail && !isPhone) {
      setError(t.errors.contactInvalid);
      return null;
    }

    const trimmedNote = note.trim();
    const checkInFormatted = formatDateDisplay(checkIn);
    const checkOutFormatted = formatDateDisplay(checkOut);

    const guestsTextSr =
      childrenUnder10 > 0
        ? `${guests} ${guests === 1 ? 'gost' : 'gostiju'} (od toga dece do 10 godina: ${childrenUnder10})`
        : `${guests} ${guests === 1 ? 'gost' : 'gostiju'}`;

    const guestsTextEn =
      childrenUnder10 > 0
        ? `${guests} ${guests === 1 ? 'guest' : 'guests'} (of which children under 10: ${childrenUnder10})`
        : `${guests} ${guests === 1 ? 'guest' : 'guests'}`;

    const message =
      lang === 'sr'
        ? `Upit za Huut Zlatibor — Dolazak: ${checkInFormatted}, Odlazak: ${checkOutFormatted}, ${nights} noćenja, ${guestsTextSr}. Ime: ${trimmedName}. Kontakt: ${trimmedContact}. Napomena: ${trimmedNote || 'nema'}`
        : `Inquiry for Huut Zlatibor — Check-in: ${checkInFormatted}, Check-out: ${checkOutFormatted}, ${nights} nights, ${guestsTextEn}. Name: ${trimmedName}. Contact: ${trimmedContact}. Note: ${trimmedNote || 'none'}`;

    const subject =
      lang === 'sr'
        ? `Upit za Huut Zlatibor (${checkInFormatted} – ${checkOutFormatted})`
        : `Huut Zlatibor Inquiry (${checkInFormatted} – ${checkOutFormatted})`;

    const whatsappUrl = `https://wa.me/${BRAND_LINKS.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    const mailtoUrl = `mailto:${BRAND_LINKS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message)}`;

    return {
      checkIn,
      checkOut,
      nights,
      guests,
      childrenUnder10,
      fullName: trimmedName,
      contact: trimmedContact,
      note: trimmedNote,
      whatsappUrl,
      mailtoUrl,
    };
  };

  const handleSubmitWhatsapp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const inquiry = validateAndBuildInquiry();
    if (!inquiry) return;

    setSentInquiry(inquiry);
    triggerExternalLink(inquiry.whatsappUrl, true);
  };

  const handleSubmitEmail = () => {
    const inquiry = validateAndBuildInquiry();
    if (!inquiry) return;

    setSentInquiry(inquiry);
    triggerExternalLink(inquiry.mailtoUrl, false);
  };

  const handleReset = () => {
    setSentInquiry(null);
    setError(null);
  };

  const renderWhyDirectIcon = (id: 'price' | 'flex' | 'host') => {
    switch (id) {
      case 'price':
        return <BadgePercent className="w-4 h-4 text-[#8C6F30] shrink-0 mt-0.5" strokeWidth={1.7} />;
      case 'flex':
        return <Clock className="w-4 h-4 text-[#8C6F30] shrink-0 mt-0.5" strokeWidth={1.7} />;
      case 'host':
        return (
          <MessageCircle className="w-4 h-4 text-[#8C6F30] shrink-0 mt-0.5" strokeWidth={1.7} />
        );
    }
  };

  return (
    <section
      id="booking"
      className="bg-[#F7F4EC] text-[#182B21] pt-12 pb-[88px] sm:pt-20 sm:pb-[88px] lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Column: Editorial Heading + Direct Contact & Booking.com Trust Bridge */}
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

            {/* Direct Contact & Booking.com Trust Bridge */}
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
                  <ExternalLink
                    className="hidden sm:block w-3.5 h-3.5 opacity-60 shrink-0"
                    strokeWidth={1.6}
                  />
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
                  <ExternalLink
                    className="hidden sm:block w-3.5 h-3.5 opacity-55 shrink-0"
                    strokeWidth={1.6}
                  />
                </a>

                {/* Booking.com Trust Bridge Button */}
                <a
                  href={BRAND_LINKS.bookingComUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-2 lg:col-span-1 inline-flex items-center justify-between gap-2 px-3.5 sm:px-5 py-3 sm:py-3.5 min-h-[44px] sm:min-h-[48px] bg-[#FBF9F4] hover:bg-[#ECE7D9] border border-[#C6A65F]/55 text-[#182B21] text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Award className="w-4 h-4 text-[#8C6F30] shrink-0" strokeWidth={1.7} />
                    <span className="tabular-nums leading-snug">{t.bookingComBtn}</span>
                  </span>
                  <ExternalLink
                    className="w-3.5 h-3.5 opacity-60 shrink-0"
                    strokeWidth={1.6}
                  />
                </a>
              </div>
            </div>

            {/* Stay Essentials */}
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
                  <CheckCircle2
                    className="w-4 h-4 text-[#8C6F30] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <span>{t.petPolicy}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MessageSquare
                    className="w-4 h-4 text-[#8C6F30] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <span>{t.responseTime}</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: "Zašto rezervisati direktno" + Real WhatsApp/Email Inquiry Form */}
          <Reveal delayMs={140} className="lg:col-span-7 space-y-5">
            {/* Why Book Directly Block */}
            <div className="bg-[#FBF9F4] border border-[#2B533F]/16 rounded-md p-4 sm:p-6">
              <p className="text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#2B533F] font-semibold mb-3.5">
                {t.whyDirectTitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5">
                {t.whyDirectItems.map((item) => (
                  <div key={item.id} className="flex items-start gap-2.5">
                    {renderWhyDirectIcon(item.id)}
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-[13px] font-semibold text-[#182B21] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] sm:text-xs text-[#4D6357] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reservation Inquiry Form / Honest Sent State */}
            <div className="bg-[#FBF9F4] border border-[#2B533F]/16 rounded-md p-5 sm:p-10">
              {sentInquiry ? (
                <div className="py-2 sm:py-3">
                  <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#2B533F] font-semibold mb-3 sm:mb-4">
                    <Send className="w-4 h-4 text-[#8C6F30]" strokeWidth={1.8} />
                    <span>{t.sentState.eyebrow}</span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-4xl font-normal text-[#182B21] leading-tight">
                    {t.sentState.title}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-xs sm:text-[15px] text-[#4D6357] leading-relaxed max-w-xl">
                    {t.sentState.message}
                  </p>

                  {/* Honest Inquiry Summary (no fake booking reference) */}
                  <dl className="mt-6 sm:mt-7 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5 py-5 border-y border-[#2B533F]/16">
                    <div className="col-span-2 sm:col-span-1">
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-[#4D6357]">
                        {t.sentState.datesLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#182B21] tabular-nums">
                        {formatDateDisplay(sentInquiry.checkIn)} —{' '}
                        {formatDateDisplay(sentInquiry.checkOut)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-[#4D6357]">
                        {t.sentState.nightsLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#182B21] tabular-nums">
                        {sentInquiry.nights}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-[#4D6357]">
                        {t.sentState.guestsLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#182B21] tabular-nums">
                        <span>
                          {sentInquiry.guests}{' '}
                          {sentInquiry.guests === 1 ? t.guestSingular : t.guestPlural}
                        </span>
                        {sentInquiry.childrenUnder10 > 0 && (
                          <span className="block text-xs font-normal text-[#4D6357] mt-0.5">
                            {t.childrenUnder10Summary} {sentInquiry.childrenUnder10}
                          </span>
                        )}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={sentInquiry.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] bg-[#2B533F] hover:bg-[#1E3D2D] text-[#F7F4EC] text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C6A65F]" strokeWidth={1.7} />
                      <span>{t.sentState.openWhatsappAgain}</span>
                    </a>

                    <a
                      href={sentInquiry.mailtoUrl}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] bg-transparent hover:bg-[#ECE7D9] border border-[#2B533F]/25 text-[#182B21] text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200"
                    >
                      <Mail className="w-4 h-4 text-[#8C6F30]" strokeWidth={1.7} />
                      <span>{t.sentState.sendEmailFallback}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center px-3 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium text-[#4D6357] hover:text-[#182B21] underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      {t.sentState.newInquiry}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitWhatsapp} noValidate className="space-y-4 sm:space-y-6">
                  {/* Dates Row (side-by-side even on mobile, overflow-safe at 375px, always dd/mm/yyyy) */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
                    <div className="min-w-0">
                      <label
                        htmlFor="booking-checkin"
                        className="flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#4D6357] font-medium mb-1.5 sm:mb-2"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#8C6F30] shrink-0" strokeWidth={1.7} />
                        <span className="truncate">{t.checkIn}</span>
                      </label>
                      <div className="relative flex items-center justify-between gap-1.5 w-full min-w-0 min-h-[44px] sm:min-h-[48px] px-2.5 sm:px-3.5 py-2 sm:py-2.5 bg-[#F7F4EC] border border-[#2B533F]/20 focus-within:border-[#2B533F] rounded-sm text-xs sm:text-sm tabular-nums transition-colors">
                        <span
                          aria-hidden="true"
                          className={`truncate ${
                            checkIn ? 'text-[#182B21]' : 'text-[#4D6357]/60'
                          }`}
                        >
                          {checkIn ? formatDateSlash(checkIn) : 'dd/mm/yyyy'}
                        </span>
                        <Calendar
                          aria-hidden="true"
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4D6357]/70 shrink-0 pointer-events-none"
                          strokeWidth={1.6}
                        />
                        <input
                          id="booking-checkin"
                          type="date"
                          lang="sr-RS"
                          min={today}
                          value={checkIn}
                          onClick={(e) => openNativeDatePicker(e.currentTarget)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              openNativeDatePicker(e.currentTarget);
                            }
                          }}
                          onChange={(e) => {
                            setCheckIn(e.target.value);
                            if (checkOut && e.target.value >= checkOut) {
                              setCheckOut('');
                            }
                          }}
                          required
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="booking-checkout"
                        className="flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#4D6357] font-medium mb-1.5 sm:mb-2"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#8C6F30] shrink-0" strokeWidth={1.7} />
                        <span className="truncate">{t.checkOut}</span>
                      </label>
                      <div className="relative flex items-center justify-between gap-1.5 w-full min-w-0 min-h-[44px] sm:min-h-[48px] px-2.5 sm:px-3.5 py-2 sm:py-2.5 bg-[#F7F4EC] border border-[#2B533F]/20 focus-within:border-[#2B533F] rounded-sm text-xs sm:text-sm tabular-nums transition-colors">
                        <span
                          aria-hidden="true"
                          className={`truncate ${
                            checkOut ? 'text-[#182B21]' : 'text-[#4D6357]/60'
                          }`}
                        >
                          {checkOut ? formatDateSlash(checkOut) : 'dd/mm/yyyy'}
                        </span>
                        <Calendar
                          aria-hidden="true"
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4D6357]/70 shrink-0 pointer-events-none"
                          strokeWidth={1.6}
                        />
                        <input
                          id="booking-checkout"
                          type="date"
                          lang="sr-RS"
                          min={checkIn || today}
                          value={checkOut}
                          onClick={(e) => openNativeDatePicker(e.currentTarget)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              openNativeDatePicker(e.currentTarget);
                            }
                          }}
                          onChange={(e) => setCheckOut(e.target.value)}
                          required
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Guest Stepper + Connected Children Under 10 Sub-row */}
                  <div>
                    <span className="flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#4D6357] font-medium mb-1.5 sm:mb-2">
                      <Users className="w-3.5 h-3.5 text-[#8C6F30]" strokeWidth={1.7} />
                      <span>{t.guests}</span>
                    </span>
                    <div className="bg-[#F7F4EC] border border-[#2B533F]/20 rounded-sm divide-y divide-[#2B533F]/14">
                      {/* Total Guests Row */}
                      <div className="flex items-center justify-between min-h-[44px] sm:min-h-[48px] px-3 sm:px-3.5 py-1.5 sm:py-2 gap-3">
                        <span className="text-sm text-[#182B21] font-medium tabular-nums">
                          {guests} {guests === 1 ? t.guestSingular : t.guestPlural}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleGuestsChange(guests - 1)}
                            disabled={guests <= 1}
                            aria-label={lang === 'sr' ? 'Smanji broj gostiju' : 'Decrease guests'}
                            className="w-9 h-9 rounded-sm border border-[#2B533F]/22 hover:border-[#2B533F] hover:bg-[#2B533F]/8 disabled:opacity-35 inline-flex items-center justify-center text-[#182B21] transition-colors cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleGuestsChange(guests + 1)}
                            disabled={guests >= 6}
                            aria-label={lang === 'sr' ? 'Povećaj broj gostiju' : 'Increase guests'}
                            className="w-9 h-9 rounded-sm border border-[#2B533F]/22 hover:border-[#2B533F] hover:bg-[#2B533F]/8 disabled:opacity-35 inline-flex items-center justify-center text-[#182B21] transition-colors cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Continuation Row: Children Under 10 (subset of total guests) */}
                      <div className="flex items-center justify-between min-h-[44px] sm:min-h-[48px] px-3 sm:px-3.5 py-2 gap-2.5 bg-[#F2EEE3]/60">
                        <label
                          htmlFor="booking-children"
                          className="flex items-center gap-1.5 text-xs sm:text-[13px] text-[#4D6357] leading-snug cursor-pointer"
                        >
                          <span
                            aria-hidden="true"
                            className="text-[#8C6F30] font-medium select-none"
                          >
                            ↳
                          </span>
                          <span>{t.childrenUnder10Label}</span>
                        </label>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => updateChildrenCount(childrenUnder10 - 1)}
                            disabled={childrenUnder10 <= 0}
                            aria-label={t.childrenUnder10AriaDecrease}
                            className="w-8 h-8 sm:w-9 sm:h-9 rounded-sm border border-[#2B533F]/20 hover:border-[#2B533F] hover:bg-[#2B533F]/8 disabled:opacity-35 inline-flex items-center justify-center text-[#182B21] transition-colors cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            id="booking-children"
                            type="number"
                            inputMode="numeric"
                            min={0}
                            max={maxChildren}
                            value={childrenInput}
                            disabled={maxChildren === 0}
                            onFocus={(e) => e.currentTarget.select()}
                            onChange={(e) => handleChildrenInputChange(e.target.value)}
                            onBlur={handleChildrenInputBlur}
                            aria-label={t.childrenUnder10AriaInput}
                            className="w-11 sm:w-12 h-8 sm:h-9 px-1 text-center bg-[#FBF9F4] border border-[#2B533F]/22 focus:border-[#2B533F] rounded-sm text-sm font-medium text-[#182B21] tabular-nums disabled:opacity-45 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none transition-colors"
                          />
                          <button
                            type="button"
                            onClick={() => updateChildrenCount(childrenUnder10 + 1)}
                            disabled={childrenUnder10 >= maxChildren}
                            aria-label={t.childrenUnder10AriaIncrease}
                            className="w-8 h-8 sm:w-9 sm:h-9 rounded-sm border border-[#2B533F]/20 hover:border-[#2B533F] hover:bg-[#2B533F]/8 disabled:opacity-35 inline-flex items-center justify-center text-[#182B21] transition-colors cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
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

                  {/* Validation Error Message */}
                  {error && (
                    <p
                      role="alert"
                      className="text-xs sm:text-sm text-[#8F3524] bg-[#8F3524]/8 border border-[#8F3524]/25 rounded-sm px-4 py-3"
                    >
                      {error}
                    </p>
                  )}

                  {/* Primary WhatsApp Submit + Email Fallback */}
                  <div className="flex flex-col sm:flex-row items-stretch gap-2.5 sm:gap-3 pt-1">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 sm:py-4 px-5 min-h-[48px] sm:min-h-[52px] bg-[#2B533F] hover:bg-[#1E3D2D] text-[#F7F4EC] text-sm font-medium tracking-wide rounded-sm border border-[#C6A65F]/35 transition-colors duration-200 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C6A65F] shrink-0" strokeWidth={1.8} />
                      <span>{t.submitWhatsapp}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSubmitEmail}
                      className="inline-flex items-center justify-center gap-2 py-3.5 sm:py-4 px-5 min-h-[48px] sm:min-h-[52px] bg-transparent hover:bg-[#ECE7D9] text-[#182B21] text-sm font-medium tracking-wide rounded-sm border border-[#2B533F]/25 transition-colors duration-200 cursor-pointer whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4 text-[#8C6F30] shrink-0" strokeWidth={1.7} />
                      <span>{t.submitEmail}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* Sub-section: Cene i pravila — Accordion on mobile (< lg), open editorial list on desktop (lg+) */}
        <Reveal delayMs={120}>
          <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-[#2B533F]/16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 sm:mb-8">
              <div>
                <h3
                  className="font-editorial font-normal text-[#182B21] leading-tight"
                  style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)' }}
                >
                  {t.rulesTitle}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#4D6357]">{t.rulesSubtitle}</p>
              </div>
            </div>

            {/* Mobile & Tablet Accordion (< 1024px) */}
            <div className="lg:hidden divide-y divide-[#2B533F]/14 border-y border-[#2B533F]/14 bg-[#FBF9F4] rounded-md px-4">
              {t.rulesItems.map((rule) => {
                const isOpen = openRuleId === rule.id;
                return (
                  <div key={rule.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenRuleId(isOpen ? null : rule.id)}
                      className="w-full py-3.5 min-h-[48px] flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="block text-sm font-medium text-[#182B21]">
                          {rule.title}
                        </span>
                        <span className="block text-[11.5px] text-[#8C6F30] tabular-nums mt-0.5">
                          {interpolatePricing(rule.summary)}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#2B533F] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.8}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-xs text-[#4D6357] leading-relaxed tabular-nums">
                        {interpolatePricing(rule.details)}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop Open Editorial List (lg+) */}
            <div className="hidden lg:grid lg:grid-cols-4 gap-8 border-t border-[#2B533F]/14 pt-8">
              {t.rulesItems.map((rule) => (
                <div key={rule.id} className="space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8C6F30] font-medium tabular-nums">
                    {interpolatePricing(rule.summary)}
                  </p>
                  <h4 className="font-editorial text-2xl font-normal text-[#182B21] leading-snug">
                    {rule.title}
                  </h4>
                  <p className="text-[13.5px] text-[#4D6357] leading-relaxed tabular-nums">
                    {interpolatePricing(rule.details)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
