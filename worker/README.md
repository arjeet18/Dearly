# Dearly API (Cloudflare Workers + D1)

This is the first backend foundation for persistent shared gifts. It is not connected to the frontend yet and does not implement payments, photo uploads, or premium entitlements.

## Endpoints

- `GET /health` — basic health check.
- `POST /v1/gifts` — create a draft. Returns a random gift ID and a one-time edit capability token.
- `PATCH /v1/gifts/:id` — update a draft using `Authorization: Bearer <editToken>`.
- `POST /v1/gifts/:id/publish` — publish a draft using the same bearer token.
- `GET /v1/gifts/:id` — read published gifts only.

Edit tokens are 256-bit random values. Only their SHA-256 hashes are stored in D1. The token is returned only when the draft is created; keep it private and never place it in the public gift URL.

## Provisioning

1. Create a Cloudflare account and install Wrangler locally.
2. From this directory, create the D1 database: `npx wrangler d1 create dearly-db`.
3. Copy the returned database ID into `wrangler.toml`.
4. Set `ALLOWED_ORIGIN` to the exact deployed frontend origin (origin only; no path).
5. Apply the schema: `npx wrangler d1 migrations apply dearly-db --remote`.
6. Deploy: `npx wrangler deploy`.
7. Test `/health`, then create, publish, and read a test gift before connecting the frontend.

## Security notes and current limits

- This starter validates and bounds the gift payload, limits request bodies, uses unguessable IDs, and stores only a hash of each edit token.
- CORS is an origin policy, not authentication. Public gift links are intentionally readable by anyone who has the ID.
- Add Cloudflare rate limiting/WAF rules before public launch. Add request schema tests and abuse monitoring.
- The initial API has no owner/admin authentication, payment processing, webhook, premium entitlement, image upload, deletion endpoint, expiry policy, or consent flow.
- Do not mark a payment as paid from a browser request, screenshot, or user-submitted UTR. Add provider-signed server verification before automatic premium unlock.
- Keep all API secrets in Cloudflare environment secrets, never in Git.
- Do not commit personal PhonePe QR images, UPI IDs, phone numbers, or banking details.
- This API is not live until a Cloudflare account is provisioned, D1 is created, migrations are applied, and the worker is deployed.
