-- QUIZ-074. One row per question a player has already been asked, so a second
-- sitting is not a rerun of the first.
-- The player id is the GUID the browser keeps in localStorage. Nothing here
-- identifies a person: no name, no email, and a player who clears their storage
-- becomes a new one.
CREATE TABLE IF NOT EXISTS answered_questions (
    player_id       text        NOT NULL,
    questioner_type text        NOT NULL,
    question_key    text        NOT NULL,
    answered_at     timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (player_id, questioner_type, question_key)
);
