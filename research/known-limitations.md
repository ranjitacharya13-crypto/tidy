# Known Limitations

- **No real payments:** checkout is demo (“pay after service”); no gateway/webhook integration.
- **No real notifications:** no SMS/email provider wired; no claim of delivery.
- **Professional marketplace:** foundation only (roles/architecture can be extended); no real professional onboarding/verification/assignment workflow.
- **Browser E2E:** real-browser smoke screenshots captured via REA for local pages, but no full automated Playwright click-through suite was executed in CI/local.
- **Windows Application Control:** blocked REA native addon (Ghidra/JADX) and Rollup native binary; workaround uses REA web capture and `@rollup/wasm-node` override.
- **UC auth/private flows:** Urban Company `/login` returned a public 404; modal auth/account/payment flows were not inspected. No private data accessed.
- **Rate limiting:** in-memory, single-process (demo). Not sufficient for distributed production.
- **Token storage:** JWT in localStorage (demo simplicity).
- **Test data mutation:** API tests create users/bookings; use `npm run seed` to reset demo baseline (seed resets demo catalogue/users/bookings; it does not delete all historical test users).
- **npm audit:** dependencies may report vulnerabilities; review/update carefully before production.