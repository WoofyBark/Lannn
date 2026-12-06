# HollowSpace

HollowSpace is a deliberately small Discord-service storefront UI built with React 19 and Vite. The current repository contains a static client plus a separate Express/SQLite API prototype.

## Development

```sh
npm install
npm run dev
npm test
npm run build
npm run server
```

The API requires Node.js 20+ and a writable directory for SQLite. Set `DATABASE_PATH` to an absolute persistent path in deployment; the default `./data/store.db` is relative to the process working directory.

## Deployment boundaries (read before launch)

- **GitHub Pages serves only the built static client.** It cannot run the Express API, persist SQLite, process payments, authenticate users, or redeem/claim codes.
- The API must be deployed separately to a Node-capable host and exposed over HTTPS. Configure the frontend build with `VITE_API_BASE_URL` set to the absolute API base including `/api` (for example, `https://api.example.com/api`). Set `ALLOWED_ORIGINS` on the API to the exact browser origin(s), comma-separated (for this Pages site: `https://woofybark.github.io`; no path). Requests from unlisted origins are denied. Never put secrets in Vite variables; they are embedded in public client assets.
- Configure `DATABASE_PATH` to a persistent writable SQLite file. The API creates its tables, but there is no admin/code-issuance UI, seed command, payment reconciliation or authenticated claim flow. The redemption endpoint accepts exactly three five-character groups and validates status only; it does not consume a code.
- The current server implements health, product-list and code-validation endpoints only. It does **not** include checkout, payment-provider integrations, account authentication, admin product/code issuance, order fulfillment, or a transactional redemption/claim endpoint.
- Product catalog content is currently static in `src/data.js`; the server's product table is not automatically seeded or synchronized with it.
- Payment-method descriptions are informational placeholders, not connected checkout rails. Do not accept payments or advertise delivery guarantees until providers, fulfillment, refund handling, security and legal terms are implemented and reviewed.
- The client has fallback pages for routes, but GitHub Pages is not a true SPA host. The workflow copies `index.html` to `404.html` as a fallback; verify deep-link refresh and navigation after each deployment.

## Quality gates

`npm test` runs lightweight built-in Node tests against the catalogue's invariants. `npm run build` checks that Vite can produce the static bundle. Neither is a substitute for browser-based interaction, accessibility, payment, API integration or production security testing.

## Architecture

- `src/main.jsx`: client routes and page composition
- `src/data.js`: static catalogue, payment copy and FAQ
- `src/style.css`: visual system and responsive layout
- `server/index.js`: minimal Express API and SQLite schema
- `.github/workflows/pages.yml`: static Pages build/deploy pipeline
- `DESIGN.md`: visual and interaction contract

## Brand and platform

HollowSpace is an independent service and is not affiliated with Discord Inc. Discord, Nitro and related marks belong to their respective owners.
