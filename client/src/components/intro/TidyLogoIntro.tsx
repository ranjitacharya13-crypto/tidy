import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

const INTRO_LOGO_SRC = '/assets/brand/tidy-company-logo-transparent.png';

/**
 * Plays on every full browser document load (refresh/direct URL/new tab).
 * Does NOT replay on internal React Router navigation because the app root stays mounted.
 * No sessionStorage/localStorage suppression (per product requirement).
 */
function getInitialShow(): boolean {
  if (typeof window === 'undefined') return false;
  return true;
}

export function TidyLogoIntro() {
  const reduceMotion = Boolean(useReducedMotion());
  const [visible, setVisible] = useState<boolean>(getInitialShow);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches || reduceMotion;

    // Reduced motion: still show brand intro, but shorter and without decorative motion.
    const hold = prefersReduced ? 600 : 1900;
    const fade = prefersReduced ? 200 : 450;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = window.setTimeout(() => setLeaving(true), hold);
    const t2 = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = prevOverflow;
    }, hold + fade);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, reduceMotion]);

  if (!visible) return null;

  const prefersReduced =
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches || reduceMotion);
  const quick = prefersReduced;

  return (
    <div
      aria-label="Tidy welcome"
      role="status"
      data-testid="tidy-intro"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100vw',
        height: '100dvh',
        overflow: 'hidden',
        background: '#f7f4ee',
        opacity: leaving ? 0 : 1,
        transition: `opacity ${quick ? '150ms' : '450ms'} ease`,
        pointerEvents: leaving ? 'none' : 'auto',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} aria-hidden="true">
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 320,
            height: 320,
            transform: 'translate(-50%, -50%)',
            borderRadius: 9999,
            background: 'rgba(109,214,174,0.22)',
            filter: 'blur(60px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '56%',
            top: '46%',
            width: 180,
            height: 180,
            transform: 'translate(-50%, -50%)',
            borderRadius: 9999,
            background: 'rgba(255,237,213,0.8)',
            filter: 'blur(50px)',
          }}
        />
      </div>

      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          padding: '24px',
          textAlign: 'center',
        }}
      >
        <motion.img
          src={INTRO_LOGO_SRC}
          alt="Tidy Company cleaning service logo"
          width={749}
          height={744}
          decoding="async"
          fetchPriority="high"
          draggable={false}
          initial={quick ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: quick ? 0.1 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'block',
            width: 'min(420px, 72vw)',
            maxWidth: '72vw',
            maxHeight: '52dvh',
            height: 'auto',
            objectFit: 'contain',
            userSelect: 'none',
          }}
        />
      </div>
    </div>
  );
}
