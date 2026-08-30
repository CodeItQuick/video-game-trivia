-- QUIZ-077. How many finished sittings scored what, per quiz.
-- A counter, not an identity: there is no player id, no session id and no time
-- here, so a row cannot be traced back to anybody. The count is the whole point.
CREATE TABLE IF NOT EXISTS score_histogram (
    questioner_type text    NOT NULL,
    score           integer NOT NULL,
    plays           integer NOT NULL DEFAULT 0,
    PRIMARY KEY (questioner_type, score)
);
