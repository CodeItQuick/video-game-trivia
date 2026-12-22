-- QUIZ-1173, QUIZ-1180. The questions of one practice or review session, fixed
-- when it starts. It holds no progress: the answers of a session are the
-- answer_event rows with its id, so a session that is left continues at its
-- first question with no answer.
CREATE TABLE IF NOT EXISTS practice_session (
    session_id text        PRIMARY KEY,
    player_id  text        NOT NULL,
    mode       text        NOT NULL,
    items      jsonb       NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS practice_session_player_idx ON practice_session (player_id, created_at DESC);
