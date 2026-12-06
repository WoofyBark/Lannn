# Deployment configuration and API contract

## Static frontend (GitHub Pages)

Set `VITE_API_BASE_URL` at build time to the deployed API's absolute base URL including `/api`, for example `https://api.example.com/api`. Vite variables are public in the compiled client: never place credentials or secrets in them.

GitHub Pages only hosts the static client; it does not run Express or persist SQLite. Deep-link fallback is configured in the Pages workflow, but verify route refreshes after deployment.

## API host

Required/recommended environment:

- `PORT`: listen port (default 3001).
- `DATABASE_PATH`: persistent writable SQLite file path (default `./data/store.db`; do not use ephemeral storage for production).
- `ALLOWED_ORIGINS`: comma-separated exact browser origins. For this project Pages deployment, the origin is `https://woofybark.github.io` (origin only; no `/Lannn/` path). Add your own production domain if applicable. Cross-origin browser requests are denied unless explicitly allowed.

The API initializes the SQLite tables at startup and exposes:
- `GET /api/health`
- `GET /api/products` (database rows only; no automatic catalogue seed/sync)
- `POST /api/redeem/validate` (checks code status only)

Validation requires a code shaped as three groups of five alphanumeric characters separated by hyphens. It does not authenticate a customer, consume a code, or perform fulfillment. No admin/code issuance interface or seed utility exists. Payment processors, orders, refunds, authentication and claim transactions are not implemented.

## Before accepting orders

Do not enable real payment collection until authenticated order creation, provider webhook verification, idempotent fulfillment, transactional code claiming, audit logging, refund/dispute handling, persistent backups, legal/privacy documents, and operational monitoring have been implemented and tested. Browser visual and end-to-end tests are not currently part of CI.
