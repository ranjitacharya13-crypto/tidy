# Urban Company — UI Reference (observed patterns) → Tidy translation

Evidence: `home.png`, `category-cleaning.png`, `login.png`, `nearme.png`, `home-a11y.txt`, `category-cleaning-a11y.txt` (REA captures).

## Observed UI patterns (Urban Company)

- **Brand feel:** clean white surfaces, strong product photography, compact trust metadata (rating, reviews, duration, price), green/brand accents for CTAs/badges.
- **Header:** logo left, location selector prominent, search, profile/account entry. Sticky/top context.
- **Home hero:** category discovery tiles with imagery + short labels; ETA badges on some categories.
- **Merchandising:** horizontal carousels (“In the spotlight”, “Most booked”), section headings with “See all”.
- **Service cards:** image, title, rating + count, duration, “Starts at” price, option count, Add CTA.
- **Category/listing:** H1 + rating summary; service-type tabs; grouped sections; cards show strike price, per-unit note, bullet inclusions/exclusions, “View details”, Add with qty controls.
- **Detail pattern:** bottom-sheet style detail (observed via interaction capture) rather than full page navigation.
- **Trust cues:** large review counts, bestseller/most-booked labels, ETA, upfront price.
- **Footer:** dense utility footer (company, customers, professionals, social, app stores, legal line).

## Tidy (original) design translation

| Observed pattern | Tidy translation (original) | Notes |
|---|---|---|
| Clean marketplace, strong hierarchy | Warm “cream + ink + emerald” palette, Fraunces display + Plus Jakarta Sans body, card surfaces, clear type scale | Original brand; no UC logos/assets/colors copied |
| Location pill | City picker modal + persistent city label in header/hero | Demo city list; clearly local demo |
| Search-first discovery | Hero search + navbar search + services query filter | Real API-backed filtering |
| Category tiles with iconography | Original SVG/lucide icon tiles with accent color system | No UC images |
| Most-booked/service cards | Service cards with rating (demo), duration, package count, starting price, highlights | Demo data labelled in UI/footer |
| Listing with grouped decision info | Category page + service detail with inclusions/exclusions, packages, duration, price | Standalone detail page (deliberate difference) |
| Bottom-sheet details | Replaced with full detail page + sticky booking summary | Simpler, accessible, route-based |
| Add/cart | Replaced with explicit “Book” flow | Avoids fake cart complexity |
| Trust/ETA chips | “Upfront pricing / 6 slots a day / cancel before visit” chips; status timeline | Honest demo claims only |
| Loading/empty/error | Skeletons, empty states, inline/form/server errors, 404 page | Implemented across pages |
| Responsive/mobile | Mobile nav drawer + bottom nav, responsive grids, sticky summary | Mobile-first Tailwind |
| Motion | Subtle Framer Motion reveals/hovers | Purposeful, not blocking |

## Accessibility / UX notes

- Semantic headings/labels on forms, focus-visible rings, button labels, keyboard-dismissable modal.
- Error messages surfaced inline; server validation errors returned as structured JSON.
- Booking flow shows live slot availability and disables full slots.

## What was intentionally NOT copied

- Urban Company name/logo/branding, proprietary images, copy, fonts, and color system.
- Any scraped proprietary assets or source code.
- Real ratings/reviews/testimonials (demo numbers seeded and disclosed).
