# Backlog — Fixes and Tech Debt

> Epics: E1, E2, E61, E62. The index of all epics and the rules are in [README.md](README.md).

---

## E1 — Bug Fixes

### QUIZ-001 · Fix `accuracyRate` contract mismatch between server and test
**Type:** Bug | **Priority:** P0 | **Status:** ✅ Done

`Statistics.getAccuracyRate()` returns a value in the range 0–100, but the server test asserts `toBeLessThanOrEqual(1)`, implying the contract should be 0.0–1.0. One side is wrong and both are being exercised live.

**Acceptance Criteria:**
- Decide whether `accuracyRate` is a ratio (0–1) or a percentage (0–100)
- Make `Statistics.getAccuracyRate()`, the server response, and all display code consistent
- All existing tests pass

---

### QUIZ-002 · Remove dead board-game movement code
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done

`Player.movePlayer()`, `Player.place`, and `Game.movePlayer()` are vestiges of the original Trivial Pursuit board game. `player.place` is written to on every correct answer but never read by anything in the web UI. The board position is also used by `Questioner.displayQuestionAndAnswers()` to select difficulty, but that role has since been taken over by `Game.currentQuestionDifficulty`. The two usages are in conflict.

**Acceptance Criteria:**
- `Player.place` and `movePlayer` are removed or clearly isolated as unused
- `Questioner.displayQuestionAndAnswers` takes an explicit difficulty enum, not a board position integer
- Yes| test or behaviour changes

---

### QUIZ-003 · Handle fetch errors on the frontend
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done

Every `fetch()` call across `GamePlay.vue`, `GameOver.vue`, `Statistics.vue`, and `GamePage.vue` has no `.catch()` handler. A network failure or non-2xx response silently leaves the UI in a broken state with no feedback to the user.

**Acceptance Criteria:**
- All fetch calls handle errors and surface a user-readable message
- A retry option is shown where appropriate (e.g., failed question load)
- Yes| unhandled promise rejections in the browser console

---

### QUIZ-004 · Remove orphaned celebrity MBTI questioner from server dist
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done

`server/src/domain/dist/celebrity-mbti-questioner.js` and its associated question files exist in the compiled server output but have no source files in the `domain` package. They are dead compiled artifacts that will cause confusion.

**Acceptance Criteria:**
- The orphaned `celebrity-mbti-questioner.js` and `celebrity_personality_questions/` files are deleted from `server/src/domain/dist/`

---

### QUIZ-061 · Stop the server crashing on boot when `NODE_ENV` is unset
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done
**Discovered by:** the server coverage pass

**Shipped:** `server/src/app.js:15` now reads `(process.env.NODE_ENV ?? '').trim()`,
so an unset variable falls through to the non-dev path instead of throwing. Six
tests in the new `boot` describe of `server/tests/app.test.js` cover both sides:
the app builds and serves with `NODE_ENV` absent, allows `http://localhost:5173`
back when it is `dev` — trailing whitespace included — and does not in production.
Reverting the one-character fix turns three of them red. Server suite 54 passing.

`server/src/app.js:15` reads `process.env.NODE_ENV.trim() === 'dev'` to decide
whether to register CORS. When `NODE_ENV` is not set the property is `undefined`
and `.trim()` throws at import time, before Fastify is ever built:

```
TypeError: Cannot read properties of undefined (reading 'trim')
    at Object.<anonymous> (server/src/app.js:15:26)
```

`npm start` is `npm run build --prefix ../frontend && node src/app.js` and sets
no `NODE_ENV`, so the documented way to start the server in production is the
path that crashes. It has gone unnoticed because `npm run dev` sets `NODE_ENV=dev`
and Vitest sets `NODE_ENV=test`, so every route the suite exercises runs with the
variable already populated.

Coverage confirms nothing exercises the other side: line 15 is a partly-covered
branch, and the `if` body — the CORS registration — never runs under test.

**Value alone:** the server starts under `npm start`, and the boot path stops
depending on an environment variable nobody sets.

**Acceptance Criteria:**
- `node src/app.js` with `NODE_ENV` unset builds the app rather than throwing
- The dev-only CORS registration still happens when `NODE_ENV` is `dev`, trailing
  whitespace included — the `.trim()` is there for a reason, keep the tolerance
- A test covers both sides of the branch, so the unset case cannot regress
- `cd server && npm test` passes

---

### QUIZ-062 · Fix the Lambda entry point, which calls the wrong export
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the server coverage pass

**Shipped:** deleted, 2026-08-29. **Correction to the ticket below:** it claimed
nothing in the repo deploys to Lambda. There was a live-looking entry — Netlify's
`functions/server.js` re-exported the handler, and `webpack.config.netlify.js`
built it. That scaffold was dormant, not wired: no `netlify.toml`, no deploy
script, and none of `webpack`, `webpack-node-externals` or `dotenv-safe` is
installed anywhere in the repo. It arrived in one commit, `3150cc8 netlify it`,
and nothing has touched it since.

Removed `server/src/lambda.js`, `functions/` (`server.js` and its `CLAUDE.md`)
and `webpack.config.netlify.js`; dropped `aws-lambda-fastify` from
`frontend/package.json`, where it was listed rather than the server's; and cut
the two `src/lambda.js` lines from `server/CLAUDE.md`. Server 54 passing,
frontend 668 passing, `vue-tsc -b` clean.

Reopen this if Netlify or Lambda deployment is wanted: the adapter is four lines
against `require('./app').fastify`, and it needs a `netlify.toml` and the build
dependencies that were never installed.

`server/src/lambda.js` does:

```js
const init = require('./app');
const proxy = awsLambdaFastify(init())
```

`app.js` exports a request handler function with the Fastify instance hung off
it as `handler.fastify`, not a factory. So `init()` invokes the handler with
`req` and `res` both `undefined` and returns a Promise, and
`aws-lambda-fastify` is handed that Promise instead of a Fastify instance. The
file cannot work as written; it is almost certainly a leftover from an earlier
shape of `app.js`.

`lambda.js` is reached by no test at all — it is absent from the coverage report
entirely — which is why an entry point that cannot run has survived.

Whether the fix is `awsLambdaFastify(require('./app').fastify)` or deleting the
file is the open question: nothing in the repo deploys to Lambda today, and a
broken entry point is worse than no entry point. Decide that first.

**Value alone:** either the Lambda entry works, or it stops claiming to.

**Acceptance Criteria:**
- A decision is recorded: keep and fix, or delete
- If kept, `lambda.js` passes `aws-lambda-fastify` the Fastify instance, and a
  test asserts the exported handler is callable
- If deleted, `aws-lambda-fastify` comes out of the dependency list with it —
  note that it is currently listed in `frontend/package.json`, not the server's
- `cd server && npm test` passes

---

### QUIZ-073 · Auto-advance every quiz and drop the per-question review
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done

**Shipped 2026-08-30.** All twelve quizzes auto-advance and none shows tag badges
during play. `GamePlay.vue` went from 275 lines to 138.

Both flags are **gone from `QuizDefinition`**, not just flipped: with one value
across all twelve definitions and a branch that always went the same way, they
stopped earning their place. The `turn` ref and its watcher went with them, since
`turn === 'answered'` became unreachable.

**Three refs were removed that the criteria did not list.** `currentPlayer`,
`currentPlayerCoins` and `currentPlayerMMR` were rendered only by the deleted
feedback banner, leaving nine assignments and zero reads. Write-only state that
looks live is the same defect this ticket was closing, so they went too. The
`gameOver` emit reads the response directly and was unaffected.

18 tests deleted rather than adapted: 2 tag tests, the 15-test feedback-panel
block, and the Next Question button test. The `endTurn` block was **kept and
rewritten** — end-turn and the re-ask still happen, only the trigger moved from a
click to answering, so deleting those would have lost coverage of surviving
behaviour.

650 frontend tests pass, `vue-tsc` clean. The question `tags` are untouched.

**QUIZ-053 was not bundled.** It ships next, immediately, as its own diff.

**Rewritten 2026-08-30.** This was filed as a bug claiming the review is never
shown when `autoAdvance` is true. **That was wrong, and the correction is the
point of the ticket.** `features/game-over/GameOver.vue:41` already renders a
"Review Your Answers" button on every quiz's game-over screen. It opens
`QuestionHistory.vue`, which fetches `/api/question-history` and renders a
`QuestionReview` per question, explanations and citations included. The server
accumulates `session.reviews` as the player goes (`server/src/app.js:207`), so
auto-advancing loses nothing.

The intended flow is therefore: **answer all ten quickly, then review at the end
with an optional why per question.** It is already built and already the better
UX. What is inconsistent is which quizzes use it.

`autoAdvance` is true on frontend, leadership, mbti, software-testing and
work-style. It is false on agile, code-quality, developer, devops, dsa, security
and system-design, so those seven stop after every answer for a feedback banner
and a "Next Question" button.

`showTags` splits the same way and gets settled here too. software-testing and
frontend are `false`; the other ten are `true`, so they print tag badges above
every question. The badges name the topic before the player has answered, which
is a hint on a diagnostic question, and they are the visible half of the same
"does this quiz look finished" problem.

**Do the bank tickets first.** QUIZ-063 through QUIZ-072, then flip all twelve in
one change. The order matters and is not a preference: the seven quizzes being
flipped have **zero `setup` and zero `explanation` fields today**, so their
end-of-quiz review would list right and wrong answers with no why at all, while
the per-question banner this ticket deletes at least reports correct/wrong and
MMR. Flipping first would make those seven faster and less informative until
their banks landed. Flipping after means every quiz gains the software-testing
experience on the same day.

**Value alone:** every quiz plays at the same pace, and the review is in one
place at the end instead of split across two.

**Acceptance Criteria:**
- `autoAdvance: true` on all twelve quiz definitions
- `showTags: false` on all twelve, matching software-testing
- The `turn === 'answered'` block in `GamePlay.vue` is removed, along with
  whatever it alone kept alive: the feedback banner, the "Next Question" button,
  the inline `QuestionReview`, and the `correctAnswer`, `questionReview`,
  `showQuestionReview` and `hasEvidence` refs
- "Review Your Answers" on the game-over screen shows every question from the
  run, with explanation and citations where the bank has them
- `autoAdvance` and `showTags` stay in `QuizDefinition` only if something still
  reads them. A field with the same value in all twelve definitions and one
  branch that always goes the same way is dead; delete both if so
- The tag-badge block in `GamePlay.vue` goes with `showTags`. **The `tags` on the
  questions themselves stay.** Only the badges during play are going; statistics
  already break down by tag, and E11's mastery map (QUIZ-076) is built on them
- Tests asserting the removed banner or button are deleted, not adapted
- `cd frontend && npm test -- --run && npx vue-tsc --noEmit`

**Do QUIZ-053 first or in the same change.** A second answer click currently
answers two questions. With no intermediate state between questions there is
nothing to absorb a double click, so this ticket makes that defect easier to hit
on every quiz rather than five of them.

**Splittable** into the flag flip and the dead-code removal, but do not ship the
first without the second: the removed block is only dead *because* of the flip,
and unreachable code that looks reachable is what the next reader trips on.

---

### QUIZ-099 · Entering a name slowly 404s, because the session is gone
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done
**Discovered by:** reported from the deployed site on 2026-08-30. Taking about
30 seconds over the name field makes the next request fail.

**Symptom.** Pick a quiz, spend ~30s typing a name, submit, and the request
fails with `404 {"error":"Session not found"}`. Fast typing usually works.

**The window is structural.** The session is created when the quiz tile is
clicked, not when the name is submitted:

- `frontend/src/features/lobby/GameLobby.vue:95` calls `GET /api/`
- `server/src/app.js:49` generates the id and calls `store.create(...)`
- `frontend/src/features/player-setup/PlayerSetup.vue:36` then calls
  `GET /api/create-new-game?...&session_id=...`
- `server/src/app.js:42` returns the 404 when `store.get(sessionId)` is
  undefined

So the entire name-typing period sits between the only two requests that have
to agree about a session, and nothing else touches the server in between.

**Cause: the store is per-process memory on a serverless host.**
`server/src/session-store.js` holds sessions in a private `Map`. On Vercel each
request is served by a function instance that is frozen and recycled when idle,
and concurrent requests can land on different instances, so a `Map` written by
one request is not guaranteed to exist for the next. This was already recorded
on 2026-08-29 while scoping QUIZ-027: the in-memory `SessionStore` does not
survive in production.

**It is not the TTL.** `SESSION_TTL_MS` defaults to 28,800,000, eight hours, and
`cleanup()` only removes entries older than that. Thirty seconds is nowhere near
it. **30s is not a threshold** — it is roughly how long an idle instance
survives. The same failure can happen in two seconds if the second request is
routed to a different instance, and never happens locally, because `npm start`
is one long-lived node process that keeps the `Map`.

**This is not the deploy-drops-sessions trade already accepted.** E11 accepts
losing sessions across a deploy. This loses them *between two consecutive
requests by the same player*, which makes the product unusable rather than
forgetful. Worth separating, because the accepted trade is why nobody looked.

**Options, in ascending cost. Yes|t decided here:**

1. **Create the session at name submit instead of at quiz click.** Narrows the
   window and does not close it: every later request still needs the same
   instance, so gameplay stays exposed. Cheap and wrong on its own.
2. **Run the server as a durable process** (Fly, Render, a container) instead of
   serverless. The `Map` then behaves as written and nothing in the code
   changes. **The smallest change that actually fixes it**, and it does not
   require QUIZ-027 or any database, which is why it is worth pricing first
   given that persistence is deliberately parked.
3. **Make the server stateless**, carrying game state in the client. Large, and
   it hands the player the answer key unless the state is signed.
4. **An external store** (Vercel KV, Redis, Neon). This is QUIZ-027, deliberately
   parked until a service is worth selling.

**Value alone:** a player who types their name at a normal speed can start a
quiz. Yes|thing else in the product matters until this holds.

**Acceptance Criteria:**
- Starting a quiz, waiting 60 seconds on the name field, then submitting,
  succeeds against the deployed site
- The chosen option is recorded here with its reasoning, since options 2 and 4
  are different bets about what this product is
- A regression test covers the gap. Yes|te that no unit test can catch this:
  the failure is that two requests hit different processes, so it needs an
  e2e test against a real deployment, or a test that starts two server
  instances and sends the second request to the other one
- `docs/research/practice/` untouched; this is not a bank change

**Shipped:** option 4, an external store, 2026-08-30. Option 2 was the smaller
change and it was not taken. The bet: this product keeps a durable database
either way, because QUIZ-027 already put finished results in Neon, so a second
table costs one migration while a hosting move costs a platform. Option 1 was
rejected for the reason the ticket gives.

- `server/src/session-codec.js` turns a session into base64 of gzipped JSON. It
  tags each object with its class name and puts the prototype back on the way
  in, so no domain class needed a `toJSON`. The class registry is built by
  scanning `domain/dist`, so a new questioner needs no edit there.
- `server/src/session-snapshots.js` stores that string, Postgres when
  `DATABASE_URL` is set and memory otherwise, with the same fall back to memory
  that the results repository uses.
- `server/migrations/002_sessions.sql` adds the `sessions` table.
- `server/src/app.js` loads a snapshot when the in-memory `Map` misses, and
  writes one after every mutating request.
- `server/tests/session-continuity.test.js` builds a second app from a cleared
  module registry, which stands for a second instance, and asserts that the
  name submits and that the score survives. `session-codec.test.js` covers the
  round trip for a tiered, a Likert and a leadership sitting.

**Yes|t verified against the deployed site.** The migration has not run on Neon,
so the acceptance criterion about a 60 second wait is still open. Run
`npm run migrate` in `server/` with `DATABASE_URL` set, deploy, then check it.

**Cost recorded, not paid: QUIZ-107.** The snapshot is about 200 KB per request,
because the questioner still holds every unasked question.

---

## E2 — Tech Debt

### QUIZ-109 · The work-style e2e run times out about two runs in five
**Type:** Bug | **Priority:** P2
**Discovered by:** the QUIZ-108 verification runs on 2026-08-30. The same
command, unchanged, failed twice and passed three times.

**Symptom.** `work-style reaches its own Game Over screen` fails with
`Timeout 15000ms exceeded while waiting on the predicate`, from
`waitForNextQuestion` in `e2e/support/candidate.ts:60`. The passing runs finish
the case in 14.9 to 16.2 seconds.

**The timeout is per question, not per sitting**, so this is one question that
did not advance within fifteen seconds, not 99 slow ones. That is what makes it
worth a ticket rather than a larger number in the helper.

**It is not the duplicate-stem defect.** That was QUIZ-106, and it is what the
predicate is vulnerable to: the wait watches the level-3 heading for a change,
so two identical statements in a row never satisfy it. The work-style banks were
checked and hold no duplicate statement.

**It may be this session's work, and that is not yet ruled out.** QUIZ-099 made
every mutating request write a session snapshot, so a 99-question survey now
does 198 encode or decode round trips where it previously did none. QUIZ-107 cut
a work-style snapshot to 2.6 KB, and the question index is built once per quiz
and cached, so the arithmetic says this is milliseconds. The arithmetic is not a
measurement.

**Where to start.** Run the one case in a loop until it fails, with the trace on:

```bash
npx playwright test -g "work-style reaches" --trace on --repeat-each 10
```

The trace names the question that stalled and how long the request took. Decide
from that whether the fault is the app, the snapshot round trip, or a predicate
that cannot see an advance it should.

**It is not confined to work-style, measured 2026-08-30.** Three full runs after
E13 landed, on an unchanged tree:

- Run one, 45 cases: 9 failed. `developer`, `clean-code-book`, `grade-the-claim`,
  `security`, `databases`, `concurrency`, plus `accessibility` and `motion`,
  which both play a quiz to the results screen.
- Run two, 37 cases: 3 failed. `api-design`, `code-quality`, `devops`.
- Every one of those, re-run alone, passes in about 4 seconds.

**The failing set is disjoint between runs**, which rules out any particular
bank and rules out the new E13 quizzes as a cause: two of them failed in run one
and passed in run two, and six quizzes that predate E13 failed across the two.
The variable is the length and load of the run, not which quiz is being played.

That changes the shape of this ticket. It was filed as one flaky case at about
two runs in five; it is a suite-wide timing failure that any full-sitting case
can hit, and the rate rises with the number of cases. E13 added four quizzes,
so it made an existing problem fire more often without being its cause.

**This also means the suite currently cannot gate anything.** A red run says
nothing, which is the state the `Value alone` line below was written about.

**Do not just raise the timeout.** A number chosen to make a flake go away
hides the next real stall behind it, and this test is the one that proves a quiz
is wired to its own views.

**Value alone:** the suite that gates every quiz can be trusted, so a red run
means something.

**Acceptance Criteria:**
- The cause is named here, with the evidence that names it
- `npx playwright test -g "work-style reaches" --repeat-each 10` passes ten
  times in a row
- If the fix is a longer wait, the ticket records what was measured and why the
  new number is a bound rather than a guess

---


### QUIZ-108 · Hide the MBTI quiz behind a flag until its scoring is fixed
**Type:** Bugfix | **Priority:** P1 | **Status:** ✅ Done
**Discovered by:** reported 2026-08-30. The report named a logical error in the
MBTI quiz without naming which one. Two are recorded below, both verified in the
code. Neither is fixed here.

**This ticket hides the quiz. It does not fix it.** The fix gets its own diff,
and cannot start until someone decides what an MBTI sitting is supposed to
report.

**Defect 1: a personality survey awards MMR for agreeing.**
`mbti-questioner.ts:189` answers `getCurrentQuestionMmr()` with 100, and
`answer()` reports `isCorrect: guess >= 2` with `partialCredit: (score + 3) / 6`.
`Game.answerQuestion` routes that into `correctAnswer()` and
`partialCreditAnswer()`, which move the player's MMR. A candidate who agrees
with the statements therefore ranks higher than one who disagrees, and the
result screen reports an accuracy rate for a quiz with no correct answers.

`work-style-questioner.ts` shows what the other Likert quiz does instead: it
returns 0 and says in a comment that a survey moves no MMR.

**Defect 2: the review screen names a correct answer.**
`getCurrentAnswerOrdering()` returns `[0, 1, 2, 3, 4, 5]`, and
`Game.askQuestion` computes `lastCorrectAnswerIndex` as `ordering.indexOf(2)`,
which is 2. Every MBTI question therefore reports the third Likert option as its
correct answer. `getAnswerCount()` says 4 while the ordering has six slots.

**Yes|t investigated: whether the pole sign is right.** `selectNextCategory`
alternates between the two poles of a dimension and `answer()` negates the score
for the negative pole, which is correct only if every item in a pole's bank is
worded toward that pole. That is a content question, and it is the third
candidate for what was reported.

**The flag, and why it is two lists rather than one.** `quizRegistry` is read
twice: the lobby lists it, and four views look a definition up in it by
`questionerType`. Filtering the registry itself would make a hidden quiz fall
through to `quizRegistry[0]` and render the developer views, which is the defect
`adding-a-quiz` exists to prevent. The lobby reads a filtered list, and the
lookups keep the whole one.

**Value alone:** nobody takes an assessment that ranks them for agreeing.

**Acceptance Criteria:**
- The MBTI card is gone from the lobby
- `GET /api/?questioner_type=mbti` is refused, so a saved URL cannot start one
- `quizRegistry` still holds the MBTI definition, so a sitting already in flight
  finishes on its own views rather than the developer ones
- Re-enabling is one edit in one place, named for this ticket
- The MBTI tests are unchanged. The quiz is hidden, not deleted

**Only MBTI is hidden.** The report said "quizzes". The registry holds one MBTI
quiz, and the other two Likert quizzes, `work-style` and `leadership`, both
score 0 MMR and are not affected by either defect above. Add them to the same
list if that reading was wrong.

**Shipped:** 2026-08-30. `HIDDEN_QUIZ_IDS` in
`frontend/src/quiz-registry/quiz-registry.ts` is the one edit that re-enables
it. `playableQuizzes` beside it is what the lobby renders;
`quizRegistry` is unchanged, so the lookups still resolve. `app.js` refuses a
hidden `questioner_type` with a 404, and keeps its own copy of the list,
because that is the side a player cannot edit.

**The lobby spec was clicking buttons by index**, so hiding one quiz repointed
seven tests at their neighbours. Clicks now go through `clickQuiz(wrapper, id)`,
which reads the position out of `playableQuizzes`. The e2e catalog parses
`HIDDEN_QUIZ_IDS` out of the registry source, the same way it already parses the
definitions, and asserts that a hidden quiz has no card.

**The two defects are still open.** This ticket hid the quiz; it did not fix the
scoring, and no MBTI test changed.

**All three Likert quizzes are hidden now, on the reading above being wrong.**
Asked on 2026-08-30 to hide the personality panels, the answer named every
Personality Assessment card, so `HIDDEN_QUIZ_IDS` holds `work-style` and
`leadership` as well. **The server still starts both of them**: adding them to
`HIDDEN_QUESTIONER_TYPES` failed five server tests that play a work-style
survey through `/api/`, and closing that side needs those tests rewritten. A
saved URL with `questioner_type=work-style` therefore still works. The Likert
e2e journey has nothing playable and skips itself.

---


### QUIZ-005 · Remove hardcoded `questionerType` string comparisons from `GamePlay.vue` template
**Type:** Tech Debt | **Priority:** P1 | **Status:** ✅ Done

`GamePlay.vue` still contains `v-if="questionerType === 'developer'"` and `v-if="questionerType === 'mbti'"` in its template for progress bars, answer tags, and feedback visibility. These are the last remaining hardcoded branches outside the quiz registry pattern.

**Acceptance Criteria:**
- Progress bar config, tag display, and feedback visibility are driven by fields on the `QuizDefinition` (e.g., `showTags: boolean`, `showProgressBar: boolean`, `answerStyle: 'multiple-choice' | 'likert'`)
- Yes| `questionerType === 'x'` string comparisons remain in `GamePlay.vue`
- All existing tests pass

---

### QUIZ-006 · Replace `Statistics.vue` modal inline styles with Tailwind
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done

`Statistics.vue` uses a `<style scoped>` block with custom CSS for its modal overlay, close button, and scrollbar. The rest of the app uses Tailwind exclusively. This creates inconsistency and makes theming harder.

**Acceptance Criteria:**
- All styles in `Statistics.vue` are converted to Tailwind utility classes
- The `<style scoped>` block is empty or removed
- Visual appearance is unchanged

---

### QUIZ-007 · Add server-side session TTL / cleanup
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done

Sessions are stored in a `Map` that grows indefinitely. Long-running server instances will accumulate stale sessions and leak memory.

**Acceptance Criteria:**
- Sessions expire after a configurable idle TTL (default: 2 hours)
- A lightweight background cleanup runs periodically (e.g., every 30 minutes)
- Session count is logged at cleanup time

---

### QUIZ-008 · Clean up dead code in `game-runner.ts`
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done

`game-runner.ts` still references `popQuestions`, `scienceQuestions`, `sportsQuestions`, `rockQuestions` — categories from the original board game that no longer exist. `GameRunner.takeTurnsIn` also uses `if (+answerIdx === 3)` which was the original hardcoded correct answer index.

**Acceptance Criteria:**
- Dead question category fields are removed
- `takeTurnsIn` is updated to use `game.answerQuestion()` and check `result.isCorrect`
- All domain tests pass

---

### QUIZ-009 · Extract `QuestionerType` from `game.ts` into the domain's own registry concept
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done

`game.ts` still declares `export type QuestionerType = 'developer' | 'mbti'` and has `if (questionerType === 'mbti')` branches throughout. As new quizzes are added, this union type and these branches will need updating. The domain should accept any string `questionerType` and use a questioner factory rather than inline conditionals.

**Acceptance Criteria:**
- A `QuestionerFactory` (or equivalent) maps questioner type strings to questioner instances
- `Game` receives a questioner instance via constructor injection, not a string it branches on
- `QuestionerType` union type is either removed or lives in the factory, not `Game`
- All domain and server tests pass

---

### QUIZ-054 · Extract the duplicated frontend test helpers into support/
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** QUIZ-052

Four helpers are defined separately in more than one frontend spec file:

| Helper | Copies | Files |
|---|---|---|
| `HOST` | 4 | `Statistics`, `GamePlay`, `GameLobby`, `PlayerSetup` |
| `SESSION` | 3 | `Statistics`, `GamePlay`, `PlayerSetup` |
| `mountAndFlush` | 2 | `Statistics`, `GamePlay` |
| `mockFetchSuccess` | 2 | `GameLobby`, `PlayerSetup` |

Copies drift. Change the host in one spec and the other three keep asserting
against the old value while still passing, and nothing in either file admits the
other exists. `mountAndFlush` is the one that will bite hardest: it wraps mount
plus a tick flush, so the two copies encode two different ideas of how long to
wait for Vue.

`writing-tests` owns the rule and the shape to follow. `domain/tests/support/`
and `e2e/support/` are the two worked examples already in the repo: one module
per subject, named for what it provides.

**Value alone:** the four specs stop carrying four private definitions of the
same thing, and the next frontend spec imports rather than copies.

**Acceptance Criteria:**
- `frontend/test/support/` holds the shared helpers, in modules named for their
  subject rather than a single `helpers.ts`
- All four specs import them; no helper is defined in two spec files
- `node .claude/skills/writing-tests/scripts/validate-tests.mjs` reports no
  duplicated helper for `frontend/test`
- `cd frontend && npm test -- --run` passes unchanged
- Yes| change to what any test asserts. This is a move, not a rewrite: a test that
  starts failing means the two copies had already diverged, which is the finding,
  not a reason to edit the assertion

**Shipped:** 2026-08-30. `frontend/test/support/` gains `api.ts` (`HOST`,
`SESSION`), `fetch-stubs.ts` (`mockFetchJson`, `mockFetchRejected`,
`mockFetchStatus`) and `mounting.ts` (`mountAndFlush`). Five specs import them.

**The per-spec wrappers were renamed, not shared.** The two `mountAndFlush`
copies mounted different components with different mocks, so only the
mount-and-flush wait was common. Each spec keeps its own wrapper under a name of
its own, which is what clears the validator.

**One validator failure is left and is not this ticket's:** an `if` inside a
test body at `GamePlay.test.ts:268`, in a fetch stub that holds one request
open.

---

### QUIZ-055 · Extract the server test harness into support/
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** QUIZ-052

`server/tests/app.test.js` and `session-store.test.js` both define
`const require = createRequire(import.meta.url)`, and `buildApp` — the
cache-busting rebuild that gives each test a fresh Fastify instance — sits in
`app.test.js` where the other file cannot reach it.

Smaller and less urgent than QUIZ-054: the `require` line is an ESM idiom rather
than a helper anyone would share, and the validator flags it for the same reason
it flags a real duplicate. `buildApp` is the part worth moving, and it is worth
moving before a third server spec copies it.

**Value alone:** a new server spec gets a fresh app without copying twelve lines
of cache invalidation.

**Acceptance Criteria:**
- `server/tests/support/app.js` exports `buildApp`
- Both specs import it; neither defines its own
- `cd server && npm test` passes unchanged
- The `require` duplication either disappears with the move or is accepted and
  noted; do not contort the specs to satisfy the validator on an idiom

**Shipped:** 2026-08-30. `server/tests/support/app.js` exports `buildHandler`,
`buildApp` and `readyApp`. `app.test.js` and the new
`session-continuity.test.js` both import it, which is the third copy the ticket
predicted.

**The `createRequire` line stays**, duplicated in three specs. It is an ESM
idiom, and the ticket accepts it.

---

### QUIZ-059 · Bring `game.ts` up to the standard of the questioners
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the `verifying-tests` sweep across `domain/tests`

Every other file in the domain was measured and closed in that sweep. `game.ts`
was improved from 28.48% to 44.37% mutation, and left there deliberately: it is
the only one that needs more than a session's worth of tests, and it is the core
engine.

| File | Mutation score |
|---|---|
| `questioner-factory.ts` | 100% |
| `leadership-questioner.ts` | 93.17% |
| `tiered-questioner.ts` | 85.03% |
| `mbti-questioner.ts` | 83.33% |
| `work-style-questioner.ts` | 78.79% |
| **`game.ts`** | **44.37%**, with 44 mutants no test reaches at all |

44 no-coverage mutants means whole regions the suite never enters, not
assertions that are merely weak. Coverage agrees: 69% statements and 43%
branches before the sweep.

`statistics.ts` is worse still at 3.92% statements and 0% branches, and is what
every result screen and the whole of E7 reports from. It needs tests before it
needs analysis, so it belongs in this ticket rather than in a mutation run.

**Value alone:** the engine and the reporting stop being the two places a change
can break silently. Both are read by every quiz.

**Acceptance Criteria:**
- `game.ts` mutation score above 80%, measured with
  `npx stryker run --mutate src/game.ts --buildCommand ""`
- `statistics.ts` has unit tests covering tag performance, strongest and weakest
  topics, the two-question floor in `getStrongestTopics`, difficulty breakdown
  and accuracy
- Survivors classified before any test is written, per `verifying-tests`; the
  equivalent and dead-code ones are reported, not tested
- The dead six-answer branch is QUIZ-058's, not this ticket's — do not test it
- `cd domain && npm test -- --run && npm run build` passes

**Shipped:** 2026-08-30. `game.ts` mutation goes from 42.75% to **84.26%**, and
the uncovered mutants from 39 to 3. Twelve tests were added, covering partial
credit, which no test reached at all, the three no-player early returns, the
recorded mmr change and its sign, and the two streak resets.

**`statistics.ts` needed nothing.** It is at 100% statements and 90% branches,
and `tests/statistics.test.ts` already covers the tag performance, the
two-question floor, the difficulty breakdown and the accuracy. The 3.92% in the
ticket was measured before that file existed.

**Two dead-code findings were classified, not tested.** The `|| ''` fallbacks in
`askQuestion` cannot fire, because `displayQuestionAndAnswers` always answers a
seven-slot tuple of strings; `IQuestioner` now declares that tuple instead of
`(string | undefined)[]`. `getMBTIPersonalityType` and `getMBTIScores` lost
their last caller to QUIZ-051 and are gone.

**What survives, and why it stays:** the `?? ''` and `?? []` after
`getCurrentQuestion()?`, which cannot fire once a question is drawn but which
the type still needs; the `if (r.resetX)` branches whose assignment is a no-op
when the counter is already zero; and the console strings.

---

### QUIZ-058 · Delete the unused `d` and `f` answers from the tiered banks
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a mutation run on `tiered-questioner.ts`

`RawQuestion` declares six answers, `a` through `f`, but
`DISPLAYED_ANSWER_INDEXES` is `[0, 1, 2, 4]`. Slots 3 and 5 — `d` and `f` — are
never shown, never scored, and never reachable by a guess.

Mutation proved it rather than assuming it. Four survivors on
`tiered-questioner.ts:94` mutate exactly those two fallbacks:

```
- [raw.a, raw.b, raw.c, raw.d ?? '', raw.e, raw.f ?? ''],
+ [raw.a, raw.b, raw.c, raw.d ?? "Stryker was here!", raw.e, raw.f ?? ''],
```

Nothing notices, because nothing reads the value. They are the only survivors
left on that line after QUIZ-052's verification pass took the file from 68% to
85%, and they cannot be killed by any honest test.

**Scope: the tiered path only.** `answer(3)` and `answer(5)` *are* read, by
`mbti-questioner.ts` and `leadership-questioner.ts`, which build their own
six-tuple from the Likert labels rather than from a `RawQuestion`. Do not
narrow `Question`'s tuple.

**Size:** 869 `d:` entries across 36 bank files, in nine areas — `dev`, `dsa`,
`agile`, `security`, `frontend`, `system_design`, `devops`, `code_quality`,
`software_testing`. Mechanical, but large enough to want a script and a careful
diff rather than a hand edit.

**The same legacy shape appears in `game.ts:170`**, found by a later mutation
run on that file:

```ts
...(this.questioner.getAnswerCount() === 6 ? [question[5] || '', question[6] || ''] : [])
```

No questioner returns 6 — the four report 4, 4, 4 and 5 — so the branch is
unreachable. It was the densest cluster in `game.ts`, 13 survivors on one line.
Remove it here too, since it exists for the same six-answer bank that `d` and
`f` came from.

`sharpening-quiz-questions` has been saying so for a while: "`d` and `f` are
still present in the bank files but are never displayed or scored; they are
pending deletion, so do not spend effort on them." Authors are still writing
them, and the skill still has to explain them.

**Value alone:** question authors stop writing two answers nobody will ever see,
and the two skills that currently explain the exception can drop it.

**Acceptance Criteria:**
- `d` and `f` removed from `RawQuestion` in `domain/src/tiered-questioner.ts`
- `tiered-questioner.ts:94` builds the tuple without them, keeping the six-slot
  shape `Question` expects
- The fields removed from all 36 tiered bank files
- **No question is reordered and none is deleted.** Ledger references are
  `file#index`, so a shifted index silently re-points a citation at another
  question. `node scripts/generate-citations.mjs --check` must still pass
- `cd domain && npm test -- --run && npm run build` passes; 134 tests unchanged
- `npm run e2e` passes: the displayed four answers are unaffected
- `sharpening-quiz-questions` and `evidence-based-practice-questions` drop the
  paragraphs explaining that `d` and `f` exist but do not count
- A re-run of mutation on `tiered-questioner.ts` no longer reports the four
  line-94 survivors

**Shipped:** 2026-08-30. 1818 field lines removed from **40** bank files, not
the 36 the ticket counted: `clean_code_questions` was added after it was
written. `RawQuestion` now declares `a`, `b`, `c` and `e`, and `loadQuestions`
builds the six-slot tuple with two empty slots.

`senior_dev.ts` was the only bank carrying its own inline type annotation, so it
needed the same edit.

`game.ts` loses the six-answer branch with them. Mutation on
`tiered-questioner.ts` rises from 85.03% to **88.81%** and the four survivors
are gone. `generate-citations.mjs --check` passes, so no index moved. Both
skills drop the paragraphs that explained the exception.

---

### QUIZ-057 · Remove the dead tags argument and unreachable guard in WorkStyleQuestioner
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a mutation run while proving the `verifying-tests` skill

Two survivors from `npx stryker run --mutate src/work-style-questioner.ts` are
dead code rather than missing tests. The file scores 96% statement coverage, so
neither is visible to a coverage report.

**The tags argument has no reader.** `work-style-questioner.ts:103` builds each
question as
`new Question(raw.question, LIKERT_ANSWERS, 0, [raw.factor])`, but
`getCurrentQuestionTags()` at line 177 returns
`[this.currentQuestion.factor]` from the wrapper and never touches the
`Question`'s tags. Replacing `[raw.factor]` with `[]` changes nothing observable.

**The pool-empty guard cannot fire.** `if (next) ordered.push(next)` at line 72
sits inside a loop that runs `QUESTIONS_PER_FACTOR` rounds over factors holding
exactly `QUESTIONS_PER_FACTOR` questions each. `remaining.get(factor)?.shift()`
therefore always yields a question. Replacing the condition with `true` changes
nothing.

Adding tests for either would be the wrong move: a test would pin down code that
should not exist. That is the distinction the skill's four-bucket classification
exists to make.

**Value alone:** two fewer things to explain when someone next reads how the
survey draws its questions, and two fewer survivors in every future mutation run
of this file.

**Acceptance Criteria:**
- The tags argument is removed, or `getCurrentQuestionTags()` is changed to read
  the `Question`'s tags so the argument has a reader. One or the other, and the
  choice is recorded
- The unreachable guard goes, or carries a comment saying why a defensive check
  is wanted where the invariant makes it unreachable
- Check first whether anything outside this class reads the `Question`'s tags —
  `Game.getLastQuestionDetails()` is the path to look at before deleting
- 123 domain tests still pass; no test is added for either change
- A re-run of the mutation on this file no longer reports those two survivors

**Shipped:** 2026-08-30. **The choice was to give the argument a reader**, not
to delete it. The check the ticket asked for found one: `Game.correctAnswer`
records `getCurrentQuestion().tags()` into `Statistics`, so deleting
`[raw.factor]` would have emptied the work-style tag breakdown.
`getCurrentQuestionTags()` now reads the `Question` as well, so the wrapper's
factor and the tags cannot drift apart.

The guard is gone, with a comment naming the invariant. Mutation on the file
rises from 78.79% to **81.54%** and neither survivor remains.

---

### QUIZ-060 · Delete the unreachable answer fallbacks in LeadershipQuestioner
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a mutation run of `leadership-questioner.ts` on 2026-08-29

Five mutants at `domain/src/leadership-questioner.ts:127-131` came back **no
coverage**, not survived: no test reaches them because no execution does.
`displayQuestionAndAnswers()` returns

```ts
question.message() || "",
question.answer(0) || "",   // through answer(3)
```

and the four Likert labels plus the stem are always non-empty strings, so the
right-hand side of each `||` never evaluates. Stryker replacing `""` with a
sentinel changes nothing because the sentinel is unreachable.

The two slots that genuinely need a fallback are answers 4 and 5, which really
are `""`. Those are a different case and stay.

Adding a test would be the wrong move: it would pin down five branches that
cannot be taken. This is the dead-code bucket of `verifying-tests`, same as
[QUIZ-057].

**Value alone:** the return statement stops implying that a question might have
no stem, and five mutants leave every future run of this file.

**Acceptance Criteria:**
- The `|| ""` on the stem and on answers 0 through 3 is gone
- The fallbacks on answers 4 and 5 stay, since those slots are genuinely empty
- Check `Question.answer()` still returns `string | undefined` for an
  out-of-range index before removing the type-level need for a fallback
- 158 domain tests still pass; no test is added
- A re-run of the mutation on this file reports five fewer uncovered mutants

**Shipped:** 2026-08-30. The stem and answers 0 through 3 lose their fallback;
slots 4 and 5 keep theirs. `Question.answer()` returns `string`, so nothing
needed the fallback for its type. Mutation on the file rises from 93.17% to
**97.84%**, with no uncovered mutants left.

---

### QUIZ-111 · Delete the dead CLI leftovers in `game-runner.ts` and `displayMessages.ts`
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a `verifying-tests` pass over `domain` on 2026-08-30

`game-runner.ts` sits at 51.78% statements and `displayMessages.ts` at 57.14%,
and both gaps are code with no reader rather than behaviour with no test.

In `displayMessages.ts`, three methods are unreferenced anywhere outside the
file: `displayPlayerLocation`, `displayBeginTurn` and `displayRollPlayerMessage`.
Location and roll are the original board game's vocabulary, which the quiz does
not have. `game.ts` calls only `displayPlayerNumber`, `displayPenaltyMessage`
and `displayRewardPlayer`.

In `game-runner.ts`, `GameRunner.askQuestion` and `GameRunner.answerQuestion`
(lines 85 to 98) are called by nothing. `index.ts` uses `main` and
`createNewGame`, and the tests use `takeTurnsIn`. `createNewGame` also returns a
`true` that no caller reads, which is why a mutation run flips it to `false`
unnoticed.

The prompter and `prompt` itself are a separate case and stay. They are live
CLI code that only `index.ts` reaches, and `server/src/session-codec.js` skips
`game-runner.js` deliberately. Testing them means stubbing `node:readline`, and
that is a decision, not a cleanup.

This is the dead-code bucket of `verifying-tests`, same as [QUIZ-057] and
[QUIZ-060]. A test here would freeze code that should not exist. QUIZ-008 closed
a different piece of this file and does not cover these.

**Value alone:** two files stop implying behaviour the quiz does not have, and
the uncovered mutants for the two unread methods leave every future run of
`game-runner.ts`.

**Acceptance Criteria:**
- `displayPlayerLocation`, `displayBeginTurn` and `displayRollPlayerMessage` are gone
- `GameRunner.askQuestion` and `GameRunner.answerQuestion` are gone
- `createNewGame` returns nothing, or a caller reads what it returns
- The prompter, `prompt` and `takeTurnsIn` are untouched
- 279 domain tests still pass; no test is added
- `displayMessages.ts` reaches 100% statements

**Shipped:** 2026-08-30. The three board-game methods leave `displayMessages.ts`,
which reaches 100% statements and drops off the weakest-covered list.
`GameRunner.askQuestion` and `answerQuestion` are gone, and `createNewGame`
returns nothing. The prompter, `prompt` and `takeTurnsIn` are untouched. 279
domain tests and 132 server tests pass against the rebuilt
`server/src/domain/dist`. Mutation on `game-runner.ts` moves from 37.08% total
and 84.62% covered to **42.86%** and **86.84%**, with uncovered mutants down
from 50 to 39. Domain logic-only statements rise from 95.9% to **97.7%**.

---

### QUIZ-051 · Make the personality payload generic instead of per-quiz
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** QUIZ-025 | **Blocks:** nothing; do it before the next Likert quiz

QUIZ-009 gave the domain a questioner factory, but the server never followed.
`server/src/app.js` still branches on `questionerType` to decide which
personality fields to send: `isMbti`, `isWorkStyle` and `isLeadership` gate six
lines at `app.js:195-200`, with the same branch duplicated at `app.js:170`.

The branching is redundant. `Game` already exposes generic accessors at
`domain/src/game.ts:242-248`, and `getMBTIScores()` is an alias for
`getPersonalityScores()`. Tiered questioners return `null` and `''`, so the
generic call is already safe to make unconditionally.

`frontend/src/quizzes/statistics-types.ts` has the mirror of the same problem:
it grows a field pair per quiz (`mbtiScores`, `workStyleProfile`,
`workStyleTopFactor`, `leadershipStyle`, `leadershipScores`).

This is a failure class, not a tidy-up. Building the Leadership quiz (QUIZ-025)
showed that a Likert quiz which skips the `app.js` line renders an empty result
screen with no error, because the view fetches `undefined`. Removing the
per-quiz line removes the thing that can be forgotten.

**Acceptance Criteria:**
- `app.js:195-200` collapses to two unconditional fields:
  `personalityType: session.game.getPersonalityType() || undefined` and
  `personalityScores: session.game.getPersonalityScores() || undefined`
- The duplicate branch at `app.js:170` uses the same two fields
- `statistics-types.ts` replaces the five per-quiz fields with
  `personalityType?: string` and `personalityScores?: Record<string, number>`
- The five views that read them are updated: `mbti/GameOver.vue`,
  `mbti/Statistics.vue`, `work-style/Statistics.vue`,
  `leadership/GameOver.vue`, `leadership/Statistics.vue`
- Quiz-specific interpretation stays in the quiz's own directory
  (`leadership-dimensions.ts`, `work-style-factors.ts`)
- `frontend/test/features/game-over/Statistics.test.ts` is updated
- No behaviour change: all three personality quizzes show the same results
- `node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs .` is unchanged
- The `adding-a-quiz` skill drops the two Common Mistakes entries this retires

**Shipped:** 2026-08-30. `/api/statistics` and `/api/answer-question` both carry
`personalityType` and `personalityScores` for every quiz. `statistics-types.ts`
holds those two fields in place of the five, and the five views read them. The
`MBTIScores` and `LeadershipScores` interfaces stay, as the shape each quiz
casts its own scores to.

A new Likert quiz now needs no server change at all, which is the failure this
ticket set out to remove.

---

### QUIZ-090 · Give `sharpening-quiz-questions` a Scope and a Stop section
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done

**Discovered by:** the 2026-08-29 sequencing memo, which listed it under Open.
Refiled 2026-08-30 when that memo was deleted, because the item had no ticket and
would have gone with it.

`sharpening-quiz-questions` rewrites question banks in place, and it is the only
skill of the four that mutates `domain/src/` without saying where it stops.
`evidence-based-practice-questions` has both a **Scope** section naming the areas
it may touch and a **Stop** step whose default outcome is "a committed ledger and
nothing else, do not open a file in `domain/src/`". `adding-a-quiz` and
`maintaining-the-backlog` both declare scope. This one declares neither, so a run
has no stated boundary and no stated finish.

That matters because its own **Process** step 5 says "repeat for the next
dimension set or move to the next file". Without a Stop, an invocation aimed at
one file can walk a whole directory, and the diff stops being reviewable.

**Value alone:** an invocation of the skill has a stated boundary and a stated
end, so its diff can be reviewed.

**Acceptance Criteria:**
- A **Scope** section naming what the skill may edit, and what it may not
- A **Stop** step naming the default outcome of one invocation, in the shape
  `evidence-based-practice-questions` uses
- The one-file-at-a-time rule already implied by "prompting between files" in
  Short-Form Conversion is stated once, where a reader will find it
- The existing gate commands are unchanged; this is documentation of the
  boundary, not a new check

**Shipped:** 2026-08-30. A **Scope** section after the Overview names the
`RawQuestion` text as the only thing the skill may edit, names the two
neighbouring skills that own the rest, and states the one-file-per-invocation
rule. Process step 8 is the **Stop**: report the gate counts, and do not open a
second bank file.

---

### QUIZ-107 · Shrink the session snapshot, which carries every unasked question
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** QUIZ-099, which built the snapshot and measured it.

`encodeSession` serializes the whole session graph, and the questioner still
holds every question it has not asked. A developer sitting is about 200 KB of
base64 after gzip, and `server/src/app.js` writes that to Postgres on every
mutating request. A ten question sitting is about 30 such writes.

**The fix, and it stays in one file.** A restored questioner can be rebuilt by
`QuestionerFactory` and then have the asked questions removed, so the snapshot
needs the asked stems rather than the remaining bank. Encode a `Question` as a
reference and resolve it against a fresh questioner of the same type.

**Duplicate stems make the reference key wrong.** Two questions with the same
stem exist today, which QUIZ-106 fixes. Key the reference on the stem and the
answers together, so identical duplicates stay interchangeable.

**Do not start until QUIZ-099 is verified against the deployed site.** The
present cost is latency, and latency is only worth cutting once the fix is known
to work.

**Acceptance Criteria:**
- A developer sitting snapshots to under 20 KB
- `server/tests/session-codec.test.js` still passes unchanged, since the
  observable behaviour is the same
- No domain file changes

**Shipped:** 2026-08-30, ahead of the deploy check the ticket wanted to wait
for. QUIZ-106 landed the same day, which was the blocker that mattered: the
reference key needs distinct questions.

A `Question` now travels as a 12 character hash of its stem and its six
answers, resolved against a fresh questioner of the same quiz. A developer
sitting goes from **206 KB to 9.4 KB**, and every other quiz is under 3.3 KB.

**The key is a hash of the text, not a position in the bank.** Numbering would
have been shorter and would break every sitting in flight the moment a deploy
added a question. Hashing survives an addition and breaks only on a reword.

**A reword still ends the sittings holding that question**, and that is now
explicit: `decodeSession` answers `null` rather than a session with a hole in
it, and `requireSession` reads that as a session that is gone. Losing sessions
across a deploy is the trade E11 already accepts.

---

### QUIZ-130 · `npm run build` in `domain` fails on stale generated citations
**Type:** Tech Debt | **Priority:** P2 | **Status:** Open
**Discovered by:** building the domain half of QUIZ-124 on 2026-08-30

`domain/package.json` defines `build` as
`node ../scripts/generate-citations.mjs --check && tsc`, and the check half fails
on `main` with `practice-citations.ts is stale. Run: npm run generate:citations`.
It lists counts for `code_quality`, `frontend` and `dsa`, so
`domain/src/generated/practice-citations.ts` no longer matches the ledgers under
`docs/research/practice/`.

This was confirmed to predate the E13 work: stashing every change and running
`node ./scripts/generate-citations.mjs --check` on a clean tree fails the same
way. Nothing in the working tree touched a bank or a ledger.

The cost is that the documented build command does not work. `domain/CLAUDE.md`
says to run test, build and lint after any change, and the middle one exits 2
before `tsc` runs. Every E13 commit built with `npx tsc` directly instead, which
produces the same `server/src/domain/dist` output and skips the guard the check
exists to provide. A guard that everyone routes around has stopped guarding.

The fix is one of two things, and which one is the decision: regenerate the file
if the ledgers are the truth, or work out why it drifted if the generator is
wrong. Regenerating blind would silently rewrite cited questions.

**Found 2026-11-12** by the wave 2 Lesson visuals session: in a fresh Windows
worktree with `core.autocrlf=true`, the check fails although the content
matches. Running the generator rewrote both generated files, and
`git diff --ignore-cr-at-eol` showed no change, so the check failed on line
endings alone. The domain build then passed. The generator code was not read.

**Value alone:** `npm run build` works in `domain`, so the citation check runs
again instead of being bypassed, and the next person following `domain/CLAUDE.md`
is not stopped by it.

**Acceptance Criteria:**
- `cd domain && npm run build` exits 0 on a clean tree
- The reason for the drift is recorded, not just the regenerated output
- No question text changes without that change being deliberate and reviewed
- `node ./scripts/generate-citations.mjs --check` passes in the same run

---

### QUIZ-147 · Nested radii are not concentric on either card
**Type:** Tech Debt | **Priority:** P4
**Discovered by:** a sleak audit of `RoleTrack.vue` on 2026-09-05

`.branch` uses a 12px radius with 16px of padding. The concentric rule puts the
child at `max(0, parent − padding)`, which is 0, and the chips sit at 6px with
the branch CTA at 8px. The curves are not concentric at any nesting level.

This is craft, not behaviour, and it is worth one pass rather than an argument
per component. The decision to make is which value drives: raise the card radius
to `child + padding`, or square the inner corners.

**Rewritten 2026-10-03.** This ticket also covered `.quiz-card`, which repeated
the same three numbers. QUIZ-299 deletes the lobby, so the branch card is the
only card left.

**Value alone:** one radius rule the next card can be built from, instead of
three numbers written per component.

**Acceptance Criteria:**
- Every nested pair on the track satisfies `child = max(0, parent − padding)`
- The driving value is a token, not a literal repeated per file
- Verified on rendered output, not on the stylesheet

---

### QUIZ-148 · A dashed border means two different things
**Type:** Tech Debt | **Priority:** P4
**Discovered by:** a sleak audit of `RoleTrack.vue` on 2026-09-05

On the track, `.branch--unbuilt` uses a dashed border to mean "this branch has no
question bank", and `.chip--unplayed` uses a dashed border to mean "you have
never sat this branch". One is a fact about the product, the other is a fact
about the player, and they can appear on the same screen.

Non-colour encoding is the right instinct, and it stops working when one mark
carries two meanings. A player cannot learn what dashed means.

**Value alone:** a dashed edge answers one question, so it can be read without a
legend.

**Acceptance Criteria:**
- Dashed borders carry one meaning across the track
- The other state is distinguishable without relying on colour alone
- The meaning is written next to the token or the rule that defines it

---
### QUIZ-207 · Write the bank-conversion skill before a third bank is converted
**Type:** Tech Debt | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-09-08. `.claude/skills/converting-a-bank-to-categories/`, with
`scripts/bank-grid.mjs`. `validate-skill.mjs` reports PASS. The seam is written
into `keying-a-bank-to-its-ledger` as well, per that skill's own house rule.

**The skill rests on two runs, not three.** `writing-process-skills` step 1 wants
three completed instances and there are two: QUIZ-159/160 for Testing and
QUIZ-178 through QUIZ-187 for architecture. Written anyway, because the third run
is E18 and the point of the ticket is that E18 be executed rather than
re-derived. The evidence is the two diffs, `c128f72` and `2127a75`, plus the
failures both runs recorded in their own tickets.

**`bank-grid.mjs` is the script the house rules demanded**, and it paid for
itself before it was committed. It reports the category-by-tier grid, the empty
cells, the per-category floor and the tier spread. Run against observability it
found that QUIZ-192's hand-counted tag figures were wrong in three places, and
that the bank carries fifteen first tags over forty questions with thirty of
sixty cells empty. Those numbers are now the ticket's.

**The order rule is the skill's most valuable line.** An area with a ledger
retags first; an area without one opens the ledger first, because
`claim-budget.mjs` reads both halves and reports nothing with one. E18 was filed
in the wrong order and re-planned, which is how the rule was found.

**Discovered by:** a grilling session on 2026-09-08, which found E18 blocking on a skill that no ticket owned

Converting a flat bank to categories has been done twice: Testing in E15 and E16,
architecture in E17. E17 alone took six sittings. Neither run left a skill, and
`.claude/skills/` holds nothing that covers it. `keying-a-bank-to-its-ledger` is
the evidence half and stops short of the categories half.

**The obligation exists in two places and neither is the backlog.** `NOW.md`
carries it on the radar, and the E18 epic body asserts it as a rule. `NOW.md`'s
own rule says a radar entry with a trigger belongs in `jira.md`, and this one has
a trigger: the third conversion. A deliverable held only in prose is one that
gets skipped under the pressure of a live epic, which is how it survived E17.

**What the skill owes, taken from what the two runs actually needed:**

- Drawing the lines. Both `CONTEXT.md` tests: name the entry rung and the top
  rung, and reject a line named after a tool, a signal type or a product.
- The order. Ledger first when the area has none, retag first when it has one,
  because `claim-budget.mjs` needs both halves before it reports anything.
- The guard rule. A guard ships before the growth when it is already true and
  inside the change when it is not. QUIZ-166 sprang this trap on E16 and QUIZ-179
  avoided it on E17.
- The picker in two sittings. Declaring categories with `topicsPickable` off
  fails the QUIZ-162 server test, which is why `UNDER_CONVERSION` exists in
  `server/tests/drafted-topics.test.js`. An empty list is its resting state.
- The round size. E16 measured about 70 questions over 24 cells in one sitting,
  which is what sets a round rather than a target divided by a guess.

Use `writing-process-skills`. This is the third repeat, which is the bar the
project's stated goal sets for extracting one.

**This is not the conversion.** The skill is the deliverable, and no bank is
converted in this ticket.

**Value alone:** the next conversion is executed rather than re-derived. This
planning session had to read QUIZ-178 and QUIZ-187 back to recover the sequence,
which is the cost the skill removes.

**Acceptance Criteria:**
- A skill exists in `.claude/skills/` covering the conversion end to end
- It carries both line tests from `CONTEXT.md` and names the tool-decomposition trap
- It states the two orders and which starting state chooses each
- It carries the guard rule, the `UNDER_CONVERSION` two-sitting shape, and the measured round size
- `NOW.md` cites this id instead of describing the obligation
- No bank is converted by this ticket

---

### QUIZ-224 · The code quality ledger's validator note contradicts its own `Banks:` line
**Type:** Documentation | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** 2026-09-09. The note now states what is true: `Banks:` is
authoritative, `code_reviewer.ts` is on it, and it carries eight references.
QUIZ-067 widened the line and the note was never updated. The correction says so,
so a reader who remembers the old text can see it was replaced rather than
disputed. `validate-ledger.mjs` clean at L2, 42 claims.

**Discovered by:** planning E19 on 2026-09-09, reading `docs/research/practice/code_quality.md`

The `## Open gaps` section ends with a **Validator note** that states
`code_reviewer.ts` "is deliberately absent from the `Banks:` line above and so
cannot carry a reference".

The `Banks:` line reads
`domain/src/code_quality_questions/{code_reviewer,clean_coder,software_craftsperson,principal_engineer}.ts`,
and eight claim rows carry a `code_reviewer.ts#n` reference. QUIZ-067 widened the
line, the section above the note records that it did, and the note was never
updated.

A stale note that asserts the opposite of the file it describes is worse than no
note, because a later pass reads it as a rule.

**Fix:** rewrite the note to say what is true now, which is that `Banks:` is
authoritative and `countQuestions` in `validate-ledger.mjs` hard-excludes
`rookie.ts` only.

**Acceptance Criteria:**
- The note agrees with the `Banks:` line
- `validate-ledger.mjs` stays clean

---

### QUIZ-225 · Pay the three Common Mistakes the bank-conversion skill owes
**Type:** Documentation | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-09. Four entries, not three. The fourth is the
append-never-insert rule that QUIZ-226 guards, which was found while grilling E19
and belongs beside the other three rather than only in an epic body. `NOW.md`
drops all of it.

**Discovered by:** planning E19 on 2026-09-09, which needed all three and found them only in `NOW.md`

E18 proved `.claude/skills/converting-a-bank-to-categories/` and left three
lessons on the `NOW.md` radar instead of in the skill. `NOW.md` is ten lines and
is not where a lesson lives.

**The three entries:**

- Check answer form with `answer-length-stats.mjs` and not `short-form-stats.mjs`
  on a prose bank. QUIZ-209 found the observability answers guessable from their
  length after the wrong script reported clean.
- Keep every stem unique, because a `setup` does not disambiguate it and
  `generate-citations.mjs` resolves a reference by stem text.
- Aim the research from the ledger's `## Open gaps` when `claim-budget.mjs`
  cannot see it yet.

**Value alone:** E19 read all three out of `NOW.md` by hand. The fourth
conversion must read them out of the skill.

**Acceptance Criteria:**
- The three entries are in the skill's `## Common Mistakes`
- `NOW.md` drops the obligation and cites this id if anything remains

---

### QUIZ-226 · An inserted question silently reassigns every later citation in its file
**Type:** Bug | **Priority:** P1 | **Status:** ⬜ Not started

**Discovered by:** grilling E19 on 2026-09-09, tracing how 37 ledger references survive 360 new questions

A ledger reference is a positional index. `generate-citations.mjs:125` resolves it
as `stems[ref.index - 1]`, and `:128` fails **only** when the index runs off the
end of the array.

Insert one question above an existing reference and every later reference in that
file slides onto the wrong stem. The citation still resolves, so nothing errors,
no test goes red, and the generated file is rewritten with the wrong pairings. The
player sees an Evidence panel belonging to a different question.

`validate-citation-wiring.mjs` does not cover this. It checks only that an area
carrying references is listed in `ENABLED_AREAS`.

**Nothing has hit this yet, and that is discipline or luck rather than a guard.**
E16, E17 and E18 each added hundreds of questions to banks carrying references.
`docs/research/practice/README.md` states that the generator "fails if a reference
no longer resolves", which is true for an index past the end and false for every
index before it. That sentence is why the hazard was invisible.

**Fix:** pin each reference to its stem, not only to its index. Either record a
stem hash beside the reference in the ledger, or have the generator write a
lockfile it checks on the next run. A shift then fails loudly.

**Until it lands, E19 runs an append-only rule** and diffs the generated file each
round. That rule is written into the epic body and into QUIZ-218 through QUIZ-222.
The rule is a discipline and this ticket is the guard.

**Acceptance Criteria:**
- Moving an existing question within its tier file fails the generator or a test
- `docs/research/practice/README.md` states the real failure condition
- The four converted areas are checked once against their current references

---

### QUIZ-299 · Delete the unreachable lobby
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** filing QUIZ-298 on 2026-10-03

**Shipped:** 2026-10-03. `frontend/src/features/lobby/`,
`frontend/test/features/lobby/` and `frontend/test/support/lobby.ts` are
gone, with `HIDDEN_QUIZ_IDS`, `playableQuizzes`, `isNewlyReleased`,
`RECENTLY_RELEASED_DAYS`, `lastVisit`, `recordVisit` and `LAST_VISIT_KEY`.
`e2e/support/quiz-catalog.ts` no longer parses the registry for hidden ids.
`quizRegistry` keeps all 20 and now says in a comment why.

`frontend/CLAUDE.md`, `frontend/src/features/CLAUDE.md` and the
`adding-a-quiz` skill describe the track. `validate-quiz.mjs` dropped its
check on the deleted `GameLobby.test.ts` and gained one that warns when a
registered quiz is unplaced.

**It found six unplaced quizzes, not three.** QUIZ-300 was filed against
`folklore`, `frontend-specialisation` and `grade-the-claim`, the three that
were playable and on no branch. Deleting `HIDDEN_QUIZ_IDS` also deleted the
record that `mbti`, `work-style` and `leadership` are parked on purpose,
because their Likert scoring awards MMR for agreeing (QUIZ-108). That reason
now has nowhere to live in the code, which is the cost the grilling session
accepted on 2026-10-03. QUIZ-300 carries it.

730 frontend tests pass, down 72 with the lobby's own. Build clean. 35 e2e
tests pass and 1 skips.

QUIZ-298 stops rendering `GameLobby.vue`. The file, its four unit test files and
its helpers then describe a screen no player can reach, and a reader who trusts
the suite believes the lobby still ships.

`HIDDEN_QUIZ_IDS` and `playableQuizzes` go with it. They answered one question —
which cards does the lobby draw — and QUIZ-297 moved that question to the
tracks, where a quiz is reachable because a branch names it. A flag on the
registry now describes a screen rather than the domain.
`e2e/support/quiz-catalog.ts` parses `HIDDEN_QUIZ_IDS` out of the registry
source and throws when it is absent, so that parser goes in the same diff.

`isNewlyReleased` and `RECENTLY_RELEASED_DAYS` in `quiz-registry.ts`, and
`lastVisit` and `recordVisit` in `frontend/src/player-identity.ts`, exist for
the lobby's New badge and for nothing else.

Keep `quizRegistry` whole: `GameOver.vue` and `Statistics.vue` look a definition
up by `questionerType`, and QUIZ-297's unit test asserts that all 20 resolve.
Keep `playerId` and `TopicPicker.vue`, which `RoleTrack.vue` uses. Do not touch
`features/user-profile/`, which QUIZ-041 owns.

Four documents tell a reader that a new quiz appears on the lobby. A new quiz
now needs a branch on a track, so correct them in the same diff.

**Value alone:** the suite stops asserting a screen that does not ship, and the
instructions for adding a quiz stop pointing at a page that is gone.

**Acceptance Criteria:**
- `frontend/src/features/lobby/`, `frontend/test/features/lobby/` and
  `frontend/test/support/lobby.ts` are deleted
- `HIDDEN_QUIZ_IDS`, `playableQuizzes`, `isNewlyReleased`,
  `RECENTLY_RELEASED_DAYS`, `lastVisit` and `recordVisit` are deleted, and
  nothing imports them
- `e2e/support/quiz-catalog.ts` no longer parses the registry for hidden ids
- `quizRegistry`, `playerId`, `TopicPicker.vue` and `features/user-profile/` are
  untouched
- `frontend/CLAUDE.md`, `frontend/src/features/CLAUDE.md`,
  `frontend/src/quizzes/CLAUDE.md` and the `adding-a-quiz` skill describe the
  track, not the lobby
- Tests, build and linter pass in `frontend/`, and the Playwright suite passes

---

### QUIZ-301 · Two specs still wait on a question heading that can repeat
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** QUIZ-297 on 2026-10-03, when the shared helper failed this way

`waitForNextQuestion` in `e2e/support/candidate.ts` used to decide that a quiz
had moved on by comparing the level-3 question heading. Four questions in the
DSA bank read "Which structure fits?" and two read "Which algorithm fits?", so
a sitting that drew two of them in a row left the heading unchanged while the
quiz had in fact advanced. The wait then timed out and reported a working app
as broken. QUIZ-297 fixed the helper to compare the "Question N of M" counter.

Two specs make the same comparison inline and did not route through the
helper, so they carry the same flake:

- `e2e/double-click.spec.ts`, in the poll that lets the app settle after the
  two clicks
- `e2e/motion.spec.ts`, in the crossfade test that polls for the heading to
  change

Both pass today, because the draw is random and the collision is uncommon.
That is what makes it worth a ticket rather than a shrug: the failure arrives
on an unrelated change and reads as that change breaking the quiz.

The fix is to use the same counter the helper now uses. Exporting
`positionInSitting` from `candidate.ts` is the smaller half of it, and leaves
one place that knows how progress is read.

**Value alone:** a red e2e run means the app is broken, rather than meaning
the bank drew two questions with the same wording.

**Acceptance Criteria:**
- Neither spec decides that the quiz advanced by comparing question text
- `candidate.ts` is the only place that knows how the sitting's position is read
- The e2e suite passes

---

### QUIZ-304 · The landmark e2e test reads the page before it renders
**Type:** Bugfix | **Priority:** P3
**Discovered by:** QUIZ-302 on 2026-10-17. The test failed on the commit before
that change too.

`e2e/accessibility.spec.ts`, `landmark, skip link and nav semantics`, probes the
DOM right after `page.goto('/')` and waits for nothing. It finds no `<main>` and
no nav button:

```
-   "mains": 1,
-   "navIsButton": "BUTTON",
+   "mains": 0,
+   "navIsButton": undefined,
```

Two causes are possible, and the fix differs. If the track has not rendered yet,
the probe must wait for the `Backend Developer` heading, as `openTrack` does. If
QUIZ-298 removed the only nav button, the expectation is stale. Find out which
before changing either side.

**It is intermittent.** It failed twice during QUIZ-302 and passed in the
full run during QUIZ-303, with no change to the page between. That points at
the first cause, a probe that does not wait.

**What it costs.** The suite never runs green, so a real accessibility
regression reads the same as this one.

**Value alone:** the Playwright suite passes with no known failure.

**Acceptance Criteria:**
- The cause is named in the ticket
- The test waits for the track, or asserts what the page now renders
- The Playwright suite passes

---

### QUIZ-498 · The Staff Developer MMR test caps the gain below the highest Staff question
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the Part 2 readability pass on `domain/tests/game.test.ts`, on 2026-11-01, when its MMR ranges were checked against the banks.

The test "awards a Staff Developer question its higher MMR" (it was "should
handle Staff Developer (extreme) difficulty questions with higher MMR values")
asserts a gain of 350 to 385. `domain/src/dev_questions/staff_dev.ts` holds 167
questions from 350 to 400 MMR, and one of them is worth 400. The draw is
random, so about one run in 167 draws it and fails. **The cost:** a red domain
suite that is not a product failure, the same cost as QUIZ-490.

**Value alone:** the test asserts the range that the bank holds, and cannot
fail on a valid draw.

**Acceptance Criteria:**
- The upper bound comes from the bank, for example a `STAFF_MMR` constant
  beside `JUNIOR_MMR` and `MID_MMR` in `game.test.ts`, or the bank's own maximum
- The 400-MMR question is checked as intended, or the test says why it is not

---

### QUIZ-499 · Eighteen test bodies fail the checks that the test validator added on 2026-11-01
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the five new failure checks in
`.claude/skills/writing-tests/scripts/validate-tests.mjs` on 2026-11-01, and
the fix that makes the validator read an e2e test body at all.

**Shipped:** 2026-11-01, `444c243`, `44170ca`, `08662ca`, `bdfdabe`, `83fbef2`, `872655a` and `cede45e`. The session-store tests age a session on fake timers. Every e2e sleep is a wait on a request, the dialog, the focus or a gate. The leaving question block is read by a MutationObserver in `e2e/support/styles.ts`, so its assertion runs on every pass. The `??` hits and the GamePlay stub moved to `support/`. The validator reports 0 ambient-state, 0 fixed-sleep and 0 held-read findings.

The validator took the `{` of `async ({ page }) =>` as the test body, so it
never checked an e2e test. With the body read, it reports:

- 9 control-flow hits in e2e: `accessibility.spec.ts:127`, `contrast.spec.ts:29`,
  `double-click.spec.ts:32` and six in `motion.spec.ts`. `motion.spec.ts:25`
  is `if (leaving) expect(...)`, an assertion that can be skipped.
- 4 fixed sleeps: `accessibility.spec.ts:47`, `:83` and `:140`
  (`waitForTimeout`), and `double-click.spec.ts:70` (`setTimeout` in a route).
- 5 `Date.now()` calls in `server/tests/session-store.test.js`, with no fake
  timers.
- 3 `??` fallbacks, which QUIZ-501 made a failure on 2026-11-01.
  `e2e/motion.spec.ts:82` is `expect(a ?? b).toBeTruthy()`, which decides.
  `domain/tests/tiered-questioner.test.ts:249` and
  `frontend/test/features/gameplay/GamePlay.test.ts:265` drive.
- 1 fixed sleep in a helper, which QUIZ-505 made a warning:
  `page.waitForTimeout(400)` in `openHistory`, `e2e/accessibility.spec.ts:60`.
- 4 one-time reads held in a variable, which QUIZ-508 made a warning. Each
  reads once right after a `goto`, a keypress or a sleep, with no wait:
  `e2e/accessibility.spec.ts:66`, `:102`, `:111` and `:141`.

**The cost:** a sleep or an unread clock is a cause of flakiness
(software_testing-14 and -83, strong), and a skipped assertion passes when the
code is broken. QUIZ-490 and QUIZ-497 are flakes that already cost runs.

**Acceptance Criteria:**
- Each hit is classified as driving or deciding, as `writing-tests` step 2 says
- Each file is fixed one at a time, with the commands in `writing-tests`
- The validator reports 0 ambient-state and 0 fixed-sleep failures

---

### QUIZ-500 · Three frontend specs stub fetch and never unstub it
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the leak rule added to `validate-tests.mjs` on 2026-11-01.

**Shipped:** 2026-11-01, `e0abd19`. Each of the three specs calls `vi.unstubAllGlobals()` in an `afterEach`. The validator reports 0 leak failures.

`auth-session.test.ts:105` and `:117`, `features/game-over/Statistics.test.ts:163`
and `features/gameplay/GamePlay.test.ts:74` and `:263` call `vi.stubGlobal` with
no `vi.unstubAllGlobals()` in an `afterEach`. `Statistics.test.ts:65`, `:84`
and `:96` do the same through `mockFetchJson()` from `support/fetch-stubs`,
which the leak check sees since QUIZ-501. The comment in
`support/fetch-stubs.ts` says that every spec does. **The cost:** a later test
in the same file runs against the last stub, so its result depends on order.

**Acceptance Criteria:**
- Each file restores its globals in an `afterEach`
- `validate-tests.mjs` reports 0 leak failures
- The frontend suite passes

---

### QUIZ-501 · Four shapes pass the test validator that its rules mean to catch
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the e2e taxonomy for `validate-tests.mjs` on 2026-11-01.

**Shipped:** 2026-11-01, `6fc2c55` and `3875ea8`, merged in `55ed836`. All
four shapes are rules, with failing and passing cases in `e2e/01`, `e2e/04` and
`e2e/06`. `??` added 3 control-flow failures, filed in QUIZ-499, and 11 helper
warnings that drive. The support-helper leak added 3 failures in
`Statistics.test.ts`, filed in QUIZ-500. The `Math.random` assignment and the
spacing rule found 0 repo hits. The leak check follows one level of import.
233 validator tests pass.

- `expect(a ?? b)` hides which side held, as `||` does, and is not flagged.
- `Math.random = () => 0` counts as control of the draw, but nothing restores
  it, so it leaks as a stub does.
- Two test bodies that differ only in spacing inside parentheses, such as
  `scoreOf( answer )`, read as different.
- A fake, spy or stub set up inside a `support/` helper is not seen, because
  the leak check reads one file.

**The cost:** each one is a smell that the gate reports as clean.

**Acceptance Criteria:**
- Each shape is measured on the repo before it becomes a rule
- Each shape that becomes a rule gets a failing and a passing case in
  the family file in `.claude/skills/writing-tests/scripts/e2e/`

---

### QUIZ-502 · Six server specs set process.env inside a test and clean up at its end
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the `process.env` warning added to `validate-tests.mjs` on
2026-11-01.

**Shipped:** 2026-11-01, `cbc15b7`. The six specs set each value with `vi.stubEnv` and call `vi.unstubAllEnvs()` in an `afterEach`. The validator reports 0 `process.env` warnings.

The validator warns 22 times, all in `server/tests`: `auth.test.js` 8,
`claim.test.js` 6, and 2 each in `answered-questions`, `player-tier`,
`results-repository` and `session-snapshots`. `auth.test.js:205` sets
`AUTH0_DOMAIN` and deletes it at line 215, in the same body. **The cost:** a
failed assertion before the `delete` skips it, and every later test in the
file inherits the value, so one failure reads as several.

**Acceptance Criteria:**
- Each file sets the value with `vi.stubEnv` and calls `vi.unstubAllEnvs()` in
  an `afterEach`, or uses one module in `server/tests/support/`
- `validate-tests.mjs` reports 0 `process.env` warnings in `server/tests`
- The server suite passes

---

### QUIZ-503 · The test validator does not see a boolean collapsed by every, some or has
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a manual read of
`frontend/test/features/gameplay/GamePlay.test.ts` against the validator's
report, on 2026-11-01, after QUIZ-501.

**Shipped:** 2026-11-01, `ccd341f`, merged in `d334904`. A warning, not a failure: 24 hits across 17 files, and some are presence checks with no value to show. It covers `every`, `some`, `has`, `includes`, `startsWith`, `endsWith` and `Array.isArray`, and reads multi-line calls.

`GamePlay.test.ts:278` is `expect(buttons.every(b => b.disabled)).toBe(true)`.
A failure reports `expected false to be true`, and it does not say which button
was enabled. That is the reason that the folded-comparison check gives
(software_testing-100, moderate). But `foldedComparisons()` looks only for a
comparison operator, so it does not report this shape. A single-line grep
finds 17 hits across 14 files, in all three unit-test packages: `.every`,
`.some`, `.has`, `.includes` and `.startsWith` inside `expect(...)`, then
`toBe(true|false)`. Multi-line calls are not counted. The audit of ten test
files on 2026-11-01 found the same collapse in `expect(Array.isArray(x)).toBe(true)`:
5 hits, for example `server/tests/app.test.js:61` and
`server/tests/belief-audit.test.js:37`.

**The cost:** a red run gives no value to debug from, and the gate reports
the test as clean.

**Acceptance Criteria:**
- The shape is measured on the repo before it becomes a rule, multi-line
  calls included, and each hit is read for noise
- If it becomes a rule, it gets a failing and a passing case in
  `.claude/skills/writing-tests/scripts/e2e/02-assertion-checks-too-little.test.mjs`
- `writing-tests` names the matcher to use instead, for example
  `expect(buttons.filter(b => !b.disabled)).toEqual([])`

---

### QUIZ-504 · The test validator reads a for-loop counter as a variable reassigned inside a test
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the audit of ten high-smell test files against
`validate-tests.mjs` on 2026-11-01. Three of the ten agents reported it, and a
probe spec confirmed it.

**Shipped:** 2026-11-01, `120ecf0`, merged in `bf28f8c`. A `let` in a `for (` header is no longer reported. The info fell from 12 hits to 3, and the 3 are real.

The "variable reassigned inside a test" info fires on the counter of
`for (let draw = 0; draw < 3; draw++)`. That counter is loop state, not test
state, and the `for` already fails as control flow. 9 of the 12 repo-wide
info hits are loop counters, for example
`domain/tests/tiered-questioner.test.ts:393`, `domain/tests/statistics.test.ts:211`
and `server/tests/role-test-crediting.test.js:215`. **The cost:** with 3 real
hits in 12, a reader learns to skip the info, which defeats it.

**Acceptance Criteria:**
- A `let` declared in a `for (` header is not reported as reassigned
- A failing and a passing case in
  `.claude/skills/writing-tests/scripts/e2e/10-hard-to-read-or-change.test.mjs`
- The repo-wide info count drops to the 3 real hits

---

### QUIZ-505 · The test validator does not scan hook callbacks, or helpers for ambient state
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the audit of ten high-smell test files on 2026-11-01, from
`server/tests/app.test.js` and `server/tests/auth.test.js`. A probe spec
confirmed both halves.

**Shipped:** 2026-11-01, `120ecf0`, merged in `bf28f8c`. Control flow in a hook is a warning, with 1 hit (`server/tests/app.test.js:533`). An `if` whose whole statement is one `delete` is exempt, which removes 5 `process.env` restores. Ambient state and fixed sleeps in a helper are warnings: 0 and 1 hits. The sleep is `e2e/accessibility.spec.ts:60`, filed in QUIZ-499.

- **Hooks.** `checkFile()` scans test bodies and named helpers. An inline
  `beforeEach` or `afterEach` callback is neither, so an `if` or a `for` in it
  is never reported. The agent counted 6 hooks with control flow, for example
  `server/tests/app.test.js:528` and `:536`, and
  `server/tests/answered-questions.test.js:25`.
- **Helpers.** A module-level helper is checked for control flow only. The
  ambient-state and fixed-sleep checks run on test bodies, so
  `const stamp = () => Date.now()` called from a test passes. There are 0
  hits today, so this half only guards new code.

**The cost:** a setup that branches decides what every test in the file runs
against, and the gate reports it as clean.

**Acceptance Criteria:**
- Each half is measured on the repo before it becomes a rule
- Control flow in a hook is a warning, as in a helper, unless a measurement
  shows that a failure is better
- Each rule gets a failing and a passing case in its family file in
  `.claude/skills/writing-tests/scripts/e2e/`

---

### QUIZ-506 · Three weak-assertion shapes pass the test validator
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the audit of ten high-smell test files on 2026-11-01, from
`frontend/test/features/game-over/Statistics.test.ts`,
`server/tests/app.test.js`, `domain/tests/statistics.test.ts` and
`domain/tests/tiered-questioner.test.ts`.

**Shipped:** 2026-11-01, `ccd341f`, merged in `d334904`. `.not.toBeNull()` and `.not.toBeUndefined()` (6 hits) and a sign-only `toBeGreaterThan(0)` or `toBeLessThan(0)` (11 hits) are weak-assertion warnings. `exists()` with `toBe(true|false)` was measured and rejected: 55 hits, and most check which component a page renders, where no stronger matcher exists.

`WEAK_ASSERTIONS` lists six shapes. These three pass for almost any value and
are not in it:

- `expect(wrapper.find('#x').exists()).toBe(true|false)`: 59 hits, 13 of them
  in `Statistics.test.ts`.
- `.not.toBeNull()` and `.not.toBeUndefined()`: 6 hits, for example
  `server/tests/app.test.js:139` and `domain/tests/game.test.ts:499`.
- `toBeGreaterThan(0)` or `toBeLessThan(0)` on a value that is not a length: 12
  hits. `domain/tests/statistics.test.ts:239` asserts `toBeLessThan(0)` where
  the test knows the value is -500.

**The cost:** the gate counts weak assertions so that a reader looks at each
one. A shape outside the list is never looked at.

**Acceptance Criteria:**
- Each shape is measured and read for noise before it joins the list
- Each shape that joins gets a warning case and a passing case in
  `.claude/skills/writing-tests/scripts/e2e/02-assertion-checks-too-little.test.mjs`
- `writing-tests` lists the new shapes beside the existing six

---

### QUIZ-507 · The leak check does not follow a helper loaded with await import()
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the audit of `server/tests/role-test-crediting.test.js` on
2026-11-01. A probe spec confirmed it.

**Shipped:** 2026-11-01, `ef93af3`, merged in `9316119`. A relative `await import()` is followed like a static import, including `{ a: b }` renames. The 7 dynamic imports add no leak.

QUIZ-501 made the leak check follow a spec's relative imports one level. The
importer reads only a static `import { … } from '…'`. A helper loaded inside a
test with `const { sitRoleTest } = await import('./support/sittings.js')` is
not read, so a stub that it sets up and never restores is not seen. There are
7 dynamic imports in the test folders, for example
`frontend/test/auth-session.test.ts:104`, `server/tests/auth.test.js:204` and
`server/tests/role-test-crediting.test.js:207`. None of the helpers leaks today.

**The cost:** the support-helper rule from QUIZ-501 has a way around it that
the repo already uses.

**Acceptance Criteria:**
- A relative `await import()` is followed like a static import
- A failing and a passing case in
  `.claude/skills/writing-tests/scripts/e2e/04-fake-left-in-place.test.mjs`
- The repo-wide leak count is measured before and after

---

### QUIZ-508 · Two e2e shapes read the page once and escape the validator
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the audit of `e2e/motion.spec.ts` and
`e2e/double-click.spec.ts` on 2026-11-01. A probe spec confirmed both.

**Shipped:** 2026-11-01, `ef93af3`, merged in `9316119`. A one-time read held in a variable and then asserted is a warning, not a failure: 7 hits, and about 3 follow a helper that waits. `evaluate`, `allTextContents` and `boundingBox` joined the one-time reads. `console` output in a test is a warning, 7 hits. `toPass` and `toBeOK` joined the web-first matchers.

- **A read held in a variable.** The one-time-read check looks only inside
  `expect(…)`. `const steps = await page.evaluate(…)` and then
  `expect(steps).toHaveLength(3)` read the page once and race the render, as
  `expect(await ….count())` does. The method list also omits `evaluate`,
  `allTextContents` and `boundingBox`. The agent found at least 11 candidates,
  for example `e2e/accessibility.spec.ts:66` and `e2e/motion.spec.ts:73`.
- **A probe that is only logged.** `console.log('MOTION_SAFE_GATED ' + reduced)`
  at `e2e/motion.spec.ts:66` computes a value and asserts nothing about it.
  The test still asserts elsewhere, so "every test asserts" passes. There are 9
  `console.log` lines in test bodies, all in `e2e/motion.spec.ts` and
  `e2e/accessibility.spec.ts`.

**The cost:** e2e reads that do not wait are the main cause of flakes here
(software_testing-14, strong), and a logged probe looks like a check.

**Acceptance Criteria:**
- Each shape is measured on the repo before it becomes a rule
- Each rule gets a failing and a passing case in
  `.claude/skills/writing-tests/scripts/e2e/09-assertion-runs-too-early.test.mjs`
  or the family file that fits
- `toPass` joins the web-first matchers, so an unawaited one fails

---

### QUIZ-509 · Four tests pass without checking what their titles claim
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the audit of ten high-smell test files on 2026-11-01. No
validator rule can see these, and each was confirmed by reading the code.

**Shipped:** 2026-11-01, three of the four.
- `584f918` exports `quizDefinitionFor()` from `quiz-registry.ts`. The three
  views and the test now call that one lookup.
- `ef99978` asserts the colour class of each performance band on its chip.
- `7543cd2` presses an answer option and polls its computed `scale`: `0.97`,
  then `none` under reduced motion.

Each new assertion failed when its source was changed on purpose. The
`app.test.js:99` test asserts what its title says. Its real defect is an
answer key that the test does not control, so it moved to QUIZ-510.

- `frontend/test/quiz-registry/resolves-its-own-views.test.ts:19-45`. The tests
  "finds itself by its own questionerType" and "falls back to the developer
  quiz" call a local copy of the registry lookup, not the lookup that the
  views use. If a view changes its key or its fallback, both stay green.
- `frontend/test/features/game-over/Statistics.test.ts:413-439`. Four tests
  titled "applies performance-… class" assert only that the chip exists. They
  pass for any percentage and any class.
- `e2e/motion.spec.ts:62-66`. The reduced-motion half computes `reduced` and
  only logs it, so the test asserts nothing about reduced motion.
- `server/tests/app.test.js:99`.
  `expect([true, false, 'partial']).toContain(body.correctAnswer)` passes for
  every value that the endpoint can return.

**The cost:** each test reads as coverage of a behavior that nothing checks.

**Acceptance Criteria:**
- Each test is fixed one file at a time, with the `writing-tests` process
- Each test asserts the behavior in its title, or the title is changed to
  what it asserts
- A fix that turns a test red is read before the code or the test changes

---

### QUIZ-510 · Four suites depend on inputs that the code under test reads and the test does not control
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the audit of ten high-smell test files on 2026-11-01. The
validator scans only test text, so it cannot see an input that `src/` reads.

**Shipped:** 2026-11-01, `444c243`, `44170ca`, `41cce96` and `07dc19b`. The tiered and role-sitting tests spy on `Math.random` with `seededRandom()` from `support/random`, so each draw repeats. The default-TTL tests stub `SESSION_TTL_MS` unset. `app.test.js` fixes the draw at 0 and asserts `true` for the right answer and `false` for a wrong one.

- `domain/tests/tiered-questioner.test.ts:393` and `:427` draw 20 to 40 times
  through `Math.random` at `domain/src/questioners/tiered-questioner.ts:130`,
  `:138` and `:189`, with no spy or seed. The agent estimates that the test at
  line 398 misses a tier about once in 10,000 runs.
- `server/tests/session-store.test.js:47` and `:55` build a `SessionStore` with
  no `ttl`. The constructor at `server/src/session-store.js:11` then reads
  `process.env.SESSION_TTL_MS`, so a set variable changes what the tests mean.
- `server/tests/role-test-crediting.test.js:88` asserts that exactly 10
  branches are touched, after a server-side random draw that the file does
  not seed.
- `server/tests/app.test.js:99` asserts
  `expect([true, false, 'partial']).toContain(body.correctAnswer)`, because no
  server test knows which answer is correct. Moved from QUIZ-509 on
  2026-11-01. The fix needs a draw with a known key, so the test can assert
  `true` for a right answer and `false` for a wrong one.

**The cost:** a rare red run that is not a product failure, the same cost as
QUIZ-490 and QUIZ-498.

**Acceptance Criteria:**
- Each test controls the input: a spy on `Math.random` restored in
  `afterEach`, an explicit `ttl`, or a seeded draw
- Each file is fixed one at a time, and its suite passes

---

### QUIZ-511 · The root ESLint config does not load, so only the domain is linted
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the lint step of QUIZ-509 on 2026-11-01.

`npx eslint <file>` from the repo root fails with
`Cannot find package '@eslint/eslintrc' imported from …/eslint.config.js`.
The root `eslint.config.js` imports `FlatCompat` from that package, and no
`package.json` installs it. Only `domain` has a `lint` script, so the frontend,
the server and the e2e specs are never linted. **The cost:** the lint step that
`CLAUDE.md` asks for after every task covers one package of four.

**Acceptance Criteria:**
- `npx eslint` runs from the root, or each package carries its own config
- A `lint` script exists for each package, or one root script covers them
- The first run's errors are filed or fixed, and its warnings are counted

### QUIZ-512 · No route test reaches the null progress of a branch with no bank
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the control-flow fixes of the validator failures on 2026-11-02.

`server/tests/track-rating.test.js` "carries no progress for a branch with no
bank" filters the unbuilt branches and asserts on each one. Since QUIZ-127 every
branch of the served track has a bank, so the list is empty and the test asserts
nothing. The null at `server/src/app.js:554`, and the null rating above it, run
in no route test. **The cost:** a change that sends progress for an unbuilt
branch passes the suite.

**Acceptance Criteria:**
- A route test serves a track with one unbuilt branch, for example through an
  injected track list
- That test asserts `progress` and `rating` are `null` for the unbuilt branch
- The vacuous test and its comment are removed

### QUIZ-513 · Two "not asked again" tests compare questions by reference and never fail
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the weak-assertion fixes on 2026-11-02.

**Shipped:** 2026-11-02, `b293c04`. The test claim was out of date: a wrong answer comes back by design (QUIZ-079). Both tests now fix the draw at 0, answer `RIGHT_ON_A_ZERO_DRAW` from `server/tests/support/sittings.js`, assert that all ten answers were right, and compare stems with `stemsOf`. Each one fails when the second sitting uses another player. The fix also made the two "not blank" checks in `role-test-crediting.test.js` read stems, not 7-item arrays.

`server/tests/returning-player.test.js` "is not asked a question they have
already answered" and `server/tests/role-test-crediting.test.js` "is not asked
a question they already answered" filter the second sitting's questions with
`first.asked.includes(...)`. Each entry is a freshly parsed array or object, so
`includes` compares references and the result is always `[]`. Compared by stem
text, both fail: `expected [ 'What does alt supply?', …(2) ] to deeply equal []`.

**The cost:** the claim has had no test. Either the claim is out of date, because
QUIZ-079 requeues a wrongly answered question and answer 1 is usually wrong, or
the requeue reaches questions it must not. Decide which before the fix.

**Acceptance Criteria:**
- Both tests compare stems, not references
- The draw is fixed, so the test knows which answers were right
- Each test title states the behavior it checks: a right answer is not asked
  again, or a wrong one is requeued

### QUIZ-514 · The double-click e2e test never runs its likert case
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the warning fixes in `e2e/double-click.spec.ts` on 2026-11-02.

`oneOfEachStyle` looks for one track branch per answer style. No branch on a
served track resolves to a likert quiz, so the loop builds only the developer
test. **The cost:** the second click on the 99-item work-style survey, the case
the file header names as the worst, is not tested in a browser.

**Acceptance Criteria:**
- The likert case runs, through a track branch or a direct start
- Or the header and the loop say that only multiple choice is covered

### QUIZ-515 · The test validator misses two shapes that make an assertion vacuous
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the warning fixes on 2026-11-02, after the validator reported
0 warnings.

**Shipped:** 2026-11-02, `bcf0af9`. The collapsed-boolean and folded-comparison checks read chai `.to.eq`, `.to.equal` and `.to.be.true`/`false`, with five new validator cases. The by-reference `includes` is a Common Mistakes entry in `writing-tests`, since a regex cannot tell objects from strings. The repo run found 6 collapsed booleans, all in `domain/tests/game.test.ts`, recorded in the skill baseline. They stay as warnings.

- A chai boolean, `expect(messages.some(…)).to.eq(true)`, in
  `domain/tests/game.test.ts`. The validator flags `.some` and `.every` only
  before a Vitest matcher.
- A by-reference `includes` on parsed JSON, the QUIZ-513 shape.

**The cost:** "0 warnings" reads as "every test checks a value", and both shapes
pass when the system is broken.

**Acceptance Criteria:**
- The validator reports a `.some`, `.every` or `.has` folded into a chai `eq(true)`
- `writing-tests` names the by-reference `includes` under Common Mistakes, or the
  validator reports it
- The validator runs on the repo and the counts go into the skill's baseline

### QUIZ-516 · Thirteen assertions read the expected value from a name, six of them from the code under test
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the literal-expected-value check added to `validate-tests.mjs`
on 2026-11-02 (`dd2f776`). The validator exits 1 until this ticket is done.

**Shipped:** 2026-11-02, `e73c205`. All 13 expected values are literals, with the source line in a comment where the value needs one. The factor-label test fixes the draw at 0, so its first factor is `communication`. `SITTING` and `DEV_ORIGIN` stay where they are inputs. The validator exits 0 with no warnings.

Failures, where a wrong constant in `src` still passes:
- `server/tests/drafted-topics.test.js:48` and `:77`: `MAX_DRAFTED_TAGS` from
  `player-questioner.js`, which is 2
- `domain/tests/branch-rating.test.ts:44` and `:95`: `UNPLAYED` from `branch-rating.ts`
- `domain/tests/work-style-questioner.test.ts:196` and `:205`:
  `WORK_STYLE_FACTOR_LABELS` from `work-style-question.ts`

Warnings, where a local name hides the value:
- `domain/tests/work-style-questioner.test.ts:19`, `:20`, `:65`, `:107` and
  `:121`: `SITTING`, which is 99
- `server/tests/app.test.js:516` and `:520`: `DEV_ORIGIN`

**Acceptance Criteria:**
- Each expected value is a literal, with its source line in a comment where the
  value needs a reason
- `SITTING` stays where it is an input, for example in `WINDOWS = SITTING / FACTORS`
- `node .claude/skills/writing-tests/scripts/validate-tests.mjs` exits 0

### QUIZ-517 · Three domain tests check two behaviors each
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** a count of assert-act-assert tests on 2026-11-02, for the
`one-behavior-per-test.md` heuristic in `writing-tests`. The count found 19 of
1,126 unit tests. 16 were guards, sequences or false hits.

- `domain/tests/mbti-questioner.test.ts:25`: four guesses in one test.
- `domain/tests/tiered-questioner.test.ts:161`: climbing and falling, on two
  questioners.
- `domain/tests/work-style-questioner.test.ts:70`: the answer count and the
  padded display. This one is weak, because both facts say "five choices".

**The cost:** in the MBTI test, a failure on guess 1 stops the test and hides
guesses 2 and 3.

**Acceptance Criteria:**
- The MBTI guesses are one test each, parameterized outside the test body
- Climbing and falling are two tests
- The work-style case is split, or a comment says why it is one behavior

### QUIZ-518 · `sitQuestions` keeps going after a refused start
**Type:** Tech Debt | **Priority:** P2
**Discovered by:** the first `writing-test-heuristics` run, on the `helper`
section, on 2026-11-02.

Before `be5a2f5`, two setup helpers held `if (!body.gameInstanceMade) return body;`.
A refused start returned quietly. `be5a2f5` moved the loop into
`server/tests/support/sittings.js` `sitQuestions`, which does not check the
start at all. A refused start sends `count` requests with
`session_id=undefined`. This is from reading the code. No run of a refused
start confirms it.

**The cost:** a test that asserts an absence passes with no setup. Two use
`sitQuestions` today: `server/tests/role-test-crediting.test.js:58` and
`server/tests/returning-player.test.js:97`. The run's subagent named seven
tests of this kind before `be5a2f5`.

**Acceptance Criteria:**
- A test shows what `sitQuestions` does after a refused start
- `sitQuestions` fails on a refused start, or each absence test asserts the start

### QUIZ-519 · The test validator does not scan `support/`, and `writing-tests` says it does
**Type:** Tech Debt | **Priority:** P2
**Discovered by:** the first `writing-test-heuristics` run, on the `helper`
section, on 2026-11-02.

The validator reads `*.test` and `*.spec` files only. The CLI case "passes when
the helper lives in support/, which is not a spec file" in
`01-assertion-does-not-run.test.mjs:180` fixes that behavior.
`writing-tests/SKILL.md:474` says the reverse: "The validator warns on control
flow in helpers wherever they live". The `support/` modules, scanned as specs,
give 71 `helper` hits in 16 files.

**The cost:** the warning fixes on 2026-11-02 moved 34 hits into `support/`,
and the report read 0. A cleared warning there reads as a fixed one.

**Acceptance Criteria:**
- `writing-tests/SKILL.md` and the CLI cases agree on whether `support/` is scanned
- If `support/` is scanned, the 71 hits are counted in the skill's baseline

### QUIZ-520 · The test validator reports one branch once for each nested helper
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the first `writing-test-heuristics` run, on the `helper`
section, on 2026-11-02.

In `e2e/contrast.spec.ts` before `bdfdabe`, one ternary at line 14 sat inside
helpers at lines 9, 11 and 12. The `helper` warning listed it three times.

**The cost:** the hit count overstates the work. A count of 34 hits held 2
duplicates.

**Acceptance Criteria:**
- A branch inside nested helpers is reported once, with a CLI case

### QUIZ-521 · The `hookFlow` warn case shows a machine-dependent setup, not a branch that decides
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the second `writing-test-heuristics` run, on the `hookFlow`
section, on 2026-11-02.

The CLI case at
`.claude/skills/writing-tests/scripts/e2e/01-assertion-does-not-run.test.mjs:200`
warns on `if (process.env.CI) store.seed(fixtures);` in a `beforeEach`, with
`expect(store.size).toBe(3)`. Off CI the test fails, so the branch does not
let it pass quietly. Its fault is a setup that depends on the machine, which
is the `environment` judgment.

**The cost:** the example that defines the section teaches the wrong question.
`references/control-flow-in-a-helper.md` decides `hookFlow` hits by whether a
test still passes on the other path.

**Acceptance Criteria:**
- The warn case shows a hook branch that lets a test pass with less, or its
  title names the machine dependence

### QUIZ-522 · The CORS test sends the origin that it expects back
**Type:** Tech Debt | **Priority:** P2
**Discovered by:** the `namedLiteral` heuristic run on 2026-11-02.

`allowedOrigin()` in `server/tests/app.test.js:484-492` sends
`origin: DEV_ORIGIN`, and the dev tests expect that same origin back. If
`server/src/app.js:41` becomes `origin: true`, `@fastify/cors` reflects any
origin, and both tests still pass. The run checked this with a scratch mutant
against `server/node_modules`, not with the repo suite. `e73c205` (QUIZ-516)
made the expected side a literal and kept the input.

**The cost:** CORS can open to every origin with no failing test.

**Acceptance Criteria:**
- A test sends an origin other than the dev origin and asserts that it is not
  allowed

### QUIZ-523 · Two claim tests pass with or without the tenant that they stub
**Type:** Tech Debt | **Priority:** P2
**Discovered by:** the `environment` heuristic run on 2026-11-02.

`server/tests/claim.test.js:164` "refuses a caller whose token does not
verify" and `:202` "refuses a token that does not verify" stub a tenant and
assert 401. With the tenant, a bad token gets 401 from `identity.refused`
(`server/src/app.js:398`). Without it, the request gets 401 from
`!tokens.configured` (`:405`). QUIZ-502's cost statement does not cover this.

**The cost:** the token check can break, and both tests stay green.

**Acceptance Criteria:**
- Each test fails when the stub is removed, for example by asserting what
  only a configured tenant returns

### QUIZ-524 · No server test drives `DELETE /api/me` to success
**Type:** Tech Debt | **Priority:** P2
**Discovered by:** the `longTest` heuristic run on 2026-11-02.

`server/tests/claim.test.js:216` calls three `forget` methods itself (the
`Promise.all` at `:226`). The route also calls `progress.forget`
(`server/src/app.js:449`, added in `33059f4`), and the test does not. This is
a copy of the wiring, not a check of it (`wiring-not-a-copy.md`).

**The cost:** if the route drops a `forget`, no server test fails, and a
deleted account keeps its data.

**Acceptance Criteria:**
- A test calls `DELETE /api/me` and asserts that each store forgets the player

### QUIZ-525 · The motion e2e test runs the whole game twice for two behaviors
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the `longTest` heuristic run on 2026-11-02.

`e2e/motion.spec.ts:60` checks the staged entry, then reloads and replays the
game for reduced motion (`:73-77`). It is now 19 lines, so the long-body
warning does not see it.

**The cost:** a failure in the first half hides the reduced-motion half, and
the setup runs twice.

**Acceptance Criteria:**
- Staged entry and reduced motion are two tests

### QUIZ-526 · Two MMR tests in `game.test.ts` pass with wrong gains
**Type:** Tech Debt | **Priority:** P2
**Discovered by:** the `longTest` heuristic run on 2026-11-02.

- `domain/tests/game.test.ts:305-322`: `midGain` is one Junior answer plus
  one Mid answer, compared with one Junior answer. A flat 50 MMR a question
  passes.
- `:324-336`: the ranges overlap. If the code drops one Junior answer, the
  gain is 185 to 245, and the assert allows 225 to 305.

**The cost:** MMR by difficulty can break with no failing test.

**Acceptance Criteria:**
- Each test compares windows that a wrong rule cannot satisfy, with a fixed draw

### QUIZ-527 · The leadership "never runs out" test misses blank stems
**Type:** Tech Debt | **Priority:** P2
**Discovered by:** the `weak` heuristic run on 2026-11-02.

`domain/tests/leadership-questioner.test.ts:15` reads the categories.
`displayQuestionAndAnswers` sets `currentPole` before its empty-pool return
(`domain/src/leadership-questioner.ts:117-122`), so a dry pool still gives a
category. The stems can go blank and the test still passes.

**The cost:** a sitting can run out of questions with no failing test.

**Acceptance Criteria:**
- The test asserts on the stems that it draws, not only the categories

### QUIZ-528 · The quiz descriptions break the one-sentence rule of QUIZ-121
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the `weak` heuristic run on 2026-11-02.

QUIZ-121 asks for one sentence, and its Shipped note says that the test checks
one sentence. The leadership, MBTI and work-style descriptions have two ("…
There is no score and no right answer."). `e1230e1` retitled
`frontend/test/quiz-registry/description.test.ts:13` to "ends as a sentence".

**The cost:** the ticket and the data disagree, and no test decides which is
right.

**Acceptance Criteria:**
- Either the rule allows the caveat sentence and QUIZ-121 says so, or the three
  descriptions become one sentence and the test checks it

### QUIZ-529 · The test validator misses shapes that the heuristic runs found
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the thirteen heuristic runs on 2026-11-02.

Each gap lets a fix clear a warning and keep the weakness:

- `weak`: `toBeTypeOf`, `expect.any(String)`, `expect.stringMatching(/./)` and
  `not.toHaveLength(0)` are not flagged. Fixes used them at
  `server/tests/belief-audit.test.js:45-50` and
  `domain/tests/tiered-questioner.test.ts:451`. `toBeTruthy` on a collapsed
  boolean is reported twice.
- `copied`: `duplicatedHelpers` misses a copy in `function` and arrow form, and
  a copy that differs only in types. The `sameNameHelpers` comment at
  `validate-tests.mjs:828-834` cites a `sit` pair that no longer exists.
- `held`: `HELD_READ` misses a derived name (`e2e/motion.spec.ts:14`, `:36`),
  and the exemption accepts an awaited `expect` on a different element.
- `network`: `NETWORK_CONTROLLED` matches `vi.mock(` or `msw` in a comment,
  and `fetch(URL)` with a const passes.
- `helperAmbient`: `${Date.now()}` in a template literal is not seen. It is
  live at `server/tests/drafted-topics.test.js:135`, `:146` and `:155`.
- `namedLiteral`: `LITERAL_CONST` reads only a `const` in column 0.
- `longTest`: the 20-line count includes blank and comment lines. 10 of 11
  past hits had 20 code lines or fewer.
- `mockedOwn`: the message says "domain code" for a Vue component
  (`validate-tests.mjs:564`, `:670-674`).

**Acceptance Criteria:**
- Each shape has a CLI case, and either a check or a line in `writing-tests`
  that says why it stays unchecked

### QUIZ-530 · `writing-tests` cites claims that do not say what its prose says
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the `longTest` and `shared` heuristic runs on 2026-11-02.

- `writing-tests/SKILL.md:344` cites software_testing-19 for long test bodies.
  The claim measures execution time, not body lines.
- `SKILL.md:341` cites software_testing-15 for shared state.
- The third `shared` warn case, `total = add(0, 1)`, does not depend on test
  order.

**The cost:** an Invariant backed by a claim that does not say it reads as
graded evidence, and it is not.

**Acceptance Criteria:**
- Each citation matches its claim, or the line names no claim

### QUIZ-531 · Five test weaknesses that the heuristic runs read and did not run
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the `helperSleep`, `longTest`, `weak` and `environment`
heuristic runs on 2026-11-02. Each is from reading the code. No run confirms
it.

- `e2e/accessibility.spec.ts:89-96` passes on any click failure.
- `e2e/support/candidate.ts:147`: `.catch(() => {})` hides a second click that
  does not land. With `force: true`, Playwright skips the enabled check.
- `server/tests/claim.test.js:92` "keeps the answer the account already had"
  checks only that `wrongKeysFor(account)` is empty.
- `server/tests/claim.test.js:179` depends on the machine's `AUTH0_*` values
  since `unstubAllEnvs()` restores them.
- `server/tests/app.test.js:465-561`: `buildAppWithNodeEnv` stores the string
  `"undefined"` when `NODE_ENV` was unset.

**Acceptance Criteria:**
- Each item is confirmed with a run and filed or fixed, or closed as not a
  defect

### QUIZ-532 · `writing-tests` still reads as a Vitest skill in a Jest codebase
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** 2026-11-02, in `$HOME/.claude/skills` commits `30a8ed0` and
`5d9fe6a`. SKILL.md names the Jest and sinon forms, a run command for each
runner, and the `advanceTimersByTimeAsync` fix. Step 2 runs
`validate-heuristics.mjs` for each section's question, and covers code under
test in the test file. A second fresh read, on
`test/cache/refreshAheadCache.test.js`, found none of these gaps. It found that
step 2 gave no class for a failure, and `5d9fe6a` fixed that.
**Discovered by:** the proof run of the portable `writing-tests` on
`cacheing-strategies` (Jest 30, CommonJS, no overlay) on 2026-11-02. A fresh
subagent followed `$HOME/.claude/skills/writing-tests/SKILL.md` on
`test/cache/cacheAside.test.js`. The validator found all 31 test files and
read the Jest forms. The prose is where the run stalled.

- **Vitest-only prose.** SKILL.md:218-221 (restore), :241 (`vi.stubEnv`),
  :253 (`vi.mock`), :278 (`vi.useFakeTimers`) and :381 (`vitest run`). The
  validator already accepts `jest.replaceProperty`, `jest.mock` and
  `jest.useFakeTimers`. The prose does not name them.
- **Fake timers with an awaited timer.** Under fake timers, `await` on a real
  `setTimeout` hangs unless the test calls `advanceTimersByTimeAsync`. The fix
  table does not say so.
- **Step 2 offers only "driving or deciding".** It points only to
  `control-flow-in-a-helper.md`. The subagent found
  `an-assert-that-can-fail.md` by grep. Step 2 has no map from a section key
  to its heuristic file.
- **Inline control flow that is the code under test.** `cacheAside.test.js`
  writes the cache-aside logic in the test file, because `src` holds only a
  `Map` wrapper. No class covers it, and "move it into a helper" fixes
  nothing.
- **`support/` stated as a fact.** SKILL.md:346 says that each test root has
  one `support/` folder. This repository has none. The prose does not say to
  make it with the first shared helper.
- **Seam table against step 2.** SKILL.md:68-69 says that this skill reports
  hits and the heuristics skill classifies them. Step 2 classifies.
- **`has()` as a collapsed boolean.** In a cache, `has()` is the API under
  test. 3 of the 5 `weak` hits in the file were false hits of this kind.

**Acceptance Criteria:**
- The SKILL.md prose names the Jest form beside each Vitest form
- Step 2 sends each section key to its heuristic file
- A second run on a Jest codebase, by a fresh reader, records no gap of these
  kinds

### QUIZ-533 · The test validator does not read assert-style asserts or hook sleeps
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** 2026-11-02, in `$HOME/.claude/skills` commit `7001eb9`. 13 new
CLI cases in families 02, 03 and 05, and 342 tests pass. The checks read
chai `assert` and `node:assert` under any name that ends in `assert` or
`Assert`, and a hook is read as a helper for clock reads and sleeps. The
"every test asserts" check also counts `nodeAssert`, which was a false
failure before. `JavascriptKata` reports its 38 hook sleeps.
`trivia-dota-2` and `cacheing-strategies` report what they did before.
**Discovered by:** the proof run of the portable `writing-tests` on
`JavascriptKata` (Mocha, chai `assert`, TypeScript) on 2026-11-02. The
validator read the right 39 files and reported 0 hits at every level. Then a
scratch spec, written outside that repository, showed what the 0 hides.

- **A fixed sleep in a hook.** `beforeEach(function (done) { return
  setTimeout(() => done(), delay); })` is in 38 specs there, and nothing
  reports it. The hook scan reads control flow only.
- **Weak chai `assert` forms.** `assert.isOk`, `assert.exists`,
  `assert.isNotNull` and `assert.isArray` give no `weak` hit.
- **A collapsed boolean in assert style.** `assert.isTrue(list.includes(1))`
  gives no hit. `collapsedBooleans` reads `expect(` only.
- **A folded comparison in assert style.** `assert.isTrue(a === b)`,
  `assert.equal(a < b, true)` and `nodeAssert.ok(a < b)` give no hit. Only a
  bare `assert(a < b)` fails.
- **A weak `node:assert` form.** `nodeAssert.ok(a)` gives no hit.
- **An imported constant as the expected value.** `assert.equal(count(),
  MAX_UNITS)` gives no hit. `expect(count()).to.equal(MAX_UNITS)` fails.

A 0 in an assert-style suite proves little until these are read. The probe
files are in this session's scratchpad, and each item is one CLI case.

**Acceptance Criteria:**
- Each shape above has a failing case in its family file in
  `$HOME/.claude/skills/writing-tests/scripts/e2e/`, and passes it
- The run on `JavascriptKata` reports the 38 hook sleeps

### QUIZ-534 · `writing-tests` says nothing about hooks or a suite that runs built output
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** 2026-11-02, in `$HOME/.claude/skills` commits `7001eb9` and
`4ca173c`. The Invariants read a hook as a helper, and say when a repeated
hook is a copy. "Running one file" gives the built path of a spec. Step 1 says
that a file with no hits still needs a read. A fresh read of
`test/folder_1/test_kata_11.spec.ts` found none of these gaps. It found that a
"none yet" sleep had no class and that the example dropped a subfolder, and
`4ca173c` fixed both.
**Discovered by:** a fresh subagent that followed `writing-tests` on
`JavascriptKata/test/folder_2/test_kata_3.spec.ts` on 2026-11-02, in the same
run as QUIZ-533.

- **A sleep in a hook.** "No fixed sleep" covers a test body and a helper.
  It does not say what a sleep in a `beforeEach` is.
- **A copied hook.** The copy rule covers named helpers and test bodies. The
  same anonymous `beforeEach` is in 19 specs, and the skill does not say if
  that counts.
- **The run command for built output.** The skill gives `npx mocha <file>`.
  There, the specs import `.js` paths that exist only under `dist/`. "Build
  first" does not say to run the built file:
  `npx mocha dist/test/folder_2/test_kata_3.spec.js`.
- **Assert style in the prose.** The weak, collapsed and literal rules give
  `expect` examples only. The reader of an assert-style suite does not know
  that a 0 can be a blind spot.

**Acceptance Criteria:**
- The Invariants say what a hook may hold: control flow, sleeps and copies
- "Running one file" covers a suite that runs its built output
- A fresh reader on an assert-style Mocha file records no gap of these kinds

### QUIZ-535 · `writing-tests` has no rule for loose equality or an expected value computed per row
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** 2026-11-02, in `$HOME/.claude/skills` commit `c0d1465`.
- **Computed expected value: a counted check.** The new `computed` warning has
  6 CLI cases, and 348 tests pass. In three suites it found 35 hits, and 29
  copied a formula. SKILL.md gives the deciding question and a parameter-row
  example.
- **Loose equality: a written judgment.** A copy of the built
  `JavascriptKata` suite ran in the scratchpad with each of its 291
  `assert.equal` calls changed to `strictEqual`. Both runs gave 317 passing
  and 1 failing, so SKILL.md prefers `strictEqual` and adds no check.

The one failing kata test, "can do battle" in `test_kata_3`, fails on both
runs: it expects 0 hit points and gets -1.
**Discovered by:** a fresh subagent that followed `writing-tests` on
`JavascriptKata/test/folder_1/test_kata_11.spec.ts` on 2026-11-02, in the
check for QUIZ-534.

- **Loose equality.** chai `assert.equal` and `node:assert` `equal` compare
  with `==`, so `0` also matches `"0"` and `false`. The weak list names
  neither, and `strictEqual` is not suggested.
- **An expected value computed in a parameter row.** Line 57 there asserts
  `assert.equal(totalCost, +amount * (1 - discount) * (1.08))`, the same
  formula as the production code. The literal rule covers named constants
  only, and "the test computing the answer it wants" shows a ternary only.

**Acceptance Criteria:**
- Each shape is a counted check with CLI cases, or a written judgment in
  `SKILL.md`, decided against a count on at least one assert-style suite

### QUIZ-536 · The partial-credit rounding test lets one wrong rounding pass on each run
**Type:** Tech Debt | **Priority:** P2
**Discovered by:** the `computed` heuristic run on 2026-11-02.

`domain/tests/game.test.ts:641`, "rounds a share that does not divide
evenly", reads `worth` from a random junior draw. It expects
`Math.round(worth * 0.333)`, a copy of `domain/src/game.ts:95`. The junior
bank prices its 50 questions at 40 to 60. A `Math.floor` mutant passes on 19
of them, and a `Math.ceil` mutant passes on the other 31.

**The cost:** the rounding of partial credit can break, and the test fails on
some runs only.

**Acceptance Criteria:**
- The test fixes the question that it scores
- Literal expected values tell `round` from both `floor` and `ceil`

### QUIZ-537 · Two tests check less than their titles say
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the `computed` heuristic run on 2026-11-02.

- `domain/tests/branch-rating.test.ts:19`, "asks six top-tier questions worth
  of correct work", expects `400 * THRESHOLD_TOP_TIER_QUESTIONS`. It passes
  for any value of the constant. `:29` asserts the literal 2400.
- `domain/tests/game.test.ts:819`, "records partial credit as a gain",
  compares the statistic with `mmrOf(game) - before`. No assert checks the
  sign. `:628` checks a positive gain.

**The cost:** small. A sibling test covers each gap, so no fault escapes the
suite. Each test alone does not check its title.

**Acceptance Criteria:**
- Each test asserts the property that its title names, or the title names
  what the test checks

### QUIZ-538 · The `computed` warning flags an array index and a sort comparator
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the `computed` heuristic run on 2026-11-02.

2 of 14 hits built no expected value:

- `ordered[i - 1]?.factor` in `domain/tests/work-style-questioner.test.ts`,
  before `f04de7a`: the arithmetic is an index.
- `[...tags].sort((a, b) => recorded.indexOf(a) - recorded.indexOf(b))` at
  `domain/tests/game.test.ts:702`: the arithmetic is in a comparator.

The message also blanks a string literal. The hit at
`domain/tests/branch-rating.test.ts:78` prints `label: ,` for
`label: 'Staff'`.

**The cost:** two false hits in fourteen, and a message that misquotes the
code.

**Acceptance Criteria:**
- Arithmetic inside `[…]` or an arrow body does not count, with a CLI case
  for each
- The message quotes the expression with its strings

---

### QUIZ-723 · A citation test in the domain suite fails on some runs
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the end-of-wave checks of E48 and E49 wave 1 on
2026-11-12. `getLastQuestionDetails() carries citations for a researched bank`
in `domain/tests/game.test.ts` failed once in a full `npm test`. It passed
alone, and the full domain suite then passed three times (674/674). Wave 1 did
not change `game.ts` or that test.

The test calls `askUntilCited` (`domain/tests/support/games.ts`) for up to 200
asks. 7 of the 10 `senior_tester` questions carry a citation, so 200 random
asks with no cited question is not the likely cause. Find what makes an ask
return no citations.

**Acceptance Criteria:**
- The cause is named
- The test controls the draw, with a spy on `Math.random` or a fixed question
  order, and passes on 50 runs in a row

**Wave 2 note, 2026-11-12:** the lesson flow session saw three more tests fail
once and pass on the next run. That session changed no domain or server code.
Other sessions ran builds on the same machine at the same time.

- `domain/tests/game.test.ts`: "plays a three-player game through GameRunner
  and logs a score". The domain suite then passed twice (674/674).
- `server/tests/auth.test.js`: "refuses a bad token on /api/ rather than
  serving the anonymous path".
- `server/tests/session-continuity.test.js`: "asks a question against an
  instance that never made the session". The server suite then passed
  (359/359).

---

### QUIZ-763 · The agent instructions name the wrong domain build path
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the reverse engineering scan for E53 on 2026-11-15
(`aidlc/spaces/default/codekb/trivia-dota-2/code-quality-assessment.md`).
The project `CLAUDE.md` (rule 7), `server/CLAUDE.md` and `domain/CLAUDE.md`
say that the domain builds to `server/src/dist`. The build writes to
`server/src/domain/dist`. An agent that trusts the instructions looks for the
built output in a folder that does not hold it, and can read or edit the
wrong files.

**Value alone:** an agent finds the built domain output where the
instructions say it is.

**Acceptance Criteria:**
- The three `CLAUDE.md` files name `server/src/domain/dist`
- No other agent instruction file names `server/src/dist` as the domain build
  path

**Commit:** `. d Name the real domain build path in the agent instructions`

---

### QUIZ-764 · The staged-entry e2e test fails on the results screen
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the E53 Build and Test run on 2026-11-15. The test failed in
the full `npm run e2e` run and again alone. E53 changed no file under
`frontend/src` or `e2e/`, so the failure was already on the tree.
`e2e/motion.spec.ts:60`, "the results screen enters in three staged chunks",
expects three `.enter-step` blocks with delays `0s`, `0.08s` and `0.16s`.
`GameOver.vue` now has four (`enter-step--1` twice), and the poll times out on
a longer list. The test last changed on 2026-11-01, and `GameOver.vue` changed
after it in QUIZ-628 and QUIZ-629. Until it is fixed, `npm test` stops red on
every run, and a real regression in the results animation hides behind it.

**Value alone:** `npm run e2e` passes again, so a red run means a new defect.

**Acceptance Criteria:**
- Decide from `GameOver.vue` whether the test or the screen is wrong, and fix
  only that one
- `npx playwright test e2e/motion.spec.ts` passes
- The reduced-motion half of the same test still runs

**Commit:** `! B Fix the staged-entry check of the results screen`

**Shipped:** 2026-11-15. The test was wrong, not the screen: QUIZ-623 put the
right-answers line in the first block on purpose. `e2e/motion.spec.ts` now
expects four delays, `0s`, `0s`, `0.08s` and `0.16s`, as literals, and four
`none` entries under reduced motion. No file under `frontend/src` changed.
`npx playwright test e2e/motion.spec.ts`: 4 passed.

### QUIZ-765 · The domain lint prints a module-type warning
**Type:** Bug | **Priority:** P3
**Discovered by:** the E53 batch QUIZ-759 on 2026-11-17. `npm run lint:domain`
exits 0, but Node prints `[MODULE_TYPELESS_PACKAGE_JSON]` for
`domain/eslint.config.js`, because `domain/package.json` has no `"type"` field.
Node parses the config twice. The cost is a slower lint and a warning that
every lint run shows, so a real warning is easier to miss.

**Value alone:** `npm run lint:domain` prints no Node warning.

**Acceptance Criteria:**
- Decide between `"type": "module"` in `domain/package.json` and a rename to
  `eslint.config.mjs`. The first choice changes how Node reads every `.js` file
  in `domain/`, so check the build and the tests
- `npm run lint:domain` prints no `MODULE_TYPELESS_PACKAGE_JSON` warning

**Commit:** `. e Give the domain ESLint config a module type`

### QUIZ-843 · Split the generated citations file into one file per area
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a line count that the user asked for on 2026-11-24.
`scripts/generate-citations.mjs` writes all 21 areas into
`domain/src/generated/practice-citations.ts`. The file has 208,142 lines and
11.4 MB. The compiled copy in `server/src/domain/dist/` has the same size, and
both copies are in git. The cost: every ledger change rewrites one 11 MB file,
so the diff of one area is in the same file as the other 20 areas. An editor
or a review tool must open the whole file to show that diff.

The line count for each area on 2026-11-24, from the `area` field of each
entry:

| Area | Lines |
|---|---|
| `ai_code_review` | 12,817 |
| `ai_governance` | 12,185 |
| `prompting` | 11,682 |
| 15 other areas | 6,767 to 11,386 |
| `frontend` | 392 |

Each area is below the 20,000-line maximum, so one file for each area meets
the target. No area needs a second split.

**Plan:**
1. Change the generator. It writes one file for each area to
   `domain/src/generated/citations/<area>.ts`. Each file exports one
   `Record<string, PracticeCitation[]>` and imports the types with
   `import type`.
2. Keep `practice-citations.ts` as the entry point. It keeps the four types
   and builds `citationsByStem` from the area files with object spread, in
   the order of `ENABLED_AREAS`. The 2 source files and the 5 test files that
   import `citationsByStem` from this path do not change.
3. Keep the result for a stem that two areas share (QUIZ-247). Today the last
   area in `ENABLED_AREAS` wins, because `merged.set` overwrites. Object spread
   in the same order gives the same result.
4. Make `--check` compare each area file and the entry file. It also fails on
   a file in `generated/citations/` that no enabled area writes, for example
   after an area is removed.
5. Make the generator fail when a file has more than 20,000 lines, and name
   the area. This stops a bank from growing past the target without a signal.
6. Rebuild the domain. Delete the old 208,142-line file from
   `server/src/domain/dist/generated/`, and commit the new compiled files.

**Risk:** `citationsByStem` keys come out in a new order. Today the keys are
sorted by stem across all areas. After the split, they are sorted inside each
area and grouped by area. Before step 2, search the code and the tests for
`Object.keys(citationsByStem)`, `Object.entries(citationsByStem)` and
`Object.values(citationsByStem)`. If an assert depends on the order, keep a
global sort in the entry file.

**Value alone:** no generated file has more than 20,000 lines, and a ledger
change rewrites only the file of its area.

**Acceptance Criteria:**
- No file in `domain/src/generated/` or `server/src/domain/dist/generated/`
  has more than 20,000 lines
- `citationsByStem` has the same 21 areas, the same stems and the same
  citations as before the split. A one-time script compares a JSON dump from
  before and after, and the two dumps are equal when keys are sorted
- `npm run generate:citations -- --check` passes, and fails when one area
  file changes by hand
- The tests, the TypeScript build and `npm run lint:domain` pass

**Commit:** `^ r Split the generated citations into one file per area`

**Shipped:** 2026-11-24. `scripts/generate-citations.mjs` writes 21 files to
`domain/src/generated/citations/`, and the entry file merges them and sorts
the keys by stem. The order risk was real: `gradedClaims()` keeps the last
citation for each claim id, so the entry keeps the global sort. The largest
file is `ai_code_review.ts` with 13,627 lines, and the entry file has 94 lines.
The total grew from 208,142 to 209,690 lines, because a stem that two areas
share is in both area files. A dump of the compiled `citationsByStem` before
and after is byte-identical, with 7,886 stems in the same order. `--check`
failed on a hand edit of `agile.ts` and on a stray `removed_area.ts`, and a
regenerate deleted the stray file. Tests: domain 943, server 358, frontend
1,356 passed. `npm run build` in `domain/` and `npm run lint:domain` pass. The
e2e suite did not run, because the served data is identical.

---

### QUIZ-935 · The citation check fails on a checkout with CRLF line endings
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done

`node scripts/generate-citations.mjs --check` in `domain/` reports all 23 generated
files as stale when the working copy has CRLF line endings. The check compares
each file on disk with the generated text, byte for byte (`written !== text`),
and the generated text has LF. Git has `core.autocrlf=true` on this machine, and
`.gitattributes` pins LF only for `scripts/hooks/*`, `.gitmessage` and
`server/src/domain/dist/**`.

Found on 2026-12-17, in the build run after the backlog moved to
`docs/backlog/`. That work changed no ledger, no bank and no generated file.
`git ls-files --eol` shows `i/lf w/crlf` for
`domain/src/generated/citations/agile.ts`.

The cost: `npm run build` in `domain/` stops at its first step, so `tsc`,
`check-lessons` and `typecheck:tests` do not run. A real stale file is hidden
among 23 false reports.

**Value alone:** the domain build passes on a Windows checkout, and a stale
report means a stale file.

**Acceptance Criteria:**
- The check passes on a working copy with CRLF line endings and on one with LF
- The check still fails when one area file changes by hand
- The tests, the TypeScript build and `npm run lint:domain` pass

**Shipped:** 2026-12-17, commit a64fc7e2. `checkFiles` in
`domain/scripts/generate-citations.mjs` replaces CRLF with LF in the text of each
file on disk before the comparison. The check passes on the CRLF working copy,
and with `agile.ts` as LF. It reports `agile.ts` as stale after a hand edit, and
a stray `removed-area.ts` as stale. Domain tests: 1005 passed. `npm run build`
in `domain/` and `npm run lint:domain` pass. The server, frontend and e2e
suites did not run again, because they load no code that changed.

### QUIZ-936 · A frontend build on a CRLF checkout renames its output files
**Type:** Tech Debt | **Priority:** P4
**Discovered by:** QUIZ-934 on 2026-12-17, in its frontend build.
`npm run build` in `frontend/` changed 61 files in `server/public/` with no
change to `frontend/src/`: 59 files in `assets/` got a new hash in the name,
and `index.html` points at the new names. With the hashes and the line endings
set equal, 54 of the 59 pairs have the same text. The others differ in the
scoped style ids of Vue, for example `data-v-f246dad7` against
`data-v-0c866b21` in `LessonPage`, and in a keyframe name in `index.css`.

The probable cause, which is not confirmed: Vue makes a scoped id from the
path and the source text of a component, and the working copy has CRLF
(`core.autocrlf=true`). The committed output came from LF text. QUIZ-935 is
the same class of defect in the citation check.

The cost: the output is committed, so each build on this machine shows 61
changed files, and a reviewer cannot tell them from a real change. QUIZ-934
restored the committed output by hand.

**Value alone:** a build with no source change leaves `server/public/` clean.

**Acceptance Criteria:**
- This ticket records the cause, from one build on LF text and one on CRLF text
- A build with no change to `frontend/src/` leaves `git status server/public` empty on this machine
- The frontend tests and the frontend build pass

### QUIZ-940 · A frontend build with no .env.local drops the Auth0 tenant with no message
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-30. `frontend/vite.config.ts` stops a build with no Auth0 domain, client id or audience before it
writes to `server/public`, and the message names `frontend/.env.local`. The dev server and the tests still start with
none. `frontend/test/build-settings.test.ts` covers both, and `checks.yml` gives its frontend build placeholder values,
because nothing deploys that output. The defect had reached `main`: the four builds committed on 2026-12-25 had no
tenant and showed no log in control. `b40d141c` rebuilt the frontend with it.

**Discovered by:** QUIZ-928 on 2026-12-17, in a fresh git worktree.
`frontend/.env.local` is ignored by git, so a new worktree or a new clone has
none. `npm run build` in `frontend/` then passes, and the output in
`server/public/` has no Auth0 tenant. The agent saw the difference only when
it compared the bundle with the committed one.

The cost: the output is committed. A rebuild from a worktree, which this team
does for each parallel batch, can ship an app with no sign-in, and nothing
fails.

**Value alone:** a build that would drop the tenant fails with a message that names the file.

**Acceptance Criteria:**
- `npm run build` in `frontend/` fails with no Auth0 domain and audience, and the message names `frontend/.env.local`
- A test or a script proves that the check fails with no value and passes with both values
- The build passes in the main checkout

### QUIZ-941 · The frontend tests rewrite the line endings of a committed snapshot
**Type:** Tech Debt | **Priority:** P4
**Discovered by:** QUIZ-928 on 2026-12-17, and seen in the main checkout the
same day.
After `npm test` in `frontend/`,
`frontend/test/features/lessons/__snapshots__/lesson-steps.test.ts.snap` shows
as modified, and `git diff` for it is empty apart from a line ending warning.
Vitest writes the snapshot with LF, and the checkout has CRLF
(`core.autocrlf=true`). QUIZ-935 and QUIZ-936 are the same class of defect.

The cost: each test run leaves a changed file, and the file must be left out
of each commit by hand.

**Value alone:** `npm test` in `frontend/` leaves `git status` clean.

**Acceptance Criteria:**
- After `npm test` in `frontend/`, `git status` shows no snapshot file
- The frontend tests pass

---

### QUIZ-1251 · A test of the game draws a question that cites another area
**Type:** Bug | **Priority:** P3
**Discovered by:** a full run of the domain suite on 2026-12-21, during E86 to E88.

`getLastQuestionDetails() carries citations for a researched bank` in
`domain/tests/game.test.ts` draws at random from the senior tester bank. It expects a
claim that starts with `software_testing-`. One question of that bank cites
`system_design-45` on purpose, so a run that draws it first fails.

The cost: a red domain suite that is not a product failure, about once in many runs.

**Value alone:** a red domain suite is always a real failure.

**Acceptance Criteria:**
- The test asks a question that it names, or controls the draw
- 50 runs of the file in a row pass

---

### QUIZ-1252 · A repeated answer counts again, and an answer that is no number is wrong
**Type:** Bug | **Priority:** P2
**Discovered by:** the review of E86 to E88 on 2026-12-21, then a run against
`/api/answer-question`.

Three answers to one question in one sitting gave `totalQuestionsAnswered: 3`. One of
them was `x`. It passed the range check, scored as wrong and took 100 MMR. The answer
history is not affected: it keeps one answer a question and skips an unknown one.

The cost: a slow connection that sends a request twice changes a score.

**Value alone:** one question counts once in a score.

**Acceptance Criteria:**
- A second answer to the same question returns the first result and changes no count
- An answer that is not one of the shown slots gets status 400 and changes no count

---

### QUIZ-1253 · A mistake from before the history disappears when its question is reworded
**Type:** Bug | **Priority:** P3
**Depends on:** QUIZ-1170
**Discovered by:** the acceptance audit of E86 to E88 on 2026-12-21.

Migration 015 copies old wrong answers as `earlier` rows. The old table held no text, so
the page reads the text from the bank by its key. A reworded question has a new key, and
the row then has nothing to show. Rows that the app writes itself hold their text.

The cost: a player loses an old mistake from the list at each reword.

**Value alone:** the mistakes that a player had on the day of the migration stay readable.

**Acceptance Criteria:**
- A one-time script fills the text, the claim and the topic of each `earlier` row
- After the script, a reworded question still shows the old mistake

---

### QUIZ-1336 · A long setup hides the question on the screen
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-25. A setup of any length is normal text, aligned to the left, before the question, and the question is always the most
visible text. The class `question-setup` in `frontend/src/style.css` holds the rule for the quiz, the practice page, the review screen, the boss
fight and the feedback form of the last question. A question with no setup is aligned to the left too. The `interface-review` skill approved the
change. The four screens were looked at with invented data at 1100 and 375 pixels, and not in the full app.
**Discovered by:** the played sitting of QUIZ-1333 on 2026-12-25. The new Vibe Coding questions have a mean setup of 68 words. `GamePlay.vue`
shows the setup in large, bold, centered text, and the question itself in small gray text. The rule comes from the time of
one-sentence setups. A player reads six centered headline lines, and can miss the sentence that asks something. `PracticePage.vue`,
`QuestionReview.vue` and the boss fight use the same order of emphasis.

**Value alone:** a player finds the question at once, and reads the facts as normal text.

**Acceptance Criteria:**
- A setup of more than one sentence shows as normal text, aligned to the left, before the question
- The question itself is the most visible text of the screen
- A short setup and a question with no setup stay easy to read, on a phone too
- The quiz, the practice page, the review screen and the boss fight agree
- The `interface-review` skill ran on the change

---

### QUIZ-1337 · The scripts that build a bank file from drafts are not in the repository
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-25. In `domain/`, `npm run drafts-to-bank -- <bank file> <drafts> [--apply]` writes the drafts into the bank, the ledger and
the mapping, and never moves a question. `npm run claims-without-question -- <area>` lists the lesson claims that no question uses, and the
lessons with fewer than five keyed questions. Both have tests, and `docs/question-quality/remediation.md` names both.
**Discovered by:** QUIZ-1333 on 2026-12-25. Its helper scripts were in a temporary folder: one puts the draft files into the bank, the ledger and
the mapping, and one lists the lesson claims that no question uses. The next bank of QUIZ-1294 to QUIZ-1321 needs both. Without the second
one, the domain build failed three times with "unknown claim" after the reviews were finished.

**Value alone:** the author of the next bank sees a missing lesson claim before the reviews, and not after them.

**Acceptance Criteria:**
- One command writes the drafts of a file into the bank, the `Questions` column of the ledger and the mapping, and never moves a question
- One command lists the claims of the lessons that no question uses, and the lessons with fewer than five keyed questions
- Each command has a test, and `docs/question-quality/remediation.md` names both

### QUIZ-1389 · The recycled-bank tests time out when the computer is busy
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the wording pass over the four Vibe Coding files on 2026-12-29. `server/tests/returning-player.test.js` failed in two runs of the
server suite with "Test timed out in 5000ms", in the tests that use `sitUntilRecycled`. The file passed alone on the same code. Those tests play the 400 questions of
`api-design` until the bank starts again, so each one is near the limit of 5 seconds. The change on that day did not touch `api-design`.

**The cost:** a red server suite that says nothing about the change, so a person must run it again to know.

**Acceptance Criteria:**
- The full server suite passes three times in a row while the domain suite runs at the same time
- The tests still show that a used bank starts again with all of its questions

---

### QUIZ-1390 · The browser tests fail on Linux because the start scripts set variables the Windows way
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the user's `npm run e2e` on Linux on 2026-12-29, where 6 of the first 7 tests failed. `start:server` in `package.json` runs `set NODE_ENV=dev &&`, which sets
nothing in a Linux shell. The server then starts without its dev CORS rule, so the frontend on port 5173 cannot call it and shows "Failed to load the track". CI passes because
`.github/workflows/checks.yml` sets `NODE_ENV: dev` itself. `NODE_ENV=dev npm run e2e` works on Linux. `start:frontend` has the same fault with `VITE_NODE_ENV`.

**The cost:** the browser tests fail for a reason that has nothing to do with the change, and the app does not load when it is started with the documented scripts.

**Acceptance Criteria:**
- `npm run e2e` passes on Linux with no variable set by hand
- `npm run start:server` and `npm run start:frontend` still work on Windows

**Shipped:** `server/dev.env` holds `NODE_ENV=dev`, and `start:server` and the `dev` script of the server load it with `--env-file`. `start:frontend` lost `VITE_NODE_ENV`, which
nothing read. `checks.yml` no longer sets the variable, so CI tests the script itself. On Linux, `npm run e2e` passed with `NODE_ENV` unset: 68 passed, 1 skipped. The new
scripts use nothing that depends on the shell, but nobody ran them on Windows.

---

## E61 — Domain Scripts

**E61 is complete, 2026-11-29.** The root `scripts/` folder holds only `hooks/`. `domain/scripts/` holds `generate-citations.mjs`, `check-lessons.ts`, `claims-without-lesson.ts` and `checks/lesson-check.ts`, and the check scripts run with `ts-node` on `domain/src`. The shipped dist holds no `lesson-check.js`. The full suite passes: domain 988, server 358, frontend 1391, e2e 46. The domain lint reports 0 errors and 11 warnings, apart from the coverage report (QUIZ-882). The `adversarial-pr-review` proposed 5 findings, and all 5 survived refutation. Each has its own fix commit, `84ab0e3f` to `c8f8afb5`: a source URL with parentheses, a Banks value on the next line, the order of two ref errors, and two stale sentences in `writing-a-lesson`. QUIZ-882 came from the run and stays open in E60. The domain build now prints a `DEP0180` warning from `ts-node`.

Filed on 2026-11-29. The root `scripts/` folder holds two domain build scripts
and one git hook. Only the domain build and the domain authoring skills use the
two build scripts, so they belong in `domain/`. `domain/src/lessons/lesson-check.ts`
runs only from those scripts and from tests, but tsc compiles it into the
shipped server bundle in `server/src/domain/dist/`.

Target layout:

```
scripts/hooks/commit-msg                  (unchanged)
domain/scripts/generate-citations.mjs     (from scripts/)
domain/scripts/check-lessons.ts           (from scripts/check-lessons.mjs)
domain/scripts/claims-without-lesson.ts   (from .claude/skills/writing-a-lesson/scripts/)
domain/scripts/checks/lesson-check.ts     (from domain/src/lessons/)
```

**The measure.** The root `scripts/` folder holds only `hooks/`. No live file
names an old path. The tests, the domain build and the lint pass.

**Rules.** `scripts/hooks/commit-msg` stays at the repo root, because it checks
every commit and `core.hooksPath` points at it. The lesson checks run with
`ts-node` on `domain/src`, not on the compiled dist. `ts-node` is already a
domain dependency for `npm start`. Each move uses `git mv`, so the history
follows the file. Dated notes in `docs/notes/` and the records in
`aidlc/spaces/` keep the old paths as history.

### QUIZ-878 · Move generate-citations.mjs into domain/scripts
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-29 in `604bfa24`. `domain/scripts/generate-citations.mjs` replaces the root copy. The root and domain npm scripts call it, and each file in `domain/src/generated/` changed only its header line. `npm run check:citations` passes.
**Discovered by:** a question on 2026-11-29 about why a domain build script lives at the repo root.
`scripts/generate-citations.mjs` writes only into `domain/src/generated/`, and
the domain build runs it with `node ../scripts/generate-citations.mjs --check`.

**Value alone:** the citation generator lives beside the files that it writes.

**Work:**
- `git mv scripts/generate-citations.mjs domain/scripts/generate-citations.mjs`
- Add one `..` to `ROOT` and to the import of `validate-ledger.mjs`
- Update the build script in `domain/package.json`, and `generate:citations` and `check:citations` in the root `package.json`
- Regenerate, so that the header of each file in `domain/src/generated/` names the new path
- Update the path in `docs/research/practice/README.md`, in the skills `sharpening-quiz-questions`, `evidence-based-practice-questions`, `keying-a-bank-to-its-ledger` and `verifying-tests`, in the comments of `validate-ledger.mjs` and `validate-citation-wiring.mjs`, and in `domain/src/questioners/tiered-questioner.ts`

**Acceptance Criteria:**
- `npm run check:citations` passes from the repo root
- The files in `domain/src/generated/` change only in their header line
- The tests, the domain build and the lint pass

### QUIZ-879 · Move lesson-check.ts into domain/scripts/checks and run the check with ts-node
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-29 in `78c5e212`. `lesson-check.ts` is at `domain/scripts/checks/`, and `npm run check-lessons` runs `domain/scripts/check-lessons.ts` with `ts-node` and `domain/scripts/tsconfig.json`. A 16-word badge failed the build with exit 1. The dist holds no `lesson-check.js`. The domain build took 8.5 s, against 6.0 s before.
**Discovered by:** a question on 2026-11-29 about what `lesson-check.ts` does.
`lesson-check.ts` is the lesson validator. Only `scripts/check-lessons.mjs`, the
skill script `claims-without-lesson.mjs` and two domain tests use it. The server
never calls it, but tsc ships it in `server/src/domain/dist/lessons/`.

**Value alone:** the build check leaves the shipped bundle, and it reads
`domain/src` directly, not the compiled output.

**Work:**
- `git mv domain/src/lessons/lesson-check.ts domain/scripts/checks/lesson-check.ts`. Its imports become `../../src/lessons/*.js`
- Rewrite `scripts/check-lessons.mjs` as `domain/scripts/check-lessons.ts`. It imports `./checks/lesson-check.js`, `../src/lessons/index.js` and `../src/generated/practice-citations.js`
- The build becomes `node scripts/generate-citations.mjs --check && tsc && ts-node --project tsconfig.json scripts/check-lessons.ts`. Do not pass `--transpile-only`, because tsc no longer type-checks these files
- Update the imports in `domain/tests/lesson-check.test.ts` and `domain/tests/boss-fight.test.ts`, and the `mutate` path in `domain/stryker.config.json`
- Delete `server/src/domain/dist/lessons/lesson-check.js` and its `.d.ts`. tsc does not delete stale output
- Measure the domain build time before and after. QUIZ-810 already shows a slow lesson-check test

**Acceptance Criteria:**
- A lesson that breaks a rule fails the domain build (break one, then revert it)
- `server/src/domain/dist/lessons/` holds no `lesson-check.js`
- `npm run lint:domain` lints `domain/scripts/` and reports no new error
- The tests, the domain build and the lint pass

### QUIZ-880 · Move claims-without-lesson into domain/scripts
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-29 in `78c5e212` and `c8f8afb5`. `npm run claims-without-lesson -- <area>` in `domain/` printed the same ids as the old script for `prompting`, `agentic_coding` and `security`. `writing-a-lesson` and `team.md` name the new paths.
**Depends on:** QUIZ-879
**Discovered by:** the QUIZ-879 plan on 2026-11-29.
`.claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs` requires
`dist/lessons/lesson-check.js`, which QUIZ-879 deletes. Without this ticket the
skill script breaks.

**Value alone:** `writing-a-lesson` lists the untaught claims of an area with
one domain npm script.

**Work:**
- Move the script to `domain/scripts/claims-without-lesson.ts`, and add a domain npm script `claims-without-lesson`
- Update `writing-a-lesson/SKILL.md` to call the npm script and to name `domain/scripts/check-lessons.ts`
- Update the `scripts/check-lessons.mjs` path in `aidlc/spaces/default/memory/team.md`

**Acceptance Criteria:**
- Before the move, record the output of the old script for `prompting`. After the move, `npm --prefix domain run claims-without-lesson -- prompting` prints the same ids
- No live file names `scripts/check-lessons.mjs` or `claims-without-lesson.mjs`
- The tests, the domain build and the lint pass

### QUIZ-881 · Lint errors in generate-citations.mjs
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-29 in `5ff9942f`, `84ab0e3f` and `d4a5a8e1`. The generator reports 0 lint errors. `domain/eslint.config.js` declares `console` and `process` for `scripts/**/*.mjs`, and no rule is off. A regenerate leaves `git status` clean, and the dry runs and the unknown-area error print the same text as before.
**Discovered by:** QUIZ-879 on 2026-11-29. After QUIZ-878, `npm run lint:domain` lints the generator for the first time.
`domain/scripts/generate-citations.mjs` reports 54 errors. 13 are `no-undef`
on `console` and `process`, because the domain lint config gives `.mjs` files
no Node globals. The rest are SonarJS and Unicorn rules: two functions over the
cognitive complexity limit, three super-linear regexes, and mechanical rules.
The root `scripts/` folder was never linted, so E60 did not see them.

The cost: the domain lint reports 54 errors, so E61 cannot show 0 errors.

**Value alone:** the domain lint reports 0 errors again, and the generator
follows the same rules as the rest of `domain/`.

**Acceptance Criteria:**
- `npx eslint scripts/generate-citations.mjs` in `domain/` reports 0 errors, with no rule off and no `eslint-disable` comment
- `npm run generate:citations` leaves `git status` clean
- `--dry-run` and `--area agile --area security --dry-run` print the same output as before the change, and `--area nope` prints the same error

## E62 — Player Questioner In Domain

**E62 is complete, 2026-11-29.** `server/src/` holds no `player-questioner.js` and no `question-key.js`. The server requires both from `./domain/dist/`, and the domain sends `undefined` where the old module sent `null`, with `remaining ?? null` in `app.js`, so each API response is the same. `TieredQuestioner` lists and narrows its own bank, and no domain file reads a questioner's fields. The full suite passes: domain 999, server 358, frontend 1391, e2e 46. The `adversarial-pr-review` ran three hunters, and none proposed a finding. They compared the old and new modules on all 31 quiz types, 8,669 question keys and random filter cases, with 0 differences. QUIZ-886, a random-draw flake in `game.test.ts`, came from the run and closed the same day.

Filed on 2026-11-29. The server is to be a thin layer that calls the domain.
`server/src/player-questioner.js` does not fit that. It holds the rules that
choose the questions of a sitting: it removes answered questions, requeues up
to `REQUEUE_LIMIT` wrong answers, applies drafted topics, counts tags, and finds
the top-tier MMR of a bank. None of it uses HTTP or a database. It also finds
the tier arrays of a `TieredQuestioner` by reflection, because those arrays are
private in TypeScript.

Target layout:

```
domain/src/question-key.ts                     (from server/src/question-key.js)
domain/src/questioners/player-questioner.ts    (from server/src/player-questioner.js)
```

**The measure.** `server/src/` holds no `player-questioner.js` and no
`question-key.js`. The server imports both from `./domain/dist/`. Each API
response is the same as before.

**Rules.** The domain `tsconfig.json` already sets `"types": ["node"]`, so
`node:crypto` is available there. Each move uses `git mv`, so the history
follows the file. The behavior does not change in E62: a defect found during the
move gets its own ticket. The domain does not import a store. `roleTrackForPlayer`
receives the store as an argument, as it does now.

### QUIZ-883 · Move question-key.js into domain/src
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-29 in `d97bb819`. `domain/src/question-key.ts` replaces the server file, and `app.js`, `session-codec.js`, `player-questioner` and `requeue.test.js` require it from the dist. `domain/tests/question-key.test.ts` pins `hHVSnlBQnwde`, the key that the old function gave the first `software_testing` question.
**Discovered by:** a review on 2026-11-29 of which server files hold domain rules.
`questionKey` is the content key of a `Question`. `app.js`, `session-codec.js`
and `player-questioner.js` use it, and the domain cannot, because it is in the
server. QUIZ-884 needs it in the domain.

**Value alone:** the key that names a question lives beside `Question`, and the
domain can use it.

**Work:**
- `git mv server/src/question-key.js domain/src/question-key.ts`, and add the types
- Change the imports in `server/src/app.js`, `server/src/session-codec.js`, `server/src/player-questioner.js` and `server/tests/requeue.test.js` to `./domain/dist/question-key`
- Add `domain/tests/question-key.test.ts`: the same question gives the same key, a changed answer gives a new key, and two questions with one stem give two keys

**Acceptance Criteria:**
- `server/src/question-key.js` does not exist
- A key from the domain function equals a key from the old function for the same question (record one literal before the move)
- The tests, the domain build and the lint pass

### QUIZ-884 · Move player-questioner.js into domain/src/questioners
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-29 in `d6cecf8c`. `domain/src/questioners/player-questioner.ts` is typed, with an `AnsweredStore` type for the store. It returns `undefined` where the server module returned `null`, and `app.js` sends `questionsRemaining: remaining ?? null`. The server tests changed only their import paths. `domain/tests/player-questioner.test.ts` covers the answered filter, the requeue limit, a drafted tag, an exhausted bank and a Likert quiz.
**Depends on:** QUIZ-883
**Discovered by:** a review on 2026-11-29 of which server files hold domain rules.
The server calls `questionerForPlayer`, `roleTrackForPlayer`, `bankTags`,
`reportedTags`, `bankQuestions`, `isRoleTrackType` and `topTierMmrFor`, and
reads `REQUEUE_LIMIT` and `MAX_DRAFTED_TAGS`. Only the server tests cover these
rules, and they cover them through HTTP.

**Value alone:** the rules that choose the questions of a sitting are in the
domain, with domain tests, and the server calls them.

**Work:**
- `git mv server/src/player-questioner.js domain/src/questioners/player-questioner.ts`, and add the types
- Give `roleTrackForPlayer` an interface for its store argument, with `keysFor` and `wrongKeysFor` only
- Keep `bankFields` as it is. QUIZ-885 replaces it
- Change the import in `server/src/app.js`, and in `server/tests/branch-threshold.test.js`, `drafted-topics.test.js`, `requeue.test.js` and `returning-player.test.js`, to `./domain/dist/questioners/player-questioner`
- Update the path in `.claude/skills/converting-a-bank-to-categories/SKILL.md`
- Add `domain/tests/player-questioner.test.ts`: the answered filter, the requeue limit, a drafted tag, and an exhausted bank

**Acceptance Criteria:**
- `server/src/player-questioner.js` does not exist
- The server tests pass with no change other than the import paths
- No live file names `server/src/player-questioner.js`
- The tests, the domain build and the lint pass

### QUIZ-885 · Let TieredQuestioner filter its own bank
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-29 in `aec5f238`. `TieredQuestioner` has `allQuestions()` and `keepOnly()`, and `bankFields` is deleted. `topTierMmrFor` also read MBTI, folklore and grade-the-claim by reflection, and a top MMR of zero would complete those branches on the first answer. So those three classes also got `allQuestions()`, which keeps their top MMR at 100. Two tests in `tiered-questioner.test.ts` cover the methods.
**Depends on:** QUIZ-884
**Discovered by:** the QUIZ-884 plan on 2026-11-29.
`bankFields` finds the tier arrays by reflection on the fields of a questioner,
and `questionerForPlayer` writes over them. The arrays are `private` in
`tiered-questioner.ts`, so a rename of a field breaks the filter, and the
TypeScript build does not see it. In the domain, the questioner can do this
work itself.

**Value alone:** the filter uses a public method of `TieredQuestioner`, and the
compiler checks it.

**Work:**
- Add a public method to `TieredQuestioner` that returns every question in the bank, and one that keeps only the questions that pass a predicate
- Use them in `player-questioner.ts`, and delete `bankFields`
- Add tests for the two methods in `domain/tests/tiered-questioner.test.ts`

**Acceptance Criteria:**
- No domain file reads a questioner's fields with `Object.entries`
- The server tests pass with no change
- The tests, the domain build and the lint pass

### QUIZ-886 · The three-player GameRunner test fails when the draw gives no correct answer
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-29. The test seeds `Math.random` with `seededRandom(1)` from `tests/support/random.ts` and restores it in an `afterEach`. It now asserts the literal first score line of that seed, `Evan now has 1/2 correct answers (MMR: 2022.5)`, in place of a pattern. A change to the developer bank changes that line. 20 full domain runs in a row passed.
**Discovered by:** the QUIZ-885 test run on 2026-11-29. One full domain run of four failed it, and it passed 4 times alone.
`domain/tests/game.test.ts:60` answers `3` on every one of 8 turns, and the
answer order is a random draw. `DisplayMessages.displayRewardPlayer` prints the
line that the test matches only after a correct answer. If no turn draws the
correct answer into slot 3, the line never prints, and the test fails.

The cost: a red domain suite that no change caused, which reads as a regression.

**Value alone:** the test gives the same result on every run.

**Acceptance Criteria:**
- The test controls the draw, or picks the correct slot on each turn
- 20 full domain runs in a row pass it

---

## Summary Table

| ID | Title                                                                                                                         | Epic                                           | Priority | Complete? |
|----|-------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------|----------|-----------|
| QUIZ-001 | Fix `accuracyRate` contract mismatch                                                                                          | E1 Bug Fixes                                   | P0 | Yes       |
| QUIZ-002 | Remove dead board-game movement code                                                                                          | E1 Bug Fixes                                   | P1 | Yes       |
| QUIZ-003 | Handle fetch errors on the frontend                                                                                           | E1 Bug Fixes                                   | P1 | Yes       |
| QUIZ-004 | Remove orphaned celebrity MBTI questioner dist files                                                                          | E1 Bug Fixes                                   | P2 | Yes       |
| QUIZ-005 | Remove hardcoded `questionerType` checks from `GamePlay.vue`                                                                  | E2 Tech Debt                                   | P1 | Yes       |
| QUIZ-006 | Replace `Statistics.vue` modal inline styles with Tailwind                                                                    | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-007 | Add server-side session TTL / cleanup                                                                                         | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-008 | Clean up dead code in `game-runner.ts`                                                                                        | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-009 | Extract questioner factory from `game.ts`                                                                                     | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-051 | Make the personality payload generic instead of per-quiz                                                                      | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-054 | Extract the duplicated frontend test helpers into support/                                                                    | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-055 | Extract the server test harness into support/                                                                                 | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-057 | Remove the dead tags argument and unreachable guard in WorkStyleQuestioner                                                    | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-058 | Delete the unused d and f answers from the tiered banks                                                                       | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-059 | Bring game.ts and statistics.ts up to the standard of the questioners                                                         | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-060 | Delete the unreachable answer fallbacks in LeadershipQuestioner                                                               | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-061 | Stop the server crashing on boot when NODE_ENV is unset                                                                       | E1 Bug Fixes                                   | P1 | Yes       |
| QUIZ-062 | Fix the Lambda entry point, which calls the wrong export                                                                      | E1 Bug Fixes                                   | P2 | Yes       |
| QUIZ-073 | Auto-advance every quiz and drop the per-question review                                                                      | E1 Bug Fixes                                   | P0 | Yes       |
| QUIZ-090 | Give sharpening-quiz-questions a Scope and a Stop section                                                                     | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-099 | Entering a name slowly 404s, because the session is gone                                                                      | E1 Bug Fixes                                   | P1 | Yes       |
| QUIZ-107 | Shrink the session snapshot, which carries every unasked question                                                             | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-108 | Hide the MBTI quiz behind a flag until its scoring is fixed                                                                   | E1 Bug Fixes                                   | P1 | Yes       |
| QUIZ-109 | The work-style e2e run times out about two runs in five                                                                       | E1 Bug Fixes                                   | P2 | No        |
| QUIZ-111 | Delete the dead CLI leftovers in `game-runner.ts` and `displayMessages.ts`                                                    | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-130 | `npm run build` in `domain` fails on stale citations                                                                          | E2 Tech Debt                                   | P2 | No        |
| QUIZ-147 | Nested radii are not concentric on either card                                                                                | E2 Tech Debt                                   | P4 | No        |
| QUIZ-148 | A dashed border means two different things                                                                                    | E2 Tech Debt                                   | P4 | No        |
| QUIZ-207 | Write the bank-conversion skill before a third bank is converted                                                              | E2 Tech Debt                                   | P1 | Yes       |
| QUIZ-224 | The code quality ledger's validator note contradicts its own `Banks:` line                                                    | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-225 | Pay the three Common Mistakes the bank-conversion skill owes                                                                  | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-226 | An inserted question silently reassigns every later citation in its file                                                      | E2 Tech Debt                                   | P1 | No        |
| QUIZ-299 | Delete the unreachable lobby                                                                                                  | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-301 | Two specs still wait on a question heading that can repeat                                                                    | E2 Tech Debt                                   | P3 | No        |
| QUIZ-304 | The landmark e2e test reads the page before it renders                                                                        | E2 Tech Debt                                   | P3 | No        |
| QUIZ-498 | The Staff Developer MMR test caps the gain below the highest Staff question                                                   | E2 Tech Debt                                   | P3 | No        |
| QUIZ-499 | Eighteen test bodies fail the checks that the test validator added on 2026-11-01                                              | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-500 | Three frontend specs stub fetch and never unstub it                                                                           | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-501 | Four shapes pass the test validator that its rules mean to catch                                                              | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-502 | Six server specs set process.env inside a test and clean up at its end                                                        | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-503 | The test validator does not see a boolean collapsed by every, some or has                                                     | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-504 | The test validator reads a for-loop counter as a variable reassigned inside a test                                            | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-505 | The test validator does not scan hook callbacks, or helpers for ambient state                                                 | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-506 | Three weak-assertion shapes pass the test validator                                                                           | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-507 | The leak check does not follow a helper loaded with await import()                                                            | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-508 | Two e2e shapes read the page once and escape the validator                                                                    | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-509 | Four tests pass without checking what their titles claim                                                                      | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-510 | Four suites depend on inputs that the code under test reads and the test does not control                                     | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-511 | The root ESLint config does not load, so only the domain is linted                                                            | E2 Tech Debt                                   | P3 | No        |
| QUIZ-512 | No route test reaches the null progress of a branch with no bank                                                              | E2 Tech Debt                                   | P3 | No        |
| QUIZ-513 | Two "not asked again" tests compare questions by reference and never fail                                                     | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-514 | The double-click e2e test never runs its likert case                                                                          | E2 Tech Debt                                   | P3 | No        |
| QUIZ-515 | The test validator misses two shapes that make an assertion vacuous                                                           | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-516 | Thirteen assertions read the expected value from a name, six of them from the code under test                                 | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-517 | Three domain tests check two behaviors each                                                                                   | E2 Tech Debt                                   | P3 | No        |
| QUIZ-518 | `sitQuestions` keeps going after a refused start                                                                              | E2 Tech Debt                                   | P2 | No        |
| QUIZ-519 | The test validator does not scan `support/`, and `writing-tests` says it does                                                 | E2 Tech Debt                                   | P2 | No        |
| QUIZ-520 | The test validator reports one branch once for each nested helper                                                             | E2 Tech Debt                                   | P3 | No        |
| QUIZ-521 | The `hookFlow` warn case shows a machine-dependent setup, not a branch that decides                                           | E2 Tech Debt                                   | P3 | No        |
| QUIZ-522 | The CORS test sends the origin that it expects back                                                                           | E2 Tech Debt                                   | P2 | No        |
| QUIZ-523 | Two claim tests pass with or without the tenant that they stub                                                                | E2 Tech Debt                                   | P2 | No        |
| QUIZ-524 | No server test drives `DELETE /api/me` to success                                                                             | E2 Tech Debt                                   | P2 | No        |
| QUIZ-525 | The motion e2e test runs the whole game twice for two behaviors                                                               | E2 Tech Debt                                   | P3 | No        |
| QUIZ-526 | Two MMR tests in `game.test.ts` pass with wrong gains                                                                         | E2 Tech Debt                                   | P2 | No        |
| QUIZ-527 | The leadership "never runs out" test misses blank stems                                                                       | E2 Tech Debt                                   | P2 | No        |
| QUIZ-528 | The quiz descriptions break the one-sentence rule of QUIZ-121                                                                 | E2 Tech Debt                                   | P3 | No        |
| QUIZ-529 | The test validator misses shapes that the heuristic runs found                                                                | E2 Tech Debt                                   | P3 | No        |
| QUIZ-530 | `writing-tests` cites claims that do not say what its prose says                                                              | E2 Tech Debt                                   | P3 | No        |
| QUIZ-531 | Five test weaknesses that the heuristic runs read and did not run                                                             | E2 Tech Debt                                   | P3 | No        |
| QUIZ-532 | `writing-tests` still reads as a Vitest skill in a Jest codebase                                                              | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-533 | The test validator does not read assert-style asserts or hook sleeps                                                          | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-534 | `writing-tests` says nothing about hooks or a suite that runs built output                                                    | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-535 | `writing-tests` has no rule for loose equality or an expected value computed per row                                          | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-536 | The partial-credit rounding test lets one wrong rounding pass on each run                                                     | E2 Tech Debt                                   | P2 | No        |
| QUIZ-537 | Two tests check less than their titles say                                                                                    | E2 Tech Debt                                   | P3 | No        |
| QUIZ-538 | The `computed` warning flags an array index and a sort comparator                                                             | E2 Tech Debt                                   | P3 | No        |
| QUIZ-723 | A citation test in the domain suite fails on some runs                                                                        | E2 Tech Debt                                   | P3 | No        |
| QUIZ-763 | The agent instructions name the wrong domain build path                                                                       | E2 Tech Debt                                   | P3 | No        |
| QUIZ-764 | The staged-entry e2e test fails on the results screen                                                                         | E2 Tech Debt                                   | P2 | Yes       |
| QUIZ-765 | The domain lint prints a module-type warning                                                                                  | E2 Tech Debt                                   | P3 | No        |
| QUIZ-843 | Split the generated citations file into one file per area                                                                     | E2 Tech Debt                                   | P3 | Yes       |
| QUIZ-878 | Move generate-citations.mjs into domain/scripts                                                                               | E61 Domain Scripts                             | P3 | Yes        |
| QUIZ-879 | Move lesson-check.ts into domain/scripts/checks and run the check with ts-node                                                | E61 Domain Scripts                             | P3 | Yes        |
| QUIZ-880 | Move claims-without-lesson into domain/scripts                                                                                | E61 Domain Scripts                             | P3 | Yes        |
| QUIZ-881 | Lint errors in generate-citations.mjs                                                                                          | E61 Domain Scripts                             | P3 | Yes        |
| QUIZ-883 | Move question-key.js into domain/src                                                                                          | E62 Player Questioner In Domain                | P3 | Yes        |
| QUIZ-884 | Move player-questioner.js into domain/src/questioners                                                                          | E62 Player Questioner In Domain                | P3 | Yes        |
| QUIZ-885 | Let TieredQuestioner filter its own bank                                                                                       | E62 Player Questioner In Domain                | P3 | Yes        |
| QUIZ-886 | The three-player GameRunner test fails when the draw gives no correct answer                                                  | E62 Player Questioner In Domain                | P3 | Yes       |
| QUIZ-935 | The citation check fails on a checkout with CRLF line endings | E2 Tech Debt | P3 | Yes |
| QUIZ-936 | A frontend build on a CRLF checkout renames its output files | E2 Tech Debt | P4 | No |
| QUIZ-940 | A frontend build with no .env.local drops the Auth0 tenant with no message | E2 Tech Debt | P3 | Yes |
| QUIZ-941 | The frontend tests rewrite the line endings of a committed snapshot | E2 Tech Debt | P4 | No |
| QUIZ-1251 | A test of the game draws a question that cites another area | E2 Tech Debt | P3 | No |
| QUIZ-1252 | A repeated answer counts again, and an answer that is no number is wrong | E2 Tech Debt | P2 | No |
| QUIZ-1253 | A mistake from before the history disappears when its question is reworded | E2 Tech Debt | P3 | No |
| QUIZ-1336 | A long setup hides the question on the screen | E2 Tech Debt | P1 | Yes |
| QUIZ-1337 | The scripts that build a bank file from drafts are not in the repository | E2 Tech Debt | P2 | Yes |
| QUIZ-1389 | The recycled-bank tests time out when the computer is busy | E2 Tech Debt | P3 | No |
| QUIZ-1390 | The browser tests fail on Linux because the start scripts set variables the Windows way | E2 Tech Debt | P2 | Yes |
