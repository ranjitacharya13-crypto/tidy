import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  to: string;
  cta: string;
  tone: string;
}

const slides: Slide[] = [
  {
    eyebrow: 'Deep cleaning',
    title: 'A reset for every corner.',
    description: 'Book a top-to-bottom home clean with upfront pricing and a slot that fits your day.',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80',
    to: '/category/cleaning',
    cta: 'Book cleaning',
    tone: 'from-ink-950/70 via-ink-950/25 to-transparent',
  },
  {
    eyebrow: 'Pest control',
    title: 'A pest-free home, guaranteed.',
    description: 'Targeted treatments for cockroaches, termites, bed bugs and more. Safe for family and pets.',
    image: 'https://images.unsplash.com/photo-1584595064859-f7d1c9b0c4b0?auto=format&fit=crop&w=1600&q=80',
    to: '/category/pest-control',
    cta: 'Book pest control',
    tone: 'from-ink-950/70 via-ink-950/20 to-transparent',
  },
  {
    eyebrow: 'Electrician',
    title: 'Safe fixes, same day.',
    description: 'Switches, sockets, fans, lights and wiring handled by verified electricians with transparent pricing.',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1600&q=80',
    to: '/category/electrician',
    cta: 'Book electrician',
    tone: 'from-ink-950/65 via-ink-950/20 to-transparent',
  },
  {
    eyebrow: 'Plumbing',
    title: 'Leaks solved quickly.',
    description: 'Tap repairs, drain unclogging, leak detection and water tank cleaning at your doorstep.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=80',
    to: '/category/plumbing',
    cta: 'Book plumber',
    tone: 'from-ink-950/60 via-ink-950/20 to-transparent',
  },
];

export function SpotlightCarousel() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const current = slides[index];

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + slides.length) % slides.length);

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/40 shadow-[0_18px_50px_-24px_rgba(8,23,19,0.45)] backdrop-blur-sm">
      <div className="relative min-h-[420px] sm:min-h-[460px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img src={current.image} alt="" width={1200} height={750} className="h-full w-full object-cover" loading="lazy" />
            <div className={`absolute inset-0 bg-gradient-to-r ${current.tone}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 flex min-h-[420px] max-w-xl flex-col justify-end p-6 sm:min-h-[460px] sm:p-10">
          <span className="inline-flex w-fit rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
            {current.eyebrow}
          </span>
          <h3 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {current.title}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/78 sm:text-base">
            {current.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to={current.to}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-900 shadow-soft transition hover:bg-cream"
            >
              {current.cta} <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="flex items-center gap-2">
              <button
                onClick={() => go(-1)}
                aria-label="Previous spotlight"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next spotlight"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="mt-5 flex gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.title}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === index ? 'w-7 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}