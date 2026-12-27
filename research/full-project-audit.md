# Full Project Audit (Tidy)

## Scope audited
- Frontend: routes, pages, contexts, components, API client, forms, styling (`client/src/**`).
- Backend: app wiring, middleware, routes, models, seed, config (`server/src/**`).
- Config/scripts/env: root/package manifests, Vite/Tailwind/TS config, `.env.example`.

## What was already working (preserved)
- End-to-end demo marketplace flow: browse/search -> service detail/package -> booking (date/slot/address) -> DB persistence -> booking history/detail/cancel.
- JWT auth (register/login/me), protected routes, role-guarded admin endpoints/UI.
- MongoDB models + seed (10 categories, 43 services, demo users/address/bookings).
- Server-side Zod validation, centralized error handling, idempotent booking creation, slot capacity checks, status transition rules.

## Issues found
| Severity | Area | Finding | Action |
|---|---|---|---|
| Medium | Repeatability | API capacity E2E test used a fixed date/slot and failed on rerun when slot was already full from prior test data. | Fixed test to dynamically pick a free slot / slot with >=3 remaining capacity; added clean-seed rerun. Re-ran twice (34/34 pass). |
| Medium | Security hardening | No rate limiting / minimal security headers. | Added small in-memory rate limiter (auth + API) and basic security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP). No new deps. |
| Low | Build/runtime (Windows AC) | Rollup native binary blocked by Windows Application Control. | Kept/recorded `rollup` -> `@rollup/wasm-node` override in `client/package.json`; build/dev verified. |
| Low | UX evidence | No real-browser screenshots of local app previously captured. | Captured REA browser screenshots of local home/services/login/service-detail (`research/evidence/`). |
| Low | Product scope | Professional/payment/notifications not fully implemented as production integrations. | Documented as honest foundation/limitations (demo payment abstraction concept only; no fake real gateway). |

## Not changed (intentional)
- No schema-breaking refactor, no dependency churn, no fake payment gateway, no deletion of user data.
- Existing working booking/auth/admin flows preserved.

## Remaining gaps (documented)
- No full Playwright click-through suite against local UI (browser smoke screenshots + API E2E done).
- No real payment gateway/SMS/email provider integration (requires credentials).
- Professional side is architectural foundation only (no fabricated pros/assignments).
- In-memory rate limit is single-process/demo only (use Redis in production).