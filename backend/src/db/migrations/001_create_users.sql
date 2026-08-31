CREATE TABLE IF NOT EXISTS users (
  id          SERIAL PRIMARY KEY,
  login       TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  nickname    TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at  TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_users_login ON users(login) WHERE deleted_at IS NULL;
