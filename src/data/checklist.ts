import {
  PackageCheck,
  Droplet,
  Pill,
  Cross,
  Flashlight,
  Battery,
  BatteryCharging,
  FileText,
  Shirt,
  type LucideIcon,
} from 'lucide-react';

export interface ChecklistItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export const checklistItems: ChecklistItem[] = [
  { id: 'water', label: 'Drinking Water', icon: Droplet },
  { id: 'food', label: 'Dry Food', icon: PackageCheck },
  { id: 'medicines', label: 'Medicines', icon: Pill },
  { id: 'firstaid', label: 'First Aid Kit', icon: Cross },
  { id: 'flashlight', label: 'Flashlight', icon: Flashlight },
  { id: 'batteries', label: 'Batteries', icon: Battery },
  { id: 'powerbank', label: 'Power Bank', icon: BatteryCharging },
  { id: 'documents', label: 'Important Documents', icon: FileText },
  { id: 'clothes', label: 'Clothes', icon: Shirt },
];
