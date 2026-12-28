import { useEffect, useState } from 'react';
import { Link, useInRouterContext } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, X, ZoomIn } from 'lucide-react';
import { TidyLogo } from './TidyLogo';

interface BeforeAfterItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
  alt: string;
  to: string;
}

interface VideoReelItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
  poster: string;
  duration: string;
}

const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'tank-makeover',
    title: 'Water Tank Makeover',
    category: 'Tank cleaning',
    caption: 'Heavy algae and sediment removed for a spotless, hygienic overhead tank.',
    src: '/assets/showcase/tank-makeover.jpg',
    alt: 'Before and after water tank cleaning showing algae removed and a spotless blue tank interior',
    to: '/services',
  },
  {
    id: 'bathroom-cleaning',
    title: 'Bathroom Deep Cleaning',
    category: 'Bathroom care',
    caption: 'Floor grime, sink stains and tile buildup restored to a fresh finish.',
    src: '/assets/showcase/bathroom-cleaning.jpg',
    alt: 'Before and after bathroom deep cleaning by Tidy Company showing clean floor tiles and sink',
    to: '/services/bathroom-deep-cleaning',
  },
  {
    id: 'kitchen-sink',
    title: 'Kitchen Sink Restoration',
    category: 'Kitchen care',
    caption: 'Hard-water scaling and dull residue lifted from a dark granite sink.',
    src: '/assets/showcase/kitchen-sink-cleaning.webp',
    alt: 'Before and after kitchen sink deep cleaning removing hard-water residue',
    to: '/services/kitchen-deep-cleaning',
  },
  {
    id: 'door-cleaning',
    title: 'Door Deep Cleaning',
    category: 'Surface care',
    caption: 'Fingerprints, dust and stubborn smudges buffed out of matte doors and hardware.',
    src: '/assets/showcase/door-cleaning.jpg',
    alt: 'Before and after matte black door cleaning by Tidy Company showing spotless surface and handle',
    to: '/services/deep-home-cleaning',
  },
];

const VIDEO_REELS: VideoReelItem[] = [
  {
    id: 'commercial-glass',
    title: 'Commercial Glass & Facility Cleaning',
    category: 'Coimbatore · On-site reel',
    caption:
      'Running a hotel, shop or office? Our uniformed team restores dusty glass panels, washrooms and floors.',
    src: '/assets/showcase/commercial-glass-cleaning.mp4',
    poster: '/assets/showcase/commercial-glass-poster.jpg',
    duration: '0:21',
  },
  {
    id: 'aquarium-glass',
    title: 'Aquarium & Glass Tank Care',
    category: 'Specialty cleaning · Reel',
    caption:
      'Careful, crystal-clear glass detailing for tanks and delicate display surfaces.',
    src: '/assets/showcase/aquarium-tank-cleaning.mp4',
    poster: '/assets/showcase/aquarium-tank-poster.jpg',
    duration: '0:30',
  },
];

function SmartLink({
  to,
  className,
  children,
}: {
  to: string;
  className?: string;
  children: React.ReactNode;
}) {
  const inRouter = useInRouterContext();
  if (inRouter) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={to} className={className}>
      {children}
    </a>
  );
}

interface RealWorkShowcaseProps {
  id?: string;
  className?: string;
  showcaseOnly?: boolean;
}

export function RealWorkShowcase({
  id = 'real-results',
  className = 'mt-16',
  showcaseOnly = false,
}: RealWorkShowcaseProps) {
  const [selectedImage, setSelectedImage] = useState<BeforeAfterItem | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedImage]);

  return (
    <section
      id={id}
      className={`container-page ${className}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
            <Sparkles className="h-3.5 w-3.5" /> Real results · Tidy Company
          </p>
          <h2
            id={`${id}-heading`}
            className="font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl"
          >
            Before &amp; after transformations.
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-ink-900/60">
            See real deep-cleaning results and on-site videos from our team across homes, tanks,
            offices and commercial spaces.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/70 bg-white/75 px-3.5 py-2 shadow-soft backdrop-blur">
          <TidyLogo variant="mark" imgClassName="max-h-9" />
          <div className="text-left">
            <p className="text-xs font-bold leading-tight text-ink-900">Tidy Company</p>
            <a
              href="tel:+919600959453"
              className="text-[11px] font-semibold text-brand-700 transition hover:text-brand-800"
            >
              +91 96009 59453
            </a>
          </div>
        </div>
      </div>

      {/* Before & After Photo Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BEFORE_AFTER_ITEMS.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.2) }}
            className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/80 shadow-card transition hover:-translate-y-1"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(item)}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-cream/60 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              aria-label={`View full size: ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-ink-950/65 text-white opacity-90 backdrop-blur-sm transition group-hover:bg-ink-950">
                <ZoomIn className="h-4 w-4" />
              </span>
              <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink-900 backdrop-blur-sm">
                {item.category}
              </span>
            </button>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="text-sm font-bold text-ink-900">{item.title}</h3>
              <p className="mt-1 flex-1 text-xs leading-relaxed text-ink-900/60">{item.caption}</p>
              {!showcaseOnly && (
                <SmartLink
                  to={item.to}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700 transition hover:text-brand-800"
                >
                  Explore service <ArrowRight className="h-3.5 w-3.5" />
                </SmartLink>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Video Reels */}
      <div className="mt-10 rounded-[2rem] border border-ink-900/10 bg-ink-950 p-6 text-cream sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-300">
              <Play className="h-3.5 w-3.5 fill-brand-300" /> Watch us in action
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
              Excellence in every sweep, transforming spaces for enhancing living.
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/65">
              From commercial glass facades in Coimbatore to specialty tank detailing, see our team
              at work before you book.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {!showcaseOnly && (
                <SmartLink
                  to="/services"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-500 px-5 text-sm font-semibold text-ink-950 transition hover:bg-brand-400"
                >
                  Book a cleaning <ArrowRight className="h-4 w-4" />
                </SmartLink>
              )}
              <a
                href="tel:+919600959453"
                className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition ${
                  showcaseOnly
                    ? 'bg-brand-500 text-ink-950 hover:bg-brand-400'
                    : 'border border-cream/20 text-cream hover:bg-cream/10'
                }`}
              >
                Call +91 96009 59453
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {VIDEO_REELS.map((reel) => (
              <div
                key={reel.id}
                className="overflow-hidden rounded-[1.5rem] border border-cream/10 bg-cream/[0.04]"
              >
                <div className="relative aspect-[9/16] max-h-[440px] w-full bg-black">
                  <video
                    src={reel.src}
                    poster={reel.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                    aria-label={reel.title}
                  >
                    Your browser does not support the video tag.
                  </video>
                  <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                    {reel.duration}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-300">
                    {reel.category}
                  </p>
                  <h4 className="mt-1 text-sm font-bold text-cream">{reel.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-cream/60">{reel.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[1.75rem] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close preview"
                className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-ink-950/70 text-white backdrop-blur transition hover:bg-ink-950"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[75vh] w-full bg-ink-950/5 object-contain"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">
                    {selectedImage.category}
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-semibold text-ink-900">
                    {selectedImage.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-ink-900/60">{selectedImage.caption}</p>
                </div>
                {!showcaseOnly && (
                  <SmartLink
                    to={selectedImage.to}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink-900 px-5 text-xs font-semibold text-cream transition hover:bg-ink-800"
                  >
                    Book similar service <ArrowRight className="h-3.5 w-3.5" />
                  </SmartLink>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
