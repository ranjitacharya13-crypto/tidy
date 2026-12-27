import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock3, Star } from 'lucide-react';
import type { Category, Service } from '../types';
import { formatCurrency, formatDuration } from '../lib/format';
import { imageForCategory } from '../lib/images';
import { accentFor } from '../lib/theme';

export function ServiceCard({
  service,
  category,
  index = 0,
}: {
  service: Service;
  category?: Category;
  index?: number;
}) {
  const accent = accentFor(category?.accent ?? 'mint');
  const image = imageForCategory(service.categorySlug);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/75 shadow-[0_8px_30px_-18px_rgba(8,23,19,0.35)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-20px_rgba(8,23,19,0.4)]"
    >
      <Link to={`/service/${service.slug}`} className="flex flex-1 flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
          <img
            src={image}
            alt={service.name}
            width={1200}
            height={900}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/35 via-transparent to-transparent" />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {service.badge && (
              <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ink-900 shadow-sm backdrop-blur">
                {service.badge}
              </span>
            )}
            {category && (
              <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide backdrop-blur ${accent.soft} border border-white/50`}>
                {category.name}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-[1.15rem] font-semibold leading-snug text-ink-900 group-hover:text-brand-800">
              {service.name}
            </h3>
            <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink-900/10 bg-white/80 text-ink-900/40 transition group-hover:translate-x-0.5 group-hover:border-brand-200 group-hover:text-brand-700">
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>

          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-ink-900/58">
            {service.summary}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-ink-900/58">
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {service.rating.toFixed(1)}
              <span className="text-ink-900/35">({service.reviewCount.toLocaleString('en-IN')} demo)</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock3 className="h-3 w-3" />
              {formatDuration(service.durationMins)}
            </span>
          </div>

          <div className="mt-4 flex items-end justify-between border-t border-ink-900/8 pt-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-900/38">
                Starts at
              </p>
              <p className="text-lg font-bold text-ink-900">{formatCurrency(service.basePrice)}</p>
            </div>
            <span className="rounded-full bg-ink-900 px-4 py-2 text-[11px] font-bold text-cream transition group-hover:bg-brand-700">
              View details
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
