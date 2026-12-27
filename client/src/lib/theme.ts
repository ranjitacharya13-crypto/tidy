export interface AccentStyle {
  tile: string;
  icon: string;
  soft: string;
  text: string;
  gradient: string;
}

export const accentStyles: Record<string, AccentStyle> = {
  mint: {
    tile: 'bg-emerald-50 border-emerald-200/70 hover:border-emerald-300',
    icon: 'bg-emerald-100 text-emerald-700',
    soft: 'bg-emerald-50 text-emerald-800',
    text: 'text-emerald-700',
    gradient: 'from-emerald-200/80 via-emerald-50 to-cream',
  },
  amber: {
    tile: 'bg-amber-50 border-amber-200/70 hover:border-amber-300',
    icon: 'bg-amber-100 text-amber-700',
    soft: 'bg-amber-50 text-amber-800',
    text: 'text-amber-700',
    gradient: 'from-amber-200/80 via-amber-50 to-cream',
  },
  sky: {
    tile: 'bg-sky-50 border-sky-200/70 hover:border-sky-300',
    icon: 'bg-sky-100 text-sky-700',
    soft: 'bg-sky-50 text-sky-800',
    text: 'text-sky-700',
    gradient: 'from-sky-200/80 via-sky-50 to-cream',
  },
  cyan: {
    tile: 'bg-cyan-50 border-cyan-200/70 hover:border-cyan-300',
    icon: 'bg-cyan-100 text-cyan-700',
    soft: 'bg-cyan-50 text-cyan-800',
    text: 'text-cyan-700',
    gradient: 'from-cyan-200/80 via-cyan-50 to-cream',
  },
  violet: {
    tile: 'bg-violet-50 border-violet-200/70 hover:border-violet-300',
    icon: 'bg-violet-100 text-violet-700',
    soft: 'bg-violet-50 text-violet-800',
    text: 'text-violet-700',
    gradient: 'from-violet-200/80 via-violet-50 to-cream',
  },
  lime: {
    tile: 'bg-lime-50 border-lime-200/70 hover:border-lime-300',
    icon: 'bg-lime-100 text-lime-700',
    soft: 'bg-lime-50 text-lime-800',
    text: 'text-lime-700',
    gradient: 'from-lime-200/80 via-lime-50 to-cream',
  },
  rose: {
    tile: 'bg-rose-50 border-rose-200/70 hover:border-rose-300',
    icon: 'bg-rose-100 text-rose-700',
    soft: 'bg-rose-50 text-rose-800',
    text: 'text-rose-700',
    gradient: 'from-rose-200/80 via-rose-50 to-cream',
  },
  pink: {
    tile: 'bg-pink-50 border-pink-200/70 hover:border-pink-300',
    icon: 'bg-pink-100 text-pink-700',
    soft: 'bg-pink-50 text-pink-800',
    text: 'text-pink-700',
    gradient: 'from-pink-200/80 via-pink-50 to-cream',
  },
  orange: {
    tile: 'bg-orange-50 border-orange-200/70 hover:border-orange-300',
    icon: 'bg-orange-100 text-orange-700',
    soft: 'bg-orange-50 text-orange-800',
    text: 'text-orange-700',
    gradient: 'from-orange-200/80 via-orange-50 to-cream',
  },
  teal: {
    tile: 'bg-teal-50 border-teal-200/70 hover:border-teal-300',
    icon: 'bg-teal-100 text-teal-700',
    soft: 'bg-teal-50 text-teal-800',
    text: 'text-teal-700',
    gradient: 'from-teal-200/80 via-teal-50 to-cream',
  },
};

export function accentFor(name: string): AccentStyle {
  return accentStyles[name] ?? accentStyles.mint;
}

export const statusStyles: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800 ring-amber-200',
  confirmed: 'bg-sky-100 text-sky-800 ring-sky-200',
  in_progress: 'bg-violet-100 text-violet-800 ring-violet-200',
  completed: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  cancelled: 'bg-rose-100 text-rose-700 ring-rose-200',
};

export const statusDot: Record<string, string> = {
  pending: 'bg-amber-500',
  confirmed: 'bg-sky-500',
  in_progress: 'bg-violet-500',
  completed: 'bg-emerald-500',
  cancelled: 'bg-rose-500',
};

export const categoryMeta: Record<string, { icon: string; accent: string }> = {
  cleaning: { icon: 'sparkles', accent: 'mint' },
  electrician: { icon: 'zap', accent: 'amber' },
  plumbing: { icon: 'droplets', accent: 'sky' },
  'ac-service': { icon: 'wind', accent: 'cyan' },
  'appliance-repair': { icon: 'washing-machine', accent: 'violet' },
  'pest-control': { icon: 'bug', accent: 'lime' },
  painting: { icon: 'paintbrush', accent: 'rose' },
  'salon-at-home': { icon: 'scissors', accent: 'pink' },
  carpentry: { icon: 'hammer', accent: 'orange' },
  'spa-massage': { icon: 'flower', accent: 'teal' },
};

export function categoryMetaFor(slug: string) {
  return categoryMeta[slug] ?? { icon: 'sparkles', accent: 'mint' };
}

