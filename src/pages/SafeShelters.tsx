import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Phone, Clock, Users, Navigation, Search, Loader2, AlertCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { shelterTypeMeta, fetchNearbyShelters, type ShelterWithDistance } from '@/lib/shelters';
import { useLocation } from '@/context/LocationContext';

const types = ['All', 'Relief Camp', 'Hospital', 'Police Station', 'School Shelter'] as const;

function createMarker(color: string): L.DivIcon {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="width:28px;height:28px;border-radius:50% 50% 50% 0;background:${color};border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);transform:rotate(-45deg);"></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -28],
  });
}

export default function SafeShelters() {
  const { location } = useLocation();
  const [filter, setFilter] = useState<(typeof types)[number]>('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [shelters, setShelters] = useState<ShelterWithDistance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const userMarkerRef = useRef<L.CircleMarker | null>(null);

  const locationName = location.village ?? location.name;
  const locationKey = `${location.latitude.toFixed(4)},${location.longitude.toFixed(4)}`;

  // Fetch shelters when location changes
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    fetchNearbyShelters(location.latitude, location.longitude, locationName)
      .then((data) => {
        if (!cancelled) {
          setShelters(data);
        }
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
  }, [location.latitude, location.longitude, locationName, locationKey]);

  const filtered = shelters.filter((s) => {
    const matchesType = filter === 'All' || s.type === filter;
    const matchesQuery =
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.address.toLowerCase().includes(query.toLowerCase());
    return matchesType && matchesQuery;
  });

  const sheltersWithDistance = filtered.sort((a, b) => a.distance - b.distance);

  // Initialize map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [location.latitude, location.longitude],
      zoom: 12,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update user location marker when location changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (userMarkerRef.current) {
      map.removeLayer(userMarkerRef.current);
    }

    userMarkerRef.current = L.circleMarker([location.latitude, location.longitude], {
      radius: 9,
      fillColor: '#2563eb',
      color: '#1d4ed8',
      weight: 3,
      opacity: 1,
      fillOpacity: 0.8,
    })
      .addTo(map)
      .bindPopup('<strong>Your Location</strong>');

    map.setView([location.latitude, location.longitude], 12, { animate: true });
  }, [location.latitude, location.longitude]);

  // Update shelter markers when shelters or filter/query change
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach((m) => map.removeLayer(m));
    markersRef.current.clear();

    sheltersWithDistance.forEach((shelter) => {
      const meta = shelterTypeMeta[shelter.type];
      const marker = L.marker([shelter.lat, shelter.lng], {
        icon: createMarker(meta.markerColor),
      }).addTo(map);

      marker.bindPopup(`
        <div style="min-width:180px">
          <strong style="font-size:14px;color:#1e293b">${shelter.name}</strong><br/>
          <span style="font-size:11px;color:${meta.markerColor};font-weight:600">${shelter.type}</span><br/>
          <span style="font-size:12px;color:#64748b">${shelter.address}</span><br/>
          ${shelter.contact ? `<span style="font-size:12px;color:#2563eb;font-weight:600">${shelter.contact}</span><br/>` : ''}
          <span style="font-size:12px;color:#64748b">${shelter.distance} km away</span>
        </div>
      `);

      markersRef.current.set(shelter.id, marker);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, query, shelters]);

  // Zoom to selected shelter
  useEffect(() => {
    if (!selectedId) return;
    const marker = markersRef.current.get(selectedId);
    const map = mapRef.current;
    if (marker && map) {
      const latlng = marker.getLatLng();
      map.setView(latlng, 15, { animate: true });
      marker.openPopup();
    }
  }, [selectedId]);

  return (
    <div>
      <PageHeader
        title="Safe Shelters"
        subtitle={`Nearby relief camps, hospitals, police stations, and school shelters for ${locationName}.`}
        icon={MapPin}
        accent="from-emerald-600 to-emerald-800"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {location.approximateMessage && (
          <div className="mb-4 bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-700">{location.approximateMessage}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Map */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="p-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="font-semibold text-slate-800 flex items-center gap-2 text-sm">
                  <Navigation className="w-4.5 h-4.5 text-emerald-600" /> Interactive Map
                </h2>
                <span className="text-xs text-slate-400">
                  {loading ? 'Loading...' : `${filtered.length} shelters`}
                </span>
              </div>
              <div className="relative">
                <div ref={containerRef} className="w-full h-[400px] sm:h-[520px] bg-slate-100" />
                {loading && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center z-[1000]">
                    <div className="flex flex-col items-center gap-2">
                      <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
                      <p className="text-sm text-slate-600">Finding shelters near {locationName}...</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* List */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shelters or address..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400"
              />
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    filter === t
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
              {loading ? (
                [1, 2, 3, 4].map((i) => <div key={i} className="skeleton rounded-2xl h-28" />)
              ) : error ? (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-700">
                  <p className="text-sm font-medium">Unable to load shelters right now.</p>
                  <p className="text-xs mt-1">Showing generated fallback shelters for {locationName}.</p>
                </div>
              ) : sheltersWithDistance.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-8">No shelters match your search.</p>
              ) : (
                sheltersWithDistance.map((shelter, i) => {
                  const meta = shelterTypeMeta[shelter.type];
                  const Icon = meta.icon;
                  return (
                  <button
                    key={shelter.id}
                    onClick={() => setSelectedId(shelter.id)}
                    className={`w-full text-left bg-white rounded-2xl border p-4 shadow-sm hover:shadow-md transition-all animate-fade-in-up ${
                      selectedId === shelter.id ? 'border-emerald-400 ring-2 ring-emerald-100' : 'border-slate-200/80'
                    }`}
                    style={{ animationDelay: `${i * 40}ms` }}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl ${meta.bg} ring-1 ${meta.ring} flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-5 h-5 ${meta.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-semibold text-slate-800 text-sm">{shelter.name}</h3>
                          <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex-shrink-0">
                            <Navigation className="w-3 h-3" /> {shelter.distance} km
                          </span>
                        </div>
                        <span className={`inline-block text-[10px] font-medium ${meta.color} ${meta.bg} px-2 py-0.5 rounded-full mt-1`}>{shelter.type}</span>
                        <p className="text-xs text-slate-500 mt-1.5 flex items-start gap-1.5">
                          <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-400" />
                          {shelter.address}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 mt-2">
                          {shelter.contact && (
                            <a href={`tel:${shelter.contact.replace(/\s/g, '')}`} onClick={(e) => e.stopPropagation()} className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 hover:text-emerald-800">
                              <Phone className="w-3.5 h-3.5" /> {shelter.contact}
                            </a>
                          )}
                          {shelter.open24h && (
                            <span className="flex items-center gap-1 text-xs text-slate-400"><Clock className="w-3.5 h-3.5" /> 24/7</span>
                          )}
                          {shelter.capacity && (
                            <span className="flex items-center gap-1 text-xs text-slate-400"><Users className="w-3.5 h-3.5" /> {shelter.capacity}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
