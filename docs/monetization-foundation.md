# Dearly monetization foundation

## Product decision

Dearly will keep a useful free tier and offer a small, one-time purchase for premium gift experiences. The first paid benefits under consideration are premium designs, animations, and printable downloads. No custom domain purchase is required for this first version.

## Current architecture

- Dearly is a static Vite app deployed to GitHub Pages by `.github/workflows/pages.yml`.
- Gift share links are generated in the browser by `src/share.ts`; the gift payload is encoded in the URL fragment.
- The fragment is not sent to the hosting server. Anyone who has the full link can read the gift text.
- Photos and voice recordings are not included in the current share payload.
- The current app has no account system, application server, or payment integration.

## Important payment boundary

A static browser app must not decide that a payment succeeded based only on a query parameter, local storage value, or client-side flag. Those values can be edited by the visitor. A trustworthy paid entitlement needs server-side verification of the payment provider's signed webhook (or an equivalent server-to-server verification) before premium access is granted.

Do not put payment-provider secret keys in this repository or in browser JavaScript.

## Proposed rollout

### Phase 1 — Define the offer

- Keep creating and sharing a basic gift free.
- Offer premium designs, animations, and printable downloads as optional one-time upgrades.
- Decide the exact premium feature list, price, refund policy, and payment provider before wiring checkout.
- Clearly label which features are free and which require an upgrade.

### Phase 2 — Add a minimal payment service

- Keep the static Dearly frontend and GitHub Pages deployment.
- Add a small serverless API for creating checkout sessions and receiving payment webhooks.
- Create a stable gift/order identifier that does not expose the gift contents.
- Verify webhook signatures on the server and record only the minimum order/entitlement data needed.
- Grant an entitlement only after verified payment; make webhook processing idempotent.
- Never trust a browser redirect as proof of payment.

### Phase 3 — Connect premium access

- The frontend asks the API to create a checkout session for a specific order.
- After checkout, the frontend asks the API for the order's verified entitlement.
- Premium export/design actions are enabled only when the API confirms the entitlement.
- Keep a graceful free experience if the payment service is unavailable.

### Phase 4 — Test before launch

- Test successful, cancelled, failed, and duplicate webhook deliveries.
- Test that editing local storage or URL parameters cannot unlock premium features.
- Test payment on desktop and mobile.
- Publish clear pricing and refund information before accepting real payments.

## Decisions still required

1. Payment provider and the country/currency in which Dearly will collect payments.
2. Exact one-time price and premium feature bundle.
3. Where to host the small serverless payment API and its order database.

Until these are decided, do not add a fake checkout button or claim that premium payments are live.
