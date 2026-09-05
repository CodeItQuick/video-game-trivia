-- QUIZ-150. The net MMR a player has earned on one branch, across every sitting.
-- One row per player and quiz, the same keying as player_tier, and holding
-- nothing that identifies a person: the player id is a browser GUID, or an
-- Auth0 subject once there is an account.
--
-- Stored rather than derived from answered_questions, which holds the rows it
-- could be computed from. A question key is a hash of the question's wording,
-- and this project rewords questions, so a derived total falls silently the
-- moment somebody sharpens one. See
-- docs/adr/0001-store-branch-progress-rather-than-derive-it.md.
--
-- `progress` never goes below zero: a wrong answer subtracts only what is there
-- to subtract, so a player at the floor who answers correctly moves at once.
-- `completed_at` is set the first time progress reaches the branch threshold and
-- is never cleared, because progress is live and may fall afterwards.
CREATE TABLE IF NOT EXISTS branch_progress (
    player_id       text        NOT NULL,
    questioner_type text        NOT NULL,
    progress        integer     NOT NULL DEFAULT 0,
    completed_at    timestamptz,
    updated_at      timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (player_id, questioner_type)
);
