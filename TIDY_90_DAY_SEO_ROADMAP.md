# Tidy — 90-Day Coimbatore SEO / AEO / GEO Roadmap

**Goal:** Improve qualified local discovery for Tidy in Coimbatore across Google Search, Maps, AI answers, and direct bookings — without fake claims.

## Days 0–7: Foundation (must-do)

- Set production `VITE_SITE_URL`, regenerate `sitemap.xml`/`robots.txt`, deploy.
- Verify Google Search Console property (Domain or URL-prefix) and submit sitemap.
- Configure real business entity fields only after verification (name, phone, WhatsApp, email, service model, hours, address/service-area decision).
- Remove/keep removed all unverified claims (licensed/verified/same-day/warranty/photo log/fake reviews). **Done in code.**
- Set up GA4 (`VITE_GA4_MEASUREMENT_ID`) and confirm page_view events.
- Add conversion events (see dashboard spec): `book_service_click`, `phone_click`, `whatsapp_click`, `booking_started`, `booking_completed`, `review_link_click`.
- Create/claim GBP only if real business exists; choose service-area business if no walk-in storefront.

**KPI baseline:** GSC impressions/clicks/indexed pages, GA4 landing pages, booking starts/completions, GBP calls/directions/website clicks (if live).

## Days 8–30: Local relevance + trust

- Publish/optimize Coimbatore GBP (real categories, services, description, photos, service areas, Q&A).
- Ensure NAP consistency across site, GBP, and any real citations.
- Add Coimbatore-specific proof blocks only when real (team photos, service process photos, real policies).
- Improve service pages with answer-first blocks (done) and add FAQ answers based on real customer questions.
- Add internal links: Home → Coimbatore location → top services → blog guides.
- Collect first ethical reviews after completed real jobs (no incentives/gating).
- Manual AI prompt audit (ChatGPT/Gemini/Perplexity/AI Overviews) and log citations/misses.

**KPIs:** indexed service/location pages, Coimbatore query impressions, CTR, calls/WhatsApp clicks, booking completions, review count/quality (real only).

## Days 31–60: Content + authority

- Publish 4 Coimbatore-intent guides (only if useful):
  1. Deep cleaning cost in Coimbatore (use real pricing or clearly labeled ranges only if verified)
  2. Bathroom hard-water stain cleaning checklist
  3. Move-in/move-out cleaning checklist
  4. Pest control prep checklist for homes
- Add one new page only when a real service is added to catalogue; never publish unsupported service pages.
- Earn local citations/mentions: chambers, local partnerships, supplier/community events (real only).
- Refresh GBP posts/photos monthly with real work updates.

**KPIs:** non-brand clicks, top-10 query count in GSC, assisted conversions from blog pages, GBP actions.

## Days 61–90: Conversion + AEO refinement

- Compare GSC queries with page titles/H1/answer blocks; refine pages with mismatched intent.
- Add "People also ask" style FAQ sections based on real GSC queries.
- Improve booking funnel: reduce steps, clarify pricing/scope, add trust signals (only verified).
- Run second AI visibility prompt audit; document citation changes.
- Prune/merge any low-value pages (none currently).

**KPIs:** booking conversion rate, calls/WhatsApp per landing page, Coimbatore local impressions, branded vs non-brand split.

## SEO dashboard spec (minimum)

| Source | Metrics |
|---|---|
| Google Search Console | Impressions, clicks, CTR, avg position, indexed pages, top queries/pages (Coimbatore filters), sitemap status |
| GA4 | Users, engaged sessions, landing pages, events (`book_service_click`, `phone_click`, `whatsapp_click`, `booking_started`, `booking_completed`, `review_link_click`), conversion rate |
| GBP (if live) | Calls, website clicks, direction requests, reviews, photo views, queries |
| Booking backend | Bookings created/completed/cancelled by service and city (no PII in SEO reports) |
| Manual AI audit log | Monthly prompt, platform, cited? URL cited, accuracy notes, action |

## Reporting cadence

- Weekly: GSC/GA4 quick check, booking leads, crawl/index issues.
- Monthly: content/performance review, AI prompt audit, roadmap reprioritization.
- Quarterly: entity/citation audit, service catalogue/pricing truth check.
