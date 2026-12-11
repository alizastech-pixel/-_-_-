import {
  BookOpen,
  Calendar,
  Compass,
  Landmark,
  Scale,
  Sprout,
  type LucideIcon,
} from 'lucide-react';

const SUGYA_ICON_MAP: Record<number, LucideIcon> = {
  1: Compass,
  2: Calendar,
  3: Sprout,
  4: Scale,
  5: BookOpen,
  6: Landmark,
};

export function getSugyaIcon(sugyaId: number): LucideIcon {
  return SUGYA_ICON_MAP[sugyaId] || BookOpen;
}
