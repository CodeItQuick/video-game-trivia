-- QUIZ-099. One sitting in progress per row, so two serverless instances agree
-- about a session the player has not finished yet.
-- The snapshot is opaque text, base64 of gzipped JSON, because the shape is the
-- domain object graph and nothing queries inside it.
CREATE TABLE IF NOT EXISTS sessions (
    session_id text        PRIMARY KEY,
    snapshot   text        NOT NULL,
    updated_at timestamptz NOT NULL DEFAULT now()
);
