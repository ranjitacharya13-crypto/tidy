# Tidy — SEO / AEO / GEO Implementation Report

**Date:** 2026-12-27  
**Scope:** Audit-first upgrade on existing Tidy stack (React 18 + Vite + Tailwind + React Router + Express + MongoDB). No new app created.

## 1. What was audited

- Public SEO routes and metadata: `client/src/data/seo-routes.json` (40 routes), `client/src/components/SeoHead.tsx`, `client/src/lib/seo.ts`.
- Service/location/blog content: `client/src/data/seo-content.ts`, `client/src/data/catalog-snapshot.json`, `client/src/pages/{SeoServicePage,LocationPage,HomePage,BlogPostPage}.tsx`.
- Technical files: `client/public/robots.txt`, `client/public/sitemap.xml`, `client/scripts/generate-seo.cjs`, `client/.env.example`.
- Booking/review workflow: `server/src/routes/bookings.ts`, `server/src/lib/status.ts`, `server/src/routes/admin.ts`, `client/src/pages/BookingDetailPage.tsx`.
- Entity/trust claims: catalog copy in both `server/src/data/catalog.ts` and `client/src/data/catalog-snapshot.json`.

## 2. Research / evidence constraints (honest)

- **No SERP/search-volume/ranking data:** web search API returned HTTP 402; DuckDuckGo/Mojeek/Bing extraction was not reliable. No keyword volume/difficulty/ranking/share-of-voice numbers were fabricated.
- **Competitor evidence (verified fetch):** `kovaicleaning.in` (home/services/Coimbatore/sitemaps) shows 6 services, Coimbatore + nearby towns, price anchors (deep cleaning from ₹3,000, bathroom ₹350), visible NAP/hours, written quote/confirmation/cancellation/re-clean policy, and large area sitemap structure.
- **AI prompt tests:** ChatGPT/Gemini/Perplexity/AI Overview live prompt tests were **not executed** in this environment (marked untested in audit).
- **Official docs used:** Google Search Central (crawlers, AI features, generative AI controls, business details), Google Business Profile guidelines/service-area management, OpenAI crawler docs, Perplexity crawler docs.

## 3. Key gaps found

1. `robots.txt`/`sitemap.xml` pointed to `http://localhost:5173` (production identity blocker).
2. Unverified operational claims in catalogue copy: "verified electricians", "licensed electrician", "Same-day slots", "30-day follow-up", "Warranty document", "photo log".
3. Schema issues: missing Organization `@id`, dangling publisher reference, demo service offers marked `InStock`, no `areaServed`.
4. Service pages hardcoded Coimbatore in a way that could conflict with multi-city support; weak answer-first AEO blocks.
5. No post-completion review request workflow.
6. No explicit AI-search bot allowances / no experimental llms.txt.
7. Keyword map lacked audience/conversion-path structure.

## 4. Changes implemented

### Code/content fixes
- **Removed unverified claims** in `server/src/data/catalog.ts` and `client/src/data/catalog-snapshot.json` (licensed/verified/same-day/follow-up/warranty/photo log) and replaced with scope/factual wording.
- **Schema fixes** in `client/src/lib/seo.ts`: stable Organization/WebSite IDs, publisher references, `Service.provider` by `@id`, `areaServed` (city list), demo offer wording no longer claims `InStock`.
- **AEO/service page** `client/src/pages/SeoServicePage.tsx`: added "Quick answer" block (what it is, price range, duration, availability, area, booking path), Coimbatore focus clarified as primary with supported cities listed, related guide links, FAQ retained.
- **Location page** `client/src/pages/LocationPage.tsx`: added answer-first block, coverage note (no unverified neighbourhood claim), fixed FAQ container nesting.
- **FAQ component** `client/src/components/FaqSection.tsx`: added `contained` prop to avoid double container padding.
- **Home page copy** `client/src/pages/HomePage.tsx` and `client/src/data/seo-content.ts`: softened unverified "reliable home-service professionals / professional arrives" language to demo-safe wording.
- **Post-completion review workflow** `client/src/pages/BookingDetailPage.tsx`: completed bookings show optional, non-incentivised feedback block; Google review link renders only when `VITE_GOOGLE_REVIEW_URL` is configured; private feedback mailto uses configured business email.
- **Keyword map** `client/src/data/keyword-map.ts`: expanded with validated Coimbatore targets, intent, audience, conversion path.
- **Robots/sitemap generator** `client/scripts/generate-seo.cjs`: explicit allow for `OAI-SearchBot` and `PerplexityBot`; sitemap/robots still env-driven via `VITE_SITE_URL`.
- **robots.txt regenerated** via `npm --prefix client run seo:generate`.
- **Added** `client/public/llms.txt` (experimental, factual, no secrets/fake NAP).
- **Added** env vars placeholders in `client/.env.example`: `VITE_GOOGLE_MAPS_URL`, `VITE_GOOGLE_REVIEW_URL`.

### Deliverables created
- `SEO_PHASE1_AUDIT.md`
- `SEO_KEYWORD_RESEARCH.md`
- `SEO_COMPETITOR_AEO_AUDIT.md`
- `ENTITY_CONGRUENCE_AUDIT.md`
- `GOOGLE_BUSINESS_PROFILE_GUIDE.md`
- `LOCAL_AUTHORITY_BUILDING_PLAN.md`
- `TIDY_90_DAY_SEO_ROADMAP.md`
- `SEO_IMPLEMENTATION_REPORT.md` (this file)

## 5. Validation results

| Check | Result |
|---|---|
| `npm --prefix client run typecheck` | PASS |
| `npm --prefix client run build` | PASS (pre-existing >500kB chunk warning remains; no new build error) |
| `npm --prefix server run typecheck` | PASS |
| `npm --prefix server run build` | PASS |
| `npm --prefix client run seo:generate` | PASS (40 URLs, robots/sitemap regenerated for configured/default SITE_URL) |
| `npm --prefix server test` | FAIL (expected): no `test` script exists in `server/package.json` |
| Sitemap/robots static validation | PASS: 40 routes/40 URLs/unique, robots contains Sitemap + OAI-SearchBot + PerplexityBot |
| Dev route smoke (`localhost:5173`) | PASS: `/`, `/services/deep-home-cleaning`, `/locations/coimbatore`, `/blog/home-cleaning-checklist-for-coimbatore-homes` returned 200 |
| Responsive/visual browser tests | NOT fully re-run in this pass (CDP available; prior phase passed). Recommend rerun on key pages after deploy-domain config. |

## 6. Remaining manual / owner actions

- Set real production `VITE_SITE_URL` and regenerate/deploy sitemap+robots+canonical.
- Verify/create real GBP (service-area model if applicable), then set NAP fields and review URL.
- Run manual Search Console verification and submit sitemap.
- Configure GA4 and conversion events.
- Run manual ChatGPT/Gemini/Perplexity/AI Overview prompt tests and log evidence.
- Collect reviews only after real completed services, no incentives.

## 7. Non-guarantees

This work improves technical/indexing/entity/content readiness. It does **not** guarantee rankings, AI citations, local pack placement, or traffic.
