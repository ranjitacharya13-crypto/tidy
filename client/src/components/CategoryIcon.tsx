import {
  Bug,
  Droplets,
  Flower2,
  Hammer,
  Paintbrush,
  Scissors,
  Sparkles,
  WashingMachine,
  Wind,
  Zap,
  type LucideProps,
} from 'lucide-react';

const icons: Record<string, React.ComponentType<LucideProps>> = {
  sparkles: Sparkles,
  zap: Zap,
  droplets: Droplets,
  wind: Wind,
  'washing-machine': WashingMachine,
  bug: Bug,
  paintbrush: Paintbrush,
  scissors: Scissors,
  hammer: Hammer,
  flower: Flower2,
};

export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
