# Visual Redesign Analysis (REA-informed)

## Reference (Urban Company, public)
Source: existing REA captures/evidence (`research/urban-company-analysis.md`, `research/evidence/*`, UC captures in `C:\Users\ASUS\AppData\Local\Temp\opencode\uc\`).

Observed reference patterns (public pages):
- **Header:** compact white header with logo, prominent location context, search, account entry; sticky feel.
- **Home:** strong category discovery tiles, spotlight/promotional carousel, “most booked” service cards, clear pricing/rating/duration metadata.
- **Category/listing:** grouped sections, service cards with image, rating/review count, price/strike, duration, bullets, “View details”/Add CTA.
- **Visual style:** clean white surfaces, strong photography, restrained brand accents, clear hierarchy, mobile bottom navigation.
- **Motion/interaction:** carousels, sheet/modal-like detail surfaces, hover/tap affordances (observed qualitatively; no proprietary animation code inspected).

## Tidy redesign decisions (original, no UC branding/assets)

### Applied
- **Glassmorphism system:** translucent white/glass surfaces (`glass-panel`, `card-surface` blur/borders/shadows), ambient warm/green background lighting, dark readable typography.
- **Header:** floating sticky glass nav (blur, border, shadow), location selector, search, nav links, profile dropdown, responsive mobile drawer.
- **Logo intro:** original Tidy SVG mark + wordmark animation (Framer Motion), ~1.9s, plays once per browser session (`sessionStorage`), skipped for `prefers-reduced-motion`; does not block routing after exit.
- **Service cards:** replaced pastel blocks with photo-led cards (Unsplash licensed category imagery, not UC assets), consistent 4:3 ratio, rating/duration/price, demo-rating label, hover lift/image zoom/arrow motion.
- **Spotlight carousel:** editorial promo carousel with real imagery, headline/description, prev/next/dots, and CTAs linking to real category routes.
- **Category nav:** horizontal scrollable category cards on home (mobile-friendly) with icons/accents.
- **Motion:** restrained Framer Motion (intro, hero/card reveals, carousel transitions, hover). No excessive animation.

### Preserved
- All existing routes, booking flow, auth, admin, API contracts, MongoDB models, and seeded data behavior.

### Not copied
- No Urban Company logo/name/colors/fonts/copy/proprietary images/source.