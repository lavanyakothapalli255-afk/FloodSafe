import {
  CloudRain,
  ShieldAlert,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

export interface SafetyPoint {
  title: string;
  description: string;
}

export interface SafetySection {
  id: 'before' | 'during' | 'after';
  title: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  border: string;
  points: SafetyPoint[];
}

export const safetySections: SafetySection[] = [
  {
    id: 'before',
    title: 'Before a Flood',
    icon: ShieldCheck,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    points: [
      {
        title: 'Know Your Risk',
        description:
          'Find out whether your home, workplace, or school is in a flood-prone area. Check local flood maps and historical records.',
      },
      {
        title: 'Prepare an Emergency Kit',
        description:
          'Assemble drinking water, dry food, medicines, a first-aid kit, flashlight, batteries, power bank, and copies of important documents.',
      },
      {
        title: 'Safeguard Documents',
        description:
          'Store insurance papers, ID cards, and medical records in a waterproof container or a sealed plastic bag.',
      },
      {
        title: 'Plan an Evacuation Route',
        description:
          'Identify safe routes to higher ground and the nearest relief shelter. Share the plan with your family.',
      },
      {
        title: 'Stay Informed',
        description:
          'Monitor local weather updates, radio broadcasts, and official government advisories regularly.',
      },
      {
        title: 'Charge Devices',
        description:
          'Keep mobile phones, power banks, and torches fully charged before the storm arrives.',
      },
    ],
  },
  {
    id: 'during',
    title: 'During a Flood',
    icon: ShieldAlert,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    points: [
      {
        title: 'Move to Higher Ground',
        description:
          'Leave low-lying areas immediately and move to elevated, safe locations. Do not wait for instructions if water is rising.',
      },
      {
        title: 'Do Not Walk or Drive Through Flood Water',
        description:
          'Just 15 cm of moving water can knock you down, and 60 cm can sweep a car away. Avoid flooded roads entirely.',
      },
      {
        title: 'Follow Official Instructions',
        description:
          'Obey evacuation orders from local authorities and move to the designated relief shelter without delay.',
      },
      {
        title: 'Switch Off Utilities',
        description:
          'Turn off electricity, gas, and water at the main switches before leaving your home to prevent fires and contamination.',
      },
      {
        title: 'Keep Emergency Contacts Handy',
        description:
          'Keep a list of emergency numbers and share your location with family members so they know you are safe.',
      },
      {
        title: 'Avoid Contact with Flood Water',
        description:
          'Flood water may be contaminated with sewage and chemicals. Wash thoroughly if you come into contact with it.',
      },
    ],
  },
  {
    id: 'after',
    title: 'After a Flood',
    icon: CloudRain,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    points: [
      {
        title: 'Wait for the All-Clear',
        description:
          'Return home only after authorities confirm it is safe. Avoid areas that remain submerged or structurally damaged.',
      },
      {
        title: 'Inspect Your Home',
        description:
          'Check for cracks, loose wiring, or gas leaks before entering. Photograph damage for insurance claims.',
      },
      {
        title: 'Do Not Drink Tap Water',
        description:
          'Use bottled or boiled water until authorities declare the supply safe. Contaminated water can cause serious illness.',
      },
      {
        title: 'Clean and Disinfect',
        description:
          'Wear boots and gloves while cleaning. Disinfect all surfaces that came into contact with flood water.',
      },
      {
        title: 'Dispose of Spoiled Food',
        description:
          'Throw away any food, medicines, or cosmetics that touched flood water, even if sealed.',
      },
      {
        title: 'Help Vulnerable Neighbours',
        description:
          'Check on elderly, disabled, or isolated neighbours and offer support during recovery.',
      },
    ],
  },
];
