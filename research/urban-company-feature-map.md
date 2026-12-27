# Urban Company — Feature Map (observed vs. rebuilt)

Legend: **Observed** = seen in REA public capture. **Inferred** = reasonable UX inference, not directly confirmed. **NOT INSPECTED** = not publicly verifiable. **Rebuilt (Tidy)** = implemented in this project.

| Area | Urban Company (public observation) | Status | Tidy implementation (original) |
|---|---|---|---|
| Home / merchandising | Hero category tiles, spotlight carousel, “Most booked”, curated sections, ratings/price/ETA cues | Observed | Home with hero search, location pill, category grid, popular services, “how it works”, trust strip |
| Location selector | Address/location pill in header with ETA/context | Observed | City selector modal (demo cities) persisted locally; shown in header/hero |
| Search | Global search affordance; category-scoped search on listing | Observed | Global search (navbar + hero + services page) backed by API query filter |
| Category navigation | Category tiles deep-link to city/category pages; category tabs on listing | Observed | Category pages (`/category/:slug`) + category filter chips; 10 categories |
| Service listing | Grouped cards with rating, reviews, price/strike, duration, inclusions, “View details”, Add | Observed | Service cards/listing with rating (demo), duration, price, highlights; sort/filter |
| Service detail | Detail opens as bottom sheet (not standalone route) | Observed | Original standalone detail page (`/service/:slug`) with package selection, inclusions/exclusions |
| Package/price selection | Multiple options/packages, add/quantity controls | Observed | Package radio selection with price/duration; selected package carried into booking |
| Booking: date/slot | Booking flow exists (details not fully public) | Inferred / NOT INSPECTED | Date picker (14-day window) + 6 fixed slots/day with live availability from MongoDB |
| Address selection | Needed for booking | Inferred / NOT INSPECTED | Address CRUD, default address, selection during booking |
| Booking confirmation | Confirmation step | Inferred / NOT INSPECTED | Review + confirm; persists booking; confirmation/detail page with timeline |
| Booking history / status | Account area | NOT INSPECTED | `/bookings` history + `/bookings/:id` status timeline; cancellation rules |
| Auth (login/register) | `/login` route returned 404; auth likely modal-based | Observed (404) / modal NOT INSPECTED | Real register/login pages, JWT auth, protected routes |
| Cart/checkout | Add-to-cart interaction observed on listing | Observed (partial) | Direct booking flow (no cart) — deliberate original simplification; server-side idempotency |
| Payments | Not publicly inspectable | NOT INSPECTED | Not implemented (demo “pay after service” label); no fake payment |
| Reviews/testimonials | Ratings/review counts shown | Observed | Demo ratings/counts seeded and labelled as demo; no fake testimonials |
| Admin/ops | Not public | NOT INSPECTED | Admin dashboard: stats, booking management/status transitions, customer list, role guard |
| Professional app | Not public | NOT INSPECTED | Foundation fields/architecture only (assignment-ready status model); no fabricated pros |
| Responsive/mobile | Bottom nav, mobile layout cues | Observed | Mobile-first responsive layout, mobile bottom nav, sticky booking summary |
| Footer/support | Company/support/professional/social/app links | Observed | Original footer with demo disclosure and navigation |
