-- QUIZ-1185, QUIZ-1190, QUIZ-1191. What a player chose: the daily target, the
-- session length, the path, and what was dismissed today. One row a player.
-- It holds choices only. Nothing in it is a measure of progress.
CREATE TABLE IF NOT EXISTS learner_settings (
    player_id  text        PRIMARY KEY,
    settings   jsonb       NOT NULL DEFAULT '{}',
    updated_at timestamptz NOT NULL DEFAULT now()
);
