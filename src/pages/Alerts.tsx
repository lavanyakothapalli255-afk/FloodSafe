import { useEffect, useState } from 'react';
import { AlertTriangle, Bell, Navigation, Loader2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import AlertCard from '@/components/AlertCard';
import { fetchWeather, analyzeFloodRisk, type WeatherResponse, type FloodRisk } from '@/lib/weather';
import { generateAlerts } from '@/lib/alerts';
import { useLocation } from '@/context/LocationContext';

export default function Alerts() {
  const { location } = useLocation();
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [risk, setRisk] = useState<FloodRisk | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const locationName = location.village ?? location.name;
  const locationKey = `${location.latitude.toFixed(4)},${location.longitude.toFixed(4)}`;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    fetchWeather(location.latitude, location.longitude)
      .then((data) => {
        if (cancelled) return;
        setWeather(data);
        setRisk(analyzeFloodRisk(data.current, data.forecast));
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [location.latitude, location.longitude, locationKey]);

  const alerts = generateAlerts(weather?.current ?? null, weather?.forecast ?? null, risk);

  const warningCount = alerts.filter((a) => a.level === 'warning').length;
  const cautionCount = alerts.filter((a) => a.level === 'caution').length;
  const infoCount = alerts.filter((a) => a.level === 'info').length;

  return (
    <div>
      <PageHeader
        title="Emergency Alerts"
        subtitle={`Active flood-related alerts and warnings for ${locationName}. Stay informed and follow official advisories.`}
        icon={AlertTriangle}
        accent="from-red-600 to-orange-700"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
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
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-red-600" />
            <p className="mt-3 text-sm text-slate-500">Generating alerts based on live weather data...</p>
          </div>
        ) : error ? (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-amber-800">
            <p className="font-medium text-sm">Unable to load live weather data right now.</p>
            <p className="text-xs mt-1">Please check your connection and try again later.</p>
          </div>
        ) : (
          <>
            {/* Alert summary banner */}
            <div className={`bg-gradient-to-r ${risk?.level === 'high' ? 'from-red-50 to-orange-50 border-red-200' : risk?.level === 'moderate' ? 'from-amber-50 to-yellow-50 border-amber-200' : 'from-emerald-50 to-green-50 border-emerald-200'} border rounded-2xl p-5 flex items-center gap-4`}>
              <div className={`w-12 h-12 rounded-xl ${risk?.level === 'high' ? 'bg-red-100' : risk?.level === 'moderate' ? 'bg-amber-100' : 'bg-emerald-100'} flex items-center justify-center flex-shrink-0`}>
                <Bell className={`w-6 h-6 ${risk?.level === 'high' ? 'text-red-600' : risk?.level === 'moderate' ? 'text-amber-600' : 'text-emerald-600'}`} />
              </div>
              <div>
                <h2 className="font-bold text-slate-800">
                  {warningCount} Active Warnings
                  {' · '}
                  {cautionCount} Cautions
                  {' · '}
                  {infoCount} Advisories
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  {risk?.level === 'low' && 'No severe weather alerts. Conditions are stable.'}
                  {risk?.level === 'moderate' && 'Moderate flood risk. Stay alert and prepared.'}
                  {risk?.level === 'high' && 'High flood risk. Take immediate precautions.'}
                </p>
              </div>
            </div>

            {/* Alerts grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {alerts.map((alert, i) => (
                <AlertCard key={alert.id} alert={alert} index={i} />
              ))}
            </div>

            {/* Advisory note */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="font-semibold text-blue-800 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" /> Important Advisory
              </h3>
              <p className="text-sm text-blue-700 mt-2 leading-relaxed">
                These alerts are generated dynamically based on live weather data from Open-Meteo for {locationName}.
                Always follow instructions from local authorities and the Disaster Management Authority
                (call 1070). Do not attempt to travel through flooded areas. If you need rescue,
                submit a report on the Community Reporting page immediately.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
