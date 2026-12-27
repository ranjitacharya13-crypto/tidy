# Test Results (updated)

**Date:** 2026-12-06  
**Env:** Windows (win32), Node v26.13.1, local MongoDB `mongodb://127.0.0.1:27017/tidy` (connected), Chrome installed.

## Summary
| Area | Result |
|---|---|
| REA MCP connectivity / inspection | PASSED (web inspection; native addon blocked by Windows AC) |
| Server typecheck | PASSED |
| Client typecheck | PASSED |
| Client production build | PASSED (uses `@rollup/wasm-node` override due to Windows AC) |
| API E2E (repeatable script) run #1 after clean seed | PASSED (34/34) |
| API E2E (repeatable script) run #2 after clean seed | PASSED (34/34) |
| Local browser smoke (REA captures of localhost) | PASSED (home/services/login/service-detail screenshots captured) |
| Full Playwright click-through E2E (local UI) | NOT TESTED |

## Repeatable API E2E (fixed)
- Script: `C:\Users\ASUS\AppData\Local\Temp\opencode\tidy-e2e-repeatable.ps1`
- Fix: picks a free slot dynamically and selects a slot with >=3 remaining capacity for the capacity test; uses unique emails/idempotency keys; run from clean seed state.
- Covers: health, auth required, register/duplicate, login/wrong password/me, categories, search, service detail, booking dates/availability, address validation+create, booking create+persist, idempotency replay, ownership 403, slot capacity 409, cancel, completed-cancel rejection, admin role guard, admin stats/bookings/status transitions + invalid transition rejection, admin users, 404.
- Run #1: `SUMMARY passed=34 failed=0 blocked=0 total=34`
- Run #2 (after `npm run seed`): `SUMMARY passed=34 failed=0 blocked=0 total=34`

## Browser smoke (real Chrome via REA, local app)
Captured screenshots/a11y:
- `research/evidence/home.png`
- `research/evidence/services.png`
- `research/evidence/login.png`
- `research/evidence/service-detail.png`

## Earlier issues resolved
- Capacity test flake due to stale slot from previous partial run -> fixed by dynamic slot selection + clean-seed repeatability.
- Rollup native binary blocked by Windows AC -> `rollup` npm alias to `@rollup/wasm-node`.

## Not tested / blocked
- Full automated Playwright UI click-through.
- Real mobile device testing (responsive layout implemented).
- MongoDB Atlas.
- Real payment/notification providers.
