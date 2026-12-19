-- QUIZ-952. One row per account, keyed by the Auth0 subject. QUIZ-139 decided
-- against this table on 2026-08-31, and QUIZ-951 reopened it on 2026-12-19:
-- a Stripe subscription is a fact that Auth0 does not hold and that every
-- device must see.
--
-- It holds the billing state only. A browser GUID never gets a row, because
-- only a verified account can start a Checkout.
--
-- subscription_status is the Stripe status, for example active or canceled.
-- A row with no subscription yet has a customer and a null status.
CREATE TABLE IF NOT EXISTS users (
    player_id           text        PRIMARY KEY,
    stripe_customer_id  text        UNIQUE,
    subscription_status text,
    current_period_end  timestamptz,
    created_at          timestamptz NOT NULL DEFAULT now(),
    updated_at          timestamptz NOT NULL DEFAULT now()
);
