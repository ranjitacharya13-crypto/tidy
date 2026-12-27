# Production Readiness (Tidy)

## Ready now (local/demo)
- Frontend/backend build & run on Windows with local MongoDB.
- Env-based config (`server/.env.example`), health endpoint, seed script.
- Real DB-backed booking flow with validation, idempotency, capacity checks, role auth.
- Repeatable API test script (`C:\Users\ASUS\AppData\Local\Temp\opencode\tidy-e2e-repeatable.ps1`) passes twice from clean seed.

## Required before production
| Area | Action |
|---|---|
| Secrets | Set strong `JWT_SECRET`, rotate credentials, use secret manager. |
| Auth | Consider httpOnly cookie sessions + CSRF; add password reset/email verification; tighten JWT claims/rotation. |
| Rate limiting | Move to shared store (Redis) / edge rate limiting; add account lockout/captcha for auth. |
| Database | Use managed MongoDB (Atlas) with TLS, backups, least-privilege user, indexes reviewed, migrations. |
| Payments | Integrate real gateway (e.g. Razorpay) server-side; verify webhooks/signatures; never mark paid without confirmation. |
| Notifications | Integrate email/SMS provider; send only on confirmed server events; add templates/logging. |
| Observability | Structured logs, error monitoring (Sentry/etc.), metrics, alerts. |
| Deployment | Host frontend (static/CDN) + backend (Node host) + Mongo; set CORS/HTTPS/env; CI for typecheck/build/tests. |
| Testing | Add Playwright browser E2E in CI, unit/integration tests, load tests for booking concurrency. |
| Compliance/UX | Real terms/privacy, accessibility audit, PII handling, support flows. |

## Deploy (no deployment performed)
- Frontend: Vite static build (`client/dist`) to Netlify/Vercel/static host.
- Backend: Node service to Render/Railway/Fly/Azure/etc. with `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`.
- DB: MongoDB Atlas. Configure CORS and HTTPS. No paid resources created by this task.