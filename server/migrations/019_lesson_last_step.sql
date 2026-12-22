-- QUIZ-1186. The step a player last opened in each lesson, and when, so a
-- second device continues there. A row from before this has neither, and reads
-- as step 1 at the time the lesson was started.
ALTER TABLE lesson_progress ADD COLUMN IF NOT EXISTS last_step integer;
ALTER TABLE lesson_progress ADD COLUMN IF NOT EXISTS visited_at timestamptz;
