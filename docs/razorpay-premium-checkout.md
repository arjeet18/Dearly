# Razorpay premium checkout setup

Dearly Premium is a one-time INR 29 purchase (2900 paise). Razorpay Standard Checkout can present the payment methods enabled for the merchant account, including UPI apps and cards. Mobile UPI Intent can open a customer's chosen UPI app; desktop checkout can offer a QR where supported.

## Production setup required
1. Create and complete verification for a Razorpay merchant account at https://razorpay.com.
2. Generate Test Mode API keys first.
3. Add encrypted Worker secrets named `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in Cloudflare. Never put the Key Secret in GitHub or frontend code.
4. Run `worker/migrations/0002_premium_payments.sql` against D1 database `dearly-db`.
5. Deploy the updated `worker/src/index.js` to the existing Worker. The current Cloudflare dashboard setup was manually pasted, so update that editor or connect the repository before live use.
6. Test a complete payment in Test Mode, then use Live Mode keys only after account approval and website review.

## Endpoints
- `POST /v1/premium/orders` accepts a published `giftId` and creates a server-side order for exactly ₹29.
- `POST /v1/premium/verify` verifies the Checkout HMAC and independently fetches the payment from Razorpay. It checks order, amount, INR currency and captured status before granting the gift entitlement.
- `GET /v1/gifts/:id` returns a `premium` boolean.

No screenshots or browser-only success flags are accepted as proof. The feature remains inactive until merchant approval, Worker secrets, D1 migration and Worker deployment are complete.
