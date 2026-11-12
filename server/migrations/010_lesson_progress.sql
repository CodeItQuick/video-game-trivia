-- QUIZ-659. Which lessons a player has started and completed. One row per
-- player and lesson, keyed like branch_progress: the player id is a browser
-- GUID, or an Auth0 subject once there is an account.
--
-- Neither stamp is ever cleared. `started_at` is written by QUIZ-660, and is in
-- the table now so that ticket needs no second migration.
--
-- A lesson id is a slug in domain/src/lessons/*.ts. A renamed id leaves its
-- rows behind, and the renamed lesson reads as not started.
CREATE TABLE IF NOT EXISTS lesson_progress (
    player_id    text        NOT NULL,
    lesson_id    text        NOT NULL,
    started_at   timestamptz,
    completed_at timestamptz,
    PRIMARY KEY (player_id, lesson_id)
);
