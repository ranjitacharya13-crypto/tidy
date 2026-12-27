# Security Audit (Tidy)

## Scope
Backend (Express/TS/Mongoose/JWT/bcrypt/Zod), frontend (React/Vite), authz, booking/address access, config/secrets.

## Findings

| ID | Severity | Finding | Status | Notes |
|---|---|---|---|---|
| S-01 | High | Passwords stored hashed | Mitigated | `bcryptjs` hash/compare used; password hash not returned in JSON. |
| S-02 | High | Auth uses signed JWT | Mitigated | JWT signed with `JWT_SECRET`, expiry (`JWT_EXPIRES_IN`), validated in middleware. Secret required via env (default only for local dev; README warns). |
| S-03 | High | Admin routes protected server-side | Mitigated | `requireAuth` + `requireRole('admin')` on `/api/admin/*`. Customer blocked (403 tested). |
| S-04 | High | Booking/address object ownership | Mitigated | Bookings/addresses queried by authenticated user; cross-user booking read returned 403 (tested). Admin can read/manage as intended. |
| S-05 | Medium | Input validation | Mitigated | Zod validation on auth/address/booking/admin payloads; invalid pincode rejected (400 tested). |
| S-06 | Medium | Rate limiting missing on auth/API | Fixed | Added in-memory rate limiter (API 300/15min, auth 40/15min). Demo-only; use Redis/proxy rate limit in prod. |
| S-07 | Medium | Security headers minimal | Fixed | Added `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP; disabled `x-powered-by`. |
| S-08 | Medium | CORS | Mitigated | Origin allowlist from `CLIENT_ORIGIN`; credentials enabled; methods/headers constrained. |
| S-09 | Medium | Error leakage | Mitigated | Centralized error handler returns structured messages; stack traces not exposed to clients. |
| S-10 | Low | Mongo query injection risk | Mitigated (basic) | Mongoose schemas + Zod types; regex search escapes user input (`escapeRegex`). |
| S-11 | Low | Dependency vulnerabilities | Informational | npm reported 1 high severity in dependencies during install (not auto-fixed to avoid breaking changes). Run `npm audit` and review before production. |
| S-12 | Low | Secrets handling | Mitigated | `.env` gitignored; `.env.example` provided; no secrets logged. |
| S-13 | Informational | Token storage | Accepted (demo) | JWT stored in `localStorage` for simplicity; consider httpOnly cookies + CSRF for production. |
| S-14 | Informational | Payment/PII | N/A | No real payments; no real PII beyond demo inputs. |

## Not claimed
- No claim of full production security/compliance/penetration testing.
- No external WAF, Redis rate limit, audit logging pipeline, or secret manager configured.