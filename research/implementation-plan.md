# Implementation Plan (derived from REA findings)

## 1. Goals
- Original home-services marketplace inspired by observed UC patterns: discover → select service/package → pick slot/address → confirm booking → track/cancel.
- Real local stack: React/Vite/TS frontend, Express/TS API, MongoDB/Mongoose, JWT auth.

## 2. Information architecture / routes

### Public
- `/` home (search, location, categories, popular services)
- `/services` listing (search/category/popular/sort)
- `/category/:slug` category listing
- `/service/:slug` service detail + package selection
- `/login`, `/register`
- `*` 404

### Authenticated (customer)
- `/service/:slug/book` booking flow (package/date/slot/address/confirm)
- `/bookings` history
- `/bookings/:id` detail + status timeline + cancel
- `/account` profile + address CRUD

### Admin (role=admin)
- `/admin` dashboard (stats, bookings/status transitions, customers)

## 3. Component hierarchy (frontend)

- `App` → `Layout` (Navbar, Footer, LocationModal, mobile nav)
  - Pages: Home, Services, Category, ServiceDetail, Booking, Login, Register, Bookings, BookingDetail, Account, Admin, NotFound
  - Shared: `ServiceCard`, `CategoryIcon`, `AddressForm`, `ProtectedRoute`, `ui` (Button/Skeleton/Modal/StatusBadge/EmptyState/ErrorState)
  - Context: `AuthContext` (JWT/session), `LocationContext` (demo city), `ToastContext`

## 4. Backend API

- `GET /api/health`
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Catalog: `GET /api/categories`, `GET /api/categories/:slug`, `GET /api/services`, `GET /api/services/:slug`
- Addresses (auth): `GET/POST /api/addresses`, `PATCH/DELETE /api/addresses/:id`
- Bookings (auth): `GET /api/bookings/dates`, `GET /api/bookings/availability?date=`, `POST /api/bookings`, `GET /api/bookings/mine`, `GET /api/bookings/:id`, `PATCH /api/bookings/:id/cancel`
- Admin (auth+role): `GET /api/admin/stats`, `GET /api/admin/bookings`, `PATCH /api/admin/bookings/:id/status`, `GET /api/admin/users`

## 5. Data model (MongoDB/Mongoose)

- `User`: name, email(unique), phone, passwordHash, role(customer|admin), timestamps.
- `Address`: user ref, label, contactName, phone, line1/2, city/state/pincode, isDefault.
- `Category`: slug(unique), name, tagline, description, icon, accent, order, active.
- `Service`: slug(unique), categorySlug, name, summary, description, basePrice, durationMins, rating, reviewCount, badge, highlights/includes/excludes, packages[{id,name,price,durationMins,popular}], active.
- `Booking`: reference(unique), user ref, service snapshot fields, package snapshot, date, slot, slotLabel, address snapshot, notes, status, statusHistory[{status,at,note,by}], idempotencyKey, total. Indexes: `{user,idempotencyKey}` unique, `{date,slot,status}`.

## 6. Booking state machine

- Statuses: `pending → confirmed → in_progress → completed`; `pending|confirmed → cancelled`.
- Rules: customer may cancel only while pending/confirmed (not in_progress/completed). Admin may transition forward; invalid transitions rejected (409).
- Slot availability: 6 fixed 2-hour slots/day, capacity 3, 14-day window. Active statuses (`pending/confirmed/in_progress`) consume capacity.
- Duplicate submission protection: client-generated `idempotencyKey`; unique `{user,idempotencyKey}`; replay returns existing booking.
- Race guard: count active bookings for date/slot before/after insert; reject over-capacity.

## 7. Auth & security

- bcrypt password hashing, JWT bearer tokens, `requireAuth`/`requireRole` middleware.
- Zod request validation; centralized error handler (400/401/403/404/409/500).
- No secrets hardcoded; `.env.example` provided.

## 8. Seed/demo data

- 10 categories, 43 services, original names/descriptions/prices (demo).
- Demo users: `customer@tidy.test` / `Tidy@1234`, `admin@tidy.test` / `Admin@1234`.
- 1 default address + 4 demo bookings covering statuses.
- Demo data clearly labelled in UI/footer/docs.

## 9. Responsive/UX

- Mobile-first grids, sticky summary, bottom mobile nav, skeletons, empty/error states, accessible labels/focus styles.

## 10. Testing strategy

- API smoke/E2E via scripted requests: health, auth (register/login/duplicate/wrong password/me), category/service search/detail, address validation+create, booking create/idempotency/ownership/capacity/cancel, admin role guard/stats/list/status transitions/invalid transition/users, 404.
- Frontend: TypeScript typecheck + production build.
- Manual/real-browser UI: recommended (see test-results for what was/wasn’t run in this environment).
