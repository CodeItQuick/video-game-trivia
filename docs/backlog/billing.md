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
**Type:** Spike | **Priority:** P2 | **Status:** ✅ Done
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

**Decided 2026-12-19 by the user:**

- **Paid line.** The first branch of each track is free, with its quiz and
  its lessons. Every other branch needs an entitlement. The role test and the
  quizzes that no track places stay free, because they are not branches.
- **Billing model.** A monthly subscription, so QUIZ-954 stays in scope.
- **Price.** 9 CAD a month, changed from $9 USD by the user on 2026-12-19,
  when the Stripe price turned out to be in CAD. The person creates the price in the Stripe
  dashboard, and the server reads its id from `STRIPE_PRICE_ID`.
- **QUIZ-139.** Reopened. A `users` table holds the billing state, keyed by
  the Auth0 `sub`.
- **An unconfigured deployment.** With no Stripe keys, nothing is locked, as
  a deployment with no Auth0 tenant stays anonymous.

**Shipped:** the decision above, in this ticket, in QUIZ-139 and in the
product vision of `README.md`.

### QUIZ-952 · A signed-in player pays, and the server records it
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-951
**Discovered by:** the monetization question on 2026-12-19.

Add migration `012_users.sql` (renamed from `012_entitlement.sql` when
QUIZ-951 reopened QUIZ-139): one row for each `sub`, with the Stripe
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

**Built 2026-12-19, not yet run against Stripe.** `server/src/users.js`,
`server/src/stripe.js`, migration `012_users.sql` and three routes in
`server/src/app.js`: `POST /api/checkout`, `POST /api/stripe/webhook` and
`GET /api/billing`. No Stripe SDK: three form POSTs and an HMAC check through
`fetch` and `node:crypto`. The webhook reads its JSON as a raw string in a
scoped Fastify parser. `server/tests/stripe.test.js`,
`server/tests/users.test.js` and `server/tests/billing-route.test.js` cover a
bad signature, an old signature, a repeated event, an out-of-order event, a
past-due status, an anonymous Checkout and the schema check. The ticket stays
open on its first criterion, which needs the person's Stripe test keys:

1. Create a 9 CAD monthly price in Stripe test mode. Done: `price_1UoIxaJnhumdhkcLrYgPzhOI`.
2. Put `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID` and `STRIPE_WEBHOOK_SECRET` in
   `server/.env`.
3. Run `npm run migrate -- 012` in `server/`.
4. Run `stripe listen --events checkout.session.completed,customer.subscription.created,customer.subscription.updated,customer.subscription.deleted --forward-to localhost:3000/api/stripe/webhook`.
   Stripe CLI 1.57 refuses `stripe listen` without `--events`. Put the
   `whsec_` secret that it prints in `STRIPE_WEBHOOK_SECRET`.
5. Pay with the Stripe test card while logged in, then check the `users` row.

**Checked 2026-12-19 in Stripe test mode.** `createCheckoutUrl` made a
subscription Checkout on `checkout.stripe.com` with the test key. The
`STRIPE_PRICE_ID` in `server/.env` held a product id (`prod_…`), which
Stripe refused as "No such price". It now holds the price of that product,
`price_1UoIxaJnhumdhkcLrYgPzhOI`, 900 a month in CAD, and a Checkout from the
file works. `server/.env` now has `AUTH0_DOMAIN` and `AUTH0_AUDIENCE`, copied
from `frontend/.env.local`.

**Shipped:** 2026-12-19, in commits `934dc1d6` and `8b71a1df`. The user paid
in Stripe test mode with the test card while logged in. `stripe listen`
forwarded `checkout.session.completed`, `customer.subscription.created` and
`customer.subscription.updated`, and the webhook answered 200 to each. The
`users` table holds one row for the account, with a customer id, the status
`active` and a period end of 2027-01-19. The route that reports it is
`GET /api/billing`, not the `GET /api/entitlement` that the value line names.
Migrations 011 and 012 are applied to the database in `server/.env`, and
`npm run check:schema` reports it up to date.

On Vercel, `@vercel/node` can read the request body before Fastify sees it.
If the first preview webhook gets a 400 for a good signature, that is the
cause.

### QUIZ-953 · Paid content is locked without an entitlement
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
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

**Built 2026-12-19.** `domain/src/paid-branch.ts` holds the rule.
`GET /api/` and `GET /api/lessons/:id` answer 402 to a paid branch without a
subscription, and `GET /api/track` marks each branch `locked`. The track page
shows "Subscribers only" and a Subscribe button, and a locked lesson says
why. `LessonPage.vue` now sends the token, or a subscriber would be locked
out of every paid lesson. `e2e/billing.spec.ts` covers the locked view and
the button. The ticket stays open on its second criterion: no test has a
verified Auth0 token, so the subscriber path is covered only through
`users.isEntitled` in the unit tests. The QUIZ-952 test-mode run closes it.

**Shipped:** 2026-12-19, in commits `2e0f8719`, `934dc1d6`, `992e8fe9` and
`656ee4e4`. After the QUIZ-952 payment, the user reported that a paid branch
opens on `localhost:3000` while logged in. This is the subscriber criterion,
checked by hand and not by a test. `656ee4e4` made the track page say "Your
login expired" and start a new login when Auth0 gives no token, which was the
first failure of the run.

### QUIZ-954 · A paying player cancels or changes the card
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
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

**Built 2026-12-19.** `POST /api/billing-portal` answers a portal URL, or 404
with no customer. The webhook writes `customer.subscription.updated` and
`customer.subscription.deleted`, so a cancellation at the period end stays
`active` until Stripe deletes the subscription. The track page shows "Manage
subscription" to a subscriber. Open on the test-mode cancellation, which
needs the same setup as QUIZ-952.

**Shipped:** 2026-12-19, in commits `934dc1d6` and `992e8fe9`. In Stripe test
mode, the user opened the portal from "Manage subscription" and cancelled.
Stripe set `cancel_at_period_end`, the webhook answered 200 to two
`customer.subscription.updated` events, and the `users` row stayed `active`
until 2027-01-19. The agent then cancelled the test subscription at once with
`stripe subscriptions cancel`, to stand in for the end of the period, and the
webhook wrote `canceled` within four seconds. The 404 for a player with no
customer id is checked by reading `POST /api/billing-portal` only. No test
covers it, because no test has a verified Auth0 token.

### QUIZ-956 · Deleting an account leaves its subscription billing
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-952
**Discovered by:** building QUIZ-952 on 2026-12-19.

`DELETE /api/me` (QUIZ-138) deletes every row keyed to the account, but it
does not cancel the Stripe subscription. If it deletes the `users` row, the
server forgets which customer pays, and Stripe keeps charging 9 CAD a month with
no way to log in and cancel. QUIZ-952 therefore leaves the `users` row in
place on a deletion.

**Value alone:** a player who deletes the account stops paying for it.

**Acceptance Criteria:**
- Deleting an account with an active subscription cancels it in Stripe
- The `users` row goes only after Stripe confirms the cancellation
- An account with no subscription deletes as it does today

**Shipped:** 2026-12-19. `didCancelSubscriptions` in `server/src/stripe.js`
lists the subscriptions of the customer and cancels each live one.
`didEndBilling` in `server/src/app.js` forgets the `users` row only when
Stripe confirmed each cancellation, and `DELETE /api/me` answers
`billingEnded`. An account with no customer loses its row at once. Tested
with a fake Stripe in `server/tests/stripe.test.js` and
`server/tests/users.test.js`, not yet in Stripe test mode.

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

### QUIZ-957 · An account deletion removes the login while the subscription still bills
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-956
**Discovered by:** the E68 adversarial review on 2026-12-19.

When Stripe refuses or fails the cancellation, `didEndBilling` keeps the
`users` row, but `DELETE /api/me` in `server/src/app.js` still deletes the
Auth0 user and answers `deleted: true`. No client reads `billingEnded`, and
nothing tries the cancellation again. The player cannot log in to cancel, and
Stripe keeps charging. The Stripe calls in `server/src/stripe.js` have no
timeout, so a Stripe call that hangs holds the request after the local rows
are gone.

**Value alone:** an account is deleted only when nothing still bills it.

**Acceptance Criteria:**
- When the cancellation fails, `DELETE /api/me` answers 502 and deletes nothing
- Each Stripe call stops after a timeout, and the route answers 502
- An account with no subscription deletes as it does today

**Shipped:** 2026-12-19, in commit `6cd2d4c6`. `DELETE /api/me` in `server/src/app.js` now calls `didEndBilling` before it deletes anything, and answers 502 with `deleted: false` when billing does not end. Each Stripe call in `server/src/stripe.js` carries `AbortSignal.timeout(10_000)`, checked by a test in `server/tests/stripe.test.js`. The route itself has no test, because no test has a verified Auth0 token.

### QUIZ-958 · A late subscription event opens a cancelled account again
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-952
**Discovered by:** the E68 adversarial review on 2026-12-19.

`applyEvent` in `server/src/stripe.js` and `recordSubscription` in
`server/src/users.js` write the status of each event over the stored one, with
no check of the event time. Stripe does not deliver events in order. A
`customer.subscription.updated` (active) that arrives after
`customer.subscription.deleted` opens the paid branches again for nothing. A
script that sends updated (created 100), deleted (created 300), then updated
(created 200) leaves the account entitled.

**Value alone:** a cancellation stays a cancellation, whatever the delivery
order.

**Acceptance Criteria:**
- The row stores the `created` time of the last event that it applied
- An event older than the stored time changes nothing
- A migration adds the column, and `npm run check:schema` knows it

**Shipped:** 2026-12-19, in commit `39138dc3`. Migration `013_users_last_event.sql` adds `users.last_event_at`. `applyEvent` passes the `created` time of each subscription event, and both stores skip an event that is strictly older than the stored one. Two tests in `server/tests/stripe.test.js` cover a late update after a deletion and a newer update. The SQL guard has no test against a real Postgres. Two events in the same second both apply, in arrival order.

### QUIZ-959 · One account can hold two subscriptions
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-952
**Discovered by:** the E68 adversarial review on 2026-12-19.

`POST /api/checkout` does not refuse an account that already pays, so two
tabs or a direct POST make a second subscription on the same customer. The
`users` row holds no subscription id. When one of the two subscriptions is
deleted, the account locks while the other one still bills.

**Value alone:** a player pays once, and access follows what Stripe bills.

**Acceptance Criteria:**
- `POST /api/checkout` answers 409 for an account that is entitled
- An event for a subscription other than the stored one does not lock the
  account while the stored one is active

**Shipped:** 2026-12-19, in commit `7ec43b68`. `POST /api/checkout` answers 409 for an entitled account. Migration `014_users_subscription_id.sql` adds `users.subscription_id`, and an event that ends a subscription other than the stored one does not lock an account that pays. Two tests in `server/tests/stripe.test.js` cover it. The 409 has no route test, because no test has a verified Auth0 token. If the stored subscription ends while an older second one still bills, the account locks: the 409 makes that case rare.

### QUIZ-960 · A failed read can open paid content after a cancellation
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-952
**Discovered by:** the E68 adversarial review on 2026-12-19.

`PostgresUsers.isEntitled` in `server/src/users.js` answers from local memory
when the read fails. Each instance fills that memory from the events that it
took. If this instance saw the Checkout and another instance wrote the
cancellation, a failed read here answers "active".

**Value alone:** a database outage never opens paid content.

**Acceptance Criteria:**
- A failed entitlement read answers locked, and the failure is logged

**Shipped:** 2026-12-19, in commit `d52d0fbd`. `PostgresUsers.isEntitled` in `server/src/users.js` answers false when the read fails, in place of the memory copy. A test in `server/tests/users.test.js` covers it.

### QUIZ-961 · A subscriber with an expired login sees the paywall
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-953
**Discovered by:** the E68 adversarial review on 2026-12-19.

When Auth0 gives no token while `isAuthenticated` stays true, `load()` in
`frontend/src/features/role-track/RoleTrack.vue` sends the track request with
no token. The server answers every paid branch locked, so a paying subscriber
sees "Subscribers only" and a Subscribe button. `LessonPage.vue` shows
"Subscribers only" in the same state. Only the Subscribe click (`656ee4e4`)
says that the login expired.

**Value alone:** a subscriber is told to log in again, not to pay again.

**Acceptance Criteria:**
- The track page and the lesson page say that the login expired and start a
  new login when the player is logged in but Auth0 gives no token
- A unit test covers each page

**Shipped:** 2026-12-19, in commit `995a780c`. `RoleTrack.vue` shows `LOGIN_EXPIRED` in its banner when a logged-in page loads with no token. `LessonPage.vue` shows a Log in again panel in place of the subscribe link on a 402. Neither starts a login on load. Commit `68a077b4` gave the lesson button a pending state and a failure message after the interface review. Tests are in `role-track.test.ts` and `lesson-page.test.ts`.

### QUIZ-962 · No test checks that a lesson request carries the token
**Type:** Test | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-953
**Discovered by:** the E68 adversarial review on 2026-12-19.

`LessonPage.vue` sends the Authorization header, or a subscriber is locked out
of every paid lesson. With the header removed in memory, all 1412 frontend
tests still pass. `e2e/billing.spec.ts` stubs every lesson request to 402,
whatever its headers.

**Value alone:** a change that drops the token fails a test.

**Acceptance Criteria:**
- A test in `frontend/test/features/lessons/lesson-page.test.ts` asserts the
  Authorization header of the lesson request

**Shipped:** 2026-12-19, in commit `0dc69893`. A test in `frontend/test/features/lessons/lesson-page.test.ts` checks that the lesson request sends `Authorization: Bearer a-token`. Commit `48d57cd1` fixed its type.

### QUIZ-963 · The billing button stays on "Opening…" when a new login fails
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Depends on:** QUIZ-953
**Discovered by:** the E68 adversarial review on 2026-12-19.

On the expired-login path, `goToStripe` in `RoleTrack.vue` returns with
`redirecting` still true and drops the promise of `session.logIn()`. If
`loginWithRedirect` rejects, the button stays disabled until a reload, and the
rejection is unhandled.

**Value alone:** the player can try again without a reload.

**Acceptance Criteria:**
- `redirecting` goes back to false when the login does not start
- The rejection is caught and shown

**Shipped:** 2026-12-19, in commit `9ec3bf4a`. `logIn` in `frontend/src/auth-session.ts` returns the SDK promise. On a rejection the billing button leaves Opening and the banner shows `LOGIN_NOT_STARTED`. Two tests in `role-track.test.ts` cover it. The logged-out Log in to subscribe path still does not catch a rejection.

### QUIZ-964 · The checkout return notice repeats and opens the default track
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Depends on:** QUIZ-953
**Discovered by:** the E68 adversarial review on 2026-12-19.

Stripe returns the player to `/?checkout=success`. Nothing removes the
parameter, and `GamePage.vue` mounts `RoleTrack` again after each sitting, so
"Payment received" shows after every sitting and every reload. The return URL
has no `?track=`, so the app opens the default track.

**Value alone:** the notice shows once, on the track that the player left.

**Acceptance Criteria:**
- The page removes `checkout` from the address after it reads it
- The success and cancel URLs carry the track of the player

**Shipped:** 2026-12-19, in commit `c11ea6f3`. `RoleTrack.vue` removes `checkout` from the address with `history.replaceState` after it reads it. The billing calls send `?track=`, and `returnUrlOf` in `server/src/app.js` adds a known track id to the Stripe return URLs. Tests are in `billing.test.ts`, `role-track.test.ts` and `server/tests/stripe.test.js`. The route itself has no test, because no test has a verified Auth0 token.

### QUIZ-965 · No test covers the subscriber side of the track page
**Type:** Test | **Priority:** P4 | **Status:** ✅ Done
**Depends on:** QUIZ-953
**Discovered by:** the E68 adversarial review on 2026-12-19.

`frontend/test/features/role-track/role-track.test.ts` covers the chip, "Log
in to subscribe" and the expired login. Nothing covers "Manage subscription"
for a subscriber, the "Subscribe" label for a logged-in player, the
`location.assign` redirect, or "The billing page did not open."

**Value alone:** a break in the paid path fails a test.

**Acceptance Criteria:**
- One test for each of the four behaviors, with the expected text as a literal

**Shipped:** 2026-12-19, in commit `2b2563cc`. Four tests in `frontend/test/features/role-track/role-track.test.ts` cover Manage subscription, Subscribe, the redirect to Checkout and the billing page message, each with a literal.

### QUIZ-966 · "Log in to subscribe" fails with no message when the login does not start
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Depends on:** QUIZ-963
**Discovered by:** the interface review of QUIZ-961 and QUIZ-963 on 2026-12-19.

`subscribe()` in `frontend/src/features/role-track/RoleTrack.vue` calls
`session.logIn()` for a logged-out player with no `await` and no `catch`.
Since QUIZ-963, `logIn` returns the SDK promise. If Auth0 refuses to start the
login, the rejection is not handled, and the button does nothing.

**Value alone:** a logged-out player who cannot log in is told so.

**Acceptance Criteria:**
- A rejected login on "Log in to subscribe" shows "The login page did not open. Try again."

**Shipped:** 2026-12-19. `RoleTrack.vue` sends both login paths through `startLogin`, which turns the button back on and shows `LOGIN_NOT_STARTED` when Auth0 refuses. A test in `frontend/test/features/role-track/role-track.test.ts` covers the logged-out path. The interface review approved it.

---

## Summary Table

| ID | Title | Epic | Priority | Complete? |
|----|-------|------|----------|-----------|
| QUIZ-951 | Decide what a player pays for | E68 Stripe Payments | P2 | Yes |
| QUIZ-952 | A signed-in player pays, and the server records it | E68 Stripe Payments | P2 | Yes |
| QUIZ-953 | Paid content is locked without an entitlement | E68 Stripe Payments | P2 | Yes |
| QUIZ-954 | A paying player cancels or changes the card | E68 Stripe Payments | P3 | Yes |
| QUIZ-955 | Take live payments in production | E68 Stripe Payments | P3 | No |
| QUIZ-956 | Deleting an account leaves its subscription billing | E68 Stripe Payments | P2 | Yes |
| QUIZ-957 | An account deletion removes the login while the subscription still bills | E68 Stripe Payments | P2 | Yes |
| QUIZ-958 | A late subscription event opens a cancelled account again | E68 Stripe Payments | P2 | Yes |
| QUIZ-959 | One account can hold two subscriptions | E68 Stripe Payments | P2 | Yes |
| QUIZ-960 | A failed read can open paid content after a cancellation | E68 Stripe Payments | P3 | Yes |
| QUIZ-961 | A subscriber with an expired login sees the paywall | E68 Stripe Payments | P2 | Yes |
| QUIZ-962 | No test checks that a lesson request carries the token | E68 Stripe Payments | P3 | Yes |
| QUIZ-963 | The billing button stays on "Opening…" when a new login fails | E68 Stripe Payments | P4 | Yes |
| QUIZ-964 | The checkout return notice repeats and opens the default track | E68 Stripe Payments | P4 | Yes |
| QUIZ-965 | No test covers the subscriber side of the track page | E68 Stripe Payments | P4 | Yes |
| QUIZ-966 | "Log in to subscribe" fails with no message when the login does not start | E68 Stripe Payments | P4 | Yes |
