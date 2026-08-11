import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Droplet,
  Activity,
  Bot,
  Phone,
  MapPin,
  ShieldCheck,
  ClipboardCheck,
  Thermometer,
  CloudRain,
  Wind,
  Droplets,
  CalendarDays,
  AlertTriangle,
  Navigation,
  Search,
  Sun,
  Moon,
  ArrowRight,
  Eye,
  Users,
  Loader2,
  LocateFixed,
  Plus,
  Gauge,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import {
  fetchWeather,
  analyzeFloodRisk,
  searchLocations,
  type WeatherResponse,
  type FloodRisk,
  type GeoLocation,
  type SearchResult,
} from '@/lib/weather';
import { generateAlerts } from '@/lib/alerts';
import { fetchNearbyShelters, type ShelterWithDistance } from '@/lib/shelters';
import { fetchReports, type CommunityReport } from '@/lib/reports';
import { useLocation, type ResolvedLocation } from '@/context/LocationContext';
import { emergencyContacts } from '@/data/emergencyContacts';
import StatCard from '@/components/StatCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import FloodRiskGauge from '@/components/FloodRiskGauge';
import AlertCard from '@/components/AlertCard';

function geoToResolved(geo: GeoLocation): ResolvedLocation {
  return {
    ...geo,
    village: geo.admin4 ?? geo.admin3 ?? geo.name,
    district: geo.admin2,
    state: geo.admin1,
  };
}

const quickAccess: {
  to: string;
  label: string;
  desc: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  ring: string;
}[] = [
  { to: '/flood-monitoring', label: 'Flood Monitoring', desc: 'Live weather & flood risk', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50', ring: 'ring-blue-200' },
  { to: '/safe-shelters', label: 'Safe Shelters', desc: 'Relief camps & hospitals', icon: MapPin, color: 'text-emerald-600', bg: 'bg-emerald-50', ring: 'ring-emerald-200' },
  { to: '/alerts', label: 'Emergency Alerts', desc: 'Active warnings & advisories', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50', ring: 'ring-red-200' },
  { to: '/emergency-contacts', label: 'Emergency Contacts', desc: 'One-tap emergency calls', icon: Phone, color: 'text-rose-600', bg: 'bg-rose-50', ring: 'ring-rose-200' },
  { to: '/emergency-checklist', label: 'Emergency Checklist', desc: 'Track your preparedness', icon: ClipboardCheck, color: 'text-indigo-600', bg: 'bg-indigo-50', ring: 'ring-indigo-200' },
  { to: '/ai-assistant', label: 'AI Assistant', desc: 'Instant flood guidance', icon: Bot, color: 'text-violet-600', bg: 'bg-violet-50', ring: 'ring-violet-200' },
];

export default function Home() {
  const { location, setLocation, isDefault } = useLocation();
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [risk, setRisk] = useState<FloodRisk | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [locating, setLocating] = useState(false);

  const [reports, setReports] = useState<CommunityReport[]>([]);
  const [shelters, setShelters] = useState<ShelterWithDistance[]>([]);
  const [checklistProgress, setChecklistProgress] = useState(0);

  const locationKey = `${location.latitude.toFixed(4)},${location.longitude.toFixed(4)}`;

  const loadData = useCallback(async (lat: number, lng: number) => {
    setLoading(true);
    setError(false);
    try {
      const data = await fetchWeather(lat, lng);
      setWeather(data);
      setRisk(analyzeFloodRisk(data.current, data.forecast));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadShelters = useCallback(async (lat: number, lng: number, name: string) => {
    try {
      const s = await fetchNearbyShelters(lat, lng, name);
      setShelters(s);
    } catch {
      setShelters([]);
    }
  }, []);

  useEffect(() => {
    loadData(location.latitude, location.longitude);
    loadShelters(location.latitude, location.longitude, location.village ?? location.name);
    fetchReports().then(setReports);
    try {
      const saved = localStorage.getItem('floodsafe-checklist');
      if (saved) {
        const checked = JSON.parse(saved);
        const count = Object.values(checked).filter(Boolean).length;
        setChecklistProgress(Math.round((count / 9) * 100));
      }
    } catch {
      // ignore
    }
  }, [loadData, loadShelters, location.latitude, location.longitude, location.village, location.name, locationKey]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setSearching(true);
    setShowResults(true);
    try {
      const results = await searchLocations(searchQuery);
      setSearchResults(results);
    } catch {
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  };

  const selectLocation = (result: SearchResult) => {
    const resolved = geoToResolved(result.geo);
    if (result.approximateMessage) {
      resolved.approximateMessage = result.approximateMessage;
    }
    setLocation(resolved);
    setSearchQuery('');
    setSearchResults([]);
    setShowResults(false);
  };

  const useMyLocation = () => {
    setLocating(true);
    if (!navigator.geolocation) {
      setLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc: ResolvedLocation = {
          name: 'My Current Location',
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          country: 'India',
          village: 'Current Location',
        };
        setLocation(loc);
        setLocating(false);
      },
      () => {
        setLocating(false);
      },
      { timeout: 10000 }
    );
  };

  const locationDisplayName = location.village ?? location.name;
  const locationDetails = [location.district, location.state, location.country].filter(Boolean).join(', ');
  const alerts = generateAlerts(weather?.current ?? null, weather?.forecast ?? null, risk);
  const nearbyShelters = shelters.slice(0, 3);

  // River level (derived from rainfall as a proxy when no CWC API)
  const riverLevel = weather
    ? Math.min(10, Math.round((weather.current.rainfall * 0.3 + (weather.forecast[1]?.precipitation ?? 0) * 0.2) * 10) / 10)
    : 0;
  const riverStatus =
    riverLevel >= 7 ? { label: 'Danger', color: 'text-red-600', bg: 'bg-red-50' } :
    riverLevel >= 4 ? { label: 'Warning', color: 'text-amber-600', bg: 'bg-amber-50' } :
    { label: 'Normal', color: 'text-emerald-600', bg: 'bg-emerald-50' };

  // Preparedness score: checklist + having reports + risk awareness
  const preparednessScore = Math.min(
    100,
    Math.round(checklistProgress * 0.6 + (reports.length > 0 ? 20 : 0) + (risk ? 20 : 0))
  );

  return (
    <div>
      {/* Hero with location search */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 text-white">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-brand-400/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm ring-1 ring-white/20 text-xs font-medium mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
                Live Emergency Dashboard
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
                FloodSafe – Community Flood Disaster Management
              </h1>
              <p className="mt-2 text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                Helping communities stay informed, prepared, and safe during flood emergencies.
              </p>

              <div className="mt-4 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm ring-1 ring-white/20">
                <Navigation className="w-4 h-4 text-emerald-300" />
                <div className="text-left">
                  <p className="text-[10px] text-white/60 uppercase tracking-wide font-medium">Current Location</p>
                  <p className="text-sm font-bold">
                    {locationDisplayName}
                    {locationDetails && <span className="font-normal text-white/70 ml-1">— {locationDetails}</span>}
                  </p>
                </div>
                {isDefault && (
                  <span className="text-[10px] bg-amber-400/20 text-amber-200 px-2 py-0.5 rounded-full font-medium">
                    Default
                  </span>
                )}
              </div>
              {location.approximateMessage && (
                <p className="mt-2 text-xs text-amber-200 bg-amber-400/10 rounded-lg px-3 py-1.5 inline-block">
                  {location.approximateMessage}
                </p>
              )}
            </div>

            {/* Location search card */}
            <div className="glass rounded-2xl p-4 sm:p-5 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-brand-700" />
                <span className="text-sm font-semibold text-slate-700">Check Your Area</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowResults(false);
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Enter village / city / PIN code..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400"
                  />
                </div>
                <button
                  onClick={handleSearch}
                  disabled={searching}
                  className="px-4 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition-colors disabled:opacity-50 flex items-center gap-2 justify-center"
                >
                  {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                  Search
                </button>
                <button
                  onClick={useMyLocation}
                  disabled={locating}
                  className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors disabled:opacity-50 flex items-center gap-2 justify-center"
                >
                  {locating ? <Loader2 className="w-4 h-4 animate-spin" /> : <LocateFixed className="w-4 h-4" />}
                  <span className="hidden sm:inline">My Location</span>
                </button>
              </div>

              {showResults && searching && (
                <p className="mt-2 text-xs text-slate-500">Searching...</p>
              )}
              {showResults && !searching && searchResults.length > 0 && (
                <div className="mt-2 bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden animate-fade-in max-h-60 overflow-y-auto">
                  {searchResults.map((r, i) => (
                    <button
                      key={`${r.geo.latitude}-${r.geo.longitude}-${i}`}
                      onClick={() => selectLocation(r)}
                      className="w-full text-left px-4 py-3 hover:bg-brand-50 transition-colors border-b border-slate-100 last:border-0 flex items-start gap-2"
                    >
                      <MapPin className="w-4 h-4 text-brand-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-slate-700">{r.displayName}</p>
                        {r.isApproximate && (
                          <p className="text-[11px] text-amber-600 mt-0.5">{r.approximateMessage}</p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {showResults && !searching && searchResults.length === 0 && (
                <p className="mt-2 text-xs text-slate-500">No locations found. Try a different search term.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-16">
        {/* Current Weather */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-brand-100 flex items-center justify-center">
              <Eye className="w-5 h-5 text-brand-700" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">Today's Weather</h2>
              <p className="text-xs text-slate-500">Live data from Open-Meteo for {locationDisplayName}</p>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="skeleton rounded-2xl h-24" />
              ))}
            </div>
          ) : error ? (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-amber-800">
              <p className="font-medium text-sm">Unable to load live weather data right now.</p>
              <p className="text-xs mt-1">Please check your connection and try again later.</p>
            </div>
          ) : weather ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              <StatCard icon={Thermometer} label="Temperature" value={String(weather.current.temperature)} unit="°C" color="text-orange-600" bg="bg-orange-50" />
              <StatCard icon={weather.current.isDay ? Sun : Moon} label="Condition" value={weather.current.weatherDescription} color="text-amber-600" bg="bg-amber-50" />
              <StatCard icon={Droplets} label="Humidity" value={String(weather.current.humidity)} unit="%" color="text-cyan-600" bg="bg-cyan-50" />
              <StatCard icon={Wind} label="Wind Speed" value={String(weather.current.windSpeed)} unit="km/h" color="text-slate-600" bg="bg-slate-100" />
              <StatCard icon={CloudRain} label="Rainfall" value={String(weather.current.rainfall)} unit="mm" color="text-blue-600" bg="bg-blue-50" />
              <StatCard icon={CalendarDays} label="Today" value={`${weather.forecast[0].tempMax}°/${weather.forecast[0].tempMin}°`} color="text-indigo-600" bg="bg-indigo-50" />
            </div>
          ) : null}
        </section>

        {/* Flood Risk + Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-brand-100 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-brand-700" />
              </div>
              <h2 className="text-lg font-bold text-slate-800">Flood Risk Meter</h2>
            </div>
            {risk ? <FloodRiskGauge risk={risk} /> : <div className="skeleton rounded-2xl h-48" />}
          </section>

          <section className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-100 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-700" />
                </div>
                <h2 className="text-lg font-bold text-slate-800">Latest Alerts</h2>
              </div>
              <Link to="/alerts" className="text-sm font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {alerts.slice(0, 4).map((alert, i) => (
                <AlertCard key={alert.id} alert={alert} index={i} />
              ))}
            </div>
          </section>
        </div>

        {/* 5-Day Forecast + River Level + Preparedness */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-indigo-100 flex items-center justify-center">
                <CalendarDays className="w-5 h-5 text-indigo-700" />
              </div>
              <h2 className="text-lg font-bold text-slate-800">5-Day Forecast</h2>
            </div>
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {[1, 2, 3, 4, 5].map((i) => <div key={i} className="skeleton rounded-2xl h-36" />)}
              </div>
            ) : weather ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {weather.forecast.map((day, i) => {
                  const dayName = new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' });
                  const monthDay = new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                  return (
                    <div key={day.date} className="bg-white rounded-2xl border border-slate-200/80 p-4 text-center shadow-sm hover:shadow-md transition-all animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                      <p className="font-semibold text-slate-800 text-sm">{i === 0 ? 'Today' : dayName}</p>
                      <p className="text-xs text-slate-400">{monthDay}</p>
                      <div className="my-2.5 flex justify-center">
                        <Droplet className={`w-7 h-7 ${day.precipitation > 5 ? 'text-blue-500' : 'text-slate-300'}`} />
                      </div>
                      <p className="text-xs text-slate-500 mb-1.5">{day.weatherDescription}</p>
                      <div className="flex justify-center gap-2 text-sm">
                        <span className="font-bold text-slate-800">{day.tempMax}°</span>
                        <span className="text-slate-400">{day.tempMin}°</span>
                      </div>
                      <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex justify-between text-xs text-slate-500">
                        <span className="flex items-center gap-1"><CloudRain className="w-3 h-3" /> {day.precipitation}mm</span>
                        <span className="flex items-center gap-1"><Wind className="w-3 h-3" /> {day.windSpeedMax}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </section>

          <div className="space-y-6">
            {/* River Level */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Waves className="w-5 h-5 text-blue-700" />
                </div>
                <h2 className="text-base font-bold text-slate-800">River Level</h2>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-slate-500">Estimated level</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${riverStatus.bg} ${riverStatus.color}`}>
                    {riverStatus.label}
                  </span>
                </div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-3xl font-bold text-slate-800">{riverLevel.toFixed(1)}</span>
                  <span className="text-sm text-slate-400 mb-1">m</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      riverStatus.label === 'Danger' ? 'bg-red-500' : riverStatus.label === 'Warning' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(100, (riverLevel / 10) * 100)}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-2">
                  Estimated from rainfall data. Connects to Central Water Commission API for live readings.
                </p>
              </div>
            </section>

            {/* Preparedness Score */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Gauge className="w-5 h-5 text-emerald-700" />
                </div>
                <h2 className="text-base font-bold text-slate-800">Preparedness Score</h2>
              </div>
              <Link to="/emergency-checklist" className="block bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-600">Your readiness</span>
                  <span className="text-2xl font-bold text-emerald-600">{preparednessScore}%</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-500" style={{ width: `${preparednessScore}%` }} />
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  {preparednessScore >= 80 ? 'Excellent! You are well prepared.' :
                   preparednessScore >= 50 ? 'Good progress. Keep packing your kit.' :
                   'Start by packing your emergency kit.'}
                </p>
              </Link>
            </section>
          </div>
        </div>

        {/* Quick Access */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-brand-100 flex items-center justify-center">
              <Droplet className="w-5 h-5 text-brand-700" />
            </div>
            <h2 className="text-lg font-bold text-slate-800">Quick Access</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickAccess.map((card, i) => (
              <Link
                key={card.to}
                to={card.to}
                className="group bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm hover:shadow-lg hover:shadow-brand-500/10 transition-all duration-300 hover:-translate-y-1 animate-fade-in-up text-center"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className={`w-11 h-11 rounded-xl ${card.bg} ring-1 ${card.ring} flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform`}>
                  <card.icon className={`w-5.5 h-5.5 ${card.color}`} />
                </div>
                <h3 className="font-semibold text-slate-800 text-sm">{card.label}</h3>
                <p className="text-xs text-slate-500 mt-0.5 hidden sm:block">{card.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Nearby Shelters + Emergency Contacts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-emerald-700" />
                </div>
                <h2 className="text-lg font-bold text-slate-800">Nearest Shelters</h2>
              </div>
              <Link to="/safe-shelters" className="text-sm font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {nearbyShelters.length === 0 ? (
                <div className="skeleton rounded-2xl h-24" />
              ) : (
                nearbyShelters.map((shelter, i) => (
                  <div key={shelter.id} className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm hover:shadow-md transition-all animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 ring-1 ring-emerald-200 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-semibold text-slate-800 text-sm">{shelter.name}</h3>
                          <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex-shrink-0">
                            <Navigation className="w-3 h-3" /> {shelter.distance} km
                          </span>
                        </div>
                        <span className="inline-block text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full mt-1">{shelter.type}</span>
                        <p className="text-xs text-slate-500 mt-1.5 flex items-start gap-1.5">
                          <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-400" />
                          {shelter.address}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-red-100 flex items-center justify-center">
                <Phone className="w-5 h-5 text-red-700" />
              </div>
              <h2 className="text-base font-bold text-slate-800">Emergency Contacts</h2>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200/80 p-3 shadow-sm space-y-1">
              {emergencyContacts.map((c) => (
                <a key={c.id} href={`tel:${c.number}`} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors group">
                  <span className="flex items-center gap-2">
                    <c.icon className={`w-4 h-4 ${c.color}`} />
                    <span className="text-sm font-medium text-slate-700">{c.name}</span>
                  </span>
                  <span className={`text-sm font-bold ${c.color} group-hover:underline`}>{c.number}</span>
                </a>
              ))}
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <ClipboardCheck className="w-5 h-5 text-indigo-700" />
                </div>
                <h2 className="text-base font-bold text-slate-800">Checklist Progress</h2>
              </div>
              <Link to="/emergency-checklist" className="block bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-600">Emergency Kit</span>
                  <span className="text-2xl font-bold text-indigo-600">{checklistProgress}%</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-500" style={{ width: `${checklistProgress}%` }} />
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  {checklistProgress === 100 ? 'Fully packed!' : 'Tap to continue packing'}
                </p>
              </Link>
            </div>
          </section>
        </div>

        {/* Recent Community Reports + AI Assistant */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-amber-700" />
                </div>
                <h2 className="text-lg font-bold text-slate-800">Recent Community Reports</h2>
              </div>
              <Link to="/community-reporting" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 font-semibold text-xs border border-amber-200 hover:bg-amber-100 transition-colors">
                <Plus className="w-3.5 h-3.5" /> Report
              </Link>
            </div>
            {reports.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 text-center shadow-sm">
                <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">No reports yet. Be the first to report.</p>
                <Link to="/community-reporting" className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 font-semibold text-xs border border-amber-200 hover:bg-amber-100 transition-colors">
                  <Plus className="w-3.5 h-3.5" /> Submit a Report
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {reports.slice(0, 3).map((report, i) => (
                  <div key={report.id} className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                        <MapPin className="w-3.5 h-3.5 text-amber-500" /> {report.village}
                      </span>
                      {report.needs_rescue && (
                        <span className="text-[9px] font-bold uppercase text-red-600 bg-red-50 px-1.5 py-0.5 rounded-full">Rescue</span>
                      )}
                    </div>
                    {report.category && (
                      <span className="inline-block text-[10px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full mb-2">{report.category}</span>
                    )}
                    <div className="space-y-1 text-xs text-slate-500">
                      <p><span className="font-medium text-slate-600">Water:</span> {report.water_level}</p>
                      <p><span className="font-medium text-slate-600">Road:</span> {report.road_condition}</p>
                      <p><span className="font-medium text-slate-600">Power:</span> {report.power_status}</p>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-2">{new Date(report.created_at).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* AI Assistant shortcut */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-violet-100 flex items-center justify-center">
                <Bot className="w-5 h-5 text-violet-700" />
              </div>
              <h2 className="text-base font-bold text-slate-800">AI Assistant</h2>
            </div>
            <Link to="/ai-assistant" className="block group">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-violet-800 p-5 text-white shadow-lg hover:shadow-xl transition-all">
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="relative flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center ring-1 ring-white/20 group-hover:scale-110 transition-transform flex-shrink-0">
                    <Bot className="w-5.5 h-5.5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm">Ask FloodSafe AI</h3>
                    <p className="text-xs text-white/80 mt-0.5">Get instant flood guidance</p>
                  </div>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
