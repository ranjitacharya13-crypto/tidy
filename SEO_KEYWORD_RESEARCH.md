# Tidy — Coimbatore Keyword Research (Validated)

**Date:** 2026-12-27  
**Scope:** Coimbatore, Tamil Nadu (service-area intent).  
**Method:** Mapped only to Tidy's real catalogue (4 categories, 19 services). No search-volume, keyword-difficulty, CPC, ranking or traffic claims are included because no authorised Google Search Console/Ads/GBP/analytics data is available and live SERP APIs were unavailable (web search endpoint returned HTTP 402 during audit).

## Validation rule

A keyword is included only when it maps to an existing seeded service/category and can be answered honestly by current booking facts:
- Booking facts (code-verified): 6 two-hour slots/day, 14-day booking window, slot capacity 3, account-based status tracking, cancel before in-progress (`server/src/lib/slots.ts`, `server/src/routes/bookings.ts`).
- No 24/7, emergency, same-day guarantee, licensed/verified professional, warranty, photo-report, or real-review claims may be attached to any keyword.

## High-intent money keywords (Coimbatore)

| Keyword (primary) | Intent | Mapped page/service | Audience | Conversion path | Notes |
|---|---|---|---|---|---|
| deep cleaning services in Coimbatore | Transactional | `/services/deep-home-cleaning` (Deep Home Cleaning) | Homeowners/renters before festival, guests, periodic reset | Service page → package select → `/service/deep-home-cleaning` booking | Also supports "home deep cleaning Coimbatore" |
| bathroom cleaning services in Coimbatore | Transactional | `/services/bathroom-deep-cleaning` | Homes with hard-water/scale build-up | Service page → book | Hard-water angle is relevant but keep advice factual |
| kitchen deep cleaning in Coimbatore | Transactional | `/services/kitchen-deep-cleaning` | Homes with grease/oil build-up | Service page → book | Maps to existing degreasing scope |
| sofa cleaning services in Coimbatore | Transactional | `/services/sofa-carpet-cleaning` | Families/pet owners with fabric stains/odour | Service page → book | Do not claim stain removal guarantee |
| carpet cleaning in Coimbatore | Transactional | `/services/sofa-carpet-cleaning` | Homes/offices? (office not offered) — home carpet only | Service page → book | Keep residential scope |
| move out cleaning in Coimbatore | Transactional | `/services/move-in-cleaning` | Tenants/owners during handover | Service page → book | Use "Move-in / Move-out Cleaning" |
| pest control services in Coimbatore | Commercial/Transactional | `/services/general-pest-control` | Households with ants/spiders/silverfish | Service page → book | No fumigation/emergency claims |
| cockroach control in Coimbatore | Transactional | `/services/cockroach-treatment` | Kitchens/bathrooms with cockroach activity | Service page → book | No "same-day"/"guaranteed eradication" |
| termite treatment in Coimbatore | Transactional | `/services/termite-treatment` | Homes with wood/termite signs | Service page → book | No warranty claim unless real |
| bed bug treatment in Coimbatore | Transactional | `/services/bed-bug-treatment` | Bedrooms/mattress infestations | Service page → book | Two-visit package exists; describe as scheduled visits per package |
| electrician in Coimbatore | Transactional | `/services?category=electrician` + service pages | Homes needing switch/fan/light/wiring/inverter work | Category/service page → book | No "licensed/verified/same-day" |
| plumber in Coimbatore | Transactional | `/services?category=plumbing` + service pages | Homes needing tap/leak/drain/toilet/tank service | Category/service page → book | No emergency claims |
| tap repair in Coimbatore | Transactional | `/services/tap-mixer-repair` | Dripping taps/mixer issues | Service page → book |
| water leak repair in Coimbatore | Transactional | `/services/leak-detection-repair` | Visible leaks/damp spots | Service page → book | No emergency/24x7 |
| drain cleaning in Coimbatore | Transactional | `/services/drain-unclogging` | Slow/blocked drains | Service page → book |
| toilet flush repair in Coimbatore | Transactional | `/services/toilet-flush-repair` | Running/weak flush | Service page → book |
| water tank cleaning in Coimbatore | Transactional | `/services/water-tank-cleaning` | Overhead/underground tank hygiene | Service page → book | No photo-log claim unless real |
| fan installation in Coimbatore | Transactional | `/services/fan-installation` | New/replacement fan fitting | Service page → book |
| light installation in Coimbatore | Transactional | `/services/light-fixture-installation` | Light/fixture fitting | Service page → book |
| wiring repair in Coimbatore | Transactional | `/services/wiring-inspection` | Tripping/fault checks | Service page → book |
| inverter installation in Coimbatore | Transactional | `/services/inverter-installation` | Power backup setup | Service page → book |

## Local/problem-intent question keywords (AEO targets)

These are used as FAQ/answer-block prompts; answers must remain factual.

| Question | Best page | Answer basis |
|---|---|---|
| How much does deep cleaning cost in Coimbatore? | `/services/deep-home-cleaning` | Show seeded demo package prices with clear "demo catalogue price" label and what's included. |
| What's included in bathroom deep cleaning? | `/services/bathroom-deep-cleaning` | Use `service.includes/excludes` from catalogue. |
| How often should I deep clean my home? | Blog + `/services/deep-home-cleaning` | General hygiene guidance; no medical claims. |
| How do I book a home cleaning service in Coimbatore? | Home, Coimbatore location, service pages | Real flow: choose service/package → sign in → pick date/2-hour slot (6/day, 14 days ahead) → add/select address → confirm. |
| Are pest control chemicals safe for pets? | Pest service pages | Only state "low-odour" where catalogue states it (general pest control) and advise following professional instructions; do not make medical/safety guarantees. |
| Do you offer same-day service? | All service/location pages | **No claim.** State slots are subject to availability in the 14-day booking window. |
| Which areas in Coimbatore do you serve? | `/locations/coimbatore` | Only say "Coimbatore, Tamil Nadu is a selectable service city in Tidy; enter your exact service address during booking." Do not list unverified localities as guaranteed coverage. |

## Keywords explicitly NOT targeted (no matching service / unverified)

| Keyword | Reason |
|---|---|
| office cleaning in Coimbatore | No office/commercial cleaning service in catalogue (Kovai offers it; Tidy does not). |
| villa cleaning in Coimbatore | No villa-specific service. |
| sanitization/fogging/disinfection services | No such service/package. |
| 24/7 emergency plumber/electrician Coimbatore | No emergency/24x7 workflow or staffing proof. |
| cheapest cleaning services Coimbatore | Price-comparison claim cannot be substantiated. |
| best cleaning service in Coimbatore | Subjective; avoid unsupported superlative. |
| near me (as fabricated coverage) | Only use where city selection/address flow is real; never imply GPS-verified live proximity. |

## Mapping into site structure

- **Homepage / Coimbatore landing intent:** "home services in Coimbatore", "home cleaning and maintenance services in Coimbatore" (commercial). 
- **Category intent:** cleaning/pest control/electrician/plumber in Coimbatore via `/services?category=...` and service pages.
- **Service intent:** one primary transactional keyword per service page + secondary variants above.
- **Support intent:** existing 5 blog posts; add internal links from relevant service/location pages.
- **Local intent:** `/locations/coimbatore` only; no neighbourhood pages until real coverage evidence exists.

## Implementation notes

- Updated `client/src/data/keyword-map.ts` should mirror this table (primary/secondary/intent/audience/conversion path fields where useful).
- Page titles/H1s/meta must not promise unavailable services or unverified service qualities.
- Any price shown in copy must be labelled as demo/catalogue sample until real pricing is verified.
