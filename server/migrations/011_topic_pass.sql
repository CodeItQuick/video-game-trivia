-- QUIZ-890. Which topics of a branch a player has passed: at least 8 of 10
-- correct in one sitting drafted to that topic alone. One row per player,
-- quiz and topic, keyed like lesson_progress: the player id is a browser GUID,
-- or an Auth0 subject once there is an account.
--
-- A topic is a bank category, as the domain spells it. A renamed category
-- leaves its rows behind, and the renamed topic reads as not passed.
--
-- A pass is never cleared.
CREATE TABLE IF NOT EXISTS topic_pass (
    player_id       text        NOT NULL,
    questioner_type text        NOT NULL,
    topic           text        NOT NULL,
    passed_at       timestamptz NOT NULL,
    PRIMARY KEY (player_id, questioner_type, topic)
);
