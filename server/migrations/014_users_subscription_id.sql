-- QUIZ-959. The Stripe subscription that the row follows. One account can
-- hold two subscriptions, for example after two Checkouts. Without the id,
-- the end of one of them locked the account while the other still billed.
--
-- Null for every row written before this column existed: the first
-- subscription event after the migration sets it.
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_id text;
