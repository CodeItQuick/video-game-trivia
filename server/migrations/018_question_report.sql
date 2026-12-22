-- QUIZ-1178. A player says that a question is wrong or unclear. One row for
-- each player and question, so a second report replaces the first. Read it
-- with server/scripts/list-reports.mjs.
CREATE TABLE IF NOT EXISTS question_report (
    player_id       text        NOT NULL,
    questioner_type text        NOT NULL,
    question_key    text        NOT NULL,
    question_text   text        NOT NULL,
    reason          text        NOT NULL,
    comment         text        NOT NULL DEFAULT '',
    reported_at     timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (player_id, questioner_type, question_key)
);
