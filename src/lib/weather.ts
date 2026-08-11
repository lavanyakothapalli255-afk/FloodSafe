export interface WeatherData {
  temperature: number;
  apparentTemperature: number;
  weatherCode: number;
  weatherDescription: string;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  isDay: boolean;
  time: string;
}

export interface ForecastDay {
  date: string;
  weatherCode: number;
  weatherDescription: string;
  tempMax: number;
  tempMin: number;
  precipitation: number;
  windSpeedMax: number;
}

export interface WeatherResponse {
  current: WeatherData;
  forecast: ForecastDay[];
}

const WEATHER_CODE_MAP: Record<number, string> = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
};

export function weatherCodeToDescription(code: number): string {
  return WEATHER_CODE_MAP[code] ?? 'Unknown conditions';
}

export interface FloodRisk {
  level: 'low' | 'moderate' | 'high';
  title: string;
  color: string;
  bg: string;
  border: string;
  dot: string;
  explanation: string;
  score: number;
}

export function analyzeFloodRisk(weather: WeatherData, forecast: ForecastDay[]): FloodRisk {
  const todayRain = weather.rainfall;
  const tomorrowRain = forecast[1]?.precipitation ?? 0;
  const windSpeed = weather.windSpeed;
  const isHeavyRainCode = [65, 67, 82, 95, 96, 99].includes(weather.weatherCode);

  const score =
    (todayRain >= 15 ? 3 : todayRain >= 5 ? 2 : todayRain >= 1 ? 1 : 0) +
    (tomorrowRain >= 20 ? 3 : tomorrowRain >= 8 ? 2 : tomorrowRain >= 2 ? 1 : 0) +
    (isHeavyRainCode ? 2 : 0) +
    (windSpeed >= 40 ? 1 : 0);

  if (score >= 6) {
    return {
      level: 'high',
      title: 'High Risk',
      color: 'text-red-700',
      bg: 'bg-red-50',
      border: 'border-red-200',
      dot: 'bg-red-500',
      score,
      explanation:
        'Heavy rainfall is expected in the next 24 hours. Residents in low-lying areas should remain alert, prepare for possible evacuation, and keep emergency kits ready.',
    };
  }
  if (score >= 3) {
    return {
      level: 'moderate',
      title: 'Moderate Risk',
      color: 'text-amber-700',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      dot: 'bg-amber-500',
      score,
      explanation:
        'Moderate rainfall is forecast. Stay informed about weather updates and avoid unnecessary travel through low-lying or riverside areas.',
    };
  }
  return {
    level: 'low',
    title: 'Low Risk',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500',
    score,
    explanation:
      'Current weather conditions are stable with no significant flood risk expected. Continue to stay informed through official channels.',
  };
}

export interface GeoLocation {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
  admin2?: string;
  admin3?: string;
  admin4?: string;
  feature_code?: string;
}

export interface SearchResult {
  geo: GeoLocation;
  displayName: string;
  isApproximate?: boolean;
  approximateMessage?: string;
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function fuzzyMatch(query: string, name: string): boolean {
  const q = query.toLowerCase().trim();
  const n = name.toLowerCase().trim();
  if (n.includes(q)) return true;
  if (q.includes(n) && n.length >= 4) return true;
  const dist = levenshtein(q, n);
  return dist <= Math.max(1, Math.floor(Math.min(q.length, n.length) * 0.2));
}

async function searchNominatim(query: string): Promise<GeoLocation[]> {
  try {
    const params = new URLSearchParams({
      q: query,
      format: 'json',
      limit: '8',
      'accept-language': 'en',
      countrycodes: 'in',
    });
    const res = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`, {
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return (json as Array<Record<string, unknown>>).map((item) => {
      const parts = (item.display_name as string).split(',');
      return {
        name: parts[0]?.trim() ?? '',
        latitude: parseFloat(item.lat as string),
        longitude: parseFloat(item.lon as string),
        country: (item.country as string) ?? 'India',
        admin1: (item.state as string) ?? undefined,
        admin2: (item.county as string) ?? undefined,
        admin3: (item.city as string) ?? (item.town as string) ?? (item.village as string) ?? undefined,
        admin4: (item.suburb as string) ?? undefined,
        feature_code: (item.type as string) ?? undefined,
      };
    });
  } catch {
    return [];
  }
}

async function searchOpenMeteo(query: string): Promise<GeoLocation[]> {
  try {
    const params = new URLSearchParams({
      name: query,
      count: '8',
      language: 'en',
      format: 'json',
    });
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`);
    if (!res.ok) return [];
    const json = await res.json();
    return (json.results ?? []) as GeoLocation[];
  } catch {
    return [];
  }
}

async function searchNominatimReverseFallback(query: string): Promise<GeoLocation[]> {
  const isPin = /^\d{6}$/.test(query.trim());
  if (!isPin) return [];
  try {
    const params = new URLSearchParams({
      q: `${query} India`,
      format: 'json',
      limit: '5',
      'accept-language': 'en',
      countrycodes: 'in',
    });
    const res = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`, {
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return (json as Array<Record<string, unknown>>).map((item) => {
      const parts = (item.display_name as string).split(',');
      return {
        name: parts[0]?.trim() ?? '',
        latitude: parseFloat(item.lat as string),
        longitude: parseFloat(item.lon as string),
        country: 'India',
        admin1: (item.state as string) ?? undefined,
        admin2: (item.county as string) ?? undefined,
        admin3: (item.city as string) ?? (item.town as string) ?? (item.village as string) ?? undefined,
      };
    });
  } catch {
    return [];
  }
}

function localVillageToGeo(v: {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  state: string;
  district: string;
  mandal: string;
  village: string;
  pin?: string;
}): GeoLocation {
  return {
    name: v.name,
    latitude: v.latitude,
    longitude: v.longitude,
    country: v.country,
    admin1: v.state,
    admin2: v.district,
    admin3: v.mandal,
    admin4: v.village,
    feature_code: 'village',
  };
}

export async function searchLocations(query: string): Promise<SearchResult[]> {
  if (!query.trim()) return [];
  const q = query.trim();

  // 1. Search local village database first
  const { searchLocalVillages, nearestFallbackTowns } = await import('@/data/localVillages');
  const local = searchLocalVillages(q);

  if (local.results.length > 0 && local.isExact) {
    return local.results.map((v) => ({
      geo: localVillageToGeo(v),
      displayName: [v.name, v.mandal, v.district, v.state, v.country].filter(Boolean).join(', '),
    }));
  }

  // 2. Search Nominatim + Open-Meteo in parallel
  const [nominatim, openMeteo, pinFallback] = await Promise.all([
    searchNominatim(q),
    searchOpenMeteo(q),
    searchNominatimReverseFallback(q),
  ]);

  const remote = [...nominatim, ...openMeteo, ...pinFallback];
  const seen = new Set<string>();
  const dedupedRemote: GeoLocation[] = [];
  for (const loc of remote) {
    const key = `${loc.latitude.toFixed(3)},${loc.longitude.toFixed(3)}`;
    if (!seen.has(key) && loc.name) {
      seen.add(key);
      dedupedRemote.push(loc);
    }
  }

  // Merge local fuzzy matches with remote exact matches
  const remoteExact = dedupedRemote.filter((loc) =>
    fuzzyMatch(q, loc.name) ||
    (loc.admin3 && fuzzyMatch(q, loc.admin3)) ||
    (loc.admin4 && fuzzyMatch(q, loc.admin4))
  );

  const merged: SearchResult[] = [];

  // Add local fuzzy matches first (priority)
  for (const v of local.results) {
    merged.push({
      geo: localVillageToGeo(v),
      displayName: [v.name, v.mandal, v.district, v.state, v.country].filter(Boolean).join(', '),
    });
  }

  // Add remote exact matches
  for (const geo of remoteExact) {
    const key = `${geo.latitude.toFixed(3)},${geo.longitude.toFixed(3)}`;
    if (merged.some((m) => `${m.geo.latitude.toFixed(3)},${m.geo.longitude.toFixed(3)}` === key)) continue;
    merged.push({
      geo,
      displayName: [geo.name, geo.admin3, geo.admin2, geo.admin1, geo.country].filter(Boolean).join(', '),
    });
  }

  if (merged.length > 0) return merged;

  // 3. No exact match found anywhere — fall back to nearest known town/district
  // Use the first remote result's coordinates if available, otherwise centre of Konaseema
  const fallbackCenter = dedupedRemote[0] ?? { latitude: 16.5789, longitude: 81.7833 };
  const towns = nearestFallbackTowns(fallbackCenter.latitude, fallbackCenter.longitude, 5);

  return towns.map((t) => ({
    geo: localVillageToGeo(t),
    displayName: [t.name, t.mandal, t.district, t.state, t.country].filter(Boolean).join(', '),
    isApproximate: true,
    approximateMessage: `We couldn't find the exact village. Showing the nearest available location: ${t.name}.`,
  }));
}

export async function fetchWeather(
  lat = 16.9891,
  lng = 82.2485
): Promise<WeatherResponse> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lng),
    current:
      'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day,rain',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max',
    forecast_days: '5',
    timezone: 'auto',
  });

  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
  if (!res.ok) throw new Error('Unable to fetch weather data');
  const json = await res.json();

  const c = json.current;
  const current: WeatherData = {
    temperature: Math.round(c.temperature_2m),
    apparentTemperature: Math.round(c.apparent_temperature),
    weatherCode: c.weather_code,
    weatherDescription: weatherCodeToDescription(c.weather_code),
    humidity: Math.round(c.relative_humidity_2m),
    windSpeed: Math.round(c.wind_speed_10m),
    rainfall: Math.round((c.rain ?? 0) * 10) / 10,
    isDay: c.is_day === 1,
    time: c.time,
  };

  const d = json.daily;
  const forecast: ForecastDay[] = d.time.map((date: string, i: number) => ({
    date,
    weatherCode: d.weather_code[i],
    weatherDescription: weatherCodeToDescription(d.weather_code[i]),
    tempMax: Math.round(d.temperature_2m_max[i]),
    tempMin: Math.round(d.temperature_2m_min[i]),
    precipitation: Math.round(d.precipitation_sum[i] * 10) / 10,
    windSpeedMax: Math.round(d.wind_speed_10m_max[i]),
  }));

  return { current, forecast };
}
