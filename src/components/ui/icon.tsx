import {
  BadgeCheck,
  ChefHat,
  Citrus,
  ClipboardCheck,
  Coffee,
  Croissant,
  Droplets,
  Factory,
  FileText,
  FlaskConical,
  HeartHandshake,
  IceCreamBowl,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
  UtensilsCrossed,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  BadgeCheck,
  ChefHat,
  Citrus,
  ClipboardCheck,
  Coffee,
  Croissant,
  Droplets,
  Factory,
  FileText,
  FlaskConical,
  HeartHandshake,
  IceCreamBowl,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
  UtensilsCrossed,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = icons[name] ?? Leaf;
  return <Component className={className} strokeWidth={1.6} aria-hidden="true" />;
}
