# Dearly shared-gift backend plan

Status: architecture proposal only. This document does not add a live API, database, payment flow, or photo upload. The current GitHub Pages app remains the production experience until a backend is configured and tested.

## Goals

- Keep gift creation, preview, and ordinary sharing free.
- Offer an optional ₹29 one-time premium upgrade per gift.
- Give every published gift a stable, unguessable public URL and QR destination.
- Support premium creator-character settings and recipient-photo personalisation.
- Keep payment approval and premium entitlements on the server, never in browser storage.
- Avoid requiring a custom domain for the first release.

## Recommended first backend shape

Keep the existing Vite frontend on GitHub Pages. Add a small serverless API on a managed worker platform, with:
- a relational database for gifts, orders, and entitlements;
- private object storage for uploaded photos and generated assets;
- an authenticated owner-only review interface for manual payment approval;
- short-lived, scoped upload URLs and public read endpoints for published gifts.

A Cloudflare Workers + D1 + R2 deployment is a reasonable low-operations candidate because the API can use its provider subdomain and the static site can call it without a custom domain. This is a recommendation, not a configured dependency. Confirm account availability, regional/data-handling needs, pricing, and current platform limits before provisioning.

## Core records

### gifts
- `id`: random public identifier (at least 128 bits of entropy; never sequential).
- `status`: `draft`, `published`, or `deleted`.
- `payload_json`: validated gift text/theme content; enforce a size limit.
- `created_at`, `updated_at`, `published_at`.
- `expires_at`: optional expiry chosen by the creator.

### gift_assets
- `id`, `gift_id`, `kind` (`recipient_photo`, `character_render`), private object key, MIME type, byte size, dimensions, created time.
- Store object keys, not permanent public storage URLs.
- Keep uploads private by default. Serve only through a short-lived signed URL or a deliberate public-published asset route.

### premium_orders
- `id`: random order reference.
- `gift_id`, `amount_paise` (2900), `currency` (INR), `status` (`pending`, `submitted`, `verified`, `rejected`, `refunded`).
- `payment_method` and a minimally necessary transaction reference, if manual review is enabled.
- timestamps and reviewer audit fields.

### entitlements
- `gift_id`, `tier` (`premium`), `status` (`active`, `revoked`), `granted_at`, `order_id`.
- Unique constraint on the active premium entitlement per gift/order as appropriate.
- Never accept entitlement state from the browser.

## API contract

All writes require server-side validation, rate limits, and abuse controls. Return generic errors that do not disclose private records.

- `POST /v1/gifts`: create a draft; validate and size-limit payload; return a random gift ID and edit capability token.
- `PATCH /v1/gifts/:id`: update a draft only after verifying its edit capability.
- `POST /v1/gifts/:id/publish`: publish the validated payload; return the public gift URL.
- `GET /v1/gifts/:id`: return only published gift content and explicitly publishable assets.
- `POST /v1/gifts/:id/assets/upload-intent`: authenticate edit capability, validate allowed image type and maximum size, then return a short-lived upload URL and opaque asset ID.
- `POST /v1/gifts/:id/orders`: create a pending ₹29 INR premium order; calculate amount on the server, never trust a client-supplied price.
- `POST /v1/orders/:id/payment-reference`: accept a UTR/reference for manual review; this only marks the order submitted, not paid.
- Owner-only `GET /v1/admin/orders` and `POST /v1/admin/orders/:id/decision`: require strong authentication, record reviewer and audit event, and grant entitlement only after independently checking the actual incoming credit.
- `GET /v1/gifts/:id/entitlement`: return only the public capabilities needed to render the gift; do not expose payment references or reviewer data.

For a future merchant checkout, add a provider-specific server endpoint to create a transaction and a signed webhook endpoint. Verify signatures and transaction/order/amount/currency server-side, use idempotency keys, and grant entitlements only after authoritative provider confirmation. Never treat a redirect, screenshot, browser flag, or customer-submitted UTR as verified payment.

## Photo and privacy rules

- Ask for consent before uploading a recipient's photo and explain who can view it, why it is needed, and how long it is retained.
- Validate actual file content, not just the filename or browser MIME claim. Allow only supported raster formats; reject SVG and unexpected formats.
- Enforce upload size and image-dimension limits; strip EXIF metadata and re-encode images where practical.
- Keep original uploads private. Publish only the transformed asset required by the gift, with a revocable asset identifier.
- Provide gift/asset deletion and a documented retention period. Delete orphaned uploads and expired drafts.
- Do not put photos, UTRs, payment QR images, UPI IDs, phone numbers, secrets, or personal banking details in Git.

## Security and reliability

- Use unguessable IDs and separate edit capabilities from public read access.
- Store edit capabilities hashed server-side; do not put them in public gift URLs.
- Use HTTPS, restrictive CORS for the deployed frontend origin, CSRF protection for cookie-authenticated admin actions, and rate limits.
- Keep provider secrets only in server-side environment secrets.
- Validate every request against a schema; impose payload, upload, and request-rate limits.
- Make payment webhook handling idempotent and retain an audit trail for all entitlement changes.
- Add automated tests for unauthorised reads/writes, forged payment states, duplicate webhooks, oversized uploads, and deletion.
- Back up the database and define recovery and deletion procedures.

## Rollout sequence

1. **Keep the current static app working.** No payment or premium claims are enabled by this document.
2. Provision a backend account and deploy a staging API on its provider subdomain.
3. Implement gifts and public read APIs first; migrate the share flow only after end-to-end tests.
4. Add private asset uploads, consent text, deletion, and retention controls.
5. Add owner authentication and a manual order-review queue only if the payment method is permitted for the intended receipts. A personal PhonePe QR does not itself provide a trusted payment webhook; independently verify each credit in the PhonePe/bank history.
6. Add merchant checkout only after choosing an eligible provider and obtaining its official server-side integration credentials.
7. Run security, privacy, mobile, QR-scan, and payment-state tests before switching production traffic.

## Decisions needed before implementation

- Confirm the backend provider/account to provision (Cloudflare is the suggested starting point).
- Confirm whether manual payment review is acceptable for the first premium pilot, and whether the bank/PhonePe permits the intended receipts to a personal QR.
- Choose a photo retention period and whether published gift photos should be viewable by anyone with the gift link.
- Decide whether gifts should expire automatically or remain available until deleted.

Until those decisions and the required accounts are available, the existing browser-only sharing flow remains the only live flow.