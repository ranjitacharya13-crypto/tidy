# Tidy — Home Services Marketplace (Local Demo)

Tidy is an original, fully functional home-services marketplace demo inspired by patterns observed in Urban Company’s **public** website (researched with REA). It is not affiliated with Urban Company and uses no Urban Company branding, logos, proprietary assets, or copied source code.

## What’s included

- **Frontend:** React + Vite + TypeScript + Tailwind CSS + React Router + Framer Motion + Axios + React Hook Form + Zod
- **Backend:** Node.js + Express + TypeScript + MongoDB + Mongoose + JWT + bcrypt + Zod
- **Features:** register/login, category/service browsing & search, location selector (demo), service detail + package selection, date/slot availability, address CRUD, real DB-backed booking creation, booking history/detail/timeline, cancellation rules, admin dashboard with role-based authorization
- **Demo data:** 10 categories, 43 services, seeded demo users/addresses/bookings (clearly labelled as demo)

## Prerequisites (Windows)

- **Node.js** 18+ (tested with Node 26) and **npm**
- **MongoDB** running locally (default) or a MongoDB Atlas URI
  - Local default used by this project: `mongodb://127.0.0.1:27017/tidy`
- Optional: OpenCode + REA (only needed to reproduce the reverse-engineering capture)

## 1) Install

From the project root (`C:\Users\ASUS\Desktop\tidy`):

```powershell
npm install
npm run install:all
```

This installs root tooling (`concurrently`) and both `server/` and `client/` dependencies.

## 2) Configure environment

Create `server/.env` (you can copy the example):

```powershell
Copy-Item .\server\.env.example .\server\.env
```

`server/.env.example` contents:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/tidy
JWT_SECRET=change-me-to-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

> For a real deployment, set a long random `JWT_SECRET`. Do not commit `.env`.

## 3) Seed demo data

```powershell
npm run seed
```

Seeds categories/services and demo accounts:

| Role | Email | Password |
|---|---|---|
| Customer | `customer@tidy.test` | `Tidy@1234` |
| Admin | `admin@tidy.test` | `Admin@1234` |

## 4) Run (frontend + backend together)

```powershell
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Health: http://localhost:5000/api/health

Run separately if you prefer:

```powershell
npm --prefix server run dev
npm --prefix client run dev
```

## 5) Build / typecheck

```powershell
npm --prefix server run typecheck
npm --prefix client run typecheck
npm --prefix client run build
```

## Demo booking flow (manual)

1. Open http://localhost:5173 and browse/search a service.
2. Open a service, pick a package, click **Continue to booking**.
3. Sign in (or register). Demo customer: `customer@tidy.test` / `Tidy@1234`.
4. Pick a date + available slot, select/add an address, confirm.
5. You’ll land on the booking detail page; the booking is persisted in MongoDB.
6. View **My bookings** (`/bookings`) and cancel an upcoming booking.
7. Sign in as admin (`admin@tidy.test` / `Admin@1234`) and open **Admin dashboard** to view stats and move booking statuses.

## API (summary)

- `GET /api/health`
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/categories`, `GET /api/categories/:slug`
- `GET /api/services`, `GET /api/services/:slug`
- `GET/POST/PATCH/DELETE /api/addresses` (auth)
- `GET /api/bookings/dates`, `GET /api/bookings/availability?date=YYYY-MM-DD` (auth)
- `POST /api/bookings`, `GET /api/bookings/mine`, `GET /api/bookings/:id`, `PATCH /api/bookings/:id/cancel` (auth)
- `GET /api/admin/stats`, `GET /api/admin/bookings`, `PATCH /api/admin/bookings/:id/status`, `GET /api/admin/users` (admin)

## Booking rules (implemented)

- Slots: 6 fixed 2-hour slots/day, **capacity 3** per slot, 14-day window.
- Active statuses consuming capacity: `pending`, `confirmed`, `in_progress`.
- Status transitions: `pending → confirmed|cancelled`, `confirmed → in_progress|cancelled`, `in_progress → completed`.
- Duplicate submission protection: client idempotency key + unique `{user,idempotencyKey}` index (replay returns existing booking).
- Server-side Zod validation and availability/conflict checks.

## REA (reverse-engineering) setup used

REA (Reverse Engineer Anything) was used for public-page inspection. Config was backed up before changes.

```powershell
# backup existing opencode config first (example)
Copy-Item "$env:USERPROFILE\.config\opencode" "C:\Users\ASUS\Desktop\tidy\.backups\opencode-config-<timestamp>" -Recurse

# setup REA MCP for OpenCode
npx -y rea-agents@latest setup --client opencode --yes --json

# verify
opencode mcp list
npx -y rea-agents@latest doctor --json
```

Public captures were taken with REA browser scenario capture (headless Chrome) and saved as evidence (see `research/rea-inspection-log.md` and `research/urban-company-analysis.md`). Only public pages were inspected; no auth bypass/private data access.

## Project structure

```text
client/    React + Vite + TS frontend
server/    Express + TS + MongoDB API
research/  REA inspection log, analysis, feature map, UI reference, plan, test results
```

## Known limitations

- Windows Application Control blocked the native Rollup binary on this machine; `client/package.json` pins `rollup` to `@rollup/wasm-node` as a workaround. If your environment allows native binaries, you may remove that override.
- REA native (Ghidra/JADX) features were blocked by the same policy; web/browser inspection worked.
- Urban Company `/login` returned a public 404 during inspection; auth modal flow was **not inspected**. No private/auth-gated UC data was accessed.
- Demo catalogue/prices/ratings are seeded sample data (no real professionals, reviews, or payments).
- No real payment gateway. “Pay after service” is demo copy only.

## Research docs

- `research/rea-inspection-log.md`
- `research/urban-company-analysis.md`
- `research/urban-company-feature-map.md`
- `research/urban-company-ui-reference.md`
- `research/implementation-plan.md`
- `research/test-results.md`
