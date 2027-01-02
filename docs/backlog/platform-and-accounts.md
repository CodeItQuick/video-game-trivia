# Backlog — Platform and Accounts

> Epics: E5, E6, E7, E8, E9, E10, E11, E14. The index of all epics and the rules are in [README.md](README.md).

---

## E5 — Persistence & Backend

### QUIZ-026 · Persist a completed session and read it back by id
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done

**Shipped:** `server/src/results-repository.js` holds the `ResultsRepository`
interface and `InMemoryResultsRepository`. `server/src/app.js` writes through
`recordCompletion()` where `session.winner` flips true, in both `/api/end-turn`
and `/api/answer-question`, and serves `GET /api/results/:sessionId`. The
statistics payload moved into `statisticsPayload()`, so the stored copy and the
live endpoint cannot drift, and a test asserts they are equal. Four endpoint
tests in `server/tests/app.test.js`, driven by `server/tests/support/sittings.js`.

**Re-sliced 2026-08-29.** This ticket and QUIZ-027 used to be "design and
implement storage" then "choose and integrate a persistence layer" — a split by
activity, where QUIZ-026 had nowhere to write and QUIZ-027 had nothing to store.
Neither could be reviewed alone. The seam that makes two real stories is the
repository interface QUIZ-027's own criteria already asked for. This slice is
everything except the durable store; QUIZ-027 is the durable store. QUIZ-028 is
absorbed here, because an endpoint with nothing behind it is the same
half-a-story in the other direction.

**Value alone:** a finished quiz produces a result you can fetch by id, so
QUIZ-032's shareable link is unblocked, with no cloud dependency and nothing to
provision.

**Acceptance Criteria:**
- A `ResultsRepository` interface with `save(record)` and `findById(sessionId)`
- An in-memory implementation, used when `DATABASE_URL` is absent, which is also
  the fake the server tests run against
- The write happens where `session.winner` flips true in `server/src/app.js`
- The stored record includes: session ID, questioner type, player name,
  timestamp, and the full `StatisticsData` payload
- `GET /api/results/:sessionId` returns that payload, 404 when the id is unknown
  or the session is not complete, and needs no authentication (the id is the
  secret)
- Server tests cover the write, the happy-path read, and the 404
- Existing API contracts are unchanged
- Local development and the full test suite need no database

**Selection by absent `DATABASE_URL` is not enough.** Neon suspends compute when
a free-tier account exhausts its 100 monthly hours. The variable stays present,
so the in-memory fallback never triggers and every write throws. The repository
must also fall back when a connection fails at runtime, not only when the
variable is missing. A quiz must remain playable while the store is down. Only
the saved result is lost.

---

### QUIZ-027 · Back the results repository with Neon Postgres
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Depends on:** QUIZ-026

**Shipped:** `PostgresResultsRepository` on `@neondatabase/serverless`, selected
by `createResultsRepository()` from `DATABASE_URL`. Schema in
`server/migrations/001_results.sql`, applied by `npm run migrate` in `server/`.
Eight tests in `server/tests/results-repository.test.js`.

**Verified against the real database 2026-08-30.** The Neon project is
provisioned and `001_results.sql` is applied. A save, a `findById` round trip, a
matching `findAll` filter and a non-matching one all ran against production
without the fallback firing. `DATABASE_URL` is set for Production and Preview
only, so local development and the test suite stay on the in-memory
implementation, which is what QUIZ-026 asked for.

`RESULTS_API_KEY` is **not** set in any environment, so `GET /api/results`
answers 401 to everyone until someone adds it. That is the fail-closed default,
not a defect.

Swap a durable store in behind the interface QUIZ-026 built. Behaviour does not
change; the data stops disappearing.

**Value alone:** results survive a restart and a deploy, which is the whole
point of E5 and what QUIZ-032's link needs to still work tomorrow.

**Store decided 2026-08-29: Neon Postgres**, via the Vercel Marketplace
(`vercel install neon`, credentials injected as env vars). The original ticket
led with SQLite; that cannot work here, because production is Vercel and a
SQLite file sits on an ephemeral per-instance filesystem — it passes every local
test and loses every row in production. Postgres over Redis because QUIZ-029
filters by quiz type, player name and date range, and QUIZ-038 aggregates across
sessions; both are queries, not key lookups. Neon's free tier is 0.5 GB and 100
compute-hours per project, against records of a few KB.

**Acceptance Criteria:**
- A migration creates the schema: session id as primary key, questioner type,
  player name, completed timestamp, and the statistics payload as `jsonb`
- `jsonb` rather than wide typed columns, because `StatisticsData` still changes
  shape — QUIZ-051 rewrites five of its fields. Filtering uses the real columns
- A `PostgresResultsRepository` implementing the QUIZ-026 interface, using
  `@neondatabase/serverless`
- `DATABASE_URL` selects the implementation; absent, the in-memory one is used
- No call site changes: `app.js` still talks only to the interface
- Local development and the test suite still need no database
- The same server tests pass against both implementations

---

### QUIZ-028 · Add `GET /api/results/:sessionId` endpoint
**Type:** Feature | **Priority:** P0 | **Status:** ⏭️ Skipped

> **Superseded by QUIZ-026 on 2026-08-29.** An endpoint with no store behind it
> delivers nothing on its own, and a store with no endpoint cannot be reviewed.
> They are one vertical slice, so the acceptance criteria below now live in
> QUIZ-026. The id is retained and never reused.

A public, read-only endpoint that returns the stored statistics for a completed session by its ID. This is the shareable link backbone.

**Acceptance Criteria:**
- Returns the full statistics payload for a completed session
- Returns 404 if session ID is unknown or not yet completed
- No authentication required (the session ID is the secret)
- Server tests cover happy path and 404

---

### QUIZ-029 · Add `GET /api/results?quizType=&limit=` list endpoint
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-027

**Shipped:** `findAll()` on both repository implementations, filtered by
`quizType`, `playerName`, `from` and `to`, newest first, paged at 20 and capped
at 100. `GET /api/results` in `server/src/app.js` behind an `X-API-Key` header
checked against `RESULTS_API_KEY`; an unset key authorises nobody. Eleven tests
in `server/tests/app.test.js`. This is the key auth QUIZ-035 generalises.

An authenticated endpoint that lists completed sessions, filterable by quiz type, date range, and player name. This powers the HR dashboard.

**Acceptance Criteria:**
- Returns paginated results (default page size: 20)
- Supports `quizType`, `playerName`, `from`, `to` query params
- Requires an API key header (simple key auth for now — see QUIZ-035)
- Server tests cover filtering and pagination

---

## E6 — Candidate Experience

### QUIZ-030 · Add quiz selection description / preview before starting
**Type:** Feature | **Priority:** P1

The lobby currently shows only a button per quiz. Candidates need enough context to know what they are about to take — estimated time, what the score measures, and how many questions.

**Acceptance Criteria:**
- Each quiz button expands or links to a description card showing: estimated duration, question count, what the result measures, and example question type
- Description content is driven by a new `description` field on `QuizDefinition`
- No backend changes required

---

### QUIZ-031 · Show a per-question timer
**Type:** Feature | **Priority:** P1

For a hiring context, time pressure is part of the assessment. There is currently no timer at all.

**Acceptance Criteria:**
- Each question displays a countdown timer (configurable per quiz, e.g., 60s for technical, 30s for personality)
- When the timer expires, the question is recorded as unanswered / wrong and the game advances
- The time taken per question is included in the statistics payload
- `QuizDefinition` has a `secondsPerQuestion: number` field

---

### QUIZ-032 · Add a shareable results link on the Game Over screen
**Type:** Feature | **Priority:** P0
**Depends on:** QUIZ-026

After a quiz ends, the candidate should be able to copy a link to share their results with a hiring manager.

**Acceptance Criteria:**
- Game Over screen shows a "Copy Results Link" button
- The link is `<host>/results/<sessionId>` and resolves to a static results page
- A new `ResultsPage.vue` fetches from `GET /api/results/:sessionId` and renders the same statistics component used at game over
- The link works even after the server has been restarted (requires QUIZ-026)

---

### QUIZ-144 · Stop asking for a name at all
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Supersedes:** QUIZ-131

Every visitor is asked for a name before their first question, and the name does
nothing. `frontend/src/player-identity.ts` assigns a GUID on first visit, and
every durable store is keyed to it: `answered_questions`, `player_tier`, and
`results.player_id` since QUIZ-110. The name reaches exactly two places — the
Game Over heading, and a `results.player_name` column nothing reads back.

So the prompt buys nothing and costs a whole screen between the lobby and the
first question. Removing it also means the app holds nothing about a person: a
browser is a GUID, and clearing site data is still the way out.

**QUIZ-131 shipped the day before this was filed** and made the prompt ask once
and remember the answer. This deletes the prompt and the remembering. The
smaller change was the wrong one: it optimised a screen that should not exist.

**Value alone:** a visitor goes from the lobby to the first question with nothing
in between, and the app stops keeping a name it never used.

**Scope:**
- Delete `frontend/src/features/player-setup/PlayerSetup.vue` and its step in
  `GamePage.vue`, along with the `playersAdded` flag and the `currentPlayer` ref
  that defaults to the string `'Jeff'`
- `GameOver.vue` loses the name from its heading and loses QUIZ-131's
  "Not <name>?" control
- `GamePlay.vue` declares an `initialPlayer` prop it never renders; it goes too
- `player-identity.ts` loses `playerName`, `rememberPlayerName` and
  `forgetPlayerName`. `playerId` is untouched — it is the whole identity now
- `delete-account.ts` drops its `forgetPlayerName()` call
- `server/src/app.js`: `recordCompletion` writes `playerName: null`, and the
  `playerOne` query param goes with its `|| "Evan"` default
- `e2e/support/candidate.ts` stops filling "Your Name". Every spec routes
  through that one helper, so the two callers in `journeys.spec.ts` that pass a
  name just drop the argument
- Delete `PlayerSetup.test.ts` and `GameOverName.test.ts`; trim the name cases
  from `player-identity.test.ts`

**One decision to make rather than assume.** Starting a sitting takes two calls
today: `/api/` creates the session, then `/api/create-new-game?playerOne=` adds
the player. With no name to collect, the second call carries no information.
Folding it into `/api/` removes an endpoint, a round trip, and the entire
failure mode QUIZ-099 was filed for — a session expiring between the two calls
while the player typed. That is the recommendation, not the ruling: make the
choice deliberately and record it here rather than leaving a nameless
`create-new-game` behind.

**`results.player_name` stays.** The column keeps its 101 rows of history and
stops being written, so new rows are null. No migration, and QUIZ-029's
`/api/results?playerName=` filter still works on the old data. Dropping it would
destroy names on finished sittings to tidy a schema.

**Acceptance Criteria:**
- Clicking a quiz on the lobby goes straight to the first question
- The Game Over screen reads "Assessment complete." and names nobody, logged in or not
- `results.player_name` is null on new rows and unchanged on existing ones
- No player name is written or read anywhere in `frontend/src` or `server/src`
- Whether `/api/create-new-game` survives is decided, and the reason recorded here
- The e2e suite passes with no name typed anywhere

**Shipped:** 2026-08-31. `PlayerSetup.vue` is deleted along with its step in
`GamePage.vue`, the `playersAdded` flag and the `currentPlayer` ref that
defaulted to `'Jeff'`. `player-identity.ts` keeps `playerId` and nothing else.
`GameOver.vue` reads "Assessment complete" and no longer carries QUIZ-131's
"Not <name>?" control. `GamePlay` lost the `initialPlayer` prop it never
rendered, and its `gameOver` event now carries the MMR alone.

**`/api/create-new-game` is deleted, which was the decision this ticket asked
for.** The player is added inside `/api/` when the session is created. That
removes an endpoint, a round trip and the race QUIZ-099 was filed for: a session
could expire between the two calls while the player typed, and there is no
longer a gap to expire in. `session-continuity.test.js` no longer has a name to
submit against a second instance, so it now asks a question there instead, which
tests the same thing the snapshot has to carry.

**One departure.** `/api/ask-question`, `/api/end-turn` and
`/api/answer-question` still return `currentPlayer`, now the constant
`UNNAMED_PLAYER`. `Game.add` needs a name, nothing reads this one, and changing
the response shape would be a wider diff than the ticket is worth. No name is
collected, stored or displayed, which is what the ticket was for.

**Two breaks found that were mine from earlier today**, both fixed here because
they blocked this ticket's own criteria:

- QUIZ-132 gave the role test a Game Over sentence that did not start with "You
  completed", and `e2e/support/quiz-catalog.ts` requires that line from every
  quiz. The whole e2e suite failed to load. It had not been run since.
- QUIZ-134 deferred mounting behind `installAuth0`, which dynamically imports a
  199 kB SDK when a tenant is configured, so the lobby is not in the DOM when
  `load` fires. An accessibility probe read a null element. It now waits.

786 frontend, 282 server and 346 domain tests pass, and the e2e suite is 45
passed with 1 skipped. One full run failed `role-track` and a clean re-run
passed it, which is QUIZ-117's signature rather than anything here.

---

### QUIZ-033 · Allow candidate to enter their name and email before the quiz
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped

`PlayerSetup.vue` currently only collects a name. For HR use, a candidate email is needed to tie results to a real person across sessions.

**Acceptance Criteria:**
- Player setup form collects `name` and `email` (email optional, validated if provided)
- Both are stored in the session record and returned in the results payload
- Email is displayed on the results page and in the HR dashboard list

**Skipped 2026-08-31.** QUIZ-144 deletes `PlayerSetup.vue` and the name prompt
with it, so this asks for the opposite of what the backlog now wants. It also
predates two things that answered its actual purpose: E14 gives a player a real
identity through Auth0, and QUIZ-110 keys a finished result to it, so tying
results to a person across sessions no longer needs an email typed into a form.

**Reopen it** if a licensing buyer needs a candidate identified by an address
they supply rather than by an account they hold — which is E7's problem, not the
candidate flow's.

---

### QUIZ-034 · Prevent back-navigation and page refresh mid-quiz
**Type:** Feature | **Priority:** P2

A candidate can currently navigate away, refresh, or open dev tools to restart with a fresh session. For a fair assessment this should be discouraged.

**Acceptance Criteria:**
- A `beforeunload` warning is shown if the user attempts to navigate away mid-quiz
- If a session ID is in `sessionStorage` and the corresponding server session is still active, the user is offered the option to resume rather than start over
- The warning is not shown on the Game Over screen

---

### QUIZ-091 · Make the answer buttons taller and easier to hit
**Type:** Feature | **Priority:** P1

**Asked for 2026-08-30.** The answer buttons are hard to click. `ButtonGroup.vue:72`
sets `px-8 py-2.5`, which is 10px of vertical padding, so a button is barely
taller than its own text.

The 2x2 layout is correct and stays. `ButtonGroup.vue:52` already lays a grid out
as `grid grid-cols-1 sm:grid-cols-2`, which puts four answers in 2x2 and collapses
to a single column on narrow screens. **Do not change it to four across.** Answers
in the prose banks run long and would wrap badly at a quarter width.

Height is the whole ask.

**Value alone:** answers are easier to click, on a touch screen especially.

**Acceptance Criteria:**
- Answer buttons are materially taller, driven by a minimum height rather than
  padding alone, so the two buttons in a row match even when one answer wraps to
  two lines and the other does not
- The 2x2 grid and its single-column collapse are unchanged
- Every button in a group is the same height
- The target is comfortable on a touch screen; 44px is the usual floor and this
  should clear it
- Long answers still wrap rather than overflow or truncate
- Likert quizzes, which use `direction: 'vertical'`, are checked too, since they
  share the component
- `cd frontend && npm test -- --run && npx vue-tsc --noEmit`

**Note:** `ButtonGroup` is shared. Changing the base class list moves every
button in the app, not just answers. If that turns out to be unwanted, the size
belongs on the answer call site in `GamePlay.vue` rather than in the component's
defaults.

---

### QUIZ-145 · A branch card promises a hit target it does not have
**Type:** Bug | **Priority:** P3
**Discovered by:** a sleak audit of `RoleTrack.vue` on 2026-09-05

`.branch:hover .branch__start` paints the card's own CTA when the pointer rests
anywhere on the card. The card shell is not clickable and does not set
`cursor: pointer`. The whole surface lights up and only the button responds, so
a player who clicks the title, the description, or the chip gets nothing.

Either the shell gains the click, or the hover rule stops reaching outside the
button.

**Rewritten 2026-10-03.** `.quiz-card` carried the same rule and the two had to
be fixed together. QUIZ-299 deletes the lobby, so the branch card is alone.

**Value alone:** a player can start a branch by clicking the card, or is no
longer told they can.

**Acceptance Criteria:**
- A click anywhere on a branch card starts that branch, or the shell no longer
  changes the CTA on hover
- The card keeps one tab stop and one accessible name
- A pointer resting on the card is still distinguishable from keyboard focus

---

## E7 — HR Dashboard

### QUIZ-035 · Implement simple API key authentication for HR endpoints
**Type:** Feature | **Priority:** P0
**Depends on:** QUIZ-029

The result listing and future HR-only endpoints need access control. A simple API key scheme (a long random string set via environment variable) is sufficient for V1.

**Acceptance Criteria:**
- All HR endpoints (QUIZ-029 and anything under `/api/hr/*`) require an `X-API-Key` header
- The key is configured via `HR_API_KEY` environment variable
- Returns 401 if the header is missing or incorrect
- Server tests cover auth enforcement

---

### QUIZ-036 · Build HR results dashboard page
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-029, QUIZ-035

A new page in the frontend (`/dashboard`) visible only when an HR API key is configured, listing all completed sessions with filters and summary stats per candidate.

**Acceptance Criteria:**
- Table view: player name, email, quiz type, date, final MMR, accuracy rate, result link
- Filter by quiz type and date range
- Clicking a row opens the full results for that session (reuses `ResultsPage.vue` from QUIZ-032)
- The API key is stored in `localStorage` and sent with each dashboard request

---

### QUIZ-037 · Add cohort comparison view to the dashboard
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-036

HR teams want to compare multiple candidates who took the same quiz. The dashboard should support selecting N sessions of the same quiz type and displaying a side-by-side comparison.

**Acceptance Criteria:**
- Checkbox selection on dashboard table rows
- "Compare Selected" button appears when 2–5 rows of the same quiz type are selected
- Comparison view shows: MMR, accuracy, strongest/weakest topics per candidate side by side
- Export to CSV button for the comparison view

---

### QUIZ-038 · Add aggregate statistics per quiz type to dashboard
**Type:** Feature | **Priority:** P3
**Depends on:** QUIZ-036

Show rolled-up statistics across all completed sessions of a given quiz — average MMR, score distribution histogram, most-missed questions, average accuracy by topic tag.

**Acceptance Criteria:**
- A new `GET /api/hr/aggregate?quizType=` endpoint returns rolled-up stats
- Dashboard has a "Quiz Analytics" tab showing this data
- Minimum 5 completed sessions before aggregate data is shown

---

## E8 — Security & Anti-Cheat

### QUIZ-039 · Move question answers out of the client-side response
**Type:** Feature | **Priority:** P1

Currently the full question and all answers (including the correct one, as position index 2 in the original array) are sent to the frontend. A motivated candidate could inspect network traffic to find the correct answer.

**Acceptance Criteria:**
- The correct answer index is never sent to the client before an answer is submitted
- The client submits its chosen answer index; the server evaluates correctness
- `wrongAnswerDetails` (which reveals the correct index) is only returned after the answer is submitted, never before
- This is already the case for the answer evaluation — verify and document that no other response leaks correctness

---

### QUIZ-053 · Ignore a second answer click while the first is in flight
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done

**Shipped 2026-08-30.** An `answering` ref guards the top of `answerQuestion` and
is released in a `finally`, so it stays true across `endTurn()` and the next
`askQuestion()`. The buttons carry `disabled: answering`, which `ButtonGroup`
already honours on the element and styles with `opacity-50 cursor-not-allowed`.
Both halves were needed: the ref is the fix, the disabled state is what makes it
legible.

Covered three ways, each verified to fail without the guard: two unit tests (two
synchronous clicks submit one answer; the buttons report disabled mid-flight) and
a Playwright spec that counts `/api/answer-question` requests rather than reading
the screen, because multiple-choice quizzes render no progress counter.

**QUIZ-073 had broken the e2e suite and this ticket found it.** The support
helpers branched on `quiz.autoAdvance`, which the catalog parsed out of the quiz
definitions — a field QUIZ-073 deleted. `booleanField` returns `false` for a
missing field, so every quiz took the "wait for Next Question" path and timed
out. The branch, the dead `advancePastFeedback` helper, the catalog field and the
README line are all gone; there is one path now. `journeys.spec.ts` also asserted
the removed feedback line, and was rewritten to assert the final MMR and rank on
the game-over screen, which is the only place the score is now shown.

19 e2e pass, 652 frontend unit tests pass, `vue-tsc` clean.
**Discovered by:** QUIZ-052

`answerQuestion` in `frontend/src/features/gameplay/GamePlay.vue:67` awaits the
API call with no in-flight guard, and the answer buttons stay enabled the whole
time. A second click during that window submits a second answer.

On an auto-advancing quiz this is worst, because the handler continues into
`endTurn()` and `askQuestion()` and the options are replaced in place. The second
click therefore lands on the *next* question, in the same screen position, before
the candidate has read it. One double-click answers two questions.

That is not a rendering nuisance. On a scored quiz the candidate loses a question
they never saw; on a Likert survey it silently skews a factor score, and the
result is a profile an employer may act on. `mbti` (24), `leadership` (24) and
`work-style` (99) all auto-advance, and `work-style` has the most exposure.

Found while writing the QUIZ-052 smoke tests: the suite had to wait for the
question text to change between clicks, because clicking as fast as Playwright
can finished a 24-question sitting in fewer than 24 clicks.

The codebase already has the pattern to copy — `GameLobby.vue` disables its CTA
with `:disabled="loadingQuizId === quiz.id"` while a game is being created.

**Acceptance Criteria:**
- A second click is ignored while an answer request is in flight, for both
  answer styles
- The answer buttons are visibly disabled during that window, so the state is
  legible rather than silent
- Applies to the auto-advance path specifically: no answer is submitted between
  `endTurn()` and the next question rendering
- A Playwright test clicks the same option twice in rapid succession and asserts
  exactly one question was answered
- The QUIZ-052 helpers keep their wait on the question text changing; the guard
  makes the race harmless but the wait is still what makes the test honest

---

### QUIZ-040 · Add server-side per-question time enforcement
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-031

The client-side timer (QUIZ-031) can be bypassed by pausing execution or submitting after the timer fires client-side. The server should reject answers submitted beyond the allowed window.

**Acceptance Criteria:**
- The server records the timestamp when a question is asked
- If `answer-question` is called more than `secondsPerQuestion + 5s` after `ask-question`, the answer is treated as a timeout (wrong, no partial credit)
- Server returns a `{ timedOut: true }` flag in the response when this happens

---

## E9 — User Profile & History

### QUIZ-041 · Implement User Profile page with real data
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-026, QUIZ-027

`UserProfile.vue` currently displays entirely mocked hardcoded values. It needs to load real historical data for a player by email or persistent player ID.

**Acceptance Criteria:**
- ~~If a player email is stored in `localStorage` (set after QUIZ-033), the profile page fetches that player's historical sessions from a new `GET /api/player/:email/history` endpoint~~
- The profile page fetches this player's finished sittings by their `player_id`, which is the browser GUID or the Auth0 subject
- Displays: total quizzes taken, average accuracy per quiz type, MMR trend over time (line chart), best and worst topics across all sessions
- The mock data refs are removed

**Amended 2026-08-31.** The first criterion named an email that will never be
collected: QUIZ-033 is skipped and QUIZ-144 removes the prompt entirely. It was
also written before the identity existed. `results.player_id` has carried the
player since QUIZ-110 and `findAll` already filters on it, so the history this
page needs is a query away and needs no new endpoint keyed by an address.

---

### QUIZ-042 · Add MMR trend chart to User Profile
**Type:** Feature | **Priority:** P3
**Depends on:** QUIZ-041

A line chart showing MMR score over time across the player's quiz history, broken down by quiz type.

**Acceptance Criteria:**
- Chart is rendered using a lightweight charting library (e.g., Chart.js via `vue-chartjs`)
- One line per quiz type the player has taken
- Tooltip shows date, quiz type, and MMR on hover

---

## E10 — Infrastructure

### QUIZ-043 · Add environment configuration for local vs production host addresses
**Type:** Feature | **Priority:** P1

`hostAddress` is currently passed as a prop from `App.vue` and relies on a hardcoded check or environment detection. As the app grows this needs to be a proper environment variable.

**Acceptance Criteria:**
- `VITE_API_BASE_URL` environment variable drives the API base URL in the frontend
- `.env.example` documents all required env vars
- Local dev defaults to `http://localhost:3000`; production uses the Netlify/Vercel URL

---

### QUIZ-044 · Set up a CI pipeline with test and build gates
**Type:** Feature | **Priority:** P1

> **Skipped 2026-08-29.** Not wanted yet. Revisit when more than one person
> commits, or when a validator gate is missed in review often enough to hurt.
>
> **Reopened 2026-12-23.** The user wants the checks on every pull request, in place
> of the Vercel previews. `.github/workflows/checks.yml` builds, lints and tests each
> one. Two criteria are open: `main` has no rule that blocks a merge, and `README.md`
> has no badge.

Before 2026-12-23 there was no automated CI. PRs can merge with broken tests or a failing TypeScript build.

**Acceptance Criteria:**
- GitHub Actions (or equivalent) workflow runs on every PR
- Steps: `npm test -- --run` (domain), `npm test -- --run` (frontend), `npm run build` (frontend), `npm run eslint`
- PR is blocked from merging if any step fails
- Badge in `README.md` shows current build status

---

### QUIZ-045 · Add database migration tooling
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-027

Once a persistence layer is chosen, schema changes need to be managed safely across environments.

**Acceptance Criteria:**
- A migration tool (e.g., `node-migrate`, `db-migrate`, or Knex migrations) is set up
- `npm run migrate` applies pending migrations
- `npm run migrate:rollback` undoes the last migration
- CI pipeline runs migrations against a test database before running server tests

---

### QUIZ-052 · Add Playwright end-to-end tests against the dev servers
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

Every test in the repo runs against a module in isolation: 122 domain tests, 206
frontend component tests, and `validate-quiz.mjs` checking that files exist and
are registered. Nothing exercises the running system, so a whole class of defect
is invisible until someone clicks through by hand.

That class is not hypothetical here. `GameLobby.vue` renders straight from
`quizRegistry`, `QuestionerFactory.create` falls through to `new Questioner()`
for an unknown type, and `GameOver.vue` and `Statistics.vue` resolve with
`quizRegistry.find(...) ?? quizRegistry[0]!`. A quiz wired up wrong therefore
shows a working lobby button that serves developer questions and renders the
developer results screen. Nothing throws, no test fails, and the static
validator cannot see it because every file is present and registered.

There are now twelve quizzes. Clicking through all of them by hand is the only
current way to know they play.

**Scope:** development only. This is a "does the system actually work" harness,
not a deployment gate — QUIZ-044 (CI) is skipped, so these run locally, on
demand.

**Acceptance Criteria:**
- Playwright installed in the repo root with `npm run e2e` and `npm run e2e:ui`
- `playwright.config.ts` starts both dev servers via `webServer`: the Fastify
  server on port 3000 (`npm run start:server`) and Vite (`npm run start:frontend`),
  reusing an already-running instance when there is one
- **Smoke test, parameterised over `quizRegistry`, one case per quiz.** For each:
  start it from the lobby, answer every question, reach Game Over, and assert
  the screen belongs to *that* quiz rather than the developer fallback. This is
  the test that catches the silent-fallback class above
- A full-journey test for one tiered quiz: name entry, answer a question
  correctly and incorrectly, check the MMR moves, open the statistics modal,
  close it
- A full-journey test for one Likert survey, asserting a personality result
  renders (a four-letter code for `leadership`, a nine-factor profile for
  `work-style`)
- An error-path test: stop the API or intercept the route, and assert the UI
  shows the failure message and its retry button rather than an empty screen
- Tests select by role or visible text, not by CSS class, so a Tailwind change
  does not break them
- `docs/` or `README.md` records how to run them and that the dev servers must
  be available
- No change to application code to make a test pass; add a `data-testid` only
  where no accessible selector exists

**Notes:** the lobby smoke test replaces the manual click-through that
`adding-a-quiz` currently relies on for its "does it actually play" check. Once
this exists, that skill's step 4 should run it.

**Shipped:** `playwright.config.ts`, `e2e/` (`lobby-smoke.spec.ts`,
`journeys.spec.ts`, `quiz-catalog.ts`, `README.md`), `npm run e2e` and
`npm run e2e:ui`. 16 tests, about a minute. No application code changed and no
`data-testid` was needed.

The catalog reads `frontend/src/quizzes/*/*.definition.ts` off disk rather than
importing `quizRegistry`, which cannot load outside Vite because each definition
imports two `.vue` files. A new quiz therefore gets a smoke test automatically.

**Found while building it:** the API server must not be reused between runs. It
`require`s `server/src/domain/dist` at startup, so an instance left running from
the previous day served a build with no leadership questioner — eleven quizzes
passed and the twelfth was reported as a product bug that did not exist.
`reuseExistingServer: false` for Fastify, `true` for Vite.

---

### QUIZ-056 · Wire up the coverage and mutation commands
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** authoring the `verifying-tests` skill

Stryker and `@vitest/coverage-v8` are already installed and configured in all
three packages — `domain/stryker.config.json` and its siblings are committed.
Neither has an npm script, so running either means remembering the flags, and
mutation testing does not run at all as configured.

Two blockers, both hit on the first attempt:

- `buildCommand` is `npm run build`, which in `domain` is
  `node ../scripts/generate-citations.mjs --check && tsc`. Stryker copies the
  package into `.stryker-tmp/` and runs it there, where `../scripts` does not
  exist, so every run dies with `MODULE_NOT_FOUND`. `--buildCommand ""` works,
  because the vitest runner transpiles TypeScript itself.
- `.stryker-tmp/` survives a failed run and is not gitignored. Vitest then
  collects the sandbox copy alongside the real tests: every test runs twice and
  the coverage report counts both.

**Value alone:** `npm run coverage` and `npm run mutate -- <file>` work from a
cold checkout, so the numbers in the `verifying-tests` skill can be reproduced
rather than taken on trust.

**Acceptance Criteria:**
- `coverage` and `mutate` scripts in `domain`, `frontend` and `server`
- `coverage` emits `json-summary`, which `weakest-covered.mjs` reads
- `stryker.config.json` either drops the build command or uses one that works
  inside the sandbox; the fix is recorded in the file, not just made
- `.stryker-tmp/` and `coverage/` are gitignored
- `node .claude/skills/verifying-tests/scripts/weakest-covered.mjs domain`
  reproduces the skill's baseline: 22 logic files, 88.1% logic-only statements
- **No score threshold and no CI wiring.** QUIZ-044 is skipped, and a mutation
  threshold is met most cheaply by weak assertions

**Shipped:** 2026-08-30. `coverage` and `mutate` scripts in all three packages.
`npm run mutate -- src/game.ts` works, because the script ends in `--mutate` and
npm appends the path to it. A bare positional is read by Stryker as a config
file, which is the first thing that went wrong.

`domain/stryker.config.json` drops `buildCommand` and says why in the file.
`.stryker-tmp/` and `coverage/` were already gitignored, and both vitest configs
now exclude the sandbox copy.

**The 2026-08-29 baseline does not reproduce, and should not.** The repo moved:
23 logic files rather than 22, and 93.8% logic-only rather than 88.1%.
`verifying-tests` now records both, dated, rather than replacing the old one.

---

### QUIZ-046 · Add production-ready logging and error tracking
**Type:** Feature | **Priority:** P2

The server uses Fastify's built-in logger (`logger: true`) but there is no structured error tracking, alerting, or log aggregation.

**Acceptance Criteria:**
- Unhandled errors are caught and logged with request context (session ID, route, query params — excluding PII)
- An error tracking integration is configured (e.g., Sentry free tier)
- Log level is configurable via `LOG_LEVEL` environment variable
- Sensitive fields (player email) are scrubbed from logs

---

### QUIZ-191 · Check that the deployed bundle matches the frontend source
**Type:** Bug | **Priority:** P2

`frontend/vite.config.ts` builds to `server/public`, and `server/vercel.json`
serves that directory as the static site. The bundle is committed, so the deploy
ships whatever was last built rather than whatever `frontend/src` now says.
Nothing compares the two.

**Discovered by:** the E16 deploy check on 2026-09-08. QUIZ-187 set
`topicsPickable: true` on the system-design definition and did not rebuild, so
the committed bundle carried one `topicsPickable` flag where the source carried
two. The architecture picker was absent in production and present in the tests.

This is the same class of gap as the citation staleness check, which already
fails the build when `practice-citations.ts` is behind its ledger.

**Acceptance Criteria:**
- A script rebuilds the frontend and reports whether `server/public` differs
- The check runs where a stale bundle is cheap to fix, not after a deploy
- A stale bundle fails, and names the file that differs

---

### QUIZ-1292 · Close the issue of each finished ticket and epic after a merge
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-24, in PR 303. `.github/workflows/close-issues.yml` runs
`sync-issues.mjs --close-only --apply` on `main`. Its first run, 51564235690, closed the
seven issues below, and the board showed each one as Done. It created and reopened no issue.
**Discovered by:** the user's question on 2026-12-24, "did you update the issues and
tickets?". Seven finished issues were open after the merge of PR 302, and seven older ones
were open too. The sync was a manual step, and `sync-issues.mjs` closed no epic.

**Value alone:** the roadmap board shows finished work as Done, with no step by hand.

`.github/workflows/close-issues.yml` runs `sync-issues.mjs --close-only --apply`.

**Acceptance Criteria:**
- A merge into `main` that changes `docs/backlog/` closes the issue of each done or skipped ticket, with its note
- It closes the issue of each epic with no open ticket, and leaves an epic that has one
- It creates no issue and reopens none
- The first run on `main` closes QUIZ-1231, QUIZ-1233, QUIZ-1234, QUIZ-1236, QUIZ-1237, E98 and E99, and the board shows them as Done

### QUIZ-1293 · `check:tokens` fails on `main`, and no check runs it
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** QUIZ-1243 on 2026-12-24. `npm run check:tokens` in `frontend/` exits 1. It counts 177
arbitrary sizes against 176 in the baseline, and 24 controls with no visible focus against 23. The
counts are the same without the changes of QUIZ-1243, so an earlier change caused them. The checks of a pull
request do not run this command.

**Shipped:** 2027-01-02. The extra size was `align-[-1px]` on the status ring in `LessonList.vue`, from
`d4414b42`, and it is the standard `top-px` now, in the same place on the screen. The count of controls with no visible focus was
already back at 23. `checks.yml` has a `check-tokens` job, and an automatic Dependabot merge waits for it.

**Value alone:** a control that loses its visible focus is found before the merge.

**Acceptance Criteria:**
- The new control with no visible focus has one, and the new arbitrary size is a token
- `npm run check:tokens` exits 0, and no count of the baseline rises
- `.github/workflows/checks.yml` runs it

---

### QUIZ-1579 · Count each control with no visible focus
**Type:** Chore | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** nothing
**Discovered by:** the adversarial review of the first half of E116 on 2027-01-02. `focusVisibleGaps` in `frontend/scripts/check-tokens.mjs` counts files, and it skips each
file that has `focus-visible` anywhere. A button with `outline-none` added to `AppButton.vue` left the count at 23. At the time 16 of the 91 `.vue` files were skipped
like that, and a second bad control in one of the 23 counted files adds nothing either.

**Shipped:** 2027-01-02 in `dbb4a161`: `focusVisibleGaps` counts each control that hides its outline and has no focus style, in the template or in the CSS of its file. The new baseline is 0. The 23 files of the old count have controls that keep the ring of the browser. A button with `outline-none` in `AppButton.vue` raises the count to 1. Classes that a script builds are not seen.

**Value alone:** the check that runs on each pull request finds a new control that hides its focus, in any file.

**Work.** Count the controls that take their outline away and have no focus style of their own, in place of the files. Set the new baseline in the same change.

**Acceptance Criteria:**
- A button with `outline-none` and no focus style raises the count in a file that already has a `focus-visible` rule
- `npm run check:tokens` exits 0 on the branch, with the new baseline committed

---

## E11 — Replayability

> **Why this epic exists.** A 2026-08-30 grilling session on the purpose of the
> project settled three things that bound every ticket below.
>
> The site has almost no reason to return. `tiered-questioner.ts:121` splices a
> question out within a session, but the questioner is rebuilt per session and
> reloads from source, so session two re-asks what session one already answered.
> `onAnswerResult` finds a player's level every session and throws it away.
>
> **Durable persistence was deliberately out of scope for all of these.** No
> Neon, no SQL, for a good while. Identity was to be a name and a GUID in
> `localStorage` against a long-TTL server session; a deploy drops it, which was
> accepted because there is no usable product yet. This was a business-model
> choice and not a delay: it ruled out every path where a *service* is sold, and
> the B2B certification mechanics that were also wanted, an expiring credential,
> an assigned re-test, a report a player uses in a review, were parked with it.
>
> **Reversed on 2026-08-30.** QUIZ-027 shipped on the same day this was written,
> so the constraint was stale within hours: there is a Neon database, and
> QUIZ-099 already keeps live sessions in it. QUIZ-074 was built against Postgres
> on that basis. The parked certification tickets, QUIZ-086 to QUIZ-088, are no
> longer blocked by a missing store, and each needs re-reading before it is
> planned rather than being picked up as written.
>
> Replayability here is for a stranger. The author of a bank cannot be taught by
> it.

### QUIZ-074 · Stop re-asking questions a player has already answered
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done

The foundation ticket, sliced to deliver a visible outcome rather than an
identity mechanism nobody can see. A player who returns should meet new
questions.

A topic bank holds 40 questions, 10 per tier, and a session serves 10. Without
memory a bank feels exhausted after two sittings, because the second one repeats
the first.

**Value alone:** a second session is not a rerun of the first.

**Acceptance Criteria**, as written, and two of them were overtaken:
- A player enters a name and receives a GUID, stored in `localStorage` and sent
  with subsequent requests
- ~~`server/src/session-store.js` holds that player's state under a long TTL~~
  The history is in Postgres. The in-memory store is per process and would lose
  a player between two consecutive requests, which is the defect QUIZ-099 fixed
- Answered question ids are recorded and filtered out when a questioner is built
- A player who has exhausted a bank is told so, rather than silently repeating
- ~~Losing the GUID, or a server restart, starts the player fresh with no error~~
  Losing the GUID still does, and that is the way out. A restart no longer does,
  which is the point of using the database
- No email is collected, and nothing stored identifies a person
- Server and frontend tests cover the returning-player path and the reset

**Shipped:** 2026-08-30, against Postgres rather than memory, on the decision
recorded in the epic preamble above.

- `server/migrations/003_answered_questions.sql` holds one row per question a
  player has been asked. The row is a GUID, a quiz and a question key: no name,
  no email, nothing that identifies a person.
- `server/src/question-key.js` names a question by a hash of its stem and its
  six answers. It was already in `session-codec.js` for QUIZ-107, and both
  readers need the same thing: a name that survives a deploy adding questions,
  which a bank index does not.
- `server/src/answered-questions.js` is the repository, Postgres or memory, in
  the shape the other two use. **A failed read answers an empty set rather than
  the memory fallback's copy:** repeating questions is the behaviour before this
  ticket, while a partial set would hide half a bank for no visible reason.
- `server/src/player-questioner.js` builds the questioner with those questions
  removed, and reports how many the player has never seen.
- `frontend/src/player-identity.ts` keeps the GUID. Storage that throws or
  refuses gets a fresh id per visit rather than an error.

**A Likert survey is not filtered, deliberately.** It measures the person rather
than teaching them, so re-asking it is the point, and its questioners draw a
fixed number of items per factor. Removing items would break the draw rather
than shorten it. `questionsRemaining` is null for those quizzes.

**One domain change, and it is a defect this ticket made reachable.**
`TieredQuestioner.displayQuestionAndAnswers` answered a tuple of empty strings
when the tier it drew from was empty, and the player saw a blank question. A
tier holds 10 and a sitting serves 10, so one sitting could already empty one;
a returning player could arrive with it already empty. It now draws from the
nearest stocked tier and moves the difficulty with it, so the category and the
statistics say where the question came from.

**Not verified against the deployed site.** `npm run migrate` has not run.

---

### QUIZ-075 · Resume a player at the tier they reached
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-074

`TieredQuestioner.onAnswerResult` already climbs on two consecutive correct and
drops on three consecutive wrong. The adaptation is finished; only the memory is
missing, so every session re-derives a level the app already knew.

**Value alone:** a returning player starts where they left off instead of at easy.

**Acceptance Criteria:**
- The reached tier is stored with the player's session state and restored on
  return
- A new player still starts at easy
- `onAnswerResult` is unchanged. This ticket stores its result, it does not
  re-tune it
- Domain tests cover restoring each of the four tiers

**Shipped:** 2026-08-30.

- `TieredQuestioner.resumeAt` is the whole domain change. `onAnswerResult` is
  untouched, as the ticket asked: this stores its result rather than re-tuning
  it.
- `server/migrations/004_player_tier.sql` holds one row per player and quiz,
  overwritten as the tier moves. It carries a GUID, a quiz and a tier, the same
  as `answered_questions`, and identifies nobody.
- `server/src/player-tier.js` is the repository, in the shape
  `answered-questions.js` already uses. **A failed read answers null**, which
  starts the player at easy: that is the behaviour before this ticket, while a
  stale tier would put a player somewhere they never reached.
- The tier is written after **every** answer, not at the end. A sitting a
  player abandons is still one they learned from, and nothing marks the end of
  one for a player who closes the tab.
- `Game.getCurrentCategory` delegates to the questioner, so `app.js` reads the
  tier without reaching through the game into a private field.

**A survey stores nothing.** `getCurrentCategory` answers a dimension name
there, which is not a tier and which only a tiered questioner could resume, so
`app.js` writes a row only for the four tier names.

**The tests read the store through `require`, not `import`.** The app reaches
its stores through `require`, and a test file is a module, so an import builds
a second in-memory store and reads an empty one. `tests/support/app.js` already
had the same problem and the same fix.

**`npm run migrate` has not run.** The new table does not exist on the deployed
database yet, where the store falls back to memory.

---

### QUIZ-076 · Show a per-tag mastery map with the gaps visible
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Depends on:** QUIZ-074

Named in the grilling session as one of the two most valuable mechanics. An
unfinished thing pulls; a score does not. Per-tag statistics already exist —
"track performance by topic tags" and "show strongest and weakest topics" are
both struck through in `README.md` — so this is a view over state, not new
measurement.

**Value alone:** a player can see which topics they have not covered and pick one.

**Acceptance Criteria:**
- A map of tags for the current quiz, each showing covered, correct, and untouched
- Untouched tags read as gaps rather than as zero scores
- The existing tag statistics are reused
- A player with no history sees the full map as unattempted, not an empty state

**Shipped:** 2026-08-30.

- `domain/src/mastery-map.ts` counts the bank by tag and sorts the least
  covered tags first, so the gaps are what a player reads first.
- `server/src/player-questioner.js` exports `bankQuestions`, the **unfiltered**
  bank. QUIZ-074 removes answered questions from the questioner it hands out,
  and a map built from that one would lose exactly the tags it must report.
- `/api/statistics` merges the map into the payload rather than
  `statisticsPayload` building it. The map reads the player's whole history,
  and a stored result is a record of one sitting, so the two must not share a
  shape.
- `frontend/src/components/TagMasteryMap.vue` renders once beside the per-quiz
  panel. The nine tiered panels are nine copies of one template, and a tenth
  section in each of them is nine places to forget.

**`covered` and `correct` disagree, deliberately.** Coverage counts every
sitting, because the answered-question history holds it. Correctness counts the
current sitting, because nothing stores it. A returning player therefore reads
coverage with this run's accuracy beside it, not a lifetime score.

**A survey has no map.** `tagMastery` is null for a Likert quiz, the same way
`questionsRemaining` is, and for the same reason: there is no bank to cover.

---

### QUIZ-077 · Rank a score against an anonymous cohort histogram
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done

The other mechanic named most valuable. It needs a **counter, not an identity** —
an append-only histogram of scores per bank, with no accounts, no user rows and
no PII, so it carries none of the persistence cost this epic is avoiding. A flat
file is enough.

**Cold start is answered honestly.** Show the raw score until enough real plays
accumulate, then switch the percentile on. Do not seed a fabricated distribution:
on a site whose pitch is "here is what was actually measured", that is the one
credibility hit that cannot be taken back.

**Value alone:** a finished quiz says whether that score is normal.

**Acceptance Criteria:**
- Completing a quiz appends its score to a per-bank histogram
- The histogram holds counts only, and cannot be traced to a player
- Below a stated threshold of plays, the results screen shows the raw score and
  says the comparison is not available yet
- Above it, a percentile is shown against real recorded plays
- The threshold is named in the ticket's implementation note and configurable
- Server tests cover both sides of the threshold

**Shipped:** 2026-08-30, against Postgres rather than a flat file. The database
the epic preamble records made the table the smaller change: a flat file needs
its own concurrency story on a serverless host, and the store beside it already
had one.

- **The threshold is 20 recorded plays**, from `COHORT_MIN_PLAYS`. Below it the
  screen shows the raw score, says how many plays are still needed, and says
  that nothing there is estimated.
- `server/migrations/005_score_histogram.sql` is a counter and not an identity:
  a quiz, a score and a count, with no player id, no session id and no time, so
  a row cannot be traced back to anybody.
- The score is the count of right answers, which is the number the player is
  already shown.
- `domain/src/cohort-rank.ts` ranks a score against the counts. **A tie counts
  as beaten by nobody**, so a score everybody else also got reads as 0 rather
  than as an achievement.
- A failed read answers an empty histogram rather than the memory fallback's
  copy. No plays means no comparison, which is what every quiz looks like
  before it is played; a partial histogram would rank a player against a number
  nobody measured.
- The rank is null until the sitting is finished, because an unfinished score
  is not comparable with finished ones.

**Nothing is seeded, and the code cannot seed it.** The only writer is the
completion path, which counts one finished sitting.

**`npm run migrate` has not run.** The table does not exist on the deployed
database yet, where the store falls back to memory.

---

### QUIZ-078 · Let a player draft the topics they are asked about
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

Needs no identity and no stored state, so it can land at any point in this epic.
Choosing narrows a 40-question bank into something a player can deliberately
practise.

**Value alone:** a player picks three tags and is asked only about those.

**Acceptance Criteria:**
- Before starting, a player may pick up to three tags from the quiz's tag set
- The questioner draws only from questions carrying at least one picked tag
- Picking nothing behaves exactly as today
- A selection with too few questions to fill a session says so before starting

**Shipped:** 2026-08-30, and it stores nothing. The picks travel in the request
that starts the sitting, so closing the tab forgets them, which is what the
ticket meant by needing no identity.

- `GET /api/tags?questioner_type=` names the bank's tags with how many
  questions hold each, most common first, so a player drafts from what can
  actually be asked.
- `GET /api/?tags=a,b,c` narrows the bank before QUIZ-074's exclusion and
  QUIZ-079's requeue, because a player asked for these questions and not
  others.
- **A fourth tag is dropped rather than refused.** The picker cannot offer one,
  so a fourth comes from a URL, and cutting the list is the smaller surprise.
- A selection that cannot fill a sitting answers `tooFewQuestions`, and **not**
  `bankExhausted`: the picks are the problem, not the bank, so the message asks
  for another pick rather than another quiz.
- The picker is on the card, because the session is built when the card is
  clicked and the player setup screen comes after that.
- A survey offers no topics. Its questioner has no tiers to draw from and its
  draw is fixed per factor.

**Two lobby specs stopped clicking by position.** The card now holds a second
button, so `clickQuiz` goes through `#start-<id>`. QUIZ-108 had already moved
these tests once for the same kind of reason.

---

### QUIZ-079 · Requeue the questions a player got wrong
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-074

The scheduling half of "remember, then schedule". Wrong answers return in later
sessions instead of being lost. QUIZ-073 supplies the reason they were wrong, so
a requeued question is a second attempt at something explained, not a repeat.

**Value alone:** a question answered wrongly comes back.

**Acceptance Criteria:**
- Wrong answers are recorded against the player and preferred when a later
  session selects questions
- A requeued question answered correctly leaves the queue
- The queue never crowds out unseen questions entirely; the mix is stated and
  tested
- Interaction with QUIZ-074's exclusion is explicit: a requeued question is not
  filtered as "already seen"

**Shipped:** 2026-08-30.

- **The mix is three of ten.** `REQUEUE_LIMIT` in
  `server/src/player-questioner.js` re-includes at most three wrong answers, so
  seven of a sitting's ten questions are unseen. Without a cap a player who
  missed twenty would drill the same bank until they memorised it.
- `006_answered_questions_correct.sql` adds one column to the table QUIZ-074
  already writes, rather than a second table. **Null for every row written
  before it**, and a null is not a wrong answer.
- `TieredQuestioner.prioritise` draws a requeued question ahead of the tier's
  unseen ones. It stays in **its own tier**, so the category and the statistics
  still say where it belongs, and a player who has not climbed to that tier
  does not meet it early.
- The requeued keys are exempt from QUIZ-074's filter, which is the one case
  where that exclusion must not apply.
- `questionsRemaining` still counts what the player has never met, so a
  requeued question does not read as bank left to explore.
- The outcome is recorded after scoring, where the answer is known. The row
  itself is still written before, because scoring can end the sitting.

**One claim is tested at the store rather than through a sitting.** "A requeued
question answered correctly leaves the queue" needs a right answer on demand,
and the answer ordering is shuffled per draw, so a test cannot aim at it. The
wiring test beside it asserts that a real sitting records the outcome it
actually got, right or wrong.

**`npm run migrate` has not run.** The column does not exist on the deployed
database yet, where the store falls back to memory.

---

### QUIZ-080 · Expose ledger claim grades and add the folklore hunt mode
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

The first of three modes that no competitor can copy, because each needs a graded
ledger to exist. Sliced together with the data it needs, so the enabler is not a
ticket that delivers nothing alone.

`domain/src/generated/practice-citations.ts` carries citations but not grades, so
the frontend cannot currently tell a `strong` claim from `folklore`.

**Value alone:** a playable mode that asks which of four widely-held beliefs the
research does not support.

**Acceptance Criteria:**
- The generated citations module carries each claim's grade alongside its sources
- `scripts/generate-citations.mjs` and its `--check` build gate still pass
- A mode presents four claims, one graded `folklore`, and asks which is unsupported
- The reveal names the grade and shows the sources for the supported claims
- Only areas with a ledger offer the mode; the rest do not show it
- `cd domain && npm test -- --run && npm run build && npm run lint`

**Shipped:** 2026-08-30, as a registered quiz called Folklore Hunt.

**The first criterion was already met.** `practice-citations.ts` has carried
`grade` on every citation since it was generated; what was missing was a claims
view, not a pipeline change. `gradedClaims()` inverts the stem-keyed map into
one entry per claim, so **no generator change was needed and the `--check`
gate is untouched.**

- Four claims about **one area**, three graded strong or moderate and one
  graded folklore. Four claims from four areas would be told apart by their
  subject rather than by their evidence.
- The reveal is the existing explanation and citation panel: it names the
  folklore claim's grade and carries the supported claims' sources.
- **Areas with no ledger contribute nothing**, and neither do the two with a
  ledger but no folklore claims yet: agile and devops. 26 questions exist
  today, from 6 areas, and a sitting serves 10.
- `interleaveByArea` keeps two questions of the same area apart. Their stems
  differ only by area, so a repeat reads as the same question asked twice —
  and the e2e smoke test, which waits for the heading to change, hung on
  exactly that before it was fixed.
- The panel is the shared tiered one **without the difficulty section**: the
  mode has no tiers, and its categories are areas.

**It does not use QUIZ-074's history, QUIZ-076's map or QUIZ-079's requeue.**
Those work on `TieredQuestioner`, and this questioner has no tiers. A player
therefore can meet the same claim across two sittings. Worth a ticket if the
mode gets used.

---

### QUIZ-081 · Add the grade-the-claim mode
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-080

**Value alone:** a mode showing one claim and asking whether the evidence is
`strong`, `contested` or `folklore`.

**Acceptance Criteria:**
- A claim is shown and the player picks a grade
- The reveal gives the real grade, its boundary condition, and its sources
- `unsupported` and `retired` claims are never offered, per the rubric
- Scoring treats an adjacent grade differently from an opposite one, or the
  ticket records why it does not

**Shipped:** 2026-08-30, as a registered quiz called Grade The Claim.

- **The generator now carries each claim's boundary.** QUIZ-080 needed no
  pipeline change; this one did, because a grade without its boundary reads as
  a verdict on the practice rather than on what one study measured. The
  `--check` gate still passes.
- The claim is the question's `setup` and the stem stays one sentence, which is
  the shape the bank format already uses.
- **A neighbour on the ladder earns half credit**, anything further earns none.
  `GRADE_LADDER` runs strong, moderate, contested, folklore. Calling a moderate
  finding strong misreads how far it generalises; calling folklore strong is a
  different mistake.
- `unsupported` and `retired` are never offered, per the rubric: both would ask
  the player to guess a bookkeeping state rather than read evidence.
- Questions are interleaved by area for QUIZ-080's reason. The stems differ
  only by area, and the e2e smoke test waits for the heading to change.

---

### QUIZ-082 · Show a belief audit at the end of a run
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-080

The mechanic that makes the problem this project is aimed at legible to a player:
an LLM reproduces folklore as fluently as findings, so confidence is uncorrelated
with correctness. The audit shows a player which of their own answers were the
widely-held belief rather than the measured one.

**Value alone:** a finished run tells a player which of their beliefs are folklore.

**Acceptance Criteria:**
- After a run, wrong answers that correspond to a `folklore`-graded claim are
  listed as such
- Each names what was measured instead, and links its sources
- A run with no folklore-graded wrong answers says so rather than showing an
  empty panel
- Works from the same generated grade data as QUIZ-080, with no new pipeline

**Shipped:** 2026-08-30, off the reviews a sitting already stores. A review
carries its question's citations, and a citation carries the grade the ledger
gave it, so the audit needed **no new pipeline and no new record**.

- A wrong answer is audited when its question carries a folklore-graded claim.
  The panel names that claim, what was measured instead, and links the sources
  behind the measured one.
- **A right answer is never audited**, and neither is a wrong answer on a
  question with no folklore claim: being wrong about a contested claim is not
  the same as believing folklore.
- An empty audit says the run was clean. A blank panel would read as a missing
  feature rather than as a good result.
- `beliefAudit` is **null** for a bank that cites no research, where an empty
  list would claim the player believes no folklore rather than that nothing was
  checked.

**The audit is per question, not per option.** The ledger cites a question, so
what is asserted is "this question's wrong answers encode this folklore claim",
not "the option you picked was that claim". Tightening that needs the ledger's
`Questions` column to name the option, which is a ledger change, not a code one.

---

### QUIZ-085 · Surface newly released banks so a drop is a reason to return
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

Shipping a bank is the one return mechanic that costs no extra work, because
authoring is happening anyway. It only functions as one if a returning player can
see that something is new; today every quiz looks the same age.

This is also the phase that pays twice: the authoring is the project owner's own
learning loop, and it is the product's content cadence.

**Value alone:** a returning player can see what is new since their last visit.

**Acceptance Criteria:**
- Each quiz definition carries a release date
- The lobby marks banks released recently, and orders or badges them so a new one
  is findable without reading every card
- "Recently" is a named constant, not scattered comparisons
- A player with no history sees the lobby unchanged rather than everything marked
  new
- `GameLobby.test.ts` covers a new bank and an old one

**Shipped:** 2026-08-30.

- **`RECENTLY_RELEASED_DAYS` is 30**, in `quiz-registry.ts` beside
  `isNewlyReleased`, which is the only place a release date is compared.
- Each definition carries `releasedOn`. The dates are **the day each definition
  file was first committed**, read out of git rather than invented, so the
  badge tells the truth about the two banks that shipped this month.
- A returning player sees a badge only on banks released **since their last
  visit**, which `player-identity.ts` keeps beside the GUID. A first visitor
  sees whatever is genuinely recent: marking everything a stranger has not seen
  would mark the whole lobby and say nothing.
- The lobby records the visit on mount, after reading the previous one, so the
  screen the player is looking at still shows the badge.
- New banks sort to the front. `Array.prototype.sort` is stable, so everything
  else keeps the registry's order.
- The `adding-a-quiz` checklist carries the new required field.

**The tests freeze the clock rather than edit the dates**, so they run against
the real definitions and would catch a date the registry stops reading.

---

### QUIZ-110 · Key a finished result to the player who sat it
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Discovered by:** re-reading QUIZ-086 to QUIZ-088 on 2026-08-30, which are all
blocked on the same missing join.

`server/migrations/001_results.sql` stores `player_name`, a string the player
typed, and no player id. `recordCompletion` in `app.js` has
`session.playerId` in hand and does not write it. Two sittings by the same
person are therefore two unrelated rows, and "this player's results" cannot be
asked for at all.

Everything else in E11 already keys on the GUID: `answered_questions`,
`player_tier`. The results table is the one store that does not, because it
predates the identity QUIZ-074 introduced.

**Value alone:** a player's own sittings can be listed, which nothing can do today.

**Acceptance Criteria:**
- `results` carries a nullable `player_id`, written on completion when the
  sitting has one
- **Nullable, and old rows stay null.** Sittings finished before this cannot be
  attributed to anybody, and guessing by `player_name` would attribute one
  person's result to another with the same name
- The repository can list a player's results, newest first
- `player_name` is unchanged. It is a display name the player typed, and it is
  not an identity
- Server tests cover a sitting with an id, a sitting without one, and the
  listing

**Shipped:** 2026-08-31, because QUIZ-136 is blocked on it and could not be
finished without it. `server/migrations/007_results_player_id.sql` adds a
nullable `player_id` and an index on `(player_id, completed_at DESC)`.
`recordCompletion` writes `session.playerId`, which it already had in hand, and
`findAll` takes a `playerId` filter.

**Old rows stay null and are not guessed at.** A listing for a player leaves
them out; a listing with no player named still returns them. `player_name` is
untouched: two people called Alice are still two people, and the name was never
an identity.

`ON CONFLICT` now updates `player_id` as well, so a session re-saved after the
player logged in is attributed rather than left null.

251 server tests pass, 8 of them new.

---

### QUIZ-086 · Expire a completed certification after a fixed period
**Type:** Feature | **Priority:** P3
**Depends on:** QUIZ-027, QUIZ-110

**Re-read on 2026-08-30, after E11's other tickets shipped.** The original
parking reason is gone and a different one took its place.

A credential that lapses is how every compliance vendor creates a reason to
return that does not depend on the player enjoying the product. It was parked
because `server/src/session-store.js` lost everything on deploy, and an expiry
date is worthless if the record expires first. **That is fixed:**
`server/migrations/001_results.sql` keeps every finished sitting in Postgres.

**The blocker now is identity, not storage.** `results` carries a
`player_name` the player typed and no player id at all, so two sittings by the
same person are two unrelated rows. QUIZ-110 closes that, and this ticket
cannot start before it.

**The GUID is not a credential, and the ticket must not pretend otherwise.** A
player who clears their browser storage becomes a stranger, by design
(QUIZ-074). A certification keyed to that GUID lapses the moment the browser
forgets it, which is a worse failure than expiring on schedule. Either this
ticket states that limit on the certificate itself, or it needs an account,
which is a business-model decision nobody has taken.

**Acceptance Criteria:**
- A finished sitting scoring at or above `CERTIFICATION_PASS_MARK` records a
  dated certification against the player id, the quiz and the score
- The pass mark is one named constant, configurable, and stated on the
  certificate rather than implied by it
- A certification reports `lapsed` once `CERTIFICATION_VALID_DAYS` have passed,
  computed on read rather than written by a job, because nothing schedules jobs
  here
- Re-taking records a second certification. **Neither replaces the other**: the
  history of both attempts survives, which is what makes a lapse legible
- The certificate says in its own words that it is tied to this browser, and
  that clearing site data ends it
- Server tests cover a fresh certification, a lapsed one, and a renewal that
  leaves the first intact

**Value alone:** a player who passed six months ago is told their result no
longer stands.

---

### QUIZ-087 · Let a buyer assign a re-test to a group
**Type:** Feature | **Priority:** P3
**Depends on:** QUIZ-027, QUIZ-086, QUIZ-110

**Re-read on 2026-08-30.** The observation still holds: a player usually
returns because someone told them to, so the retention worth designing is the
*buyer's* reason to re-run the assessment. What changed is that the reason it
was parked was never really the store.

**There is no buyer.** The app has no accounts, no login and no tenant. The
only authorisation that exists is `RESULTS_API_KEY`, a single shared key
guarding `GET /api/results` (QUIZ-029), and a single key cannot tell one buyer
from another. This ticket therefore contains an authentication project that
nobody has scoped, and **it must not be started as if it were an assignment
feature.**

**Split before planning.** Three tickets, in this order, and only the first is
plannable today:
1. A named assignment with a shared secret in its link, no accounts: the buyer
   is whoever holds the link. Enough to run one cohort.
2. Buyer accounts and tenancy, which is the actual project.
3. Assignment reporting per buyer, which needs 2.

**Acceptance Criteria (for the first split only):**
- An assignment names a quiz, a label and a due date, and gets an unguessable id
- A participant link carries that id, and a sitting started from it records the
  assignment alongside the result
- A completion view, guarded the way `GET /api/results` already is, lists what
  has been completed against that assignment and what has not
- **No email is sent and no participant list is stored.** A group is a count of
  links handed out, not a roster of people, which keeps the PII position E11
  has held throughout

**Blocked on:** QUIZ-110, for the same reason QUIZ-086 is.

---

### QUIZ-088 · Give a player a result they can use outside the site
**Type:** Feature | **Priority:** P3
**Depends on:** QUIZ-027, QUIZ-110

**Re-read on 2026-08-30.** The record that outlives a deploy now exists, and
the ticket is smaller than it looks: the material is already collected.

Distinct from QUIZ-032's shareable link, which shares one session. This is a
standing summary of a person.

**What is already there, and what is missing.** Every finished sitting is in
`results` with its full statistics, and QUIZ-076's mastery map and QUIZ-082's
belief audit are exactly the two things worth putting in front of a manager.
The one missing piece is the join: `results` has no player id, so "this
player's sittings" cannot be queried. QUIZ-110.

**Acceptance Criteria:**
- A player can open a summary of their own results across sittings, at a URL
  they can keep
- The summary carries, per quiz: sittings taken, the most recent score, the
  tags still untouched, and the folklore claims they got wrong
- It states what was measured and its limits in its own words, so it cannot be
  read as a hiring credential
- It is reachable only by the unguessable id the player holds, the way
  QUIZ-032's link already is
- **No employer-facing ranking view is built.** Ruled out deliberately: it
  turns a development tool into an employment-decision tool and pulls NYC LL144
  and the EU AI Act's high-risk classification into scope
- The page says the summary is tied to this browser and ends with its storage,
  the same warning QUIZ-086 carries

**Blocked on:** QUIZ-110.

---

## E14 — Accounts

A player is a GUID in `frontend/src/player-identity.ts` and nothing else. It
lives in `localStorage` under `quiz.playerId`, and every durable row —
`answered_questions`, `player_tier` — is keyed to it. Clearing site data makes
the browser a stranger, and a second device is a different person. E13 shipped a
Backend Developer rating built on that history, so the rating is now worth more
than the identity that carries it.

**This is not the assessment service the vision statement rules out.** The
banks stay the product. An account exists so a track rating survives a cleared
browser, and so a visitor who sits the role test has somewhere to keep it. The
anonymous path is not a degraded one: a player who declines an account keeps the
GUID and loses nothing they have today.

**Auth0 owns the credentials, decided 2026-08-31.** Registration, login,
password reset and the password itself sit in the tenant. `player_id` is
`text NOT NULL` in migrations 003 and 004, so the Auth0 subject claim
(`auth0|abc123`) drops into that column with no migration and no `users` table.
Email and password in Postgres was the alternative and was rejected: it owes a
hash, a reset flow and an email sender, and it buys nothing this epic needs.
QUIZ-139 is where a local `users` table is decided, if one is ever owed.

---

### QUIZ-131 · Ask for a name once, and keep it
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

`frontend/src/features/player-setup/PlayerSetup.vue` renders before every
sitting, on every quiz and on the lobby. A returning player types the same name
into it a dozen times. The name is already thrown away after the sitting: it
reaches `/api/create-new-game?playerOne=` and is never read back.

The name belongs beside the GUID in `player-identity.ts`, under
`quiz.playerName`, with the same try/catch that `playerId()` uses. A private
window that refuses to remember asks again, which is the behaviour today.

**Value alone:** one screen fewer on every sitting after the first.

**Acceptance Criteria:**
- `player-identity.ts` reads and writes `quiz.playerName`, and answers null when storage throws
- `PlayerSetup` renders only when no name is stored, and the sitting starts straight away when one is
- A control on the Game Over screen clears the stored name, so a shared browser can change hands
- Frontend tests cover a first visit, a second visit, and storage that throws

**Shipped:** 2026-08-31. `playerName`, `rememberPlayerName` and
`forgetPlayerName` sit beside `playerId` in `frontend/src/player-identity.ts`,
under `quiz.playerName` and behind the same try/catch. `PlayerSetup.vue` starts
the sitting on a stored name from `onMounted` and renders no form; a request
that fails there falls back to the form, because the name is not what failed.
`GameOver.vue` carries a "Not <name>?" control that forgets the name and
restarts.

**One thing the ticket did not predict.** The existing `PlayerSetup` spec
cleared no storage, because nothing in the component wrote any. Twelve of its
tests failed the moment one of them stored a name for the next. The file now
clears storage around every test. The tests were wrong, not the behaviour.

780 frontend tests pass and the frontend build is clean.

---

### QUIZ-132 · Sit one 10-question test drawn from every Backend Developer bank
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Discovered by:** the E14 brainstorming on 2026-08-31

The Backend Developer track holds thirteen branches and thirteen separate
sittings. A visitor who wants to know where they stand as a backend developer
must play all thirteen, which nobody does on a first visit.

One sitting draws ten questions across the built branches of
`backendDeveloperTrack` in `domain/src/role-track.ts` and reports one score for
the role. `totalQuestionsNeeded` is already 10 on `TieredQuestioner`, so the
sitting length needs no new concept.

**Value alone:** a visitor gets a whole-role score on a first visit, with no
account and no thirteen-quiz commitment.

**Acceptance Criteria:**
- A questioner in `domain/src/` samples across the built branches of the track and serves ten questions
- It is registered in `domain/src/questioner-factory.ts` as `backend-developer`, so `trackProblems` still passes
- `frontend/src/quizzes/backend-developer/` carries a definition, `GameOver.vue` and `Statistics.vue`, with a registry entry
- A primary action above the branch graph on `RoleTrack.vue` starts it, and finishing returns to the track
- `server/src/domain/dist` is rebuilt

**Shipped:** 2026-08-31. `domain/src/role-track-questioner.ts` holds
`RoleTrackQuestioner`, which composes one questioner per built branch of
`backendDeveloperTrack` and rotates through a shuffled order, so ten of the
thirteen branches are covered and a second sitting covers a different ten. The
factory dispatches it as `backend-developer`.

**Composition rather than a merged bank.** Pooling the thirteen banks by tier
was the shorter change and was rejected twice over: a random draw can spend four
of its ten questions on databases, and a merged question no longer knows which
bank it came from, which is exactly what QUIZ-133 needs.

**The tier is held by the sitting, not the branch.** Each branch questioner is
asked at most once, so its own climb never runs and every question would come
back at `easy`. The sampler pushes its tier into the branch with `resumeAt`
before the draw and reads the branch's tier back after it scores, so the
climbing rules stay in `TieredQuestioner`.

`frontend/src/quizzes/backend-developer/` carries the definition and the two
views, and the id is in `HIDDEN_QUIZ_IDS`: the role test is not a topic, and the
lobby must not offer it as a twentieth tile. `RoleTrack.vue` starts it from one
action above the branch graph.

**Not filtered yet.** `questionerForPlayer` only filters a `TieredQuestioner`,
and this is not one, so a second sitting can repeat a question. That is
QUIZ-133, which is where the source type and the filtering both land.

346 domain tests (22 new), 785 frontend tests and 216 server tests pass. The
domain was compiled with `npx tsc`, because `npm run build` still fails on
QUIZ-130's stale citation check, and that ticket says not to regenerate blind.

---

### QUIZ-133 · Credit each sampler answer to the bank it came from
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-132

`recordAnswered` and `recordOutcome` in `server/src/app.js` take
`session.questionerType`, which is one value for the whole sitting. Under
QUIZ-132 that value is `backend-developer`, so ten answers drawn from ten
different banks are all filed against a fourteenth type that no branch reads.

Two things break as a result. The track page shows no movement after the test,
and a second sitting re-asks the same ten questions, because `keysFor` looks
under the wrong type.

**Value alone:** the role test warms every branch on the track, and sitting it
twice serves ten questions the player has not seen.

**Acceptance Criteria:**
- The questioner reports the source questioner type of the question on the table
- `recordAnswered` and `recordOutcome` file the answer under that type, and under `session.questionerType` for every other quiz
- After a sampler sitting, `/api/track` shows a tier or an accuracy on the branches it drew from
- A second sampler sitting serves no question the first one asked

**Shipped:** 2026-08-31. `Game.getCurrentQuestionerType` reports the branch the
question on the table came from, or null when the sitting draws from one bank.
`sourceTypeFor` in `server/src/app.js` is the single place that answers "which
quiz is this answer against", and `recordAnswered`, `recordOutcome` and
`recordTier` all route through it. Patching only the two the ticket named would
have left `recordTier` filing against `backend-developer`.

`roleTrackForPlayer` in `server/src/player-questioner.js` filters each branch by
calling `questionerForPlayer` once per branch and rebuilding the sampler from
the results, so the requeue rule, the drafted-tag rule and the counting are not
written a second time. A branch that runs dry is not the test running dry: the
rotation moves to the next branch, and only the whole role having under ten
questions left refuses a sitting.

**The role test no longer resumes at a tier.** `recordTier` now writes the tier
against the branch, so nothing is stored against `backend-developer` and a
returning player starts the role test at `easy`. It climbs after two correct
answers, so a strong player reaches `extreme` inside the ten. Storing a
role-level tier as well would be a second answer to "what tier is this player",
and QUIZ-119 already has one per branch.

227 server tests (11 new), 346 domain and 785 frontend tests pass.

---

### QUIZ-134 · Log in and out with Auth0
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

There is no way to be anybody. This ticket adds the tenant and the frontend
half only: a Single Page Application client, `@auth0/auth0-vue` in
`frontend/src/main.ts`, and a log in control in `Navbar.vue` that shows the
account name once a session exists.

Nothing on the server trusts the token yet, so no sitting behaves differently.
That is deliberate: the tenant, the callback URLs and the client id are
configuration that fails in its own way, and it fails here rather than inside
QUIZ-135.

**Value alone:** a visitor can create an account and return to it, and the
tenant configuration is proven before anything depends on it.

**Acceptance Criteria:**
- The domain, client id and callback URLs are read from the environment beside the host address config
- The navbar shows a log in control when logged out, and the account name and a log out control when logged in
- A logged-out visitor plays exactly as they do today
- A missing or wrong Auth0 configuration leaves the site playable rather than blank

**Shipped:** 2026-08-31. `@auth0/auth0-vue` 2.9, with `frontend/src/auth.ts`
holding the configuration and `frontend/src/auth-session.ts` holding the one
thing the rest of the app asks: who is logged in. `Navbar.vue` shows the account
name and a log out control, or a log in control, or nothing.

**Nothing is configured yet, and that is a supported state.**
`frontend/.env.example` documents `VITE_AUTH0_DOMAIN`, `VITE_AUTH0_CLIENT_ID`
and `VITE_AUTH0_AUDIENCE`; `.env.local` is git-ignored. With all three blank the
SDK is never even downloaded, the log in control is not rendered, and the site
plays exactly as it did. **A tenant has not been created.** That is an account
action outside this repo, and until someone does it, QUIZ-134 is code that works
and configuration that is absent.

**One race worth recording.** The SDK is imported dynamically, so the first
sketch had `useAuthSession` reading a hook that was still resolving, and a
component mounted early would have been permanently logged out. `main.ts` now
awaits `installAuth0` before `mount`, and `auth.ts` holds the resolved hook, so
no setup can run mid-import.

805 frontend tests (20 new) pass and the frontend build is clean. The SDK lands
in its own 199 kB chunk, which is not fetched at all without a tenant.

**Tenant configured 2026-08-31**, on `dev-hkd43ojwjcerte0c.us.auth0.com`: a SPA
application, an API whose identifier is `https://dev-drills.vercel.app/api`, and
login working end to end on both ports. Three things cost hours and are worth
writing down.

- **A `subject_type: client` grant does not authorize a browser login.** Auth0
  splits client grants two ways, and the dashboard's *Machine To Machine
  Applications* toggle creates the `client` kind, which covers client-credentials
  only. `/authorize` for a user answers `Client ... is not authorized to access
  resource server ...` until a `subject_type: user` grant exists, and no dashboard
  control creates one. It has to be posted to `client-grants` through the
  Management API. The misleading part is that a client-credentials token request
  for the same audience succeeds the whole time.
- **Creating an API auto-creates a `Dev Drills API (Test Application)` M2M app.**
  That is what the Machine To Machine tab lists, so authorizing "the app" there
  authorizes the wrong client and looks like it worked.
- **`allow_offline_access` is off by default** and `auth.ts` sets
  `useRefreshTokens: true`, so it had to be switched on or silent renewal would
  have failed after the first token expired.

The values live in `frontend/.env.local` and `server/.env.local`, both
git-ignored. Vercel still has none of them; the deployed site is unconfigured.

---

### QUIZ-135 · Take the player id from the verified token
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Depends on:** QUIZ-134
**Discovered by:** reading `/api/` while scoping E14 on 2026-08-31

`/api/` and `/api/track` read `?player_id=` straight from the query string, so
any caller can name any id and read or extend that player's history. Nothing
identifying is stored against a GUID today, which is why this has been
tolerable. An account changes that, and the hole must close in the same ticket
that opens the account, not after it.

The server verifies the Auth0 access token against the tenant JWKS and uses the
`sub` claim as the player id. A request with no token keeps the query param
exactly as it works now, because the anonymous path stays whole.

**Value alone:** a logged-in player's tier, accuracy and track ratings follow
them to a second browser, and a history stops being addressable by anyone who
guesses a GUID.

**Acceptance Criteria:**
- A valid token makes `sub` the player id, and the query param is ignored
- An invalid or expired token is refused rather than falling back to the query param
- A request with no token behaves exactly as it does today
- The frontend sends the token on `/api/` and `/api/track` when a session exists
- Server tests cover a valid token, an expired token, a forged signature and no token

**Shipped:** 2026-08-31. `server/src/auth.js` holds `resolvePlayer`, and both
`/api/` and `/api/track` call it. A verified token makes `sub` the player id and
the query param is ignored; a token that does not verify answers 401; no token
keeps the GUID exactly as before. Verification is `jose` against the tenant
JWKS, with issuer and audience both checked.

**A bad token is refused rather than downgraded.** Falling back to the query
param would make a forged token strictly better than sending none, which is the
opposite of what the check is for.

**A server with no tenant ignores a token rather than refusing it.** The caller
has done nothing wrong; the deployment is unconfigured, and refusing would break
every request the moment someone logged in against a half-configured stack.

**The anonymous call is still a one-argument fetch.** The first version passed
`undefined` as the second argument when there was no token, which broke twelve
lobby and track tests that assert on the call. The fix was in the production
code, not the tests: `fetch(url, ...(token ? [init] : []))` leaves an anonymous
request byte-identical to what it was.

Server config is `AUTH0_DOMAIN` and `AUTH0_AUDIENCE`. Both must be set: a domain
alone mints opaque tokens that cannot be verified, so `configured` is false
without the audience.

251 server tests (24 new) and 807 frontend tests (2 new) pass.

---

### QUIZ-136 · Claim an anonymous history into the account
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-110, QUIZ-135

A visitor sits the role test, likes the score, and registers. Under QUIZ-135
they become a new player id at that moment, so the sitting they just finished
belongs to the GUID and the account starts empty. That is the worst possible
moment to lose it.

A first login sends the browser's GUID once, and the rows keyed to it are
rebound to the `sub`. `results` cannot be rebound until QUIZ-110 gives it a
`player_id` column.

**Value alone:** the test a visitor sat before registering is still theirs
after they register.

**Acceptance Criteria:**
- `answered_questions` and `player_tier` rows for the GUID are rebound to the `sub` on a first login
- A GUID already claimed is ignored rather than moved a second time
- A primary key collision in `answered_questions` keeps the row that already belongs to the account
- The claim runs once, so a second login does not repeat it
- `results` rows are rebound as well, which is why this waits on QUIZ-110

**Shipped:** 2026-08-31, after QUIZ-110 was done for it. `reassign(from, to)`
sits beside `forget` on all three stores, and `POST /api/claim` calls the three
together. `frontend/src/claim-history.ts` sends the GUID once per account per
browser, from a watcher in `App.vue` that fires when the session becomes
authenticated.

**No table of claimed GUIDs.** The rows move, so a second claim of the same GUID
finds nothing left to move. That makes the endpoint idempotent without storing
anything, and a player who keeps playing logged out on the same browser can
claim the new rows later, which is what they would want.

**The account's own answer always wins a collision.** The SQL moves only rows
the account does not already hold and deletes the rest. The first in-memory
version merged the two sets instead, which let an anonymous wrong answer land on
a question the account had answered correctly, putting it back in the requeue. A
test caught it, and the in-memory store now mirrors the SQL rule.

**Only a verified token can claim, and only onto itself.** The account is the
`sub` and is never read from the request body. Without that, the endpoint would
move any history onto any id for anyone who asked.

277 server tests (13 new) and 816 frontend tests (9 new) pass.

---

### QUIZ-137 · Offer the account at the end of the role test, and take no for an answer
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-132, QUIZ-134

The account has to be asked for somewhere, and the end of the role test is the
only moment the visitor has something to lose. Asking before the test trades a
score nobody has yet for a registration form.

The score comes first and the prompt second. Declining is one click and is not
asked again in that sitting.

**Value alone:** the conversion moment exists, and the anonymous path stays a
whole path rather than a nagged one.

**Acceptance Criteria:**
- The sampler Game Over screen shows the score, then the log in prompt
- Declining dismisses the prompt for that sitting and stores the result under the GUID as today
- A player who is already logged in never sees the prompt
- Frontend tests cover accepting, declining, and an already logged-in player

**Shipped:** 2026-08-31. The prompt lives in
`frontend/src/quizzes/backend-developer/GameOver.vue`, under the score, and not
behind a `questionerType` check in the shared shell. QUIZ-005 took those checks
out of `GamePlay.vue` and they are not going back: a quiz-specific screen is
where quiz-specific content belongs.

It renders only when a tenant is configured, the player is logged out, and they
have not already declined in this sitting. "Not now" is one click and dismisses
it for the sitting; the result is stored under the GUID exactly as before.

The copy says what the account is for rather than that it exists: an account
carries the rating to any browser, and without one it stays on this device. The
decline is quiet but not hidden, because the anonymous path is a whole path.

825 frontend tests (9 new) pass and the frontend build is clean.

---

### QUIZ-138 · Wipe an account and everything keyed to it
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-135

An account that cannot be deleted is a one-way door, and QUIZ-131 promises a
name is kept "until the user is wiped", which is not a thing the code can do
yet. `answered-questions.js` already carries `forget(playerId)` from the GUID
era; nothing calls it.

**Value alone:** the account is reversible, and the stored name has a defined
end.

**Acceptance Criteria:**
- `DELETE /api/me` calls `answeredQuestions.forget`, and deletes the `player_tier` and `results` rows for that `sub`
- The Auth0 user is deleted through the Management API, so the email can register again
- The frontend clears `quiz.playerId` and `quiz.playerName`, and the browser is a stranger afterwards
- A request with no valid token deletes nothing

**Shipped:** 2026-08-31. `DELETE /api/me` calls `answered.forget`,
`tiers.forget` and the new `results.forgetPlayer` together, then deletes the
Auth0 user. `frontend/src/delete-account.ts` clears `quiz.playerId`,
`quiz.playerName` and `quiz.claimedBy`, and the navbar carries the control
behind a confirm.

**The local rows go first, and the Auth0 delete second.** If the Auth0 call
fails the player has still lost their history, which is what they asked for. The
other order would leave the rows behind with no account left to ask again with.

**A sitting that belongs to nobody is not deleted.** `results` rows with a null
`player_id` predate QUIZ-110 or were sat anonymously. They are not this
player's to delete and cannot be attributed to them either.

**The Auth0 half is written and cannot run yet.** `deleteAuth0User` needs a
machine-to-machine application with `delete:users`, which is separate
configuration from the tenant that verifies tokens. With none set it answers
false without making a request, and the response carries `auth0Deleted: false`
rather than implying the email can be reused. `frontend/.env.example` records
what is needed.

**A browser dialog rather than a modal.** One destructive action on one screen,
and a modal would be more code than the thing it guards.

285 server tests (8 new) and 833 frontend tests (8 new) pass.

---

### QUIZ-140 · A NUL byte stands in for a space in `answered-questions.js`
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** grep reporting the file as binary while writing QUIZ-136's
reassign on 2026-08-31

`server/src/answered-questions.js` is the only file in the repo with a NUL byte
in it, and it has two: the separator in the map key, in `#setIn` and again in
`forget`.

**This is not a defect, and the first version of this ticket said it was.** The
byte is used consistently on both sides, so the keys are written and read with
the same separator and `forget` works. A test written against the unfixed file
passes. The claim that `forget` deleted nothing was made after reading one of
the two lines and not the other, and it was wrong.

What is actually wrong is smaller. `grep` and `git diff` treat the file as
binary, so it does not appear in a content search and its changes render as
`Bin 8340 -> 8340 bytes`. That is how this was found: a search for `reassign`
reported a binary match instead of a line. `player-tier.js` uses a space for the
same key and is unaffected.

**Value alone:** the file can be searched and diffed like every other file.

**Acceptance Criteria:**
- Both separators are a space, and the file holds no NUL byte
- Behaviour is unchanged, which is the point: the separator was never read by
  anything outside the file
- `forget` gains the tests it never had, since nothing calls it until QUIZ-138

**Shipped:** 2026-08-31. Two bytes changed from `0x00` to `0x20`. The file is
text to `grep` and `git diff` again. Five tests now cover `forget`, which had
none: it removes the questions, the wrong answers and the graded count, leaves
another player alone, and leaves a player whose id is a prefix of another alone.
All five pass against the file before this change as well, which is the evidence
that the behaviour did not move.

---

### QUIZ-141 · A rejected session reads as "failed to load the track"
**Type:** Bug Fix | **Priority:** P2
**Discovered by:** a wrong `AUTH0_AUDIENCE` on the server on 2026-08-31, which
took a token-verification trace to find

`RoleTrack.vue` catches every non-OK response from `/api/track` and shows
"Failed to load the track." A 401 is not that. It means the sitting is
authenticated with a token the server will not accept, and the player can fix it
by logging in again, which the message never suggests.

The same catch-all sits in `start-quiz.ts`, where a 401 reads as "Failed to
start game. Please try again." Retrying cannot work: every retry sends the same
rejected token, so the player loops.

This cost an hour of debugging with full server access. A player has none.

**Value alone:** a player whose session has gone stale is told to log in again
instead of being told the server is broken.

**Acceptance Criteria:**
- A 401 from `/api/track` and from `/api/` says the session is no longer valid and offers logging in again
- Every other failure keeps the message it has now
- A logged-out player never sees the new message, because they have no session to renew
- Frontend tests cover a 401 and a 500 on both paths

---

### QUIZ-142 · An unapplied migration loses data silently
**Type:** Tech Debt | **Priority:** P1 | **Status:** ✅ Done
**Discovered by:** QUIZ-110's column being absent from Neon on 2026-08-31, found
only by querying `information_schema` while checking something else

QUIZ-110 shipped the code that writes `results.player_id` and the migration that
adds the column in the same commit. Nothing applies migrations, so the column
did not exist while the code inserted it. Every finished sitting then failed its
`INSERT`, was caught by the fallback in `results-repository.js`, logged
`[results] save fell back to memory`, and was lost when the process ended.

The app looked healthy throughout. A player finished a quiz and read their
result back, because the in-memory copy answered.

**The fallback is right for one thing and wrong for another.** A suspended Neon
project is transient: falling back keeps the sitting alive and costs only
durability, which is what QUIZ-027 designed it for. A missing column is
permanent, and falling back means every write is lost until someone notices.
The code cannot currently tell the two apart.

**Value alone:** a schema that is behind the code announces itself instead of
quietly dropping every write.

**Acceptance Criteria:**
- The server checks the columns it depends on at boot and says loudly, once, when one is missing
- A transient failure still falls back to memory exactly as it does now
- The check names the migration to run, not just the column
- The decision between "warn" and "refuse to boot" is recorded in this ticket
- `npm run migrate` in the deploy path is considered, and either adopted or rejected with a reason

**Shipped:** 2026-09-05. `server/src/schema-check.js` holds what the code
expects the database to hold, keyed to the migration that puts it there.
`app.js` calls it once at boot, unawaited, and logs one line naming the missing
columns, the migrations to run, and the consequence of not running them.

**Decision: warn, do not refuse to boot.** A sitting does not need the database.
`createResultsRepository` answers an in-memory store when `DATABASE_URL` is
absent, and every quiz plays through without one. Refusing to boot would turn a
durability fault into a total outage. What went wrong on 2026-08-31 was never
that the app kept serving; it was that nothing said anything.

**Decision: `npm run migrate` is rejected in the deploy path.** The runner
already exists at `server/scripts/migrate.mjs`, it is idempotent, and it is not
wired into a build. It stays manual. Every preview branch deploys against the
same Neon database, so a build-time migration would let any branch apply DDL to
shared data, including a branch that is later abandoned. The boot check buys the
safety without buying that. The rule is to run `npm run migrate` by hand before
deploying a schema change, and the check is what catches a forgotten one.

**The expected-column list is written by hand, not parsed from the migration
files.** A parser would keep itself in step with the SQL automatically, and
would therefore agree with a migration that was never run. That is the exact
failure being guarded against.

The fallback is unchanged: a transient failure still falls back per call, and an
unreachable database reports no drift rather than reporting one it never managed
to look for. 292 server tests pass, 10 of them new.

---

### QUIZ-143 · Serve the frontend as static output instead of through Fastify
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** `exports is not defined` on a Vercel preview on 2026-08-31

Vercel builds this project with `framework: "fastify"` and
`rootDirectory: "server"`, and `vercel inspect` shows the whole deployment as a
single function — `λ index (1.4MB)` — with no static output at all. Every `.js`
under the root is treated as server source, including the browser bundle in
`server/public/assets/`, so Vercel transpiled it to CommonJS and served that to
the browser. The page died on `exports` before Vue ever mounted.

The bundle it served opens with `Object.defineProperty(exports, "__esModule", …)`,
is pretty-printed where ours is one minified line, and references a `.map` file
that our build does not emit. It is unambiguously re-processed output.

**The shape of the fix.** The frontend is static and should ship as static
files: an output directory Vercel serves directly, with only `/api/*` routed to
the function. `@fastify/static` then exists for local development, where it is
the only thing serving the built bundle, and production never runs a browser
file through a Node transpiler.

**Value alone:** the deployed site stops depending on Vercel not touching files
it has no reason to touch.

**Acceptance Criteria:**
- `vercel inspect` on a deployment lists static outputs beside the function
- The asset the browser fetches is byte-identical to what `vite build` produced
- `/api/` still reaches Fastify, and the deep-link fallback still serves `index.html`
- Local `npm run start:server` is unchanged, since it serves `public/` itself
- Whatever ships is verified on a preview deployment before production

**Shipped:** 2026-08-31, as `server/vercel.json`. `src/app.js` is the only
function and `public/**` is `@vercel/static`. `/api/*` routes to the function,
`/assets/*` and `/vite.svg` to the static files, and everything else falls back
to the static `index.html`.

**The narrow config and the clean one turned out to be the same fix.** The
ticket was filed expecting a smaller alternative to exist. It does not:
`app.js` serves statics from a runtime `join(__dirname, '../public')`, which
`@vercel/node` cannot trace, so the function never contains `public/` and the
catch-all has to point at the static `index.html` regardless. `@fastify/static`
now exists for local development only, which is what the ticket asked for.

**One criterion was not met as written.** `vercel inspect` still lists only
`λ src/app.js` under Builds, with no static outputs section, so that was the
wrong thing to assert on. What did change is the function's name — it was
`λ index` before, meaning the whole project — and what settles it is the bytes:
the served asset no longer contains `Object.defineProperty(exports, …)`, and the
page reaches Auth0 instead of dying on `exports is not defined`.

Verified on the preview at the branch alias: `/api/?questioner_type=security`
answers Fastify JSON with a session id, a deep link serves `index.html`, and
login completes end to end.

**Preview URLs need their own Auth0 entry.** Per-deployment hostnames change on
every push, so the stable branch alias
`devdrills-git-sleak-frontend-audit-...vercel.app` is what belongs in the
callback, logout and web-origin lists. A `https://*.vercel.app` wildcard would
authorise every Vercel app on the internet and must not be used.

---

### QUIZ-139 · Decide whether anything about a user is stored locally
**Type:** Spike | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-135

The `sub` alone carries every ticket in this epic, so no `users` table is
proposed and none is built. Three later tickets may want one: a display name
that is not the Auth0 profile name, a `created_at` for the expiring
certification in QUIZ-086, and the buyer accounts QUIZ-087 records as unscoped.

The output is a decision written into this ticket, not a table. It exists so the
table is added deliberately when something needs it, rather than by whoever
reaches QUIZ-087 first and adds one in passing.

**Value alone:** the question is answered before three tickets each answer it
differently.

**Acceptance Criteria:**
- The ticket records whether a `users` table is owed, and what would be in it
- If the answer is yes, the migration is a separate ticket with its own id
- If the answer is no, the ticket says what would change the answer

**Decided 2026-08-31: no `users` table. It is not owed.**

The whole epic shipped without one. `player_id` is `text` in migrations 003,
004 and 007, the Auth0 `sub` goes straight into it, and every join that matters
is already keyed on it. Adding a table now would buy nothing and would create a
second place a player exists.

The three candidates were each checked rather than assumed:

- **A display name.** QUIZ-131 keeps it in `localStorage` and never sends it to
  be stored. It is what the Game Over screen calls the player, not an identity,
  and moving it server-side would make a per-device convenience into a record.
  Auth0 already holds a profile name for anyone who wants one that follows them.
- **A `created_at` for QUIZ-086.** An expiring certification expires per track,
  not per person: two tracks certified three months apart expire three months
  apart. The column belongs on whatever table QUIZ-086 introduces for a
  certification, keyed by `(player_id, track_id)`. A `users.created_at` would be
  the wrong date.
- **Buyer accounts for QUIZ-087.** A buyer is an organisation that assigns
  re-tests to people. That is not a bigger version of a player; it is a
  different entity with members, and it needs its own design. Adding a `users`
  table now would invite QUIZ-087 to grow a `role` column instead of getting
  that design.

**What would change the answer.** Any of these, and only these:

- A query that has to list or count players without asking Auth0 — an admin
  screen, a cohort by signup month, a report. Auth0 is not a database this app
  can join against.
- An attribute Auth0 cannot hold and more than one device must see.
- A second identity provider, which would make `sub` provider-shaped and need a
  stable local id in front of it.

None of the three is close today. The table is a migration and an hour whenever
one arrives; guessing at it now would be a schema nobody can delete.

**Shipped:** 2026-08-31. The output of a spike is the decision, and it is the
paragraphs above. No code changed and no migration was written, which is the
result: E14 closes with three tables keyed on `player_id` and no fourth.

**Reopened 2026-12-19 by the user, in QUIZ-951.** The second condition above
came true. A Stripe subscription is an attribute that Auth0 does not hold and
that every device must see. Migration `012_users.sql` (QUIZ-952) adds a
`users` table keyed by the Auth0 `sub`, with the billing state only.

---

## E104 — Automated Dependency Updates

Filed on 2026-12-23, from the user's statement that this is the work in progress.
The work had no ticket, so the roadmap board could not show it. This epic keeps
the packages current with little work by hand. The same checks run on the pull
requests of a person (QUIZ-044).

### QUIZ-1286 · Test and merge the minor and patch updates of Dependabot
**Type:** Feature | **Priority:** P1
**Discovered by:** the user on 2026-12-23. Commit `2d12d54f` holds the workflow on a
branch, and GitHub does not find it on `main`, so no pull request runs it yet.

**Value alone:** a small update reaches `main` after its tests pass, with no work by hand.

**Acceptance Criteria:**
- `.github/workflows/checks.yml` is on `main`
- One Dependabot pull request with only minor or patch npm updates passes every check, and the `merge` job merges it
- A pull request with a failed check stays open
- A pull request with a major update stays open
- The pull request of a person runs the checks, and the `merge` job skips it

---

### QUIZ-1287 · Clear the Dependabot pull requests that are open
**Type:** Feature | **Priority:** P2
**Discovered by:** a count on 2026-12-23. 25 Dependabot pull requests were open. Some
overlap: 244 and 277 both update `@fastify/static` in `server`, 255 and 276 both update
`vite` in `frontend`, and 269 has a conflict.

**Value alone:** each pull request that stays open needs a decision, and none is a duplicate.

**Acceptance Criteria:**
- Each of the 25 pull requests is merged, closed, or named in this ticket with the reason that it stays open
- No two open pull requests update the same package in the same folder
- The tests, the builds and the linters pass on `main` after the last merge

---

### QUIZ-1288 · Decide how a major update is handled
**Type:** Spike | **Priority:** P2
**Discovered by:** the design of the workflow on 2026-12-23. It leaves each major update
and each GitHub Actions update for a person, and no rule says what that person does.
Examples are `vite` 7 to 8 in `frontend` and `@fastify/static` 9 to 11 in `server`.

**Value alone:** the user knows what to do with each major update, and how soon.

**Acceptance Criteria:**
- A written rule says who looks at a major update, how soon, and what they check before a merge
- The rule covers the GitHub Actions updates
- The rule is applied to the major updates that are open on that day, and this ticket records each result

---

## Summary Table

| ID | Title                                                                                                                         | Epic                                           | Priority | Complete? |
|----|-------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------|----------|-----------|
| QUIZ-026 | Design and implement session result storage                                                                                   | E5 Persistence                                 | P0 | Yes       |
| QUIZ-027 | Choose and integrate a persistence layer                                                                                      | E5 Persistence                                 | P0 | Yes       |
| QUIZ-028 | Add `GET /api/results/:sessionId` endpoint                                                                                    | E5 Persistence                                 | P0 | Skipped   |
| QUIZ-029 | Add `GET /api/results` list endpoint                                                                                          | E5 Persistence                                 | P1 | Yes       |
| QUIZ-030 | Add quiz selection description / preview                                                                                      | E6 Candidate UX                                | P1 | No        |
| QUIZ-031 | Show a per-question timer                                                                                                     | E6 Candidate UX                                | P1 | No        |
| QUIZ-032 | Add shareable results link on Game Over screen                                                                                | E6 Candidate UX                                | P0 | No        |
| QUIZ-033 | Collect candidate name and email before quiz                                                                                  | E6 Candidate UX                                | P1 | Skipped   |
| QUIZ-034 | Prevent back-navigation and refresh mid-quiz                                                                                  | E6 Candidate UX                                | P2 | No        |
| QUIZ-035 | Implement simple API key authentication for HR endpoints                                                                      | E7 HR Dashboard                                | P0 | No        |
| QUIZ-036 | Build HR results dashboard page                                                                                               | E7 HR Dashboard                                | P1 | No        |
| QUIZ-037 | Add cohort comparison view to the dashboard                                                                                   | E7 HR Dashboard                                | P2 | No        |
| QUIZ-038 | Add aggregate statistics per quiz type                                                                                        | E7 HR Dashboard                                | P3 | No        |
| QUIZ-039 | Move question answers out of client-side response                                                                             | E8 Anti-Cheat                                  | P1 | No        |
| QUIZ-040 | Add server-side per-question time enforcement                                                                                 | E8 Anti-Cheat                                  | P2 | No        |
| QUIZ-041 | Implement User Profile page with real data                                                                                    | E9 User Profile                                | P2 | No        |
| QUIZ-042 | Add MMR trend chart to User Profile                                                                                           | E9 User Profile                                | P3 | No        |
| QUIZ-043 | Add environment config for API host addresses                                                                                 | E10 Infrastructure                             | P1 | No        |
| QUIZ-044 | Set up CI pipeline with test and build gates                                                                                  | E10 Infrastructure                             | P1 | No        |
| QUIZ-045 | Add database migration tooling                                                                                                | E10 Infrastructure                             | P1 | No        |
| QUIZ-046 | Add production-ready logging and error tracking                                                                               | E10 Infrastructure                             | P2 | No        |
| QUIZ-052 | Add Playwright end-to-end tests against the dev servers                                                                       | E10 Infrastructure                             | P1 | Yes       |
| QUIZ-053 | Ignore a second answer click while the first is in flight                                                                     | E8 Anti-Cheat                                  | P1 | Yes       |
| QUIZ-056 | Wire up the coverage and mutation commands                                                                                    | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-074 | Stop re-asking questions a player has already answered                                                                        | E11 Replayability                              | P0 | Yes       |
| QUIZ-075 | Resume a player at the tier they reached                                                                                      | E11 Replayability                              | P1 | Yes       |
| QUIZ-076 | Show a per-tag mastery map with the gaps visible                                                                              | E11 Replayability                              | P0 | Yes       |
| QUIZ-077 | Rank a score against an anonymous cohort histogram                                                                            | E11 Replayability                              | P0 | Yes       |
| QUIZ-078 | Let a player draft the topics they are asked about                                                                            | E11 Replayability                              | P2 | Yes       |
| QUIZ-079 | Requeue the questions a player got wrong                                                                                      | E11 Replayability                              | P1 | Yes       |
| QUIZ-080 | Expose ledger claim grades and add the folklore hunt mode                                                                     | E11 Replayability                              | P2 | Yes       |
| QUIZ-081 | Add the grade-the-claim mode                                                                                                  | E11 Replayability                              | P3 | Yes       |
| QUIZ-082 | Show a belief audit at the end of a run                                                                                       | E11 Replayability                              | P2 | Yes       |
| QUIZ-085 | Surface newly released banks so a drop is a reason to return                                                                  | E11 Replayability                              | P2 | Yes       |
| QUIZ-110 | Key a finished result to the player who sat it                                                                                | E11 Replayability                              | P2 | Yes       |
| QUIZ-086 | Expire a completed certification after a fixed period                                                                         | E11 Replayability                              | P3 | No        |
| QUIZ-087 | Let a buyer assign a re-test to a group                                                                                       | E11 Replayability                              | P3 | No        |
| QUIZ-088 | Give a player a result they can use outside the site                                                                          | E11 Replayability                              | P3 | No        |
| QUIZ-091 | Make the answer buttons taller and easier to hit                                                                              | E6 Candidate Experience                        | P1 | No        |
| QUIZ-131 | Ask for a name once, and keep it                                                                                              | E14 Accounts                                   | P1 | Yes       |
| QUIZ-132 | Sit one 10-question test drawn from every Backend Developer bank                                                              | E14 Accounts                                   | P1 | Yes       |
| QUIZ-133 | Credit each sampler answer to the bank it came from                                                                           | E14 Accounts                                   | P1 | Yes       |
| QUIZ-134 | Log in and out with Auth0                                                                                                     | E14 Accounts                                   | P1 | Yes       |
| QUIZ-135 | Take the player id from the verified token                                                                                    | E14 Accounts                                   | P0 | Yes       |
| QUIZ-136 | Claim an anonymous history into the account                                                                                   | E14 Accounts                                   | P2 | Yes       |
| QUIZ-137 | Offer the account at the end of the role test                                                                                 | E14 Accounts                                   | P2 | Yes       |
| QUIZ-138 | Wipe an account and everything keyed to it                                                                                    | E14 Accounts                                   | P2 | Yes       |
| QUIZ-139 | Decide whether anything about a user is stored locally                                                                        | E14 Accounts                                   | P3 | Yes       |
| QUIZ-140 | A NUL byte stands in for a space in `answered-questions.js`                                                                   | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-141 | A rejected session reads as "failed to load the track"                                                                        | E1 Bug Fixes                                   | P2 | No        |
| QUIZ-142 | An unapplied migration loses data silently                                                                                    | E2 Tech Debt                                   | P1 | Yes       |
| QUIZ-143 | Serve the frontend as static output instead of through Fastify                                                                | E10 Infrastructure                             | P2 | Yes       |
| QUIZ-144 | Stop asking for a name at all                                                                                                 | E6 Candidate Experience                        | P2 | Yes       |
| QUIZ-145 | A branch card promises a hit target it does not have                                                                          | E6 Candidate Experience                        | P3 | No        |
| QUIZ-191 | Check that the deployed bundle matches the frontend source                                                                    | E10 Infrastructure                             | P2 | No        |
| QUIZ-1286 | Test and merge the minor and patch updates of Dependabot                                                                      | E104 Automated Dependency Updates              | P1 | No        |
| QUIZ-1287 | Clear the Dependabot pull requests that are open                                                                              | E104 Automated Dependency Updates              | P2 | No        |
| QUIZ-1288 | Decide how a major update is handled                                                                                          | E104 Automated Dependency Updates              | P2 | No        |
| QUIZ-1292 | Close the issue of each finished ticket and epic after a merge                                                                | E10 Infrastructure                             | P2 | Yes       |
| QUIZ-1293 | `check:tokens` fails on `main`, and no check runs it                                                                          | E10 Infrastructure                             | P3 | Yes       |
| QUIZ-1579 | Count each control with no visible focus                                                                                      | E10 Infrastructure                             | P3 | Yes |