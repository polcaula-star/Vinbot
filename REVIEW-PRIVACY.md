# Release checklist — do not merge yet
- Logo is a provisional vector interpretation of the mascot star; replace with exact approved mascot artwork.
- Legal pages are deliberately marked draft and noindex. Complete legal name, NIF, address, contact, registry, controller and vendor/data-transfer details; review LSSI, GDPR and consumer rules, app checkout, trial, renewal and withdrawal.
- Scope is the marketing site, not start.vinbot.app. Audit the app, payment and AI processors, data retention and actual cookies independently.
- Confirm Cloudflare Pages routing and security headers, HTTPS/HSTS, Access and OAuth protection, no secrets exposed, no third-party connections before explicit video loading. No analytics or ads are enabled; do not install them without consent integration.
- Check four languages, responsive layout, screenshot contents, pricing, video consent and navigation. The presentation only loads same-origin media automatically. Replace local icon fallback with approved first-party full icon pack if needed.
- Keep PR open; no production deployment until legal approval and live browser tests.
