CREATE TABLE IF NOT EXISTS iap_transactions (
  id                  SERIAL PRIMARY KEY,
  user_id             INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  apple_transaction_id TEXT NOT NULL UNIQUE,
  product_id          TEXT NOT NULL,
  coins_granted       INTEGER NOT NULL,
  verified_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_iap_user ON iap_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_iap_transaction ON iap_transactions(apple_transaction_id);
