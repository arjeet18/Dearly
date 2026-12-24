CREATE TABLE IF NOT EXISTS gifts (
  id TEXT PRIMARY KEY,
  status TEXT NOT NULL CHECK (status IN ('draft', 'published', 'deleted')),
  payload_json TEXT NOT NULL,
  edit_token_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT
);

CREATE INDEX IF NOT EXISTS gifts_status_updated_at
  ON gifts (status, updated_at);

-- Premium orders and uploaded assets will be introduced in later migrations
-- after payment verification, consent, and retention flows are implemented.