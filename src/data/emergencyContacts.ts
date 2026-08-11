import {
  Phone,
  Shield,
  Truck,
  Flame,
  type LucideIcon,
} from 'lucide-react';

export interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  description: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  border: string;
}

export const emergencyContacts: EmergencyContact[] = [
  {
    id: 'ambulance',
    name: 'Ambulance',
    number: '108',
    description: 'Emergency medical transport and paramedic support, available 24/7.',
    icon: Truck,
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
  },
  {
    id: 'police',
    name: 'Police',
    number: '100',
    description: 'Law enforcement, rescue coordination, and emergency response.',
    icon: Shield,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
  },
  {
    id: 'fire',
    name: 'Fire Department',
    number: '101',
    description: 'Fire rescue, flood water extraction, and emergency extrication.',
    icon: Flame,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
  },
  {
    id: 'ndma',
    name: 'Disaster Management Authority',
    number: '1070',
    description: 'National disaster helpline for flood relief and coordination.',
    icon: Phone,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
];
