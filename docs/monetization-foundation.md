# Dearly monetization foundation

## Product decision and pricing

Dearly's standard gift-making, previewing, sharing, and other regular features will remain **completely free**. The only planned paid upgrade is an optional **₹29 one-time premium gift upgrade**.

The ₹29 premium experience is intended to include:
- A personalised 3D character of the gift creator, included in the gift.
- Personalisation using a picture of the person the gift is being shared with.
- A personalised QR code that opens the finished gift directly.

All other Dearly features are free. The QR destination is now defined: scanning it opens the corresponding published Dearly gift. The QR should be visually personalised with a tasteful frame/design that can incorporate the recipient's picture, while keeping the actual QR modules high-contrast and unobstructed so phones can scan it reliably. The 3D character and recipient-picture personalisation are part of the premium gift experience; they should not be represented as already implemented.

The owner currently receives UPI payments using a **personal PhonePe QR**. No custom domain is required for the first version.

## Current architecture

- Dearly is a static Vite app deployed to GitHub Pages by `.github/workflows/pages.yml`.
- Gift share links are generated in the browser by `src/share.ts`; gift payloads are encoded in the URL fragment.
- The fragment is not sent to the hosting server. Anyone with the full link can read the gift text.
- Photos and voice recordings are not included in the current share payload.
- The current app has no account system, application server, or payment integration.

## Personal PhonePe QR: safe first-stage plan

A personal QR can be displayed as a manual payment option only if its use for the intended sales is permitted by the user's bank/app terms and applicable rules. It is not a PhonePe merchant checkout integration and does not provide Dearly with an automatic payment confirmation API or signed webhook.

For a cautious MVP:

1. Keep standard gift creation, preview, sharing, and all non-premium features free.
2. Offer the optional premium personalisation package for a one-time **₹29 per gift/order**.
3. If the owner elects to accept a manual payment, show the payment QR and fixed amount with a clear order reference to the customer.
4. Let the customer submit a UTR/UPI transaction reference and mark the order **pending review**. Do not ask for a UPI PIN, OTP, password, or bank credentials.
5. The owner independently checks the actual incoming credit in their PhonePe/bank transaction history. A screenshot, customer claim, redirect, URL parameter, or editable browser storage is not proof of payment.
6. Only after independent verification should the owner issue/enable the premium deliverable through a controlled process. Do not automatically unlock premium features from a client-side "I paid" button.

Do not publish the owner's QR image, UPI ID, phone number, or other payment identifiers in the public repository unless the owner explicitly chooses to make them public. Do not commit private banking information or credentials.

## Important technical boundary

GitHub Pages serves static files. It cannot securely store orders, approve payments, or protect premium entitlements by itself. A client-side flag, query parameter, local-storage value, or uploaded payment screenshot can be forged.

If automated or remote premium unlocking is required, add a small server-side service/database and use a merchant payment provider that supplies transaction-specific checkout plus server-to-server payment verification. Never put provider secret keys in browser JavaScript or GitHub source.

## Rollout

### Phase 1 — Product and manual pilot

- Keep every standard Dearly feature free.
- Set the optional premium personalisation package at **₹29 one-time per gift/order**.
- Build the 3D character, recipient-picture personalisation, and personalised QR experience. The QR should resolve to that gift's share URL.
- Design the QR frame so any recipient photo or decoration stays outside the scannable code area.
- Define how uploaded pictures are handled, shared, retained, and deleted; obtain appropriate user consent.
- If a personal QR is used, confirm with the bank/PhonePe that the account and QR may be used for the intended business receipts.
- Keep manual payment verification and approval outside the static website until a secure backend exists.

### Phase 2 — Secure automation (optional)

- Consider PhonePe's merchant onboarding or another supported merchant checkout provider.
- Confirm eligibility, KYC, fees, settlement, refund handling, and integration availability directly with the provider.
- Add a serverless API for order creation and verified payment notifications.
- Use stable order IDs that do not expose gift contents; verify provider signatures server-side and process notifications idempotently.
- Unlock premium entitlements only after a verified server-side success.

### Phase 3 — Test before launch

- Test pending, paid, cancelled, failed, duplicate, and disputed payments.
- Ensure editing local storage or URL parameters cannot unlock premium features.
- Test QR scanning on multiple phone cameras and screens, including printed output.
- Test the free experience and premium personalisation on desktop and mobile.
- Publish clear pricing, delivery, privacy, and refund information.

## Decisions still required

1. Confirm whether the personal QR may be used for the intended commercial receipts, or obtain a merchant QR/account.
2. Finalise how the 3D character is created and how the recipient's picture is incorporated.
3. Decide whether manual payment review is acceptable for the pilot, or whether automated checkout is required.

Until these are settled, do not add a fake checkout button or claim that premium payments are live.
