import type { AlertItem } from '@/components/AlertCard';
import { CloudRain, Waves, Construction, Cloud, Wind } from 'lucide-react';

export const alerts: AlertItem[] = [
  {
    id: 'a1',
    level: 'warning',
    title: 'Heavy Rain Warning',
    message:
      'Heavy rainfall is forecast over the next 24 hours. Residents in low-lying areas should remain alert and prepare for possible evacuation.',
    icon: CloudRain,
  },
  {
    id: 'a2',
    level: 'warning',
    title: 'River Overflow Warning',
    message:
      'River water levels are rising above the warning mark. Communities near riverbanks should move to higher ground immediately.',
    icon: Waves,
  },
  {
    id: 'a3',
    level: 'caution',
    title: 'Road Closure',
    message:
      'Several low-lying roads are waterlogged and closed for traffic. Avoid travel through affected routes until cleared by authorities.',
    icon: Construction,
  },
  {
    id: 'a4',
    level: 'warning',
    title: 'Cyclone Alert',
    message:
      'A cyclonic storm is approaching coastal areas. Secure loose objects, stock up on essentials, and follow official evacuation orders.',
    icon: Wind,
  },
  {
    id: 'a5',
    level: 'info',
    title: 'Weather Advisory',
    message:
      'Overcast skies with intermittent showers expected throughout the day. Keep emergency kits ready and stay updated through official channels.',
    icon: Cloud,
  },
  {
    id: 'a6',
    level: 'info',
    title: 'Keep Emergency Kit Ready',
    message:
      'Ensure your emergency kit is packed with water, food, medicines, documents, and a flashlight. Keep it near the exit.',
  },
];
