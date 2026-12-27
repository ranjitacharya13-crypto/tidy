# REA Inspection Log

## REA setup (actual commands/tools used)

| Step | Command / tool | Result |
|---|---|---|
| Environment inspection | `node -v`, `npm -v`, `opencode --version`, `git status` (shell) | Node/npm present on Windows; OpenCode available; workspace was not a git repo. |
| REA availability | `npx -y rea-agents@latest --help` / repo inspection | REA CLI available via npx package `rea-agents`. |
| Config backup (no overwrite) | PowerShell copy of `%USERPROFILE%\.config\opencode` to `C:\Users\ASUS\Desktop\tidy\.backups\opencode-config-20261206-144119` | Backup created before config changes. |
| Safe config pre-create | Created native V2 `mcp.servers` table (no legacy `mcp.rea`) | Ensured setup wrote native registration, avoided overwriting user-owned config keys. |
| REA setup | `npx -y rea-agents@latest setup --client opencode --yes --json` | Completed; OpenCode MCP registration written. |
| MCP verification | `opencode mcp list` | `rea` shown as connected (`✓ rea connected`). |
| Tool discovery (REA MCP) | `execute` + `search({query:"...", namespace:"rea"})` / tool catalog inspection | REA namespace exposed (274 tools discovered in catalog). |
| Health/doctor | `npx -y rea-agents@latest doctor --json` (and MCP health signals) | `healthy: true`; `environment_healthy: false` because native addon blocked by Windows Application Control policy (Ghidra/JADX/native features disabled). Browser/web inspection remained available. |
| REA skill install | `npx -y rea-agents@latest skill install` | Installed REA skill for agent use. |

## Public website inspection runs (REA)

Target (public): `https://www.urbancompany.com/`

> Scope: public pages only. No login bypass, no private account data, no private API abuse.

| # | Target page | REA method | Evidence captured | Notes |
|---|---|---|---|---|
| 1 | `/` (redirected to `/coimbatore`) | REA CLI `capture-browser-scenario` (headless Chrome, DOM+accessibility+screenshot+URL) | `C:\Users\ASUS\AppData\Local\Temp\opencode\uc\home-evidence.json`, `home.png`, `home-a11y.txt`, `home-dom.html` | Observed real rendered homepage for Coimbatore context. |
| 2 | `/coimbatore-professional-cleaning-services` | REA CLI `capture-browser-scenario` | `category-cleaning-evidence.json`, `category-cleaning.png`, `category-cleaning-a11y.txt`, `category-cleaning-dom.html` | Category/listing page with packages, ratings, prices, “View details”, Add controls. |
| 3 | `/login` | REA CLI `capture-browser-scenario` | `login-evidence.json`, `login.png`, `login-a11y.txt`, `login-dom.html` | Returned public 404-style “couldn't find what you were looking for” page (no public login form observed at this route). |
| 4 | `/near-me` | REA CLI `capture-browser-scenario` | `nearme-evidence.json`, `nearme.png`, `nearme-a11y.txt`, `nearme-dom.html` | Public SEO/location-category discovery page. |
| 5 | Category page interaction: “View details” (bottom sheet) | REA CLI `capture-browser-scenario` with click action | `detail-sheet-evidence.json`, `detail-sheet-cli.log` | Confirmed service details open as an in-page sheet/modal interaction (not a standalone route in observed flow). |
| 6 | Category page interaction: Add item (cart signal) | REA CLI `capture-browser-scenario` with click action | `cart-evidence.json`, `cart-cli.log` | Captured add-to-cart interaction signal; cart/checkout requires deeper flow and was not fully completed. |

## MCP-vs-CLI note (limitation / workaround)

- An initial `capture_browser_scenario` MCP call failed schema validation because the MCP schema required nested `capture.at_end`, `capture.events`, and `capture.network` fields. This was corrected.
- For reliable artifact extraction (PNG/DOM/a11y) on this machine, captures were executed via the REA CLI (`npx rea-agents@latest capture-browser-scenario ... --evidence_output ...`) and parsed locally with a PowerShell helper (`C:\Users\ASUS\AppData\Local\Temp\opencode\uc\capture.ps1`). The resulting evidence files are listed above.

## What was NOT inspected (and why)

- Authenticated customer account pages, real checkout/payment, real address/bookings APIs: **NOT INSPECTED** (would require authentication / private user data).
- Private/internal APIs, admin/professional backoffice: **NOT INSPECTED** (not publicly accessible; not attempted).
- Full mobile device-emulation matrix: **PARTIALLY INSPECTED** (desktop headless captures + responsive implementation built; no real-device lab).

## Integrity statement

- REA was actually installed, configured, and invoked (commands above). 
- Findings in the research docs are based on captured evidence and/or clearly marked as unknown/not inspected.
- No authentication bypass, no private data access, and no private API abuse were performed.
