-- QUIZ-027. One finished sitting per row.
-- The payload is jsonb rather than wide columns because StatisticsData still
-- changes shape. Filtering (QUIZ-029) uses the typed columns beside it.
CREATE TABLE IF NOT EXISTS results (
    session_id      text        PRIMARY KEY,
    questioner_type text        NOT NULL,
    player_name     text,
    completed_at    timestamptz NOT NULL,
    statistics      jsonb       NOT NULL
);

CREATE INDEX IF NOT EXISTS results_questioner_type_idx ON results (questioner_type);
CREATE INDEX IF NOT EXISTS results_completed_at_idx ON results (completed_at DESC);
