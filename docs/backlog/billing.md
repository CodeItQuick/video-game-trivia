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
callback. The deploy runs `npm run migrate` through 014 first. It also sets
`APP_URL` to the production address, so Stripe sends a player back there and
not to an address built from request headers (QUIZ-978).

**Value alone:** a real player can pay, and the money reaches the Stripe
account.

**Acceptance Criteria:**
- Production uses live keys, and every preview deploy uses test keys
- One live payment of the lowest price ends in an entitlement row, and a refund
  from the dashboard reverses it
- `NOW.md` records the migration 012 deploy rule under "On the radar"
- `APP_URL` is set in the Vercel production environment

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

### QUIZ-967 · The e2e suite locks the paid branches
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

`npm run start:server` loads `server/.env`, which holds the Stripe test keys. Under `npm run e2e`, 23 of 52 specs fail: each one shows "This branch needs a subscription. The first branch of each track is free." in place of the answer options.

**Value alone:** the e2e suite tests the app again, not the paywall.

**Acceptance Criteria:**
- `npm run e2e` passes with the Stripe keys in `server/.env`.

**Shipped:** 2026-12-19. The API server entry in `playwright.config.ts` sets the three `STRIPE_*` variables to empty strings. A set variable beats `server/.env`, so billing is off under e2e. `npm run e2e` reports 51 passed and 1 skipped with the keys in `server/.env`.

---

### QUIZ-968 · A failed database read lets a subscriber pay twice
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

`PostgresUsers.isEntitled` in `server/src/users.js` returns false when the read fails (QUIZ-960). `POST /api/checkout` in `server/src/app.js` uses that value for its 409 check, so a subscriber passes it. `customerOf` also returns nothing, and Stripe makes a new customer and a second subscription. A probe in the review printed `isEntitled false` and `customerOf null` for a throwing `sql`.

**Value alone:** a database failure cannot charge a subscriber twice.

**Acceptance Criteria:**
- `POST /api/checkout` answers 503, not a Checkout URL, when the account read fails.
- A failed read still locks paid content.

**Shipped:** 2026-12-19. `checkoutState` in `server/src/users.js` reads the status and the customer in one query and throws when the read fails. `POST /api/checkout` answers 503 on that throw, before the 409 check and before Stripe. `isEntitled` still answers false on a failed read, so paid content stays locked. Two tests in `server/tests/users.test.js` cover the read. No route test covers the 503, because `app.js` has no way to inject a failing store (QUIZ-976).

---

### QUIZ-969 · Two live subscriptions lock an account that still pays
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

`isOtherSubscriptionEnding` in `server/src/users.js` skips only an end event for another subscription. An `active` event for a second subscription replaces the stored id. When that second one ends, the account locks while the first still bills. Two Checkouts in two tabs reach this state, because the 409 check runs before either webhook lands. A probe in the review printed `entitled false`.

**Value alone:** an account that pays for a subscription keeps its access.

**Acceptance Criteria:**
- With sub_A active, sub_B active, then sub_B canceled, the account is entitled.

**Shipped:** 2026-12-19. Before an event that ends a subscription locks an account, the webhook asks Stripe for a live subscription of the same customer (`liveSubscriptionOf` in `server/src/stripe.js`). If one exists, the store records it in place of the ended one. A refused Stripe list throws, so the webhook answers 500 and Stripe sends the event again. Tests in `server/tests/stripe.test.js` cover the case in the criterion and the lookup. Both orders of cancellation now keep the account open. The second order was already covered by QUIZ-959.

---

### QUIZ-970 · A past-due subscriber can start a second subscription
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

The 409 check in `POST /api/checkout` refuses only `active` and `trialing`. A `past_due` or `unpaid` account passes, and Checkout reuses its customer, so Stripe makes a second subscription next to the live one. The track page shows "Subscribe" to that player and no "Manage subscription" button, where the player could fix the card.

**Value alone:** a player with a failed payment fixes the card and does not pay twice.

**Acceptance Criteria:**
- `POST /api/checkout` answers 409 for every status that Stripe still bills.
- The track page offers "Manage subscription" to a `past_due` account.

**Shipped:** 2026-12-19. `checkoutState` in `server/src/users.js` reports `isBilled` for `active`, `trialing`, `past_due` and `unpaid`, and `POST /api/checkout` answers 409 for each. The track response carries `billing.paymentDue` from `billingStatusOf`. For a past-due account, `RoleTrack.vue` shows "Manage subscription" and the note "Your last payment failed. Update your card to open the paid branches again." The paid branches stay locked. Tests in `server/tests/users.test.js` and `frontend/test/features/role-track/role-track.test.ts` cover it. No route test covers the 409 (QUIZ-976). The interface review found no actionable finding.

---

### QUIZ-971 · A subscription event after an account deletion makes the users row again
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

After `DELETE /api/me`, Stripe sends `customer.subscription.deleted`. `applyEvent` in `server/src/stripe.js` calls `recordSubscription`, which runs `INSERT ... ON CONFLICT`, so the row comes back with the Auth0 subject and the Stripe ids. It gives no access, but it breaks the deletion promise, and a returning subject reuses the old customer. A probe in the review printed "applied true customer after deletion: cus_1".

**Value alone:** a deleted account leaves no users row behind.

**Acceptance Criteria:**
- An end event for an account with no users row writes nothing.

**Shipped:** 2026-12-19. In `server/src/users.js`, an event with the status `canceled` or `incomplete_expired` runs an `UPDATE` and never an `INSERT`, in Postgres and in memory. The SQL ran against the database in `server/.env` for an unused id and wrote no row. A cancellation that arrives before its Checkout event now writes no row. To keep that case locked, `applyEvent` in `server/src/stripe.js` opens an account on `checkout.session.completed` only when Stripe lists a live subscription for the customer. Tests in `server/tests/stripe.test.js` cover the deleted account, the unknown account and the Checkout with no live subscription.

---

### QUIZ-972 · A subscriber with an expired login sees the price and "Subscribe" on the track page
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

QUIZ-961 adds the expired-login banner to `frontend/src/features/role-track/RoleTrack.vue`, but the billing block still shows `SUBSCRIPTION_OFFER` and a "Subscribe" button. The lesson page shows "Log in again" in that state. A test in `role-track.test.ts` asserts the "Subscribe" label for `expiredAuth()`.

**Value alone:** a subscriber whose login expired is not asked to pay again.

**Acceptance Criteria:**
- With an expired login, the track page shows "Log in again" and no price.

**Shipped:** 2026-12-19. `RoleTrack.vue` sets `isLoginExpired` with the expired-login banner, and the billing block then shows only a "Log in again" button, which starts a new login. The tests in the expired-login block of `frontend/test/features/role-track/role-track.test.ts` click that button, and a new test checks that the billing block holds no price. The interface review found no actionable finding.

---

### QUIZ-973 · The expired-login banner shows when billing is off
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

`RoleTrack.vue` sets `LOGIN_EXPIRED` when there is no token and the session is authenticated, and does not check `billing.enabled`. With billing off, the billing block is hidden, and the navbar offers no login to a player it thinks is logged in.

**Value alone:** a deployment with no Stripe keys shows no billing message.

**Acceptance Criteria:**
- With billing off and an expired login, the track page shows no expired-login banner.

**Shipped:** 2026-12-19. `RoleTrack.vue` sets the expired-login banner only when `track.billing.enabled` is true. A test in `frontend/test/features/role-track/role-track.test.ts` covers billing off.

---

### QUIZ-974 · "Log in to subscribe" stays on "Opening…" with no Auth0 tenant
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

`billing.enabled` comes from the server keys only. The frontend tenant comes from `VITE_AUTH0_DOMAIN` and `VITE_AUTH0_CLIENT_ID`. With keys and no tenant, `loggedOut().logIn` in `frontend/src/auth-session.ts` resolves, and `startLogin` turns the button back on only in its `catch`.

**Value alone:** a misconfigured deployment shows a message, not a stuck button.

**Acceptance Criteria:**
- With no Auth0 tenant, "Log in to subscribe" shows "The login page did not open. Try again."

**Shipped:** 2026-12-19. `loggedOut().logIn` in `frontend/src/auth-session.ts` rejects with "No Auth0 tenant is configured", so `startLogin` turns the button back on and shows `LOGIN_NOT_STARTED`. The navbar and the result screens show their login only when a tenant exists, and the lesson page catches the rejection. Tests in `frontend/test/auth-session.test.ts` and `frontend/test/features/role-track/role-track.test.ts` cover it.

---

### QUIZ-975 · A refused token makes a free lesson fail
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

The lesson route in `server/src/app.js` answers 401 for a refused token before its paid check. Before E68 the route checked no identity, and the page sent no token. Now a stale token on a free lesson shows the connection error.

**Value alone:** a free lesson opens whatever the token.

**Acceptance Criteria:**
- A free lesson request with a refused token answers 200.

**Shipped:** 2026-12-19. `GET /api/lessons/:id` in `server/src/app.js` reads the token only for a paid lesson while billing is on. A paid lesson with a refused token still answers 401. A route test in `server/tests/billing-route.test.js` sends `Bearer not-a-jwt` to a free lesson with a tenant and billing set, and gets 200.

---

### QUIZ-976 · No route test covers the webhook 500, the checkout 409 or the return address
**Type:** Test | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

`server/tests/billing-route.test.js` has six cases. None covers a failed webhook write giving 5xx, the 409 for an entitled account, or `returnUrlOf` with `APP_URL` and `?track=`. `app.js` builds `users` and `tokens` at module scope, so a route test cannot make an account entitled or a write fail.

**Value alone:** the three billing route behaviors fail a test when they break.

**Acceptance Criteria:**
- A route test covers each of the three behaviors.

**Shipped:** 2026-12-19. `server/tests/billing-account-route.test.js` signs a token with a local key and stubs `fetch` to serve that key as the tenant's and to answer as Stripe. It covers the 409 for an account that a signed webhook made active, the 500 for a webhook write with a `DATABASE_URL` that cannot connect, and `returnUrlOf` with `APP_URL` and a known, an unknown and no `?track=`. No change to `app.js` was needed for injection.

---

### QUIZ-977 · No test covers the pending state of the lesson page "Log in again" button
**Type:** Test | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

The two `#lesson-log-in` tests in `frontend/test/features/lessons/lesson-page.test.ts` check the alert text and the call count. With `isLoggingIn.value = false;` deleted from `LessonPage.vue`, all 56 tests passed.

**Value alone:** the button leaving "Opening…" fails a test when it breaks.

**Acceptance Criteria:**
- A test fails when the button stays disabled after a refused login.

**Shipped:** 2026-12-19. Two tests in `frontend/test/features/lessons/lesson-page.test.ts` check "Opening…" while the login starts and the enabled "Log in again" after a refused login. With `isLoggingIn.value = false;` deleted from `LessonPage.vue`, the second test fails.

---

### QUIZ-978 · The checkout return address breaks on a list in x-forwarded-proto
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

`returnUrlOf` in `server/src/app.js` reads `x-forwarded-proto` raw. `new URL('https,http://quiz.example/')` throws, so checkout answers 502. A missing Host gives `http://undefined/`. This happens only when `APP_URL` is not set, and no doc names `APP_URL`.

**Value alone:** a deployment with no `APP_URL` still builds a valid return address.

**Acceptance Criteria:**
- `returnUrlOf` uses the first value of a comma list.
- QUIZ-955 names `APP_URL` as a required setting.

**Shipped:** 2026-12-19. `returnUrlOf` in `server/src/app.js` takes the first value of `x-forwarded-proto` and falls back to `request.hostname` with no Host header. A route test in `server/tests/billing-account-route.test.js` sends `https,http` and gets `https://quiz.example/?checkout=success`. QUIZ-955 now names `APP_URL` as a production setting.

---

### QUIZ-979 · No test covers a track with no branches in the paid-branch rule
**Type:** Test | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the second adversarial review of E68 on 2026-12-19.

Stryker on `domain/src/paid-branch.ts` leaves one mutant alive at 11:51: `.some` changed to `.every` on `slice(0, 1)`. Only an empty track tells them apart.

**Value alone:** the free-branch rule is pinned for every track shape.

**Acceptance Criteria:**
- The mutant at `paid-branch.ts:11` is killed.

**Shipped:** 2026-12-19. A test in `domain/tests/paid-branch.test.ts` puts a track with no branches next to one with a paid branch. `npm run mutate -- src/paid-branch.ts` reports 26 killed and 0 survived.

---

### QUIZ-995 · A late subscription event brings back a deleted account
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`recordSubscription` in `server/src/users.js` creates a row for any status but an ended one. `forget` deletes the row and its `last_event_at`, so a late or retried `customer.subscription.updated` (active) after a deletion makes a new entitled row. The probe: `updated(active, 100)`, `forget`, `deleted(200)`, then `updated(active, 150)` gives `isEntitled` true with the customer id. An end event that `subscriptionToRecord` swaps to another live subscription is also no longer an end event, so it can make a row too. A person who signs up again with the same Auth0 subject gets the old entitlement.

**Value alone:** a deleted account stays deleted, whatever Stripe sends later.

**Acceptance Criteria:**
- A subscription event never creates a `users` row. Only a Checkout event creates one.
- A test replays a late active event after `forget` and expects no entitlement.

**Shipped:** 2026-12-19. `recordSubscription` in `server/src/users.js` updates an existing row and never makes one, in memory and in Postgres (one guarded `UPDATE`). The SQL ran against the database in `server/.env` for an unused id with no error and no row. A test in `server/tests/stripe.test.js` replays a late active update after `forget` and expects no entitlement. It fails without the fix.

---

### QUIZ-996 · A webhook discards Stripe's answer that the event's own subscription is live
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`subscriptionToRecord` in `server/src/stripe.js` asks Stripe for a live subscription when an event is not entitled, but uses the answer only when its id differs from the event's. Two events of one subscription in the same second apply in arrival order, so `updated active t=100` then `created incomplete t=100` records `incomplete`, and a paying customer stays locked until the next event.

**Value alone:** a paying customer is not locked by a stale event that Stripe already contradicts.

**Acceptance Criteria:**
- When Stripe lists the event's own subscription as live, the record takes the live status.
- A test replays the reversed same-second pair and expects the account entitled.

**Shipped:** 2026-12-19. `subscriptionToRecord` in `server/src/stripe.js` takes the live status whenever Stripe lists a live subscription, the event's own included. A test in `server/tests/stripe.test.js` replays `updated active` then `created incomplete` in the same second and expects the account entitled. It fails without the fix.

---

### QUIZ-997 · With billing off, a failed account read blocks an account deletion
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`didEndBilling` in `server/src/app.js` reads the `users` store even when no Stripe keys are set. A read that throws (a database down, or no `users` table before migration 012) makes `DELETE /api/me` answer 502 "The subscription could not be cancelled" for an account with no subscription. A leftover customer row with billing off blocks the deletion too. Before E68 this deletion succeeded.

**Value alone:** an account deletion with billing off works as it did before E68.

**Acceptance Criteria:**
- With no Stripe keys, `DELETE /api/me` does not read the `users` store for a cancellation.

**Shipped:** 2026-12-19, on branch `e68-review-3`. `didEndBilling` in `server/src/app.js` forgets the account with no store read when billing is off, and only logs a failed forget. A route test in `server/tests/billing-account-route.test.js` deletes an account with billing off and a database that is down, and expects 200. It fails without the fix.

---

### QUIZ-998 · A past-due second subscription is ignored when the other one ends
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`liveSubscriptionOf` in `server/src/stripe.js` and `isOtherSubscriptionEnding` in `server/src/users.js` (and its SQL) count only active and trialing. With one subscription past_due and the other ending, the row becomes canceled: Checkout opens again although Stripe still bills, and "Manage subscription" goes away.

**Value alone:** a customer whom Stripe still bills is never offered a second subscription.

**Acceptance Criteria:**
- The lookup and the guard use `BILLED_STATUSES`. A Checkout event still opens an account only for an entitled subscription.

**Shipped:** 2026-12-19, on branch `e68-review-3`. `isOtherSubscriptionEnding` in `server/src/users.js` and its SQL guard count `past_due` and `unpaid` as billed. `liveSubscriptionOf` in `server/src/stripe.js` answers a billed subscription when none is entitled. Three tests in `server/tests/stripe.test.js` fail without the fix.

---

### QUIZ-999 · Two subscription events in the same second can leave a cancelled account open
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`isOlder` in `server/src/users.js` and the Postgres `>=` apply events of the same `created` second in arrival order. `deleted(300)` then `updated(active, 300)` leaves the account entitled with no end. The comment above `isOlder` documents the gap.

**Value alone:** a cancellation locks the account in every arrival order.

**Acceptance Criteria:**
- At an equal `created` time, an ended status wins over a live one.

**Shipped:** 2026-12-19, on branch `e68-review-3`. `isTieLost` in `server/src/users.js` keeps an ended status against a live one with the same event time, in memory and in SQL. A test in `server/tests/stripe.test.js` replays `deleted` then `updated active` in the same second and expects the account closed. It fails without the fix.

---

### QUIZ-1000 · No route test covers the checkout 503 or the billing portal
**Type:** Test | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

No test in `server/tests/` covers `POST /api/checkout` answering 503 or `POST /api/billing-portal` at all. The 409 test in `billing-account-route.test.js` checks only the status: a probe that called `createCheckoutUrl` before the 409 still passed 428 of 428.

**Value alone:** a Checkout that bills a subscriber twice fails a test.

**Acceptance Criteria:**
- The 409 test asserts that no Stripe call was made.
- Route tests cover the checkout 503, a portal URL for a customer and the portal 404.

**Shipped:** 2026-12-19, on branch `e68-review-3`. `server/tests/billing-account-route.test.js` covers the checkout 503 with a database that is down, a portal URL for a subscriber, a portal 404 for an account with no customer, and no Stripe call for an account that already pays. A Checkout call placed before the 409 fails the last test.

---

### QUIZ-1001 · The billing portal says "No subscription" when the account read fails
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`customerOf` in `server/src/users.js` catches a database error and returns the in-memory fallback, which is empty on a fresh serverless instance. `POST /api/billing-portal` then answers 404 "No subscription to manage" to a paying player. Checkout uses a read that throws for this reason (QUIZ-968).

**Value alone:** a database outage reads as an outage, not as a lost subscription.

**Acceptance Criteria:**
- The portal route answers 503 when the account read fails.

**Shipped:** 2026-12-19, on branch `e68-review-3`. `POST /api/billing-portal` in `server/src/app.js` answers 503 when the account read throws. A route test with a database that is down expects 503. It fails without the fix.

---

### QUIZ-1002 · A returning subscriber stays locked until the subscription event arrives
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`recordCheckout` in `server/src/users.js` keeps a stored `canceled` status, although `applyEvent` first confirmed a live subscription with Stripe. The `subscription.created` event repairs the row a few seconds later, so the player can see "Payment received" next to locked branches.

**Value alone:** a returning subscriber opens the paid branches on the Checkout event.

**Acceptance Criteria:**
- A Checkout event with a live subscription replaces an ended status.

**Shipped:** 2026-12-19, on branch `e68-review-3`. `recordCheckout` in `server/src/users.js` replaces a stored `canceled` or `incomplete_expired` with `active`, in memory and in the SQL `CASE`. The SQL ran against the dev database on a probe row, which was deleted. A test in `server/tests/stripe.test.js` fails without the fix.

---

### QUIZ-1003 · The lesson list asks a subscriber with an expired login to pay
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`startQuiz` in `frontend/src/start-quiz.ts` maps every 402 to "This branch needs a subscription". On `LessonList.vue` a subscriber whose login expired starts a branch quiz with no token, gets 402 and is asked to pay again. The track page and the lesson page handle this case (QUIZ-961), the lesson list does not.

**Value alone:** a subscriber is told to log in again on every page that starts a paid quiz.

**Acceptance Criteria:**
- `LessonList.vue` shows the expired-login message for a 402 when the session is logged in with no token.

**Shipped:** 2026-12-19, on branch `e68-review-3`. `LessonList.vue` shows the expired-login message for a 402 when the page shows a login and Auth0 gives no token. A test in `frontend/test/features/lessons/lesson-list.test.ts` fails without the fix.

---

### QUIZ-1004 · A 409 from checkout asks the player to try again
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`stripeSessionUrl` in `frontend/src/billing.ts` turns every non-2xx answer into null, so a 409 (the account already has a subscription) shows "The billing page did not open. Try again." A retry gets 409 again. Only a reload, which shows "Manage subscription", ends it.

**Value alone:** a player who already pays is told to reload, not to retry.

**Acceptance Criteria:**
- A 409 from `/api/checkout` shows a reload message.

**Shipped:** 2026-12-19, on branch `e68-review-3`. `stripeSessionUrl` in `frontend/src/billing.ts` answers `ALREADY_SUBSCRIBED` on a 409, and `RoleTrack.vue` asks the player to reload. Tests in `frontend/test/billing.test.ts` and the track page spec fail without the fix.

---

### QUIZ-1005 · Log in again on a lesson page returns the player to the track page
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`logIn` in `frontend/src/auth-session.ts` passes no `appState`, and `redirect_uri` is the bare origin, so after the Auth0 callback the address is `/` and `?lesson=` is lost. The cause existed before E68 (the navbar login), but E68 adds the lesson page "Log in again" button.

**Value alone:** a login from a lesson returns to that lesson.

**Acceptance Criteria:**
- `logIn` passes the current path and query as `appState.target`.

**Shipped:** 2026-12-19, on branch `e68-review-3`. `logIn` in `frontend/src/auth-session.ts` passes `appState.target` with the path and query. A test in `frontend/test/auth-session.test.ts` fails without the fix.

---

### QUIZ-1006 · The paid-branch rule repeats the branch-to-area mapping
**Type:** Refactor | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`isPaidArea` in `domain/src/paid-branch.ts` maps a branch id to an area inline with `replaceAll('-', '_')`. `areaOf` in `domain/src/lessons/lesson-view.ts` already does this, and the server passes an `areaOf` result into `isPaidArea`. If one copy changes, the paywall and the lesson area disagree.

**Value alone:** the mapping has one owner.

**Acceptance Criteria:**
- `isPaidArea` uses `areaOf`.

**Shipped:** 2026-12-19, on branch `e68-review-3`. `isPaidArea` in `domain/src/paid-branch.ts` uses `areaOf`. The domain was rebuilt into `server/src/domain/dist`.

---

### QUIZ-1007 · GET /api/billing has no caller and lacks paymentDue
**Type:** Refactor | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

`GET /api/billing` in `server/src/app.js` answers `{ enabled, subscribed }`. No frontend, e2e or test code calls it, and it lacks the `paymentDue` field that the track response carries.

**Value alone:** no route answers a billing shape that the frontend does not use.

**Acceptance Criteria:**
- The route is deleted, or it returns `billingStatusOf` with `enabled`.

**Shipped:** 2026-12-19, on branch `e68-review-3`. `GET /api/billing` was deleted from `server/src/app.js`. Nothing called it. `/api/track` carries the billing status.

---

### QUIZ-1008 · Three track page billing behaviors have no test that fails
**Type:** Test | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the third adversarial review of E68 on 2026-12-19.

In `frontend/test/features/role-track/role-track.test.ts`: with the "Payment received" note set to `v-if="false"` all 71 tests pass, two expired-login tests pass with the `#log-in-again` click handler removed, and with the no-token message in `goToStripe` removed all 71 pass.

**Value alone:** each of the three behaviors fails a test when it breaks.

**Acceptance Criteria:**
- A test shows "Payment received" after a return from Checkout.
- The expired-login click tests depend on the click.
- A test covers a token that fails at click time.

**Shipped:** 2026-12-19, on branch `e68-review-3`. The track page spec now checks the "Payment received" note, that the login button turned back on after a login started, and the expired-login message when the token fails at the click. The duplicate click test was removed. A mutation of each behavior fails a test.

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
| QUIZ-967 | The e2e suite locks the paid branches | E68 Stripe Payments | P2 | Yes |
| QUIZ-968 | A failed database read lets a subscriber pay twice | E68 Stripe Payments | P2 | Yes |
| QUIZ-969 | Two live subscriptions lock an account that still pays | E68 Stripe Payments | P2 | Yes |
| QUIZ-970 | A past-due subscriber can start a second subscription | E68 Stripe Payments | P2 | Yes |
| QUIZ-971 | A subscription event after an account deletion makes the users row again | E68 Stripe Payments | P2 | Yes |
| QUIZ-972 | A subscriber with an expired login sees the price and "Subscribe" on the track page | E68 Stripe Payments | P2 | Yes |
| QUIZ-973 | The expired-login banner shows when billing is off | E68 Stripe Payments | P3 | Yes |
| QUIZ-974 | "Log in to subscribe" stays on "Opening…" with no Auth0 tenant | E68 Stripe Payments | P3 | Yes |
| QUIZ-975 | A refused token makes a free lesson fail | E68 Stripe Payments | P3 | Yes |
| QUIZ-976 | No route test covers the webhook 500, the checkout 409 or the return address | E68 Stripe Payments | P3 | Yes |
| QUIZ-977 | No test covers the pending state of the lesson page "Log in again" button | E68 Stripe Payments | P4 | Yes |
| QUIZ-978 | The checkout return address breaks on a list in x-forwarded-proto | E68 Stripe Payments | P4 | Yes |
| QUIZ-979 | No test covers a track with no branches in the paid-branch rule | E68 Stripe Payments | P4 | Yes |
| QUIZ-995 | A late subscription event brings back a deleted account | E68 Stripe Payments | P2 | Yes |
| QUIZ-996 | A webhook discards Stripe's answer that the event's own subscription is live | E68 Stripe Payments | P2 | Yes |
| QUIZ-997 | With billing off, a failed account read blocks an account deletion | E68 Stripe Payments | P3 | Yes |
| QUIZ-998 | A past-due second subscription is ignored when the other one ends | E68 Stripe Payments | P3 | Yes |
| QUIZ-999 | Two subscription events in the same second can leave a cancelled account open | E68 Stripe Payments | P3 | Yes |
| QUIZ-1000 | No route test covers the checkout 503 or the billing portal | E68 Stripe Payments | P3 | Yes |
| QUIZ-1001 | The billing portal says "No subscription" when the account read fails | E68 Stripe Payments | P4 | Yes |
| QUIZ-1002 | A returning subscriber stays locked until the subscription event arrives | E68 Stripe Payments | P4 | Yes |
| QUIZ-1003 | The lesson list asks a subscriber with an expired login to pay | E68 Stripe Payments | P4 | Yes |
| QUIZ-1004 | A 409 from checkout asks the player to try again | E68 Stripe Payments | P4 | Yes |
| QUIZ-1005 | Log in again on a lesson page returns the player to the track page | E68 Stripe Payments | P4 | Yes |
| QUIZ-1006 | The paid-branch rule repeats the branch-to-area mapping | E68 Stripe Payments | P4 | Yes |
| QUIZ-1007 | GET /api/billing has no caller and lacks paymentDue | E68 Stripe Payments | P4 | Yes |
| QUIZ-1008 | Three track page billing behaviors have no test that fails | E68 Stripe Payments | P4 | Yes |
