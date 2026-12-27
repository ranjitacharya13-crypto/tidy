# Tidy — Competitor & AEO / AI Crawler Audit (Verifiable)

**Date:** 2026-12-27  
**Method:** Direct fetches of public pages/docs. No login-only tools, no paid SEO APIs, no fabricated rankings/reviews/search-volume/share-of-voice. Web search API was unavailable (HTTP 402); Bing/DuckDuckGo/Mojeek results were not reliably extractable. AI prompt tests in ChatGPT/Gemini/Perplexity were **not run** from this environment.

## 1. Local competitor audit (Coimbatore)

### A. Kovai Cleaning Services (`kovaicleaning.in`) — verified by fetch

| Signal | Observed evidence (fetched 2026-12-27) |
|---|---|
| Positioning | "Professional Cleaning Services in Coimbatore" / "Home, office and villa cleaning..." |
| Coverage claims | "Coimbatore and 24 nearby towns" (homepage/service pages). Coimbatore area page lists many localities and "same-day slots in 23 Coimbatore areas, when a team is free". |
| Services | Home deep cleaning, kitchen cleaning, bathroom cleaning, sofa & carpet cleaning, office cleaning, villa cleaning (6 services). |
| Pricing transparency | Home deep cleaning from ₹3,000; bathroom ₹350/bathroom; 1/2/3 BHK ranges shown on deep-cleaning page; free quote for others. |
| Trust/contact signals | Phone/WhatsApp +91 87965 40561, email info@kovaicleaning.in, physical office address (Kurichi, Coimbatore 641021), working hours Mon–Sun 8 AM–9 PM, written confirmation, 50% advance, cancellation policy, re-clean photo policy within 24h. |
| Site structure | Sitemap index + pages/services/cities/areas/area-services sitemaps; area pages for many Coimbatore localities; service+city combinations. |
| GBP/local-entity readiness | Has NAP-like address/phone/hours on site; actual Google Business Profile listing was not verified via GBP API. |
| Reviews | Site links to Trustpilot/SmartCust profile pages; review counts/ratings were **not** verified in this audit. Do not copy or cite as Tidy evidence. |

**What to learn (ethical):** clear price anchors, explicit inclusions/exclusions, booking/process clarity, visible contact/hours, city/service structure, FAQ answers.  
**What NOT to copy:** review/rating claims, locality coverage claims, office/villa services, guarantees, or any business facts not true for Tidy.

### B. Other Coimbatore competitors

**Status: unverified / not enumerated.** Live search results could not be reliably collected due tool/network limitations. A manual SERP/Maps review should be completed by the business owner for: "cleaning services in Coimbatore", "deep cleaning services in Coimbatore", "bathroom cleaning Coimbatore", "pest control Coimbatore", "electrician Coimbatore", "plumber Coimbatore", "water tank cleaning Coimbatore".

## 2. AI answer / GEO audit

| Platform | Prompt test status | Evidence |
|---|---|---|
| ChatGPT (web/search) | **Untested** | No ChatGPT UI/API access in this environment. |
| Google AI Overviews / AI Mode | **Untested** | No live Google SERP access. |
| Gemini | **Untested** | No Gemini UI/API access. |
| Perplexity | **Untested** | No Perplexity UI/API access. |

**No share-of-voice, citation, or "not mentioned" conclusion is made.** The required next step is to run the prompt set manually after deployment and record screenshots/URLs.

### Suggested manual prompt set (run after production deploy)

- "Best deep cleaning service in Coimbatore for 2BHK"
- "How much does bathroom cleaning cost in Coimbatore?"
- "What is included in kitchen deep cleaning?"
- "Who provides pest control for cockroaches in Coimbatore?"
- "How do I book a plumber in Coimbatore online?"
- "Is move-out cleaning different from deep cleaning?"

Record for each: cited domains, whether Tidy is cited, factual accuracy, missing facts, and corrective page/action.

## 3. AI crawler / indexing controls (official docs)

### Google (Google Search Central)

- Googlebot crawls for Search; Google-Extended controls training/grounding for certain Gemini/Vertex AI products **and is not used as a Google Search ranking/indexing control**. Source: https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers
- AI features in Search need normal Search indexing eligibility/snippet eligibility; use `nosnippet` / `max-snippet` / `noindex` / page controls for Search/AI feature controls as documented. Source: https://developers.google.com/search/docs/appearance/ai-features, https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- `llms.txt` is **not** required by Google Search and does not make a site appear in AI features. (Google AI features guidance says "You don't need LLMs.txt..." / focus on normal SEO.)

### OpenAI (https://platform.openai.com/docs/bots)

- `OAI-SearchBot`: search/surfacing in ChatGPT search features. Allow to appear in ChatGPT search results.
- `ChatGPT-User`: user-initiated fetches; not automatic crawl; may not honor robots.txt.
- `GPTBot`: training crawl; can be disallowed without blocking search.
- robots.txt changes may take ~24 hours to reflect.

### Perplexity (https://docs.perplexity.ai/guides/bots)

- `PerplexityBot`: search index/surfacing; not used for foundation-model training. Allow for search appearance.
- `Perplexity-User`: user-initiated fetches; may ignore robots.txt.

## 4. Recommended robots policy for Tidy

Current `robots.txt` allows all user agents and disallows private/app routes. This is acceptable for search/AI surfacing. Recommended explicit policy:

```txt
User-agent: *
Allow: /

# Explicitly allow search/answer bots (search surfacing)
User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

# Private application routes and API endpoints
Disallow: /api/
Disallow: /admin
Disallow: /login
Disallow: /register
Disallow: /account
Disallow: /bookings
Disallow: /service/*/book
Disallow: /landing

Sitemap: https://<production-domain>/sitemap.xml
```

**Training policy decision (business owner):** keep `GPTBot` allowed or disallow it intentionally. Do not block `OAI-SearchBot`/`PerplexityBot` if search visibility is desired. `Google-Extended` can be managed separately; it does not control Google Search/AI Overviews inclusion.

## 5. Crawler/rendering audit (code)

| Check | Result |
|---|---|
| Public routes render meaningful HTML/content | Yes (React pages contain real copy, lists, FAQs, prices, service facts). |
| JS dependency | Metadata is injected client-side (`SeoHead` uses `useEffect`); crawlers that execute JS can see it, but static HTML is preferable. |
| Private routes blocked | Yes (`noindex,nofollow` + robots disallow). |
| Sitemap present | Yes, 40 URLs; but currently points to localhost (critical). |
| Canonical present | Yes, via `SeoHead`. |
| llms.txt | Optional; can be added as experimental factual summary, not a ranking control. |
| Important content hidden behind login | Public service/location/blog pages are public; booking creation requires auth (appropriate). |

## 6. Actions

1. Fix localhost sitemap/robots by setting/deploying `VITE_SITE_URL` and regenerating.
2. Add explicit AI search bot allows in robots template.
3. Add experimental `llms.txt` with factual NAP/service/crawl rules (no secrets).
4. Keep service content visible in HTML (answer-first blocks).
5. After deploy, run manual ChatGPT/Gemini/Perplexity prompt tests and record results.
