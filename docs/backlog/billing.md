# Backlog — Billing

Payments through Stripe. See `README.md` for the index of all theme files.

---

## E68 — Stripe Payments

Filed on 2026-12-19, from a question about how to monetize the app. A player
pays through Stripe Checkout, and the server keeps one entitlement for each
Auth0 `sub`. Stripe hosts the card form and the billing portal, so the app
builds no card form and stores no card data.

**Conflicts to settle first.** The product vision in `README.md` sells content
to vendors (E12), not access to players. QUIZ-139 decided that no `users`
table is owed. The entitlement table in QUIZ-952 holds only billing state, but
it is still a table of facts about a user. QUIZ-951 settles both before any
code is written.

**Rules.** All work runs in Stripe test mode until QUIZ-955. No card number,
bank number or live key goes into the repository or a test. The keys live in
Vercel environment variables and in `server/.env`. The webhook route verifies
the Stripe signature on the raw body before it reads the event.

**Out of scope.** Tax, coupons, invoices and refunds. The Stripe dashboard
handles them. Turn them on there when they are needed.

### QUIZ-951 · Decide what a player pays for
**Type:** Spike | **Priority:** P2 | **Status:** Open
**Discovered by:** the monetization question on 2026-12-19.

Nothing says which content is paid, at what price, or whether a payment is a
subscription or one purchase. QUIZ-952 to QUIZ-954 change shape with each
answer. A one-time purchase needs no portal and no cancellation path, so
QUIZ-954 is skipped. The answer also amends the product vision in `README.md`
or explains why players pay alongside the vendor licensing of E12.

**Value alone:** the paid line, the price and the billing model are decided
before a route or a table exists.

**Acceptance Criteria:**
- The ticket records what is free and what is paid, for example one free branch
  per track
- The ticket records the price and the billing model: subscription or one
  purchase
- The ticket records whether the QUIZ-139 decision changes, and why
- The product vision in `README.md` agrees with the decision

### QUIZ-952 · A signed-in player pays, and the server records it
**Type:** Feature | **Priority:** P2 | **Status:** Open
**Depends on:** QUIZ-951
**Discovered by:** the monetization question on 2026-12-19.

Add migration `012_entitlement.sql`: one row for each `sub`, with the Stripe
customer id, the status and the end of the paid period. Add
`POST /api/checkout`, which creates a Checkout Session with
`client_reference_id` set to the `sub` and returns its URL. Add
`POST /api/stripe/webhook`. Fastify must give this route the raw body, or the
signature check fails. The route handles `checkout.session.completed` and
upserts the entitlement. A repeated event must leave the same row.

**Value alone:** a test-mode payment ends in an entitlement row, and
`GET /api/entitlement` reports it. Nothing is gated yet.

**Acceptance Criteria:**
- A test-mode Checkout with a Stripe test card creates one entitlement row for
  the `sub`
- An event with a bad signature gets a 400 and changes no row
- The same event sent twice leaves one row
- An anonymous player cannot start a Checkout
- `npm run check:schema` in `server/` knows migration 012

### QUIZ-953 · Paid content is locked without an entitlement
**Type:** Feature | **Priority:** P2 | **Status:** Open
**Depends on:** QUIZ-952
**Discovered by:** the monetization question on 2026-12-19.

The server refuses the paid content that QUIZ-951 names to a player with no
active entitlement. The frontend shows the locked content with an upgrade
button that starts the Checkout from QUIZ-952. The server check is the gate.
The frontend lock is only the message.

**Value alone:** the free and paid lines from QUIZ-951 hold in the app, and a
test payment unlocks the paid content.

**Acceptance Criteria:**
- A request for paid content with no entitlement gets a 402 or 403 from the
  server, not only a hidden button
- A player with an active entitlement gets the content
- The free content works for an anonymous player as it does today
- An e2e spec covers the locked view and the upgrade button

### QUIZ-954 · A paying player cancels or changes the card
**Type:** Feature | **Priority:** P3 | **Status:** Open
**Depends on:** QUIZ-953
**Discovered by:** the monetization question on 2026-12-19.

Add `POST /api/billing-portal`, which returns a Stripe Customer Portal URL for
the customer of the `sub`. The webhook handles
`customer.subscription.updated` and `customer.subscription.deleted`, so a
cancellation ends the entitlement at the end of the paid period. Skip this
ticket if QUIZ-951 chooses one purchase.

**Value alone:** a player can leave without help, and a cancellation locks the
paid content again.

**Acceptance Criteria:**
- A signed-in player with a customer id gets a portal URL
- A player with no customer id gets a 404
- A test-mode cancellation keeps access until the period end, then removes it

### QUIZ-955 · Take live payments in production
**Type:** Infrastructure | **Priority:** P3 | **Status:** Open
**Depends on:** QUIZ-953
**Discovered by:** the monetization question on 2026-12-19.

The person sets the live `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` and the
price id in the Vercel production environment, and registers the production
webhook endpoint in Stripe. Preview deploys keep the test keys. Each preview
alias needs its own test-mode webhook endpoint, as each needs its own Auth0
callback. The deploy runs `npm run migrate -- 012` first.

**Value alone:** a real player can pay, and the money reaches the Stripe
account.

**Acceptance Criteria:**
- Production uses live keys, and every preview deploy uses test keys
- One live payment of the lowest price ends in an entitlement row, and a refund
  from the dashboard reverses it
- `NOW.md` records the migration 012 deploy rule under "On the radar"

---

## Summary Table

| ID | Title | Epic | Priority | Complete? |
|----|-------|------|----------|-----------|
| QUIZ-951 | Decide what a player pays for | E68 Stripe Payments | P2 | No |
| QUIZ-952 | A signed-in player pays, and the server records it | E68 Stripe Payments | P2 | No |
| QUIZ-953 | Paid content is locked without an entitlement | E68 Stripe Payments | P2 | No |
| QUIZ-954 | A paying player cancels or changes the card | E68 Stripe Payments | P3 | No |
| QUIZ-955 | Take live payments in production | E68 Stripe Payments | P3 | No |
