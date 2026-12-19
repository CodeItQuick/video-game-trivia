-- QUIZ-958. The Stripe `created` time of the last subscription event that
-- changed the row. Stripe does not deliver events in order, so an older
-- event that arrives late must not undo a newer one, for example an
-- `updated` (active) that arrives after the `deleted`.
--
-- Null for every row written before this column existed: the first event
-- after the migration sets it.
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_event_at timestamptz;
