# Tidy — Entity / NAP / Brand Congruence Audit

**Date:** 2026-12-27  
**Principle:** Do not publish a name, address, phone, opening hours, service area, or review claim unless it is verified by the business owner. Mismatched or fabricated local identity harms both local SEO and AI trust.

## 1. Canonical entity (current code/config)

Source: `client/src/data/seo-content.ts` and `client/.env.example`.

| Field | Current value | Status |
|---|---|---|
| Brand name | `Tidy` (`SITE_NAME`) | Consistent in UI/schema/copy |
| Legal/real-world business name | Not configured (`VITE_BUSINESS_NAME` empty) | **Unverified** |
| Website URL | `VITE_SITE_URL` default `http://localhost:5173` | **Invalid for production** |
| Phone | empty | **Unverified** |
| WhatsApp | empty | **Unverified** |
| Email | empty | **Unverified** |
| Street address | empty | **Unverified** |
| Opening hours | not modelled | **Unverified** |
| Google Business Profile | not configured/verified | **Unverified** |
| Social profiles | none | **Unverified** |
| Reviews/ratings | explicitly demo/seeded; no real reviews | Correctly disclosed |

## 2. NAP consistency findings

- **No NAP to be inconsistent yet** — which is safer than publishing fake NAP. The UI correctly hides contact details when not configured (`ContactPage.tsx`).
- **Risk:** `coreJsonLd()` emits `LocalBusiness` when `address` and `phone` are both set. This is only safe for a real, verified business. For a service-area business (SAB) that does not serve customers at the address, GBP guidelines require hiding the address and using service areas. The schema/GBP setup must follow the real operating model.
- **Risk:** `robots.txt` / sitemap / canonical currently use localhost, creating an identity mismatch for any deployed domain.

## 3. Service-area business decision (required before GBP)

Tidy is currently a demo marketplace UI. Before any GBP/local launch, the owner must choose one real model:

| Model | When to use | GBP/schema rule |
|---|---|---|
| Storefront | Customers visit a real staffed location during stated hours | Show address; use accurate hours/categories; signage required by GBP guidelines |
| Service-area business | Staff visits/delivers to customers; no customer-facing storefront | Hide address in GBP; set service areas; do not show fake storefront address |
| Hybrid | Customers visit and staff also travel | Show address only if staffed for walk-ins; also set service areas |

**Recommendation for Tidy (if launched as home services):** Service-area business, unless a real staffed office serves walk-in customers. Never use a virtual office/mailbox/co-working address unless it meets GBP staffing/signage/customer-access rules.

## 4. Central entity config

Add/maintain a single source of truth (env + `seo-content.ts` / future `business-entity.ts`) for:

```env
VITE_SITE_URL=https://<real-domain>
VITE_BUSINESS_NAME=<real registered/brand name>
VITE_BUSINESS_LEGAL_NAME=<optional>
VITE_BUSINESS_PHONE=<real phone>
VITE_BUSINESS_EMAIL=<real email>
VITE_BUSINESS_WHATSAPP=<real WhatsApp number>
VITE_BUSINESS_ADDRESS=<only if storefront/hybrid walk-in address is real>
VITE_BUSINESS_SERVICE_AREAS=Coimbatore,Tamil Nadu
VITE_BUSINESS_HOURS=<real hours>
VITE_BUSINESS_GOOGLE_MAPS_URL=<real GBP/maps URL>
VITE_BUSINESS_GOOGLE_REVIEW_URL=<real review link>
```

Rules:
- Every public page, schema, sitemap, robots, llms.txt, and contact CTA reads from this config.
- If a field is missing, hide it (current pattern) — do not guess.
- Do not emit `LocalBusiness` postal address for a SAB that should hide its address.

## 5. Duplicate/simulated listing audit

- No GBP listings were created by code.
- No duplicate location pages beyond the 10 supported city pages.
- No fake Coimbatore neighbourhood pages exist (good).
- **Action:** before creating GBP, search manually for existing listings/duplicates for the same business name/phone/address and resolve them per GBP rules.

## 6. Brand congruence

| Surface | Name used | Issue |
|---|---|---|
| Site UI/schema | Tidy | OK |
| Footer/contact | Tidy | OK |
| Demo disclosure | "Tidy is an original portfolio application" | Good transparency; must remain until real operations exist |
| Domain | localhost default | Must become real domain |

## 7. Required actions

1. Set real `VITE_SITE_URL` in production and regenerate SEO files.
2. Confirm real business name/phone/address model before enabling LocalBusiness schema.
3. Add `areaServed` to Organization/Service schema when business details are configured.
4. Add GBP URL/review URL fields only after real profile exists.
5. Remove unverified catalogue claims (licensed/verified/same-day/warranty/photo log/follow-up guarantee) — handled in code change.
6. Keep "demo/sample data" disclosures until real prices/reviews/professionals exist.
