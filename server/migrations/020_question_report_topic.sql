-- QUIZ-1243. The topic of a reported question, so the reports of one topic can be
-- read together. A report from before this has none.
ALTER TABLE question_report ADD COLUMN IF NOT EXISTS topic text;
