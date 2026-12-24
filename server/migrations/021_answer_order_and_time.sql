-- QUIZ-1244. What an answer row does not say yet: the four answers in the order
-- in which the player saw them, and the time that the question was on the
-- screen. Both are null on a row from before this.
ALTER TABLE answer_event ADD COLUMN IF NOT EXISTS answer_order text[];
ALTER TABLE answer_event ADD COLUMN IF NOT EXISTS active_ms integer;

-- Every question a player was shown. One with no row in answer_event was
-- abandoned. It has a table of its own, so that no measure of the learning loop
-- can count it as a wrong answer.
CREATE TABLE IF NOT EXISTS question_display (
    player_id       text        NOT NULL,
    session_id      text        NOT NULL,
    questioner_type text        NOT NULL,
    question_key    text        NOT NULL,
    displayed_at    timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (player_id, session_id, question_key)
);
