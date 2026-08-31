-- QUIZ-110. The player who sat a finished session.
-- Nullable on purpose. Rows written before this cannot be attributed to
-- anybody, and guessing from player_name would attribute one person's result to
-- another with the same name. player_name stays exactly as it was: it is a
-- display name the player typed, not an identity.
-- The value is the same key answered_questions and player_tier use: a browser
-- GUID, or an Auth0 subject once the player has an account (QUIZ-135).
ALTER TABLE results ADD COLUMN IF NOT EXISTS player_id text;

CREATE INDEX IF NOT EXISTS results_player_id_idx ON results (player_id, completed_at DESC);
