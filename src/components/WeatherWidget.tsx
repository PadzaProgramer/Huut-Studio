import React from 'react';
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  RefreshCw,
  Sun,
  Wind,
} from 'lucide-react';
import { Language } from '../data/media';
import { WeatherIconKind, ZlatiborWeatherState } from '../hooks/useZlatiborWeather';

function WeatherGlyph({
  kind,
  className = 'w-4 h-4',
}: {
  kind: WeatherIconKind;
  className?: string;
}) {
  switch (kind) {
    case 'sun':
      return <Sun className={className} strokeWidth={1.7} />;
    case 'moon':
      return <Moon className={className} strokeWidth={1.7} />;
    case 'partly-cloudy':
      return <CloudSun className={className} strokeWidth={1.7} />;
    case 'cloudy':
      return <Cloud className={className} strokeWidth={1.7} />;
    case 'fog':
      return <CloudFog className={className} strokeWidth={1.7} />;
    case 'drizzle':
      return <CloudDrizzle className={className} strokeWidth={1.7} />;
    case 'rain':
      return <CloudRain className={className} strokeWidth={1.7} />;
    case 'snow':
      return <CloudSnow className={className} strokeWidth={1.7} />;
    case 'storm':
      return <CloudLightning className={className} strokeWidth={1.7} />;
  }
}

const WEEKDAYS_SR = ['Ned', 'Pon', 'Uto', 'Sre', 'Čet', 'Pet', 'Sub'];
const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function formatForecastDay(isoDate: string, idx: number, lang: Language): string {
  if (idx === 0) return lang === 'sr' ? 'Danas' : 'Today';
  if (idx === 1) return lang === 'sr' ? 'Sutra' : 'Tomorrow';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dateObj = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  const weekday = dateObj.getUTCDay();
  return lang === 'sr' ? WEEKDAYS_SR[weekday] : WEEKDAYS_EN[weekday];
}

interface HeroWeatherInlineProps {
  lang: Language;
  weather: ZlatiborWeatherState;
}

/**
 * Quiet, unboxed live weather readout integrated directly into the Hero metadata line.
 */
export const HeroWeatherInline: React.FC<HeroWeatherInlineProps> = ({ lang, weather }) => {
  if (weather.error || (!weather.data && !weather.loading)) {
    return null;
  }

  if (weather.loading && !weather.data) {
    return (
      <>
        <span aria-hidden="true" className="text-[#F7F4EC]/40">
          ·
        </span>
        <span className="text-[#F7F4EC]/55 tabular-nums">
          {lang === 'sr' ? 'Vreme…' : 'Weather…'}
        </span>
      </>
    );
  }

  const data = weather.data;
  if (!data) return null;

  return (
    <>
      <span aria-hidden="true" className="text-[#F7F4EC]/40">
        ·
      </span>
      <a
        href="#location"
        title={lang === 'sr' ? 'Pogledaj prognozu za Zlatibor' : 'View Zlatibor forecast'}
        className="inline-flex items-center gap-1.5 text-[#F7F4EC]/90 hover:text-[#C6A65F] transition-colors duration-200 tabular-nums"
      >
        <WeatherGlyph kind={data.icon} className="w-3.5 h-3.5 text-[#C6A65F]" />
        <span>{data.temperature}°C</span>
        <span className="hidden sm:inline normal-case tracking-normal text-[#F7F4EC]/75 font-light">
          {data.label[lang]}
        </span>
      </a>
    </>
  );
};

interface LocationWeatherPanelProps {
  lang: Language;
  weather: ZlatiborWeatherState;
}

/**
 * Integrated real-time Zlatibor temperature & 4-day forecast panel inside the Footer Location Card.
 */
export const LocationWeatherPanel: React.FC<LocationWeatherPanelProps> = ({ lang, weather }) => {
  const copy =
    lang === 'sr'
      ? {
          heading: 'Trenutno na Zlatiboru',
          feelsLike: 'Subjektivno',
          wind: 'Vetar',
          retry: 'Osveži',
          unavailable: 'Prognoza trenutno nije dostupna.',
        }
      : {
          heading: 'Live on Zlatibor',
          feelsLike: 'Feels like',
          wind: 'Wind',
          retry: 'Retry',
          unavailable: 'Live forecast currently unavailable.',
        };

  return (
    <div className="mt-5 pt-5 border-t border-[#C6A65F]/20">
      <div className="flex items-center justify-between gap-3 mb-3.5">
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#F7F4EC]/60">
          {copy.heading}
        </span>

        {weather.error && (
          <button
            type="button"
            onClick={weather.refresh}
            className="inline-flex items-center gap-1.5 text-xs text-[#C6A65F] hover:text-[#F7F4EC] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{copy.retry}</span>
          </button>
        )}
      </div>

      {weather.loading && !weather.data ? (
        <div className="space-y-3" aria-busy="true">
          <div className="h-9 w-40 rounded-sm bg-white/8 animate-pulse" />
          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="h-14 rounded-sm bg-white/6 animate-pulse" />
            ))}
          </div>
        </div>
      ) : weather.error || !weather.data ? (
        <p className="text-xs text-[#F7F4EC]/60">{copy.unavailable}</p>
      ) : (
        <>
          {/* Current Temperature & Conditions */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-sm bg-[#162B20] border border-[#C6A65F]/25 inline-flex items-center justify-center text-[#C6A65F] shrink-0">
                <WeatherGlyph kind={weather.data.icon} className="w-5 h-5" />
              </span>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-medium text-[#F7F4EC] tabular-nums leading-none">
                    {weather.data.temperature}°C
                  </span>
                  <span className="text-xs text-[#F7F4EC]/80 font-light">
                    {weather.data.label[lang]}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2.5 text-[11px] text-[#F7F4EC]/60 tabular-nums">
                  <span>
                    {copy.feelsLike} {weather.data.apparentTemperature}°
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Wind className="w-3 h-3 text-[#C6A65F]" strokeWidth={1.6} />
                    {weather.data.windSpeed} km/h
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Day Mountain Forecast Strip */}
          <div className="mt-4 grid grid-cols-4 gap-1.5 sm:gap-2">
            {weather.data.forecast.map((day, idx) => (
              <div
                key={day.date}
                className="min-w-0 px-1.5 sm:px-2.5 py-2 sm:py-2.5 rounded-sm bg-[#162B20]/80 border border-[#C6A65F]/18 text-center"
              >
                <span className="block text-[10px] sm:text-[11px] text-[#F7F4EC]/65 truncate">
                  {formatForecastDay(day.date, idx, lang)}
                </span>
                <span className="my-1.5 inline-flex items-center justify-center text-[#C6A65F]">
                  <WeatherGlyph kind={day.icon} className="w-4 h-4" />
                </span>
                <span className="block text-[11px] sm:text-xs text-[#F7F4EC] tabular-nums font-medium whitespace-nowrap">
                  {day.maxTemp}°{' '}
                  <span className="text-[#F7F4EC]/48 font-normal">{day.minTemp}°</span>
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
