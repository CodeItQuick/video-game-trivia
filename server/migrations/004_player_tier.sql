-- QUIZ-075. The tier a player reached, so a returning player starts where they
-- left off instead of at easy.
-- One row per player and quiz, overwritten as the tier moves. The player id is
-- the GUID the browser keeps: no name, no email, nothing that identifies a
-- person, the same as answered_questions.
CREATE TABLE IF NOT EXISTS player_tier (
    player_id       text        NOT NULL,
    questioner_type text        NOT NULL,
    tier            text        NOT NULL,
    reached_at      timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (player_id, questioner_type)
);
