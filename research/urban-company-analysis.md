# Urban Company — Public Website Analysis (REA-observed)

**Target:** https://www.urbancompany.com/ (public pages only)  
**Inspection date:** 2026-12-06  
**Method:** REA browser capture (headless Chromium via REA CLI `capture-browser-scenario`) + DOM/accessibility/screenshot evidence. See `research/rea-inspection-log.md`.

> Currency symbols in captured text appear garbled as `ǽ�?s��` due to font/glyph encoding in the extracted accessibility text; they represent INR pricing (₹) in the live UI.

## 1. Homepage (`/` → `/coimbatore`)

**What was inspected:** landing page after city redirect (Coimbatore). Evidence: `home.png`, `home-a11y.txt`, `home-dom.html`.

**Observed structure (top to bottom):**
- **Header:** Urban Company logo; location pill showing ETA + full address (“In … mins, 184, Balaji Nagar…”); search affordance (“Search for a service”); profile button.
- **Primary category tiles (hero grid):** “Salon Prime for Women”, “Bathroom & Kitchen Cleaning” (shows ETA badge like “55 mins”), “AC & Appliance Repair” (ETA), “Electrician, Plumber & Carpenters” (ETA), “Native Smart Products / Native Water Purifier”. Tiles mix image + label; some include ETA micro-badges.
- **Promotional/spotlight carousel:** “In the spotlight” with banner slides (AC Service & Repair etc.), previous/next controls.
- **Most booked services:** horizontal cards with image, “Add” slider/button, option count (e.g. “4 options”), rating (e.g. 4.81 (9.7M)), duration, “Starts at ₹…”, and link to category/listing.
- **Curated sections:** “Cleaning essentials”, “Curated for your self-care”, “Salon for women”, “Appliance repair”, “Home repairs & upgrades” (sectioned merchandising blocks; “See all” pattern visible).
- **Location-specific SEO/content block:** “Home services at your doorstep in Coimbatore”, “Popular services in Coimbatore”.
- **Footer:** Company links (About us, Investor Relations, Terms, Privacy, Anti-discrimination, Careers), For customers (UC reviews, Categories near you, Contact us), For professionals (Register as a professional), social links, app store links, copyright/CIN line.
- **Mobile/bottom nav (observed in a11y):** tabs including UC / Rewards / Native.

**How it works (observed):**
- Location is surfaced as a prominent pill (address + ETA context) in the header.
- Search is a prominent entry point.
- Services are merchandised by category and by “most booked / curated” collections; cards show rating, duration, and starting price to support quick comparison.
- Category/offer tiles deep-link into city-scoped service/category pages.

## 2. Category / listing page (`/coimbatore-professional-cleaning-services`)

**What was inspected:** Bathroom & Kitchen Cleaning category page. Evidence: `category-cleaning.png`, `category-cleaning-a11y.txt`.

**Observed structure:**
- **Header/context:** logo, address/location pill, search box scoped to category (“Search in Bathroom & Kitchen Cleaning”).
- **Category hero:** H1 “Bathroom & Kitchen Cleaning”, rating summary (e.g. 4.81 (9.7 M bookings)).
- **Service-type selector (tabs/pills):** “Select a service” with options: Combos, Bathroom cleaning, Kitchen cleaning, Mini services, Appliance cleaning (icon + label).
- **Grouped service lists:** section headings (e.g. “Combos”, “Bathroom cleaning”) with service cards.
- **Service card pattern (repeated):**
  - Title, rating + review count (e.g. 4.81 (8.4M reviews)), price (and struck-through original where discounted), duration, per-unit price note (e.g. “₹476 per bathroom”).
  - 2–3 bullet inclusions/notes; an exclusion/limit note (e.g. “Italian marble floor and commercial bathrooms not covered”).
  - “View details” button.
  - Image thumbnail.
  - “Add” control (and +/- quantity controls observed in accessibility tree) for cart.
  - Badges like “BESTSELLER”.

**Interaction model (observed):**
- “View details” opens a detail surface (bottom-sheet style) rather than navigating to a standalone detail route (confirmed by `detail-sheet` capture).
- “Add” updates cart state in-page (confirmed by `cart` capture interaction).

## 3. Login / auth route (`/login`)

**What was inspected:** direct navigation to `/login`. Evidence: `login.png`, `login-a11y.txt`.

**Observed:** A public not-found page: “We're sorry, we couldn't find what you were looking for!” with exploration links. No login form was observed at `/login`.  
**Inference (bounded):** authentication is likely handled via a modal/overlay triggered from header/profile (NOT INSPECTED — modal flow not captured). Marked **NOT INSPECTED**.

## 4. Near-me / discovery (`/near-me`)

**What was inspected:** public near-me page. Evidence: `nearme.png`, `nearme-a11y.txt`.

**Observed:** “Discover Leading Home Services Near Me” with category groupings (AC & Appliance Repair, Cleaning & Pest Control, Salon/Spa, Men’s services, Electrician/Plumber/Carpenter, Painting/Waterproofing/Wall Panels) and explanatory SEO copy/sections. Functions as a public discovery/SEO landing surface.

## 5. Patterns extracted for implementation (original rebuild)

- **Information architecture:** home → category → service/package selection → booking flow; location context persistent.
- **Trust/decision cues:** ratings, review counts/bookings, duration, price/strike price, “starts at”, inclusions/exclusions, badges.
- **Booking funnel:** select package/options, choose slot/time, confirm; cart/add is prominent on listing.
- **Mobile:** bottom-nav pattern; cards and horizontal scrollers.
- **States to design:** loading, empty search, error/unavailable slot, not-found, signed-out vs signed-in.

## 6. Unknowns / not inspected

- Real authentication screens (modal), OTP/phone flow, account/profile pages behind auth: **NOT INSPECTED**.
- Real checkout/payment, address picker implementation, slot availability backend: **NOT INSPECTED** (private/auth-gated).
- Admin/professional apps, real APIs/schemas: **NOT INSPECTED**.
- Full animation/perf metrics: **NOT INSPECTED** (only qualitative observation).
