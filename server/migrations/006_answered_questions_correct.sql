-- QUIZ-079. Whether the player got it right, so a wrong answer can come back.
-- Null for every row written before this column existed: those sittings were
-- recorded without an outcome, and a null is not a wrong answer.
ALTER TABLE answered_questions ADD COLUMN IF NOT EXISTS correct boolean;
