# Tidy — Phase 1 Pre-Modification SEO / AEO / GEO Audit

**Date:** 2026-12-27
**Scope:** Coimbatore, Tamil Nadu local discovery across Google Search, Google Maps, AI Overviews, ChatGPT, Gemini and Perplexity.
**Status:** Pre-modification baseline. No application files were changed before this report was written.
**Method:** Static inspection of the existing React 18 / Vite / React Router / Tailwind / Express / MongoDB codebase, its 19 seeded services, 4 categories, 40 public routes, structured-data emitters, sitemap/robots, booking workflow and externally verifiable competitor / crawler documentation. Search-volume, keyword-difficulty, ranking, review-count and AI share-of-voice claims are **not** asserted because no authorised analytics, GSC, GBP or AI-platform telemetry is available.

---

## 1. Baseline inventory (verified in code)

| Area | Current implementation | Verified source |
| --- | --- | --- |
| Public routes | 40 indexable routes: `/`, `/about`, `/contact`, `/services`, 19 `/services/:slug`, `/locations`, 10 `/locations/:slug`, `/blog`, 5 `/blog/:slug` | `client/src/data/seo-routes.json`, `client/src/App.tsx` |
| Private routes | `/login`, `/register`, `/account`, `/bookings`, `/admin`, `/landing`, `/service/:slug/book` carry `noindex, nofollow` via `SeoHead` and `Disallow` in `robots.txt` | `client/src/components/SeoHead.tsx:6-12`, `client/public/robots.txt` |
| Metadata | Central `SeoHead` sets title, description, canonical, robots, Open Graph, Twitter, optional GSC verification, and core JSON-LD on route change | `client/src/components/SeoHead.tsx` |
| Structured data | `coreJsonLd` (Organization + WebSite, conditional LocalBusiness), `serviceJsonLd`, `articleJsonLd`, `breadcrumbJsonLd`, `faqJsonLd` | `client/src/lib/seo.ts`, `components/{JsonLd,Breadcrumbs,FaqSection}.tsx` |
| Sitemap / robots | Generated from `seo-routes.json` by `npm --prefix client run seo:generate`; 40 unique `<loc>` entries | `client/scripts/generate-seo.cjs`, `client/public/{sitemap.xml,robots.txt}` |
| Catalogue truth | 4 categories, 19 services with package prices, inclusions and exclusions | `client/src/data/catalog-snapshot.json`, `server/src/data/catalog.ts` |
| SEO content | `seo-content.ts` (`BUSINESS`, `BOOKING_FACTS`, `HOME_FAQS`, `WHY_TIDY`, 19 `SERVICE_SEO`, 10 `LOCATION_SEO`, 5 `BLOG_POSTS`); `keyword-map.ts` | `client/src/data/` |
| Booking facts | 6 two-hour slots/day, 14-day booking window, capacity 3/slot, statuses `pending → confirmed → in_progress → completed` (or `cancelled`) | `server/src/lib/slots.ts`, `server/src/models/Booking.ts`, `server/src/lib/status.ts` |
| Business config | `VITE_BUSINESS_*`, `VITE_WHATSAPP_NUMBER`, `VITE_GSC_VERIFICATION`, `VITE_GA4_MEASUREMENT_ID` all blank by default; `VITE_SITE_URL` defaults to `http://localhost:5173` | `client/.env.example`, `client/src/data/seo-content.ts:52-66` |
| Prior verification | `npm run build`, client/server typecheck, `seo:generate`, Chrome CDP metadata/JSON-LD/CTA/canonical/responsive checks passed | `IMPLEMENTATION_REPORT.md` |

**Correctly absent (do not add without verification):** fake testimonials, `AggregateRating`, invented reviews, before/after photos, 24/7 or emergency claims, office cleaning, neighbourhood doorway pages, fabricated NAP, or a fake storefront address.

---

## 2. High-severity gaps (fix before or during Phase 2)

### H1. Production origin is still `localhost`
- **Evidence:** `client/public/robots.txt:14` → `Sitemap: http://localhost:5173/sitemap.xml`; all 40 `<loc>` values in `client/public/sitemap.xml` use `http://localhost:5173`; `SITE_URL` in `client/src/data/seo-content.ts:53-55` defaults to `http://localhost:5173`; `generate-seo.cjs:25` uses the same default.
- **Impact:** A `localhost` sitemap and canonical URLs cannot earn production discovery, Maps entity matching or accurate GA4 page paths. Search engines reject or ignore localhost URLs.
- **Fix:** Require/configure `VITE_SITE_URL` on deployment, document its precedence, and regenerate `sitemap.xml`/`robots.txt`. Do not commit a guessed domain.

### H2. Unverified operational claims inside the seeded catalogue
- **Evidence (both `client/src/data/catalog-snapshot.json` and `server/src/data/catalog.ts`):**
  - `"handled by verified electricians"` (category description, line 25 / 62)
  - `"A licensed electrician checks the point..."` and `"Same-day slots"` (electrician services, line 465 / 301-303)
  - `"30-day follow-up"` (cockroach/general pest package, line 290 / 230)
  - `"A warranty document is shared after treatment"` / `"Warranty document"` (termite treatment, line 379 / 265)
  - `"a cleaning photo log is shared"` / `"Photo log"` (water tank cleaning, line 868 / 463)
- **Conflict with verified facts:** Booking offers 6 two-hour slots up to 14 days ahead; there is no staff-licensing, verification, warranty, same-day guarantee, follow-up scheduling or photo-log workflow in `server/src`. `HomePage` and `LocationPage` also state that prices/ratings are seeded demo data and no real professionals are represented.
- **Impact:** These claims are precisely the sort of unsupported assertions that erode entity trust in Google's local quality systems and cause AI assistants to repeat unverifiable promises. They also contradict the demo disclosure on the same site.
- **Fix:** Replace with scope-only, verifiable wording (or move to a clearly marked "planned/illustrative" note). Do not claim licensing, warranties, same-day guarantees or photo reports until backed by real operations.

### H3. Structured-data defects
- **Evidence:** `client/src/lib/seo.ts:118-160`
  - `WebSite.publisher` references `{ '@id': '${SITE_URL}/#organization' }`, but the `Organization` node has no `@id` — a dangling graph reference.
  - `LocalBusiness` is emitted if `BUSINESS.address && BUSINESS.phone`, with `address` containing only `streetAddress`. Tidy is a service-area home-services platform; a partial street address is liable to be interpreted as a storefront. No `areaServed`, `geo`, `openingHours` or `@id` on the `Service` provider.
  - `serviceJsonLd` (`lib/seo.ts:59-86`, `SeoServicePage.tsx:44-52`, `HomePage.tsx:54-64`) emits `offers.availability: InStock` and a numeric `price` labelled "Demo package price from the seeded Tidy catalogue". Marking demo prices as in-stock commercial offers can mislead both search and AI consumers. HomePage emits 3 `Service` JSON-LD objects without `@id` or `areaServed`.
  - `SeoServicePage.tsx:46,68,289` hardcodes `"in Coimbatore"` in H1, schema name and CTA on **all 19** service pages, while the same page states "Coimbatore & supported cities" and links to 10 cities. This creates geo-mismatch for non-Coimbatore visitors and weakens the honest Coimbatore targeting.
  - `Breadcrumbs.tsx` emits `BreadcrumbList`; `FaqSection.tsx` emits `FAQPage`; `BlogPostPage.tsx` emits `Article` without `author` (display says "Tidy Editorial").
- **Fix:** Add stable `@id` values; use `Organization`/`Service` + `areaServed` for the service-area model (only add `LocalBusiness` or `HomeAndConstructionBusiness` when a real verified address and phone exist); label demo offers explicitly or omit `offers.availability` for sample prices; remove hardcoded city mismatch or make city context accurate and configurable; add `author` to `Article` only if it reflects a real editorial policy.

### H4. Weak answer-first / AEO structure on money pages
- **Evidence:**
  - `HomePage.tsx:85-92`: H1 is a brand slogan ("Your Home Deserves Better. We Make It Happen."), with a generic paragraph; no direct answer to "what services are available in Coimbatore and how do I book?" above the fold.
  - `SeoServicePage.tsx:61-100`: H1 + `content.intro` come first, but there is no concise, extractable short answer (definition, starting demo price, inclusions summary, exclusions summary, booking window, city availability) before the long-form sections. Prices, inclusions/exclusions, process and FAQs are spread across 6+ sections down the page.
  - `LocationPage.tsx:42-71`: no short answer defining service coverage, booking method, or availability truth; no city-specific internal links to individual services.
  - `FaqSection.tsx:23-37`: Q&A answers live inside `<details>` elements (present in DOM but visually collapsed). Search/AI parsers can read DOM text, but visible answer-first prose improves extraction and user trust.
- **Fix:** Add a visible, factual "Quick answer" block near the top of every service page and the Coimbatore location page (and home page), covering: what the service is, what is included/excluded, demo starting price and duration, how slots work, where it can be requested, and a direct booking link. Keep FAQ JSON-LD and visible FAQ text consistent.

### H5. Unverified local entity / no review-request workflow
- **Evidence:** `client/src/data/seo-content.ts:59-66` business fields empty; `server/src/lib/status.ts` and `server/src/routes/admin.ts:88-115` support `completed` status, but `BookingDetailPage.tsx` has no post-completion review or feedback step; there is no review model, GBP link, or permission-based review-request path.
- **Impact:** Without a real verified entity and an ethical post-completion review process, Google Maps discovery and local pack trust cannot be built legitimately.
- **Fix:** Document the entity-configuration checklist and build a post-completion review-request surface (questionnaire + Google review link **only** after a real business profile exists, with no incentives or gating by sentiment). Do not add ratings/reviews to schema or UI.

---

## 3. Medium-severity gaps

| ID | Area | Finding & evidence | Remediation |
| --- | --- | --- | --- |
| M1 | AI crawler policy | `client/public/robots.txt` has only `User-agent: *`; no explicit documented stance for `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `Perplexity-User`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`. Official docs confirm these tags are independent and may take ~24h to take effect. | Document verified crawler user agents from official docs; explicitly allow search/answer-grounding bots; leave training opt-outs as an explicit business decision (do not block search bots by accident). |
| M2 | Sitemap `lastmod` integrity | `generate-seo.cjs:26` stamps **today's date on every URL** on every run, even unchanged routes. | Derive `lastmod` from actual content mtimes or explicit per-route modification dates; regenerate only when content changes. |
| M3 | Internal-link graph | `SeoServicePage.tsx` links to 4 related services + 10 city pages, but **not** to relevant blog guides. `LocationPage.tsx` links to `/services/:slug` generically, not to Coimbatore-intent content. `BlogPostPage.tsx` links to matching services but not to `/locations/coimbatore`. | Add contextual links: service ↔ Coimbatore location ↔ relevant editorial guides, all grounded in validated slugs. |
| M4 | Location-page semantics | `LocationPage.tsx` has no `Service`/`LocalBusiness` or `FAQPage` local coverage schema beyond `FaqSection`; no answer-first summary of city coverage. `FaqSection` renders `<section className="container-page">` inside an existing `.container-page` wrapper, causing double horizontal padding on location pages. | Add a city-aware answer block and coverage schema only where coverage is verified; fix nested container. |
| M5 | Coimbatore locality coverage | `LOCATION_SEO` covers 10 cities; no Coimbatore neighbourhood pages exist. Competitor `kovaicleaning.in` publishes an area index (`sitemap-areas.xml`) and 24 nearby towns. | **Do not** fabricate locality service areas or doorway pages. Document a gate: publish a locality page only after operations confirm genuine coverage and the page has unique, non-templated local utility. |
| M6 | Content-vs-claim consistency | `SeoServicePage.tsx:88` says "Demo packages from ₹…", `LocationPage.tsx:142` says seeded sample prices/ratings, but `HOW_IT_WORKS[2]` in `seo-content.ts` says "Professional arrives" and `HomePage.tsx:90` says "Tidy connects you with reliable home-service professionals". | Align all visible copy with the demo/portfolio status until real operations exist; never imply real professionals, live payments or real ratings. |
| M7 | GA4 / canonical coupling | `components/Analytics.tsx` sends `page_path` from `canonicalUrl(pathname)`, which uses `SITE_URL` (currently localhost). | Use `pathname` for GA4 `page_path` and keep `SITE_URL` solely for absolute canonical/OG/sitemap URLs. |
| M8 | SearchAction target | `coreJsonLd` advertises `SearchAction` → `/services?q={search_term_string}`; `ServicesPage.tsx:17-18` does read `q`, so this is valid — but only if query results render server-visible content. | Keep `q` support; verify with real production URL once `SITE_URL` is set. |
| M9 | Client-side rendering | Vite SPA; metadata is injected in `useEffect` after React hydration. Googlebot executes JS, but some AI fetchers may not. No static HTML fallback or `noscript` summary exists. | Keep clean semantic HTML in rendered DOM; consider static prerendering of the 40 public routes for AI crawlers if measurements justify it; `llms.txt` only as an optional experimental resource (not an indexing guarantee). |
| M10 | OG image | `DEFAULT_OG_IMAGE` is a remote Unsplash URL; no locally hosted OG image or logo card. | Host a brand-owned OG image on the final domain once available; do not invent brand assets. |

---

## 4. External verifiability (recorded honestly)

- **Web search API returned HTTP 402** during this audit; no live Google/Bing/Brave/Mojeek SERP ranking data could be retrieved. DuckDuckGo HTML and Mojeek presented bot challenges. Therefore this audit makes **no** ranking, local-pack position, search-volume or keyword-difficulty claims.
- **Directly fetched and verified:**
  - `https://kovaicleaning.in/` and `https://kovaicleaning.in/coimbatore`: states Coimbatore coverage from a Kurichi office, 24 nearby towns, home deep cleaning from ₹3,000, bathroom cleaning ₹350/bathroom, written price before visit, invoice, 24-hour photo re-clean policy, phone `+91 87965 40561`, separate area/city/service sitemaps. These are the competitor's own claims, not independently verified facts about their service quality or reviews.
  - Official crawler documentation: Google Search Central (`overview-google-crawlers`, `googlebot`, `ai-features`, `fundamentals/gen-ai-controls`), OpenAI (`platform.openai.com/docs/bots`), Perplexity (`docs.perplexity.ai/guides/bots`). Full user-agent details and exact opt-out semantics are recorded in `SEO_COMPETITOR_AEO_AUDIT.md`.
- **AI prompt tests:** ChatGPT, Gemini and Perplexity answers were **not** available to query from this environment; all such tests are marked *untested*, not "absent" or "low share of voice".

---

## 5. Prioritised remediation sequence

1. **Phase 2 — Research & keyword map:** validate all Coimbatore keywords against the 19 seeded services / 4 categories; document intent, audience and conversion path (`SEO_KEYWORD_RESEARCH.md`, updated `keyword-map.ts`).
2. **Phase 3 — Competitor & AI crawler audit:** record verifiable findings, crawler matrix and untested status (`SEO_COMPETITOR_AEO_AUDIT.md`).
3. **Phase 4 — Entity congruence:** central config, NAP/hours rules, service-area vs storefront decision, remove unverified claims (`ENTITY_CONGRUENCE_AUDIT.md`, catalogue copy cleanup).
4. **Phase 5 — GBP & authority:** categories, description, service coverage, photo and review/Q&A ethics (`GOOGLE_BUSINESS_PROFILE_GUIDE.md`, `LOCAL_AUTHORITY_BUILDING_PLAN.md`).
5. **Phase 6 — On-page AEO/GEO implementation:** answer-first blocks, schema fixes, internal links, semantic cleanup, compliant `robots.txt`, accurate `lastmod`, review-request surface.
6. **Phase 7 — Conversion & measurement:** money-keyword/CTA alignment, GA4 event specification, 90-day calendar, dashboard spec, roadmap and implementation report.
7. **Phase 8 — Verification:** typechecks, builds, existing tests (where scripts exist), route/sitemap/JSON-LD validation, responsive checks.

---

## 6. Baseline verification commands (for comparison after changes)

```bash
npm --prefix client run typecheck
npm --prefix client run build
npm --prefix server run typecheck
npm --prefix server run build
npm --prefix client run seo:generate
# server has no "test" script; npm --prefix server test fails with Missing script: "test"
```
