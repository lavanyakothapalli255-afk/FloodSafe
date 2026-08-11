import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { GeoLocation } from '@/lib/weather';

export interface ResolvedLocation extends GeoLocation {
  district?: string;
  state?: string;
  village?: string;
  approximateMessage?: string;
}

const DEFAULT_LOCATION: ResolvedLocation = {
  name: 'Kakinada',
  latitude: 16.9891,
  longitude: 82.2485,
  country: 'India',
  state: 'Andhra Pradesh',
  district: 'East Godavari',
  village: 'Kakinada',
};

const STORAGE_KEY = 'floodsafe_location';

interface LocationContextValue {
  location: ResolvedLocation;
  isDefault: boolean;
  setLocation: (loc: ResolvedLocation) => void;
  resetLocation: () => void;
}

const LocationContext = createContext<LocationContextValue | undefined>(undefined);

function readStored(): ResolvedLocation | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed.latitude === 'number' &&
      typeof parsed.longitude === 'number' &&
      typeof parsed.name === 'string'
    ) {
      return parsed as ResolvedLocation;
    }
  } catch {
    // ignore
  }
  return null;
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const [location, setLocationState] = useState<ResolvedLocation>(() => {
    const stored = readStored();
    return stored ?? DEFAULT_LOCATION;
  });
  const [isDefault, setIsDefault] = useState(() => readStored() === null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(location));
    } catch {
      // ignore
    }
  }, [location]);

  const setLocation = useCallback((loc: ResolvedLocation) => {
    setLocationState(loc);
    setIsDefault(false);
  }, []);

  const resetLocation = useCallback(() => {
    setLocationState(DEFAULT_LOCATION);
    setIsDefault(true);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  return (
    <LocationContext.Provider value={{ location, isDefault, setLocation, resetLocation }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation(): LocationContextValue {
  const ctx = useContext(LocationContext);
  if (!ctx) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return ctx;
}

export { DEFAULT_LOCATION };
