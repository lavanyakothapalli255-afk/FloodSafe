import { useEffect, useState } from 'react';
import {
  Activity,
  Thermometer,
  CloudRain,
  Wind,
  Droplets,
  CalendarDays,
  Sun,
  Moon,
  Eye,
  Droplet,
  ShieldCheck,
  Navigation,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import FloodRiskGauge from '@/components/FloodRiskGauge';
import { fetchWeather, analyzeFloodRisk, type WeatherResponse, type FloodRisk } from '@/lib/weather';
import { useLocation } from '@/context/LocationContext';

export default function FloodMonitoring() {
  const { location } = useLocation();
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [risk, setRisk] = useState<FloodRisk | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetchWeather(location.latitude, location.longitude)
      .then((data) => {
        setWeather(data);
        setRisk(analyzeFloodRisk(data.current, data.forecast));
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [location.latitude, location.longitude]);

  const locationName = location.village ?? location.name;

  return (
    <div>
      <PageHeader
        title="Flood Monitoring"
        subtitle={`Real-time weather and flood risk for ${locationName}. Data powered by Open-Meteo.`}
        icon={Activity}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Location indicator */}
        <div className="glass rounded-xl px-4 py-3 flex items-center gap-2.5">
          <Navigation className="w-4 h-4 text-brand-600 flex-shrink-0" />
          <p className="text-sm text-slate-600">
            <span className="font-semibold text-slate-800">{locationName}</span>
            {location.district && <span className="text-slate-400"> — {location.district}</span>}
            {location.state && <span className="text-slate-400">, {location.state}</span>}
          </p>
        </div>

        {loading ? (
          <LoadingSpinner label="Fetching live monitoring data..." />
        ) : error ? (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-amber-800">
            <p className="font-medium text-sm">Unable to load live weather data right now.</p>
            <p className="text-xs mt-1">Please check your connection and try again later.</p>
          </div>
        ) : weather ? (
          <>
            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-brand-600" /> Current Conditions
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                <StatCard icon={Thermometer} label="Temperature" value={String(weather.current.temperature)} unit="°C" color="text-orange-600" bg="bg-orange-50" />
                <StatCard icon={CloudRain} label="Rainfall" value={String(weather.current.rainfall)} unit="mm" color="text-blue-600" bg="bg-blue-50" />
                <StatCard icon={Droplets} label="Humidity" value={String(weather.current.humidity)} unit="%" color="text-cyan-600" bg="bg-cyan-50" />
                <StatCard icon={Wind} label="Wind Speed" value={String(weather.current.windSpeed)} unit="km/h" color="text-slate-600" bg="bg-slate-100" />
                <StatCard icon={weather.current.isDay ? Sun : Moon} label="Condition" value={weather.current.weatherDescription} color="text-amber-600" bg="bg-amber-50" />
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-600" /> Flood Risk Indicator
              </h2>
              {risk && <FloodRiskGauge risk={risk} />}
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-brand-600" /> 5-Day Weather Forecast
              </h2>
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
            </section>

            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Droplet className="w-5 h-5 text-brand-600" /> River Water Level Monitoring
              </h2>
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
                <div className="flex flex-col items-center text-center py-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-3">
                    <Droplet className="w-6 h-6 text-blue-500" />
                  </div>
                  <h3 className="font-semibold text-slate-800">River Level Data Integration</h3>
                  <p className="text-sm text-slate-500 mt-1.5 max-w-lg leading-relaxed">
                    This section is prepared to display real-time river water level readings once a
                    regional river monitoring API (such as the Central Water Commission) is connected.
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-3 w-full max-w-md">
                    {['Current Level', 'Warning Level', 'Danger Level'].map((label) => (
                      <div key={label} className="bg-slate-50 rounded-xl p-3 text-center">
                        <p className="text-[10px] uppercase tracking-wide text-slate-400 font-medium">{label}</p>
                        <p className="text-sm font-bold text-slate-300 mt-1">— m</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : null}
      </div>
    </div>
  );
}
