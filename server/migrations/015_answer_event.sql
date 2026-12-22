-- QUIZ-1170. Every answer a player gave, one row for each question of a
-- sitting. answered_questions keeps only the latest outcome of a question, so
-- a mistake, a review date and a weak topic cannot be calculated from it. See
-- docs/adr/0005-keep-every-answer.md.
--
-- The texts are stored because question_key is a hash of the wording, so a
-- reworded question gets a new key and the old one resolves to nothing.
--
-- source is quiz, practice, review or earlier. An earlier row was copied from
-- answered_questions, which kept no chosen answer.
CREATE TABLE IF NOT EXISTS answer_event (
    id              bigserial   PRIMARY KEY,
    player_id       text        NOT NULL,
    session_id      text        NOT NULL,
    questioner_type text        NOT NULL,
    question_key    text        NOT NULL,
    claim_id        text,
    topic           text,
    question_text   text        NOT NULL DEFAULT '',
    setup           text        NOT NULL DEFAULT '',
    chosen_answer   text,
    correct_answer  text        NOT NULL DEFAULT '',
    is_correct      boolean     NOT NULL,
    source          text        NOT NULL,
    answered_at     timestamptz NOT NULL DEFAULT now(),
    -- A repeated request adds no second row.
    UNIQUE (player_id, session_id, question_key)
);

CREATE INDEX IF NOT EXISTS answer_event_player_idx ON answer_event (player_id, answered_at);

-- The mistakes players already had. A question with any event is left out, so
-- this file can run again without a copy of an answer the app recorded itself.
INSERT INTO answer_event (player_id, session_id, questioner_type, question_key, is_correct, source, answered_at)
SELECT player_id, 'earlier', questioner_type, question_key, false, 'earlier', answered_at
FROM answered_questions
WHERE correct IS FALSE
  AND questioner_type NOT IN ('mbti', 'work-style', 'leadership')
  AND NOT EXISTS (
      SELECT 1 FROM answer_event known
      WHERE known.player_id = answered_questions.player_id
        AND known.questioner_type = answered_questions.questioner_type
        AND known.question_key = answered_questions.question_key
  )
ON CONFLICT DO NOTHING;
