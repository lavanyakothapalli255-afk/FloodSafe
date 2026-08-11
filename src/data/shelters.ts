import {
  Droplets,
  Stethoscope,
  Shield,
  School,
  type LucideIcon,
} from 'lucide-react';

export interface Shelter {
  id: string;
  name: string;
  type: 'Relief Camp' | 'Hospital' | 'Police Station' | 'School Shelter';
  address: string;
  contact: string;
  lat: number;
  lng: number;
  capacity?: number;
  open24h?: boolean;
}

export const shelterTypeMeta: Record<
  Shelter['type'],
  { icon: LucideIcon; color: string; bg: string; ring: string; markerColor: string }
> = {
  'Relief Camp': {
    icon: Droplets,
    color: 'text-blue-700',
    bg: 'bg-blue-50',
    ring: 'ring-blue-200',
    markerColor: '#2563eb',
  },
  Hospital: {
    icon: Stethoscope,
    color: 'text-rose-700',
    bg: 'bg-rose-50',
    ring: 'ring-rose-200',
    markerColor: '#e11d48',
  },
  'Police Station': {
    icon: Shield,
    color: 'text-indigo-700',
    bg: 'bg-indigo-50',
    ring: 'ring-indigo-200',
    markerColor: '#4f46e5',
  },
  'School Shelter': {
    icon: School,
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    ring: 'ring-emerald-200',
    markerColor: '#059669',
  },
};

export function haversineDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

export const shelters: Shelter[] = [
  {
    id: 's1',
    name: 'Central Relief Camp',
    type: 'Relief Camp',
    address: 'Community Hall, Main Road, Kakinada',
    contact: '+91 98765 10001',
    lat: 16.9891,
    lng: 82.2485,
    capacity: 500,
    open24h: true,
  },
  {
    id: 's2',
    name: 'Government General Hospital',
    type: 'Hospital',
    address: 'Hospital Road, Kakinada',
    contact: '+91 98765 10002',
    lat: 16.9750,
    lng: 82.2350,
    open24h: true,
  },
  {
    id: 's3',
    name: 'Town Police Station',
    type: 'Police Station',
    address: 'Center Road, Kakinada',
    contact: '+91 98765 10003',
    lat: 16.9920,
    lng: 82.2520,
    open24h: true,
  },
  {
    id: 's4',
    name: 'Zilla Parishad High School Shelter',
    type: 'School Shelter',
    address: 'School Road, Samalkot',
    contact: '+91 98765 10004',
    lat: 17.0589,
    lng: 82.2630,
    capacity: 300,
    open24h: false,
  },
  {
    id: 's5',
    name: 'Coastal Relief Center',
    type: 'Relief Camp',
    address: 'Beach Road, Vakalapudi',
    contact: '+91 98765 10005',
    lat: 16.9600,
    lng: 82.2700,
    capacity: 400,
    open24h: true,
  },
  {
    id: 's6',
    name: 'St. Anne Emergency Hospital',
    type: 'Hospital',
    address: 'Church Road, Kakinada',
    contact: '+91 98765 10006',
    lat: 16.9850,
    lng: 82.2400,
    open24h: true,
  },
  {
    id: 's7',
    name: 'Rural Police Outpost',
    type: 'Police Station',
    address: 'Ring Road, Peddapuram',
    contact: '+91 98765 10007',
    lat: 17.0850,
    lng: 82.1300,
    open24h: true,
  },
  {
    id: 's8',
    name: 'Sunrise Public School Shelter',
    type: 'School Shelter',
    address: 'Lake View Road, Kakinada',
    contact: '+91 98765 10008',
    lat: 17.0100,
    lng: 82.2600,
    capacity: 250,
    open24h: false,
  },
];
