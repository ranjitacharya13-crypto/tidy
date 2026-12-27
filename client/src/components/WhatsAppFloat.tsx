import { motion } from 'framer-motion';

interface WhatsAppFloatProps {
  phone?: string;
  message?: string;
  label?: string;
}

/**
 * Floating WhatsApp action button anchored to the bottom-right corner.
 * Opens WhatsApp chat directly in a new tab.
 */
export function WhatsAppFloat({
  phone = '919600959453',
  message = 'Hello Tidy Company, I would like to know more about your cleaning services.',
  label = 'Chat on WhatsApp',
}: WhatsAppFloatProps) {
  const digits = phone.replace(/[^\d]/g, '');
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.25 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] ring-4 ring-white/80 transition hover:bg-[#1fb85a] focus:outline-none focus-visible:ring-[#25D366]/50 sm:bottom-6 sm:right-6"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.58-1.68a12.74 12.74 0 0 0 6.224 1.62h.006c7.068 0 12.796-5.73 12.796-12.8 0-3.42-1.332-6.635-3.75-9.05A12.72 12.72 0 0 0 16.004 3.2Zm0 23.38h-.005a10.6 10.6 0 0 1-5.405-1.48l-.388-.23-3.905.998 1.042-3.806-.252-.392a10.58 10.58 0 0 1-1.624-5.67c0-5.855 4.765-10.62 10.623-10.62 2.835 0 5.5 1.106 7.503 3.112a10.55 10.55 0 0 1 3.108 7.508c0 5.857-4.765 10.62-10.697 10.58Zm5.825-7.953c-.32-.16-1.89-.933-2.182-1.04-.293-.107-.506-.16-.72.16-.212.32-.824 1.04-1.01 1.253-.187.213-.373.24-.692.08-.32-.16-1.35-.498-2.57-1.588-.95-.847-1.592-1.893-1.778-2.213-.187-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.72-1.734-.986-2.374-.26-.623-.523-.538-.72-.548l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667 0 1.573 1.147 3.093 1.307 3.307.16.213 2.256 3.445 5.466 4.83.763.33 1.36.526 1.825.674.767.243 1.464.21 2.016.127.615-.092 1.89-.773 2.156-1.52.266-.746.266-1.386.186-1.52-.08-.133-.293-.213-.612-.373Z" />
      </svg>
    </motion.a>
  );
}
