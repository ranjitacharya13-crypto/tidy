import { clsx } from 'clsx';

type TidyLogoVariant = 'full' | 'mark';
type TidyLogoTone = 'default' | 'onDark';

interface TidyLogoProps {
  variant?: TidyLogoVariant;
  tone?: TidyLogoTone;
  className?: string;
  imgClassName?: string;
  alt?: string;
}

const LOGO_SRC = '/assets/brand/tidy-company-logo-transparent.png';
const LOGO_FALLBACK_SRC = '/assets/brand/tidy-company-logo.png';

/**
 * Official Tidy Company logo extracted from the supplied brand reference image.
 * Uses the original artwork/colours/proportions; no recreation.
 */
export function TidyLogo({
  variant = 'full',
  tone = 'default',
  className,
  imgClassName,
  alt = 'Tidy Company cleaning service logo',
}: TidyLogoProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center',
        tone === 'onDark' && 'rounded-xl bg-cream/95 px-2.5 py-1.5 shadow-sm ring-1 ring-white/10',
        className,
      )}
    >
      <img
        src={LOGO_SRC}
        alt={alt}
        width={749}
        height={744}
        loading="eager"
        decoding="async"
        draggable={false}
        onError={(e) => {
          const img = e.currentTarget;
          if (img.src !== new URL(LOGO_FALLBACK_SRC, window.location.origin).toString()) {
            img.src = LOGO_FALLBACK_SRC;
          }
        }}
        className={clsx(
          'block h-auto w-auto max-w-full object-contain select-none',
          variant === 'full' ? 'max-h-[3.5rem] sm:max-h-[4rem]' : 'max-h-10',
          imgClassName,
        )}
      />
    </span>
  );
}
