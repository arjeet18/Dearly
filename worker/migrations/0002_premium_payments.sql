ALTER TABLE gifts ADD COLUMN premium_paid INTEGER NOT NULL DEFAULT 0;
ALTER TABLE gifts ADD COLUMN premium_payment_id TEXT;

CREATE TABLE IF NOT EXISTS premium_orders (
  id TEXT PRIMARY KEY,
  gift_id TEXT NOT NULL REFERENCES gifts(id),
  razorpay_order_id TEXT NOT NULL UNIQUE,
  razorpay_payment_id TEXT UNIQUE,
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('created', 'captured', 'failed')),
  created_at TEXT NOT NULL,
  captured_at TEXT
);
CREATE INDEX IF NOT EXISTS premium_orders_gift_id ON premium_orders(gift_id);
