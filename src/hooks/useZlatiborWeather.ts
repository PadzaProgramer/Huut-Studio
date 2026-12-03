import { useCallback, useEffect, useState } from 'react';
import { Language } from '../data/media';

export type WeatherIconKind =
  | 'sun'
  | 'moon'
  | 'partly-cloudy'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'storm';

export interface DailyForecastItem {
  date: string;
  minTemp: number;
  maxTemp: number;
  weatherCode: number;
  icon: WeatherIconKind;
  label: Record<Language, string>;
}

export interface ZlatiborWeatherData {
  temperature: number;
  apparentTemperature: number;
  windSpeed: number;
  isDay: boolean;
  weatherCode: number;
  icon: WeatherIconKind;
  label: Record<Language, string>;
  forecast: DailyForecastItem[];
  updatedAt: string;
}

// Coordinates for Gajevi, Zlatibor, Serbia (~1,000m elevation)
const ZLATIBOR_WEATHER_ENDPOINT =
  'https://api.open-meteo.com/v1/forecast?latitude=43.729&longitude=19.701&current=temperature_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FBelgrade&forecast_days=4';

function describeWmoCode(
  code: number,
  isDay = true
): { icon: WeatherIconKind; label: Record<Language, string> } {
  if (code === 0) {
    return {
      icon: isDay ? 'sun' : 'moon',
      label: { sr: 'Vedro', en: 'Clear sky' },
    };
  }
  if (code === 1 || code === 2) {
    return {
      icon: 'partly-cloudy',
      label: { sr: 'Delimično oblačno', en: 'Partly cloudy' },
    };
  }
  if (code === 3) {
    return {
      icon: 'cloudy',
      label: { sr: 'Oblačno', en: 'Overcast' },
    };
  }
  if (code === 45 || code === 48) {
    return {
      icon: 'fog',
      label: { sr: 'Planinska magla', en: 'Mountain mist' },
    };
  }
  if (code >= 51 && code <= 57) {
    return {
      icon: 'drizzle',
      label: { sr: 'Slaba kiša', en: 'Light drizzle' },
    };
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return {
      icon: 'rain',
      label: { sr: 'Kiša', en: 'Rain' },
    };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return {
      icon: 'snow',
      label: { sr: 'Sneg', en: 'Snowfall' },
    };
  }
  if (code >= 95) {
    return {
      icon: 'storm',
      label: { sr: 'Pljuskovi sa grmljavinom', en: 'Thunderstorm' },
    };
  }
  return {
    icon: 'partly-cloudy',
    label: { sr: 'Promenljivo', en: 'Variable' },
  };
}

export interface ZlatiborWeatherState {
  data: ZlatiborWeatherData | null;
  loading: boolean;
  error: boolean;
  refresh: () => void;
}

export function useZlatiborWeather(): ZlatiborWeatherState {
  const [data, setData] = useState<ZlatiborWeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const refresh = useCallback(() => {
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError(false);

      try {
        const res = await fetch(ZLATIBOR_WEATHER_ENDPOINT, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Weather HTTP ${res.status}`);
        }
        const json = await res.json();
        const current = json?.current;
        const daily = json?.daily;

        if (!current || !daily || !Array.isArray(daily.time)) {
          throw new Error('Malformed weather payload');
        }

        const isDay = Boolean(current.is_day);
        const currentInfo = describeWmoCode(Number(current.weather_code ?? 0), isDay);

        const forecast: DailyForecastItem[] = daily.time
          .slice(0, 4)
          .map((dateStr: string, idx: number) => {
            const code = Number(daily.weather_code?.[idx] ?? 0);
            const info = describeWmoCode(code, true);
            return {
              date: dateStr,
              minTemp: Math.round(Number(daily.temperature_2m_min?.[idx] ?? 0)),
              maxTemp: Math.round(Number(daily.temperature_2m_max?.[idx] ?? 0)),
              weatherCode: code,
              icon: info.icon,
              label: info.label,
            };
          });

        setData({
          temperature: Math.round(Number(current.temperature_2m ?? 0)),
          apparentTemperature: Math.round(Number(current.apparent_temperature ?? 0)),
          windSpeed: Math.round(Number(current.wind_speed_10m ?? 0)),
          isDay,
          weatherCode: Number(current.weather_code ?? 0),
          icon: currentInfo.icon,
          label: currentInfo.label,
          forecast,
          updatedAt: String(current.time ?? ''),
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadWeather();
    return () => controller.abort();
  }, [attempt]);

  return { data, loading, error, refresh };
}
