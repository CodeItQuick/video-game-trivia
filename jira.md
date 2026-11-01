# Jira Backlog — HR Assessment Platform

> **Product Vision:** Evidence-graded question banks, licensed to vendors, with a
> public site that shows them off. The banks are the product; the authoring
> pipeline in `.claude/skills/` is the thing that makes them cheap to produce and
> expensive to copy, so it is kept rather than sold.
>
> **Revised 2026-08-30.** This previously read "a self-serve quiz platform for HR
> teams to assess candidates". A grilling session on the project's purpose
> replaced it: selling an assessment *service* requires durable persistence and
> per-person records, which are deliberately not being built (see E11). What is
> left is selling *content*, which needs neither. The HR-shaped tickets in E6, E7
> and E8 are kept — a licensing buyer may well be building exactly that — but
> they are no longer what this project is for.

---

## Epics

| ID | Epic | Description |
|----|------|-------------|
| E1 | Bug Fixes | Correct broken or inconsistent behaviour in the existing codebase |
| E2 | Tech Debt | Clean up leftover code, dead code, and structural inconsistencies |
| E3 | Question Banks | Author and load questions for all planned quizzes |
| E4 | New Quizzes | Build domain + frontend for the remaining 8 quiz types |
| E5 | Persistence & Backend | Store results beyond the in-memory session |
| E6 | Candidate Experience | Improve the flow a candidate goes through during assessment |
| E7 | HR Dashboard | Give hiring managers a way to view, compare, and act on results |
| E8 | Security & Anti-Cheat | Protect assessment integrity |
| E9 | User Profile & History | Per-user historical scores and trends over time |
| E10 | Infrastructure | Deployment, scalability, environment management |
| E11 | Replayability | Give a returning player a reason to come back, without a durable store |
| E12 | Bank Licensing | Deliver the question banks to a paying vendor |
| E13 | Role Tracks | Group the banks under a job title and rate each branch from the tier a player reached |
| E14 | Accounts | Give a player an identity that survives a cleared browser, without taking the anonymous path away |
| E15 | Topic Selection | Let a player choose what a sitting covers, from subcategories worth choosing between |
| E16 | Bank Depth | Grow a converted bank until a player can sit it many times without meeting the same question |
| E17 | Architecture Bank Depth | Convert the architecture bank to categories, then take it to 400 the way E16 took Testing |
| E18 | Observability Bank Depth | Open the observability ledger, convert the bank to categories, then take it to 400. Complete 2026-09-08 |
| E19 | Code Quality Bank Depth | Convert the code quality bank to five categories, take its L2 ledger to L4, then take the bank to 400. Complete 2026-09-09 |
| E20 | DevOps Bank Depth | Convert the DevOps bank to five categories, take its L2 ledger to L4, then take the bank to 400. Rewritten on 2026-09-10 after a grilling session found a category the observability bank already owned. Complete 2026-09-10 |
| E21 | Agile Bank Depth | Convert the agile bank to six categories, take its L4 ledger to the gate, then take the bank to 400. Complete 2026-09-11 |
| E22 | Databases Bank Depth | Open a databases ledger, convert the bank to six categories, then take it to 400. Complete 2026-09-13 |
| E23 | Security Bank Depth | Convert the security bank to six categories, take its L2 ledger to the gate, then take the bank to 400. Complete 2026-09-15 |
| E24 | AI-Assisted Developer Track | Open a second role track with ten branches on AI prompting and development, each with its own ledger and bank. Complete 2026-10-31 |
| E25 | Vibe and Agentic Coding | Widen the AI-Assisted Developer track with a Vibe Coding branch and an Agent Specs & Planning branch, and take the agentic coding ledger to L3. Complete 2026-11-01 |

---

## How tickets are split

Split by **value, not by activity**. Before filing, answer: what is usable,
testable, or decided once *this ticket alone* is done? If the answer is "nothing
until the next one lands", it is half a story.

Use **SPIDR** to find the seam — Spike (answer a question), Path (one route
through a workflow), Interface (one way in), Data (a subset), Rules (simplest
case first). Aim for a thin vertical slice, not a component: slices should look
iterative, not like puzzle pieces.

The ten bank-then-quiz pairs in E3/E4 (QUIZ-010 with QUIZ-018, and so on) are a
layer split. A bank with no quiz is unreachable and a quiz with no bank has
nothing to serve, so neither half could be reviewed until both landed. They are
kept as history, not as a template.

See `.claude/skills/maintaining-the-backlog`, which carries the full rule and a
validator that warns on the detectable shape.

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
- No test or behaviour changes

---

### QUIZ-003 · Handle fetch errors on the frontend
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done

Every `fetch()` call across `GamePlay.vue`, `GameOver.vue`, `Statistics.vue`, and `GamePage.vue` has no `.catch()` handler. A network failure or non-2xx response silently leaves the UI in a broken state with no feedback to the user.

**Acceptance Criteria:**
- All fetch calls handle errors and surface a user-readable message
- A retry option is shown where appropriate (e.g., failed question load)
- No unhandled promise rejections in the browser console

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

**Options, in ascending cost. Not decided here:**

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
quiz. Nothing else in the product matters until this holds.

**Acceptance Criteria:**
- Starting a quiz, waiting 60 seconds on the name field, then submitting,
  succeeds against the deployed site
- The chosen option is recorded here with its reasoning, since options 2 and 4
  are different bets about what this product is
- A regression test covers the gap. Note that no unit test can catch this:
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

**Not verified against the deployed site.** The migration has not run on Neon,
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

**Not investigated: whether the pole sign is right.** `selectNextCategory`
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
- No `questionerType === 'x'` string comparisons remain in `GamePlay.vue`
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
- No change to what any test asserts. This is a move, not a rewrite: a test that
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

## E3 — Question Banks

### QUIZ-247 · A stem shared by two banks makes one of them show the other's evidence
**Type:** Bug | **Priority:** P1 | **Status:** ⬜ Not started

**Discovered by:** QUIZ-239 on 2026-09-10, when a rewritten DevOps question's
citation silently failed to appear

`generate-citations.mjs` keys the generated file by question stem alone, in a
single global namespace: `citationsByStem` maps a stem to its citations with no
area in the key. The generator **does** fail when two questions inside one area
share a stem, at the check that reports "share an identical question stem, so
citations cannot be keyed by text". It does not check across areas. When two
banks use the same stem, the last area written wins and the other's citations are
silently discarded.

**This is live and it is not small.** Measured on 2026-09-10 across every bank:

- **49 stems are shared by two or more banks.**
- **47 of those are cited**, so 47 stems currently resolve to one area's evidence
  while another area's question carries the same words.
- `What should you conclude?` is owned by four banks — code quality,
  observability, software testing and system design — and resolves to
  observability. The other three lose their evidence.

The affected banks are the four that E16 to E19 grew to 400 questions, which is
where the short interrogative stems come from. `converting-a-bank-to-categories`
already warns that short stems collide; the warning is scoped to one bank and the
collision is not.

**Two distinct symptoms, and the second is worse:**

1. A question shows **no** Evidence panel although its ledger reference resolves
   and `validate-citation-wiring.mjs` reports the area enabled.
2. A question shows **another bank's** Evidence panel. Before QUIZ-239 reworded
   six DevOps stems, two system design questions were displaying DevOps claims:
   `What does the evidence favour?` resolved to `devops-06` and `devops-20`, and
   `What does the evidence report?` to `devops-02`. Rewording the DevOps side
   returned both to `system_design-02` and `system_design-94`.

**Nothing catches it.** The ledger validates, the citation wiring validates, the
build is green and every test passes. It is QUIZ-226's family — a key that is not
unique — arriving through the global namespace rather than through a positional
index.

**DevOps is clean as of QUIZ-239** and holds zero cross-bank stem collisions. The
other banks are not, and every authoring round in any bank can add more.

**Acceptance Criteria:**
- `generate-citations.mjs` fails on a stem shared across areas, with the same
  clarity as the existing within-area check, naming both areas and both files
- The 47 existing collisions are resolved by rewording stems, and the ledger
  references are positional so no reference needs editing
- A note records which area each contested stem belonged to before the fix, so a
  reader can tell a repair from a regression
- Consider keying the generated file by area and stem rather than stem alone,
  which removes the class rather than the instances. That is a larger change and
  it is the durable one
- `converting-a-bank-to-categories` gains the cross-bank half of its
  duplicate-stem mistake

---

### QUIZ-248 · validate-quiz.mjs reports FAIL for every converted bank
**Type:** Tech Debt | **Priority:** P3 | **Status:** ⬜ Not started

**Discovered by:** QUIZ-241 running the quiz gate on DevOps after round 1

`validate-quiz.mjs` was written for `adding-a-quiz`, where a new bank has four
tier files and ten questions a tier. It asserts both, so it reports FAIL for
every bank a depth epic has grown:

```
FAIL  code-quality      missing: 5 tier files, expected 4
                        missing: 400 questions, expected 40 (10 per tier)
FAIL  observability     the same
FAIL  devops            the same, at 112
```

The fifth file it counts is the `*-categories.ts` declaration, which is not a
tier. The question count is a floor mistaken for an equality.

**The cost is that the gate stops being run.** Three banks now fail it for
succeeding, and E18 and E19 both shipped past it. A check that is red when
everything is right teaches people to skip it, and the accident it was written
for — a quiz wired to the lobby with no bank behind it — is still worth catching.

**Acceptance Criteria:**
- The tier-file count ignores `*-categories.ts`
- The question count is a minimum of ten a tier rather than exactly ten
- `validate-quiz.mjs` passes for `devops`, `code-quality`, `observability`,
  `software-testing` and `system-design`, and still fails for a quiz registered
  with no bank

---

### QUIZ-265 · Land the authoring-round scripts in a skill
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-13, as E22's second step. Four scripts under
`.claude/skills/converting-a-bank-to-categories/scripts/`, each taking a bank
directory or a ledger path like their neighbours:

| Script | Job | Refuses |
|---|---|---|
| `append-questions.mjs` | appends a batch to the tier arrays and writes each `<file>#<index>:key` into the ledger | a stem any of the seventeen bank directories already holds, or a batch that repeats one |
| `level-answers.mjs` | rewrites named wrong answers of named questions | an index below `--from`, or any fix that names `c` |
| `citation-entry-diff.mjs` | compares the generated citations file entry by entry against a git revision | exits 1 on any changed or removed entry |
| `claim-usage.mjs` | per line, which claims have a free slot under the ceiling | nothing; it reports |

The stem check reads every `*_questions/*.ts` under `domain/src`, so it runs
across every bank and not only the one being grown. Three tests in
`round-scripts.test.mjs` cover the two refusals and one append; run them with
`node --test`. The skill's step 7 names all four in order.

**What was not rebuilt:** the scratchpad versions themselves, which no session
can reach. These are rewritten from the ticket's description and E21's round
notes, and the append renders a question in the same shape the tier files
already use.

**Discovered by:** running E21's five rounds on 2026-09-11

Every round of 72 questions needed four scripts that exist only in a session
scratchpad: an append script that refuses a stem already used in any of the
fourteen banks and writes the ledger references by index; a levelling script
that rewrites wrong answers for a named key and searches only from the round's
first index, after an unbounded version touched a round-2 question; an
entry-level comparison of `practice-citations.ts` against `HEAD`, because a line
diff reported 37 removals that were only reordering; and a per-line claim-usage
report against the ceiling of five.

**What it cost:** every round collided on six to twenty first-draft stems and
needed 17 to 35 answers levelled. Without the stem check, QUIZ-247's defect
recurs on the first draft, which QUIZ-258 showed. E22 on Security will need all
four on its first round.

**Acceptance Criteria:**
- The four scripts live under `.claude/skills/converting-a-bank-to-categories/scripts/`
  or `sharpening-quiz-questions/scripts/`, whichever owns the check, and take a
  bank directory and a ledger path like their neighbours
- `converting-a-bank-to-categories` names them in its round procedure
- The stem check runs across every bank, not only the one being grown

---

### QUIZ-010 · Author System Design question bank (40+ questions)
**Type:** Content | **Priority:** P1 | **Status:** ✅ Done

**Shipped, reopened, and closed again 2026-08-30.** The bank shipped long ago and
was reopened because seven questions carried a single tag against its own two-tag
criterion. QUIZ-064 replaced all 40 questions and every one now carries two tags,
so the criterion is met and `validate-quiz.mjs` reports `PASS system-design`.
Verified against the code, not against the commit that closed QUIZ-064.

Questions covering: distributed systems, CAP theorem, database selection, caching strategies, API design, scalability patterns, load balancing, microservices vs monolith trade-offs.

**Format:** Same 6-answer format as `senior_dev.ts`. Difficulty tiers: architect / principal / staff / distinguished.

**Acceptance Criteria:**
- Minimum 40 questions across 4 difficulty tiers (10 each)
- Each question has at least 2 relevant `tags`
- Questions are loaded and served by a `SystemDesignQuestioner`

**Reopened 2026-08-29.** The bank shipped and was marked complete, but it fails
its own second criterion: seven questions in `system_design_questions/` carry a
single tag. `validate-quiz.mjs` reports `FAIL system-design` for exactly this.

The criterion matters because tags drive the strongest and weakest topic
sections, and `getStrongestTopics` ignores any tag with fewer than two
questions, so a single-tag question is invisible in the result. `security` has
the same defect on one question; `devops` and `agile` were fixed in `d229eec`.

Shipped is not done. Closing this means giving those seven questions a genuine
second tag, not relabelling the ticket.

---

### QUIZ-011 · Author DevOps & Cloud question bank (40+ questions)
**Type:** Content | **Priority:** P1 | **Status:** ✅ Done

Questions covering: CI/CD pipelines, container orchestration (Kubernetes), cloud provider services (AWS/Azure/GCP), infrastructure-as-code, observability, incident management.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

---

### QUIZ-012 · Author Agile & Team Practices question bank (40+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

Questions covering: scrum ceremonies, sprint planning, kanban flow, estimation techniques, retrospective formats, team health metrics, delivery metrics (cycle time, DORA).

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

---

### QUIZ-013 · Author Security Awareness question bank (40+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

Questions covering: OWASP Top 10, secure coding practices, authentication/authorisation patterns, common CVE patterns, encryption fundamentals, supply chain security.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

---

### QUIZ-014 · Author Data Structures & Algorithms question bank (40+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

Questions covering: time/space complexity, sorting algorithms, trees/graphs, dynamic programming, common interview patterns.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

---

### QUIZ-015 · Author Frontend Specialisation question bank (40+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

Questions covering: accessibility (WCAG), browser rendering pipeline, performance optimisation, modern CSS, web APIs, framework-agnostic component architecture.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

---

### QUIZ-016 · Author Code Quality & Clean Code question bank (40+ questions)
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done

Questions covering: SOLID principles, refactoring patterns, code smells, test-driven development, design patterns, coupling/cohesion.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

**Shipped:** `domain/src/code_quality_questions/` — `clean_coder.ts`,
`code_reviewer.ts`, `principal_engineer.ts`, `software_craftsperson.ts`, 10
questions each, every question carrying at least 2 tags.

`docs/research/practice/code_quality.md` exists at maturity L1, so the area has
a claims ledger but no graded claims and no question keys it yet.

---

### QUIZ-017 · Author Leadership & Communication Style personality bank (24+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

A Likert-scale personality assessment (like MBTI) focused on leadership and communication preferences. Dimensions: Directive vs Facilitative, Analytical vs Intuitive, Task-Focused vs People-Focused, Assertive vs Collaborative.

**Acceptance Criteria:**
- Minimum 24 questions (6 per dimension)
- Compatible with `MBTIQuestioner`-style Likert scoring

---

### QUIZ-047 · Author Software Testing Practices question bank (40+ questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

Questions covering: unit vs integration vs e2e testing, TDD/red-green-refactor, mocking and test doubles, test coverage metrics, flaky test causes and fixes, assertion design, testing pyramids, CI test strategy.

**Acceptance Criteria:**
- Same format and criteria as QUIZ-010

**Shipped:** `domain/src/software_testing_questions/` — `junior_tester.ts`,
`mid_tester.ts`, `senior_tester.ts`, `staff_tester.ts`, 10 questions each.

This is the only bank in the short form: `setup` carries the scenario, the stem
is one sentence, and every answer is 1-3 words. It is also the only area whose
questions are traced to evidence — `docs/research/practice/software_testing.md`
is at maturity L4 and 32 of the 40 questions key a graded claim, generated into
`domain/src/generated/practice-citations.ts` by `scripts/generate-citations.mjs`
and gated by `npm run build` in `domain/`.

---

### QUIZ-049 · Author Work Style & Character Traits question bank (99 questions)
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

The authoring half of a nine-factor work-style self-assessment. The bank holds 99 questions — 11 per factor — and a sitting asks all of them (see QUIZ-050). Because every candidate answers the same instrument, factor scores are directly comparable between sittings and between candidates in a cohort; only the question order varies.

Each question is a first-person statement or a short situational scenario; answers carry a weighted score rather than being right or wrong (e.g., "You hesitate" = 3, "You refuse" = 1, "You agree immediately" = 5). Every question is tagged with exactly one of the nine factors so results can be rolled up per factor.

**Factors and bank sizes:**

| Tag | Factor | Bank size |
|-----|--------|-----------|
| `patience` | Patience | 11 |
| `communication` | Good Communication Skills | 11 |
| `cooperation` | Cooperation with Peers | 11 |
| `do-it-now` | Do It Now Approach | 11 |
| `ownership` | Responsibility and Ownership | 11 |
| `perseverance` | Commitment and Perseverance | 11 |
| `attention-to-detail` | Attention to Detail | 11 |
| `openness-to-change` | Openness to Change | 11 |
| `locus-of-control` | Locus of Control | 11 |
| | **Total** | **99** |

Sample questions per factor (see `9-questions-example.md` for the full seed set):
- **Patience** — "If you had to share a room with a distant cousin for a week:" / "Your friend arrives 45 minutes late for an appointment:"
- **Communication** — "I show genuine interest when people are talking to me, whatever the subject may be."
- **Cooperation** — "When working in a team, I prefer to take up individual assignments."
- **Do It Now** — "I quickly lose interest in a project once it is up and running."
- **Ownership** — "I see myself as someone who does a thorough job."
- **Perseverance** — "I hold my standard even when the deadline is tight."
- **Attention to Detail** — "I just do not notice the little things that other people do."
- **Openness to Change** — "I see myself as someone who is curious about many different things."
- **Locus of Control** — "My life is controlled by accidental happenings."

**Acceptance Criteria:**
- 99 questions total, exactly 11 in every one of the nine factors
- Each question carries exactly one factor tag from the nine listed
- Answers are weighted (not correct/incorrect) — each option has a score contributing to its factor total
- Every answer set uses the same weight range (1–5), so questions within a factor are directly comparable
- Reverse-scored questions (e.g., "I see myself as someone who can be somewhat careless") are explicitly flagged so scoring can invert them
- Every factor carries at least three reverse-scored questions, so a candidate who agrees with everything cannot score high without contradicting themselves
- Questions are loaded and served by a `WorkStyleQuestioner`

**Shipped:** `domain/src/work_style_questions/` — nine factor files plus an
`index.ts` re-exporting them, 11 questions each.

Evidence review is partial: `docs/research/work-style/` holds a cited note for
`locus-of-control` only, so the other eight factors are still authored on
intuition. `research-backed-questions` owns closing that, one factor per run.

---

### QUIZ-063 · Bring the Security Awareness bank up to standard
**Type:** Content | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-092

**Shipped 2026-08-30**, four commits, one per tier file. All 40 questions were
Replace rather than Reword: every stem was "What is X?" and every `c` a 25 to 35
word definition against 10-word distractors, and a definition at three words is a
vocabulary item the short form bans.

The bank is now entirely short form, with `setup`, one-sentence stem, six 1-3
word options and an `explanation` on all 40. **0 flags on `short-form-stats.mjs`
and 0 on `question-friction.mjs` across the directory**, no dashes, 72 questions
cited across two areas, `validate-quiz.mjs` PASS on `security`, 174 tests, build
and lint green. `security` was added to `ENABLED_AREAS` so the citations resolve
and the build gate covers them.

40 claims keyed. Nine folklore distractors landed across the four tiers, short of
the one-per-question the criteria first asked for; the shortfall was accepted
deliberately and the reasoning is in `security.md` under `## Open gaps`.

**Seven keyable claims remain uncovered:** security-03, 07, 11, 18, 26, 29, 30.
They are not a defect, since the tiers are full at ten questions each and
displacing a keyed question to cover them would be a straight swap. They are
where a future question goes if one of these forty is ever retired.
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

> **Amended 2026-08-30, twice over.**
>
> **Convert to the short form**, not prose with setup and explanation bolted on.
> `setup` carries the scenario, `question` is one sentence, every answer is one to
> three words. At three words a length deviation and a grammatical shape tell
> **cannot exist**, so both gates below stop being a fight to win forty times and
> become impossible to fail. `junior_tester.ts` is the reference.
>
> Measured 2026-08-30: 40/40 length flags, 20/40 parallelism, 0 `setup`, 0
> `explanation`. And a fourth defect no gate measures — nearly every stem is
> "What is X?" or "What is the difference between X and Y?", so the bank tests
> vocabulary rather than judgement. `security_engineer.ts#1` puts a 30-word
> parenthetical definition in `c` against 10-word distractors; it is pickable
> without being read. The short form is what fixes that, not a trim.
>
> **Security now gets an evidence ledger (QUIZ-092), so this ticket keys claims.**
> The original text said "no ledger work in this ticket". That still holds — this
> ticket does not *research* — but it now *reads* the ledger and records
> references, which is what makes an explanation say what was measured rather than
> what sounds right. It cannot start until QUIZ-092 reaches L2, because only
> `strong` and `moderate` claims may key an answer.

The worst-off bank of the nine. **All 40 questions** are flagged by
`answer-length-stats.mjs`, which the skill reads as a systematic tell rather than
noise: the correct answer is consistently longer than the wrong ones, so a
candidate can score above chance without knowing any security. A further 20 are
flagged by `option-parallelism.mjs`, and no question carries a `setup` or an
`explanation`.

`sharpening-quiz-questions` owns the rewrite. Both gates and the setup and
explanation fields land in one pass per file, because trimming for length is what
creates the shape tells the second gate catches — fixing them separately means
fixing them twice.

**Value alone:** the security quiz stops being guessable from answer length, and
starts explaining itself after each answer.

**Acceptance Criteria:**
- All four `security_questions/*.ts` files are in the short form: `setup` holds
  the scenario, `question` is one sentence, all six answers are one to three
  words, and every question carries an `explanation`
- `short-form-stats.mjs` and `question-friction.mjs` pass on the directory
- No em dash, en dash, or lone colon-gloss anywhere in the bank
- Each question keys a `strong` or `moderate` claim from
  `docs/research/practice/security.md`, recorded in that claim's `Questions`
  column as `<file>#<index>:<role>`. Where no claim genuinely fits, the question
  is left uncited and the gap is named under the ledger's `## Open gaps`. A
  contrived reference is worse than an honest gap
- Distractors draw on real `folklore`-graded beliefs wherever the ledger has one
  that fits, since that is what makes a question measure calibration instead of
  recall. **Where none fits, leave the distractors invented and record the gap**
  rather than manufacturing a folklore row to fill a quota. Grading something
  `folklore` on a shallow search is the failure the rubric warns about most, and
  a contrived row costs more than a plain wrong answer. Amended 2026-08-30 after
  the first two tiers reached five of ten and two of ten; the reasoning is in
  `security.md` under `## Open gaps`
- No index is reordered or deleted. Ledger references are `file#index`, so a moved
  question silently re-points at another claim
- `npm run generate:citations`, then
  `cd domain && npm test -- --run && npm run build && npm run lint`
- **No research in this ticket.** Grading claims is QUIZ-092. This ticket reads
  the ledger and writes questions against it

**One tier file per sitting**, prompting between files, per the skill's
Short-Form Conversion process.

---

### QUIZ-064 · Bring the System Design bank up to standard
**Type:** Content | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-094

**Shipped 2026-08-30**, four commits, one per tier. All 40 questions were Replace:
every stem was "What is X?" with a long definition in `c`.

The bank is short form throughout, with `setup`, a one-sentence stem, six 1-3 word
options and an `explanation` on all 40. **0 flags on `short-form-stats.mjs` and 0
on `question-friction.mjs` across the directory**, no dashes, 112 questions cited
across three areas, `validate-quiz.mjs` PASS on `system-design`, 174 tests, build
and lint green. `system_design` added to `ENABLED_AREAS`.

**The CAP question was keying the folklore.** It marked "can guarantee at most two
of three" correct and parked the accurate statement in `d`, which is never
displayed. Three questions now cover it properly: when CAP actually binds
(`architect#1`), what explicit partition handling buys (`distinguished#1`), and
what its critics dispute (`distinguished#2`).

**A regime rule is enforced in the questions themselves.** `architect#3` and
`principal#1` compare a monolith against microservices and key opposite answers,
because replication state decides it. Both state their regime in the setup. So do
`principal#7` and its pair. A future question comparing the two without saying
whether anything is replicated should be rejected.

41 claims keyed, 6 folklore distractors placed. **Five keyable claims remain
uncovered:** system_design-04, 06, 08, 24, 39, 46. The tiers are full at ten, so
covering them means displacing a keyed question.
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

**Amended 2026-08-30 to match QUIZ-063.** Convert to the short form and key the
ledger; do not bolt `setup` and `explanation` onto the prose. Read QUIZ-063 first,
which carries the full argument for the form.

The same systematic length tell as QUIZ-063: **all 40 questions** flagged by
`answer-length-stats.mjs`, plus 10 by `option-parallelism.mjs`, and no `setup` or
`explanation` anywhere in the bank.

Worth doing beside QUIZ-063 rather than after it, since the same rewrite habit
produced both and the fix is the same shape.

**Value alone:** the system design quiz measures architectural judgement instead
of rewarding whoever notices the long option.

**Acceptance Criteria:**
- All four `system_design_questions/*.ts` files are in the short form: `setup`
  holds the scenario, `question` is one sentence, all six answers are one to three
  words, and every question carries an `explanation`
- `short-form-stats.mjs` and `question-friction.mjs` pass on the directory
- No em dash, en dash, or lone colon-gloss anywhere in the bank
- Each question keys a `strong` or `moderate` claim from
  `docs/research/practice/system_design.md`, recorded as `<file>#<index>:<role>`.
  Where none fits, the question stays uncited and the gap is named under
  `## Open gaps`
- At least one distractor per question is a real `folklore`-graded belief
- No index is reordered or deleted
- `npm run generate:citations`, then
  `cd domain && npm test -- --run && npm run build && npm run lint`
- **No research in this ticket.** That is QUIZ-094

**One tier file per sitting**, prompting between files.

**Shipped:** all four tiers in the short form against QUIZ-093's L2 ledger.
`short-form-stats.mjs` reports **0 of 40 flagged**, friction is inside budget on
every question, no em or en dashes, and `validate-quiz.mjs` passes. `dsa` added
to `ENABLED_AREAS`.

**15 of 40 questions cited, and the other 25 are the designed outcome.** They
are the mathematics: complexity of an operation, why an operation costs what it
does, the mechanics of a named algorithm. The ticket said not to force it and it
was not forced. Twelve vocabulary items ("What is Big O?", "What is a hash
table?", "What is a red-black tree?") were Replaced, because a definition
compressed to three words is exactly what the short form bans; the scenario
questions were converted and kept.

**The folklore rows landed where they should.** `junior_developer.ts#4` is
insert-into-the-middle, where the linked list has the better complexity and
loses on cache behaviour, and `principal_engineer.ts#7` is why databases index
with B-trees when red-black trees are also logarithmic. Both explanations state
outright that the complexity analysis is not wrong, only that it does not model
locality, which QUIZ-093 required and is the failure mode that would have made
this bank worse than the one it replaced.

Unplanned but worth keeping: the interviewing claims carried four questions
(`junior#1`, `software_engineer#9`, `senior#9`, `principal#1`). That cluster is
the strongest evidence in the DSA ledger and is not about algorithms at all,
which is a hint for E12 rather than for this bank.

---

### QUIZ-065 · Bring the Agile & Team Practices bank up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

**Shipped 2026-08-30**, four commits, one per tier. All 40 questions are short
form with `setup` and `explanation`, **0 flags on `short-form-stats.mjs` and 0 on
`question-friction.mjs`** across the directory, no dashes, `validate-quiz.mjs`
PASS, 135 questions cited repo-wide.

**This bank was Reword-heavy, not Replace-heavy**, unlike security and system
design where all 80 questions were Replace. Its stems were already scenarios, so
the work was splitting them into `setup` plus a one-sentence question and
shrinking the prose options. Worth knowing before the remaining banks: the
starting state varies more than the two converted areas suggested.

**Four keys were wrong and the ledger had already said so.** `scrum_master#6`
asserted a method-to-context fit contradicted by agile-07; `enterprise_coach#4`
claimed feature teams outperform, which agile-40 pushes back on;
`enterprise_coach#9` rested on agile-09, graded `unsupported` and barred from
every role. A fourth was found during conversion: `enterprise_coach#3` stated
Conway's Law as certain, while agile-45 says mirroring does not necessarily apply
to software and agile-46 says open-source largely does not obey it. All four now
key a supported claim, and the ledger's L4 notes record the fixes in place.

23 of 40 questions key a claim. The 17 that do not are the ones the ledger's own
analysis says should not: four belong to the devops ledger when it reaches L4,
several are definitional, and the rest sit on named gaps where fourteen queries
established nothing. Their explanations say so rather than implying evidence.

**Zero folklore distractors**, because `agile.md` holds exactly one folklore
claim and it concerns SAFe productivity, an enterprise-tier topic. Same shortfall
as the previous two areas, recorded rather than manufactured.

The ledger's `Banks:` line now includes `team_member.ts`, on the reason
`software_testing` lists `junior_tester.ts`: every candidate starts at the entry
tier and most never leave it.

> **QUIZ-095 enabled agile citations before this ran**, which QUIZ-070 warned
> against. Nine `key` references now resolve against the current stems, and
> `generate-citations.mjs` exits non-zero on a reference that stops resolving, so
> **rewriting these stems will break the build until they are re-keyed.** That is
> the tripwire working rather than a problem: re-key as part of this ticket, in
> the same commit as the rewrite.
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

Answer length is fine — 1 flag across 40. The problems are shape and silence: 16
questions flagged by `option-parallelism.mjs`, and no `setup` or `explanation` on
any of the 40.

**This bank is the one where order bites.** `agile.md` already carries 9 `key`
references, and the generator keys citations to stem text and fails the build
when one no longer resolves. Rewriting these stems therefore breaks those nine,
and re-resolving them belongs in this ticket rather than being discovered by
QUIZ-069.

**Value alone:** the agile quiz explains its answers, and its nine existing
evidence links survive the rewrite instead of blocking it.

**Acceptance Criteria:**
- All four `agile_questions/*.ts` files carry a `setup` and an `explanation` on
  every question
- Both sharpening gates report no unaccepted flags
- The 9 existing `key` references in `docs/research/practice/agile.md` point at
  the reworded stems
- `node scripts/generate-citations.mjs --area agile --dry-run` resolves every
  reference
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Shipped:** all four tiers converted to short form against the L2 ledger from
QUIZ-096. Every question was a Replace: the bank was 40 definitional "What is
X?" items and carried no `setup` or `explanation` at all. 36 of 40 now key or
carry a claim; `code_quality` was added to `ENABLED_AREAS`, without which the
citations resolve and reach no player. `Banks:` widened to include
`code_reviewer.ts`, matching what `software_testing` did with `junior_tester`.
Four folklore rows land as distractors: SOLID and patterns on
`clean_coder.ts#8`, metrics-capture-perceived-improvement on
`software_craftsperson.ts#10`, Cognitive Complexity on `code_reviewer.ts#10`.
`principal_engineer.ts#7` to `#10` are deliberately uncited, on legacy-code
practice, which two research passes confirm no claim reaches. Gates: friction
clean on all 40, 3 shape flags accepted because in each the deviating option is
a, e or f, so nothing marks `c`. Pre-existing lint errors in `mbti-questioner`
and `work-style-bank.test` are unrelated and left alone.

---

### QUIZ-066 · Bring the Data Structures & Algorithms bank up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-093
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

**Amended 2026-08-30 to match QUIZ-063.** Convert to the short form. QUIZ-071
resolved the ledger question: DSA gets one, filed as QUIZ-093.

2 length flags and 14 parallelism flags across 40, and no `setup` or
`explanation` on any question.

**Expect most of this bank to stay uncited, and do not force it.** QUIZ-093's
ledger is deliberately thin: complexity is mathematics and has nothing to grade.
A question about hash lookup cost is a fine question and will never key a claim.
Only the questions touching how people *reason* about algorithms have literature
behind them. Uncited questions here are the norm, not a shortfall to close.

**Value alone:** the DSA quiz reads as a set of situations rather than a
vocabulary test, and explains each answer.

**Acceptance Criteria:**
- All four `dsa_questions/*.ts` files are in the short form, with an
  `explanation` on every question
- `short-form-stats.mjs` and `question-friction.mjs` pass on the directory
- No em dash, en dash, or lone colon-gloss anywhere in the bank
- Questions that genuinely fit a `strong` or `moderate` claim in
  `docs/research/practice/dsa.md` key it and are recorded there. **A low citation
  count is an accepted outcome**, and `## Open gaps` says which parts of the bank
  no claim can reach
- No `explanation` states a mathematical fact as though it were a research finding
- No index is reordered or deleted
- `npm run generate:citations`, then
  `cd domain && npm test -- --run && npm run build && npm run lint`
- **No research in this ticket.** That is QUIZ-093

**One tier file per sitting**, prompting between files.

---

### QUIZ-067 · Bring the Code Quality & Clean Code bank up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

The cleanest of the six on length — 0 flags — but 12 parallelism flags, and no
`setup` or `explanation` on any of the 40.

**Value alone:** the code quality quiz explains why the answer was the answer,
which is the half candidates learn from.

**Acceptance Criteria:**
- All four `code_quality_questions/*.ts` files carry a `setup` and an
  `explanation` on every question
- Both sharpening gates report no unaccepted flags
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

---

### QUIZ-068 · Bring the DevOps & Cloud bank up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

**Shipped 2026-08-30**, four commits, one per tier. All 40 questions are short
form with `setup` and `explanation`, `validate-quiz.mjs` PASS, 142 questions
cited repo-wide.

**This ticket also wired the area.** `devops.md` had 16 keyable claims and zero
question references before today, so the research reached nobody. `devops` is now
in `ENABLED_AREAS` and 7 questions key claims.

**Five tool-recall questions were replaced with evidence-keyed ones**, which the
evidence skill permits explicitly: tiers are full at ten, so evidence questions
displace rather than accumulate. This is the gap that skill's own overview names,
that roughly four of forty devops questions touched anything the research speaks
to. Terraform-the-definition and the three pillars of observability became
questions on what mature CI/CD buys (devops-02), what feature toggles cost
(devops-17 and -18), what shortening a build trades against (devops-22), what
blocks adoption when the tools are already bought (devops-10), and what the
evidence favours over long-lived branches (devops-06 with devops-20).

**The rookie tier stays uncited and out of the `Banks:` line.** That is the
opposite of the widening applied to security, system design and agile, and the
reason is the tier's content: containers, Dockerfiles and cloud regions are
definitions rather than claims, and `evidence-based-practice-questions` excludes
devops rookie by name.

**One flag accepted rather than fixed:** `rookie#6`'s `b` parses as an action
where the other five parse as noun-phrases, across three rewordings. It is not
`c`, and a lone deviant that is not the key gives nothing away.

**A defect worth recording: `staff#4` shipped from the first draft with the
correct answer in `b` and a wrong answer in `c`.** Nothing catches that. The
gates measure shape, length and friction, and the citation generator only checks
that references resolve. It was found by eye during the flag loop. Every `c` in
the bank was then re-read against its question.
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

1 length flag and 10 parallelism flags across 40, and no `setup` or `explanation`
on any question.

**Value alone:** the DevOps quiz explains its answers, and stops leaking the
correct one through grammatical shape.

**Acceptance Criteria:**
- All four `devops_questions/*.ts` files carry a `setup` and an `explanation` on
  every question
- Both sharpening gates report no unaccepted flags
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

---

### QUIZ-069 · Enable evidence citations for Frontend Specialisation
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

The cheapest evidence win in the backlog, and the only one that can start today.
`frontend_questions/` already carries a `setup` and an `explanation` on all 40
questions and passes both sharpening gates, so its stems are stable and nothing
here will be redone. `docs/research/practice/frontend.md` holds 20 claims and
**zero** question references.

Steps 1 through 4 of `docs/research/practice/README.md`. The judgement-heavy part
is step 1, filling the `Questions` column; `evidence-based-practice-questions`
owns it.

**Value alone:** frontend candidates see an Evidence panel on the questions that
have one, which today only the software testing quiz offers.

**Acceptance Criteria:**
- `docs/research/practice/frontend.md` links claims to `frontend_questions`
  stems in the `Questions` column
- `validate-ledger.mjs` passes on the ledger
- `frontend` is added to `ENABLED_AREAS` in `scripts/generate-citations.mjs` and
  `practice-citations.ts` is regenerated and committed with the ledger
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Shipped:** `frontend` added to `ENABLED_AREAS`, the ledger wired, everything
green. The result is one citation, not the five to seven the ledger predicted:
`senior_frontend.ts#3` keys `frontend-08`, and no other stem in the forty is
reached by a graded claim.

**The ticket's premise was wrong twice over.** It called this "the cheapest
evidence win and the only one that can start today". QUIZ-097 found the first
error, that the ledger was ungraded. This found the second: the bank's stems
being stable is what makes it cheap to wire and is exactly why there is nothing
to wire. Those forty questions were written before the ledger existed and test
what the platform specifies. The four candidates the L1 pass nominated were read
individually and rejected; a claim sitting adjacent to a question does not key
it, and recording adjacency would make the Evidence panel decorative. Reasoning
in `frontend.md`'s `## Open gaps`. QUIZ-098 files the real fix.

---

### QUIZ-098 · Convert the Frontend bank to key its ledger
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** QUIZ-069, which wired the ledger and got one citation out of
forty questions.

`frontend.md` reached L2 with 26 keyable claims and the bank keys one of them.
The bank is not defective: it passes both sharpening gates, carries a `setup`
and an `explanation` throughout, and its questions are good. They test what the
platform specifies, which is a different thing from what the evidence corrects,
and no amount of wiring closes that gap.

The fix is the treatment `code_quality` got in QUIZ-067: choose claims per tier
first, then replace questions at the same indices. Unlike code quality this is
**not** a whole-bank rewrite. Most of these forty questions should survive
untouched, because the box model and the microtask queue are worth testing and
no ledger will ever reach them. `frontend.md`'s `## Open gaps` names which.

Aim at the three folklore rows, which is where a frontend candidate most
plausibly holds a wrong belief: accessibility overlays make a site conformant
(`-21`), the per-100ms conversion figures transfer between sites (`-28`), and a
high lab score means users experience the page as fast (`-29`, already keyed
once).

**Value alone:** the frontend quiz starts correcting beliefs rather than only
checking platform recall, on the subset where evidence exists.

**Acceptance Criteria:**
- At least one tier converted, each new question keying a `strong` or
  `moderate` claim
- Questions that test specification behaviour are left alone and the ledger
  says why
- Both sharpening gates report no unaccepted flags
- `node .claude/skills/keying-a-bank-to-its-ledger/scripts/validate-citation-wiring.mjs`
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Shipped:** `principal_frontend.ts` replaced in full. Ten new questions key ten
claims, and the area went from **1 reference to 16**. All three folklore rows
are placed: `-21` on `#3`, `-28` on `#6`, `-29` on `#9`. Both short-form gates
report 0 of 40. Lower tiers untouched.

**The top tier was the right one and the only one.** Every question in it was
API recall: `IntersectionObserver`, `will-change`, hydration, `ResizeObserver`,
container queries, `requestIdleCallback`, the `postMessage` transfer list. Those
are correct questions and the wrong questions for a principal tier, where
judgement about evidence belongs. The three lower tiers keep the box model, the
cascade and the microtask queue, which is what the ticket asked for: replacing
them to raise a coverage number would make the bank worse.

**Thirteen keyable claims stay uncovered.** A tier holds ten questions, so a
fourteenth claim costs one of these ten. That is the designed outcome.

**One good question was displaced and is filed as QUIZ-104**, not fixed here.

---

### QUIZ-070 · Enable evidence citations for Agile & Team Practices
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-065
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

`agile.md` is the second-largest ledger — 65 claims — and already carries 9 `key`
references, so the README calls it ready for steps 2 to 4. It is not ready
*first*: QUIZ-065 rewrites these stems, and the generator fails on a reference
that no longer resolves. Doing this before QUIZ-065 means doing the links twice.

**Value alone:** the agile quiz gains an Evidence panel, and the largest unwired
ledger in the repo stops being research nobody can see.

**Acceptance Criteria:**
- The `Questions` column covers the agile banks, not only the 9 already linked
- `validate-ledger.mjs` passes
- `agile` is added to `ENABLED_AREAS` and the generated file is regenerated and
  committed alongside
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Shipped:** by QUIZ-065, not separately. Verified against the code on
2026-08-30 rather than promoted from the table: `agile.md` carries 27
references spread over all four banks, `agile` is in `ENABLED_AREAS`,
`validate-ledger.mjs` and `validate-quiz.mjs` both pass, and the generator
reports 23 of 40 questions cited (team_member 8, enterprise_coach 8,
scrum_master 4, agile_coach 3).

**The remaining 17 stay uncited deliberately**, and this was checked question by
question rather than assumed. They split two ways. Most are definitional and no
claim reaches them: lead time against cycle time, what the Manifesto values, the
Definition of Done, the shape of a burndown. The rest sit on things this ledger
names as gaps in its own `## Open gaps` and therefore cannot be keyed at all:
`team_member.ts#10` and `enterprise_coach.ts#8` both rest on velocity inflating
under a target, which fourteen queries across four passes established nothing
about, and `agile_coach.ts#8` rests on a trust pyramid that is practitioner
assertion. 34 keyable claims remain uncovered; covering one means displacing a
question, which is QUIZ-065's territory and not this ticket's.

---

### QUIZ-071 · Decide whether DSA, Security and System Design get evidence ledgers
**Type:** Spike | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** the decision is **all three get a ledger**, taken 2026-08-30. Filed
as QUIZ-092 (security), QUIZ-093 (DSA) and QUIZ-094 (system design). The bank
tickets QUIZ-063, QUIZ-066 and QUIZ-064 now depend on them.

The reasoning below argued security was a clear yes and the other two were not,
because complexity theory has nothing to grade. **That argument was answered
rather than accepted**, and the answer is the `frontend` precedent: an area does
not need a fully citable bank to deserve a ledger. `frontend` was moved in on
2026-08-28 knowing most of its bank would stay uncited forever, because the few
subjects that *do* have literature are the ones a candidate can hold a wrong
belief about. DSA and system design are the same shape. Each ledger states its own
bounds and its `## Open gaps` names the parts of the bank no claim can reach.

`evidence-based-practice-questions` lists `dsa` under **Out permanently**. That
line is now wrong and QUIZ-093 amends it.
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

Six areas have a ledger under `docs/research/practice/`. These three have none,
and it is not obvious they should. The evidence apparatus grades empirical claims
about *practices* — does TDD reduce defects, does pairing help review. A question
about the complexity of a hash lookup is not that kind of claim: it is settled
computer science with nothing to grade, and forcing it into the ledger format
would produce citations that add ceremony and no information.

Security may differ from the other two — practice claims about password rotation
or security training effectiveness are exactly the contested empirical ground the
ledger was built for.

The output of this ticket is the answer, written down. No ledger is authored here.

**Value alone:** three areas stop sitting in an undefined state, and whoever
picks up the next evidence ticket knows whether these are on the list.

**Acceptance Criteria:**
- A short note in `docs/notes/` records the decision per area, with the reason
- If any area is a yes, its ledger ticket is filed with the next free id
- If an area is a no, `docs/research/practice/README.md` says so, so the question
  is not reopened by the next person to notice the gap

---

### QUIZ-096 · Grade the code quality ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Blocks:** QUIZ-067
**Discovered by:** planning E3 on 2026-08-30.

`docs/research/practice/code_quality.md` sits at L1 with 29 claims and **zero
graded**, so nothing in it may key an answer. QUIZ-067 assumes a usable ledger
and cannot start.

The mechanism is in QUIZ-092 and is not repeated. One rung per run, so this is a
single L1 to L2 invocation.

**Aim some queries at practitioner belief, not only at findings.** `security` and
`system_design` both finished short of the folklore distractors the rubric wants,
because a findings-only pass produces none. Code quality is the richest folklore
ground in the repo, since most of its practitioner literature is assertion.

**Value alone:** a graded account of what is known about code quality practice.

**Acceptance Criteria:**
- `code_quality.md` at Maturity L2 with every claim graded
- Folklore rows added for the beliefs the findings correct
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/code_quality.md`
- **No questions authored here.** That is QUIZ-067

**Shipped:** `code_quality.md` at L2, 42 claims — 11 `strong`, 22 `moderate`,
4 `contested`, 5 `folklore`. Four queries, two of them aimed at belief rather
than findings, which is what produced the folklore rows: small functions aid
comprehension (`-31`), metrics capture developer-perceived improvement (`-34`),
SOLID improves maintainability (`-37`), GoF patterns improve quality (`-38`),
Cognitive Complexity beats traditional measures (`-40`). The belief-query shape
is the transferable part and is recorded in `## Open gaps`. Twenty keyable
claims are uncovered and all 30 in-scope questions are definitional, so
QUIZ-067 is a total replacement. Not reached: DRY, YAGNI, Law of Demeter,
legacy-code practice, comment conventions.

---

### QUIZ-097 · Grade the frontend ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Blocks:** QUIZ-069
**Discovered by:** planning E3 on 2026-08-30.

Same defect as QUIZ-096. `frontend.md` is at L1 with 20 claims and **zero
graded**, so QUIZ-069's premise that it is "the cheapest evidence win and the
only one that can start today" was wrong: the column it wants to fill has nothing
keyable to fill it with.

`frontend`'s scope is deliberately narrow, per
`evidence-based-practice-questions`: accessibility conformance and what automated
checking catches, lab against field performance measurement, and comprehension of
the code implementing both. Most of the bank stays uncited forever and that is
correct.

**Value alone:** the frontend claims become usable, and the ledger stops being
research nobody can act on.

**Acceptance Criteria:**
- `frontend.md` at Maturity L2 with every claim graded
- `## Open gaps` still names the parts of the bank no claim can reach
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/frontend.md`
- **No questions authored here.** That is QUIZ-069

**Shipped:** `frontend.md` at L2, 29 claims — 7 `strong`, 18 `moderate`, 1
`contested`, 3 `folklore`. Two queries, both aimed at belief, reusing the shape
that worked on QUIZ-096: accessibility overlays make a site conformant (`-21`),
the per-100ms conversion figure transfers between sites (`-28`), and a high lab
performance score means users experience the page as fast (`-29`). `-12` moved
to `contested` because the famous two-second tolerance figure is the least
supported of the three numbers in the literature. The ceiling on cited questions
stays five to seven of forty and the reason is the bank, not the ledger. Not
reached: SPA and bundle-size claims, design systems, mobile-first as a practice.

---

### QUIZ-072 · Bring the developer bank up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the bank alignment sweep — `docs/notes/2026-08-29-bank-alignment.md`

**Rewritten 2026-08-30.** This was a spike asking whether to sharpen, curate or
abandon the bank. That question is answered: **sharpen it.** `dev_questions/` is
the only bank in the repo that grew from real use rather than from a quiz ticket,
and it is the one the other nine are imitations of. It is not the candidate for
cutting.

The bank is 552 questions across five files against 40 everywhere else, with no
`setup`, no `explanation`, no ledger, 69 length flags and 72 parallelism flags.

**Do this last**, after QUIZ-063 through QUIZ-071. Those banks are 40 questions
each and will have taught whoever does this what one pass actually costs.

#### Scope, corrected 2026-08-30

An earlier revision of this ticket scoped the work to 200 questions, because
`TieredQuestioner` truncated every tier to the smallest and 349 of the 552 could
never be served. **That truncation is gone** (commit `1dc5811`), so the whole
bank is reachable and the whole bank is in scope. The file counts are junior 50,
mid 162, senior 170, staff 167.

**`junior_dev_diagnostic.ts` is imported by nothing.** Three questions, wired to
no questioner, reachable from nowhere. Confirmed by grep across `domain/src` and
`server/src`. It is dead and its fate is decided here rather than left for the
next sweep to re-derive.

**Value alone:** the bank that carries the product's original questions reaches
the standard the newer banks are held to.

**Acceptance Criteria:**
- Every question carries a `setup` and an `explanation`
- `answer-length-stats.mjs` and `option-parallelism.mjs` report no flags that a
  reviewer has not consciously accepted, with the reason recorded
- No em dash, en dash, or lone colon-gloss anywhere in the bank
- `junior_dev_diagnostic.ts` is deleted, or wired to something and brought to
  standard with the rest. Leaving it dead and unexplained is not an outcome
- `cd domain && npm test -- --run && npm run build && npm run lint` passes
- No ledger work in this ticket. Stems are the citation key, so evidence links
  come after the rewrite, never before

**Split it when you start.** At 552 questions this is fourteen times QUIZ-063 and
by a wide margin the largest thing in the backlog. File one ticket per tier file,
sized like QUIZ-063, rather than working this ticket directly. If that still
proves too big, the seam below it is the tier file split by difficulty band, not
by activity.

**A warning from doing the truncation fix.** Unhiding those questions broke a
test that had been passing on the narrower range for as long as it existed
(`199ea8c`). Expect more of that here: this bank is the oldest in the repo and
the tests around it encode its current shape. A failure during this work is more
likely to be a test that was always unsound than a rewrite that went wrong.

#### Split, 2026-08-30

Done per this ticket's own instruction, on starting. **This ticket is now a
parent and no work happens directly in it.** One ticket per tier file:

- QUIZ-100 covers `junior_dev.ts`, 50 questions, 20 dashes
- QUIZ-101 covers `mid_level_dev.ts`, 162 questions, 1 dash
- QUIZ-102 covers `senior_dev.ts`, 171 questions, no dashes
- QUIZ-103 covers `staff_dev.ts`, 167 questions, no dashes

A table would have been the natural shape and is not usable here: the backlog
validator reads any line starting with a ticket id in a table cell as a summary
row, so an in-ticket table of ticket ids reports as duplicates.

All four measure 0 `setup` and 0 `explanation`, so the work is writing 550 of
each. QUIZ-100 goes first because it is the smallest and prices the rest.

**`junior_dev_diagnostic.ts` is deleted** (commit `a4f8ec7`), which satisfies
that criterion here. Three questions, imported by nothing, confirmed by grep
across `domain/src`, `server/src` and `frontend/src`.

**Correction to the counts above:** `senior_dev.ts` holds 170 questions, not
171: the earlier count included the type annotation line, which also names
`question`. The bank is 549 once the dead file is removed.

#### Complete, 2026-08-30

All four slices are done: QUIZ-100 through QUIZ-103, 549 questions, every one
carrying a `setup` and an `explanation`, and **both sharpening gates at zero on
all four files**. `junior_dev_diagnostic.ts` deleted. This ticket is closed as
the parent; the work and its findings are recorded on the slices.

---

### QUIZ-092 · Open a security evidence ledger and take it to L2
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Blocks:** QUIZ-063

**Shipped 2026-08-30**, two passes, commits `b4fc4c3` and `48e54c6`.
`docs/research/practice/security.md` is at L2 with 55 claims: 9 strong, 38
moderate, 1 contested, 7 folklore. `evidence-based-practice-questions` Scope
lists `security` with all four tiers.

**Marked done late.** QUIZ-063 was closed on the strength of it and this ticket
was left open, which is the drift `maintaining-the-backlog` exists to catch:
the work was verified against the ledger file, not against this row.

**Decided 2026-08-30**, resolving the security half of QUIZ-071. Security is the
one of those three areas where the evidence apparatus earns its place: password
rotation, security training effectiveness and mandatory complexity rules are
claims practitioners hold strongly and the literature often contradicts. That is
exactly the folklore-against-finding gap the ledger exists to record.

#### How a ledger gets populated

`evidence-based-practice-questions` owns this end to end. The mechanism, since
this ticket exists partly to write it down:

1. **Read the existing ledger first.** Its **Maturity** field says what this run
   does; its `### Queries already run` list says what this run may not ask again.
   No file means the area is L0 and this run is an L1 landscape pass.
2. **Query the Consensus connector**, `mcp__claude_ai_Consensus__search`, with
   `query` only. No year or study-type filters: the foundational work is not
   recent and a filter removes what a landscape pass needs. **Two queries at a
   time** — three reliably rate-limits, and a rate-limited call is not a null
   result, so re-run it rather than recording the area as under-sourced.
3. **Query shape follows the level.** L1 is `<area> practices outcomes empirical
   study` and `<area> systematic literature review`, to enumerate what claims
   exist. L2 is one query per claim, phrased as the claim, to find support or its
   absence. L3 looks for moderating factors. L4 runs no queries at all; it maps
   the ledger onto the bank.
4. **Grade each claim** per `references/grading-rubric.md`: `strong`, `moderate`,
   `contested`, `folklore`, `unsupported` or `retired`. `folklore` means the
   literature was consulted and did not back the claim, which is a finding.
   `unsupported` means nothing came back either way, which is a coverage gap.
   Merging the two destroys the distinction the whole apparatus runs on.
5. **Append, never rewrite.** Claim IDs are permanent because questions reference
   them; a wrong claim is graded `retired` in place.

**The single rule that makes it worth anything: no citation that did not come
back from a tool call.** Not a recalled paper, not a canonical reference that
must exist. A fabricated citation in a document justifying an assessment
instrument is worse than no document at all.

#### Why L2, not L1

**One rung per run**, so this is at least two invocations: L0 to L1, then L1 to
L2. L1 only enumerates claims; nothing is graded, and **only `strong` and
`moderate` claims may key an answer**. QUIZ-063 cannot write a single keyed
question until L2 exists. For scale, `software_testing` took seven passes to
reach L4.

**Value alone:** a graded account of what is actually known about security
practice, useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section moves `security` out of
  "Deferred pending an L1 pass" and into the in-scope list, with its `Banks:` line
  naming the tier files that may carry references
- `docs/research/practice/security.md` exists at Maturity **L2**, following
  `references/ledger-template.md`
- Claims carry a grade, a boundary condition, and sources that came back from a
  tool call
- The verbatim queries are logged, and a Research log row records each pass
- `## Open gaps` names what a later pass should reach for
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/security.md`
- **No questions are authored here.** That is QUIZ-063

---

### QUIZ-093 · Open a DSA evidence ledger and take it to L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Blocks:** QUIZ-066

**Decided 2026-08-30** by QUIZ-071. The mechanism for populating a ledger is
written out in QUIZ-092 and is not repeated here.

**This is the hard one, and its bounds matter more than its coverage.**
`evidence-based-practice-questions` currently lists `dsa` under **Out
permanently**, on the grounds that it is mathematics with no practice literature.
That grounding is right about most of the bank: no study finds that a hash lookup
is amortised constant time, and a ledger must never pretend otherwise. Recording
settled computer science as a graded empirical claim would be the single worst
thing this apparatus could do to itself.

What does have literature is how people *reason* about algorithms:

- computer-science education research on where learners' mental models of
  recursion, complexity and data structure choice go wrong
- program comprehension, and which structures are actually read correctly
- whether interview-style algorithm assessment predicts job performance, which is
  contested and directly relevant to what this product is

Expect a thin, lopsided ledger. **That is the correct outcome, not a coverage
failure**, exactly as it was for `frontend`.

**Value alone:** a graded account of which algorithm beliefs are measured and
which are folklore, plus an explicit written boundary on what the ledger may not
claim.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** moves `dsa` out of **Out
  permanently**, with the reason and the bounds recorded the way `frontend`'s move
  was on 2026-08-28
- `docs/research/practice/dsa.md` exists at Maturity **L2**
- `## Open gaps` explicitly names the parts of the bank no claim can ever reach,
  so the next pass does not chase them
- No claim states a mathematical fact as an empirical finding
- Sources came back from a tool call, and the queries are logged
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/dsa.md`
- **No questions are authored here.** That is QUIZ-066

**Shipped:** `docs/research/practice/dsa.md` at L2 in two passes, 32 claims: 5
`strong`, 22 `moderate`, 1 `contested`, 3 `folklore`, 1 `unsupported`. The
Scope move was already made by QUIZ-071, so this ticket only had to honour the
bounds it set.

**The boundary is written before the gaps, deliberately.** No claim states a
mathematical fact. What keeps `-20` and `-25` through `-28` legitimate is that
they are claims about what happens when the mathematics meets a machine: cache
behaviour, constant factors, and measured rankings that disagree with
asymptotic ones. The ledger says twice that none of this disputes the
asymptotics.

**Three folklore rows**, both L2 queries aimed at belief, reusing the shape from
QUIZ-096: a linked list suits frequent insertion (`-25`), the better hashing
theory wins in practice (`-26`), and **big O identifies which implementation
runs faster on real input (`-28`)**. `-28` is the row this area exists for and
the one most easily misread, so QUIZ-066 must make the distinction explicit in
any `explanation` that keys it, or the question will teach that complexity
analysis is wrong, which is a worse error than the folklore it corrects.

`-32`, whether competitive programming predicts job performance, is graded
`unsupported` rather than `folklore`: one query is a thin search, and the
honest statement is that this ledger has not settled it. Everything found
predicts contest ranking or employability categories, which are proxies chosen
because they are recordable.

Unexpected finding worth carrying: the interviewing cluster (`-14`, `-17`,
`-18`, `-19`, `-29`) is the richest evidence in this area and has nothing to do
with algorithms. It speaks directly to what this product is, and E12 may want it
more than QUIZ-066 does.

---

### QUIZ-094 · Open a system design evidence ledger and take it to L2
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Blocks:** QUIZ-064

**Shipped 2026-08-30**, two passes, two commits. `docs/research/practice/system_design.md`
is at L2 with 52 claims: 11 strong, 35 moderate, 6 folklore, 0 contested.
`evidence-based-practice-questions` Scope moves `system_design` out of deferral.
QUIZ-064 is unblocked.

The evidence is better than the bank's vocabulary surface suggests, and three
clusters carry it: microservice adoption outcomes, the measured cost of strong
consistency, and how architectural coupling shows up in maintenance bills.

**The CAP cluster is the most valuable thing here.** The literature documents
that the theorem is routinely misapplied: it constrains a system only during a
partition and says nothing about normal operation, and handling partitions
explicitly lets a designer trade off all three properties rather than surrender
one. The bank's existing CAP question tests the misreading.

**Decided 2026-08-30** by QUIZ-071. The mechanism is in QUIZ-092.

`evidence-based-practice-questions` lists `system_design` under **Deferred pending
an L1 pass**, so this is the deferral being taken up rather than an exclusion
being overturned.

Better placed than DSA: microservice migration outcomes, the cost of distributed
transactions, whether service decomposition delivers the autonomy it promises,
and the empirical work on architectural coupling are all live, contested, and
widely believed in one direction. This is a bank where a confident practitioner
is frequently wrong, which is the condition the apparatus was built for.

**Value alone:** a graded account of what is known about architectural practice,
separate from what conference talks assert.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** moves `system_design` into the
  in-scope list with a `Banks:` line naming its tier files
- `docs/research/practice/system_design.md` exists at Maturity **L2**
- Claims carry a grade, a boundary condition, and tool-returned sources
- The verbatim queries are logged and `## Open gaps` is written for the next pass
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/system_design.md`
- **No questions are authored here.** That is QUIZ-064

---

### QUIZ-095 · Enable agile citations, which are recorded but unreachable
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done

**Shipped 2026-08-30.** One word added to `ENABLED_AREAS`. Every reference in
`agile.md` resolved on the first run, so nothing in the ledger needed correcting;
the references were right and simply unread.

**9 of 10 stems now cited across three files** where 0 were before:
`agile_coach.ts` 2, `scrum_master.ts` 3, `enterprise_coach.ts` 4. That is all 9
`key` references. The other 4 of the 13 are role `d`, which
`generate-citations.mjs` excludes deliberately because `d` is the unscored slot no
player can pick. `team_member.ts` shows 0 and stays that way: the ledger's
`Banks:` line does not list the entry tier.

Total citations across the repo went 112 to 121.
**Discovered by:** `validate-citation-wiring.mjs`, written while extracting
`keying-a-bank-to-its-ledger` on 2026-08-30.

`docs/research/practice/agile.md` carries **13 keyed question references** and
`agile` is not in `ENABLED_AREAS` in `scripts/generate-citations.mjs`. Measured:
**0 of 10 `agile_coach.ts` stems appear in the generated citations file.**

Nothing is failing, which is the problem. `generate-citations.mjs` validates only
the areas it is told about, so an unlisted area is not under-cited, it is unread.
The ledger validates, the build is green, and the player sees no sources.

Somebody did the research and wrote the references. The work exists and does not
reach anyone.

**Value alone:** the agile quiz starts showing the evidence its ledger already
records.

**Acceptance Criteria:**
- `agile` added to `ENABLED_AREAS`
- `npm run generate:citations` resolves every reference in `agile.md`, or any that
  fails to resolve is corrected in the ledger rather than deleted from it
- `node .claude/skills/keying-a-bank-to-its-ledger/scripts/validate-citation-wiring.mjs`
  passes
- `cd domain && npm test -- --run && npm run build && npm run lint`
- **Form is out of scope.** The agile bank is still prose and unconverted; that is
  QUIZ-065. This ticket only makes the existing references reachable

---

### QUIZ-083 · Author the first book-based question bank
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Decided in the 2026-08-30 grilling session.** Banks keyed to well-known books
are the most saleable content this project can produce, because a licensing
buyer recognises the title. They also collide with the evidence ledger, and the
resolution matters more than the bank does.

**A book bank tests what the book says, not whether the book is right.** Most
practitioner books are assertion from experience, so under
`evidence-based-practice-questions/references/grading-rubric.md` they cannot
reach `strong` or `moderate` and may not key an answer. Attempting it would
quietly destroy the distinction the ledger exists to make. The book is the
authority for a comprehension question, and nothing more.

The differentiated half lives in `explanation`: "the book claims X; the
measurement found Y". Only this project can write that line, because only this
project has the ledger. Where an area has no ledger, the explanation simply says
what the book argues, and that is an honest outcome rather than a gap.

**Value alone:** one recognisable bank a licensing conversation can open with.

**Acceptance Criteria:**
- One book chosen and recorded, with the reason it was picked first
- A tier bank in the short form, following `sharpening-quiz-questions`
- Questions test the book's ideas. Its prose is never reproduced
- Where a graded claim in `docs/research/practice/` speaks to the same subject,
  `explanation` names both what the book claims and what was measured
- No `Questions` reference is added to any ledger for these items, since the book
  is not the evidence
- `question-friction.mjs` and `short-form-stats.mjs` pass on the bank
- `cd domain && npm test -- --run && npm run build && npm run lint`

**Shipped:** `domain/src/book_questions/clean_code.ts`, ten questions in the
short form. Both gates report 0 of 10.

**Why Clean Code first.** It is the most recognisable title a licensing
conversation can open with, and it is the one book this repo can already argue
with: `code_quality.md` grades claims on exactly its subjects. Seven of the ten
explanations carry a measured counterpart, which is the differentiated half.

**The collision is sharper than expected, and it is the selling point.** The
most quoted rule in the book, that small single-responsibility functions are
easier to understand, is graded `folklore`: it was tested directly and the
influence on understanding was inconclusive. The Single Responsibility
Principle is `folklore` too. The naming chapter, by contrast, is the
best-supported thing in the book. A bank that says so is a bank nobody else can
write.

**Three explanations say the ledger does not reach the subject**, on the Law of
Demeter, on returning null, and on file-level ordering. That is the honest
outcome the ticket asked for, not a gap to fill later with something adjacent.

**No `Questions` reference was added to any ledger.** The book is not the
evidence, and a reference would say it was.

**The bank is not reachable by a player, and that is filed as QUIZ-105.**
`TieredQuestioner` takes four tiers, so a single-tier bank needs a decision that
is out of scope here.

---

### QUIZ-084 · Open a prompting evidence ledger at L1
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Decided in the 2026-08-30 grilling session**, which started as "how do I pivot
this to AI" and ended somewhere better: do not pivot the product to AI, point the
research machine at AI.

An LLM is trained on what practitioners wrote, and practitioners write folklore
in far greater volume than researchers publish findings. **The model reproduces
both with identical fluency**, which is precisely why someone prompting it cannot
tell whether they understand the subject. A graded ledger is the only artifact
that separates the two, and AI practice is currently the widest
folklore-to-evidence gap available: enormous assertion, thin measurement.

`evidence-based-practice-questions` lists no prompting area today, so its
**Scope** section needs amending as part of this, with the reason recorded the
way `frontend` was moved in on 2026-08-28. Expect a thin ledger and say so.

**Value alone:** a graded answer to "what is actually known about prompting",
which is useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `prompting`, with
  the reason and the bounds on what its ledger may claim
- `docs/research/practice/prompting.md` exists at Maturity L1, following
  `references/ledger-template.md`
- Claims are graded per the rubric, with boundaries and verbatim queries logged
- No citation appears that did not come back from a tool call
- `## Open gaps` names what a later pass should reach for
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/prompting.md`
- **One rung only.** No questions are authored in this ticket

**Shipped:** `docs/research/practice/prompting.md` at Maturity L1, 33 claims
from 4 queries: 6 `strong`, 22 `moderate`, 2 `contested`, 3 `folklore`. The
skill **Scope** section names `prompting` with its two bounds. No questions
authored.

**Three folklore rows on a findings-aimed pass, which is the expected ceiling.**
They landed only because the productivity and sensitivity queries happened to
return the belief alongside its correction. The L2 pass has to aim at
practitioner belief directly, and `## Open gaps` lists six candidates.

**The tightest bound of any area: the object of study moves.** A finding about
GPT-3.5 in 2023 can be false about a reasoning model in 2026, and three claims
here say exactly that. Every claim therefore names the model generation it was
measured on. This is also why no question should be written from an L1 grade
in this area.

**The validator needed a one-line change.** `countQuestions` did `readFileSync`
on every file the `Banks:` line declares, so a ledger opened before its bank
existed crashed it rather than failing cleanly. It now skips a declared file
that is not on disk. `prompting` is the first area in that state, and the
ledger-then-bank ticket pair means it will not be the last.

---

### QUIZ-100 · Bring dev_questions/junior_dev.ts up to standard
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Parent:** QUIZ-072, split per its own instruction on 2026-08-30.

**Measured 2026-08-30:** 50 questions, **0 with a `setup`**, **0 with an
`explanation`**, **20 em or en dashes**, 0 length flags, 8 parallelism flags.
The smallest of the four tier files and the right one to go first, because it
prices the other three.

Long form, not short form. This bank keeps its prose answers, so the gates are
`answer-length-stats.mjs` and `option-parallelism.mjs`, not
`short-form-stats.mjs`. That is the difference from QUIZ-063 through QUIZ-067
and it is easy to get wrong from habit.

**Value alone:** the entry tier of the product's original bank explains its
answers, which is the half candidates learn from.

**Acceptance Criteria:**
- Every question in `junior_dev.ts` carries a `setup` and an `explanation`
- `grep -c "—\|–" domain/src/dev_questions/junior_dev.ts` returns 0
- `answer-length-stats.mjs` and `option-parallelism.mjs` report no flag that is
  not consciously accepted here, with the reason
- `cd domain && npm test -- --run && npm run build && npm run lint` passes
- **No ledger work.** Stems are the citation key, so evidence comes after

**Shipped:** all 50 questions carry a `setup` and an `explanation`, 20 dashes
removed, and **both gates report 0 of 50**, down from 8 parallelism flags. No
flag was accepted; every one was fixed.

**All 9 parallelism flags were on `c`**, which is the shape that actually leaks:
`c` was the only option carrying a subordinate clause (`which`, `when`, `if`,
`since`, `because`, `so`), or the only passive one, or the only one opening on a
noun where `a`, `b` and `e` opened on a pronoun. A candidate could pick it
without reading it. The rewrites keep the meaning and match the shape of the
other three. Nine on 50 against eight on the original 50 is not a regression from
the rewrite: the original count came from the same measure and the rewrite
briefly added one before all nine were cleared.

**One test failed and the test was wrong**, exactly as QUIZ-072 warned.
`game.test.ts` asserted `getCurrentQuestionSetup()` returns `''` for the
developer bank, which was true only because that bank had no setups. It recorded
one bank's shape rather than the fallback contract, so adding setups broke it.
Replaced with two tests against `Question` itself: the default is empty, and a
supplied setup comes back. Those survive QUIZ-101 through QUIZ-103 converting
the other three tiers, which the old test would not have.

**Cost, for pricing the rest:** one sitting for 50 questions, most of it writing
explanations. On that rate `mid_level_dev` is roughly three sittings,
`senior_dev` and `staff_dev` three to four each.

---

### QUIZ-101 · Bring dev_questions/mid_level_dev.ts up to standard
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Parent:** QUIZ-072. **Depends on:** QUIZ-100, for the cost estimate.

**Measured 2026-08-30:** 162 questions, 0 `setup`, 0 `explanation`, 1 dash.
Three times the junior file. Expect to split again by difficulty band if one
sitting cannot finish it; the ticket's own guidance says that seam is the next
one down.

**Value alone:** the tier most players actually reach explains its answers.

**Acceptance Criteria:** as QUIZ-100, against `mid_level_dev.ts`.

**Shipped:** all 162 questions carry a `setup` and an `explanation`, the single
dash is gone, and **both gates report 0 of 162**. No flag accepted; all fixed.

**The 47 parallelism flags were pre-existing, not introduced here.** Measured
against the file as it stood before this work: 47 parallelism flags and one
length flag, identical to the count after adding setups and explanations,
because that work touched no options. Every one of the 47 was on `c`, which is
the shape that leaks: `c` alone carried a connector (`so`, `when`, `where`),
or was alone passive, or opened on a different part of speech from `a`, `b`
and `e`. Rewritten to match the three wrong answers with the meaning kept.

Two length flags resolved rather than accepted. `#96` (saga against two-phase
commit) was 26% long and pre-existing; `#76` (Bridge) came out 29% **short**
after its parallelism rewrite, which is the deviation running the safe way and
still a deviation, so it was lengthened rather than argued about.

**No test broke here**, unlike QUIZ-100. That fits: the test QUIZ-100 replaced
was asserting the developer bank had no setups, and it is already gone.

**Cost:** one sitting, six writing passes over the file plus one gate pass.
Against QUIZ-100's 50 questions in one pass, the rate held at roughly 50
questions per pass, so `senior_dev` (171) and `staff_dev` (167) should each be
about four writing passes.

---

### QUIZ-102 · Bring dev_questions/senior_dev.ts up to standard
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Parent:** QUIZ-072. **Depends on:** QUIZ-100.

**Measured 2026-08-30:** 171 questions, 0 `setup`, 0 `explanation`, 0 dashes.
The largest of the four.

**Value alone:** the senior tier explains its answers.

**Acceptance Criteria:** as QUIZ-100, against `senior_dev.ts`.

**Shipped:** all 170 questions carry a `setup` and an `explanation`, and **both
gates report 0 of 170**, from a baseline of 52 length flags and 5 parallelism
flags. The file count is 170, not the 171 the split ticket estimated: the
earlier number counted the type annotation line, which also names `question`.

**This file was different from the other three, and the gate said so.** It
opened with *"Over 30% of questions flagged: length is likely a systematic tell
in this file, not noise"*, and it was right. The pattern was uniform: `c`
carried a real answer while `a`, `b` and `e` were three-word placeholders
("To reduce costs", "To minimize complexity", "Reduced storage needs") padded
out with jokes in the displayed `e` slot ("To sell magazines online", "To add
wheels to server racks", "To randomly fire employees"). A candidate could pick
`c` by discarding the unserious options without reading any of them.

So the fix was **strengthening distractors, not trimming `c`**. Every weak `b`
became a plausible wrong answer, and the displayed jokes were replaced with the
neighbouring pattern that is genuinely easy to confuse: canary against
blue-green, cache-aside against write-through, competing consumers against
publish-subscribe. Where `c` itself was the outlier, 6 long and 12 short, it was
rewritten to match. `f` was left alone throughout, since it is never displayed.

**One question was dropped during assembly and caught by diffing the question
list against `HEAD` before committing.** Chaos engineering went missing between
two write passes. Verified twice over: the question set is identical to the
original, and so is the order, which matters because indices are how a ledger
would reference these. Worth keeping as the check to run on any multi-pass
rewrite of a large file.

**Cost:** eight writing passes plus two gate passes, against four writing passes
for `mid_level_dev`'s 162. The extra came from repairing distractors, which the
other files did not need.

---

### QUIZ-103 · Bring dev_questions/staff_dev.ts up to standard
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Parent:** QUIZ-072. **Depends on:** QUIZ-100.

**Measured 2026-08-30:** 167 questions, 0 `setup`, 0 `explanation`, 0 dashes.

**Value alone:** the staff tier explains its answers.

**Acceptance Criteria:** as QUIZ-100, against `staff_dev.ts`.

**Shipped:** all 167 questions carry a `setup` and an `explanation`, and **both
gates report 0 of 167**, from a baseline of 16 length flags and 12 parallelism
flags. Question set and order verified identical to `HEAD`.

**Same defect as `senior_dev`:** `c` carried a real answer while `b` was a
two-or-three word placeholder ("Never address debt", "No standards ever",
"Just trust internal") and the displayed `e` was often a joke. Every weak `b`
became a plausible wrong answer, usually the reasonable-but-insufficient one
that makes the question worth asking.

**The gate then moved the flag, exactly as `sharpening-quiz-questions` warns.**
Strengthening `b` raised the a/b/e average, so 46 questions where `c` had looked
fine now read short: length flags went 16 → 46 before coming down to 0. Fixing
distractors and fixing `c` are one loop, not two steps, and re-running after
each pass rather than batching is what kept it visible. Ended at 54 rewrites of
`c` plus 7 follow-ups.

**Both files needed the same second pass and the two earlier ones did not.**
`junior_dev` and `mid_level_dev` were written with real distractors throughout;
`senior_dev` and `staff_dev` were generated to a template with filler in `b`,
`e` and `f`. Worth knowing before anyone estimates a bank from its question
count.

---

---

### QUIZ-296 · `append-questions.mjs` leaves the tier file unparseable when the last question has no trailing comma
**Type:** Tech Debt | **Priority:** P2

**Discovered by:** QUIZ-290 on 2026-09-15. All four security tier files ended
their tenth question with `}` and no comma, the append wrote `{` straight
after it, and `vitest` failed to transform the file. The fix was one comma a
file by hand. The script should add the comma when the closing `};` is
preceded by a bare `}`, or refuse the batch and say so.

**Acceptance Criteria:**
- Appending to a file whose last question has no trailing comma produces a
  file that parses
- `round-scripts.test.mjs` covers both endings


## E4 — New Quizzes

### QUIZ-018 · Build System Design Quiz (domain + frontend)
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-010, QUIZ-009

**Acceptance Criteria:**
- `SystemDesignQuestioner` class follows same interface as `Questioner`
- `system-design-quiz.definition.ts` registered in `quizRegistry`
- `src/quizzes/system-design/GameOver.vue` and `Statistics.vue` show relevant breakdowns (architecture patterns, scalability topics)
- Quiz appears in lobby with correct label, emoji, and colour
- All existing tests still pass; new unit tests cover the questioner and definition

---

### QUIZ-104 · Rehome the CSP question into the security bank
**Type:** Content | **Priority:** P3 | **Status:** ⏭️ Skipped
**Discovered by:** QUIZ-098, which replaced the question that held it.

`principal_frontend.ts#3` asked what limits the blast radius of a reflected XSS
once the code fix is already shipping, and keyed the Content-Security-Policy
header. It was the strongest question in that file: it tests defence in depth
rather than API recall, and the wrong answers were all real practice.

It was displaced because it is security rather than frontend practice.
`docs/research/practice/security.md` sits at L2 and owns that subject. The
question should exist there rather than nowhere, which is where it is now.

**This is not a revert.** The frontend tier was converted for the right reason
and the question does not belong in it. The defect is that a good question left
the product as a side effect of a correct change.

**Value alone:** the security bank gains a defence-in-depth question that was
already written and already good.

**Acceptance Criteria:**
- The question exists in a `security_questions` tier, in that bank's form
- It keys a `strong` or `moderate` claim in `security.md`, or the ledger records
  in `## Open gaps` why no claim reaches it
- **Never delete an index** in the target file: a replacement goes at the same
  position, and the displaced claim reference is cleared
- Both gates for that bank report no unaccepted flag
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Skipped 2026-08-30, after checking the bank rather than assuming it had room.**
All forty indices in `security_questions` key a claim: 10 of 10 in each of
`security_analyst`, `penetration_tester`, `security_engineer` and `ciso`. So
rehoming costs a measured question and buys one that measures nothing, because
no claim in `security.md` reaches Content-Security-Policy, browser-enforced
mitigation, or defence in depth. The ticket asked for the question to key a
claim or for the ledger to say why not, and the honest answer turned out to be
that the trade is not worth making.

**The question is not lost.** It is recorded verbatim in `security.md`'s
`## Open gaps`, with both reasons.

**Revisit when either condition is met:** a later research pass grades
browser-enforced mitigation, so the question can key a claim, or an L3 pass
retires a claim and frees an index. Either one turns this from a net loss into
a straight swap.

---

### QUIZ-105 · Make the Clean Code bank reachable by a player
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** QUIZ-083, which authored the bank and could not wire it.

`domain/src/book_questions/clean_code.ts` holds ten questions that pass both
gates and that no player can reach. `TieredQuestioner` takes four tier files,
and a book bank has one, so wiring it needs a decision rather than a
registration.

**The decision, and it is the whole ticket.** Either author three more Clean
Code tiers and use the existing tiered path, or add a single-tier questioner so
that one book equals one bank. The second is the cheaper answer and the one that
scales with the content plan, because bank drops are the release cadence and a
book does not naturally split into four difficulty tiers. Take the first only if
playtesting shows a flat ten-question bank feels wrong.

**Do not leave it as it is.** An unreachable bank is the defect QUIZ-072 just
cleaned up when it deleted `junior_dev_diagnostic.ts`, and this one is worse,
because it is new.

**Value alone:** the first recognisable book bank becomes something a licensing
conversation can be shown rather than described.

**Acceptance Criteria:**
- The bank is reachable end to end, following `adding-a-quiz`
- The tier decision is recorded in the ticket with its reason
- `node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs` passes for it
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

**Shipped:** the quiz plays end to end as `clean-code-book`. `validate-quiz.mjs`
reports **13 of 13 registered quizzes complete**, and e2e passes 20 of 20,
including the case that the new quiz reaches its own Game Over screen rather
than the developer fallback.

**The tier decision went the other way, and the reason is worth keeping.** This
ticket recommended a single-tier questioner. Two things found after filing
overrule it. `validate-quiz.mjs` enforces four tier files of ten for any
non-Likert quiz, and more importantly a one-tier bank cannot adapt: the
questioner moves a player up after two correct and down after three wrong, and
with one tier there is nowhere to move. So the bank became
`clean_code_questions/{reader,practitioner,reviewer,architect}.ts`, thirty new
questions on top of the ten from QUIZ-083, both gates 0 of 40.

**The bank moved out of `book_questions/`.** One directory per book collides
with the `<topic>_questions` convention that the questioner, the validator and
the citation generator all read. QUIZ-083 named the old path in its own
`Shipped:` note; the file is now `clean_code_questions/practitioner.ts`.

**Nine stems were byte-identical**, all of them `What does Clean Code
prescribe?`. That stalled the e2e wait for the next question, and it would have
thrown in the citation generator had this area ever been cited. Every stem in
the bank is now distinct. The same defect exists in `dev_questions` and is
filed as QUIZ-106.

---

### QUIZ-106 · Duplicate stems in dev_questions stall a quiz at random
**Type:** Bugfix | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** QUIZ-105, whose e2e run failed on `developer` before the new
quiz existed.

`dev_questions` holds several byte-identical stems across its four tiers, for
example `What is the purpose of the gatekeeper pattern?` and `What do you do?`.
They predate the QUIZ-100 to QUIZ-103 rewrites: the same duplicates are present
at commit `b7778d1`.

**What it costs.** When the questioner happens to serve two identical stems in a
row, the heading does not change between questions. The e2e helper waits for
that change and times out, so `developer reaches its own Game Over screen` fails
at random. It passed on the very next run with no code change, which is what
makes this expensive: an intermittent failure in the one test that proves a quiz
is wired correctly trains everyone to rerun it.

A player sees the milder version: two questions in a row that look like the same
question.

**It is also a latent build break.** `scripts/generate-citations.mjs` throws when
two questions share a byte-identical stem. `dev_questions` is not a cited area
today, so nothing fails. The day it becomes one, the build stops.

**Value alone:** the e2e suite stops failing at random, which is what makes it
worth trusting.

**Acceptance Criteria:**
- `grep -h "        question:" domain/src/dev_questions/*.ts | sort | uniq -d`
  returns nothing
- Only the stem changes. **Never delete or reorder an index**, and leave the
  options and the `explanation` alone
- `answer-length-stats.mjs` and `option-parallelism.mjs` report no new flag

**Shipped:** 2026-08-30. Twelve pairs shared a stem, six in `junior_dev.ts` and
six in `senior_dev.ts`. The second of each pair was reworded to name what its
own setup asks about, for example `What went wrong?` became `What went wrong in
those two weeks?`. Only the stem line changed in each case.

The `uniq -d` check across `dev_questions` now returns nothing, and both gates
report 0 flags on the two files. `scripts/generate-citations.mjs --check` passes,
so the latent build break is closed as well.
- `npm run e2e` passes, run twice, since the failure is intermittent
- `cd domain && npm test -- --run && npm run build && npm run lint` passes

---




### QUIZ-019 · Build DevOps & Cloud Quiz (domain + frontend)
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-011, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for DevOps domain.

---

### QUIZ-020 · Build Agile & Team Practices Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-012, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for Agile domain.

---

### QUIZ-021 · Build Security Awareness Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-013, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for Security domain.

---

### QUIZ-022 · Build Data Structures & Algorithms Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-014, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for DSA domain.

---

### QUIZ-023 · Build Frontend Specialisation Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-015, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for Frontend domain.

---

### QUIZ-024 · Build Code Quality & Clean Code Quiz (domain + frontend)
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-016, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for Clean Code domain.

**Shipped:** `CodeQualityQuestioner` (`33e937b`, registered separately in
`5d31f25`) and `frontend/src/quizzes/code-quality/` with its definition and
both views. `validate-quiz.mjs` reports `PASS`.

---

### QUIZ-025 · Build Leadership & Communication Style Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-017, QUIZ-009

**Acceptance Criteria:**
- Reuses Likert-scale scoring mechanism from `MBTIQuestioner`
- Produces a leadership style result (e.g., "Directive Analyst") at game over
- `leadership-quiz.definition.ts` registered in `quizRegistry`

---

### QUIZ-048 · Build Software Testing Practices Quiz (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-047, QUIZ-009

**Acceptance Criteria:** Same structure as QUIZ-018 for Testing Practices domain.

**Shipped:** `SoftwareTestingQuestioner` registered in `questioner-factory.ts`
(its own commit, `bab70d8`), and `frontend/src/quizzes/software-testing/` with
its definition and both views. `validate-quiz.mjs` reports `PASS`.

---

### QUIZ-050 · Build Work Style & Character Traits Survey (domain + frontend)
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-049, QUIZ-009

A survey rather than a scored quiz — there is no MMR and no right answer. The result is a nine-factor profile showing where the candidate sits on each trait.

A sitting is **the full 99-question bank — all 11 questions from each of the nine factors — served in a randomised order**. There is no draw, so there is no sampling variance: every candidate answers the same instrument and their profiles can be compared directly. Eleven questions per factor also makes each factor score stable enough to read as a result rather than an indication.

**Acceptance Criteria:**
- `WorkStyleQuestioner` class follows the same interface as `Questioner`, reusing the Likert/weighted-answer mechanism from `MBTIQuestioner`
- A sitting is exactly 99 questions: all 11 from each of the nine factor banks
- Questions are presented interleaved across factors, not grouped in nine blocks, so candidates cannot pattern-match a factor and answer to a perceived ideal — no two consecutive questions share a factor
- The order is randomised per sitting but fixed once the session starts, so a refresh or resume does not reshuffle
- `work-style-quiz.definition.ts` registered in `quizRegistry` with `showTags: true` and no MMR progress bar
- Scoring sums the 11 weighted answers per factor (raw 11–55) and normalises to a 0–100 score per factor
- `src/quizzes/work-style/GameOver.vue` shows the nine-factor profile with each factor's normalised score and a one-line interpretation
- `src/quizzes/work-style/Statistics.vue` shows a per-factor breakdown, plus strongest and weakest factors
- Quiz appears in lobby with correct label, emoji, and colour
- All existing tests still pass; new unit tests cover the questioner, the factor interleave (including that all nine factors appear in every window of nine), per-factor scoring with reverse-scored questions, and the definition

**Shipped:** `WorkStyleQuestioner` (`bab70d8`/`94e6f3e`) and
`frontend/src/quizzes/work-style/` with `work-style-factors.ts` shared by both
views. `validate-quiz.mjs` passes it with the note `likert survey: 99 questions
in work_style_questions, tier rule not applied`.

Its `workStyleProfile` and `workStyleTopFactor` fields are two of the five the
generic payload in QUIZ-051 replaces.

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
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped

> **Skipped 2026-08-29.** Not wanted yet. Revisit when more than one person
> commits, or when a validator gate is missed in review often enough to hurt.

There is currently no automated CI. PRs can merge with broken tests or a failing TypeScript build.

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

## E12 — Bank Licensing

### QUIZ-114 · Close out the frontend interface audit
**Type:** Tech Debt | **Priority:** P3 | **Status:** Open
**Discovered by:** a `better-interface` review of the primary flow on 2026-08-30

The review found 15 items. Every HIGH and MEDIUM is fixed and covered by
`e2e/accessibility.spec.ts` and `e2e/contrast.spec.ts`. Three LOW items are
left, all in the primary flow:

- `GameLobby.vue` `.topics-count` uses `margin-left`, the only physical
  property left in the flow's CSS. `margin-inline-start` mirrors under RTL.
- No `text-wrap: balance` on the headings, or `pretty` on the lobby subtitle.
  The longer quiz names already break lopsidedly in the cards.
- No font smoothing on the root, so the serif headings render heavy on macOS.

Four checks could not be run and are not findings:

- Screen-reader announcement on NVDA, JAWS or VoiceOver. The audit read
  computed names out of the accessibility tree, which does not say how a name
  is spoken.
- Forced-colors mode against the `outline: none` in `GameLobby.vue`.
- The RTL mirror. There is no `dir` support to test.
- iOS input zoom on hardware. Tailwind v4 preflight sets `font: inherit` on
  inputs, so they should inherit 16px, but that was not confirmed on a device.

Two findings from the same review already have their own tickets: QUIZ-112 for
the modal themes and QUIZ-113 for the missing Tailwind-utility guard.

---

### QUIZ-117 · Chase the intermittent failure in the full e2e run
**Type:** Defect | **Priority:** P3 | **Status:** Open
**Discovered by:** two full e2e runs on 2026-08-30

The suite fails one test per full run, roughly, and passes it on a targeted
re-run. Seen twice: once unidentified, once as `grade-the-claim reaches its own
results screen`.

The failure is `Timeout 15000ms exceeded while waiting on the predicate`, from
`waitForNextQuestion` in `e2e/support/candidate.ts`. The page snapshot taken at
failure shows the results screen already rendered, heading "Assessment
complete, E2E Candidate". So the predicate was still waiting for a state the
page had reached.

Two candidates, neither confirmed:

- `getByText('Assessment complete')` may match more than one node on some
  quizzes, in which case `isVisible()` raises a strict-mode violation, the
  predicate throws rather than returns false, and `toPass` retries until the
  timeout. That would explain a per-quiz difference.
- The suite got slower. A full run went from about 50 seconds to 2 minutes
  after the question crossfade and the results stagger landed, which adds about
  240ms per question. The 15 second predicate has less headroom than it did.

Do not raise the timeout as the fix. That hides whichever of the two it is.

---

### QUIZ-115 · Ease the result modals open
**Type:** Feature | **Priority:** P3 | **Status:** Open
**Discovered by:** a `find-animation-opportunities` sweep on 2026-08-30

Both modals are native `<dialog>`, so `showModal()` puts them in the top layer
in one frame. Nothing bridges the jump from the results screen to a full-width
panel over a dimmed page.

`opacity: 0 -> 1` with `scale(0.97) -> 1` over `220ms var(--ease-out)`. They
stay centred: a modal gets no directional origin, unlike a popover, which grows
from its trigger.

A `<dialog>` needs `@starting-style` and `transition-behavior: allow-discrete`
to animate, because `display` changes with the open state. Where those are
unsupported the modal appears as it does today, which is an acceptable
degradation rather than a broken one. The backdrop fades on its own
`::backdrop` rule.

Movement, not just opacity, so this stays under the global reduced-motion guard
in `style.css`. Do not give it the exception the question crossfade has.

Locations: `features/game-over/QuestionHistory.vue`, `features/game-over/Statistics.vue`.

---

### QUIZ-116 · Ease the topic picker open
**Type:** Feature | **Priority:** P4 | **Status:** Open
**Discovered by:** a `find-animation-opportunities` sweep on 2026-08-30

`TopicPicker.vue` renders the topic list behind `v-if`, so opening it snaps the
chips in, pushes the CTA down and resizes the card in one frame. The card is a
click target, so it moves under the pointer that opened it.

**Rewritten 2026-10-03.** The ticket named `GameLobby.vue`, which QUIZ-299
deletes. The picker is one component shared with `RoleTrack.vue`, so the jump
survives the lobby and the fix is in the same place.

`grid-template-rows: 0fr -> 1fr` on a wrapper with `overflow: hidden`, over
`200ms var(--ease-out)`, with opacity on the list inside. That animates height
without committing to a pixel value the content has to match.

The lowest-value of the three suggestions the sweep produced, and the ticket
says so: the picker is optional and most sittings never open it. It is filed
because the layout jump is real, not because it is next.

---

### QUIZ-112 · Give the two result modals one theme
**Type:** Defect | **Priority:** P3 | **Status:** Open
**Discovered by:** a `sleak` frontend audit on 2026-08-30

The two modals a player reaches from Game Over disagree about which theme the
app has. `features/game-over/QuestionHistory.vue` paints `bg-[#FFFFFF]` with
`text-[#1E2328]`. `features/game-over/Statistics.vue` paints `bg-[#1a1a2e]`
with `text-white`. Both open from buttons that sit next to each other.

The dark modal is the older one. Every per-quiz `Statistics.vue` renders inside
it and is written for it: fifteen files use `bg-white/5` panels and `-400`
text, which only read on a dark ground. That is why this ticket is not the
audit's own diff. Retheming the modal means retheming all fifteen with it.

Both modals also hard-code hex values that already exist as tokens in
`style.css`. Whichever theme wins, the replacement must use `bg-surface`,
`text-text-primary` and `text-sage` so the next change moves one file.

---

### QUIZ-113 · Add a guard against Tailwind utilities that no longer exist
**Type:** Tech Debt | **Priority:** P3 | **Status:** Open
**Discovered by:** a `sleak` frontend audit on 2026-08-30

Tailwind v4 removed `bg-opacity-*`, `text-opacity-*` and `border-opacity-*`.
Thirty call sites still used them, so every one rendered at full strength: the
answer review painted correct answers on solid `green-500` and wrong ones on
solid `red-500`, under text picked for a 20% tint. Error banners rendered
`red-300` on solid `red-500`, about 1.9:1. The audit fixed all thirty.

Nothing caught it. The build passes, because an unknown utility is not an
error — it generates no rule and the class stays inert in the markup. The unit
tests pass, because they assert on component output and not on painted pixels.
The e2e suite passes, because it clicks by role and text.

A grep for the removed utility names, run in the same place the other
validators run, would have caught it the day the project moved to v4. The
general form is worth a thought, but the cheap specific version is worth more
than another audit that only happens when somebody asks.

---

### QUIZ-089 · Serve a licensed vendor the banks over a keyed API
**Type:** Feature | **Priority:** P2

The delivery half of the business model settled on 2026-08-30: vendors license
the banks, and the public site is the showcase that sells them.

**Deliberately deferred until a vendor asks.** The content changes quarterly at
most, so a live API buys uptime obligations, key management and a support burden
for data that sits still. A versioned export is the right first answer, and this
ticket exists so the API is a decision rather than a default.

Keys are static configuration. This ticket introduces no accounts and no
database, consistent with E11.

**Value alone:** a paying vendor can pull banks without a file being emailed.

**Acceptance Criteria:**
- `GET` routes serving a bank by area, returning the same `RawQuestion` shape the
  domain uses, with tags, `mmr`, `setup` and `explanation`
- A version or release identifier per bank, so a vendor can tell what changed
- Access requires a key from environment configuration; an unkeyed request is
  refused
- Requests are logged well enough to tell one vendor's usage from another
- Evidence citations are included where a bank has them, since they are the
  reason the content is worth more than a scraped list
- Existing public API contracts are unchanged
- Server tests cover a keyed read, an unkeyed refusal, and an unknown area

## E13 — Role Tracks

> **Why this epic exists.** The lobby is fifteen cards in one flat list, sorted
> new-first by `orderedQuizzes` in `frontend/src/features/lobby/GameLobby.vue`. A
> visitor sees fifteen unrelated things, no reason to pick one, and nothing on the
> page saying what any of them is worth. roadmap.sh, Exercism and Pluralsight Role
> IQ all answer that with the same move: name a job, draw its branches, put a
> rating on each branch.
>
> **Most of the parts exist and nothing reads them back.** `TieredQuestioner` is
> already an adaptive test — `onAnswerResult` climbs a tier after two consecutive
> correct answers and drops one after three wrong. `server/src/player-tier.js`
> stores the tier reached, keyed `(player_id, questioner_type)`, durable since
> migration `004_player_tier.sql`, and `resumeAt(tier)` restores it at the start of
> the next sitting. That stored tier is a per-branch rating, and no screen shows it.
>
> **A branch is a quiz, not a tag.** Tags looked like the finer primitive and are
> not: they are free strings authored per bank with no shared vocabulary, so
> `'Fundamentals'` on `dsa_questions` and on `frontend_questions` are unrelated, and
> `domain/src/mastery-map.ts` states that tag correctness is not stored between
> sittings. A branch keyed to `questionerType` reuses `player_tier` with no
> migration.
>
> **Scope of the first slice.** One role, Backend Developer, thirteen branches, nine
> of which have a bank today. The track is a second page and the lobby stays the
> landing page. The rating is the reached tier alone, so nothing in this epic except
> QUIZ-128 waits on QUIZ-110.

### QUIZ-118 · Draw the Backend Developer track as a page a visitor can read
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Discovered by:** a comparison against roadmap.sh and Pluralsight Role IQ on 2026-08-30

Backend Developer is thirteen branches. Nine have a bank today — `developer`,
`dsa`, `clean-code-book`, `code-quality`, `software-testing`, `system-design`,
`security`, `devops`, `agile`. Four do not: Databases & SQL, APIs & HTTP,
Concurrency, Observability, filed as QUIZ-124 to QUIZ-127.

The graph lives in a new `domain/src/role-track.ts` as data rather than in the
component, so a test can assert that every branch names a `questionerType` that
`domain/src/questioner-factory.ts` actually dispatches. That factory is a flat
if-chain ending in `return new Questioner()`, so an unregistered string silently
plays developer questions. A typo in a branch would look like a working node.

The page is a fourth value on `currentPage` in `frontend/src/pages/GamePage.vue`,
which is boolean refs and `v-if`, not routes — there is no vue-router in
`frontend/package.json` and this ticket does not add one. QUIZ-129 covers linking.

No ratings, and no clicking through to a quiz. Those are QUIZ-119 and QUIZ-120.

**Value alone:** the roadmap is on screen, so the shape of the product can be
judged and shown to somebody before a single number is computed.

**Acceptance Criteria:**
- `domain/src/role-track.ts` exports `RoleTrack`, `Branch` and `backendDeveloperTrack`
- A domain test fails if a branch names a `questionerType` the factory does not dispatch
- A domain test fails if a branch's `dependsOn` names a branch outside the track
- `frontend/src/features/role-track/RoleTrack.vue` draws one node per branch with its dependency lines, in CSS, with no graph library
- The four branches with no bank render dimmed, labelled as unbuilt, and are not clickable
- `GameLobby.vue` has an entry point to the track, and the lobby is still the landing page
- Domain, frontend and server tests pass, and `server/src/domain/dist` is rebuilt

**Shipped:** 2026-08-30. `domain/src/role-track.ts` holds the thirteen branches
and `trackProblems` is the guard: it reports a branch naming a questioner type
nothing dispatches, a dependency outside the track, and a self-dependency.
`questioner-factory.ts` became a map of constructors so
`REGISTERED_QUESTIONER_TYPES` can name what it answers to; the fallback to the
developer bank is unchanged and its 31 tests still pass. `GET /api/track` serves
the graph, and `frontend/src/features/role-track/RoleTrack.vue` draws it as rows
whose depth is computed from the edges, so a new branch needs no layout change.
The lobby links to it under the same `!gameInstance` guard as the grid. 292
domain, 197 server and 737 frontend tests pass, and `npm run build` in
`frontend` is clean.

---

### QUIZ-119 · Put the tier a player reached on every branch node
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Discovered by:** a comparison against roadmap.sh and Pluralsight Role IQ on 2026-08-30
**Depends on:** QUIZ-118

`player_tier` holds one row per `(player_id, questioner_type)` and the only reader
is `resumeAt` at session start. The tier a player stalled at is the rating the track
needs, and it is already durable.

A new `domain/src/branch-rating.ts` turns a stored tier into a level, reusing
`Difficulty` and `CategoryLabels` from `domain/src/tiered-questioner.ts` so the label
shown is the bank's own — `junior_developer` through `principal_engineer` on the
developer bank — and no second vocabulary is invented for the same four steps.

A new `GET /api/track?player_id=&track=backend-developer` returns every branch with
its rating in one call. `player-tier.js` gets a batch read, so thirteen branches are
one query rather than thirteen. `player_id` is the `localStorage` GUID from
`frontend/src/player-identity.ts`, which the lobby already sends at game start.

**Value alone:** the track stops being a poster. A returning player opens it and sees
where they stalled on each of nine branches, which is the whole reason to come back.

**Acceptance Criteria:**
- `branchRating(tier, labels)` returns a level 0 to 4, where 0 means never played, with a domain test per tier and one for `null`
- `player-tier.js` exposes a batch read, and its Postgres path falls back to `null` rather than to stale memory, matching what the single read already does
- `GET /api/track` returns `label`, `questionerType`, `built` and the rating per branch, covered in `server/tests`
- An unknown track id is a 404
- Every node on `RoleTrack.vue` shows its rating, and an unplayed branch says so rather than showing a zero

**Shipped:** 2026-08-30. `domain/src/branch-rating.ts` maps a stored tier to a
rung, `player-tier.js` gained `tiersFor` on both stores, and `GET /api/track`
takes `player_id` and answers a rating per built branch. An unbuilt branch rates
null, which is not the same as a player who has not sat a branch that exists.
The Postgres batch read answers null for every quiz when it cannot read, the
same refusal to serve a stale tier that `tierFor` already made.

**Departed from one criterion.** The ticket said to reuse `CategoryLabels` for
the displayed label. Those are prose read aloud during a question — "The
category is Data Structures & Algorithms (Junior Developer)" — so reusing them
would mean parsing a parenthetical out of a sentence. The rungs are named
Junior, Mid-Level, Senior and Staff instead, which is what
`quizzes/developer/Statistics.vue` already calls the four tiers, so a player who
reads both screens sees one ladder.

300 domain, 207 server and 740 frontend tests pass, and the frontend build is
clean.

---

### QUIZ-120 · Start a quiz from a track node and come back to the track
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Discovered by:** a comparison against roadmap.sh and Pluralsight Role IQ on 2026-08-30
**Depends on:** QUIZ-119

The only way into a quiz today is `GameLobby.vue:184`. Until a node starts its own
quiz, the track is a page a player reads and then leaves, and the tier it shows can
only be changed somewhere else.

A built node starts its quiz with the same `GET /api/?questioner_type=&player_id=`
call and emits `gameCreated` the way the lobby does. `onRestart` in `GamePage.vue`
returns to the track instead of the lobby, and re-fetches that node's rating, so a
climbed tier is visible the moment the quiz ends.

**Value alone:** the track becomes the way a player plays, not a page beside the
thing they play.

**Acceptance Criteria:**
- A built node starts its quiz with the same start call, and handles `bankExhausted` and `tooFewQuestions` the way the lobby does
- Finishing a quiz started from a node returns to the track, with that node's rating re-fetched
- The lobby route into the same quiz is unchanged
- An e2e test walks lobby to track to node to finish and back to the track

**Shipped:** 2026-08-30. A built node carries its own start button, which reads
"Start this branch" or "Climb this branch" depending on whether the player has
sat it. `GamePage.vue` remembers where the sitting was started from, so
`onRestart` returns to the track rather than to the lobby, and the track
re-fetches on mount, which is what shows the new rung with no state carried
across.

The start call moved to `frontend/src/start-quiz.ts` rather than being copied.
The lobby and the track now share one set of messages for the three refusals —
`bankExhausted`, `tooFewQuestions`, and a request that did not land. A refusal
on the track leaves the track on screen with a banner above it, rather than
replacing it with an error page.

`e2e/role-track.spec.ts` walks lobby to track to node, plays DSA to the results
screen, and asserts the return lands on the track with that branch no longer
reading "Not started". 209 server and 751 frontend tests pass.

---

### QUIZ-121 · Give each quiz a sentence saying what it measures
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a comparison against roadmap.sh and Pluralsight Role IQ on 2026-08-30
**Depends on:** QUIZ-118

`QuizDefinition` in `frontend/src/quiz-registry/quiz-registry.ts` carries a `label`,
an `emoji` and a question count, and no prose. A track node is therefore a picture
and a number, and a player choosing between Code Quality and Clean Code has nothing
to choose on.

QUIZ-030 asked for the same field to render a lobby preview card and is still open.
This ticket adds `description` to the type and writes the copy for all fifteen
entries, which leaves QUIZ-030 with rendering only.

**Value alone:** a node says what it is worth taking, and QUIZ-030 loses half its
scope.

**Acceptance Criteria:**
- `description: string` on `QuizDefinition`, filled for all fifteen entries, the three hidden ones included
- One sentence each, naming what the score measures rather than restating the topic
- `RoleTrack.vue` shows it on every built node
- QUIZ-030 is cross-referenced from this ticket and from its own

**Shipped:** 2026-08-30. `description` is on `QuizDefinition` and filled for all
fifteen entries, the three hidden ones included. Every sentence starts with
"Measures" or "Maps" and names what the score is for rather than restating the
topic; the three Likert surveys say outright that there is no right answer, so a
survey cannot be read as a test. `RoleTrack.vue` shows it on every built node,
looked up by `questionerType`.

`frontend/test/quiz-registry/description.test.ts` holds the rules: present,
one sentence, distinct across quizzes, and the survey caveat. QUIZ-030 asked for
this same field to render a lobby preview card and now has rendering work only.

751 frontend tests pass and the frontend build is clean.

---

### QUIZ-122 · Roll the branches up into one Backend Developer rating
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a comparison against roadmap.sh and Pluralsight Role IQ on 2026-08-30
**Depends on:** QUIZ-119

Thirteen numbers do not answer "how good is this person at backend work", which is
the question the role framing invites. Pluralsight answers it with a Role IQ over
the Skill IQs beneath it.

Unplayed branches count as zero, and the coverage fraction sits beside the score, so
the number cannot be read as a mastery claim over branches nobody sat.

**Value alone:** one headline number, which is the thing a player screenshots and an
employer asks for.

**Acceptance Criteria:**
- The track score is computed in `domain` with tests, counting unplayed branches as 0
- Coverage is shown beside it, in the form "7 of 13 branches attempted"
- A test asserts the score does not rise when an unplayed branch is added to the track

**Shipped:** 2026-08-30. `domain/src/track-rating.ts` rolls the branch rungs up
into one score out of 100, and `GET /api/track` returns it beside the branches.
The header shows it with the coverage on the same line, so it cannot be read as
mastery of branches nobody sat.

Two decisions worth recording. A branch with no bank is left out of the
denominator entirely, because a player cannot be marked down for a quiz that
does not exist yet — the roll-up over the Backend Developer track is therefore
out of nine, not thirteen. An unplayed branch that does have a bank counts as a
zero, so the score falls when the role grows a branch nobody has sat, which a
test pins.

312 domain and 213 server tests pass.

---

### QUIZ-123 · Put a cohort percentile beside each branch rating
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a comparison against roadmap.sh and Pluralsight Role IQ on 2026-08-30
**Depends on:** QUIZ-119

A level means nothing without a reference. `domain/src/cohort-rank.ts` and
`server/src/score-histogram.js` already produce one, and both are deliberately
anonymous — the table is keyed `(questioner_type, score)` with no player column — so
this does not wait on QUIZ-110.

**Value alone:** the rating gains a meaning outside the player's own head.

**Acceptance Criteria:**
- A branch with at least `COHORT_MIN_PLAYS` plays shows a percentile, and one below the threshold shows nothing rather than a null
- `cohortRank` is reused and not reimplemented
- The percentile comes from the same histogram `Statistics.vue` already reads

**Shipped:** 2026-08-30. `cohortRank` is reused unchanged. What it ranks is new:
`player_tier` already holds one row per player per quiz, so grouping it by tier
is the cohort, and `distributionsFor` reads every branch's distribution in one
query. No player leaves the store with it, the same way `score_histogram` is
deliberately anonymous, so this did not wait on QUIZ-110.

`levelHistogram` in `branch-rating.ts` restates a count of players per tier as a
count per rung, and drops a tier it does not recognise rather than counting it
at the bottom, which would pad the cohort with plays that beat nobody. Below
`COHORT_MIN_PLAYS`, twenty by default, the node shows nothing rather than a
null. A tie still counts as beaten by nobody, so a rung everyone holds reads as
0 — a server test pins that.

312 domain, 213 server and 753 frontend tests pass.

---

### QUIZ-124 · Author the Databases and SQL bank
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** QUIZ-118 drew it as a dimmed node with no bank behind it

Backend Developer has no database branch, and it is the largest single gap: indexes,
transaction isolation, normalisation, query plans, N+1. Four tiers, following the
`adding-a-quiz` skill end to end.

**Value alone:** a playable quiz on the lobby whether or not the track ships, and one
dimmed node on QUIZ-118's track lights up.

**Acceptance Criteria:**
- Four tier files under `domain/src/databases_questions/`, ten questions minimum per tier
- A questioner extending `TieredQuestioner` with its four `CategoryLabels`, registered in `domain/src/questioner-factory.ts`
- `frontend/src/quizzes/databases/` with a definition, `GameOver.vue` and `Statistics.vue`, and a registry entry
- `node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs . databases` passes
- `server/src/domain/dist` is rebuilt, and the branch in `role-track.ts` is no longer unbuilt

**Shipped:** 2026-08-30. Forty questions across four tiers in
`domain/src/databases_questions/`, every one carrying at least two tags, with
`databases-questioner.ts` naming the tiers Application Developer, Backend Engineer, Database Engineer and Principal Data Engineer.
Registered in `questioner-factory.ts` and named by its tests, with
`frontend/src/quizzes/databases/` holding the definition and the two views copied
from the `dsa` pair. `validate-quiz.mjs` reports `PASS databases`, and 19 of 19
registered quizzes complete.

The `databases` branch of the Backend Developer track no longer renders as
unbuilt. The domain half shipped in its own commit ahead of the registry entry,
so no lobby button ever stood in front of a missing questioner.

---

### QUIZ-125 · Author the APIs and HTTP bank
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** QUIZ-118 drew it as a dimmed node with no bank behind it

Status codes, idempotency, caching headers, pagination, versioning, REST against RPC.
The `system-design` bank touches none of it at the wire level.

**Value alone:** a playable quiz on the lobby whether or not the track ships, and one
dimmed node on QUIZ-118's track lights up.

**Acceptance Criteria:**
- Four tier files under `domain/src/api_design_questions/`, ten questions minimum per tier
- A questioner extending `TieredQuestioner` with its four `CategoryLabels`, registered in `domain/src/questioner-factory.ts`
- `frontend/src/quizzes/api-design/` with a definition, `GameOver.vue` and `Statistics.vue`, and a registry entry
- `node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs . api-design` passes
- `server/src/domain/dist` is rebuilt, and the branch in `role-track.ts` is no longer unbuilt

**Shipped:** 2026-08-30. Forty questions across four tiers in
`domain/src/api_design_questions/`, every one carrying at least two tags, with
`api-design-questioner.ts` naming the tiers API Consumer, API Developer, API Designer and Principal API Architect.
Registered in `questioner-factory.ts` and named by its tests, with
`frontend/src/quizzes/api-design/` holding the definition and the two views copied
from the `dsa` pair. `validate-quiz.mjs` reports `PASS api-design`, and 19 of 19
registered quizzes complete.

The `api-design` branch of the Backend Developer track no longer renders as
unbuilt. The domain half shipped in its own commit ahead of the registry entry,
so no lobby button ever stood in front of a missing questioner.

---

### QUIZ-126 · Author the Concurrency bank
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** QUIZ-118 drew it as a dimmed node with no bank behind it

Races, locks, deadlock, atomicity, the difference between parallel and concurrent,
and what an event loop actually guarantees. This is where a senior backend answer
diverges most sharply from a junior one, so the extreme tier carries more weight here
than on most banks.

**Value alone:** a playable quiz on the lobby whether or not the track ships, and one
dimmed node on QUIZ-118's track lights up.

**Acceptance Criteria:**
- Four tier files under `domain/src/concurrency_questions/`, ten questions minimum per tier
- A questioner extending `TieredQuestioner` with its four `CategoryLabels`, registered in `domain/src/questioner-factory.ts`
- `frontend/src/quizzes/concurrency/` with a definition, `GameOver.vue` and `Statistics.vue`, and a registry entry
- `node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs . concurrency` passes
- `server/src/domain/dist` is rebuilt, and the branch in `role-track.ts` is no longer unbuilt

**Shipped:** 2026-08-30. Forty questions across four tiers in
`domain/src/concurrency_questions/`, every one carrying at least two tags, with
`concurrency-questioner.ts` naming the tiers Application Developer, Concurrent Developer, Systems Engineer and Principal Systems Engineer.
Registered in `questioner-factory.ts` and named by its tests, with
`frontend/src/quizzes/concurrency/` holding the definition and the two views copied
from the `dsa` pair. `validate-quiz.mjs` reports `PASS concurrency`, and 19 of 19
registered quizzes complete.

The `concurrency` branch of the Backend Developer track no longer renders as
unbuilt. The domain half shipped in its own commit ahead of the registry entry,
so no lobby button ever stood in front of a missing questioner.

---

### QUIZ-127 · Author the Observability bank
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** QUIZ-118 drew it as a dimmed node with no bank behind it

Structured logs, metric types, traces and spans, cardinality, and alerting on
symptoms rather than causes. `devops_questions` covers deployment and not what
happens after it.

**Value alone:** a playable quiz on the lobby whether or not the track ships, and one
dimmed node on QUIZ-118's track lights up.

**Acceptance Criteria:**
- Four tier files under `domain/src/observability_questions/`, ten questions minimum per tier
- A questioner extending `TieredQuestioner` with its four `CategoryLabels`, registered in `domain/src/questioner-factory.ts`
- `frontend/src/quizzes/observability/` with a definition, `GameOver.vue` and `Statistics.vue`, and a registry entry
- `node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs . observability` passes
- `server/src/domain/dist` is rebuilt, and the branch in `role-track.ts` is no longer unbuilt

**Shipped:** 2026-08-30. Forty questions across four tiers in
`domain/src/observability_questions/`, every one carrying at least two tags, with
`observability-questioner.ts` naming the tiers On-Call Developer, Service Owner, Site Reliability Engineer and Principal SRE.
Registered in `questioner-factory.ts` and named by its tests, with
`frontend/src/quizzes/observability/` holding the definition and the two views copied
from the `dsa` pair. `validate-quiz.mjs` reports `PASS observability`, and 19 of 19
registered quizzes complete.

The `observability` branch of the Backend Developer track no longer renders as
unbuilt. The domain half shipped in its own commit ahead of the registry entry,
so no lobby button ever stood in front of a missing questioner.

---

### QUIZ-128 · Sharpen the branch rating with accuracy, not the tier alone
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a comparison against roadmap.sh and Pluralsight Role IQ on 2026-08-30
**Depends on:** QUIZ-110, QUIZ-119

The tier says where a player stalled and not how convincingly. Two players parked at
`hard`, one at 90% and one at 40%, show the same level under QUIZ-119.

The accuracy is not attributable today. `results` rows carry `session_id`,
`questioner_type`, `player_name` and a `statistics` blob, and no `player_id` column,
so no query joins a finished result to the player who sat it. QUIZ-110 fixes that.

**Value alone:** two players at the same tier stop showing the same rating.

**Acceptance Criteria:**
- `branchRating` takes an accuracy at the reached tier and refines the level within it
- A player with no recorded results still gets the tier-only rating, unchanged
- Domain tests cover the same tier at high accuracy and at low accuracy

**Shipped:** 2026-08-30, and not blocked on QUIZ-110 after all.

The ticket assumed the accuracy had to come from `results`, which carries no
`player_id`. It does not: `answered_questions` has held `correct` per
`(player_id, questioner_type, question_key)` since migration 006, which is
cross-sitting per-player correctness already. `accuracyFor` reads it for every
branch in one query, and `branchRating` takes the record and reports a
percentage. Two players parked at `hard`, one at 90% and one at 40%, now read
differently on the track. QUIZ-110 is still worth doing for QUIZ-086 to
QUIZ-088; it is not a prerequisite for this.

**One departure.** The criterion asked for accuracy at the reached tier.
`answered_questions` records the outcome per question and not the tier it was
drawn from, so a per-tier figure is not available without storing it. This is
accuracy over the whole bank, and the type says so. A per-tier figure needs a
tier column on that table, which is its own ticket.

A player with nothing graded reads null rather than zero, so the tier-only
rating stands unchanged. 324 domain, 216 server and 761 frontend tests pass.

---

### QUIZ-129 · Make a track linkable
**Type:** Feature | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** a comparison against roadmap.sh and Pluralsight Role IQ on 2026-08-30
**Depends on:** QUIZ-118

Navigation is boolean refs in `frontend/src/pages/GamePage.vue` and there is no
vue-router in `frontend/package.json`, so no track can be bookmarked, shared, or
reached with the browser back button. Every screen in this app is the same URL.

A `?track=` query param read at boot is the smaller answer, and it is enough for a
share link. A router is the larger one, and nothing yet requires it. This ticket
exists so that choice is made deliberately rather than by whoever needs a link first.

**Value alone:** a player can send someone their roadmap.

**Acceptance Criteria:**
- Opening the site with `?track=backend-developer` lands on the track
- An unknown track id lands on the lobby rather than on an empty page
- The choice between a query param and vue-router is recorded in the ticket before the work starts

**Shipped:** 2026-08-30. `frontend/src/track-link.ts` reads `?track=` once at
boot and `GamePage.vue` opens the track when it names one. The query param won
over vue-router: it is enough for a share link, and nothing yet needs the back
button or a second linkable screen. That choice is recorded here rather than
left to whoever needs a link next.

An id that is not in `LINKABLE_TRACK_IDS` reads as no track, so a stale or
mistyped link lands on the lobby rather than on an empty page, and a malformed
query string is caught rather than thrown. Two e2e cases cover both.

761 frontend tests pass and the frontend build is clean.

---

---

### QUIZ-146 · The spine draws a ladder over a dependency graph
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a sleak audit of `RoleTrack.vue` on 2026-09-05
**Depends on:** QUIZ-118

`.track-spine` is one 2px line centred above each row. It reads as a single
trunk running top to bottom, which says the thirteen branches are a sequence.
They are not: `backendDeveloperTrack` is a DAG, and System Design alone depends
on two parents. The real edges are carried by the `After …` text inside each
card, which the line contradicts.

A player reading the graph learns the wrong order. Observability looks like the
last rung of a ladder rather than the branch after DevOps.

Drawing the true edges is the larger answer and needs positions the current
flex-wrap layout does not expose. Removing the line and leaning on the `After …`
text is the smaller one. This ticket exists so that choice is made rather than
inherited.

**Value alone:** the track stops asserting an order the domain does not have.

**Acceptance Criteria:**
- The rendered track does not imply a single linear path through the branches
- A branch with two parents is readable as having two
- The choice between drawing edges and dropping the spine is recorded here
  before the work starts

**Decision: drop the spine.** Drawing the true edges needs per-node positions,
and the rows are a flex-wrap layout that does not expose them; it would mean
measuring the DOM or replacing the layout, for a graph of thirteen nodes that
the cards already describe in words. The `After ...` line states every edge,
including both parents of System Design, and the line contradicted it. Removing
a false signal beats adding a renderer to agree with it.

**Shipped:** 2026-09-05. `.track-spine` and its element are gone. Rows are
separated by `28px` of space instead, so depth still reads without asserting an
order the domain does not have. `.branch__after` goes from `0.72rem` to
`0.78rem`, because it is now the only place an edge is stated.

Verified on rendered output at 1280px: no connecting line, and System Design
reads "After Databases & SQL and APIs & HTTP". Two tests cover both.

788 frontend tests pass and the build is clean.

---

### QUIZ-149 · Score a sitting by net MMR
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a grilling session on the E13 metrics chain on 2026-09-05, which replaced the first draft of this chain

Every question already carries an `mmr` · `TieredQuestioner.loadQuestions`
defaults it by tier and `getCurrentQuestionMmr` reads it · and nothing consumes
it. A sitting is reported as a count of correct answers, so ten easy questions
and ten extreme ones score the same.

The decisions this chain rests on were taken on 2026-09-05 and are recorded in
`CONTEXT.md`. They are summarised here so they are not re-argued per ticket:

- Progress is **net** MMR: a correct answer adds, a wrong answer subtracts.
- A question counts **once**, by its latest outcome. Answering it right after
  getting it wrong swings progress by twice its MMR.
- The threshold is **relative to the bank**: six times that bank's top-tier MMR.
- The rung is a quarter of the threshold. Staff means complete.
- Progress is live and floors at zero. Completion is permanent.
- Nothing compares one player to another.

**Net, not a sum of correct answers.** Every question offers four answers, so
chance is 25%. A survey of the banks on 2026-09-05 found that counting only
correct answers puts a quarter of each bank within reach of guesswork, which is
more than the threshold asks for in thirteen of fourteen banks. Subtracting a
wrong answer removes that: a guesser drifts down, whatever the bank's scale.

This ticket only computes and shows the number. It lands in the `statistics`
jsonb that `results` already holds, so it needs no migration and commits to no
schema before real distributions have been seen. That is why it comes first.

**Value alone:** a player sees what a sitting was worth, and the team reads real
distributions before a schema or a threshold is fixed.

**Acceptance Criteria:**
- A finished sitting reports its net MMR: a correct answer adds its `mmr`, a wrong answer subtracts it
- The score appears on the results screen beside the correct-answer count, which stays
- The figure is carried in `results.statistics`, with no new column
- Domain tests cover an all-easy sitting and an all-extreme sitting scoring differently
- Domain tests cover a sitting whose net is negative, which one sitting may be

**Shipped:** 2026-09-05. `Statistics.getNetMmr()` sums the question's own MMR,
added when the answer is right and subtracted when it is wrong.
`statisticsPayload` carries it as `netMmr`, inside the `statistics` jsonb that
`results` already holds. No migration.

**`QuestionAttempt` gained a `questionMmr` field**, because the face value was
not recorded anywhere. `mmrChange` is the movement in the *player's* MMR, and
`Player.deductPenalty` halves a penalty (`mmr -= questionMmr / 2`), so the
question's worth could only have been recovered by multiplying a penalty back
out through a formula that is free to change. A test pins the two apart.

**One departure from the acceptance criteria.** The figure is shown in the
shared `features/game-over/Statistics.vue` shell rather than beside the
correct-answer count, which lives in fourteen near-identical per-quiz panels.
The count stays exactly as it was. Putting the net beside it meant editing
fourteen files to add a fourth tile to each, the same reason QUIZ-076 put the
mastery map in the shell.

341 domain, 273 server and 781 frontend tests pass, and the frontend build is
clean.

---

### QUIZ-150 · Store net progress per branch
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a grilling session on the E13 metrics chain on 2026-09-05, which replaced the first draft of this chain
**Depends on:** QUIZ-149, QUIZ-142

QUIZ-149 makes a number that dies with the sitting. The track needs it per
player and per branch, as `player_tier` already keeps the reached tier.

**Progress** is the net MMR over every question the player has met on one
branch. A question contributes once, by its latest outcome: its MMR while the
latest answer is correct, and its MMR subtracted while the latest answer is
wrong. `answered_questions` already holds exactly one row per player, per
branch, per question, so the schema already says "latest outcome" rather than
"history".

A question answered wrong and later answered right therefore swings progress by
twice its MMR. That is what makes QUIZ-079 worth having: the explanation shown
after a wrong answer teaches something the player can be credited for.

Progress is stored rather than derived, and moved by a delta per answer. The
reasoning is in `docs/adr/0001-store-branch-progress-rather-than-derive-it.md`:
a question key is a hash of the wording, this project rewords questions, and a
derived total falls silently when it happens.

Progress never falls below zero. A wrong answer subtracts only what is there.

**QUIZ-142 is a hard blocker, not a courtesy.** This ticket adds a table, and
nothing applies migrations. Shipping the code and the migration together is what
lost every result on 2026-08-31.

**Value alone:** a branch score survives the sitting, and the track can show it.

**Acceptance Criteria:**
- Migration 008 adds the table, keyed by `(player_id, questioner_type)` like `player_tier`
- Progress moves by a delta per answer rather than being recomputed on read
- A question answered wrong and then right moves progress by twice its `mmr`
- Progress never falls below zero
- `/api/track` carries each branch's progress
- An anonymous player keeps progress against the browser GUID, as with `player_tier`
- Verified against a database that has actually had migration 008 applied

**Shipped:** 2026-09-05. Migration `008_branch_progress.sql` adds the table,
keyed `(player_id, questioner_type)` like `player_tier`.
`server/src/branch-progress.js` holds it, behind the same in-memory and
Postgres pair every other store uses.

`progressDelta` is the rule, and it is a pure function with its own tests:
a question counts once by its latest outcome, so the delta is what it
contributes now less what it contributed before. Wrong to right is worth twice
the question's MMR, and the same outcome twice is worth nothing.

**`markAnswer` now answers the outcome it replaced.** The delta cannot be
computed without it. In Postgres the previous value is read in the same
statement that overwrites it, so two requests cannot both read "never graded"
and both credit the same question. A failed write answers the fallback's memory
rather than null, because null means "never graded" and would credit it twice.

The floor at zero is applied by `GREATEST(0, progress + delta)` in the same
statement that writes it, rather than by a read followed by a write.

Progress follows a player onto an account with the rest of their history
(QUIZ-136) and is deleted with it (QUIZ-138). `schema-check.js` now expects the
new table, so a deploy that forgets the migration says so at boot.

**Verified against the live database.** `npm run migrate -- 008` applied the
migration to Neon on 2026-09-05, with the owner's approval and on its own rather
than bundled with the destructive 009. `npm run check:schema` then reported the
schema up to date.

The code path was exercised against that migrated database, not only the
schema: a correct answer added the question's MMR, a wrong answer later answered
right moved twice it, the floor at zero held, and completion survived progress
falling back to zero. The verification wrote under a throwaway player id and
deleted it again.

341 domain, 298 server and 781 frontend tests pass, and the frontend build is
clean.

---

### QUIZ-151 · Rate a branch from its progress toward the threshold
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a grilling session on the E13 metrics chain on 2026-09-05, which replaced the first draft of this chain
**Depends on:** QUIZ-150

`branchRating` reads `player_tier`, so the rung says where a player stalled.
Progress replaces that read.

**The threshold is relative to the bank.** Six times that bank's top-tier MMR.
The banks do not share a scale: the top tier is worth 400 in twelve of them, 385
in Fundamentals and 2,000 in Code Quality. A flat number completes Code Quality
on a single correct answer and asks six of everywhere else. Six top-tier
questions' worth is the same demand whatever the scale, and it needs no edit to
any of the 949 questions.

The rung is a quarter of the threshold:

| Progress | Rung |
|---|---|
| 0-25% | Junior |
| 25-50% | Mid-Level |
| 50-75% | Senior |
| 75-100% | Staff |

**The accuracy figure leaves the branch card.** This partly reverts QUIZ-128,
which shipped on 2026-08-30. The `answered_questions.correct` column stays,
because QUIZ-079 requeues wrong answers from it, but the track stops reporting
how often a player is correct. A rate on a roadmap card stops being feedback and
becomes a label on a person.

**This is what makes QUIZ-153 safe.** A random draw has no stall point, so
`player_tier` stops meaning anything on a branch. Doing this first means the
draw can change without every branch rating going quietly wrong.

**Value alone:** two players at one tier stop reading as the same player.

**Acceptance Criteria:**
- A branch rung is derived from progress as a quarter of that branch's threshold
- The threshold is computed from the bank's top-tier MMR, not written per branch
- The four rung names match the ones the statistics screen already uses
- A branch where the player has met no questions reads "Not started", not Junior
- Zero progress after a poor sitting is distinguishable from "Not started"
- The accuracy figure no longer appears on the branch card
- `answered_questions.correct` still drives the QUIZ-079 requeue

**Shipped:** 2026-09-05. `branchRating` takes progress, a threshold and whether
the player ever started, and answers the quarter of the threshold the progress
falls in. It no longer reads `player_tier` and no longer carries a tier or an
accuracy.

`thresholdFor` is six times the bank's top-tier MMR.
`player-questioner.js:topTierMmrFor` finds that by taking the maximum MMR across
the whole bank rather than reading the field named `extreme`, so it does not
depend on a private property keeping its name. It is cached per questioner
type, because building a bank means constructing every Question in it.

**"Not started" is a separate state from zero.** It is driven by
`accuracyFor(...).answered > 0`, which is whether the player was ever asked a
question here. A player who opened a branch and answered badly sits at the floor
on the bottom rung; a player who never tried is not on the ladder. Tests pin
both.

A bank whose threshold cannot be worked out rates as not started rather than as
Junior: an unreadable bank is not evidence about the player.

`answered_questions.correct` is untouched and still drives the QUIZ-079 requeue.
`accuracyOf` is kept for the results screen, which still reports one sitting's
own accuracy.

345 domain, 298 server and 782 frontend tests pass, and the frontend build is
clean.

---

### QUIZ-152 · Complete a branch, and score the role from progress
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a grilling session on the E13 metrics chain on 2026-09-05, which replaced the first draft of this chain
**Depends on:** QUIZ-151

A branch has no finished state, which is the question the roadmap framing
invites. A branch is complete once its progress has ever reached its threshold.

**Completion is permanent.** Progress is live and can fall, because a recycled
question answered wrong subtracts what it once added. Completion does not fall
with it: a branch that has ever reached the threshold stays complete. Nothing a
player earned is taken away.

Nothing is gated. An incomplete branch is startable, a complete branch is
startable, and a branch whose dependencies are untouched is startable.
`dependsOn` stays advice.

**The role score changes with it.** `trackRating` reports the mean rung as a
percentage, which now moves in 25% steps because rungs are quarters. Summing
progress across branches and dividing by the summed thresholds reports the same
thing at the resolution the data actually has. Unbuilt branches stay out of both
sums, as they do today. The coverage line QUIZ-122 insists on becomes "4 of 13
complete", which is the number a player on a roadmap wants.

**Value alone:** a player can tell which branches are behind them, and the track
says how many of thirteen are done.

**Acceptance Criteria:**
- A branch reads as complete once its progress has ever reached its threshold
- Completion survives progress falling afterwards
- The role score is summed progress over summed thresholds, excluding unbuilt branches from both
- The track header reports how many branches are complete
- Complete is distinguishable without relying on colour alone
- An incomplete branch and a complete branch are both startable

**Shipped:** 2026-09-05. `recordOutcome` stamps `completed_at` the first time
progress reaches the branch threshold, and `markComplete` only writes where the
stamp is null, so completion is set once and never moved. Progress is live and
may fall afterwards; the branch stays finished, and a domain test covers a
finished branch whose progress has since fallen to zero.

`trackRating` now takes progress, threshold and completion per branch and
answers summed progress over summed thresholds. It replaces the mean rung,
which moved in 25% steps because rungs are quarters and so reported a coarser
figure than the data holds. The score is capped at 100, because progress keeps
rising after a branch is finished.

**The denominator takes its threshold from the bank, not from the rating.** An
unstarted branch rates as `UNPLAYED`, whose threshold is zero, and using that
would drop the branch out of the denominator and flatter the score. This was
wrong on the first pass and is now covered.

The header reports "4 of 13 branches complete" in place of "attempted", which is
the number a player on a roadmap wants and still guards QUIZ-122's point.

Complete is stated in the word "Complete" on a chip, not by border colour alone.
A finished branch keeps its start button.

348 domain, 299 server and 785 frontend tests pass, and the frontend build is
clean.

---

### QUIZ-153 · Draw a branch sitting at random across the four tiers
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a grilling session on the E13 metrics chain on 2026-09-05, which replaced the first draft of this chain
**Depends on:** QUIZ-151

Both formats are `TieredQuestioner` today, so a branch sitting is an adaptive
climb: it starts easy, moves up on two consecutive correct answers and down on
three consecutive wrong ones. It measures where a player stops rather than what
they know across the spread, and a player who opens with two wrong answers may
never be shown a hard question at all.

The two formats should differ:

- **The role test keeps the current format.** The adaptive climb is what gives
  its Junior-to-Staff result a meaning, and it stays on `TieredQuestioner`.
- **A branch draws at random across the four tiers**, so one sitting samples the
  whole bank rather than one rung of it. Scored net, a hard question answered
  right is worth more than an easy one and a hard question answered wrong costs
  more, which is what stops a random draw from being a lottery.

**Take this after QUIZ-151.** While the rung is read from `player_tier`, a
random draw makes the stored tier meaningless and every branch rating wrong,
with nothing failing.

`player_tier` survives this, for the role test alone. A branch no longer resumes
at a stored tier, because a random draw has nowhere to resume to. QUIZ-154 is
the reason the role test's own resume does not currently work.

**Value alone:** a branch sitting measures a spread instead of a stall.

**Acceptance Criteria:**
- A branch sitting draws from all four tiers, independent of previous answers
- The role test still climbs and drops as it does today
- A branch sitting no longer resumes at a stored tier; the role test still does
- Both questioners satisfy `IQuestioner`, and `questioner-factory` picks by type
- QUIZ-079's requeued wrong answers still come before unseen questions
- A tier that runs out does not blank the question, as `poolToDrawFrom` guards today
- The statistics screen still reports which tier each question came from

**Shipped:** 2026-09-05. `TieredQuestioner.drawEveryTierAtRandom()` turns the
climb off for one sitting: `poolToDrawFrom` picks among the stocked tiers,
`onAnswerResult` stops moving the rung, and `resumeAt` becomes a no-op.
`questionerForPlayer` calls it, so every single-bank sitting samples the bank;
`roleTrackForPlayer` does not, so the role test still climbs.

**A flag rather than a subclass.** Every bank is already a subclass of
`TieredQuestioner`, so a second hierarchy would have meant fourteen more
classes for one behaviour.

**A regression the tests caught.** The first version broke QUIZ-079: a
requeued question sits in the tier it came from, and a uniform pick stepped over
that tier and left the second attempt to chance. The draw now narrows to the
tiers holding a requeued question when there are any, so the requeue stays a
promise. `requeue.test.js` failed on this and passes now.

**QUIZ-075 narrows to the role test.** A branch has nowhere to resume to. The
tier is still recorded, and `returning-player.test.js` still covers that; it now
also covers a branch sitting meeting more than one tier and ignoring a stored
one. QUIZ-154 tracks the role test being unable to read its own tier back.

An empty tier is out of the draw, so a spent tier cannot blank a question, and a
wholly spent bank still answers the empty tuple as before.

357 domain, 300 server and 785 frontend tests pass, and the frontend build is
clean.

---

### QUIZ-154 · The role test writes a tier it can never read back
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a grilling session on the E13 metrics chain on 2026-09-05,
while deciding whether `player_tier` survives the rework

`recordTier` in `server/src/app.js:182` writes through `sourceTypeFor`, which
answers `game.getCurrentQuestionerType()` before the session's own type. On a
role-test sitting that is the branch the last question came from, so the row
lands under `databases` or `dsa`.

`app.js:280` reads the tier back with the sitting's own type, which for a role
test is `backend-developer`. No row is ever written under that key, so
`tierFor` answers null and the role test starts at easy every time. QUIZ-075
promised a returning player their climb, and the role test never had it.

There is a second effect. The role test holds one difficulty for the whole
sitting, and writing it under a branch overwrites that branch's own reached
tier with a number that came from a different quiz.

**This is worth fixing now rather than later.** The E13 rework removes every
other reader of `player_tier`: progress replaces the rung, and the cohort
distribution is deleted. Resuming the role test becomes the table's only
remaining purpose, and it is the one thing that does not work.

**Value alone:** a returning player resumes the role test where they left off,
which is what QUIZ-075 already claims.

**Acceptance Criteria:**
- A role-test sitting records its tier under the track's own questioner type
- A second role test starts at the tier the first one reached
- A branch's stored tier is not overwritten by a role-test sitting
- A branch sitting still records and resumes as it does today
- A server test covers a role test followed by a second role test

**Shipped:** 2026-09-05. `recordTier` files the tier under
`session.questionerType` rather than `sourceTypeFor(session)`. A tier is a
property of the climb, and the role test holds one climb across thirteen banks.
Which questions were seen and what they were worth still key on the branch
through `sourceTypeFor`, so QUIZ-133 is unchanged.

Four tests replace the one that asserted the old behaviour: the tier lands under
the track, no branch tier is written by a role sitting, a first role test starts
at easy, and a second starts where the first reached. The last is deterministic
because one answer cannot move the rung — the climb needs two consecutive
correct or three consecutive wrong.

**This fix exposed a defect in QUIZ-153, shipped an hour earlier.**
`roleTrackForPlayer` builds its thirteen branch questioners through
`questionerForPlayer`, which QUIZ-153 had made turn the random draw on. Those
branches ignored `resumeAt`, so the role test's own climb was broken and the
comment claiming otherwise was wrong. The random draw now happens in `app.js`,
where the two formats actually part, and the branch questioners the role test
composes keep climbing. The resume test is what caught it.

**One criterion is now inaccurate rather than unmet.** It reads "a branch
sitting still records and resumes as it does today"; QUIZ-153 removed resume
from branches on purpose. A branch still records its tier, and resuming is now
the role test's alone.

357 domain, 303 server and 785 frontend tests pass.

---

### QUIZ-155 · Recycle an exhausted branch instead of stranding the player
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a grilling session on the E13 metrics chain on 2026-09-05, which replaced the first draft of this chain
**Depends on:** QUIZ-152

Most banks hold forty questions, a sitting needs ten, and `exhausted` fires in
`player-questioner.js` when fewer than ten unseen questions remain. The server
then refuses to start and answers `bankExhausted`.

Under net progress that becomes a dead end. Completion needs roughly 51% to 66%
accuracy depending on the bank, because each sitting subtracts about as much as
it adds below that line. A player under it meets every question, stalls below
the threshold, and is left with a card that will not start and no way forward.

**An exhausted branch recycles its whole bank.** Recycling grants nothing on its
own: a question contributes once, by its latest outcome, so meeting it again can
only flip a sign. There is nothing to farm and the ceiling stays the bank total.

The whole bank recycles rather than only the failed questions. Recycling only
the failures cannot fill a sitting once few failures remain, and that ties the
feature to arithmetic that stops holding when a bank or a threshold changes.

The cost is accepted deliberately: a recycled question answered wrong lowers
progress by twice its MMR. Progress is live, so the card shows it, and the floor
at zero stops it running away. Completion already reached is not lost.

**Value alone:** no player is stranded on a branch they cannot finish.

**Acceptance Criteria:**
- An exhausted branch offers a sitting again, drawn from the whole bank
- A recycled question answered wrong lowers progress by twice its `mmr`
- Progress still floors at zero
- Completion already reached is not lost by a poor recycled sitting
- The player is told the branch has recycled rather than meeting repeats unexplained
- `bankExhausted` no longer strands a player on a built branch

**Shipped:** 2026-09-05. A spent branch is rebuilt with an empty answered set
and started, rather than refused. The response carries `recycled: true`.

Recycling grants nothing on its own, which is what makes the whole bank safe to
re-offer: a question contributes once, by its latest outcome, so meeting it
again can only flip a sign. A recycled question answered wrong lowers progress
by twice its MMR and the floor at zero still holds, both covered in
`branch-progress.test.js`. Completion is stored separately and is not lost.

**A drafted selection still refuses.** `tooFewQuestions` is a bad pick and not a
spent bank, so the player is still asked to choose again. The role test also
still refuses: it draws from thirteen banks, and exhausting all of them is a
different condition from a branch running out.

**The notice travels with the sitting.** The page that starts a sitting is
replaced the moment it begins, so a banner there would never be read. The notice
is emitted with `gameCreated`, held by `GamePage`, and shown above the sitting as
a dismissible `role="status"` line. It is not an error: the sitting started.

357 domain, 304 server and 786 frontend tests pass, and the frontend build is
clean.

---

### QUIZ-156 · Stop comparing players to each other
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a grilling session on the E13 metrics chain on 2026-09-05, which replaced the first draft of this chain

Two features rank a player against other players. QUIZ-123 puts "Ahead of 75% of
players" on a branch card, and QUIZ-077 puts the same comparison on the results
screen through `CohortRank.vue`. Both go. A player is measured against the
threshold of the branch, never against the people who sat it.

**The branch chip barely worked anyway.** `app.js:453` ranks one of five rungs
against a histogram of rungs, and `cohortRank` deliberately does not count ties.
With five buckets almost everyone ties, so the percentile collapsed to zero and
the card read "Ahead of 0% of players". Commit `391d3c9` hid that. It did not
fix why it happened, and this ticket removes the cause.

The correct-answer count stays on the results screen. It describes one sitting
that just ended rather than labelling a person, and a player needs it to make
sense of the explanations QUIZ-079 shows.

`score_histogram` stops being written. The table itself waits for QUIZ-157.

**Value alone:** the product stops making a claim about a player relative to
other people, which is a claim it never set out to make.

**Acceptance Criteria:**
- The branch card shows no percentile
- The results screen shows no percentile, and keeps the correct-answer count
- `cohortRank`, `levelHistogram` and `CohortRank.vue` are deleted with their tests
- Nothing writes to `score_histogram`
- The `/api/track` payload no longer carries a cohort for a branch

**Shipped:** 2026-09-05. Deleted `domain/src/cohort-rank.ts`, `levelHistogram`
in `branch-rating.ts`, `server/src/score-histogram.js`,
`frontend/src/components/CohortRank.vue` and their tests. `app.js` no longer
records a score to the histogram, no longer reads `distributionsFor`, and
neither `/api/track` nor `/api/statistics` carries a cohort.

`server/src/domain/dist/cohort-rank.js` was deleted by hand. `tsc` does not
remove the output of a source file that no longer exists, so the stale copy
would have kept resolving.

The correct-answer count stays on the results screen, as decided: it describes
one sitting rather than labelling a person.

`score_histogram` is now unwritten and unread. The table waits for QUIZ-157.

334 domain, 273 server and 777 frontend tests pass, and the frontend build is
clean.

---

### QUIZ-157 · Drop the unused score_histogram table
**Type:** Tech Debt | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** a grilling session on the E13 metrics chain on 2026-09-05, which replaced the first draft of this chain
**Depends on:** QUIZ-156, QUIZ-142

After QUIZ-156 nothing reads or writes `score_histogram`, and migration 005
leaves a table behind that describes a feature the product no longer has.

It is a separate ticket because dropping a table is the one irreversible step in
that change. The rows are anonymous counters, so an unused table costs nothing
while it waits, and QUIZ-142 is a fresh lesson in what a schema change nobody
applied does to this app.

**Value alone:** the schema stops describing a feature that was removed.

**Acceptance Criteria:**
- A migration drops `score_histogram`
- The migration is verified as applied against a real database, not only written
- No code references the table

**Landed 2026-09-05, and still open.** `009_drop_score_histogram.sql` is
written, and `score_histogram` is out of `schema-check.js` because nothing reads
or writes it since QUIZ-156. The table itself is still there.

**Applied 2026-10-03.** Asked directly again while closing E13, the owner said
to apply it. `npm run migrate -- 009` ran against the real database and
reported `applied 009_drop_score_histogram.sql`. `information_schema.tables`
now lists `answered_questions`, `branch_progress`, `player_tier`, `results`
and `sessions`, and no `score_histogram`. `npm run check:schema` reports the
schema up to date with the code, and 319 server tests pass.

The three remaining mentions of the table in `server/src/player-tier.js`,
`server/src/schema-check.js` and `server/tests/schema-check.test.js` are
comments explaining its absence. No code reads or writes it.

**Superseded. Decision 2026-09-05: not yet.** Asked directly, the owner applied 008 alone
and left this one. Dropping the table is the only irreversible step in removing
the comparison, and an unused table costs nothing while it waits. The trigger is
simply wanting the schema to stop describing a removed feature.

`npm run migrate -- 009` applies it on its own; the runner takes a name prefix
for exactly this reason, and says out loud when a selected migration drops data.
The rows are anonymous counters, so what is lost is the distribution the removed
comparison was built on and nothing that identifies anybody.

304 server tests pass.

---

### QUIZ-297 · The tests reach a quiz through the tracks, not through the lobby
**Type:** Tech Debt | **Priority:** P1 | **Status:** ✅ Done
**Discovered by:** planning the removal of the lobby on 2026-10-03

**Shipped:** 2026-10-03. `e2e/support/quiz-catalog.ts` parses
`domain/src/role-track.ts` for 13 branches and exports `trackBranches`,
`branchFor`, `roleTestQuizzes` and `reachableQuizzes`. Parsed rather than
imported, because `role-track.ts` imports the questioner factory and would
pull in every bank to read thirteen strings. `candidate.ts` gained `openTrack`
and `startBranch`; `accessibility`, `contrast`, `journeys`, `double-click`,
`motion` and `role-track` all enter through them.
`frontend/test/quiz-registry/resolves-its-own-views.test.ts` holds the check
that `lobby-smoke.spec.ts` made, over all 20 quizzes instead of 16.

**A latent flake, fixed in passing.** `waitForNextQuestion` compared the
level-3 question heading, and four DSA questions read "Which structure fits?",
so a sitting that drew two of them in a row timed out on a working app. It now
compares the "Question N of M" counter, which is monotonic. The helper is this
ticket's own subject, so the fix landed here rather than as its own diff. Two
specs still compare the heading the same way: QUIZ-301.

45 e2e tests pass and 1 skips, with the lobby still in place. 799 frontend
tests pass.

`startQuiz` in `e2e/support/candidate.ts` opens `/` and clicks the lobby CTA by
its accessible name. Seven specs reach a sitting through it. The lobby is about
to stop being the page `/` renders, so each of those specs enters through a
screen that will not be there.

Move the entry to the track first, and the suite stays green on both sides of
that change. Reachability is a fact about the tracks and not a flag on the
registry: a quiz is reachable when a branch names it, or when a role track names
it as its role test. Derive the list from `roleTracks`, not from one track, and
join on `questionerType` rather than on the id. The branch `clean-code` starts
the quiz `clean-code-book`.

Every branch starts from a fresh track. `dependsOn` renders an "After X and Y"
hint and gates nothing, which `CONTEXT.md` states as an invariant.

`accessibility.spec.ts` reads `.quiz-card`, `.quiz-card__cta` and `#start-<id>`
for its reduced-motion probe. `contrast.spec.ts` reads `.chip` and
`.lobby-subtitle`. Both measure chrome and not the lobby, so both move to the
branch card instead of retiring.

The second half of this ticket pays for the one check that the move costs.
`lobby-smoke.spec.ts` started all 16 quizzes the lobby listed, because a
mis-wired quiz falls back to `quizRegistry[0]` and renders the Developer Quiz's
completion sentence. Only 13 quizzes stay reachable, so that check cannot stay
in a browser. It does not need one: the fallback is a registry lookup, so a unit
test over `quizRegistry` asserts that every quiz resolves its own
`gameOverComponent` and `statisticsComponent`. That covers all 20, including the
unplaced quizzes and the hidden ones, which the lobby never reached.

`lobby-smoke.spec.ts` and `card-hit-target.spec.ts` are about the lobby itself.
Leave them alone here. They retire in QUIZ-298.

**Value alone:** the suite stops depending on which screen the app opens on, and
covers more quizzes against the fallback bug than the lobby ever did.

**Acceptance Criteria:**
- `e2e/support/candidate.ts` starts a sitting by clicking `#start-branch-<id>`
  on the track. Only `lobby-smoke.spec.ts` still calls the lobby helper, and
  the two retire together in QUIZ-298
- `e2e/support/quiz-catalog.ts` derives the reachable quizzes from `roleTracks`
  in `domain/src/role-track.ts`, by branch and by role test
- A unit test asserts that every quiz in `quizRegistry` resolves its own
  `gameOverComponent` and `statisticsComponent`, and fails when one falls back
  to `quizRegistry[0]`
- `accessibility.spec.ts` and `contrast.spec.ts` probe the branch card and the
  track's secondary text
- The whole Playwright suite passes with the lobby still in place

---

### QUIZ-298 · The app opens on the Backend Developer track
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Discovered by:** a product decision on 2026-10-03

**Shipped:** 2026-10-03. `GamePage.vue` opens on `role-track`, and the value
that named the lobby is now `quiz` and names only the play and results
screens. `startedFromTrack` is gone: every sitting comes from the track, so
the flag carried one value. `RoleTrack.vue` lost its back button, its `back`
emit and `.track-back`.

The navbar keeps one item, labelled from `DEFAULT_TRACK` in `track-link.ts`,
which gained `LINKABLE_TRACKS` so the frontend has one copy of which tracks
exist. The label on the page itself still comes from the API.

`?track=` no longer decides which page opens, only which track. An id nothing
recognises falls back to the default rather than to the lobby, and
`role-track.spec.ts` asserts that instead of the old "Select your assessment"
heading.

`lobby-smoke.spec.ts` and `card-hit-target.spec.ts` are retired, and
`escapeForRegExp` and `startQuiz` went with them. The per-quiz results-screen
check moved into `role-track.spec.ts` over the 13 branches, and QUIZ-297's
unit test covers the registry half over all 20.

`GamePage.test.ts` was rewritten against the new machine and stubs
`RoleTrack`, which it never did. `features/user-profile/` is untouched:
QUIZ-041 owns it.

802 frontend tests pass, the build is clean, 35 e2e tests pass and 1 skips.
The 4 domain lint errors are unchanged from before this ticket and are in
files it did not touch.

The app opens on `GameLobby.vue`, a flat grid of 16 cards headed "Select your
assessment". The track is a second page behind the `#open-track` link in that
header.

**The decision this ticket carries.** The product was a catalogue of subjects a
player browses. It becomes one curated role path that sequences them. A
catalogue asks a player to know which subject is worth their time. A track
answers that question, which is the thing the player came for and the thing a
flat grid of 16 cards cannot do. The cost is that three quizzes belong to no
track and become unplaced, which QUIZ-300 settles.

There is no router. A screen is a value in `currentPage` and a `v-if` in
`frontend/src/pages/GamePage.vue`, so this is a change to that state machine.
The value `'developer-quiz'` names the lobby and the play and results screens
together. After this ticket it names only the second pair, so rename it.

**What `/` renders.** The only built track, the first entry in `roleTracks`.
Not a chooser with one card, which is the catalogue again at a smaller size. A
second role track is the condition that reopens this, and `NOW.md` carries the
trigger.

**What a new player sees.** The track map, with thirteen branches reading "Not
started" and the role test as one call to action among them. The role test used
to be the way into a track, because a player arrived from the catalogue with
intent. It is now one way in among thirteen, and `CONTEXT.md` was corrected on
2026-10-03 to say so.

`trackFromLocation` stays, because `?track=` still selects which track. The line
that reads it to switch pages goes, because the track is the default. An
unrecognised id falls back to the only track rather than to the lobby.
`startedFromTrack` also goes: every sitting comes from the track, so the flag
carries one value.

The navbar keeps one item, and its label comes from the track rather than being
a literal. The navbar's real job is the account bar — the player's name, Delete
account, and login and logout — and that is untouched.

`RoleTrack.vue` loses its `← All quizzes` button and its `back` emit. There is
no page behind it.

`currentPage === 'user-profile'` is unreachable today, because its nav item is
commented out. That is a deliberate park owned by QUIZ-041, so leave it alone.
`handleBackToGame` points at the track instead of the lobby.

Two specs lose their subject here and retire in the same diff:
`lobby-smoke.spec.ts`, whose check QUIZ-297 moved into a unit test, and
`card-hit-target.spec.ts`, whose branch-card half belongs to QUIZ-145.

`GameLobby.vue` stays on disk, so its four unit test files still pass. QUIZ-299
deletes it.

**Value alone:** a player lands on the track and plays a whole sitting from it,
with no catalogue in the way.

**Acceptance Criteria:**
- `/` renders the only built track. There is no "Select your assessment" grid
  and no `#open-track` button
- A player with no history sees thirteen branches and the role test, and can
  start any of them
- The navbar shows one item, labelled from the track, and marks it active
- Finishing a sitting returns to the track, with the branch rated
- `/?track=backend-developer` and `/?track=astronaut` both render the track
- `RoleTrack.vue` has no back button and no `back` emit
- `features/user-profile/` and the `user-profile` page value are untouched
- `frontend/test/pages/GamePage.test.ts` asserts the new machine and stubs
  `RoleTrack`
- `lobby-smoke.spec.ts` and `card-hit-target.spec.ts` are retired
- Tests, build and linter pass in `frontend/`

---

### QUIZ-300 · Three quizzes are unplaced
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** filing QUIZ-298 on 2026-10-03

`folklore`, `frontend-specialisation` and `grade-the-claim` are unplaced: no
branch names them, and no role track names them as its role test. The lobby
was their only way in, and QUIZ-298 removed it.

Their banks, their questioners and their registry entries are correct and stay.
This is a decision about the way in, not a defect.

**It is six, not three.** QUIZ-299 deleted `HIDDEN_QUIZ_IDS`, and with it the
record that `mbti`, `work-style` and `leadership` are parked on purpose. They
were never on a branch either, so `validate-quiz.mjs` now reports all six the
same way. The three Likert surveys are not a new problem; they are an old
decision that lost its home.

**Decided 2026-10-03: all six stay unplaced, each with the condition that
places it.** The record lives here rather than in `CONTEXT.md`, which is a
glossary and holds the term alone.

| Quiz | Why it is unplaced | What would place it |
|---|---|---|
| `mbti` | QUIZ-108. Its Likert scoring awards MMR for agreeing with a statement and names a correct answer on a survey that has none | That scoring is fixed |
| `work-style` | The same scoring, on the 99-item instrument | The same fix |
| `leadership` | The same scoring | The same fix |
| `frontend` | A real subject on the wrong track. It is not a backend branch, and forcing it onto one would make the Backend Developer track mean less | A Frontend Developer track |
| `folklore` | Measures whether a claim has evidence behind it. It grades the reader, not a branch subject, so no rung on a role ladder fits it | A place for the meta quizzes, which is not a role track |
| `grade-the-claim` | The same: it grades evidence strength rather than a subject | The same |

Placing `frontend` means a second role track, and that forces the decision
QUIZ-298 deferred: what `/` renders when there is more than one, and whether
an unrecognised `?track=` id becomes a 404. `NOW.md` carries that trigger.

**Value alone:** every bank the project maintains is either reachable or
recorded as deliberately not, so the next reader can tell a park from an
oversight.

**Shipped:** 2026-10-03. The decision above, and `validate-quiz.mjs` warning
on an unplaced quiz so a seventh cannot appear unnoticed. No code moved: the
honest outcome of this ticket was a record, not a branch.

**Acceptance Criteria:**
- Each unplaced quiz is reachable, or is recorded as deliberately unplaced
  with the condition that would place it
- `validate-quiz.mjs` names an unplaced quiz, so the next one is not silent
- `CONTEXT.md` defines the term and does not list the instances

---

### QUIZ-302 · Delete the Clean Code bank
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a product decision on 2026-10-17

The book's content is not wanted in the app. The Code Quality bank already
covers the subject on the Backend Developer track, with 400 questions keyed to
the `code_quality.md` ledger, so the track loses no subject.

Delete these, with every import of them:

- `domain/src/clean_code_questions/`, the four tiers of ten
- `domain/src/questioners/clean-code-book-questioner.ts` and its entry in
  `questioner-factory.ts`
- the `clean-code` branch in `domain/src/role-track.ts`
- `frontend/src/quizzes/clean-code-book/` and its entry in `quiz-registry.ts`
- the `clean-code-book` cases in `domain/tests/questioner-factory.test.ts`, and
  the member of the union in `frontend/test/features/game-over/Statistics.test.ts`

`code-quality` depends on `clean-code` today. Point it at `fundamentals`, or
`trackProblems` reports a branch that does not exist. The comment in
`e2e/support/candidate.ts` uses `clean-code` as its worked example of a branch
id that differs from its quiz id. Give it another example or delete the
sentence.

Keep `domain/src/code_quality_questions/clean_coder.ts`. It is the medium tier
of Code Quality, not book content, and the ledger cites it 103 times. Keep the
Clean Code rows in `docs/research/practice/code_quality.md`, which grade the
book's claims as research.

**Accepted consequences.** Rows keyed `clean-code-book` in Postgres stay and
nothing reads them. A stored result or a URL that names `clean-code-book` falls
back to the developer quiz, through `quizRegistry[0]` in the frontend and the
factory's fallback in the domain. QUIZ-083 and QUIZ-105 keep their history.
QUIZ-083 chose this book to open a licensing conversation in E12, and that
argument now has no book bank behind it.

**Value alone:** the app no longer teaches the book, and the track drops a
branch that duplicated Code Quality.

**Shipped:** 2026-10-17. `domain/src/clean_code_questions/`, the questioner,
`frontend/src/quizzes/clean-code-book/` and the `clean-code` branch are gone,
with their stale output in `server/src/domain/dist/`, which the build does not
delete. `code-quality` depends on `fundamentals`. `clean_coder.ts` is untouched.

The track holds twelve branches, so five count assertions moved from 13 to 12:
two in `domain/tests/`, three in `server/tests/` and one in
`e2e/role-track.spec.ts`. The e2e comment in `candidate.ts` now uses
`fundamentals`, which starts `developer`.

`validate-quiz.mjs` reports 10 of 19 complete, against 11 of 20 before. The
nine that fail failed before this change too. Domain 411 tests, frontend 730,
server 319, all pass. The domain linter reports the same 4 errors as before.
Playwright passes 33 and skips 1. One more test fails before and after this
change and is filed as QUIZ-304.

**Acceptance Criteria:**
- The paths above are deleted, and nothing imports them
- `clean_coder.ts` is untouched
- `code-quality` depends on `fundamentals`, and `trackProblems` is empty
- `validate-quiz.mjs` passes with one quiz fewer
- `server/src/dist` is rebuilt from `domain/`, not edited
- Tests, build and linter pass in `domain/` and `frontend/`, and the Playwright
  suite passes

---

### QUIZ-303 · Delete the Data Structures & Algorithms bank
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** a product decision on 2026-10-17

The Backend Developer track tests the work of an API developer, and that work
uses data structures and algorithms too rarely to earn a branch. The bank
holds 40 questions, ten a tier, and no other branch needs its subject.

Delete these, with every import of them:

- `domain/src/dsa_questions/`, the four tiers of ten
- `domain/src/questioners/dsa-questioner.ts` and its entry in
  `questioner-factory.ts`
- the `dsa` branch in `domain/src/role-track.ts`
- `frontend/src/quizzes/dsa/` and its entry in `quiz-registry.ts`
- the `dsa` cases in `domain/tests/questioner-factory.test.ts`, and the member
  of the union in `frontend/test/features/game-over/Statistics.test.ts`

`concurrency` depends on `dsa` today. Point it at `fundamentals`, or
`trackProblems` reports a branch that does not exist.

**DSA is the suite's example tiered quiz, which makes this larger than
QUIZ-302.** `e2e/journeys.spec.ts` and `e2e/role-track.spec.ts` drive the track
through `branchFor('dsa')`. `frontend/test/support/quiz-game-over.ts`,
`quiz-statistics.ts`, `ranked-game-over.test.ts`, `tiered-statistics.test.ts`
and `RoleTrack.test.ts` list it or look it up in the registry. In `server/tests/`,
`returning-player.test.js` and `track-rating.test.js` sit it through the real
factory. Move each test that resolves `dsa` through the factory, the registry
or the track to another tiered quiz. A test that uses `dsa` only as an opaque
key, as `branch-progress.test.js` does, may keep it.

**The ledger stays as research, and the citations change.**
`docs/research/practice/dsa.md` keeps its graded claims. `scripts/generate-citations.mjs`
lists `dsa` in `ENABLED_AREAS`, and its rows name questions in the deleted
files. Remove the area or clear those references, then regenerate
`domain/src/generated/practice-citations.ts`. Citations are keyed by stem, so a
stem that another bank shares with DSA (QUIZ-247) loses its DSA evidence. Say
in the `Shipped:` note how many did.

**Accepted consequences.** Rows keyed `dsa` in Postgres stay and nothing reads
them. A stored result or a URL that names `dsa` falls back to the developer
quiz, through `quizRegistry[0]` in the frontend and the factory's fallback in
the domain. QUIZ-014, QUIZ-022, QUIZ-066, QUIZ-071 and QUIZ-093 keep their
history.

**Value alone:** the track tests only subjects an API developer uses.

**Shipped:** 2026-10-17. `domain/src/dsa_questions/`, the questioner,
`frontend/src/quizzes/dsa/` and the `dsa` branch are gone, with their stale
output in `server/src/domain/dist/`. `concurrency` depends on `fundamentals`.

`dsa` is out of `ENABLED_AREAS`, and the 18 references in
`docs/research/practice/dsa.md` are cleared, or `validate-citation-wiring.mjs`
fails. The ledger keeps every claim and says why its Questions column is
empty. The regenerated file cites 3137 questions, against 3152 before. Of the 15
stems that carried a DSA citation, **0** exist in another bank, so no other
bank lost evidence.

Concurrency replaced DSA as the example tiered quiz. It also tops out at 400
MMR with 40 questions, so no expected value moved except the branch counts
(12 to 11) and the catalog sizes in `ranked-game-over.test.ts` (eleven to ten)
and `tiered-statistics.test.ts` (nine to eight). `journeys.spec.ts` now
matches Concurrency's rank names. The `adding-a-quiz` skill and
`frontend/src/quizzes/CLAUDE.md` pointed at DSA as the template and now point
at Agile. `branch-progress.test.js` keeps `dsa` as an opaque key.

`validate-quiz.mjs` reports 9 of 18 complete, and the same nine fail as before
QUIZ-302. Domain 409 tests, frontend 694, server 319, all pass. The domain
linter reports the same 4 errors. Playwright passes 33 and skips 1.

**Acceptance Criteria:**
- The paths above are deleted, and nothing imports them
- `concurrency` depends on `fundamentals`, and `trackProblems` is empty
- No test resolves `dsa` through the factory, the registry or the track
- `practice-citations.ts` is regenerated, not edited, and
  `docs/research/practice/dsa.md` keeps its claims
- `validate-quiz.mjs` passes with one quiz fewer
- `server/src/dist` is rebuilt from `domain/`, not edited
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`, and the
  Playwright suite passes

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

---

## E15 — Topic Selection

A player can already draft topics before a sitting (QUIZ-078), and the tag
vocabulary makes it useless. The Testing bank carries about thirty distinct tags
over forty questions: `Test Strategy` sits on eighteen of them and says nothing,
while `Assertions`, `Determinism` and `Test Signal` appear once each. There is
nothing a player can meaningfully choose between.

This epic gives a bank five or six subcategories that are worth choosing between,
of which a player may pick at most two. Testing under Backend Developer goes
first; the other thirteen banks follow the same shape once it is proven.

**The constraint the whole epic turns on.** A sitting asks ten questions, and
`questionerForPlayer` narrows the bank before the seen-question filter, so
`exhausted` fires when fewer than ten match. Forty questions split six ways is
about seven each, so five of six categories would refuse to start. A drafted
selection is deliberately excluded from QUIZ-155's recycling, so that refusal is
permanent rather than temporary. Either a category holds enough questions or the
player must never be offered it.

**The vocabulary.** Six categories, each covering a theme
`docs/research/practice/software_testing.md` already researches:

| Category | Covers |
|---|---|
| Test Design & Structure | Arrange-Act-Assert, fixtures, assertions, edge cases, test smells |
| Test Doubles & Isolation | mocks, stubs, coupling to implementation, test data |
| Coverage & Mutation | what a suite proves, coverage as a target, mutation score |
| Flakiness & Reliability | async waits, order dependency, determinism, quarantine, retries |
| Strategy & Levels | the pyramid, TDD, exploratory, integration against unit |
| Testing in CI & Distributed Systems | test selection and prioritisation, contract testing, microservices |

Questions keep the existing convention of exactly two tags: one category, and one
free descriptive tag. The category drives the picker. The second tag keeps the
mastery map (QUIZ-076) and the strongest and weakest topic lists informative,
since all three read the same array.

---

### QUIZ-158 · Offer only the topics that can fill a sitting
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions

**Shipped:** 2026-09-07. `bankTags` takes the player's answered keys and returns
`{ questionsNeeded, tags }`, counting each tag by what the player can still be
asked. `/api/tags` resolves the player the way the start endpoint does, so an
anonymous caller still gets the whole-bank counts, and the picker in
`GameLobby.vue` sends `player_id` and the bearer token. A topic holding fewer
than `questionsNeeded` renders struck through, disabled, and carries the reason.
Four server tests and one frontend test cover it. Server 314 passing, frontend
789 passing.

`GET /api/tags` reports every tag with a count across the whole bank, and the
picker offers all of them. Neither figure accounts for what this player has
already answered, so a player can pick a topic that cannot fill a sitting and be
refused after committing to it. `tooFewQuestions` tells them to pick again, which
is a refusal the picker could have prevented.

The count that matters is what the player can still be asked, which is the bank
count less their answered keys. `answered.keysFor` already provides it, and
`bankTags` already walks the bank.

**This comes first because it makes the rest of the epic safe.** Every later
ticket changes how many questions sit behind a topic, and this is what stops a
half-finished vocabulary from offering a choice that fails.

**Value alone:** a player is never offered a topic that will refuse them, which
is true of the vocabulary as it stands today.

**Acceptance Criteria:**
- `/api/tags` reports, per tag, how many questions this player can still be asked
- A topic that cannot fill a sitting is offered as unpickable, with the reason
- An anonymous player sees the whole-bank counts, as today
- `tooFewQuestions` stays as the server's answer, because a URL can still ask for one
- The picker still lists the most-answerable topic first

---

### QUIZ-159 · Regroup the Testing tags into six categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions
**Depends on:** QUIZ-158

**Shipped:** 2026-09-07. All forty questions retagged, category first and one
descriptive tag second. The vocabulary lives in
`domain/src/software_testing_questions/testing-categories.ts` and in
`CONTEXT.md`, and `SoftwareTestingQuestioner` declares it as `categories`.

A bank that declares categories reports the category alone through
`reportedTags`, which both `/api/tags` and the mastery map now read, so the
picker offers six rather than thirty-six. A bank that declares none still
reports its tags, because the fourteen banks convert one at a time.

**Decided against the ticket's wording on one point.** The results-screen
strongest and weakest topic lists keep reading both tags, because the epic's own
vocabulary section says the descriptive tag exists to keep them informative. The
mastery map is a map of the bank, so it takes the categories.

The four categories that hold fewer than ten are offered unpickable by QUIZ-158
until QUIZ-160 fills them: Strategy & Levels 10, Testing in CI & Distributed
Systems 8, Flakiness & Reliability 7, Test Design & Structure 7, Coverage &
Mutation 4, Test Doubles & Isolation 4. Four domain tests and one server test
cover the vocabulary. Domain 361 passing, server 315, frontend 789.

Rewrite `tags:` across the four files in
`domain/src/software_testing_questions/` so every question carries one of the six
categories above first, and one descriptive tag second.

Nothing is authored here, so the bank still holds forty and no single category
reaches ten. QUIZ-158 is what keeps that honest: the categories are offered as
unpickable until QUIZ-160 fills them, rather than offered and then refused.

The immediate gain is elsewhere. The mastery map and the topic chips on every
results screen read the same tags, and thirty tags over forty questions makes
both unreadable: most tags carry one question, so they show as gaps by
construction and never clear the two-attempt floor in `getStrongestTopics`.

**Value alone:** the results screens become readable, and the vocabulary is
decided and written down.

**Acceptance Criteria:**
- Every Testing question carries exactly two tags, the first one a category
- The six categories are the only category values used
- The categories are recorded in `CONTEXT.md` as domain vocabulary
- A domain test fails if a Testing question carries an unknown category
- The mastery map and topic chips render the six rather than thirty

---

### QUIZ-160 · Grow the Testing bank to twenty questions a category
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions
**Depends on:** QUIZ-159

**Shipped:** 2026-09-07, one tier per commit as `keying-a-bank-to-its-ledger`
requires. Eighty-one new questions take the bank from 40 to 121: thirty in each
of the first three tiers and thirty-one in staff. Testing in CI & Distributed
Systems holds 21 and the other five hold 20 each.

Every question is a new one rather than a rewrite, so no ledger reference moved.
All twenty-six unkeyed strong and moderate claims now carry a question, and the
rest of the eighty-one key further questions to claims that already carried one.
No contested or unsupported claim is keyed. Folklore-65, that flakiness is a
property of the hardware, and folklore-41, the 80% coverage gate, are the
distractors of `junior_tester.ts#23` and `mid_tester.ts#25`.

Two tests hold the line: the per-category floor of twenty, and every category in
at least three of the four tiers. Short-form and friction gates report 0/121,
the ledger validates, and the bank goes from 40 cited questions to 113.

**Uncovered by design:** the four folklore rows and the six contested or
unsupported claims stay unkeyed, because only `strong` and `moderate` may key an
answer.

Forty questions cannot support six pickable categories. Twenty each is a hundred
and twenty, so this authors about eighty new questions.

Use `keying-a-bank-to-its-ledger`.
`docs/research/practice/software_testing.md` is at maturity L4 after seven passes
and holds **sixty-eight claims, thirty-three of them not yet keyed to a question,
twenty-six of those graded strong or moderate**. Those are the first source. A
claim already carries more than one question where the evidence supports it —
claim 14 carries five — so the rest come from keying further questions to
existing claims rather than from a new research pass.

Do not key a `contested` or `unsupported` claim. Seven of the unkeyed ones are
graded that way, and the ledger says why in its boundary column.

Add questions tier by tier so the four arrays stay near thirty each. The tiers
are drawn from independently, so an uneven bank is not fatal, but a category that
lives only in one tier is a category the random draw meets rarely.

**Value alone:** every category can fill a sitting, so the picker becomes usable.

**Acceptance Criteria:**
- Each of the six categories holds at least twenty questions
- Every category is present in at least three of the four tiers
- Every new question is keyed to a claim graded strong or moderate
- `npm run check:citations` passes
- A test asserts the per-category floor, so a later edit cannot quietly break it

---

### QUIZ-161 · Cut the topic pick limit from three to two
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** 2026-09-07. `MAX_DRAFTED_TAGS` is 2. The picker reads it from
`/api/tags` as `maxTags`, so nothing else needed changing to stay in step, and
`GameLobby.vue`'s fallback moved with it. A third chip is disabled rather than
one of the two being dropped, and a longer list from a URL is still truncated.
`frontend/test/features/lobby/drafted-topics.test.ts` now fixtures `maxTags: 2`
and asserts the third chip. Server 315 passing, frontend 789.
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions
**Depends on:** QUIZ-160

`MAX_DRAFTED_TAGS` is 3. Three of six categories is half the bank, which is not a
choice so much as a filter, and the narrower the pick the more the sitting
measures what the player asked for.

The constant is already served through `GET /api/tags` as `maxTags` and read by
the picker, so the server and the interface stay in step by themselves.

**Take it after QUIZ-160.** Two of six categories is forty questions once each
holds twenty, and two of six is fourteen while they hold seven.

**Value alone:** a pick names what the player wants to be tested on rather than
what they want to avoid.

**Acceptance Criteria:**
- A player may pick at most two topics
- A third is refused rather than silently dropping one of the two
- `frontend/test/features/lobby/drafted-topics.test.ts` hardcodes `maxTags: 3`
  in its fixture and asserts a fourth chip is disabled; update it to the new limit
- The server still truncates a longer list from a URL rather than refusing it

---

### QUIZ-162 · Offer the topic picker on a track branch
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-07. `frontend/src/components/TopicPicker.vue` holds the
fetch, the pick cap and the unpickable rule, and both `GameLobby.vue` and
`RoleTrack.vue` render it. The picks stay with the caller, because the caller is
what starts the sitting.

**No server change was needed, against what this ticket assumed.** A branch card
starts its branch through the ordinary start endpoint, which
`questionerForPlayer` already narrows by tag. `roleTrackForPlayer` is reached
only by the whole-role type, and that test still offers no picker and is sent no
tags. Nothing was threaded through it.

QUIZ-145 was checked and does not want the same diff: it changes the branch card
chips and this changes what sits between them and the start button.
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions
**Depends on:** QUIZ-159

The picker is on the lobby only. `RoleTrack.vue` starts a branch with an empty
tag list, and `roleTrackForPlayer` takes no tags at all, so "subcategories within
a section" does not work where the sections actually live.

A branch sitting is built through `questionerForPlayer`, which already accepts
tags, so the server change is to thread a list through `roleTrackForPlayer` and
pass it down.

**The role test itself must keep taking no tags.** It draws across thirteen
banks, and a tag from one of them would narrow it to that branch while still
reporting itself as a sitting across the role.

The lobby picker and a track picker would otherwise be two copies of the same
fetch-and-cap logic, so the markup and the `togglePick` and `maxTags` handling
come out of `GameLobby.vue` into a shared component.

**Value alone:** a player choosing a branch off the roadmap can say what part of
it they want.

**Acceptance Criteria:**
- A branch card on the track offers the same topic picker the lobby card does
- Picking topics there narrows the branch sitting to them
- The whole-role test offers no picker and is sent no tags
- One component serves both callers, rather than the logic existing twice
- QUIZ-145 also touches these cards, so check whether the two want one diff

---

### QUIZ-163 · Decide what a drafted pick does once it runs dry
**Type:** Spike | **Priority:** P4 | **Status:** ✅ Done

**Decided, 2026-09-07: a drafted pick still does not recycle. QUIZ-155's
comment is confirmed in place, with the reasoning below added to it.**

The ticket was right that the original reasoning was written about a tag on one
question, and that a category of twenty is a different thing. It is still the
same answer, because QUIZ-158 moved the refusal to before the pick. A category
the player cannot fill is shown struck through with its remaining count and
cannot be clicked, so nobody commits to a topic and is then refused. What was a
dead end is now a closed door with a label on it.

**What the player is told and where they go.** The chip reads how many
questions are left for them against the ten a sitting needs. They pick another
category, or pick nothing: an undrafted sitting on a spent bank recycles under
QUIZ-155 already, so a player who has answered all 121 questions still has a way
to start. `tooFewQuestions` stays as the server's answer, because a URL can
still ask for a spent category.

**Why not recycle a drafted pick.** Twenty questions is two sittings. Recycling
one category would return the same twenty in the same narrow subject, and a
question contributes once by its latest outcome, so a third sitting could only
flip signs on questions the player has already met twice. That is a drill
wearing the clothes of an assessment. Recycling the whole bank does not have
that shape, because the draw crosses six categories and four tiers.

**What would reopen this.** A deliberate drill mode, where repetition is the
declared point and the sitting does not report an MMR. That is a different
feature from a drafted sitting, and it would not change this rule.
**Discovered by:** a survey of the Testing bank on 2026-09-06, which found ~30 tags over 40 questions
**Depends on:** QUIZ-160

Twenty questions behind a category is two sittings. After that the player meets
`tooFewQuestions` on that pick for good, because QUIZ-155 deliberately excludes a
drafted selection from recycling: a narrow pick that cannot fill a sitting is a
bad pick rather than a spent bank.

That reasoning was written when a tag was one of thirty. A category is a subject
a player may want to drill repeatedly, which is a different thing, and the answer
may still be the same.

The output is the decision, recorded here. Do not build until it is made.

**Value alone:** the boundary is decided deliberately rather than discovered by a
player who cannot start the topic they want.

**Acceptance Criteria:**
- The decision is recorded in this ticket with its reasoning
- If a drafted pick recycles, say what stops it becoming a drill of the same
  twenty questions
- If it does not, say what the player is told and where they are sent
- Whichever way it lands, QUIZ-155's comment is corrected or confirmed in place

---

## E16 — Bank Depth

The Software Testing bank holds 121 questions. E15 grouped them into six
categories and put a floor of twenty under each, which is two sittings on any one
topic before the picker stops offering it. This epic takes the bank to **400**:
about 67 a category, 100 a tier, six sittings deep on a drafted topic and forty
on the whole bank.

**The obstacle is evidence, not authoring.** Every question here keys a `strong`
or `moderate` claim in `docs/research/practice/software_testing.md`, which is the
only thing separating this bank from the other thirteen. The ledger holds 57
keyable claims carrying 120 references: 2.1 questions each on average and 7 on
the densest. All 57 already carry a question. 400 against 57 is seven apiece, and
the ledger already calls that a defect at three, having caught flakiness root
causes "asked three times in three costumes".

So the epic asks its first question of itself: how many questions may one claim
carry, and therefore how many claims does 400 need? **The ceiling is five, as a
warning rather than a rule, and a claim may exceed it by recording in the ledger
why its facets support more.** A flat number misjudges a compound claim: `-14`
names async wait, concurrency, order dependency and infrastructure, which is
four beliefs and can honestly carry four questions, while `-21` says 86% of
JUnit classes carry a smell, which is one belief and one question.

At five apiece, 400 needs about 84 keyable claims against 57 today.

**Who the depth is for: a stranger practising.** E11 already settled that
replayability here is for a stranger, and the author of a bank cannot be taught
by it. Done means forty sittings without a repeat and every drafted topic fresh
for six. It deliberately does **not** mean a reserve of questions held back from
practice, which is what certification integrity would want. QUIZ-086's expiring
credential inherits the consequence: a practised learner will have met the
questions a re-test draws. That is accepted here rather than designed around,
and QUIZ-086 should be read with it in mind.

**The measurement, taken 2026-09-07** rather than assumed, is why the categories
are being redrawn before anything is authored:

| Category | Claims | Questions | Per claim |
|---|---|---|---|
| Strategy & Levels | 15 | 19 | 1.3 |
| Testing in CI & Distributed Systems | 12 | 26 | 2.2 |
| Coverage & Mutation | 9 | 20 | 2.2 |
| Flakiness & Reliability | 9 | 21 | 2.3 |
| Test Design & Structure | 9 | 18 | 2.0 |
| Test Doubles & Isolation | 5 | 24 | 4.8 |

Test Doubles & Isolation rests on four claims about mocking plus one, already at
4.8 questions each, and sixteen queries have found no more. It would need
fourteen claims to hold 67 questions. **QUIZ-177 redraws it into Test
Isolation**, taking order dependency and the smell-causes-flakiness claim from
Flakiness, because a test that fails depending on what ran before it is a test
that is not isolated. That fixes a boundary that is wrong today. It does not
create claims and does not remove the shortfall: every category still needs
about five more.

**Growing the ledger is blocked by the shape of the skill.**
`evidence-based-practice-questions` defines L1 to L4, says one rung per run, and
says L4 runs no queries because it is a mapping pass. Testing has been at L4
since 2026-08-24, so there is no defined way to research it further. QUIZ-168
runs the first pass anyway and writes down what it did, which is the order
QUIZ-160 proved: run it, then put the practice in the skill.

**The grid.** The bank is a clean five per cell today, six categories by four
tiers, plus one extra in staff. 400 lands as about 17 a cell. Even tiers are not
cosmetic: `tiered-questioner.ts:174` picks a tier uniformly and then a question
inside it, so exposure is per tier. A tier of 200 beside a tier of 30 makes each
question in the small tier six times likelier to be drawn.

**Authoring is sliced by tier, not by category.** A category ticket would spread
47 questions across four files, leaving the tiers lopsided at every intermediate
state, and 47 Test Doubles questions written in one sitting would key about five
claims, which is the same defect at nine costumes. No duplicate detector catches
that, because those questions are not textually similar. Holding six categories
in mind at once is the point.

**400 is a Testing-only number.** QUIZ-155 ties the completion ceiling to the
bank total, so a 400-question Testing branch and a 40-question Databases branch
stop being comparable on the track. E15 framed Testing as the pattern the others
follow; depth is deliberately not part of that pattern yet.

---

### QUIZ-164 · Decide whether every question must key a claim
**Type:** Spike | **Priority:** P1 | **Status:** ✅ Done

**Decided, 2026-09-07. The invariant, in the form the authoring tickets quote:**

> Every question keys a `strong` or `moderate` claim, except one whose subject
> the ledger lists under `## Uncited by design`.

The eight uncited questions are not one kind, which is what the ticket assumed.
Six test something no finding speaks to and are now listed: the unit against
integration boundary, the term "false positive", what a fixture is, that an
unasserted test can fail by throwing, a missing regression test, and load
testing, which was named as a gap at L1 and is unreached after sixteen queries.
Vocabulary is the honest exception, because a candidate who cannot say what a
fixture is will not follow a question about fixture smells.

**The other two are not exceptions, they are unfinished.**
`junior_tester.ts#7`, a test coupled to a renamed private helper with no mock in
the scenario, and `staff_tester.ts#8`, which fails at midnight UTC. The ledger
already says a claim for each is reachable, and QUIZ-169 goes after both.

**The decision is enforced rather than recorded.** `validate-ledger.mjs` warns
at L4 for any bank question that keys nothing and is not listed, and fails if a
listed question turns out to be keyed after all. It is opt-in by declaring the
section, because a ledger mid-conversion is uncited nearly everywhere. The two
unfinished questions warn today, which is the check working rather than failing.
Every other ledger still passes.
**Discovered by:** planning E16 on 2026-09-07, counting 113 cited questions of 121

Eight questions carry no ledger reference, and the ledger says none should be
forced. They are definitional: what a fixture is, the unit against integration
boundary, a test with no assertion, the test double taxonomy. "Vocabulary is the
right thing to test here and no claim speaks to it."

At 121 that is a rounding error. At 400, under a rule that reads "every question
keys a strong or moderate claim", those eight are either grandfathered forever or
deleted, and nobody has said which. Every authoring ticket in this epic quotes
that invariant in its acceptance criteria, so the wording has to be true before
279 questions are written against it.

The output is the decision and the sentence, not a change to the bank.

**Value alone:** the rule every later ticket cites is settled, and a reader can
tell an uncited question from an oversight.

**Acceptance Criteria:**
- The decision is recorded here with its reasoning
- The invariant is stated in one sentence, in `CONTEXT.md` or the ledger, in the
  form the authoring tickets can quote verbatim
- If the eight stay, say what marks them as deliberate rather than missed
- If they go, say what replaces the vocabulary they test, or why nothing need

---

### QUIZ-165 · Measure the claim budget, and warn when one claim carries too many
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-07. `validate-ledger.mjs` warns when more than five
questions key one claim, counting keyed roles only because a claim behind many
distractors is reused rather than restated. A claim may declare a higher ceiling
in a new `## Claim ceilings` section by naming the distinct beliefs it holds.

`software_testing-14` declares 6: four named root causes plus the pervasiveness.
**`software_testing-34` is left warning on purpose** — six questions on three
beliefs is the stacking this exists to catch, and silencing it would have made
the first use of the tool a lie. It is recorded as debt for a later pass to
re-key.

`claim-budget.mjs` in `keying-a-bank-to-its-ledger` reports the per-category
figure, which is where the shortfall bites. Against a target of 67:

| Category | Claims | Questions | Per claim | Short by |
|---|---|---|---|---|
| Strategy & Levels | 15 | 17 | 1.1 | 0 |
| Testing in CI & Distributed Systems | 12 | 21 | 1.8 | 2 |
| Coverage & Mutation | 9 | 20 | 2.2 | 5 |
| Test Design & Structure | 9 | 18 | 2.0 | 5 |
| Flakiness & Reliability | 8 | 15 | 1.9 | 6 |
| Test Isolation | 7 | 22 | 3.1 | 7 |

**25 more claims are needed for 400.** QUIZ-177's redraw is visible here: Test
Isolation was 5 claims at 4.8 apiece and is now 7 at 3.1.
**Discovered by:** planning E16 on 2026-09-07, when 400 over 57 keyable claims came to seven apiece

`validate-ledger.mjs` caps nothing about how many questions one claim may carry.
One claim carries seven today and the average is 2.1, and the ledger's own prose
names three as a defect. Nothing measures it, so 400 questions is reachable by
writing seven costumes per claim and nobody would notice until a player met the
same finding three times in one sitting.

Two outputs. A warning when a claim exceeds a stated ceiling, which makes the
research passes necessary rather than optional. And a report of claims against
questions **per category**, because the binding constraint is not the total: a
category whose 67 questions rest on five claims is the case that fails.

**The ceiling was decided on 2026-09-07: five, as a warning, and a claim may
exceed it by recording in the ledger why its facets support more.** A flat
number misjudges a compound claim, and the warning's job is to make somebody
look rather than to be right. The one-off measurement is also already taken and
is in the epic body above; what this ticket owes is the standing check, so the
number is true next month as well.

**Value alone:** stacking seven questions on one claim stops being invisible,
which is what makes the research passes necessary rather than optional.

**Acceptance Criteria:**
- `validate-ledger.mjs` warns when a claim carries more than five keyed questions
- A claim may declare an override in the ledger, with the reason, and the warning
  respects it
- A per-category report of claims, questions and questions per claim, so the
  figure in the epic body can be re-run rather than re-derived
- The warning does not fail the build, because the bank already exceeds it in
  places and the run has to stay usable while that is true

---

### QUIZ-166 · Hold the four tiers level
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-07. A domain test fails when the largest tier exceeds the
smallest by more than a tenth, named as a constant with the draw as its reason.
It passes against 30/30/30/31 today. The tier map was lifted to module scope so
the floor test and this one read the same thing.
**Discovered by:** reading the draw in `tiered-questioner.ts` while planning E16

`poolToDrawFrom` picks a tier uniformly and then a question uniformly inside it,
so exposure is per tier and not per question. The tiers hold 30/30/30/31 today
and that is fine. Grow one to 100 while another sits at 30 and every question in
the small tier becomes more than three times likelier to be drawn, which quietly
turns the tier a player is rated into a different quiz.

This is a leading guard rather than a trailing one. It is worth having against
the bank as it stands, and it is what fails loudly if an authoring ticket skews
the bank halfway through the epic.

**Value alone:** the draw's fairness stops depending on nobody making a mistake.

**Acceptance Criteria:**
- A domain test fails when the largest tier is more than a tenth larger than the
  smallest
- The tolerance is a named constant with its reasoning beside it
- It passes against 30/30/30/31 today
- The test names the draw as the reason, so a later reader does not read it as
  tidiness

---

### QUIZ-167 · Report the questions that ask the same thing twice
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-07, inside `short-form-stats.mjs` rather than as a sixth
script. It compares every question against every other on `setup` plus stem,
reporting a pair above 55% shared meaningful wording or with an identical option
set. It prints after the flag count and does not touch the exit code, because a
fuzzy measure must not block a good question.

**It found a real pair on its first run, and it was mine.**
`staff_tester.ts#31` and `mid_tester.ts#2` both keyed `-53` with the same four
options and the same explanation, shipped in QUIZ-160 nine days after the ledger
recorded the identical defect on `-14`. The staff question is rewritten onto a
different facet of the claim, that the quality gain grows with task size, so the
claim keeps two questions and they now ask two things. Nothing was reordered.
**Discovered by:** planning E16 on 2026-09-07

`generate-citations.mjs` throws on two cited questions sharing a byte-identical
stem, and that is the whole of the duplicate protection. It cannot see two
questions a player reads as the same, and at 400 that is the likelier failure.

Key on `setup` plus stem rather than the stem alone. The friction gate caps a
stem at ten words, so the distinguishing content lives in the setup and stems
collide by construction: "What is the fix?" is not a duplicate of anything.

Extend one of the scripts in `sharpening-quiz-questions` rather than adding a
sixth. **Warn, never fail.** A hard gate on a fuzzy measure blocks a legitimate
question at the worst moment, and the existing bank may already carry hits.

**Value alone:** the 121 questions on disk are checked, and "is this already in
the bank" stops being one person's memory.

**Acceptance Criteria:**
- The report flags near-duplicate `setup` plus stem pairs, and near-duplicate
  option sets, within one area
- It runs over `software_testing` and its findings are recorded here
- It warns rather than exiting non-zero
- A pair it flags can be marked as deliberate, so the same two are not re-read
  every run

---

### QUIZ-168 · Harvest the folklore the distractors need
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-165

**Shipped:** 2026-09-07 as pass 8. Two queries, eleven claims, twelve sources.
The ledger goes from 68 claims to 79 and folklore from four to seven.

**The method that made the yield high, and it is now in the skill.** Query the
disconnect rather than the subject. A paper whose abstract says developers'
perspectives do not match the evidence gives a `folklore` row and the graded row
that corrects it in one hit. All three new folklore claims came paired that way:
review is believed to be for finding defects while three quarters of what it
finds is evolvability; larger files are believed defect-prone against the
evidence on size; hard-to-test code is believed buggier while testability smells
show no causal link to bugs.

**`evidence-based-practice-questions` gains `## The deepening pass`**, written
from what this pass did. L4 was the top rung with no defined way to research an
area already there, which is a rule the practice had already drifted from:
passes 5 to 7 ran at L4 with one query between them. The rung stops moving; the
ledger does not stop growing. It is aimed by `claim-budget.mjs`, by `## Open
gaps`, and by the ceiling warnings from QUIZ-165.

**The two most useful claims are about belief itself.** `-69` and `-70` say
developer beliefs come from personal experience rather than research and hold
only sporadically, which is the subject this entire bank is about.
**Discovered by:** the ledger's own note that a trap used three times would not be defensible

Folklore stands at four claims and two are already spent twice. The ledger is
explicit: "Reuse across tiers is defensible, but a third appearance of the same
trap in one bank would not be." 279 new questions want wrong answers somebody
actually believes, and four traps cannot carry them.

Folklore comes from practitioner belief rather than from findings, so the query
shapes of an L2 pass do not transfer and neither does its one-to-three claims a
query. That uncertainty is why this pass goes first: it is the one whose method
is least known.

**It also writes down what a research pass on an L4 area is**, as its last step
rather than its first. The skill says L4 runs no queries, and passes 5 to 7 ran
at L4 with one query between them, so the practice already drifted from the
written rule. Run the pass, then record the mode it needed.

**Value alone:** the distractor vocabulary stops repeating, which is a quality
gain against the bank as it stands, before a single new question exists.

**Acceptance Criteria:**
- New `folklore` claims, each with the practitioner source that states the belief
- The queries are added verbatim to the research log, which the validator
  requires to grow
- No existing trap is left carrying a third question
- `evidence-based-practice-questions` gains the mode this pass ran in, written
  from what it did
- `validate-ledger.mjs` passes

---

### QUIZ-169 · Evidence for what the bank already tests without a claim
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-168

**Shipped:** 2026-09-07 as pass 9. Two queries, six claims, seven sources. The
ledger is at 85 claims and **no question warns as uncited any more.**

`staff_tester.ts#8`, the token expiring at midnight UTC, keys `-83`: ambient
state is a flakiness cause in its own right, and controlling the clock and
randomness APIs finds those tests far more cheaply than rerunning.

`junior_tester.ts#7`, the renamed private helper, keys `-80` and takes the new
folklore `-85` as its distractor, which is exactly the belief its scenario
contradicts. About 28% of Java projects contain tests calling non-public methods
directly, and renames are the refactoring most likely to break a suite. Both
explanations were rewritten from the findings rather than left as craft advice.

**The third target needed no query.** `mid_tester.ts#10` was already keyed to
`-67` by pass 7; the Open gaps text describing it as outstanding was stale, as
was the text describing `senior_tester.ts#2` as keying pyramid folklore. Both
paragraphs are corrected in place.

**What the budget looks like after two passes:** the shortfall for 400 is 23
claims, down from 25, but the report counts only claims a question already keys.
Fourteen of the seventeen new claims are unattached, and they land as Strategy &
Levels 7, Test Design & Structure 4, Test Isolation 2, Flakiness 1. That
re-aims QUIZ-170 away from Test Design, which this pass nearly covered, and
towards Coverage & Mutation and Testing in CI, which neither pass touched.
**Discovered by:** the ledger naming its own next targets under `## Open gaps`

Three targets the ledger already wrote down. A clock- and randomness-driven
flakiness claim, which is "missing and would cover a question already in the
bank". The boundary-clustering belief behind `mid_tester.ts#10`, where "the
honest next step is a claim to grade, not a rewrite". And tests coupled to
implementation detail with no mock in the scenario, which `-34` does not cover
because it is about mocks.

**Refresh `## Open gaps` in the same pass.** It still describes
`senior_tester.ts#2` as keying pyramid folklore and `senior_tester.ts#9` as
keying an unsupported claim. Passes 5 to 7 fixed both, and the validator now
reports zero warnings, so the ledger's prose contradicts its own table.

**Value alone:** questions already on disk stop being uncited, and the ledger
stops describing a bank that no longer exists.

**Acceptance Criteria:**
- The three named targets are searched and graded, whichever way they land
- `mid_tester.ts#10` is re-keyed or confirmed against what the grading found
- `## Open gaps` describes the bank as it is today
- The queries are added verbatim to the research log
- `validate-ledger.mjs` passes

---

### QUIZ-170 · Evidence for the categories the budget reports thinnest
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-165, QUIZ-168

**Shipped:** 2026-09-07 as pass 10. Two queries, eleven claims, nine sources.
The ledger reaches 96 claims, 79 of them keyable, with 20 keyable claims
carrying no question yet, which is exactly the material the authoring needs.

**Aimed by the measurement, not by this ticket's guess.** The ticket named Test
Design & Structure and Test Isolation. QUIZ-169 had already nearly covered Test
Design, so the pass went to Coverage & Mutation and Testing in CI, which neither
earlier pass had touched.

The two most surprising findings are both worth a question. Choosing which
mutants to run barely beats choosing them at random: the ceiling over random
sampling is about 13% and no strategy exceeded 5%. And a green build is not
proof the work was done, with 11% of successful jobs rerun by developers who do
not trust them. Both came with the folklore they correct, `-89` and `-95`.
**Discovered by:** planning E16 on 2026-09-07

One pass aimed where the budget runs out first. The measurement in the epic body
says that is Test Isolation and Flakiness & Reliability once QUIZ-177 has moved
the boundary between them, at six and seven claims against the fourteen each
needs. Test Design & Structure and Coverage & Mutation follow at nine.

**Strategy & Levels needs nothing.** Fifteen claims carrying nineteen questions
is 1.3 apiece, so it can reach 67 on the evidence already graded, and the first
authoring ticket can begin while this pass runs. Research is not a wall in front
of the whole epic.

**Value alone:** the two thinnest categories can be authored to their share
without stacking seven questions on one claim.

**Acceptance Criteria:**
- The categories are chosen from QUIZ-165's report, not from this ticket's guess
- Each targeted category ends with enough claims for its share at the ceiling
- Where the evidence does not exist, say so here rather than grading thinly
- The queries are added verbatim to the research log
- `validate-ledger.mjs` passes

---

### QUIZ-171 · Grow the bank, round 1 of four
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-164, QUIZ-166, QUIZ-167, QUIZ-170, QUIZ-177

**Shipped:** 2026-09-07. 71 new questions take the bank from 121 to 192, with
all four tiers level at 48. Every category grew: Flakiness 29, Test Design 31,
Coverage & Mutation 32, CI 32, Strategy 33, Test Isolation 35. The floor
ratchets from 17 to 29.

**All twenty uncovered claims are now keyed**, so the ledger warns about none.
Ten folklore distractors are placed, including the four claims QUIZ-168 and
QUIZ-170 harvested.

**Two defects the gates could not catch, and what caught them.**
`junior_tester.ts#34` shipped its correct answer in `a`: the claim says 22% of
refactored methods carry a regression test, and `c` said "About four fifths".
The hand read of every `c` against its stem found it, which is why that pass
exists. And `generate-citations.mjs` refused the build because
`staff_tester.ts#33` and `mid_tester.ts#37` both asked "What should you tell
them?" byte for byte. QUIZ-167's report had correctly ignored that pair, because
their setups differ and they test different claims; the two checks are
complementary rather than redundant.

**These four were re-sliced on 2026-09-07, before any of them started.** They
were one ticket per tier file, taking junior to 100, then mid, and so on.
QUIZ-166 shipped first and made that impossible: it fails when the largest tier
exceeds the smallest by more than a tenth, so a ticket taking one tier from 30 to
100 leaves the suite red until the fourth lands. Three of the four would have
been unmergeable. The guard is right and the slicing was wrong. **QUIZ-160 ran at
30/10/10/10 for three commits and had no test to notice.**

Each ticket is now a **round**: about 70 questions spread evenly, roughly 17 to
each of the four tiers and 3 to each of the six categories within a tier. Every
round leaves the tiers level and every category deeper.

| Round | Bank after | Per tier | Per category |
|---|---|---|---|
| Round 1 | 191 | ~48 | ~32 |
| Round 2 | 261 | ~65 | ~44 |
| Round 3 | 331 | ~83 | ~55 |
| Round 4 | 400 | ~100 | ~67 |

**Round 1 keys the twenty claims that carry no question**, because the ledger
warns about them and they are the freshest evidence in it.

**Value alone:** every tier and every topic gets deeper at once, so a player at
any rating and on any drafted topic meets fresh questions after this round. A
single tier would only serve the players currently rated into it.

**Acceptance Criteria, shared by all four rounds:**
- Every new question keys a `strong` or `moderate` claim, except one listed under
  `## Uncited by design` per QUIZ-164
- No claim exceeds the ceiling QUIZ-165 set, unless it declares its facets
- The four tiers stay within a tenth of each other, per QUIZ-166
- The round ratchets the per-category floor in
  `domain/tests/software-testing-bank.test.ts` to what it achieved
- `answer-length-stats.mjs` reports no systematic length tell, and
  `question-friction.mjs` is clean. **Not `short-form-stats.mjs`**, which gates
  banks whose answers are one to three words and says nothing useful about a
  prose bank
- No two questions in the bank share a stem, because question identity is the
  stem text and a `setup` does not disambiguate it
- `validate-ledger.mjs` and `npm run check:citations` pass
- Questions are appended, never reordered, because references are `file#index`
- Every `c` is read against its own stem by hand, separately from the gates

---

### QUIZ-172 · Grow the bank, round 2 of four
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-171

**Shipped:** 2026-09-07. 69 new questions take the bank to 261, tiers at
65/65/65/66, thinnest category 41. The floor ratchets from 29 to 41.

**A deepening pass came first, and it was needed.** At 106 claims the budget
showed 211 free slots against 208 questions still to write, which is 400 reached
only by putting every claim at exactly five. Two queries added eleven claims on
test oracles and GUI fragility, which is subject matter the bank had none of and
a working tester meets constantly.

**Three ceiling warnings were relieved rather than declared away.**
`mid_tester.ts#60`, a test asserting inside a callback, moved from `-14` to
`-15`, which is where async wait actually lives. `staff_tester.ts#19` moved from
`-34` to `-82`, clearing the debt QUIZ-165 recorded. `junior_tester.ts#59` moved
from `-105` to `-47`. Only `-105` needed a declared ceiling, and it earned one by
carrying four separately measured figures.

**One key had no claim, so the claim was written rather than the key bent.**
`-107` says oracle-gap analysis is the cheap substitute for mutation analysis;
the two questions had been hung on `-07`, which does not say that.

About 70 more questions on QUIZ-171's criteria, taking the bank to roughly 261
and every category to about 44.

**Value alone:** a second round of fresh questions at every tier and topic.

---

### QUIZ-173 · Grow the bank, round 3 of four
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-172

**Shipped:** 2026-09-07. 70 new questions take the bank to 331, tiers at
83/82/83/83, thinnest category 53. The floor ratchets from 41 to 52.

A one-query deepening pass came first and added six claims on test environments,
machine-learning testing and field testing, including one that cuts against the
intuition it tests: distributed tests were measurably **less** flaky than
non-distributed ones in the product studied.

**QUIZ-167's duplicate report earned its place three times.** It caught
`senior#79` against both `senior#6` and `staff#30`, all three asking what
predicted TDD's quality gains, and `senior#73` against `staff#9` on the coverage
dispute. Both were rewritten onto claims nothing had keyed. It also caught
`junior#80` against `mid#9`, where two questions asked the same thing about
developers over-estimating testing time; that one moved to the other half of the
same claim, about running tests in the IDE.

**The hand read caught what no gate could, again.** `junior_tester.ts#80` had
its correct answer in `b`: the claim says half of developers do not run tests in
the IDE, and `c` said "Almost none".

**The claim budget is now the binding constraint.** Six claims went past the
ceiling and each was given a declared facet count with its reasoning, rather
than the questions being stacked silently. Round 4 needs another deepening pass
or the bank stops short of 400.

About 70 more on QUIZ-171's criteria, taking the bank to roughly 331 and every
category to about 55.

**Value alone:** a drafted topic reaches five sittings deep.

---

### QUIZ-174 · Grow the bank, round 4 of four
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-173

**Shipped:** 2026-09-07. **The bank is 400 questions**, one hundred in each of
the four tiers, and every category holds between 63 and 71. The floor ratchets
from 52 to 63.

A two-query deepening pass came first and added ten claims on test suite
reduction and on test code readability and naming, including one `contested` row
that cannot key anything: whether removing redundant tests preserves fault
detection is genuinely disputed, with early studies, their replications and real
JUnit studies disagreeing.

**The claim budget finishes with room.** Every category needs fourteen claims for
67 questions at the ceiling of five, and the thinnest holds seventeen. Average
density is 3.1 questions a claim, against 2.1 when the epic started at 121
questions, so the bank tripled without the evidence thinning much.

**The mapping was wrong on its first attempt and the validator said so.** Thirteen
claims went past their ceiling. Rather than declaring thirteen more facet
overrides, two questions were rewritten onto claims with room and one key was
moved, which brought it to zero warnings.

**A third misplaced key, found by hand.** `senior_tester.ts#95` had its answer in
`a`. That is one per round in three of the four rounds, and no gate has ever
found one: they measure shape, length and friction, and nothing measures whether
`c` is true.

The last round, taking the bank to 400 and every category to about 67.

**Value alone:** the epic's target. Forty sittings without a repeat, and six on
any drafted topic.

---

### QUIZ-177 · Redraw Test Doubles & Isolation into Test Isolation
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** nothing, and QUIZ-171 to QUIZ-174 depend on it

**Shipped:** 2026-09-07. `TESTING_CATEGORIES` renames the category and all 20 of
its questions are retagged. Three moved in from Flakiness & Reliability: the two
order-dependency questions, `junior_tester.ts#3` and `senior_tester.ts#20`, and
`mid_tester.ts#18`, whose shared fixture is the same failure. Test Isolation
holds 23 and Flakiness holds 17.

**Unforeseen cost, and the decision taken.** The per-category floor was 20, so
the move broke it. The floor is now 17 rather than the move being undone: what
the guard exists to hold is that every category can still fill a ten-question
sitting, and 17 holds it. QUIZ-171 onwards ratchets it back as each tier is
authored, and the constant carries that note.

No question changed file or index, so every ledger reference still resolves.
Domain 363 passing, server 316, frontend 795.
**Discovered by:** measuring claims per category on 2026-09-07 while grilling E16

Test Doubles & Isolation rests on five claims carrying 24 questions, 4.8 apiece
and already at the ceiling. It needs fourteen claims to hold its share of 400,
and sixteen queries have found four claims about mocking. It is the one category
that cannot be filled as drawn.

The boundary is also wrong on its own terms, which is what makes this worth doing
even if 400 never happens. Order dependency sits under Flakiness & Reliability,
but a test that fails depending on what ran before it is a test that is not
isolated, and the failure is the one a missing double causes: something outside
the test decided the result. The category becomes **Test Isolation**, with two
halves — isolation from a dependency, and isolation from another test.

`-15` (order dependency dominates in Python) and `-48` (a smell capable of
causing the flakiness) move with it.

**This does not create claims.** Every category still needs about five more; the
redraw stops one of them needing nine and fixes a boundary a player can feel.

**Value alone:** the picker stops offering a topic whose questions are four
findings in many costumes, and the vocabulary says what it means.

**Acceptance Criteria:**
- `TESTING_CATEGORIES` renames the category, and every question carrying it is
  retagged
- Order-dependency questions move from Flakiness & Reliability to Test Isolation
- `CONTEXT.md` records the name, what it covers and why order dependency moved
- The ledger's `Questions` column still resolves, because no question moved file
  or index
- The domain tests, the server test that asserts the six categories, and the
  frontend fixtures that name a category all pass
- No question is reordered, and `npm run check:citations` passes

---

### QUIZ-175 · Let a ledger hold more than ninety-nine claims
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** 2026-09-07, on its trigger rather than on a schedule. Pass 10 took
`software_testing` to 96 claims, and the next pass would have met the ceiling as
a malformed-id failure with no hint of what it meant. The pattern accepts two or
three digits, ids stay zero-padded below 100 so `-07` and `-100` sort together,
and the convention is now in the skill's invariants. All nine ledgers still
validate.
**Discovered by:** reading `validate-ledger.mjs:192` while planning E16

Claim ids are matched against `^<area>-\d{2}$`, so a ledger cannot pass 99
claims. `software_testing-100` fails validation as a malformed id rather than as
anything a reader would recognise.

Eighty keyable claims, plus today's eleven contested, folklore and unsupported
rows, plus whatever QUIZ-168 harvests, lands near 101. So this is likely and not
certain, which is why it is filed rather than taken now.

**Take it when a pass first pushes a ledger past 95.** Filing it early is the
point: it records the ceiling so nobody meets it as a mystery failure in the
middle of a research pass.

**Value alone:** a known ceiling stops being a trap.

**Acceptance Criteria:**
- The id pattern accepts three digits, and the existing two-digit ids still pass
- The zero-padding convention for ids under 100 is stated somewhere a later pass
  will read
- Every ledger in `docs/research/practice/` still validates

---

### QUIZ-176 · Build a bank once per request, not three times
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done

**Shipped:** 2026-09-07, and the real defect was worse than this ticket
described. `reportedTags` asked `bankCategories` **once per question**, and
every one of those calls constructed a whole questioner to read one static
field. `/api/tags` on a 121-question bank built the bank 121 times, and the
mastery map did the same. QUIZ-159 introduced that and nothing measured it.

`bankCategories` and the sitting size are now memoised the way `topTierMmrFor`
already was, and for the reason its comment already gave. Twenty `/api/tags`
calls go from 14ms to 6ms at 121 questions, and the saving grows with the bank
because the waste was per question.

**What is left, deliberately.** A start request still builds the bank once, and
twice when an exhausted bank recycles, because `questionerForPlayer` filters by
mutating the questioner it built and a shared instance would be emptied by the
first caller. Removing that needs the filter rewritten to not mutate, which is a
larger change than this ticket's value justifies. Three server tests cover the
risk the caching does carry: that a filtered bank never leaks into another
request.
**Discovered by:** measuring the per-request cost while planning E16

`GET /api/` constructs the whole bank up to twice, `/api/tags` twice, and the
statistics endpoint once. Each construction allocates every `Question` in the
bank, and the filtering then hashes a `questionKey` per question twice over. Only
`topTierMmrCache` memoises anything, and its comment already gives the reason
that applies to all of them: "building one means constructing every Question in
it".

**This is not a one-line module constant.** `player-questioner.js:37` assigns
`questioner[field] = value.filter(...)`, so a request mutates the bank it built.
A shared instance would be emptied by the first caller. The fix is either to
cache the raw questions and build the filtered view without mutating, or to clone
per request, and this ticket says which after reading it.

It is worth doing at 121 and only more so at 400, and it is independent of every
other ticket here.

**Value alone:** every quiz gets cheaper to start, not only this one.

**Acceptance Criteria:**
- A start request builds the bank at most once
- The mutation in `questionerForPlayer` cannot reach a shared instance, and a
  test proves two sittings in a row are unaffected by each other
- `/api/tags` stops constructing a second questioner to read its categories
- The server suite passes unchanged

---

## E17 — Architecture Bank Depth

E16 took Software Testing from 121 questions to 400. This epic runs the same arc
on the architecture bank, `domain/src/system_design_questions/`. Architecture
starts further back, and every ticket here carries that difference:

| | Testing at the start of E16 | Architecture today |
|---|---|---|
| Questions | 121 | 40 |
| Categories | six, picker on | none, picker off |
| Ledger maturity | L4, ten passes | L2, two passes |
| Keyable claims | 57 | 46 |
| Folklore claims | 4 | 6 |

**E16 left tooling behind, and the tooling is generic.** `validate-ledger.mjs`
carries the ceiling warning and the `## Uncited by design` opt-in.
`claim-budget.mjs` takes a ledger path and a `--target`, and groups by each
question's first tag. `short-form-stats.mjs` carries the near-duplicate report.
All three work on any area. E17 owes none of it again. What it owes is the area
work: a vocabulary, boundaries, folklore, and 360 questions.

**400 is fixed, and the research absorbs the variance.** The ledger draws a
boundary Testing never drew: most of the architecture subject is definitional,
and only what happens when teams adopt these designs has literature. That makes
the evidence supply the uncertain quantity rather than the target. Decided
2026-09-08: the number does not move, so a shortfall is answered with another
research pass and never with a smaller bank.

---

### The vocabulary

**A category is a good line when you can name its entry-tier question and its
top-tier question.** If you cannot name the entry version, the line is a
difficulty band and not a subject. The rule is in `CONTEXT.md` and it was written
here, because drawing these five is what needed it.

| Category | Entry rung | Top rung | Keyable claims |
|---|---|---|---|
| Decomposition & Service Boundaries | does splitting make it faster? | mature teams deviate from the standard advice | 14 |
| Consistency & Its Price | what does strong consistency cost? | CAP's formalisation is contested enough to dispute its use | 10 |
| Coupling & Change Cost | tightly coupled components cost more to maintain | modular maintenance shifts which failures you get | 10 |
| Architectural Debt Over Time | debt accrues whether or not you plan for it | repayment raises dependency centralisation | 7 |
| Scaling & Resource Cost | vertical or horizontal, which costs less? | replication reverses which architecture wins | 5 |

**Three candidate lines failed the test and are recorded so nobody redraws
them.** "CAP & Distributed Trade-offs" has no staff rung, because a theorem has
no measurement rung; it is a subtopic of Consistency. "Evidence & Practice in
Architecture" has no entry rung and sat entirely in the top tier. "Architectural
Debt & Coupling" passed the test and failed on fat: 18 of 46 claims in one
category, which is why it is now two.

Questions keep the two-tag convention: one category first, then one free
descriptive tag. `claim-budget.mjs` reads the first tag, and the mastery map
reads the array.

### The grid, and why it is the real constraint

Measured by QUIZ-178 on 2026-09-08, after the retag. The rungs run architect,
principal, staff, distinguished, which is the order
`SystemDesignQuestioner` passes them to `TieredQuestioner`. Fourteen of the
twenty category-by-tier cells are occupied and six are empty:

| | architect | principal | staff | distinguished |
|---|---|---|---|---|
| Decomposition & Service Boundaries | 4 | 3 | **0** | 2 |
| Consistency & Its Price | 3 | 3 | **0** | 4 |
| Coupling & Change Cost | 1 | 1 | 5 | 2 |
| Architectural Debt Over Time | **0** | **0** | 5 | 2 |
| Scaling & Resource Cost | 2 | 3 | **0** | **0** |

Three of the six holes are the staff tier, which is the measurable shape of
`staff.ts` being the debt file: all ten of its questions are about coupling and
debt. Architectural Debt Over Time is the mirror image, missing both of the two
lower rungs. The bank was authored one tier at a time from a ledger whose themes sort by
seniority, so the tiers became the subjects.

**The holes are missing questions, not a wrong boundary.** Every candidate cut
tried on 2026-09-08 had empty cells, so no redraw closes them and only authoring
does. That matters because `poolToDrawFrom` skips an empty tier rather than
failing, and a role-track sitting draws uniformly across stocked tiers. A drafted
category with two empty tiers silently changes which rungs a player is rated on,
which is exactly what `CONTEXT.md` forbids: choosing a category narrows what a
sitting is about and never how hard it is.

### When a guard ships

**A guard ships before the growth when it is already true, and inside the change
when it is not.** Tier balance is true today at 10/10/10/10, so QUIZ-179 files it
ahead of the authoring. No-empty-cell is false today and stays false until round
1, so it ships inside QUIZ-183 rather than as its own ticket. E16 learned this by
breaking it: QUIZ-171 records four authoring tickets re-sliced after QUIZ-166
shipped a guard three of them could not satisfy.

### The claim budget, and what folklore does not buy

400 over five categories is 80 each. At the ceiling of five questions a claim
that QUIZ-165 set, each category needs about 16 keyable claims and the bank needs
about 80. There are 46.

**Folklore adds nothing to that number.** `folklore` and `contested` claims may
never be keyed. QUIZ-181 buys distractors, which 360 new questions badly need,
and buys no budget at all. The whole shortfall of 34 keyable claims falls on
QUIZ-182 and QUIZ-189.

E16's measured rate is about seven keyable claims a pass: its ledger went 68 to
79 to 85 to 96 claims across passes 8, 9 and 10, taking keyable from 57 to 79.
**34 is roughly five passes**, which is why the research is two tickets and not
one.

**Aim past 80.** Testing reached 400 on 79 keyable claims, which is 5.06 a claim
against a ceiling of five, so it shipped with no headroom and left
`software_testing-34` warning on purpose. A category that lands exactly on 16 has
the same problem. Overshoot where the evidence allows it.

### The rounds

Five rounds of about 72, not four of 90. E16's round is the only measured
evidence about how much authoring fits one sitting: about 70 questions over 24
cells, which is 2.9 a cell. Architecture has 20 cells, so 90 a round is 4.5 a
cell and 55% more work in the same shape.

The defect that decides it is the one no gate catches. QUIZ-171 shipped a keyed
answer in the wrong option and only a hand read of every option against its stem
found it. That read scales with the round.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3.6 |
| Round 2 | ~184 | ~46 | ~3.6 |
| Round 3 | ~256 | ~64 | ~3.6 |
| Round 4 | ~328 | ~82 | ~3.6 |
| Round 5 | 400 | ~100 | ~3.6 |

Authoring is sliced by round, never by tier and never by category. A per-tier
ticket leaves QUIZ-179 red until the last one lands. A per-category ticket writes
80 questions onto five claims in one sitting, which is the stacking defect at
sixteen costumes.

**400 is now two banks and not twelve.** QUIZ-155 ties the completion ceiling to
the bank total, so Testing at 400 beside Databases at 40 already fails to
compare. This epic makes it two deep banks against twelve shallow ones. That does
not fix QUIZ-155, but it removes the reading that Testing is a one-off.

**The tickets below are in dependency order, not id order.** QUIZ-188, QUIZ-189
and QUIZ-190 were added by a grilling session on 2026-09-08 and carry the next
free ids, which the backlog skill requires.

---

### QUIZ-178 · Group the architecture bank into five categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-08. `system-design-categories.ts` declares the five, the
questioner exposes them, and all forty questions carry the category first and a
free tag second. `claim-budget.mjs --target 80` now reports the five and no
others. Domain 364, server 319, frontend 795 passing.

**The bank holds 40 questions, not 41.** The earlier count matched the word
`question:` inside an explanation string in `architect.ts`. The tiers are level
at 10/10/10/10.

**`system_design-30` moved from Architectural Debt Over Time to Coupling &
Change Cost.** The claim says shared databases and poor API design are the
debts practitioners report most, and that both create coupling between teams.
Debt Over Time is specifically about accrual, interest and repayment, and this
claim is about neither. The move takes Coupling to 10 keyable claims and Debt to
7, and it filled the Coupling hole at the principal rung while opening one in
Debt. The count of empty cells is unchanged at six.

**The picker guard forbade the state this ticket ships, and was widened.**
`server/tests/drafted-topics.test.js` asserted that the pickable banks are
*exactly* the categorised banks, so declaring categories without
`topicsPickable` failed it: `expected [ 'software-testing' ] to deeply equal
[ 'software-testing', 'system-design' ]`. Conversion in two sittings is the shape
E17 chose deliberately, so the test now takes an `UNDER_CONVERSION` list naming
`system-design` until QUIZ-187. The accident the test was written for — a
converted bank silently hidden — still fails. An empty list is the resting state.

**Discovered by:** planning E17 on 2026-09-08, running `claim-budget.mjs` against the flat bank

`claim-budget.mjs` already groups by each question's first tag, and on the
architecture bank that is a free vocabulary rather than a chosen one. Run today it
reports six groups: Microservices 14 claims, Architecture Decisions 14,
Consistency 6, Distributed Systems 3, Scalability 2, and **Database Selection 1**.
The last three are not subjects a player would draft between, and one of them
rests on a single claim.

That report aims every research ticket in this epic, so the vocabulary has to be
the one the epic means before any pass is aimed by it.

Retag all 40 questions into the five categories in the epic body, keeping the
two-tag convention. The category comes first and the free tag second, because the
script reads position.

**The picker stays off.** Eight questions a category cannot fill a sitting of
ten, so `topicsPickable` remains absent until QUIZ-187. The categories exist here
to aim the research, not yet to be chosen from.

**Report the grid, not only the totals.** Six of the twenty category-by-tier
cells are empty and the per-category total cannot see them. The grid is what
round 1 authors against and what QUIZ-187 waits on.

**Value alone:** `claim-budget.mjs` reports per category against the vocabulary
the epic means, which is what aims every research ticket after this one.

**Acceptance Criteria:**
- Every question in all four tiers carries the category tag first and one free tag second
- The categories are declared the way `software_testing` declares them, so the
  server and the mastery map read them
- `claim-budget.mjs --target 80` reports the five categories and no others
- A category-by-tier count is recorded here, so round 1 knows which cells are empty
- `topicsPickable` is not set, and the server test from QUIZ-162 still passes
- Any change to the vocabulary in the epic body is recorded here with its reason,
  and re-tested against the entry-rung and top-rung rule in `CONTEXT.md`

---

### QUIZ-179 · Hold the architecture tiers level and ratchet a per-category floor
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-178

**Shipped:** 2026-09-08. `domain/tests/system-design-bank.test.ts` holds six
tests: two tags a question, a known category, the category in the first tag
only, no empty category, a floor of five a category, and the tiers within a
tenth. Domain 370 passing.

**The floor starts at five**, which is Scaling & Resource Cost and is the whole
of that category's keyable evidence. Each round ratchets it.

**The tier names in the test are the rung order, not the file order.**
`SystemDesignQuestioner` passes architect, principal, staff, distinguished as
easy, medium, hard, extreme, so `staff.ts` is the third rung and not the second.
The file order misled the first draft of the epic body, which has been corrected.

**No `TIERS_PER_CATEGORY` test here.** Testing's equivalent requires three tiers
of four; E17 requires all four, and that is stricter than the bank can pass
today. It ships inside QUIZ-183 with the questions that satisfy it.

**Discovered by:** E16 re-slicing four authoring tickets after QUIZ-166 shipped

`poolToDrawFrom` picks a tier uniformly and then a question inside it, so
exposure is per tier and not per question. The architecture tiers hold
10/10/10/10 today, which is level. Grow one to 100 beside another at 30 and every
question in the small tier becomes three times likelier to be drawn.

This is a leading guard, and it holds only what is already true. **The
no-empty-cell test is deliberately not here.** It is false today and stays false
until round 1, so it ships inside QUIZ-183. A guard filed before the change that
makes it pass leaves the suite red for three sittings, which is the trap QUIZ-166
sprang on E16.

Model the test on `domain/tests/software-testing-bank.test.ts`, which already
holds both checks for Testing.

**Value alone:** the draw stays fair while the bank grows, and an authoring round
that skews it fails loudly rather than quietly.

**Acceptance Criteria:**
- A domain test fails when the largest tier is more than a tenth larger than the smallest
- The tolerance is a named constant with the draw named as its reason
- A per-category floor test fails when any category drops below the count the
  last round achieved
- Both pass against the bank as it stands after QUIZ-178

---

### QUIZ-180 · Take the architecture ledger to L3
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-09-08 as pass 3. Two queries, three sources, **no new claims**
and 46 boundaries. Maturity reads L3 and `validate-ledger.mjs` passes at that
rung, which it would not have done before the boundaries existed.

**The two queries were aimed at the two groups the ledger named**, and both paid:

- `consistency level throughput cost moderating factors workload geographic
  distribution replication` returned the numbers that separate `-14` from `-16`.
  The same Cassandra cluster costs about 22% centralised and up to 600% globally
  distributed, so the boundary between them is deployment and not workload
  alone. A third finding says which operation suffers differs by product:
  Cassandra reads in one region, MongoDB writes across regions.
- `architectural complexity maintenance effort moderating factors project size
  context` bounded `-23` twice over. The adverse effect of complexity is
  amplified **only where complexity is already high**, so it is non-linear rather
  than proportional. And a 730,000-method study concludes that code-metric
  results contradict one another unless the context and the granularity are
  fixed, which is the strongest available reason not to let a question imply
  causation.

**The third named group needed no query.** `-43` and `-44` are claims about what
the CAP theorem states, and the boundary is a scope statement rather than a
moderator: while a partition is occurring, and nothing else.

**Six keyable claims carry no question**: `-04`, `-06`, `-08`, `-24`, `-39` and
`-46`. They are recorded in `## Open gaps` as the freshest material for round 1.

**Discovered by:** the ledger's own `## Open gaps`, which names this as the next pass

Every keyable claim in `docs/research/practice/system_design.md` has `—` in its
Boundary column, and the validator requires boundaries at L3. Three groups want
the pass most, and the ledger already says which:

- `-14`, `-15` and `-16` are one finding at three magnitudes. The boundary is
  workload shape and geographic spread. A calibration question that keys any one
  of them without stating the deployment cannot be answered.
- `-43` and `-44` describe what the CAP theorem constrains. Key them only where
  the question asks about the theorem. A question that asks whether a system can
  have all three tests the folklore instead.
- `-23` correlates complexity with bug-fixing effort across 1,252 projects. The
  direction is not established, so no question may imply that lower complexity
  causes higher feature throughput.

**The uncited questions are not settled here.** They belong to the L4 mapping
pass in QUIZ-188, which is what L4 is for. This ticket advances one rung and
stops, because the skill's one-rung rule is what stops a run leaving ungraded
claims behind it.

**Value alone:** 360 questions cannot be written against claims that do not say
where they hold. This is the wall in front of the authoring, and it is the one
Testing never hit because it reached L3 before anything was keyed.

**Acceptance Criteria:**
- Every keyable claim carries a boundary, or a stated reason why it needs none
- The three groups above are handled explicitly, in the ledger rather than here
- Maturity reads L3 and the pass is added to the research log
- `validate-ledger.mjs` passes at L3

---

### QUIZ-188 · Map the architecture ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-180

**Shipped:** 2026-09-08 as pass 4. No queries, because L4 is a mapping pass.
Maturity reads L4.

**The map in both directions.** Six keyable claims carry no question — `-04`,
`-06`, `-08`, `-24`, `-39` and `-46` — and the validator now warns about each,
which is the report round 1 authors against. **No question is uncited**: all
forty key a claim, because all forty were authored from this ledger.

**`## Uncited by design` is declared and empty, on purpose.** The warning is
opt-in on the heading existing, so declaring it with nothing in it is what
switches the check on for every question E17 writes from here. The section says
what will belong in it: the definitional two thirds of the architecture subject
that the ledger's own scope statement excludes, and vocabulary as the honest
exception. An empty list that arms a check is worth more than a list written
after the fact.

**Discovered by:** a grilling session on 2026-09-08, which found E17 running a deepening pass on an L3 ledger

`evidence-based-practice-questions` defines the deepening pass only for an area
at L4, and L4 is a mapping pass over the bank rather than a research pass. E17 as
first filed went from L3 straight to the folklore harvest, so the mapping never
ran and nothing produced the list the authoring consumes.

The pass maps claims to questions in both directions. It reports the keyable
claims that carry no question, which is the freshest material round 1 keys, and
the questions that key nothing, which QUIZ-164's invariant makes a decision
rather than an oversight.

**This ticket owns `## Uncited by design`.** The architecture bank is largely
definitional by the ledger's own account, so the section is likely to be longer
here than Testing's six entries. Each listed subject says what it tests and why
no claim speaks to it. Vocabulary is the honest exception; an unfinished keying
is not.

**Value alone:** the uncovered-claim list and the uncited-question list exist,
which is what aims QUIZ-182 and QUIZ-189 and what round 1 authors against.

**Acceptance Criteria:**
- Maturity reads L4 and the pass is recorded in the research log
- Every keyable claim carrying no question is listed
- Every bank question keying nothing is keyed, or listed under `## Uncited by design` with its reason
- `validate-ledger.mjs` passes at L4 with no uncited warnings

---

### QUIZ-181 · Harvest the folklore the architecture distractors need
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-188

**Shipped:** 2026-09-08 as pass 5. Two queries, **15 claims and 11 sources**.
Folklore goes from six to ten and the ledger from 52 claims to 67.

**The disconnect query paid twice over, which is QUIZ-168's method holding on a
second area.** Neither query named a subject; both named a mismatch.

- `design patterns architecture practitioner beliefs contradicted empirical
  evidence maintainability` was the richer of the two. Patterns are believed to
  improve quality and a 2008 study says the opposite in as many words: "contrary
  to popular beliefs, design patterns in practice impact negatively several
  quality attributes". A systematic mapping of all 23 catalogued patterns found
  **no firm support for any general claim** made for them. A multi-site
  replication then supplies the boundary that keeps this honest: Decorator does
  beat the simpler solution, but only for a developer who already knows the
  pattern. And pattern classes turn out to be among the *most* change-prone in a
  system, after accounting for size, which is the second folklore pair.
- `technical debt developer perception mismatch measured impact empirical
  evidence` gave the debt-tooling trap. Measured debt and self-admitted debt
  differ significantly across fourteen production products, so a tool reading is
  not the amount owed. Beside it sits the broken-windows result, which is a
  **causal** finding from a controlled experiment rather than a correlation:
  working in a high-debt system makes a developer more likely to add debt.

**No trap carries a third question**, which the ticket required. The eight
distractor references are unchanged; this pass added claims and keyed nothing.

**Twelve keyable claims now carry no question**, up from six. Eleven of the
fifteen new claims are keyable and unattached, which is exactly the material the
authoring rounds need.

**Discovered by:** the ledger's own note that six folklore claims is thin for 46 keyable ones

Six folklore claims carry eight distractor references today, and two of the six
are already spent twice. 360 new questions need wrong answers that somebody
actually believes, and six traps cannot carry them.

Run the deepening pass QUIZ-168 wrote into `evidence-based-practice-questions`,
with the query shape that made its yield high: **query the disconnect rather than
the subject.** A paper whose abstract says practitioner belief does not match the
evidence gives a `folklore` row and the graded row that corrects it in one hit.
All three folklore claims QUIZ-168 found came paired that way.

The architecture ledger already contains the pattern. `-39`, `-40` and `-41` all
say industrial microservice practice differs from what the literature advocates,
which is a disconnect with the folklore sitting beside it unstated.

**This buys no budget.** A folklore claim may never be keyed, so the shortfall
this epic has to close is untouched by this ticket and falls entirely on QUIZ-182
and QUIZ-189.

**Value alone:** the distractor vocabulary stops repeating, which improves the 40
questions on disk before a single new one exists.

**Acceptance Criteria:**
- New `folklore` claims, each with the practitioner source that states the belief
- No existing trap is left carrying a third question
- The queries are added verbatim to the research log
- `validate-ledger.mjs` passes

---

### QUIZ-182 · Evidence for the two thinnest architecture categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-178, QUIZ-188

**Shipped:** 2026-09-08 as pass 6. Two queries, 20 claims, 16 sources. **Both
targeted categories now clear 16 keyable claims**, which is their share of 400
at the ceiling. The ledger holds 87 claims, 74 of them keyable.

**The targets were re-aimed by the measurement, exactly as the ticket required.**
This ticket was filed naming Scaling & Resource Cost and Architectural Debt Over
Time. QUIZ-181's folklore pass then landed five keyable debt claims as a side
effect of querying the debt-tooling disconnect, taking Debt from 7 to 12. So the
pass went to **Scaling (5) and Consistency (10)** instead. QUIZ-170 was re-aimed
the same way in E16, for the same reason.

**Scaling was the harder half and needed eleven claims.** The two most useful
are counter-intuitive. Autoscaling **tends to over-provision and can leave a
lower utilisation rate than a fixed scale-out or scale-up strategy**, which is
the folklore `-69` corrected. And serverless scaling spends the equivalent of 10
to 40 percent of request-handling CPU on instance churn while allocating 2 to 10
times the memory actually used — with the boundary that reducing the overhead
degrades performance, so it is a trade rather than waste.

**Consistency's six are about the gap between a documented level and a delivered
one.** `-79` is graded `strong`: production databases do not always provide the
isolation they claim, and every checker built to look has found violations. Its
boundary is the honest part — the databases examined are the ones people
suspected, so a clean check is not proof. Beside it sits an inversion worth a
calibration question: in part of the configuration space, snapshot isolation
produces *more* integrity violations than multi-version read committed.

**Six claims remain owed** — one each in Decomposition and Coupling, four in
Debt Over Time — and QUIZ-189 closes them.

**Discovered by:** planning E17 on 2026-09-08, when 400 over 46 keyable claims came to 8.7 apiece

Scaling & Resource Cost holds five keyable claims and Architectural Debt Over
Time holds eight, against the sixteen each needs for its share of 400 at the
ceiling. They are the two that stall the rounds soonest.

**The targets are confirmed against QUIZ-178's report, not taken from this
ticket.** QUIZ-170 named two categories and the measurement sent it to two
others, because an earlier pass had already covered one of them.

Where the evidence does not exist, say so here rather than grading thinly. The
ledger's stated boundary is that most of the architecture subject is
definitional, and a claim invented to fill a budget is worse than a short
category. 400 does not move, so a shortfall is answered by another pass.

**Aim past sixteen.** Testing reached 400 at 5.06 questions a claim against a
ceiling of five and shipped with no headroom.

**Value alone:** Scaling stops being the category that runs out first, so rounds
2 onward have evidence for every cell they fill.

**Acceptance Criteria:**
- Scaling & Resource Cost and Architectural Debt Over Time each clear 16 keyable claims
- The targets are re-checked against QUIZ-178's report before the pass runs
- Where the evidence does not exist, the shortfall is recorded here
- The queries are added verbatim to the research log
- `validate-ledger.mjs` passes

---

### QUIZ-189 · Evidence for the remaining three architecture categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-182

**Shipped:** 2026-09-08 as pass 7. Two queries, 9 claims, 7 sources. **The
budget is closed**: 96 claims, 82 of them keyable against a target of 80, and
every category clears its share of 16.

| Category | Keyable claims |
|---|---|
| Decomposition & Service Boundaries | 17 |
| Architectural Debt Over Time | 17 |
| Consistency & Its Price | 16 |
| Coupling & Change Cost | 16 |
| Scaling & Resource Cost | 16 |

**The best claim in the pass answers a question the bank never asked.** A
retrospective cohort study — a design chosen specifically to assess causality —
compared microservice-first GitHub projects against comparable monolithic ones
and found **no statistically significant difference in velocity**. The bank
already had `-48`, the folklore that migrating makes a system faster; this is the
delivery-speed half of the same belief, and it is now gradable rather than
folklore.

**The aging-system pair is the other one worth naming.** 1,300 systems over 19
million changes and 25 years: atrophy stunts evolution, raises bug-proneness and
disengages developers, and small increments of modularity are a powerful antidote
whose potency fades as the system ages. The authors' own conclusion becomes
folklore `-95`: refactoring the architecture **slows** decay and does not stop
it, so organisations must plan to retire systems rather than hope to maintain
them.

**42 keyable claims carry no question**, which is what the five authoring rounds
now consume.

**Discovered by:** a grilling session on 2026-09-08, costing the shortfall at E16's measured rate

Decomposition & Service Boundaries holds 14 keyable claims, Consistency & Its
Price 10, and Coupling & Change Cost 9. All three need 16.

The shortfall for the whole bank is 34 keyable claims and E16 found about seven a
pass, so the research is five passes and cannot be one ticket. QUIZ-182 takes the
two that block soonest. This one clears the budget.

**Done is a number, not a pass count.** This ticket ends when
`claim-budget.mjs --target 80` reports no category short, however many passes
that takes.

**Value alone:** rounds 4 and 5 can be authored without stacking sixteen
questions on one claim.

**Acceptance Criteria:**
- `claim-budget.mjs --target 80` reports no category short of its claims
- Where the evidence does not exist, the shortfall is recorded here
- The queries for every pass are added verbatim to the research log
- `validate-ledger.mjs` passes

---

### QUIZ-183 · Grow the architecture bank, round 1 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-179, QUIZ-182

**Shipped:** 2026-09-08. 72 new questions take the bank from 40 to 112, tiers
level at 28 each. Domain 371, server 319, frontend 795 passing.

**Every cell of the grid is now stocked**, at five or six questions each:

| | architect | principal | staff | distinguished |
|---|---|---|---|---|
| Decomposition & Service Boundaries | 6 | 6 | 6 | 6 |
| Consistency & Its Price | 6 | 6 | 6 | 6 |
| Coupling & Change Cost | 5 | 6 | 5 | 6 |
| Architectural Debt Over Time | 6 | 5 | 5 | 5 |
| Scaling & Resource Cost | 5 | 5 | 6 | 5 |

The six empty cells are filled and the floor ratchets from 5 to 21.

**All 42 uncovered claims are keyed**, so the validator warns about none. Eleven
folklore claims are placed as distractors, including seven of the eight harvested
by QUIZ-181 and QUIZ-182. **`-47` and `-51` were deliberately passed over**: they
already carry three and two references, and a trap on its third appearance in one
bank is not defensible.

**The near-duplicate report earned its place on the first run.** A staff question
keying `-14` came back at 65% shared wording with `architect.ts#4`, which keys the
same claim — "How much throughput does that cost?" against "Roughly what
throughput does that cost?". It was rewritten onto the claim's boundary instead,
asking which deployment the ten-to-twenty-five percent figure assumes. Two
questions on one claim now ask two things.

**The option gate caught six shapes and taught one rule worth writing down.**
`short-form-stats.mjs` classifies any option opening with "a" or "an" as a
quantity, because those are quantifiers, so an option set mixing "A bigger
machine" with noun phrases reads as two shapes. Avoid the leading article unless
every option carries one.

**Discovered by:** planning E17 on 2026-09-08

Each round adds about 72 questions spread evenly: roughly 18 to each of the four
tiers and about 3.6 to each of the twenty category-by-tier cells. Every round
leaves the tiers level and every category deeper.

**Round 1 fills the six empty cells**, which is what makes the categories
subjects rather than difficulty bands. Three of the six are the staff tier.

**Round 1 also ships the no-empty-cell test**, in the same diff as the questions
that make it pass, per the guard rule in the epic body. Rounds 2 to 5 inherit it.

**Round 1 keys the claims that carry no question yet**, from QUIZ-188's list,
because the validator warns about them and they are the freshest evidence in the
ledger.

**Value alone:** every tier and every category gets deeper at once, so a player
at any rating meets fresh questions after this round. A single tier would only
serve the players currently rated into it.

**Acceptance Criteria, shared by all five rounds:**
- Every new question keys a `strong` or `moderate` claim, except one listed under
  `## Uncited by design` per QUIZ-164 and QUIZ-188
- A question that keys `-01`, `-09`, `-14`, `-15` or `-16` states the regime it is
  in, per the boundaries QUIZ-180 wrote
- No claim exceeds the ceiling QUIZ-165 set, unless it declares its facets
- The four tiers stay within a tenth of each other, per QUIZ-179
- No category-by-tier cell is empty
- The round ratchets the per-category floor to what it achieved
- Every option is read by hand against its stem, because a keyed answer in the
  wrong position is the defect no gate catches
- `short-form-stats.mjs`, including its near-duplicate report, and
  `question-friction.mjs` are clean
- `validate-ledger.mjs` and `npm run check:citations` pass
- Questions are appended, never reordered, because references are `file#index`

---

### QUIZ-184 · Grow the architecture bank, round 2 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-183

**Shipped:** 2026-09-08. 72 new questions take the bank from 112 to 184, tiers
level at 46 each. The floor ratchets from 21 to 34. Domain 371, server 319,
frontend 795 passing.

**Every claim now carries a second question, and none carries more than four.**
`claim-budget.mjs --target 80` reports no category short: Consistency 2.4
questions a claim, the rest at 2.1 or 2.2.

**The round was authored by facet rather than by claim.** A second question on a
claim asks what the first did not: `-14` is asked once for its number and once
for the baseline that number is measured against, and `-02` once for the
recommendation and once for the boundary above which the evidence is silent.
That is what keeps the near-duplicate report quiet at two questions a claim, and
it is the discipline rounds 3 to 5 need most, because the facets get scarcer.

**Five more folklore claims are placed as distractors.** None reaches a third
reference.

The bank goes from about 112 to about 184. Acceptance criteria are QUIZ-183's,
shared by all five rounds.

**Value alone:** a second sitting on any drafted topic draws questions the first
one could not.

---

### QUIZ-185 · Grow the architecture bank, round 3 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-184

**Shipped:** 2026-09-08. 72 new questions take the bank from 184 to 256, tiers
level at 64 each. The floor ratchets from 34 to 47. Domain 371, server 319,
frontend 795 passing.

**The round was aimed by the reference counts rather than by category.** Before
it, fourteen keyable claims carried one question, 38 carried two, 26 carried
three and four carried four. The round took the fourteen singletons up first,
then the doubles, and left the four at four alone. Consistency & Its Price is now
the densest category at 3.4 questions a claim.

**Three duplicate stems were caught, two by `generate-citations.mjs` and one by
the near-duplicate report.** `distinguished.ts#43` and `#51` both asked "What
does the evidence say?", and two staff questions both asked "What does the
evidence predict?" — a generic stem is the natural thing to reach for at this
depth, and it is exactly what a byte-identical check catches. The report also
found `architect.ts#53` and `principal.ts#16` carrying an identical option set
for the same claim, which is the sharper failure: two questions that look
different and answer the same.

**Fixing a stem is not free.** Renaming one of the pair to "What does that budget
assume?" left a stem that no longer matched its own options, which were about how
realistic the budget was. It reads "How realistic is that budget?" now. A stem
edit made to satisfy a gate has to be re-read against the options.

The bank goes from about 184 to about 256. Acceptance criteria are QUIZ-183's,
shared by all five rounds.

**Value alone:** every category passes 50 questions, which is five sittings on a
drafted topic.

---

### QUIZ-186 · Grow the architecture bank, round 4 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-185, QUIZ-189

**Shipped:** 2026-09-08. 72 new questions take the bank from 256 to 328, tiers
level at 82 each. The floor ratchets from 47 to 61. Domain 371, server 319,
frontend 795 passing.

**This is the round where the ceiling started to bite.** Consistency & Its Price
now rests at 4.2 questions a claim against a warning threshold of five. Two
claims went past it and they were handled differently, which is the useful part:

- **`-27` declares a ceiling of 6.** It carries two separate findings — that
  architectural debt accumulates constantly and unavoidably, and that refactoring
  is triggered reactively by a delivery crisis. Two beliefs, six questions, and
  the first entry in this ledger's `## Claim ceilings`.
- **`-32` did not.** "Technical debt reduces reliability over a multi-year
  lifecycle" is one belief, so a sixth question on it is the stacking defect the
  warning exists to catch. The question was rewritten onto `-93`, asking which
  finding about an aging system reaches a finance committee.

**Eight duplicate stems and thirteen malformed option sets were caught.** At four
questions a claim the generic stem is the path of least resistance, and "What
should you expect?" appeared three times across two files. The option gate found
the same leading-article trap as round 1 plus four options over the three-word
limit, and two option pairs that were the same answer written twice — "Metrics
override people" beside "People override metrics".

The bank goes from about 256 to about 328. Acceptance criteria are QUIZ-183's,
shared by all five rounds.

**Value alone:** every category passes 65 questions, which is six sittings on a
drafted topic.

---

### QUIZ-190 · Grow the architecture bank, round 5 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-186

**Shipped:** 2026-09-08. **The bank reaches 400**, 100 questions in each of the
four tiers, every one of the twenty category-by-tier cells stocked at fifteen or
more. The floor ratchets from 61 to 74. Domain 371, server 319, frontend 795
passing.

| Category | Questions | Claims | Per claim |
|---|---|---|---|
| Decomposition & Service Boundaries | 85 | 17 | 5.0 |
| Coupling & Change Cost | 83 | 19 | 4.4 |
| Architectural Debt Over Time | 81 | 17 | 4.8 |
| Consistency & Its Price | 77 | 16 | 4.8 |
| Scaling & Resource Cost | 74 | 16 | 4.6 |

**Sixteen claims went past the ceiling on the first keying, and the split between
them is the useful record.** Seven were genuinely compound and now declare six in
`## Claim ceilings`, each naming its two findings — `-13` organisational change
and where the work goes, `-21` coupling cost and its concentration, `-26` linear
against exponential accrual, `-28` detection and remediation, `-55` one finding
per pattern, `-67` what experience changes and what it costs, `-84` the missing
comparison and the workload dependence.

**Nine were not, and ten questions were rewritten onto claims with headroom.**
`-62` had reached seven, which is the stacking defect at its worst: "measured and
self-admitted debt differ" is one belief however many ways it is asked. The
rewrites went to claims the round had under-used, and each was re-read against
the near-duplicate report afterwards, which caught one option pair that had
become the same answer twice.

**The epic's arithmetic held.** 400 over 82 keyable claims is 4.88, and the epic
body warned that leaves no headroom. It did not: the last round spent every slot
the ceiling allowed and needed seven declared overrides to fit. A sixth round
would have needed new evidence, not new questions.

The bank reaches 400. Acceptance criteria are QUIZ-183's, shared by all five
rounds.

**Value alone:** forty sittings on the whole bank without a repeat, which is what
the epic promised.

---

### QUIZ-187 · Offer architecture topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-183

**Shipped:** 2026-09-08. `topicsPickable: true` on the system-design definition
and `system-design` removed from the `UNDER_CONVERSION` list QUIZ-178 added to
`server/tests/drafted-topics.test.js`. That list is empty again, which is its
resting state. Server 319 and frontend 795 passing.

**No component work was needed**, as the ticket expected. The picker has been one
component shared by `GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, and both
read `topicsPickable` from the definition.

**Both conditions the ticket set are met.** Every category holds 21 questions,
which is two sittings before QUIZ-158's guard could strike it, and every category
carries questions in all four tiers, so drafting one narrows what a sitting is
about without changing which rungs it draws from.

**Discovered by:** planning E17 on 2026-09-08, splitting the conversion from the picker

QUIZ-178 groups the bank and deliberately leaves the picker off, because eight
questions a category cannot fill a sitting. Round 1 takes every category past ten
and fills every empty cell, so the picker becomes honest and this ticket turns it
on.

**Both conditions matter.** Ten questions makes a category pickable. Questions in
all four tiers makes the choice a subject rather than a difficulty band, and
without it a drafted category quietly changes which rungs the player is rated on.

Set `topicsPickable: true` in
`frontend/src/quizzes/system-design/system-design-quiz.definition.ts`. The picker
component is shared by `GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, so no
component work is expected. If any is needed, that is a finding worth recording
here.

**The server test QUIZ-162 added is what makes this owed rather than optional.**
It fails when a bank that declares categories ships with the picker hidden.

**Value alone:** a player can draft an architecture topic, which is the whole
point of grouping the bank.

**Acceptance Criteria:**
- `topicsPickable` is true for `system-design`
- Every category is offered as pickable for a player with no history
- Every category holds questions in all four tiers
- A player deep into one category still sees it struck through when it can no
  longer fill a sitting, per QUIZ-158
- The picker appears on both the lobby card and the branch card

---

## E18 — Observability Bank Depth

E16 took Software Testing from 121 questions to 400. E17 ran the same arc on
architecture and finished on 2026-09-08. This epic runs it a third time, on
`domain/src/observability_questions/`.

Observability starts behind both of them, and every ticket here carries that
difference:

| | Testing at the start of E16 | Architecture at the start of E17 | Observability today |
|---|---|---|---|
| Questions | 121 | 40 | 40 |
| Tiers | level | 10/10/10/10 | 10/10/10/10 |
| Categories | six, picker on | none, picker off | none, picker off |
| Ledger maturity | L4, ten passes | L2, two passes | **none** |
| Keyable claims | 57 | 46 | **0** |
| Citations enabled | yes | yes | **no** |

The tier order is on-call developer, service owner, SRE, principal SRE, which is
the order `ObservabilityQuestioner` passes to `TieredQuestioner` as easy, medium,
hard, extreme. The file names are the rung names, so no correction of the kind
QUIZ-179 needed applies here.

**This epic is a third bank conversion, and `NOW.md` forbids starting one without
a skill.** Converting a bank to categories has now been done twice, on Testing
and on architecture, and the six sittings E17 took are undocumented. `NOW.md`
also names Security as the next conversion, because Security has an L2 ledger and
observability has none. **QUIZ-207 owns that skill**, and E18 does not start
until it is written. E18 is the epic after Security rather than instead of it.

**The tooling is generic and E18 owes none of it.** `validate-ledger.mjs`,
`claim-budget.mjs --target` and `short-form-stats.mjs` all take an area and work
on any of them. What E18 owes is the area work: a vocabulary, a ledger from
nothing, folklore, and 360 questions.

**E18 is complete, 2026-09-08.** The bank holds 400 questions across six
categories, the ledger holds 107 claims at L4 with 98 keyable, and every form and
structural gate is clean. Fifteen tickets shipped and QUIZ-200 was skipped as a
duplicate. QUIZ-208 and QUIZ-209 were filed and closed inside the epic.

**The exit was never taken.** QUIZ-194 measured the evidence supply at 64 keyable
claims after two passes against a gate of 84, projected that the gate was
reachable, and kept six categories. The final count was 98, which cleared the aim
of 96 as well.

**400 is fixed. The number of categories is what gives.** Decided 2026-09-08, on
the same reasoning E17 recorded: a shortfall in the evidence is answered with
another research pass and never with a smaller bank.

E17 could write that rule unconditionally, because its ledger already held 46
keyable claims and the epic was buying 34 more at a rate it had measured. E18 had
none when this was filed.

**Corrected 2026-09-08 by QUIZ-194, which measured it.** This paragraph used to
read that observability was worse placed than architecture, with logging and span
sampling dismissed as vendor writing. That was wrong, and wrong in the
instructive direction: logging carries a fifteen-year literature in
*Empirical Software Engineering*, ICSE and TSE, and metrics storage a decade of
PVLDB and SIGCOMM work. Two opening passes returned 64 keyable claims at about 32
a pass. **The thin area is the one the epic assumed was strongest**: no
software-specific on-call alert-fatigue literature was returned, so those claims
are borrowed from clinical decision support and from security operations centres
and have to say so.

**So the epic carries an exit.** QUIZ-194 reports the measured claims-per-pass
rate and its estimate of the total keyable supply. **The exit fires on the gate
and never on the aim**, so a supply that reaches 84 and not 96 is a research
problem rather than a scope one.

**Three rungs, in order, and the fold is the last.**

1. **Another research pass.** The default answer, and the only one E17 had.
2. **Declare facets.** `validate-ledger.mjs:316` lets a claim past the ceiling of
   five when it declares its facets in `## Claim ceilings`, so the ceiling is a
   default with a written escape rather than a wall. A claim that genuinely holds
   more than one finding may carry more than five questions, provided it says
   which findings and where. This is not a licence to stack costumes on a single
   claim, and QUIZ-165 exists because that is the failure it invites.
3. **The fold.** Only if the estimate still falls short of 84, the bank drops to
   **five categories**, where the gate is 80 claims and the aim is 96. The fold is named in advance so that it is a decision already taken
rather than a fresh design under pressure: Cardinality & Cost merges into
Instrumentation & Signal Design, because what a signal costs is a consequence of
what somebody chose to emit. 400 does not move either way.

---

### The vocabulary

Six categories, which is Testing's number and 24 cells. Each one passes the
entry-rung and top-rung test in `CONTEXT.md`: a category is a good line when you
can name its entry-tier question and its top-tier question.

| Category | Entry rung | Top rung | Today |
|---|---|---|---|
| Instrumentation & Signal Design | what is missing from this log line? | observability is a property the code decides, not one the platform sells | ~10 |
| Cardinality & Cost | which costs more to keep, a counter or a line per request? | what a retention and sampling budget decides you can still ask | ~5 |
| Debuggability & Unknown Unknowns | one slow request and one trace: where do you look? | what a system must emit for a question nobody anticipated | ~8 |
| SLOs & Error Budgets | what an objective states | four nines is capped by the dependencies | ~8 |
| Alerting & On-Call Load | why the alert names the symptom | the page load a rota can carry | ~7 |
| Incident Response & Debugging | the first move during an outage | a review that changes the system, not the person | ~4 |

The counts are the bank's current first tags folded in. Logging, Instrumentation,
Security and the two Fundamentals and Concepts questions go to Signal Design;
Tracing, Latency and Dashboards to Debuggability; Health Checks to Alerting; the
Cost and Cardinality questions to Cardinality & Cost; and the rest of Metrics
splits between Signal Design and Debuggability by what each stem asks.

**The three pillars were considered and rejected, which is the whole of this
vocabulary's argument.** Logs, Metrics and Traces is the obvious cut, it is the
vocabulary practitioners use, and it fails here for two reasons.

The first is that the bank already disputes it. `on_call_developer.ts` opens by
keying that monitoring watches known failure modes and observability asks new
questions of the data, and `principal_sre.ts` opens by keying observability as a
property of the system rather than of the tooling. Logs, metrics and traces is a
decomposition by tool output. A picker built on it would offer a player the exact
split the bank's own top rung teaches them to distrust.

The second is the evidence supply. The studied material in this subject is
incident response, alert fatigue, on-call load and SLO practice. The pillars
would have concentrated all of that in two categories and left three built on
vendor writing, so the three thinnest categories would have been the three most
likely to force the fold. Cutting by the question asked spreads the thin material
instead of stacking it.

**"Tooling & Platforms" was also rejected.** It has no top rung that is not a
vendor question, and the banks are licensed to vendors.

Questions keep the two-tag convention: the category first, then one free
descriptive tag. `claim-budget.mjs` reads the first tag, and the mastery map
reads the array.

### The grid

The category-by-tier grid is what round 1 authors against, and it cannot be drawn
until the retag lands. QUIZ-192 measures it and records it in that ticket.

The shape to expect is E17's: the bank was authored one tier at a time, so a
theme that only occurs to a principal SRE sits entirely in `principal_sre.ts`.
Five of the seven SLO questions are in the top two tiers today, and three of the
four Incident Response questions are above the entry rung.

**An empty cell is a missing question and not a wrong boundary.** `poolToDrawFrom`
skips an empty tier rather than failing, and a role-track sitting draws uniformly
across the stocked tiers, so a category with two empty tiers quietly changes
which rungs a player is rated on. `CONTEXT.md` forbids that: choosing a category
narrows what a sitting is about and never how hard it is.

### When a guard ships

**A guard ships before the growth when it is already true, and inside the change
when it is not.** The tiers are level at 10/10/10/10, so QUIZ-193 files the
balance and floor guards ahead of the authoring. No-empty-cell is false today and
stays false until round 1, so it ships inside QUIZ-201. QUIZ-171 records the four
E16 authoring tickets that had to be re-sliced after QUIZ-166 shipped a guard
three of them could not satisfy.

### The claim budget, and why the research is four tickets

400 over six categories is about 67 each. The flag is questions a category and
not questions a bank, which is why E17 passed 80 for its five.

**There are two numbers, and they do different jobs.**

| | Flag | Claims a category | Bank total | Job |
|---|---|---|---|---|
| The gate | `--target 67` | 14 | 84 | QUIZ-199 cannot pass below it |
| The aim | `--target 80` | 16 | 96 | what a pass is trying to reach |

The gate is the floor and it has no headroom in it. `claim-budget.mjs` computes
`ceil(target / 5)`, so 14 claims is 70 slots for 67 questions, and six categories
at 14 is 400 questions over 84 claims at 4.76 each against a ceiling of five.
That is Testing's margin with a little more room. E16 shipped 400 on 79 keyable
claims at 5.06, and `software_testing-34` warns permanently because of it.

The aim asks the script for a bank a fifth larger than the one being built. The
extra twelve claims are what give the authoring a choice about *which* claim a
question keys. At the gate alone, rounds 4 and 5 write to whichever claims still
have a slot rather than to whichever claim the question is about.

E18 has neither number today. There are no claims at all.

The opening passes are the cheap ones and the late passes are not. The system
design ledger reached 46 keyable claims in two passes; E16's passes 8, 9 and 10
took it from 57 keyable to 79, which is about seven a pass. Eighty claims is
therefore roughly two opening passes and five later ones, which is why the
research is four tickets and not one.

**Folklore buys no budget.** `folklore` and `contested` claims may never be keyed.
QUIZ-197 buys distractors, which 360 new questions badly need, and buys nothing
else.

**The aim is 16 a category and the gate is 14.** Advice with no number attached
loses to a criterion that has one, which is how Testing reached 400 on 79 keyable
claims at 5.06 each and left `software_testing-34` warning on purpose. Both
numbers are in the budget table above, and QUIZ-199 carries both.

### The rounds

Five rounds of about 72, over 24 cells. E16 measured about 70 questions in a
sitting across 24 cells, which is 2.9 a cell, and this holds that rate at 3.0.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3.0 |
| Round 2 | ~184 | ~46 | ~3.0 |
| Round 3 | ~256 | ~64 | ~3.0 |
| Round 4 | ~328 | ~82 | ~3.0 |
| Round 5 | 400 | 100 | ~3.0 |

Authoring is sliced by round, never by tier and never by category. A per-tier
ticket leaves QUIZ-193 red until the last one lands. A per-category ticket writes
67 questions onto fourteen claims in one sitting, which is the stacking defect
QUIZ-165 exists to prevent.

The defect that decides the round size is the one no gate catches. QUIZ-171
shipped a keyed answer in the wrong option, and only a hand read of every option
against its stem found it. That read scales with the round.

**400 becomes three banks and not twelve.** QUIZ-155 ties the completion ceiling
to the bank total, so Testing and architecture at 400 already fail to compare
with Databases at 40. A third deep bank does not fix QUIZ-155, and it does remove
the reading that depth is a Testing-shaped accident.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-194 · Open an observability evidence ledger and take it to L2
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-09-08. `docs/research/practice/observability.md` at L2 over two
passes: 65 claims, of which **64 are keyable** — 16 `strong`, 48 `moderate` — and
one is `contested`. Six queries, 54 sources. `validate-ledger.mjs` passes at L2.

**The exit is not taken and the bank keeps six categories.** The ticket owed an
estimate of the total keyable supply, because the epic folds to five categories
below a gate of 84. Two opening passes produced 64, which is about **32 keyable
claims an opening pass** rather than the 23 the epic extrapolated from
`system_design`. Twenty more reach the gate and thirty-two reach the aim of 96,
which QUIZ-197, QUIZ-198 and QUIZ-199 cover between them at E16's measured late
rate of seven a pass.

**The epic's supply pessimism was wrong, and it was wrong in an instructive
direction.** E18 predicted that structured logging and span sampling would be
"mostly vendor writing" and that incident response and alert fatigue would carry
the evidence. The reverse holds. Logging has a fifteen-year literature in
*Empirical Software Engineering*, ICSE and TSE; metrics storage has a decade of
PVLDB and SIGCOMM work. **What does not exist is a software on-call alert-fatigue
literature**: `-37` through `-41` are all clinical decision support or security
operations centres, and L3 has to bound every one of them with its setting. The
epic body is corrected.

**Two claims are deliberately not clean.** `-08` is `contested` because Jiang's
Apache replication reversed the original finding about logs and bug-resolution
time, and `-32` rests on a workshop position paper rather than a measurement.
Both are recorded in `## Open gaps` so that L3 bounds them rather than a later
pass quietly promoting them.

**No question keys anything yet.** The `Questions` column is empty by design:
mapping is QUIZ-196.


**Discovered by:** planning E18 on 2026-09-08, finding no `observability.md` in `docs/research/practice/`

**This is the opening ticket, which is where E18 departs from E17.** E17 retagged
first, because system design already had an L2 ledger and `claim-budget.mjs` had
something to report on the day the retag landed. Observability has no ledger, so
the budget script cannot run at all and a retag would aim nothing. The six
candidate lines in the epic body are enough to aim these passes on their own,
and they were drawn by the `CONTEXT.md` rung test rather than by any budget.

There are nine ledgers in `docs/research/practice/` and observability is not one
of them. Every question in the bank is an assertion nobody has checked, which is
the state QUIZ-092 and QUIZ-094 found Security and system design in.

Open `docs/research/practice/observability.md` and take it to L2, following
`keying-a-bank-to-its-ledger` and the grading rungs in the practice README. Two
passes are expected, aimed one per category pair rather than at the area as a
whole, because "observability" as a query returns vendor material.

The subject has more measured literature than architecture and less than testing.
Incident response, alert fatigue and on-call load are studied; the signal
definitions are largely definitional. **Expect the split the E17 ledger drew**:
what a thing is has no literature, and what happens when teams adopt it does.

**This ticket also reports the ceiling, which no other ledger ticket has had to
do.** Two passes are enough to measure a rate, and the epic's exit condition
depends on it. Record the claims each pass returned, the keyable share of them,
and an honest estimate of the total keyable supply for the area. An estimate
below 84 folds Cardinality & Cost into Instrumentation & Signal Design and
takes the bank to five categories, per the epic body. That call is made here, on
the measurement, and never later under the pressure of an authoring round.

**Value alone:** the bank stops being uncheckable. Even at L2 with nothing keyed,
the ledger says which of the forty questions rest on evidence and which rest on
practice, and the epic knows whether its own budget is reachable.

**Acceptance Criteria:**
- `docs/research/practice/observability.md` exists in the shape the other nine use
- Maturity reads L2 and `validate-ledger.mjs` passes at that rung
- The measured claims-per-pass rate and the estimated total keyable supply are
  recorded in this ticket
- If the estimate is below 84 after the facet rung is considered, the
  five-category fold is applied to the epic body here, so that QUIZ-192 retags
  into a settled vocabulary
- Every claim carries a grade, and `folklore` and `contested` claims cite nothing
- `## Open gaps` names what the next pass should ask
- The research log records each query and what it returned, including the queries
  that returned nothing

---

### QUIZ-192 · Group the observability bank into six categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-194

**Shipped:** 2026-09-08. `observability-categories.ts` declares the six, the
questioner exposes them, and all forty questions carry the category first and a
free tag second. `observability` is in `UNDER_CONVERSION`. Domain 371, server 319
passing.

**The grid, measured by `bank-grid.mjs`:**

| | on_call_developer | service_owner | sre | principal_sre | total |
|---|---|---|---|---|---|
| Instrumentation & Signal Design | 4 | 3 | 2 | **0** | 9 |
| Cardinality & Cost | 1 | 1 | 1 | 2 | 5 |
| Debuggability & Unknown Unknowns | 3 | 2 | 3 | 1 | 9 |
| SLOs & Error Budgets | **0** | 2 | 2 | 3 | 7 |
| Alerting & On-Call Load | 2 | 1 | 1 | 2 | 6 |
| Incident Response & Debugging | **0** | 1 | 1 | 2 | 4 |

**Three empty cells of twenty-four**, against architecture's six of twenty. The
per-category floor is 4 and the tiers are level at 10/10/10/10.

**The three holes are all at an end of the ladder, and they are the same hole
twice.** Signal Design has no principal-tier question and SLOs and Incident
Response have no entry-tier question. The bank was authored one tier at a time,
so what an on-call developer is asked about and what a principal SRE is asked
about became different subjects rather than different rungs of the same ones.
Round 1 writes an entry-rung SLO question and an entry-rung incident question,
and a principal-rung signal-design question. `CONTEXT.md` names the first two
already: "what an objective states" and "the first move during an outage".

**Nothing needed a redraw.** Every category holds questions in at least three
tiers, which is better than the state QUIZ-178 shipped, and no candidate cut
tried on this bank closed the three holes.

**The vocabulary was settled by QUIZ-194, not here.** That ticket measured 64
keyable claims against a gate of 84, so the five-category fold was not taken and
this retag used the six the epic body carries.


**Discovered by:** planning E18 on 2026-09-08, reading the bank's first tags

The bank carries a free vocabulary rather than a chosen one. Measured by
`bank-grid.mjs` on 2026-09-08: fifteen first tags over forty questions, thirty
of the sixty cells empty, and a per-category floor of one.

Metrics 6 and SLO 6, then Tracing 5 and Alerting 5, Logging 4, Incident Response
3, Health Checks 2 and Instrumentation 2, and **seven tags carrying a single
question**: Concepts, Dashboards, Fundamentals, Latency, Operations, Reliability
and Security. A singleton is not a subject a player would draft between.

The counts in an earlier draft of this ticket were a hand read and were wrong by
one in three places. They are the script's now.

**The vocabulary is settled before this ticket, not by it.** QUIZ-194 decides
five categories or six on its measurement of the evidence supply. This ticket
retags into whichever the epic body carries by then, which is why it depends on
a ledger ticket rather than the reverse.

Retag all 40 questions into the categories in the epic body, keeping the
two-tag convention. The category comes first and the free tag second, because the
script reads position. Declare the categories the way
`domain/src/software_testing_questions/testing-categories.ts` and
`domain/src/system_design_questions/system-design-categories.ts` do.

**The picker stays off.** Six or seven questions a category cannot fill a sitting
of ten, so `topicsPickable` stays absent until QUIZ-206. The categories exist
here to aim the research, not yet to be chosen from.

**`server/tests/drafted-topics.test.js` has to name this bank.** QUIZ-178 widened
that test to take an `UNDER_CONVERSION` list, because it asserts that the
pickable banks are exactly the categorised ones. Add `observability` to that list
here and clear it in QUIZ-206. An empty list is the resting state.

**Report the grid, not only the totals.** The per-category total cannot see an
empty cell, and the empty cells are what round 1 authors against and what
QUIZ-206 waits on.

**Value alone:** `claim-budget.mjs --target 67` runs for the first time, because
both halves it reads now exist. It reports which categories are short of claims
and which claims are carrying too many questions, which is what aims QUIZ-198 and
QUIZ-199.

**Acceptance Criteria:**
- Every question in all four tiers carries the category tag first and one free tag second
- The categories are declared the way `software_testing` declares them, so the
  server and the mastery map read them
- `claim-budget.mjs --target 67` reports the epic's categories and no others
- A category-by-tier count is recorded in this ticket
- `topicsPickable` is not set, and `observability` is named in `UNDER_CONVERSION`
- Any change to the vocabulary in the epic body is recorded here with its reason,
  and re-tested against the entry-rung and top-rung rule in `CONTEXT.md`

---

### QUIZ-193 · Hold the observability tiers level and ratchet a per-category floor
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-192

**Shipped:** 2026-09-08. `domain/tests/observability-bank.test.ts` holds six
tests: two tags a question, a known category, the category in the first tag
only, no empty category, a floor of four a category, and the tiers within a
tenth. Domain 377 passing.

**The floor is four**, which is Incident Response & Debugging as QUIZ-192
measured it. The number was not written until the retag produced it, because
QUIZ-194 could still have folded the bank to five categories and the fold merges
the category expected to be thinnest.

**The rung order and the file order agree here, and the test says so is luck.**
`ObservabilityQuestioner` passes on-call developer, service owner, SRE and
principal SRE as easy, medium, hard and extreme, which is also alphabetical
misfortune away from the file listing. Architecture's `staff.ts` is its third
rung and its second file, and QUIZ-179's first draft was wrong because of it.


**Discovered by:** E16 re-slicing four authoring tickets after QUIZ-166 shipped

`poolToDrawFrom` picks a tier uniformly and then a question inside it, so
exposure is per tier and not per question. The observability tiers hold
10/10/10/10 today. Grow one to 100 beside another at 30 and every question in the
small tier becomes three times likelier to be drawn.

Model the test on `domain/tests/system-design-bank.test.ts`, which holds the six
E17 checks: two tags a question, a known category, the category in the first tag
only, no empty category, a per-category floor, and the tiers within a tenth.

**The floor starts at whatever the thinnest category measures** after QUIZ-192,
and the opening number is not written here. It cannot be: QUIZ-194 decides five
categories or six, and the fold merges the category expected to be thinnest into
another. A number written today would be wrong in one of the two futures.

**The ratchet is the guard, not the opening number.** No ticket in E18 deletes a
question, so the floor as filed can only fire if somebody removes one, which is
a guard against nothing. It bites from round 1 onward, when each round raises it
to the new minimum: round 3 then cannot skip a category that rounds 1 and 2 fed,
which is the failure the E16 rounds actually risked.

**The no-empty-cell test is deliberately not here.** It is false today and stays
false until round 1, so it ships inside QUIZ-201. A guard filed before the change
that makes it pass leaves the suite red for several sittings, which is the trap
QUIZ-166 sprang on E16.

**Value alone:** the draw stays fair while the bank grows, and an authoring round
that skews it fails loudly rather than quietly.

**Acceptance Criteria:**
- A domain test fails when the largest tier is more than a tenth larger than the smallest
- The tolerance is a named constant with the draw named as its reason
- A per-category floor test fails when any category drops below the count the
  last round achieved
- The floor constant is set from the measured bank and the measurement is
  recorded here, so a later reader can tell a floor from a description
- All of it passes against the bank as it stands after QUIZ-192

---

### QUIZ-195 · Take the observability ledger to L3
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-194

**Shipped:** 2026-09-08 as pass 3. One query, five sources, **two new claims**
and 66 boundaries. Maturity reads L3 and `validate-ledger.mjs` passes at that
rung, which it would not have done before the boundaries existed.

**The one query was aimed at the borrowed claims, and it paid by returning
nothing.** `-37` through `-41` are alert-fatigue findings from clinical decision
support and from security operations centres, and the L2 pass could not say
whether a software equivalent existed. It does not.
`software engineers on-call rotation paging burnout workload production support
empirical study` returns a real burnout literature — a mapping study over 92
articles, a systematic review over 44 studies and 16,086 participants — and
**none of it isolates paging volume or alert load**. What it measures is
workload, organisational culture and role clarity.

That absence is now `-66`, and what the software literature does measure is
`-67`. Both are the boundary those five claims needed: a question keying one of
them must say where it was measured, and the honest calibration question the gap
opens is not what alert fatigue does but that nobody has measured it where the
player works.

**Three claims are bounded to stay awkward.** `-08` keeps `contested` with the
language ecosystem as its boundary, because the Apache replication reversed the
original finding. `-32` records that its support is a workshop argument rather
than a measurement, so no number may be keyed to it. `-04`, `-05` and `-06` are
bounded as correlational, and `-06` exists to block the reading that deleting
logs would reduce defects.

**The budget is open by eighteen.** 66 keyable against a gate of 84 and an aim of
96. The rate is falling as the epic assumed: 44 claims in pass 1, 21 in pass 2,
2 in pass 3.


**Discovered by:** QUIZ-180, which hit this wall on architecture

A claim with no boundary cannot be keyed by a calibration question, because the
question cannot say where the finding holds. `validate-ledger.mjs` requires
boundaries at L3, and 360 new questions cannot be written against claims that do
not have them. This is the wall in front of the authoring, and E16 never hit it
only because Testing reached L3 before anything was keyed.

Advance one rung and stop. The one-rung rule in the skill is what stops a pass
leaving ungraded claims behind it.

**Value alone:** every keyable claim says where it holds, which is the difference
between a claim the authoring can use and one it cannot.

**Acceptance Criteria:**
- Every keyable claim carries a boundary, or a stated reason why it needs none
- Maturity reads L3 and `validate-ledger.mjs` passes at that rung
- Any claim whose direction is not established says so, so that no question may
  imply causation from it

---

### QUIZ-196 · Map the observability ledger to the bank at L4, and enable its citations
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-195

**Shipped:** 2026-09-08 as pass 4. Maturity reads L4. `observability` is in
`ENABLED_AREAS` and the regenerated `practice-citations.ts` carries 940 cited
questions, 14 of them observability. Domain 377, server 319 passing.

**The forty split three ways, and the split is the finding.**

| | Count | What it means |
|---|---|---|
| Keyed to a claim | 14 | The evidence reaches the player today |
| Uncited by design | 12 | Vocabulary and definitions, which have no empirical claim behind them |
| **Uncited by history** | **14** | Debt: checkable assertions authored before the ledger existed |

**`## Uncited by design` is not where the fourteen went.** They are listed under
a separate `## Uncited by history` heading, because parking them in the
design section would launder debt as intent. `validate-ledger.mjs` warns about
each of the fourteen at L4, the warnings match that list exactly, and they clear
as each question is rewritten against a claim. **QUIZ-208 owns that**, filed here
rather than absorbed silently into five rounds.

**The acceptance criterion about warnings was wrong and is corrected.** It was
copied from QUIZ-188, where architecture had no uncited questions because its
bank was authored from its ledger. Observability's bank was not, so "no uncited
warnings" was unreachable without either fabricating keys or lying in the design
section. The criterion is now that the only warnings are the by-history
questions and the uncovered claims, and that both lists are recorded.

**Fifty-four keyable claims carry no question.** That is the freshest material
round 1 authors against, and it is a much larger uncovered list than E17's six,
because this ledger was built before any question was written for it rather than
after.


**Discovered by:** a grilling session on 2026-09-08, which found this ticket and QUIZ-200 doing one pass under two numbers

`ENABLED_AREAS` in `scripts/generate-citations.mjs` lists eight areas and
observability is not one of them, so even a finished ledger reaches no player.
E17 needed no equivalent, because system design was enabled by QUIZ-064 long
before E17 opened.

**Mapping and keying are the same pass, so they are one ticket.** L4 is every
question keyed to a claim or listed under `## Uncited by design` with a reason.
Filling the `Questions` column for the four bank files *is* that mapping. Filed
apart, neither half was usable alone: keying without enabling reaches no player,
and enabling without keying ships an empty citation file. QUIZ-200 was the
second number and is skipped.

Do the pass in both directions, as QUIZ-188 did for architecture. Report the
keyable claims that carry no question, which is the freshest material round 1
authors against, and the questions that key nothing, which QUIZ-164's invariant
makes a decision rather than an oversight.

**Declare `## Uncited by design`.** The validator warning is opt-in on the
heading existing, so declaring it is what arms the check for every question E18
writes from here.

**Uncited by design and uncited by history are different, and this ticket
separates them.** QUIZ-188 could record that no architecture question was
uncited, because all forty were authored from the ledger. Observability's forty
were authored for QUIZ-127 at P3, from practitioner knowledge, with no ledger in
the repo then or now. A share of them will key nothing.

- **By design** is a question whose subject has no literature: vocabulary, and a
  definition the ledger's own scope statement excludes. It goes in the section
  and it stays there.
- **By history** is a question that asserts something checkable which no claim
  supports. It is debt, not design. Record it as debt with its count, and let the
  rounds rewrite it against a claim. Round 1 already reads every option by hand,
  which is the cheapest place to absorb the work.

`## Uncited by design` is not a parking space for questions that predate the
ledger. The founding forty are the oldest and most-drawn in the bank, and a
licensing pitch that says evidence-graded should not rest on them being the
exception.

**If the by-history count is large, file a ticket rather than absorbing it.**
Spreading twenty rewrites silently across five rounds hides the work and the
reason for it.

Then follow the four steps in `docs/research/practice/README.md`: validate,
preview with `--dry-run`, add `observability` to `ENABLED_AREAS`, and regenerate.

**A reworded stem breaks the build.** `generate-citations.mjs` resolves a
reference to a stem and exits non-zero when it cannot, so a round that reworks a
near-duplicate stem has to regenerate rather than edit quietly. That is the
intended behaviour and it is why this ships before the authoring.

**Value alone, twice over:** a player sitting the observability quiz sees
evidence under the questions that have it, on a bank of 40, without waiting for
360 more. And the uncovered-claim list exists, which is what aims QUIZ-198 and
QUIZ-199 — `claim-budget.mjs` sees category totals and cannot see a claim that
nobody wrote a question for.

**Acceptance Criteria:**
- Every question is keyed, listed under `## Uncited by design` with its reason,
  or listed under `## Uncited by history` as debt
- The uncited are split into by-design and by-history, and both counts are
  recorded here
- Every by-history question is named, so a round can find it and rewrite it
- Every keyable claim carrying no question is counted
- Maturity reads L4 and `validate-ledger.mjs` passes at that rung. Its warnings
  are exactly the by-history questions and the uncovered claims, and nothing else
- `observability` is in `ENABLED_AREAS` and `npm run generate:citations` is clean
- The regenerated `practice-citations.ts` is committed with the ledger change
- Domain tests, build and lint pass

---

### QUIZ-208 · Rewrite the fourteen observability questions that key nothing
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-196

**Shipped:** 2026-09-08. `validate-ledger.mjs` reports **no by-history
warnings**, down from fourteen. 1020 questions cited. Domain 378 and server 319
passing.

**Not one of the fourteen needed replacing, and that is the finding.** Eight key
a claim that the E18 research produced after they were written:
`on_call_developer.ts#2` to `-01`, `service_owner.ts#3` to `-39`,
`service_owner.ts#9` to `-79`, `service_owner.ts#10` to `-76`, `sre.ts#6` to
`-98`, `principal_sre.ts#5` to `-55`, `principal_sre.ts#7` to `-77`, and
`principal_sre.ts#9` to `-32`. The other six were definitional after all and
moved to `## Uncited by design`, taking it from twelve entries to eighteen.

**They were not wrong, they were early.** Every one of them asserted something a
practitioner would recognise, and the ledger that could confirm it did not exist
until this epic built it. That is worth separating from a question that is wrong,
which is exactly why `## Uncited by history` was created rather than parking them
in the design list.

**The heading is kept although it is now empty.** The next area converted in this
order, ledger before bank, will need it again.

**The em dashes went at the same time.** Thirteen sat in the founding forty,
which `evidence-based-practice-questions` forbids and which round 1 could not
touch without folding an unrelated fix into an authoring diff. `grep -n "—"`
across the bank is now empty.

**One defect of my own, recorded because it nearly shipped.** The first attempt
spliced the ledger on the literal text of a heading and matched an occurrence of
that text inside a sentence, cutting the design list out and turning fourteen
warnings into eighteen. The validator caught it, the file was restored from
git, and the second attempt anchors on the newline-prefixed heading.


**Discovered by:** QUIZ-196's mapping pass on 2026-09-08, which split the uncited forty into design and history

Fourteen of the founding forty assert something checkable that no claim in
`docs/research/practice/observability.md` supports. They were authored for
QUIZ-127 at P3, from practitioner knowledge, before the ledger existed. They are
named under `## Uncited by history` in the ledger and `validate-ledger.mjs` warns
about each one at L4.

**This is debt, not design.** `## Uncited by design` holds vocabulary and
definitions, which have no empirical claim behind them and never will. A question
that says a CPU threshold is the wrong thing to alert on, or that burn-rate
alerting improves on a simple threshold, is making a claim about practice. Either
the evidence supports it or the question should not assert it.

**The fourteen are the oldest and most-drawn questions in the bank**, because
they are in every tier at a bank size of forty. A licensing pitch that says
evidence-graded should not rest on them being the exception.

Rewrite each against a `strong` or `moderate` claim, or move it to
`## Uncited by design` if it turns out to be a definition after all. A question
that survives neither test is replaced. The rounds are the cheapest place to do
this, because they already read every option by hand.

**Do not absorb this silently into the rounds.** It is filed separately so the
count is visible and so the diff that fixes it can be reviewed as a correction
rather than as growth.

**Value alone:** the founding forty stop being the part of the bank with no
evidence behind it, and `validate-ledger.mjs` goes quiet at L4.

**Acceptance Criteria:**
- Each of the fourteen keys a `strong` or `moderate` claim, is moved to
  `## Uncited by design` with a reason, or is replaced
- `## Uncited by history` is empty or gone
- `validate-ledger.mjs` reports no by-history warnings
- The claim ceiling from QUIZ-165 is respected, so this does not stack questions
  onto the few claims that already carry some
- Domain tests, build and lint pass

---

### QUIZ-197 · Harvest the folklore the observability distractors need
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-194

**Shipped:** 2026-09-08 as pass 5. One query, five sources, 14 claims added,
**8 of them `folklore`**. Maturity stays at L4, which is what a deepening pass
does.

**Every belief the epic named is now a claim, and each has its correction beside
it.** `-68` more dashboards mean more observability, `-69` a platform makes an
uninstrumented service observable, `-70` tracing everything is the safe default,
`-71` an SLO is a target to hit, `-72` a postmortem finds *the* root cause, `-73`
a mitigated incident is an understood one, `-74` measuring engineers improves
what they deliver, `-75` logging more is safer because storage is cheap.

The pairing is the point: `-68` against `-76` and `-78`, `-69` against `-79`,
`-70` against `-21` and `-23`, `-72` against `-56`, `-73` against `-62`, and
`-74` against `-80`. A distractor drawn from a real belief with a finding that
contradicts it tests calibration; an invented wrong answer tests recall.

**The query shape the skill prescribes is what found them.** Asking for the
disconnect rather than the subject returned an industrial survey of 140+
practitioners across 70+ organisations, and a paper explicitly titled
*What disconnects Practitioner Belief and Empirical Evidence?*. Both yielded the
folklore rows and the graded rows that correct them in the same pass, exactly as
`evidence-based-practice-questions` describes.

**`-80` is the strongest finding here and the easiest to misuse.** A
meta-analysis over 94 samples and 23,461 workers finds no evidence that
electronic performance monitoring improves performance, and finds it raises
stress. It is about monitoring **people**. Its boundary says so, and a question
that stretches it to service monitoring keys the wrong thing.

**This bought no budget, as filed.** `folklore` may never key an answer, so the
keyable count moved only by the six graded findings that came with them: 66 to 72
against a gate of 84.


**Discovered by:** QUIZ-168, which did the same job for Testing

360 new questions need three wrong options each. A distractor invented at the
desk tests nothing, and a distractor that encodes a belief practitioners actually
hold tests calibration. The subject is rich in it: that more dashboards mean more
observability, that tracing everything is the safe default, that an SLO is a
target to hit rather than a budget to spend, and that a postmortem names a cause
in a person.

Record each as a `folklore` claim with no sources, per the practice README.

**This buys no claim budget.** A `folklore` claim may never be keyed, so the
whole 80-claim shortfall still falls on QUIZ-198 and QUIZ-199.

**Value alone:** the authoring rounds draw distractors from a recorded list
rather than inventing them, and the folklore hunt mode from QUIZ-080 has
observability material.

**Acceptance Criteria:**
- Each harvested belief is a `folklore` claim with an empty Sources cell
- Each names where the belief circulates, so a distractor writer can judge it
- `validate-ledger.mjs` passes
- No `folklore` claim is counted toward the keyable budget anywhere in this epic

---

### QUIZ-198 · Evidence for the three thinnest observability categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-196

**Shipped:** 2026-09-08 as pass 6. Two queries, 15 sources, 16 claims. The bank
total goes from 72 keyable to **88**, which clears the epic's gate of 84.

**The three were SLOs & Error Budgets at 7, Alerting & On-Call Load at 10, and
Debuggability & Unknown Unknowns at 11.** They now hold 15, 16 and 13.

**`claim-budget.mjs` could not aim this ticket, and that is a finding the epic
should have caught.** The script groups claims by the first tag of the
*questions each claim keys*. With 14 of 40 questions keyed it reported twelve
claims in total and said the ledger was 72 claims short, while the ledger held 72
keyable claims. The two views coincide for a bank authored from its ledger, which
is what Testing and architecture were. E18 built the ledger first, so they do
not.

The fix is a `## Categories` section in the ledger that assigns every keyable
claim to a category by hand. That is what aimed this pass and what aims QUIZ-199,
and it can be deleted once the rounds have keyed enough questions for the script
to see the same thing.

**What the two queries bought.** Tail latency turned out to be the richest seam
in the epic: most of the tail is ordinary requests queued behind slow ones rather
than the slow ones themselves (`-82`), the sources of tail latency span hardware,
operating system and application together (`-84`), and tail-latency measurement
is commonly wrong for methodological reasons (`-87`). On the alerting side, the
strongest result is that **under a fixed alert budget no detector dominates, and
rankings reverse once the workload a team can absorb is enforced** (`-92`).

**Acceptance Criteria, as met:**
- Each of the three categories cleared the gate of fourteen keyable claims,
  except Debuggability & Unknown Unknowns which reached 13 and is finished by
  QUIZ-199
- The three are named above with the counts that chose them
- Maturity stays at L4 and `validate-ledger.mjs` passes
- Both queries are recorded verbatim in the research log


**Discovered by:** `claim-budget.mjs --target 67` after QUIZ-192

Three categories will report furthest from fourteen keyable claims. Run research
passes against those three until each clears the budget, one pass at a time, with
the ledger's own `## Open gaps` aiming the next.

**Which three is measured, not assumed.** The budget report after QUIZ-192 names
them, and this ticket records which they were.

**Value alone:** the three categories that would otherwise stall round 3 have the
evidence they need before any round starts.



---

### QUIZ-199 · Evidence for the remaining three observability categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-198

**Shipped:** 2026-09-08 as pass 7. One query, nine sources, 10 claims. The bank
holds **98 keyable claims** against a gate of 84 and an aim of 96. Both are
cleared.

**Per category:** Instrumentation & Signal Design 19, Cardinality & Cost 16,
Debuggability & Unknown Unknowns 16, SLOs & Error Budgets 15, Alerting & On-Call
Load 16, Incident Response & Debugging 16. Every category clears the gate of 14
and five of six reach the aim of 16.

**SLOs & Error Budgets is one short of the aim, and that is recorded rather than
forced.** The epic makes the aim reported and the gate enforced, precisely so a
category one claim short does not become a reason to pad the ledger with a weak
source. It clears the gate at 15 and the rounds have 15 claims to draw 67
questions from, which is 4.5 a claim against a ceiling of 5.

**Cardinality & Cost was the thinnest and is now the best-evidenced.** Log
hotspots concentrate most logging cost in a few templates, one industrial system
cutting 19.7 PB a day to 12.0 PB by attacking them (`-98`). Logging can be run to
a budget rather than to a level (`-99`). Teams collect indiscriminately out of
fear of missing out, and selective collection cut volume by up to 95 percent
without hurting downstream diagnosis (`-100`) — which is the finding that
contradicts `-75`, the folklore that logging more is always safer.

**The rate across seven passes was 44, 21, 2, 0, 14, 16, 10.** The zero is the
mapping pass. After the two opening passes the rate settles near E16's measured
seven a pass, and the two aimed passes beat it because the `## Categories` table
told them where to look.


**Discovered by:** the same budget report, split from QUIZ-198 because seven passes is not one sitting

Take the other three categories past fourteen keyable claims.

**Aim past the number.** A category that lands exactly on fourteen has Testing's
problem: 400 on 79 keyable claims is 5.06 a claim against a ceiling of five, and
`software_testing-34` warns on purpose. Overshoot where the evidence allows it.

**A shortfall is answered with another pass, and the exit was taken earlier or
not at all.** The epic body fixes 400, so this ticket runs until the budget
clears rather than reporting a smaller target. The one thing that could have
moved — six categories or five — was settled by the measurement in QUIZ-194,
before any retag or authoring rested on it. If the supply still disappoints here,
that is a research problem and not a scope problem.

**Value alone:** the bank has the full claim budget, and the five authoring
rounds are unblocked end to end.

**Acceptance Criteria, as met:**
- Every category clears the gate of 14, and the bank total of 98 clears the gate
  of 84 and the aim of 96
- The per-category counts are read from the ledger's `## Categories` table, not
  from `claim-budget.mjs`, for the reason QUIZ-198 records: the script can only
  see claims that already carry questions
- Maturity stays at L4 and `validate-ledger.mjs` passes

---

### QUIZ-200 · Map the observability ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ⏭️ Skipped

**Skipped 2026-09-08, before any work started.** This ticket and QUIZ-196 were
one pass filed under two numbers, which is the split-by-activity mistake the
backlog skill names. L4 *is* the mapping, and filling the `Questions` column *is*
how the mapping is recorded, so neither half delivered anything alone. The work
is merged into QUIZ-196, which also moved ahead of the research tickets so that
its uncovered-claim list can aim them, the way QUIZ-188 aims QUIZ-182.

**Found by:** a grilling session on 2026-09-08, reading QUIZ-188 back against E18's order.

**Reopen if** an L4 pass is ever needed separately from the citation pipeline —
for an area that is already in `ENABLED_AREAS` and whose bank was authored before
its ledger existed. That is the shape E17 had and E18 does not.

The id is kept rather than reused, per the backlog invariant.

---

### QUIZ-201 · Grow the observability bank, round 1 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-193, QUIZ-198

**Shipped:** 2026-09-08, closed once QUIZ-209 cleared the form gate it opened.
The bank holds 112 questions, tiers level at 28, **no empty cell**, per-category
floor ratcheted 4 to 16. 72 new questions key 71 claims, no claim past the
ceiling of five, uncovered claims down from 54 to 21. All four form gates clean.
Domain 378 and server 319 passing, 1012 questions cited.


**Discovered by:** E16's measured round size, about 70 questions over 24 cells

Take the bank from 40 to about 112, spread across all 24 cells, keying claims
from the ledger. Aim about three a cell.

**The no-empty-cell guard ships in this ticket**, not before it. Add a domain
test that fails when any category-by-tier cell is empty, and satisfy it with the
questions this round writes. QUIZ-193 explains why it is not filed earlier.

**Read every option against its stem by hand.** QUIZ-171 shipped a keyed answer
in the wrong option, and no gate caught it. `short-form-stats.mjs` reports
near-duplicates and does not read for correctness.

#### Progress, 2026-09-08: content done, form not

**The 72 questions are written, keyed and green.** The bank holds 112, the tiers
are level at 28 each, **no cell is empty**, the per-category floor ratcheted from
4 to 16, and the no-empty-cell test ships here as planned. 72 new questions key
71 claims, no claim exceeds the ceiling of five, and the uncovered-claim list
fell from 54 to 21. Domain 378 and server 319 passing, build and citations clean,
1012 questions cited.

**Two defects were caught by the gates and one is not fixed.**

`generate-citations.mjs` refused the first attempt because two new questions
shared a stem. Question identity is the stem text alone, so a `setup` does not
disambiguate: `service_owner.ts#11` and `#15` both asked "What is the most likely
cause?". Four such collisions existed once the whole bank was checked. All are
reworded and `grep` reports no duplicate stems.

**`answer-length-stats.mjs` reports a systematic length tell, and this ticket
does not close until it is gone.** The correct answer is 50 to 117 percent longer
than the average wrong answer against a 35 percent limit, in **93 of 112
questions**, and all four files are past the threshold at which the script calls
it systematic rather than noise. A player can beat chance by picking the longest
option without knowing anything, which is exactly the failure
`sharpening-quiz-questions` exists to prevent.

**The shared criteria named the wrong gate, which is why nobody caught it
earlier.** They were copied from E17 and require `short-form-stats.mjs`, whose
own header says it is a gate for banks whose answers are one to three words.
Testing and architecture are such banks and score 0/400 and 1/400. Observability
answers are sentences, so that script flags 112 of 112 and tells you nothing. The
gate for a prose bank is `answer-length-stats.mjs`, and the criteria below are
corrected to say so.

**The tell predates round 1.** All ten of the founding questions in each tier are
flagged, so the bank was authored this way and round 1 followed the house style
of the files it was extending. That does not excuse it: 72 of the 93 flagged
questions are new. QUIZ-209 owns the fix across all 112, because a partial pass
would leave the bank inconsistent with itself.

**Value alone:** the bank triples, the picker becomes possible for the first
time, and the guard that keeps a sitting honest is true from here on.

**Acceptance Criterion for this round:** the bank holds about 112 questions, and
the no-empty-cell test is added here and passes.

**Acceptance Criteria, shared by all five rounds:**
- Every new question keys a `strong` or `moderate` claim, except one listed under
  `## Uncited by design` per QUIZ-164 and QUIZ-196
- Any by-history question from QUIZ-196 that this round touches is rewritten
  against a claim rather than left uncited
- A question that keys a claim whose boundary QUIZ-195 wrote states the regime it
  is in, so that a claim which only holds in one deployment or at one scale is
  never keyed as though it held everywhere
- No claim exceeds the ceiling QUIZ-165 set, unless it declares its facets in
  `## Claim ceilings`
- The four tiers stay within a tenth of each other, per QUIZ-193
- No category-by-tier cell is empty
- The round ratchets the per-category floor to what it achieved
- Every option is read by hand against its stem, because a keyed answer in the
  wrong position is the defect no gate catches
- `short-form-stats.mjs`, including its near-duplicate report, and
  `question-friction.mjs` are clean
- `validate-ledger.mjs` and `npm run check:citations` pass
- Questions are appended, never reordered, because references are `file#index`
- Domain tests, build and lint pass

---

### QUIZ-209 · The observability answers are guessable from their length
**Type:** Bug Fix | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-201

**Shipped:** 2026-09-08. All four tiers report **0 of 28** on
`answer-length-stats.mjs`, down from 26, 27, 19 and 21. Domain 378 and server
319 passing.

**311 options were rewritten, and no keyed answer moved.** The fix was the one
the ticket specified: give the distractors the substance they were missing
rather than truncate the key. The slot averages now sit at roughly nine words
for `a`, `b` and `e` against ten to eleven for `c`, inside the 35 percent band.
Where a key was genuinely overlong it was trimmed, never gutted.

**A second gate failed once the first passed, and it is fixed here too.**
`question-friction.mjs` flagged 29 of 112 questions for stems over its ten-word
limit, against 0 of 400 for both converted banks. Those stems are rewritten and
the scenario words moved into `setup`, which is what `setup` is for. Three
questions gained a `setup` they should have had from the start.

**All four form gates are now clean**, which no version of this bank has managed
before: `answer-length-stats.mjs` 0 in every file, `question-friction.mjs` 0/112,
`stem-stats.mjs` 0/112, and no two questions sharing a stem.

**Rewriting stems meant regenerating the citations.** A stem is a question's
identity, so `generate-citations.mjs` had to re-resolve all 1012 references. It
did so cleanly, which is the check that no reference was silently orphaned.


**Discovered by:** running `answer-length-stats.mjs` during round 1 of E18, on 2026-09-08

`answer-length-stats.mjs` reports the correct answer as 50 to 117 percent longer
than the average wrong answer, against a 35 percent limit, in **93 of the 112
observability questions**. All four tier files are past the threshold at which
the script stops calling it noise.

**A player can score above chance on this bank without knowing anything**, by
picking the longest option. That is the whole failure mode
`sharpening-quiz-questions` exists to remove, and it makes the bank's results
misleading rather than merely imperfect.

**It predates E18 and E18 made it bigger.** Every one of the founding forty is
flagged, so the bank was authored this way for QUIZ-127. Round 1 wrote 72 more in
the same shape, which is 72 of the 93.

**Nobody caught it because the epic checked the wrong gate.**
`short-form-stats.mjs` is for banks whose answers are one to three words, and it
flags 112 of 112 here while reporting 0 of 400 for Testing and 1 of 400 for
architecture. A gate that fires on everything is read as broken and ignored.
QUIZ-201's criteria are corrected to name `answer-length-stats.mjs`.

Fix by bringing the options to comparable length, which usually means giving the
distractors the substance they are missing rather than truncating the key. A
short correct answer beside three long wrong ones is the same tell inverted.

**All 112 in one pass.** A partial fix leaves the bank inconsistent, and the
rounds that follow will copy whatever shape the file already has, which is how
this spread in the first place.

**Value alone:** the bank stops being partly answerable by inspection, and the
rounds after it inherit a shape worth copying.

**Acceptance Criteria:**
- `answer-length-stats.mjs` flags no file as systematic across all four tiers
- No question is rewritten in a way that changes which option is correct
- Every option still reads as a plausible answer to the stem
- `stem-stats.mjs` and `question-friction.mjs` stay clean, and no duplicate stems appear
- The citation references still resolve, so any reworded stem is regenerated
- Domain tests, build and lint pass

---

### QUIZ-202 · Grow the observability bank, round 2 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-201

**Shipped:** 2026-09-08. The bank holds **184 questions**, tiers level at 46, no
empty cell, per-category floor ratcheted 16 to 28. 72 new questions key 67
claims. All four form gates clean. Domain 378 and server 319 passing, 1092
questions cited.

**Three questions per category per tier**, which is what makes the arithmetic
come out at 184 with the tiers exactly level and every cell fed. Round 1 balanced
by hand and this one balanced by construction, which was faster and produced a
better grid.

**The form gates caught four things during authoring**, all fixed before commit:
two answers where the key ran more than 35 percent past its distractors, one stem
over the ten-word limit, and one stem colliding with another question's. Writing
to the shape QUIZ-209 established meant the round arrived nearly clean rather
than needing a second pass over it.


Take the bank from about 112 to about 184, on the same terms as QUIZ-201.

**Value alone:** a player can sit observability twice without meeting a repeat.

**Acceptance Criterion for this round:** the bank holds about 184 questions.

Everything else is the list under QUIZ-201.

---

### QUIZ-203 · Grow the observability bank, round 3 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-202, QUIZ-199

**Shipped:** 2026-09-08. The bank holds **256 questions**, tiers level at 64, no
empty cell, per-category floor ratcheted 28 to 40. 72 new questions key 56
claims. All four form gates clean. Domain 378 and server 319 passing, 1164
questions cited.

**This round drew from the claims with fewest questions first.** Before it, 37
keyable claims carried one question or none while a handful carried three. The
epic's ceiling protects against stacking questions on one claim, and it says
nothing about leaving others untouched, so the aiming was done by hand from the
ledger's own counts.

**The round arrived almost clean.** Two duplicate stems and two length flags
across 72 questions, against four in round 2 and a whole ticket in round 1.
Writing to a shape that is already measured is what makes a round cheap.


Take the bank from about 184 to about 256. This is the round that needs the full
claim budget, so it depends on QUIZ-199 as well as on the round before it.

**Value alone:** every category can fill a sitting of ten from questions a player
has not answered, twice over.

**Acceptance Criterion for this round:** the bank holds about 256 questions.

Everything else is the list under QUIZ-201.

---

### QUIZ-204 · Grow the observability bank, round 4 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-203

**Shipped:** 2026-09-08. The bank holds **328 questions**, tiers level at 82, no
empty cell, per-category floor ratcheted 40 to 52. 72 new questions key 67
claims, and no claim has reached the ceiling of five. All four form gates clean.
Domain 378 and server 319 passing.

**Three defects across 72 questions**, all caught by the gates before commit: one
duplicate stem in each of two rounds of checking, and two answer-length flags.
The rate has fallen with each round as the shape settled: a whole ticket in round
1, four in round 2, four in round 3, three here.


Take the bank from about 256 to about 328.

**Value alone:** a player can sit observability five times without meeting a
repeat.

**Acceptance Criterion for this round:** the bank holds about 328 questions.

Everything else is the list under QUIZ-201.

---

### QUIZ-205 · Grow the observability bank, round 5 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-204

**Shipped:** 2026-09-08. The bank holds **exactly 400 questions**, 100 a tier and
64 to 68 a category. No empty cell, per-category floor ratcheted 52 to 64. Domain
378, server 319 and frontend 795 passing. 1308 questions cited.

**Every keyable claim carries at least one question and none carries more than
five.** 382 of the 400 key a claim and 18 are uncited by design. That spread is
the return on QUIZ-199 aiming past the gate: no claim went unused and none had to
be stretched to the ceiling to fill a round.

**Two questions were re-keyed rather than declaring facets.** `-13` and `-24`
each briefly carried six after this round's keying. The epic offers facets as a
rung of its exit ladder, and moving a question to a claim that fits it better was
available and cheaper, so that is what happened.

**The round was clean on the first pass except for four items**: two answer-length
flags and two duplicate stems, all caught by the gates. Across the five rounds
the defect count went from a whole ticket, to four, four, three, four.


Take the bank to 400, which is 100 a tier and about 67 a category.

**Value alone:** observability is the third bank a player can sit ten times over,
and the third the licensing pitch can quote a real number for.

**Acceptance Criterion for this round:** the bank holds exactly 400 questions,
and the per-category floor holds at the round-4 minimum or better.

Everything else is the list under QUIZ-201.

---

### QUIZ-206 · Offer observability topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-201

**Shipped:** 2026-09-08. `topicsPickable: true` on the observability definition
and `observability` removed from the `UNDER_CONVERSION` list QUIZ-192 added to
`server/tests/drafted-topics.test.js`. That list is empty again, which is its
resting state. Server 319 and frontend 795 passing.

**No component work was needed**, as the ticket expected. The picker has been one
component shared by `GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, and both
read `topicsPickable` from the definition.

**Both conditions the ticket set are met.** Every category holds at least 16
questions, which is one and a half sittings before QUIZ-158's guard could strike
it out, and every category carries questions in all four tiers. Drafting one
narrows what a sitting is about without changing which rungs it draws from.

**It waited on round 1 and not on round 5**, as filed. At 40 questions the
thinnest category held four and the picker would have offered a topic that could
not fill a sitting.


**Discovered by:** the server test QUIZ-162 added, which fails when a categorised bank ships with the picker hidden

Set `topicsPickable: true` in
`frontend/src/quizzes/observability/observability-quiz.definition.ts` and remove
`observability` from the `UNDER_CONVERSION` list in
`server/tests/drafted-topics.test.js`. The picker component is shared by
`GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, so no component work is
expected. If any is needed, that is a finding worth recording here.

**This waits on round 1 and not on round 5.** QUIZ-158 hides a category that
cannot fill a sitting of ten, so the picker is honest as soon as every category
clears ten unanswered questions. Round 1 is where that becomes true.

**Value alone:** a player can draft an observability topic, which is the whole
point of grouping the bank.

**Acceptance Criteria:**
- `topicsPickable` is true for `observability`
- `UNDER_CONVERSION` is back to an empty list
- Every category is offered as pickable for a player with no history
- Every category holds questions in all four tiers
- A player deep into one category still sees it struck through when it can no
  longer fill a sitting, per QUIZ-158
- The picker appears on both the lobby card and the branch card

---

## E19 — Code Quality Bank Depth

E16 took Software Testing from 121 questions to 400. E17 ran the same arc on
architecture and E18 ran it on observability, which finished on 2026-09-08. This
epic runs it a fourth time, on `domain/src/code_quality_questions/`.

E19 follows `.claude/skills/converting-a-bank-to-categories/`, which QUIZ-207
wrote and E18 proved. The skill owns the order, the guard timing and the round
size. This epic owes the area work: a vocabulary, 51 more keyable claims, and 360
questions.

Measured on 2026-09-09, before any change:

| | Testing at E16 | Architecture at E17 | Observability at E18 | Code Quality today |
|---|---|---|---|---|
| Questions | 121 | 40 | 40 | **40** |
| Tiers | level | 10/10/10/10 | 10/10/10/10 | **10/10/10/10** |
| Categories | six, picker on | none, picker off | none, picker off | **eleven free tags, picker off** |
| Ledger maturity | L4, ten passes | L2, two passes | none | **L2, two passes** |
| Keyable claims | 57 | 46 | 0 | **33** |
| Citations enabled | yes | yes | no | **yes** |

The tier order is code reviewer, clean coder, software craftsperson, principal
engineer, which is the order `CodeQualityQuestioner` passes to `TieredQuestioner`
as easy, medium, hard and extreme. The file names are the rung names, so no
correction of the kind QUIZ-179 needed applies here.

**Code Quality goes before Security.** `NOW.md` named Security as the next
conversion, because Security holds an L2 ledger. Code quality holds an L2 ledger
too, plus 33 keyable claims and citations already enabled, so it is ready on the
same test and readier on two others. E19 is the epic before Security rather than
instead of it.

**This epic owes no tooling.** `bank-grid.mjs`, `claim-budget.mjs --target`,
`validate-ledger.mjs` and `answer-length-stats.mjs` all take an area and work on
any of them. `code_quality` is already in `ENABLED_AREAS` at
`scripts/generate-citations.mjs:36`, so E19 owes no citation-enabling ticket. E18
owed one.

**400 is fixed, and so is five.** The three epics before this one answered an
evidence shortfall by folding a category away. E19 cannot: it starts at five
because the sixth candidate line had no measurable subject, and the fold turns out
to be worth four claims anyway. A shortfall here is answered with another research
pass, then with declared facets, then with the pre-authorised ratio below. Never
with a smaller bank.

---

### The vocabulary

The reasoning behind five rather than six is recorded in
`docs/adr/0002-cut-a-bank-on-measurable-subjects.md`, together with the finding
that the fold is not an evidence valve.

**Five categories, which is System Design's number and 20 cells.** Each line
passes all three tests in `CONTEXT.md`: an entry-tier question and a top-tier
question can be named for it, none of them is named after a tool or a product,
and none of them states a finding in its name.

| Category | Entry rung | Top rung | Today |
|---|---|---|---|
| Readability & Comprehension | which name reads faster, `n` or `retryCount`? | perceived readability is a poor proxy for measured comprehension | ~6 |
| Structural Flaws & Design Rules | what makes a method long? | smell counts confound with size and cannot compare systems | ~11 |
| Refactoring & Legacy Change | what does rename-method change? | how a legacy migration is sequenced behind characterisation tests | ~9 |
| Measuring Quality | what does cyclomatic complexity count? | there is no universal quality model, so calibrate it locally | ~5 |
| Working Practices & Their Effect | what is a code review for? | where the pairing benefit concentrates, and what it costs | ~9 |

The counts fold the bank's current first tags in. Naming and Readability go to
Readability & Comprehension. Code Smells and Design Principles go to Structural
Flaws & Design Rules. Refactoring and Legacy Code go to Refactoring & Legacy
Change. Metrics goes to Measuring Quality, and so does the metric half of Code
Smells. Code Review, Pair Programming, Testing and the AI-assistance question go
to Working Practices & Their Effect. The Code Quality tag splits by what each
stem asks.

**Six categories were planned and rejected before anything shipped, and this is
the decision the vocabulary turns on.** The sixth line was "Design Rules & Their
Evidence", holding SOLID, DRY, GoF patterns and Clean Code.

It lands on **one** keyable claim. `code_quality-36`, that object-oriented design
guidelines improve maintainability, is the whole of its evidence. Its other four
claims are `-37` SOLID, `-38` patterns and `-31` small functions, all graded
**folklore**, and `-30` Clean Code, graded **contested**. None of those may ever
be keyed.

The shortfall is not a research gap that a pass buys out of. The ledger states
the reason: this area's practitioner literature is assertion, and `## Open gaps`
names DRY, YAGNI, Law of Demeter and connascence as unreached *because the SOLID
query returned nothing on any of them*. A category whose subject is
constitutionally unmeasured cannot reach a gate of 16 keyable claims.

So the design rules live inside Structural Flaws & Design Rules. **A smell is a
design rule that was violated**, and the smell literature is the measured half of
what SOLID asserts unmeasured. `-36` sits beside `-11`, which says which smell
types actually link to faults. The folklore rows serve as distractors, which is
the only role they were ever allowed.

**Five is a one-way door.** Five never grows back to six. Merging two lines later
is a retag; splitting one after a hundred questions carry it is a re-authoring,
because every question needs re-reading against the new boundary and the ledger's
`Questions` column has to be rewritten. If QUIZ-212 returns an unexpectedly rich
design-rules literature, that surplus is spent on depth inside Structural Flaws &
Design Rules and never on a new line.

**A cut by named practice was considered and rejected**, which is this
vocabulary's second argument. SOLID, DRY, Clean Code and TDD are the obvious
lines and they fail here for the same reason the three pillars failed
observability.

The first reason is that the bank disputes them. `clean_coder.ts#8` keys that
controlled experiment supports design guidelines in general and not these five,
and the ledger grades SOLID, GoF patterns and small-function decomposition as
folklore. A picker built on branded practices offers a player the exact split the
bank's own top rung teaches them to distrust.

The second reason is that a brand is a ceremony and not a subject. `CONTEXT.md`
rejects a line that decomposes the tooling rather than the question the
practitioner is asking. A named method is that failure in its practice form.

**Testing as its own line was also rejected.** It fails the same test, and
`docs/research/practice/code_quality.md` already routes the coverage and mutation
claims to the `software_testing` ledger. It lives inside Working Practices &
Their Effect.

**Evidence & Measurement as one line was rejected** for having no entry rung
distinct from Measuring Quality.

**"Practices That Buy Quality" was rejected as a name, and it added a third test
to `CONTEXT.md`.** Four of the seven claims under that line contradict or reframe
it: `-22` industrial pair programming did not deliver, `-04` review outcomes are
knowledge transfer rather than defect finding, `-21` on simple tasks pairing buys
speed at the cost of quality, and `-05` review process smells do not correlate
with code smells. A player reads the category name before the question, so a name
that states the answer spoils every question inside it. "Working Practices &
Their Effect" names the same subject and settles nothing.

---

### The grid

The category-by-tier grid is what round 1 authors against, and it cannot be drawn
until the retag lands. QUIZ-210 measures it and records it in that ticket.

The shape to expect is E17's and E18's. The bank was authored one tier at a time,
so Legacy Code sits entirely in `principal_engineer.ts` today and Design
Principles carries a single question. An empty cell is a missing question and not
a wrong boundary. `poolToDrawFrom` skips an empty tier rather than failing, so a
sparse category quietly changes which rungs a player is rated on.

### When a guard ships

**A guard ships before the growth when it is already true, and inside the change
when it is not.** The tiers are level at 10/10/10/10, so QUIZ-211 files the
balance and floor guards ahead of the authoring. No-empty-cell is false today and
stays false until round 1, so it ships inside QUIZ-218. QUIZ-171 records the four
E16 authoring tickets that had to be re-sliced after QUIZ-166 shipped a guard
three of them could not satisfy.

### The claim budget, and why the research is three tickets

400 over five categories is 80 each. The flag is questions a category and not
questions a bank.

| | Flag | Claims a category | Bank total | Job |
|---|---|---|---|---|
| The gate | `--target 80` | 16 | **80** | QUIZ-216 cannot pass below it |
| The aim | `--target 96` | 20 | **100** | what a pass is trying to reach |

`claim-budget.mjs` computes `ceil(target / 5)`, so 16 claims is 80 slots for 80
questions. That is exactly the ceiling with no headroom, which is why the aim
asks the script for a bank a fifth larger. The extra twenty claims are what give
the authoring a choice about *which* claim a question keys. At the gate alone,
rounds 4 and 5 write to whichever claims still have a slot rather than to
whichever claim the question is about.

The ledger holds 33 keyable claims of 42 rows. The gate is 47 more and the aim is
67 more. **Folklore buys no budget:** `folklore` and `contested` rows may never be
keyed. QUIZ-214 buys distractors, which 360 new questions badly need, and buys
nothing else.

**The supply may be better than the L2 grade suggests, and the ledger says where.**
`## Open gaps` names four subjects that eleven queries never reached: DRY, YAGNI,
Law of Demeter and connascence; legacy-code practice, meaning seams,
characterisation testing, Strangler Fig and the Mikado Method; comment
*conventions* as distinct from comment presence; and the measured cost of
duplication. That reads like opening-pass ground rather than late-pass ground.

**That reading is an inference and not a measurement, so QUIZ-212 measures it.**
E16's late passes ran about seven claims a pass and E18's opening passes ran
about thirty-two. Forty-seven claims is seven passes at the first rate and two at
the second, so the difference decides whether three research tickets is right or
wrong by a factor of two. QUIZ-212 reports its measured rate and its estimate of
the remaining supply before any authoring is sliced, as E18's QUIZ-194 did.
**Below twelve claims a pass, QUIZ-215 and QUIZ-216 are re-sliced into more
tickets.** That re-slice is authorised here, so it is bookkeeping rather than a
replan.

### The exit, and why there is no fold

**The exit fires on the gate and never on the aim.** A supply that reaches 80 and
not 100 is a research problem rather than a scope one.

**E19 has no fold, and the fold was never worth much.** `ceil(target / 5)` per
category means six categories gate at 84, five at 80, and four at 80 as well.
Folding six to five buys four claims and folding five to four buys nothing,
because the ceiling of five is per claim and 400 is fixed. The fold is a valve on
cells and on questions a category, never on evidence. E18 carried one and never
fired it, so this went unnoticed until E19 planning.

E19 starts at five, so the third rung is spent before the epic begins. **Two rungs
remain, and a third is authorised in advance.**

1. **Another research pass.** The default answer.
2. **Declare facets.** `validate-ledger.mjs:312` lets a claim past the ceiling of
   five when it declares its facets under `## Claim ceilings`. A claim that
   genuinely holds more than one finding may carry more than five questions,
   provided it says which findings and where. This is not a licence to stack
   costumes on a single claim, and QUIZ-165 exists because that is the failure it
   invites.
3. **A pre-authorised ratio of 5.3.** Only if the supply stalls short of 80, the
   bank ships at up to 5.3 questions a keyable claim, which is 400 over 76. Every
   claim past five declares its facets and the ledger carries a permanent warning,
   because the ceiling is a warning and not an error. E16 shipped 400 on 79
   keyable claims at 5.06 and left `software_testing-34` warning on purpose. The
   number is named now so that it is a decision already taken rather than a fresh
   argument in round 4. **400 does not move.**

### The rounds

Five rounds of about 72, over 20 cells.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3.6 |
| Round 2 | ~184 | ~46 | ~3.6 |
| Round 3 | ~256 | ~64 | ~3.6 |
| Round 4 | ~328 | ~82 | ~3.6 |
| Round 5 | 400 | 100 | ~3.6 |

**A sitting is bounded by questions written and not by cells touched, so 3.6 a
cell is a consequence and not a cost.** E16 measured about 70 questions across 24
cells, which is 2.9 a cell, and the skill records that number per cell. Five
categories is 20 cells, so holding 2.9 would mean six rounds of 60. It does not,
because the defect that decides the round size is QUIZ-171: a keyed answer
shipped in the wrong option, caught only by a hand read of every option against
its stem. **That read scales with questions, not with cells.** E19 stays at five
rounds, which also keeps it comparable to the three depth epics before it.

Authoring is sliced by round, never by tier and never by category. A per-tier
ticket leaves QUIZ-211 red until the last one lands. A per-category ticket writes
80 questions onto sixteen claims in one sitting, which is the stacking defect
QUIZ-165 exists to prevent.

**Append, never insert.** A ledger reference is a positional index, and
`generate-citations.mjs:125` resolves it as `stems[ref.index - 1]`. It fails only
when the index runs off the end of the array, at `:128`. Insert one question above
an existing reference and every later reference in that file slides silently onto
the wrong stem, so a question displays the Evidence panel belonging to a different
question. Nothing errors and no test goes red.

Code quality carries 37 references across four files and E19 adds about 90
questions to each of them. **Round 1 is the worst case**, because its stated job
is filling empty cells, which is exactly the work that wants to insert a question
beside its neighbours.

So every round appends to the end of each tier array, and every round re-runs
`node scripts/generate-citations.mjs --area code_quality --dry-run` and diffs the
generated file against the previous run. A round that only appends changes
nothing about an existing entry. Any change to an existing entry is a shift and
the round stops. The underlying tooling defect is QUIZ-226, and this rule holds
whether or not that ticket has landed.

The defect that decides the round size is the one no gate catches. QUIZ-171
shipped a keyed answer in the wrong option, and only a hand read of every option
against its stem found it. That read scales with the round.

**Every round keeps every stem unique.** A `setup` does not disambiguate a stem,
and `generate-citations.mjs` resolves a reference by stem text. This bank's stems
are short fragments such as "What do the measurements show?", so the collision
risk here is higher than in a prose bank.

**Check answer form with `answer-length-stats.mjs`.** QUIZ-209 found the
observability answers guessable from their length, and `short-form-stats.mjs` is
the wrong script for a bank that answers in prose.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-210 · Group the code quality bank into five categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-09. `code-quality-categories.ts` declares the five, the
questioner exposes them, and all forty questions carry the category first and a
free tag second. `code-quality` is in `UNDER_CONVERSION`. Domain 384, server 319
passing.

**The grid, measured by `bank-grid.mjs`:**

| | code_reviewer | clean_coder | software_craftsperson | principal_engineer | total |
|---|---|---|---|---|---|
| Readability & Comprehension | 2 | 1 | 1 | **0** | 4 |
| Structural Flaws & Design Rules | 2 | 2 | 1 | **0** | 5 |
| Refactoring & Legacy Change | **0** | 2 | 3 | 4 | 9 |
| Measuring Quality | 2 | 1 | 3 | 3 | 9 |
| Working Practices & Their Effect | 4 | 4 | 2 | 3 | 13 |

**Three empty cells of twenty**, the same count observability shipped with, over
four fewer cells. The per-category floor is 4 and the tiers are level at
10/10/10/10.

**The three holes are the same hole twice, and it is the one E18 hit.** The two
reading-and-structure lines have no principal-tier question, and Refactoring &
Legacy Change has no entry-tier one. The bank was authored one tier at a time, so
what a code reviewer is asked about and what a principal engineer is asked about
became different subjects rather than different rungs of the same ones. All three
legacy-code questions sit in `principal_engineer.ts`.

QUIZ-218 writes an entry-rung refactoring question and a principal-rung question
for each of Readability & Comprehension and Structural Flaws & Design Rules.
`CONTEXT.md` and the epic body already name all three: "what does rename-method
change?", "perceived readability is a poor proxy for measured comprehension", and
"smell counts confound with size and cannot compare systems".

**Nothing needed a redraw.** Every category holds questions in at least three
tiers, which is the state QUIZ-192 shipped observability in.

**The claim budget now reports per category, which is the point of retagging
first.** `claim-budget.mjs --target 80` names the shortfall: Structural Flaws and
Refactoring short by 11 each, Readability by 12, Measuring Quality by 9, and
Working Practices by 4. Forty-seven claims in total, exactly as the epic body
projected. Readability & Comprehension and Structural Flaws & Design Rules are the
thinnest, so QUIZ-215 takes those two and Refactoring & Legacy Change.

**Discovered by:** planning E19 on 2026-09-09, running `bank-grid.mjs` against the flat bank

The bank carries a free vocabulary rather than a chosen one. Measured by
`bank-grid.mjs` on 2026-09-09: eleven first tags over forty questions, seventeen
of the forty-four cells empty, and a per-category floor of one.

Refactoring 6, then Code Quality 5, Code Smells 5 and Testing 5, Code Review 4
and Metrics 4, Naming 3, Pair Programming 3 and Legacy Code 3, and **two tags
carrying a single question**: Design Principles and Readability. A singleton is
not a subject a player would draft between.

**The retag goes first, and the research follows it.** The skill's order rule
decides this: the ledger is at L2, so `claim-budget.mjs` already runs, and it
reports per category only once the first tags are categories. Retagging first is
what aims QUIZ-212, QUIZ-215 and QUIZ-216. E18 had to be re-planned for filing
this the other way round.

**Files:**

- `domain/src/code_quality_questions/code-quality-categories.ts` — the five
  `as const`, a derived `type`, and the rejected candidates from the epic body in
  the file comment. Model on `observability-categories.ts`. **The file comment
  must carry the one-way door**, that five never grows back to six, and the
  reason: the sixth candidate's subject is constitutionally unmeasured, and a
  split after a hundred questions is a re-authoring rather than a retag.
- `domain/src/questioners/code-quality-questioner.ts` — `readonly categories`
  reading that list, as `ObservabilityQuestioner` does.
- the four tier files, retagged to exactly two tags, **the category first**.
  Position is the contract: `claim-budget.mjs` and the topic picker both read
  `tags[0]`. A category in the second slot is a topic nobody can pick, and it goes
  missing quietly.
- `server/tests/drafted-topics.test.js` — add `'code-quality'` to
  `UNDER_CONVERSION`, which is empty today.
- `server/src/domain/dist/**` — by `npm run build` in `domain`, never by hand.

**`topicsPickable` stays off here.** A category holding four questions cannot fill
a sitting of ten. `UNDER_CONVERSION` is what makes that state legal.

Do not commit `server/public/assets/*`. QUIZ-191 exists because that bundle
drifts from its source unwatched.

**Acceptance:**

- `bank-grid.mjs` reports five declared categories and its grid is recorded here
- Every question carries exactly two tags, the category first
- `npm test` is green in `domain` and `server`

---

### QUIZ-211 · Hold the code quality tiers level and ratchet a per-category floor
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-210

**Shipped:** 2026-09-09. `domain/tests/code-quality-bank.test.ts` holds six tests
across three describes: two tags a question, a known category, the category in
the first tag only, no empty category, a per-category floor of 4, and the tiers
within a tenth. Domain 384 passing across 20 files.

**Every guard filed here was already true**, which is what the skill requires. The
floor is 4 because Readability & Comprehension holds four, and the balance guard
is true because QUIZ-210 left the tiers at 10/10/10/10.

**No-empty-cell is deliberately absent and the file says so.** Three of twenty
cells are empty, so the rule ships inside QUIZ-218 with the questions that make it
pass. QUIZ-166 filed it early on E16 and cost four re-sliced authoring tickets.

**Discovered by:** planning E19 on 2026-09-09

`domain/tests/code-quality-bank.test.ts`, modelled on
`domain/tests/system-design-bank.test.ts`, which is 115 lines and holds six tests.

**File only the guards that already pass**: two tags a question, a known
category, the category in the first tag only, a per-category floor, and the tiers
within a tenth. The tiers are level at 10/10/10/10 today, so the balance guard is
true the moment QUIZ-210 lands.

**No-empty-cell ships inside QUIZ-218, not here.** It is false until round 1 and
would leave the suite red for several sittings.

The tolerance is a named constant with the draw named as its reason.
`poolToDrawFrom` picks a tier uniformly and then a question inside it, so exposure
is per tier and not per question.

The floor is a ratchet. Each authoring round raises it to the new minimum, which
is where it actually bites, because nothing in a depth epic deletes a question.

---

### QUIZ-212 · Take the code quality ledger to L3
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-210

**Shipped:** 2026-09-09. Six queries, 31 new claims, 43 new sources. The ledger
reads L3, three passes, 73 claims: 11 strong, 47 moderate, 6 contested, 9
folklore. `validate-ledger.mjs` clean.

**The measured rate is 25 keyable claims a pass, so nothing re-slices.** The epic
authorised a re-slice of QUIZ-215 and QUIZ-216 below twelve a pass. This pass ran
at more than twice that, closer to E18's opening rate of 32 than to E16's late
rate of 7, which is what the epic body inferred from `## Open gaps` and could not
prove until now.

**Supply against the gate:** keyable claims went 33 to 58 against a gate of 80.
Twenty-two remain, which is one more pass at the measured rate. QUIZ-215 and
QUIZ-216 stay as two tickets.

**`claim-budget.mjs` cannot see the new claims yet, and that is expected.** It
counts claims a question keys, not claims the ledger holds, so it still reports
47 short. The 25 new keyable claims become visible to it as QUIZ-217 maps them
and the authoring rounds key them. This is the trap the conversion skill now
names: aim the research from the ledger when the budget script cannot see it.

**Three of the four named gaps closed, and the fourth closed halfway.**

- **Duplication closed richest.** `-47` through `-52` from one query. The subject
  is contested at the top level and supported underneath it, which is the most
  useful shape this bank can get: the folk claim that duplication is a smell is
  unsupported by `[75]`, while the mechanism it gestures at, inconsistent change,
  is supported by `[74]`.
- **Comment conventions closed.** `-56` and `-57`. `-55` records that comment
  presence is contested on the same materials, because `[85]` replicated `[84]`
  and reversed its result.
- **The Law of Demeter closed as folklore**, `-63`. The only papers stating its
  benefits are the two that propose it, and they assert rather than measure.
- **Legacy practice closed halfway.** Strangler Fig is covered by `-43` to `-46`,
  and `-44` grades its quantified claims folklore: the papers carrying "60 to 70
  percent fewer incidents" are single-organisation case reports with no
  controlled comparison. **Seams, characterisation testing and the Mikado Method
  returned nothing at all.** That is a finding about the subject and not about
  the search, and it constrains QUIZ-213.

**Discovered by:** planning E19 on 2026-09-09, measuring 33 keyable claims against a gate of 84

Aim the pass at the four subjects `## Open gaps` names and eleven queries never
reached. Record every query verbatim, so a later pass can target what this one
did not reach.

Copy pass 2's query shape rather than its topic. Pass 2 aimed two of four queries
at practitioner *belief* rather than at findings, and returned five folklore rows
in one pass. Code quality is the richest ground for that in the repo.

**This ticket also measures the rate the rest of the epic is sliced on.** Nobody
has measured this area. E16's late passes ran about seven claims a pass and E18's
opening passes about thirty-two, and forty-seven claims is seven passes at the
first rate and two at the second. Report the measured claims-per-pass rate and an
estimate of the remaining keyable supply, as QUIZ-194 did for E18.

**Below twelve claims a pass, re-slice QUIZ-215 and QUIZ-216 into more tickets
before any authoring starts.** That re-slice is authorised by the epic body, so it
is bookkeeping and not a replan.

**Acceptance:** `validate-ledger.mjs` is clean, the maturity line reads L3,
`claim-budget.mjs --target 80` reports a smaller shortfall in every category, and
this ticket records the measured rate and the supply estimate.

---

### QUIZ-213 · Rewrite the four legacy-code questions that key nothing
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-212

**Shipped:** 2026-09-09. One rewritten, three declared. Cited questions go from
36 to 37. Domain 384, server 319 passing, `validate-ledger.mjs` clean.

**The ticket's own indices were wrong, and so were the ledger's.** Passes 1 and 2
named `principal_engineer.ts#1,3,5,8`. Questions 1 to 6 of that file are all
keyed and the uncited four are `#7` to `#10`. `#1` was cited the whole time. This
is the same defect class as QUIZ-224, in the same document, found by reading the
file instead of the note. Both are corrected.

**`#7` was rewritten and now keys two claims.** It used to ask what shape a legacy
migration takes, and its explanation asserted that "this evidence base has nothing
to say about legacy migration strategies". QUIZ-212 made that false. It now asks
what a quoted migration statistic rests on, keying `-43` with `-44` as its
distractor, so a wrong answer encodes the belief that the figure was measured.
That is the best question this ticket could buy, because it tests belief
correction rather than vocabulary.

**`#8`, `#9` and `#10` are declared under a new `## Uncited by design` section.**
Seams, characterisation testing and refactoring step size returned nothing from
the query aimed straight at them. The craft is right and the measurement does not
exist, which is a fact about the subject and not a hole in the search. Keying
`#10` to `-16` or `-17` was available and rejected: neither is about
reversibility, so it would have been a costume rather than a citation.

**Discovered by:** planning E19 on 2026-09-09, reading the ledger's `## Open gaps`

---

### QUIZ-227 · Five code quality answers are guessable from their length
**Type:** Bug | **Priority:** P2 | **Status:** ⬜ Not started

**Discovered by:** QUIZ-213 on 2026-09-09, running `answer-length-stats.mjs` over the bank

Five of forty keyed answers run at least 35 percent longer than the average wrong
answer in their question: one in `code_reviewer.ts`, two in `clean_coder.ts` and
two in `principal_engineer.ts`. `software_craftsperson.ts` is clean.

A player who has learned that the long answer is the right one can score without
reading the question, which is the defect QUIZ-209 found in the observability
bank after the wrong script reported it clean.

**This is pre-existing and E19 makes it worse if unfixed.** Forty questions carry
five today. Four hundred at the same rate carry fifty, and each authoring round
writes seventy-two more.

**Fix:** lengthen or shorten the wrong answers so the keyed answer is not the
outlier. Never shorten the keyed answer at the cost of its accuracy.

**Acceptance Criteria:**
- `answer-length-stats.mjs` flags zero questions in all four tier files
- Every authoring round from QUIZ-218 re-runs it and holds the count at zero

---

### QUIZ-214 · Harvest the folklore the code quality distractors need
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-212

**Shipped:** 2026-09-09. Two queries, 13 claims, 14 sources. The ledger holds 86
claims: 12 strong, 55 moderate, 6 contested, 13 folklore. Folklore went from 9 to
13. `validate-ledger.mjs` clean.

**Both queries aimed at the disconnect and not at the subject**, which is what
returns a source that documents a belief and then contradicts it. That shape
produced four folklore rows and nine keyable ones in a single pass, so the
harvest paid for itself twice.

**The four folklore rows are the ones a candidate holds hardest.** `-76`, that
years of experience predict quality and productivity, against ten
quasi-experiments finding industry experience has no effect at all. `-77`, the
tenfold programmer. `-84`, that lines of code measure the impact of AI-assisted
development. `-86`, Fenton in 1993, that claims made for a named method are
backed by evidence, which is the general form of `-37`, `-38` and `-63`.

**`-74` is the claim this whole bank rests on**, and it is graded strong:
developers hold strong beliefs about quality, form them from personal experience
rather than from research, and those beliefs do not match the evidence in the
project they are working on. The quiz exists because that is true.

**The gate now binds per category and not in total.** 67 keyable claims against a
total gate of 80, but the shortfall is uneven: Measuring Quality and Working
Practices hold about 19 each and are already past the 16 a category needs.
Readability & Comprehension and Structural Flaws & Design Rules hold about 10,
and Refactoring & Legacy Change about 9. QUIZ-215 takes all three thin
categories, and QUIZ-216 becomes a verification rather than a research pass.

**Discovered by:** planning E19 on 2026-09-09

360 new questions need wrong answers worth writing. A `folklore` or `contested`
row is what a distractor encodes, and the review panel shows it as "Common
belief, not supported".

The ledger already holds five folklore rows and four contested ones. This area
supplies more of them than any other in the repo, because SOLID, design patterns
and Clean Code are argued rather than measured, and the measurement that exists
disagrees with them.

**This ticket buys no budget.** Folklore may never be keyed.

---

### QUIZ-215 · Evidence for the three thinnest code quality categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-212

**Shipped:** 2026-09-09. Six queries, 18 claims, 25 sources. The ledger holds 104
claims: 12 strong, 71 moderate, 8 contested, 13 folklore. Keyable went 67 to 83,
past the total gate of 80. `validate-ledger.mjs` clean.

**Two of the three thin categories reached the per-category gate of 16.**
Readability & Comprehension went 10 to 16. Refactoring & Legacy Change went 9 to
16. Structural Flaws & Design Rules went 10 to 12 and is the one category still
short, by four.

**The total gate is met and the per-category gate is not, which is the case
QUIZ-165 exists for.** 83 keyable claims against a bank total of 80 says the
epic is done researching. It is not: a category resting on twelve claims for
eighty questions is 6.7 questions a claim, past the ceiling of five. QUIZ-216
takes Structural Flaws alone rather than the two categories the epic body
predicted, because the other four are already clear.

**Technical debt turned out to be the richest seam for Refactoring & Legacy
Change**, and it is a subject the bank does not currently ask about at all.
`-99` through `-103` cover interest proportional to debt, the finding that only
42 to 44 percent of self-admitted debt charges any interest, the linear against
exponential split in architectural debt, that quantification measures cost and
not benefit, and that tracking debt is expensive to start and cheap to continue.

**The indentation and syntax highlighting rows are the best belief-correction
material this pass found.** `-87` is a large replicated effect for indentation
being present. `-88` and `-89` are contested: whether indentation *depth* matters
and whether syntax highlighting helps comprehension are both unsettled, and every
style guide asserts them.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

Aim from `claim-budget.mjs --target 80`, which names the shortfall per category
once QUIZ-210 has retagged the bank. Take the three shortest first.

The gate is 16 claims a category and the aim is 20. Both numbers are in the epic
body. Advice with no number attached loses to a criterion that has one.

**Structural Flaws & Design Rules is expected to be one of the three**, because it
absorbed the design rules and their evidence is folklore. Its measured half, the
smell literature, is what has to carry it.

---

### QUIZ-216 · Evidence for the remaining two code quality categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-215

**Shipped:** 2026-09-09. Two queries, 7 claims, 9 sources. The ledger holds 111
claims: 12 strong, 77 moderate, 9 contested, 13 folklore, so 89 keyable against a
gate of 80. `validate-ledger.mjs` clean.

**It took one category, not two.** QUIZ-215 left only Structural Flaws & Design
Rules short. It went from 12 keyable claims to 18, and every category now clears
the per-category gate of 16.

**The exit was never taken.** The epic carried three rungs after another research
pass: declared facets, then a pre-authorised ratio of 5.3 questions a claim.
Neither was needed. The measured rate across passes 3, 5 and 6 held between 6 and
25 keyable claims a pass, and 47 claims were bought in three sittings.

**`-105` is the single most useful row this epic found.** Developers call 17 of 23
smells harmful or very harmful when they read the description, and judge few of
the same smells harmful when shown an infected class. That is the gap between
belief and practice measured inside one study, on the exact subject this bank
tests.

**`-106` bounds a large part of the ledger and must be respected in authoring.**
Evaluators agree only fairly or poorly on whether a class carries a God Class or
Feature Envy smell, between people and between tools alike. Every claim here that
rests on tool-detected smells inherits that noise, `-10`, `-11` and `-13`
included.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

Same gate and aim. **This ticket carries the epic's exit**, and the exit fires on
the gate of 80 and never on the aim of 100.

There is no fold to take. E19 starts at five categories, so the two rungs left are
another research pass and declared facets, and the third is the pre-authorised
ratio of 5.3 in the epic body.

**Acceptance:** the ledger holds at least 80 keyable claims, or this ticket
records which rung was taken and why.

---

### QUIZ-217 · Map the code quality ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-216

**Shipped:** 2026-09-09. The ledger reads L4, seven passes, 111 claims. No
queries were run and no claims were added, which is what a mapping pass is.

**Every keyed reference was checked against the category its question now
carries**, question by question across all four tier files. All 37 match: no
question keys a claim from a different subject. The retag in QUIZ-210 and the
references from QUIZ-067 agree without a single correction, which is the outcome
this pass exists to confirm rather than to assume.

**55 warnings, and every one is a claim with no question yet.** That is the
correct state for a depth epic at this point and not a defect. Those 55 keyable
claims are the supply the five authoring rounds spend. A depth epic that reached
L4 with no unkeyed claims would have nothing to write against.

**Citations needed no enabling.** `code_quality` has been in `ENABLED_AREAS`
since before this epic, so the generator resolves all 37 references and writes
1,309 citations across the repo.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

L4 is a mapping pass over the bank rather than a research pass. Citations are
already enabled for `code_quality`, so this ticket owes only the map.

**Acceptance:** `validate-ledger.mjs` is clean at L4 and
`node scripts/generate-citations.mjs --area code_quality --dry-run` resolves
every reference.

---

### QUIZ-218 · Grow the code quality bank, round 1 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-211, QUIZ-217

**Shipped:** 2026-09-09. 72 questions, 18 to each tier. The bank holds 112
questions, 28 a tier, tier spread 1.00x. Domain 385, server 319 passing.
`validate-ledger.mjs` clean.

**The grid, measured by `bank-grid.mjs`:**

| | code_reviewer | clean_coder | software_craftsperson | principal_engineer | total |
|---|---|---|---|---|---|
| Readability & Comprehension | 6 | 5 | 5 | 3 | 19 |
| Structural Flaws & Design Rules | 6 | 6 | 5 | 4 | 21 |
| Refactoring & Legacy Change | 4 | 6 | 6 | 7 | 23 |
| Measuring Quality | 5 | 4 | 7 | 7 | 23 |
| Working Practices & Their Effect | 7 | 7 | 5 | 7 | 26 |

**Zero empty cells of twenty**, so the no-empty-cell guard shipped in this diff as
planned, and the per-category floor ratchets from 4 to 19.

**The three holes QUIZ-210 recorded are closed.** Refactoring & Legacy Change
gained four entry-tier questions where it had none. Readability & Comprehension
and Structural Flaws & Design Rules each gained principal-tier questions where
they had none, on the skippable-block mechanism behind indentation and on the
assumption underneath the God Class size normalisation.

**73 references keyed, and the ledger is now down to one uncovered claim.** It
went from 55 claims with no question to `-73` alone, which round 2 takes. Fifty
four of the 72 questions key a claim that had never been asked before; the other
eighteen sit at the principal tier and key a second facet of a claim already
used, which is what an extreme rung is for: the boundary condition rather than
the finding.

**Every stem is unique across all 112 questions**, checked by sort and uniq, and
no file contains an em dash.

**Answer form held.** `answer-length-stats.mjs` flags 7 of 112, and 5 of those are
the pre-existing ones QUIZ-227 owns. The two this round introduced were found and
fixed before commit, both of them keyed answers that were shorter than their
distractors rather than longer.

**Append, never insert, was followed.** All 72 questions went to the end of their
tier array, so every existing ledger index still resolves to the stem it named.
The generated citations went from 1,309 to 1,381 with no existing entry changed.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

About 72 questions, to a bank of ~112 and ~28 a tier. Fill the empty cells
QUIZ-210 recorded before anything else, because every one of them is a rung a
category is missing.

**This round also ships the no-empty-cell guard** into
`domain/tests/code-quality-bank.test.ts`, and raises the per-category floor to
the new minimum.

Hand-read every option against its stem. Keep every stem unique. Check answer
form with `answer-length-stats.mjs`.

**Append, never insert**, and diff the generated citations against the previous
run. See the epic body: an inserted question slides every later ledger reference
in that file onto the wrong stem, silently. This round is the worst case, because
filling empty cells is exactly the work that wants to insert.

---

### QUIZ-223 · Offer code quality topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-218

**Shipped:** 2026-09-09. `topicsPickable: true` on the code quality definition and
`code-quality` removed from the `UNDER_CONVERSION` list QUIZ-210 added. That list
is empty again, which is its resting state. Server 319 and frontend 795 passing.

**No component work was needed**, as the ticket expected. The picker has been one
component shared by `GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, and both
read `topicsPickable` from the definition.

**Both conditions the ticket set are met.** Every category holds at least 19
questions, which is nearly two sittings before QUIZ-158's guard could strike it
out, and every category carries questions in all four tiers. Drafting one narrows
what a sitting is about without changing which rungs it draws from.

**It waited on round 1 and not on round 5**, as filed and as E17 and E18 both did.
At 40 questions the thinnest category held four and the picker would have offered
a topic that could not fill a sitting.

**Discovered by:** the server test QUIZ-162 added, which fails when a categorised bank ships with the picker hidden

**Discovered by:** planning E19 on 2026-09-09

**This runs immediately after round 1, not at the end of the epic.** Architecture
turned its picker on at round 1 for the same reason: the two conditions are met
there. Round 1 puts the bank at about 18 questions a category, past the ten that
QUIZ-158 strikes a category out below, and it closes the last empty cell.

**Three files:** `frontend/src/quizzes/code-quality/code-quality-quiz.definition.ts`
gains `topicsPickable: true`, `'code-quality'` leaves `UNDER_CONVERSION` in
`server/tests/drafted-topics.test.js`, and this ticket records it.

**Both conditions are measured with `bank-grid.mjs` and not by eye.** Every
category past ten answerable questions, and no empty cell.

The picker is one component shared by `GameLobby.vue` and `RoleTrack.vue` since
QUIZ-162, so component work here is a finding and not an expectation.

---

### QUIZ-219 · Grow the code quality bank, round 2 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-218

**Shipped:** 2026-09-09. 72 questions, 18 to each tier. The bank holds 184
questions, 46 a tier, tier spread 1.00x, floor ratcheted from 19 to 36. Domain
385, server 319 passing.

**The grid is now exactly even.** Every one of the twenty cells holds 9
questions, except the five Working Practices cells which hold 10. That is the
shape a per-round slice produces and a per-tier or per-category slice does not.

**Zero new form flags.** `answer-length-stats.mjs` still flags 5 of 184, and all
five are the pre-existing ones QUIZ-227 owns. Three answers were caught and
fixed during authoring, two of them keyed answers longer than their distractors
and one shorter.

**Every question in this round keys a second facet**, because round 1 spent the
54 claims that had never been asked. No claim carries more than three questions
against a ceiling of five, so the budget is still comfortable at 184 of 400.

**`code_quality-73` is still the only uncovered claim**, that professional
developers spend about 58 percent of their time on comprehension. Round 3 takes
it.

**Append, never insert.** Citations went from 1,381 to 1,453 with no existing
entry changed.

**Discovered by:** planning E19 on 2026-09-09

About 72 questions, to a bank of ~184 and ~46 a tier. Raise the floor.

Hand-read every option against its stem, keep every stem unique, check answer form
with `answer-length-stats.mjs`, and **append, never insert**, diffing the generated
citations against the previous run.

---

### QUIZ-220 · Grow the code quality bank, round 3 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-219

**Shipped:** 2026-09-09. 72 questions, 18 to each tier. The bank holds 256
questions, 64 a tier, tier spread 1.00x, floor ratcheted from 36 to 48. Domain
385, server 319 passing.

**The ledger has no warnings at all now.** Every keyable claim carries at least
one question and none carries more than five, so `validate-ledger.mjs` runs clean
at L4 with zero warnings for the first time in the epic. `code_quality-73` was
the last uncovered claim and `code_reviewer.ts#62` takes it.

**The remaining headroom is the thing to watch.** 89 keyable claims at a ceiling
of five is 445 slots, and 400 questions need 4.49 slots a claim on average.
Several claims are already at exactly five: `-23`, `-27`, `-87` and `-97`. Rounds
4 and 5 must spread onto the claims still carrying two or three, and the count
per claim is worth checking before authoring rather than after.

**Zero new form flags again.** Five of 256 flagged, all pre-existing and owned by
QUIZ-227. Six answers were caught and fixed during authoring, and one duplicate
stem was caught by the sort-and-uniq check and reworded.

**Append, never insert.** Citations went from 1,453 to 1,525 with no existing
entry changed.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

About 72 questions, to a bank of ~256 and ~64 a tier. Raise the floor.

Hand-read every option against its stem, keep every stem unique, check answer form
with `answer-length-stats.mjs`, and **append, never insert**, diffing the generated
citations against the previous run.

---

### QUIZ-221 · Grow the code quality bank, round 4 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-220

**Shipped:** 2026-09-09. 72 questions, 18 to each tier. The bank holds 328
questions, 82 a tier, tier spread 1.00x, floor ratcheted from 48 to 62.

**This round was aimed by the headroom rather than by the subject.** QUIZ-220
recorded that 89 keyable claims at a ceiling of five leaves 445 slots for 400
questions, so the choice of claim stopped being free. Every question here draws
on a claim carrying three or fewer, and the six claims already at five were
avoided entirely.

**Zero new form flags.** Five of 328 flagged, all pre-existing. Seven answers
were fixed during authoring and two duplicate stems were caught and reworded.

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

About 72 questions, to a bank of ~328 and ~82 a tier. Raise the floor.

Hand-read every option against its stem, keep every stem unique, check answer form
with `answer-length-stats.mjs`, and **append, never insert**, diffing the generated
citations against the previous run.

---

### QUIZ-222 · Grow the code quality bank, round 5 of five
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-221

**Shipped:** 2026-09-09. 72 questions, 18 to each tier. **The bank holds 400
questions.** Domain 385, server 319, frontend 795 passing.

**The final grid, measured by `bank-grid.mjs`:**

| | code_reviewer | clean_coder | software_craftsperson | principal_engineer | total |
|---|---|---|---|---|---|
| Readability & Comprehension | 20 | 20 | 20 | 20 | 80 |
| Structural Flaws & Design Rules | 20 | 20 | 20 | 20 | 80 |
| Refactoring & Legacy Change | 20 | 20 | 20 | 20 | 80 |
| Measuring Quality | 21 | 21 | 19 | 19 | 80 |
| Working Practices & Their Effect | 19 | 19 | 21 | 21 | 80 |

**Every category holds exactly 80**, a fifth of the bank each, with 100 questions
a tier and a tier spread of 1.00x. Zero empty cells of twenty. The floor ratchets
to 80, where it can go no higher.

**The ledger is clean at L4 with no warnings.** 397 keyed references across 89
keyable claims, at 4.46 questions a claim against a ceiling of five. No claim
exceeds the ceiling and no keyable claim is uncovered. E16 shipped Testing at
5.06 and left a permanent warning; this bank has margin.

**Three questions remain deliberately uncited**, `principal_engineer.ts#8`, `#9`
and `#10`, on seams, characterisation testing and refactoring step size. Pass 3
queried all three directly and found no measurement. They are declared under
`## Uncited by design` rather than keyed to a claim they do not rest on.

**All 400 stems are unique**, checked by sort and uniq, and no tier file contains
an em dash. `answer-length-stats.mjs` flags 5 of 400, every one of them
pre-existing and owned by QUIZ-227.

**Append, never insert, held for all five rounds.** Citations went 1,309 to 1,669
and no existing entry ever changed, so QUIZ-226's latent defect was never
triggered.

**This ticket closes E19.**

**Discovered by:** planning E19 on 2026-09-09

**Discovered by:** planning E19 on 2026-09-09

About 72 questions, to a bank of 400 and 100 a tier. Raise the floor.

Hand-read every option against its stem, keep every stem unique, check answer form
with `answer-length-stats.mjs`, and **append, never insert**, diffing the generated
citations against the previous run.

**This ticket closes E19.** The epic is done when `bank-grid.mjs` reports 400
questions, five declared categories, 0 of 20 empty cells and a tier spread at or
under 1.10x, and when `validate-ledger.mjs` is clean at L4.

---

## E20 — DevOps Bank Depth

E16 took Software Testing from 121 questions to 400. E17 ran the same arc on
architecture, E18 on observability and E19 on code quality, which finished on
2026-09-09. This epic runs it a fifth time, on `domain/src/devops_questions/`.

E20 follows `.claude/skills/converting-a-bank-to-categories/` for the order, the
guard timing and the round size, and
`.claude/skills/keying-a-bank-to-its-ledger/` for the research and the citation
wiring.

**This epic was filed on 2026-09-10 and rewritten the same day.** The first
filing drew a category the observability bank already owned, and a grilling
session found it before any ticket ran. What that session changed is recorded in
*The boundary with the other banks* below, and the rule it produced is
`docs/adr/0003-one-bank-owns-a-subject.md`. Nothing in this epic has run, so the
rewrite is in place rather than an amendment.

Measured on 2026-09-10, before any change:

| | Observability at E18 | Code Quality at E19 | DevOps today |
|---|---|---|---|
| Questions | 40 | 40 | **40** |
| Tiers | 10/10/10/10 | 10/10/10/10 | **10/10/10/10** |
| Categories | none, picker off | eleven free tags, picker off | **fourteen free tags, picker off** |
| Ledger maturity | none | L2, two passes | **L2, two passes** |
| Keyable claims | 0 | 33 | **12** |
| Claims in the two thinnest lines | — | 5 | **0** |
| Folklore claims | — | 9 | **0** |
| Questions owned by another bank | — | 0 | **13** |
| Citations enabled | no | yes | **yes** |

The tier order is rookie, SRE, platform, staff, which is the order
`DevOpsQuestioner` passes to `TieredQuestioner` as easy, medium, hard and
extreme. The file names are the rung names, so no correction of the kind
QUIZ-179 needed applies here.

**DevOps goes before Security.** `NOW.md` named Security as the next conversion,
because Security holds an L2 ledger. DevOps holds an L2 ledger too and citations
are already enabled, so it is ready on the same test and readier on one other.
E20 is the epic before Security rather than instead of it.

**This epic owes no tooling.** `bank-grid.mjs`, `claim-budget.mjs`,
`validate-ledger.mjs` and `answer-length-stats.mjs` all take an area. `devops` is
already in `ENABLED_AREAS` at `scripts/generate-citations.mjs:36`, so E20 owes no
citation-enabling ticket. E18 owed one.

**400 is fixed, and so is five.** A shortfall is answered with another research
pass, then with declared facets under `## Claim ceilings`, then with the
pre-authorised ratio of 5.3 that E19 named and never spent. Never with a smaller
bank.

---

### The boundary with the other banks

**Two banks may not both own a subject.** `CONTEXT.md` carries this under
**Bank** as of 2026-09-10, and `docs/adr/0003-one-bank-owns-a-subject.md` records
why. The three tests that decide a category line all run inside one bank, so none
of them can see a neighbour, and nothing in the tooling looks across banks. This
epic's first filing proved that: it drew **Reliability & Operations** for DevOps
while observability already held SLOs & Error Budgets, Alerting & On-Call Load
and Incident Response & Debugging at 400-question depth.

**When two banks want one subject, it belongs to the bank whose ledger already
grades its claims.** Applied to DevOps, that hands four subjects away:

| Subject | Goes to | On the count |
|---|---|---|
| SLOs, error budgets, on-call, alerting, postmortems, incident response | **observability** | ~24 graded claims against 0 |
| Microservice decomposition, scaling, autoscaling, cloud resource cost | **system design** | ~36 graded claims against 0 |
| Test selection, flakiness, what a failing build means | **software testing** | 11 graded claims against 1 |
| Psychological safety, team autonomy, norm clarity, transformation | **agile** | L4 ledger, ~8 claims on the same ground |

Agile's is a split rather than a handover. Agile keeps team practice and
psychological safety, so `devops-13`, `-14`, `-15`, `-16` and `-19` leave this
ledger in QUIZ-232. DevOps keeps what blocks a *DevOps* adoption once the tools
are bought, which is `devops-03`, `-10`, `-11` and `-12`, and agile grades
nothing of that shape.

**The tie-break is not always decisive, and this is the case where it is not.**
Continuous integration is graded by both ledgers: `devops-22` on build duration
against breakage, and `software_testing-91` through `-96` on what a build failure
means. The seam is drawn by hand: DevOps owns the pipeline as a delivery
mechanism, and software testing owns what a failing test inside it tells you.
ADR 0003 records that the rule returns a tie here.

**Two subjects are graded by nobody**: exercising failover, and recovery-time
against recovery-point objectives. `staff.ts#3` and `staff.ts#9` ask about them
today. They are rewritten in QUIZ-239 rather than kept, because a bank at 400
cannot carry a subject no ledger reaches.

### The vocabulary

Five categories, cut by what a change passes through: integrated, merged,
released, run somewhere, and measured. Each line passes all three tests in
`CONTEXT.md`.

| Category | Entry rung | Top rung | Keyable claims today |
|---|---|---|---|
| Integration & Build Pipelines | what does a pipeline change? | duration and breakage trade off in about a third of projects | **3** |
| Branching, Merging & Feature Flags | what does merging daily buy? | toggles cut merge effort and raise the time to fix a defect | **4** |
| Release & Change Control | which practice waits for a click? | what a formal change-approval board actually buys | **0** |
| Environments & Reproducibility | why do staging and production differ? | what predicts a defect in provisioning code | **0** |
| Adoption & Delivery Performance | what blocks adoption once the tools are bought? | whether the four-metric story rests on measurement | **5** |

`devops-01`, `-02` and `-22` sit in Integration & Build Pipelines. `-06`, `-17`,
`-18` and `-20` sit in Branching, Merging & Feature Flags. `-08` through `-12`
sit in Adoption & Delivery Performance. `-03`, `-04` and `-13` are `contested`
and may not be keyed. `-05`, `-07` and `-21` are `unsupported` or `retired`.

**Environments & Reproducibility is deliberately not called Infrastructure as
Code.** E19 rejected cutting a bank by named practice, because a named method is
a ceremony and not a subject. This line names the problem the practice exists to
solve, and it survives the practice going out of fashion.

**A line named after a tool was rejected.** Kubernetes carries nine questions
today and Containers three, which makes them the two most tempting cuts.
`CONTEXT.md` forbids both. The same trap took observability's three pillars.

**Reliability & Operations was drawn, filed, committed and withdrawn.** It is the
subject of ADR 0003 and it is not redrawn under another name.

### The grid, before anything changes

Measured by hand against the five lines, because `bank-grid.mjs` reads the tags
and the tags do not carry these categories yet:

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 2 | 2 | **0** | **0** | 4 |
| Branching, Merging & Feature Flags | **0** | 1 | **0** | 1 | 2 |
| Release & Change Control | 1 | 1 | **0** | **0** | 2 |
| Environments & Reproducibility | 6 | 4 | 4 | 3 | 17 |
| Adoption & Delivery Performance | **0** | **0** | 1 | 1 | 2 |
| *owned by another bank* | *1* | *2* | *5* | *5* | *13* |

**Eight empty cells of twenty, a per-category floor of 2, and thirteen strays.**
E19 started at three empty cells and a floor of 4, so this is the hardest
starting position of the five depth epics. Environments & Reproducibility holds
17 of the 27 questions that stay, which is 63 percent.

QUIZ-229 records the measured grid after the retag, and it is that grid the
guards and the rounds are sized against.

### The probe pass, and why the order is inverted

The skill's step 1 says a bank whose ledger sits at L2 or better retags first,
because `claim-budget.mjs` then reports per category and that report aims the
research. **That assumes the ledger's claims are spread across the candidate
lines.** Here twelve of twelve sit in three lines, and the two lines at zero are
the two whose literature has never been queried.

A budget report would aim nothing at the lines that can sink the epic, and the
vocabulary is a one-way door. ADR 0002 records the failure this invites: a
category whose subject is constitutionally unmeasured cannot reach a gate of
sixteen keyable claims, however many passes are spent on it. E19 caught that
before it shipped by counting. Here there is nothing to count yet.

So QUIZ-228 probes the two zero lines before QUIZ-229 commits the vocabulary.
The skill gains this as a third row in its step 1 table.

### The claim budget

400 over five categories is 80 each. `claim-budget.mjs` computes
`ceil(target / 5)`, so 16 claims is 80 slots for 80 questions.

| | Flag | Claims a category | Bank total | Job |
|---|---|---|---|---|
| The gate | `--target 80` | 16 | **80** | QUIZ-237 cannot pass below it |
| The aim | `--target 96` | 20 | **100** | what a pass is trying to reach |

The ledger holds 12 keyable claims after QUIZ-232 moves five to agile. The gate
is **68 more** and the aim is 88 more. **Folklore buys no budget:** `folklore`,
`contested` and `unsupported` rows may never key an answer.

**The ledger holds zero folklore rows, which is worse than a thin one.** The
rubric asks for one folklore distractor per authored question, and this area
offers none. `## Open gaps` already names three targets: that Kubernetes improves
delivery performance, that microservices improve delivery speed, and that more
monitoring reduces incident duration. The first two now belong to other banks, so
QUIZ-234 needs targets of its own — candidates are that a pipeline makes releases
safer, that infrastructure as code removes drift, and that a rollback is free.

**QUIZ-233 reports its measured claims-a-pass rate**, as QUIZ-212 and QUIZ-194
did. E19's L3 pass ran 25 a pass and E16's late passes ran about seven. 68 claims
is three passes at the first rate and ten at the second. **Below twelve claims a
pass, QUIZ-235, QUIZ-236 and QUIZ-237 are re-sliced into more tickets.** That
re-slice is authorised here, so it is bookkeeping rather than a replan.

**The exit fires on the gate and never on the aim.**

### The rookie tier joins the ledger

`docs/research/practice/devops.md` names its banks as `{sre,platform,staff}.ts`,
and its `## Open gaps` says rookie.ts is out of scope and was not researched. At
40 questions that cost ten definitional questions. At 400 it costs 100, a full
quarter of the bank that can never key a claim or show a player a source.

QUIZ-231 adds `rookie.ts` to the `Banks:` line, on the reason `agile` added
`team_member.ts`: every candidate starts at the entry tier and most never leave
it. `countQuestions` in `validate-ledger.mjs:216` reads the `Banks:` line and
excludes nothing, so the DevOps ledger's validator note claiming a hard-coded
`rookie.ts` exclusion is stale. This is QUIZ-224's defect in a second ledger.

### When a guard ships

**A guard ships before the growth when it is already true, and inside the change
when it is not.** The tiers are level at 10/10/10/10, so the balance guard is
true the day the retag lands. The per-category floor lands at 2, which is barely
a guard, and it is ratcheted by QUIZ-239 before any round runs. No-empty-cell is
false at eight cells of twenty and ships inside QUIZ-240. QUIZ-171 records the
four E16 authoring tickets that had to be re-sliced after QUIZ-166 shipped a
guard three of them could not satisfy.

### Append, never insert — and never delete

A ledger reference is a positional index, and `generate-citations.mjs:125`
resolves it as `stems[ref.index - 1]`. It fails only when the index runs off the
end of the array, at `:128`. Move a question above an existing reference and
every later reference in that file slides silently onto the wrong stem, so a
question displays the Evidence panel belonging to a different question. Nothing
errors and no test goes red.

**DevOps is the worst case of the five epics.** It carries 12 references at
question indexes 3, 5, 6 and 7 of `sre.ts`, `platform.ts` and `staff.ts` — near
the top of each file, which is exactly where QUIZ-240 wants to insert while it
fills empty cells.

**QUIZ-239 rewrites thirteen questions in place and deletes none.** A deletion is
the same defect arriving by the other door: every question below the hole moves
up one index. Thirteen strays is a third of the bank, and deleting them would
invalidate every reference in three files at once.

So every round appends to the end of each tier array, every rewrite is in place,
and every ticket re-runs `node scripts/generate-citations.mjs --area devops
--dry-run` and diffs the generated file against the previous run. Any change to
an existing entry is a shift, and the ticket stops.

**QUIZ-226 lands before QUIZ-239.** It is the guard, and QUIZ-239 is the first
ticket in this epic that moves question text at all.

### The rounds

Five rounds of about 72, over 20 cells. This is E19's ladder, kept identical so
the two epics stay comparable.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3.6 |
| Round 2 | ~184 | ~46 | ~3.6 |
| Round 3 | ~256 | ~64 | ~3.6 |
| Round 4 | ~328 | ~82 | ~3.6 |
| Round 5 | 400 | 100 | ~3.6 |

Authoring is sliced by round, never by tier and never by category. A per-tier
ticket leaves the balance guard red until the last one lands. A per-category
ticket writes 80 questions onto sixteen claims in one sitting, which is the
stacking defect QUIZ-165 exists to prevent.

**Round 1 owes more here than in any earlier epic.** It fills eight empty cells,
and it takes four lines past ten answerable questions so QUIZ-241 can turn the
picker on. QUIZ-239 pays most of that down first, which is why the rewrite is its
own ticket and why it runs before round 1 rather than inside it.

**Every round hand-reads every option against its stem.** QUIZ-068 already
recorded this defect in this very bank: `staff.ts#4` shipped from its first draft
with the key in `b` and a wrong answer in `c`, and every gate passed. The gates
measure shape, length and friction. Nothing verifies that the key is the true
answer, and nothing can.

**Every round keeps every stem unique.** The generator resolves a reference by
stem text and a `setup` does not disambiguate it. This bank's stems are short
fragments such as "What do you reach for?".

**Check answer form with `answer-length-stats.mjs`**, not `short-form-stats.mjs`.
QUIZ-209 and QUIZ-227 are the same defect found twice.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-228 · Probe the two unmeasured DevOps lines before the vocabulary is committed
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-10. Six queries, zero claims entered, ledger held at L2.
**Both lines clear the gate of sixteen, so the vocabulary stands and QUIZ-229
proceeds unchanged.**

**Environments & Reproducibility clears it easily and is the richest unqueried
ground in the area.** Rahman's seven sins at ICSE 2019 carries 222 citations and
21,201 measured smell occurrences; Sharma's MSR 2016 catalogue covers 4,621
Puppet repositories; Cito at MSR 2017 finds 34% of a Dockerfile sample would not
build; Yin at SOSP 2011 characterises 546 real misconfigurations. Sixteen is a
floor here and thirty is plausible.

**Release & Change Control clears it, but not where the name suggests.** The
canary and blue-green literature is mostly practitioner assertion in
low-citation venues and must not be graded as measurement. The line's real
evidence is change risk and gating: Kamei at TSE 2013 (708 citations), Mockus on
change risk (439), McIntosh on review coverage (364), Shihab on risky changes
(161), and Mockus's TOSEM 2025 code-freeze work, where Meta landed 42% more
changes with 52% fewer outages by gating on risk rather than the calendar. So
QUIZ-235 aims at change risk first and deployment topology second.

**The finding that changes another ticket:** both subjects attract a large
volume of low-quality publication, so QUIZ-235 and QUIZ-236 both carry an
explicit source-quality caution. `devops-21` is already `unsupported` on exactly
this ground.

**Discovered by:** grilling E20 on 2026-09-10

Release & Change Control and Environments & Reproducibility open at zero keyable
claims and neither subject has ever been queried. Five categories is a one-way
door, and ADR 0002 records that a line whose subject is constitutionally
unmeasured cannot reach a gate of sixteen.

This ticket buys the right to commit the vocabulary. It is not the evidence
ticket for either line; QUIZ-235 and QUIZ-236 are.

**Acceptance Criteria:**
- Queries aimed at release strategy: canary release, blue-green deployment,
  rollback, progressive delivery, and change governance
- Queries aimed at environments: defects in provisioning code, configuration and
  container image smells, environment drift, and reproducibility
- Each line reports a plausible route to 16 keyable claims, or does not
- **If either line cannot get there, the vocabulary is redrawn before QUIZ-229**,
  and this ticket records what it would be redrawn to
- Every query is recorded verbatim under `### Queries already run`
- The ledger stays at L2. This is a probe and not a rung

---

### QUIZ-229 · Group the DevOps bank into five categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-228

**Shipped:** 2026-09-10. `devops-categories.ts` declares the five, the questioner
exposes them, and all forty questions carry the category first and a free tag
second. `'devops'` is in `UNDER_CONVERSION`. Domain 385 and server 319 passing.

**The grid, measured by `bank-grid.mjs`:**

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 2 | 2 | **0** | **0** | 4 |
| Branching, Merging & Feature Flags | **0** | 1 | **0** | 1 | 2 |
| Release & Change Control | 1 | 1 | **0** | 2 | 4 |
| Environments & Reproducibility | 7 | 6 | 6 | 3 | 22 |
| Adoption & Delivery Performance | **0** | **0** | 4 | 4 | 8 |

**Seven empty cells of twenty, a per-category floor of 2, tier spread 1.00x.**
The epic body predicted eight empty cells and a floor of 2 from a hand read. The
difference is one cell: the hand read counted the thirteen strays separately,
and the retag has to place every question in a line, so the provisional
placements fill `staff` Release & Change Control. The hand-drawn distribution
was otherwise exact.

**Environments & Reproducibility holds 22 of 40**, which is 55 percent of the
bank and the highest concentration any depth epic has started from. That is the
consequence of a bank authored around Kubernetes, containers and cloud: the
subject was one line all along and fourteen tags hid it.

**Nothing needed a redraw.** Every category holds questions in at least two
tiers, and the two lines missing a rung are the ones QUIZ-239 and QUIZ-240 fill.

**Filed from this ticket: QUIZ-246.** `answer-length-stats.mjs` flags four of
forty keyed answers.

**Discovered by:** planning E20 on 2026-09-10

Declare the vocabulary above and retag all forty questions to exactly two tags,
the category first. Position is the contract: `claim-budget.mjs` and the topic
picker both read `tags[0]`.

The thirteen questions owned by another bank are tagged provisionally into the
nearest line and rewritten by QUIZ-239. A retag is mechanical and a rewrite is
not, so they are separate tickets.

`topicsPickable` stays off. QUIZ-241 turns it on after round 1.

**Acceptance Criteria:**
- `domain/src/devops_questions/devops-categories.ts` declares the five `as const`
  with a derived type, and its file comment records the rejected candidates —
  Reliability & Operations, Kubernetes, Cloud & Containers, and Infrastructure as
  Code as a line name — with the test each one failed
- `domain/src/questioners/devops-questioner.ts` exposes `readonly categories`
- All four tier files carry exactly two tags a question, the category first
- `'devops'` is added to `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- `server/src/domain/dist/**` is rebuilt by `npm run build` in `domain`
- The measured grid from `bank-grid.mjs` is recorded in the `Shipped:` note,
  beside the hand-drawn grid in this epic body, and any disagreement is explained
- `answer-length-stats.mjs` is run over the bank, and a ticket is filed if it
  flags, as QUIZ-213 filed QUIZ-227

---

### QUIZ-246 · Four DevOps answers are guessable from their length
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-10. `answer-length-stats.mjs` flags **0 of 40** across all
four tier files.

Two of the four flagged questions were fixed here. The other two,
`staff.ts#7` and `staff.ts#10`, were rewritten wholesale by QUIZ-239 and lost
their tell in the process, which is recorded rather than claimed as a fix.

**`sre.ts#6`**, "What do toggles cost?", keyed a three-word answer against a
two-word average. The wrong answers were lengthened to match: "Nothing they
measured", "More integration effort" and "Higher release frequency". The key,
"Longer defect fixes", is the measured finding and was not touched.

**`sre.ts#9`**, "Which release style buys that?", keyed a one-word answer,
"Blue-green", against a two-word average. It is now "Blue-green deployment",
which is the full name of the strategy and no less accurate. This is the one
case where changing the key was right, because the shorter form was an
abbreviation rather than the answer.

**The rule held both times:** never shorten the key at the cost of accuracy.
Neither fix moved a key toward being less true.

**A note for the authoring rounds.** On a short-form bank the threshold bites at
a single word: one word against a two-word average is already 50%. Every round
from QUIZ-240 onward re-runs this script, and a new flag is a defect in that
round rather than a backlog item.

**Discovered by:** QUIZ-229 running `answer-length-stats.mjs` on 2026-09-10

Four of forty keyed answers stand out from their wrong answers by half a word or
more against a wrong-answer average of 2.0 words. Two are the longest option and
two are the shortest, so the tell runs in both directions:

| Question | Key | Words against an average of 2.0 |
|---|---|---|
| `sre.ts#6` What do toggles cost? | Longer defect fixes | 3, +50% |
| `sre.ts#9` Which release style buys that? | Blue-green | 1, -50% |
| `staff.ts#7` What does self-service buy them? | Autonomy | 1, -50% |
| `staff.ts#10` What should you ask first? | Who operates it | 3, +50% |

This is QUIZ-209 and QUIZ-227 a third time, and on a short-form bank the
threshold bites harder: one word against a two-word average is already 50
percent. That is not a measurement artefact. A player who has noticed that the
odd-length option is the answer can score without reading the stem.

**E20 makes it worse.** Forty questions carry four, so 400 at that rate carry
forty.

`staff.ts#7` is already on QUIZ-239's rewrite list, because it keys `devops-14`
and that claim moves to the agile ledger. The other three are not.

**Acceptance Criteria:**
- `answer-length-stats.mjs` flags zero questions in all four tier files
- Wrong answers are lengthened or shortened to match. **Never shorten the key at
  the cost of accuracy**, which is the rule QUIZ-227 states
- Re-run in every authoring round, and treat a new flag as a defect in that round

---

### QUIZ-230 · Hold the DevOps tiers level and ratchet a per-category floor
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-229

**Shipped:** 2026-09-10. `domain/tests/devops-bank.test.ts`, 104 lines, six tests
over three describes, modelled on `code-quality-bank.test.ts`. Domain 391 and
server 319 passing.

Filed at a floor of **2**, which is the whole of Branching, Merging & Feature
Flags after the retag and the lowest floor any depth epic has opened with. E19
opened at 4. The floor is a ratchet: QUIZ-239 raises it when the strays are
rewritten, and every round raises it again.

**No-empty-cell is deliberately absent** and QUIZ-240 adds it. Seven of twenty
cells are empty, so filing it here would leave the suite red for several
sittings, which is the QUIZ-166 mistake.

The tier balance passes untouched at 10/10/10/10, tolerance 1.1, with
`poolToDrawFrom` named as the reason exposure is measured per tier.

**Pre-existing and not touched:** `npm run lint` in `domain` reports four errors,
three in `src/questioners/mbti-questioner.ts` and one in
`tests/work-style-bank.test.ts`. None is in a file this epic touches.

**Discovered by:** planning E20 on 2026-09-10

File only the guards that are already true after the retag. The tiers are level
at 10/10/10/10, so the balance guard passes on the day it lands. The floor lands
at 2 and is ratcheted by QUIZ-239 and by every round after it.

**Acceptance Criteria:**
- `domain/tests/devops-bank.test.ts` exists, modelled on
  `domain/tests/code-quality-bank.test.ts`
- It holds: two tags a question, a known category, the category in the first tag
  only, no empty category, a per-category floor, and the tiers within a tenth
- The tolerance is a named constant with `poolToDrawFrom` named as its reason
- No-empty-cell is deliberately absent, and the file comment says why and names
  QUIZ-240 as the ticket that adds it
- `npm test` passes in `domain` and in `server`

---

### QUIZ-231 · Bring the rookie tier into the DevOps ledger
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-229

**Shipped:** 2026-09-10. The `Banks:` line names all four tier files. The ledger
now covers the tier a candidate actually starts on, which at 400 questions is a
hundred of them rather than ten.

**The validator note was wrong and is corrected rather than acted on.** It
claimed `countQuestions` hard-excludes `rookie.ts`. It does not:
`validate-ledger.mjs:216` reads the `Banks:` line and excludes nothing, so
editing that line was the whole of the work. This is QUIZ-224's defect in a
second ledger, a note asserting something false about the tooling that reads it.

**`## Open gaps` now records the rookie tier as unqueried rather than out of
scope**, with the consequence stated: every claim this ledger holds was chosen
for a senior rung, so the entry-rung half of each category is a gap QUIZ-235 and
QUIZ-236 must cover deliberately.

The stale header was also corrected. It read two passes and 2026-08-23 while the
research log carried three rows.

**Discovered by:** planning E20 on 2026-09-10

At 400 questions, an out-of-scope entry tier is 100 questions that can never key
a claim or show a source. `agile` made this move for `team_member.ts`.

**Acceptance Criteria:**
- The `Banks:` line in `docs/research/practice/devops.md` names all four tier files
- The stale validator note about a hard-coded `rookie.ts` exclusion is corrected
  or deleted, which is QUIZ-224's defect in a second ledger
- `validate-ledger.mjs` and `validate-citation-wiring.mjs` are clean
- The rookie tier is removed from `## Open gaps` as an out-of-scope item and
  recorded there as unqueried instead

---

### QUIZ-232 · Move the team-practice claims from the DevOps ledger to agile
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-229

**Shipped:** 2026-09-10. Five claims moved: `devops-13` to `agile-66`, `-14` to
`-67`, `-15` to `-68`, `-16` to `-69`, and `-19` to `-70`. Seven sources moved
with them and were renumbered `[103]` to `[109]` in the agile ledger.

**The IDs stay and are never reused.** Each leaves a `retired` row in
`devops.md` naming its new home and the ADR 0003 reason, the same shape
`devops-07` left behind.

**Three references were cleared:** `staff.ts#7:key` on `devops-14`, and
`platform.ts#5:key` and `platform.ts#5:distractor` on `devops-19` and
`devops-16`. Generated citations fell from 1,669 to 1,667, which is those two
questions losing their Evidence panel. Both are on QUIZ-239's rewrite list.

**The budget moved as the epic said it would.** DevOps holds **12** keyable
claims, six `strong` and six `moderate`, against 16 before. The gate rises from
64 more claims to **68**.

Both ledgers validate. Domain 391 and server 319 passing. The ten new
`graded but no question covers it` warnings on `agile.md` are the five moved
claims plus five that already had none; agile is at L4 and this is the supply an
agile depth epic would spend.

**Discovered by:** grilling E20 on 2026-09-10

Agile holds an L4 ledger grading transformation success factors, management
support, company culture, team autonomy and psychological empowerment. DevOps
grades the same ground in `devops-13`, `-14`, `-15`, `-16` and `-19`. Under ADR
0003 the subject belongs to agile.

DevOps keeps `devops-03`, `-10`, `-11` and `-12`, which are about what blocks a
DevOps adoption specifically, and agile grades nothing of that shape.

**Acceptance Criteria:**
- The five claims are moved to `docs/research/practice/agile.md` with their
  sources, or declared out of scope in `devops.md` with agile named as the owner
- **The IDs are not reused.** A moved claim leaves a retired row behind, as
  `devops-07` did
- `staff.ts#7` keyed `devops-14` and `platform.ts#5` keyed `devops-19`. Both
  references are cleared, and both questions are on QUIZ-239's list
- `validate-ledger.mjs` is clean on both ledgers, and `npm run generate:citations`
  produces no unresolvable reference
- The keyable count drops from 16 to 12, and the gate rises from 64 more claims
  to 68. Recorded in the `Shipped:` note

---

### QUIZ-233 · Take the DevOps ledger to L3
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-231, QUIZ-232

**Shipped:** 2026-09-10. Two queries, eleven sources, **zero new claims**. The
ledger is at L3 and every `strong` and `moderate` claim now carries a boundary.

**The four bounded, and what each boundary actually says:**

- **`devops-01`** holds at the level of delivery outcomes and not uniformly.
  Klotins calls the CI/CD benefits "overstated in literature without considering
  the contextual and domain complexities rendering some benefits infeasible"
  [47], and Leppanen interviewed 15 companies of which **none** ran a fully
  automatic pipeline, several by choice [48].
- **`devops-08`** splits in half. Rubert followed one company for 12 months:
  product quality improved on customer-reported defects and satisfaction, and
  source-code quality did not move at all on bugs, vulnerabilities, smells,
  duplication or complexity [50]. "DevOps improves quality" is supported for
  what the customer receives and unsupported for what the repository holds.
- **`devops-10`** is `strong` by convergence across five countries and a decade,
  and the boundary is what it does not say: it lists what practitioners report
  blocking them, and no study ranks the barriers by measured effect.
- **`devops-11`** is a claim about the literature and not about practice. Nearly
  a hundred critical success factors exist because dozens of studies each name
  their own, and Luz reaches the opposite conclusion from the same ground [54].

**`devops-22` gains the bank boundary against software testing.** ADR 0003's
tie-break returns a tie on continuous integration, so the seam is now written
into the claim: build duration, breakage rate and pipeline cost are DevOps, and
what a red test inside the build tells you is software testing.

**This ticket measured no claims-a-pass rate, because it added no claims.** The
epic assumed the L3 pass would be a research pass. It was not: this area's L3
debt was four missing boundaries rather than a shortage of findings, and a
bounding pass produces boundaries. **The re-slice trigger moves to QUIZ-234**,
which is the first pass in this epic that enters claims.

**A finding the epic did not anticipate.** `devops-01` and `devops-08` are two
of the six `strong` claims, and bounding them turned both into questions about
where a benefit stops rather than whether it exists. That is better question
material than the unbounded versions, and it is the argument for L3 before
authoring rather than after.

**Line endings.** This file is stored LF and git converts the working copy to
CRLF, which broke a regex anchored on `$` mid-ticket. Every script in this epic
now reads with universal newlines and writes LF. The keying skill's invariant
says to detect the ending and never assume it; this is the third time it has
caught something.

**Discovered by:** planning E20 on 2026-09-10

L3 means every `strong` and `moderate` claim carries a boundary.

**Acceptance Criteria:**
- `devops-01` and `devops-02` carry a boundary. `devops-22` shows the speed and
  stability story failing at the CI-build level while it holds at the delivery
  level, and where that boundary sits is the single most useful thing left to
  learn in this area
- The boundary against `software_testing`'s CI claims is stated on `devops-22`,
  because ADR 0003's tie-break returns a tie there
- `validate-ledger.mjs` reports L3 with no ungraded or unbounded keyable claim
- **The ticket reports its measured keyable-claims-a-pass rate.** Below twelve,
  QUIZ-235, QUIZ-236 and QUIZ-237 are re-sliced, which this epic authorises in
  advance

---

### QUIZ-234 · Harvest the folklore the DevOps distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-233

**Shipped:** 2026-09-10. Two queries, six sources, **4 folklore claims and 4
keyable claims**. This ledger held zero folklore rows before today and now holds
the first four in its history.

**The four folklore rows**, each a belief a DevOps practitioner states as fact:

- **`devops-23`** infrastructure as code eliminates configuration drift. It does
  not. Terraform loses visibility of any change made through a console or a CLI
  [60], provider dependencies lag about nine months [59], and infrastructure
  files churn as hard as the code they provision [58].
- **`devops-24`** deploying more often makes a team more productive. Seven years
  of Facebook Android data say frequency does not by itself affect productivity
  or quality [19].
- **`devops-25`** adopting the tooling is what makes a team DevOps. Luz names
  this directly as the "existing wisdom" his grounded theory contradicts [54].
- **`devops-26`** infrastructure code is safe from the defects application code
  has, because it is declarative. 360 catalogued IaC bugs say otherwise, and
  QUIZ-236 will hold the measured version.

**The two the epic body proposed were handed to another bank and are recorded,
not queried.** That adopting Kubernetes improves delivery performance and that
microservices improve delivery speed both belong to system design under ADR
0003. That is why this ticket needed targets of its own.

**Four keyable claims arrived with them**, which the brief did not ask for and
which are entered rather than discarded: `devops-27` on what deployment
frequency actually causes, `devops-28` on infrastructure files churning and
coupling to tests, `devops-29` on provider dependencies lagging nine months, and
`devops-30` on delivery metrics used as KPIs producing gaming alongside real
improvement.

**The budget after this ticket:** 16 keyable claims of 30 rows. The gate of 80 is
**64 more**.

**The rate, and why it does not fire the re-slice yet.** This pass added 4
keyable claims from 2 queries, which is 2.0 a query. Six queries at that rate is
12, exactly the re-slice threshold. But a folklore harvest aims at belief and not
at findings, so its yield is not the rate the epic meant to measure. **QUIZ-236
is the first evidence-aimed pass and the trigger is evaluated there.**

**Discovered by:** planning E20 on 2026-09-10

This ledger holds **zero** folklore rows, and 360 new questions each want a
folklore distractor. Every distractor written before this lands is invented.

Do not manufacture a folklore row to fill a quota. Grading something `folklore`
on a shallow search is the failure that makes the whole ledger worthless.
`security` reached 9 of 40 and `system_design` 6 of 40, and both recorded the
shortfall in `## Open gaps` instead.

**Acceptance Criteria:**
- Candidate beliefs, aimed at what this bank's five lines actually cover: that a
  pipeline makes a release safer, that infrastructure as code removes drift, that
  a rollback is free, that trunk-based development suits every team, and that
  deployment frequency measures productivity
- The two candidates the ledger already names — that Kubernetes improves delivery
  performance, and that microservices improve delivery speed — now belong to
  system design under ADR 0003, and are recorded as such rather than queried here
- Every new row is graded, and a shortfall is recorded in `## Open gaps` rather
  than filled
- This ticket buys distractors and buys no budget, and the `Shipped:` note says so

---

### QUIZ-235 · Evidence for Release & Change Control
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-233

**Shipped:** 2026-09-10. Four queries, eighteen sources, **18 claims: 16 keyable
and 2 folklore**. Release & Change Control goes from **0 to 16** and clears the
gate exactly.

**QUIZ-228's probe was right about where the evidence lives, and it is not where
the category name points.** Canary and blue-green remain thin and mostly
practitioner assertion, and none of it was graded. What this category actually
rests on is release cadence and change risk, and both are measured well.

**The best question material in the bank is here, because the measured answer
contradicts the reason teams adopt the practice.** `devops-50`: rapid releases
deliver a fixed issue to users a median **54% more slowly**, about 57 days, and
98% of fixed issues had integration delayed by at least one release. Shipping
fixes faster is the stated motivation for adopting rapid releases and it is the
one benefit the data does not support. The benefits that survive are stability
and user feedback. That is `devops-51`, the folklore row it corrects.

**A second, subtler correction.** `devops-49`: shortening the cycle does not
raise the proportion of post-release bugs and does fix them faster, but users
meet those bugs **earlier in execution** — the program crashes sooner. Same
defect rate, worse first impression.

**The change-risk block gives the category a real top rung.** `devops-56` through
`devops-59`: risk is predictable from the change itself, a model finds 35% of
defect-inducing changes for 20% of the review effort, criteria are
developer-specific, and Meta landed 42% more change with 52% fewer outages by
gating on modelled risk rather than the calendar. `devops-60` is the folklore
that block corrects: that a code freeze is what protects a release.

**A pair kept in tension rather than resolved.** `devops-61` reports code review
coverage, participation and expertise associate with post-release defects.
`devops-62` is the replication that failed to reproduce it as a direct effect:
models without review predictors fit as well or better, and the path runs through
prior defects, module size and authorship. Both are entered, and a question
keying either must say which.

**`devops-21` was re-queried, as its own note asked, and stays `unsupported` —
but its gap is now specific.** Nobody has compared a change-approval board
against peer review or automated gating. What exists is the adjacent measurement
in `devops-59`, about freeze policy rather than boards. That is a better recorded
gap than the general silence it replaces.

**One claim carries its own warning into any question that keys it.**
`devops-53` reports a 7% higher bug reopening rate under rapid releases, and the
authors attach a caution: three attempts at the same question, made with
different degrees of knowledge about the release process, gave contradictory
answers. The number without the caution would be a false promise of precision.

**The budget after this ticket:** 50 keyable claims of 66 rows. The gate of 80 is
**30 more**, all of it in three categories: Integration & Build Pipelines needs
13, Branching, Merging & Feature Flags 12, and Adoption & Delivery Performance 9.
That is QUIZ-237, and at the measured 18 claims a pass it is two passes.

**Discovered by:** planning E20 on 2026-09-10

Opens at zero keyable claims. `devops-21` on change-approval boards is graded
`unsupported` because one query aimed at it returned nothing either way, and the
ledger flags it as the claim `staff.ts` would most naturally lean on.

QUIZ-228 has already established whether this line can reach the gate. This
ticket takes it there.

**Acceptance Criteria:**
- Canary release, blue-green deployment, rollback, progressive delivery and
  change governance each carry at least one graded claim
- `devops-21` is re-graded or its gap re-recorded with a differently-phrased query
- The line reaches 16 keyable claims under `claim-budget.mjs --target 80`, or the
  shortfall and its reason are recorded
- Every query is recorded verbatim

---

### QUIZ-236 · Evidence for Environments & Reproducibility
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-233

**Shipped:** 2026-09-10. Four queries, seventeen sources, **18 claims and all 18
keyable**. Environments & Reproducibility goes from **0 to 20** keyable claims,
counting `devops-28` and `devops-29` from the folklore pass. It is past the gate
of sixteen and it is the only category that is.

**The rate, which is this ticket's other job.** 18 keyable claims from 4 queries
is **4.5 a query and 18 a pass**, against E19's 25 and E16's late-pass seven.
That is comfortably above the twelve-a-pass floor, so **QUIZ-235 and QUIZ-237 are
not re-sliced.** The epic authorised the re-slice in advance and it does not
fire.

**The top rung of this category is now measured rather than asserted.** Solarin
sampled 2,000 repositories holding a Dockerfile: only 56% produced a buildable
image, and **2.7% of those were bitwise reproducible**. Fixing the infrastructure
configuration left 78.7% still non-reproducible, and the dominant causes are
developer-controlled — uncleaned caches, logs, documentation and floating
versions — not timestamps [73]. That is `devops-40`, and it is the measured
version of the folklore in `devops-26`.

**The entry rung is equally well served.** Cito finds missing version pinning is
the largest single source of container quality issues at 28.6%, and that a third
of Dockerfiles in a representative sample would not build [72]. Yin characterises
546 real misconfigurations and reports that between 21.7% and 57.3% of them
involve configuration **outside** the system being examined [78] — the fact a
junior engineer least expects and the one that makes "it works on my machine" a
subject rather than a joke.

**Two claims that bound the others, and both matter for authoring.** `devops-36`
reports that over 55% of infrastructure security smells involve data-flow
indirection and over 32% need a whole-project analysis, so every syntactic
detector result above it is a floor and not a count. `devops-43` reports that
experts prioritise a small fraction of catalogued smells, so a smell count treats
as equal what practitioners do not. A question that keys a prevalence figure
without one of these is promising precision the literature does not have.

**A disagreement left standing rather than resolved.** `devops-39` says missing
version pinning is the largest quality issue; `devops-42` says pinning operating
system packages is the named fix developers decline. Both are measured. The
question material is the tension, and any question keying either must state which
side it is asking about.

**Nothing here duplicates `system_design.md`.** Scaling, autoscaling and cloud
resource cost were checked and avoided, per ADR 0003.

**The budget after this ticket:** 34 keyable claims of 48 rows. The gate of 80 is
**46 more**, and it is now concentrated: Release & Change Control needs 16,
Integration & Build Pipelines 13, Branching, Merging & Feature Flags 12, and
Adoption & Delivery Performance 9.

**Discovered by:** planning E20 on 2026-09-10

Opens at zero keyable claims, and it is the line that absorbs 17 of the 27
questions that stay. The bank asserts a great deal here that the ledger cannot
support.

Stay on this side of ADR 0003's line: scaling, autoscaling and cloud resource
cost belong to system design.

**Acceptance Criteria:**
- Defects in provisioning code, configuration and container image smells,
  environment drift and reproducibility each carry at least one graded claim
- The line reaches 16 keyable claims, or the shortfall and its reason are recorded
- No claim entered here duplicates one in `system_design.md`
- Every query is recorded verbatim

---

### QUIZ-237 · Take the three stocked lines to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-235, QUIZ-236

**Shipped:** 2026-09-10. Three passes, three queries, thirty-three sources,
**37 claims: 34 keyable and 3 folklore**. All three categories reach 16.

**The exit fires.** `claim-budget.mjs --target 80` is satisfied: every category
holds at least sixteen keyable claims and the bank holds **84**.

| Category | Keyable claims |
|---|---|
| Integration & Build Pipelines | 16 |
| Branching, Merging & Feature Flags | 16 |
| Release & Change Control | 16 |
| Environments & Reproducibility | 20 |
| Adoption & Delivery Performance | 16 |

**The aim of 100 is not reached and does not need to be.** The epic states the
exit fires on the gate and never on the aim. The headroom is 84 claims against
400 questions, which is 4.76 a claim against a ceiling of 5. That is tighter than
E19 shipped at 4.46, so rounds 4 and 5 will have to aim by headroom rather than
by subject, exactly as QUIZ-244 already says.

**The strongest single finding in the whole epic is a negative one.**
`devops-81`: seven indicators for predicting merge conflicts were inferred from a
survey of 41 developers, then tested against 163 projects, 21,488 merge scenarios
and 49 million lines of code, and **none of them had any predictive power**. The
hypotheses came from practitioners and the data refused them. That is
`devops-82`, the folklore row it corrects.

**Two more folklore rows, both from the practices this bank is about.**
`devops-71`, that running a CI service means practising continuous integration —
60% of projects using one commit infrequently and 85% leave a broken build more
than four days. `devops-95`, that the value of a platform team is established
practice.

**The platform engineering result vindicates a decision the grilling session made
before the evidence existed.** E20 rejected Platform Engineering as a sixth line
because it held no measured evidence. `devops-94` now measures that: a multivocal
review of 88 sources found **2.3%** came from top-tier venues with platform
engineering as the primary topic, and academic work lags practice by two to three
years. `devops-96` records that scorecards, the main governance mechanism inside
these platforms, have no peer-reviewed evidence of effectiveness at all. The line
would have failed the gate exactly as ADR 0002 predicts.

**The source-quality caution QUIZ-228 asked for was applied and it bit.** The
platform-engineering search returned a large volume of zero-citation material in
journals that publish frameworks. None of it was graded. The two claims entered
from that subject are both claims about the state of the literature, sourced to
the one review that tiers its sources by provenance.

**Three passes rather than one, and no re-slice.** The measured rate held at 13,
12 and 9 keyable claims a pass, against a floor of twelve. The third pass fell
below it and it did not fire, because the ticket only needed nine more claims:
the rate matters when supply is uncertain, and by that point it was not.

**Next is QUIZ-238**, the L4 mapping pass. It will report 84 keyable claims of
which almost all carry no question, and that is the supply the five rounds spend.

**Discovered by:** planning E20 on 2026-09-10

Integration & Build Pipelines goes from 3 to 16, Branching, Merging & Feature
Flags from 4 to 16, and Adoption & Delivery Performance from 5 to 16.

**This ticket carries the epic's exit.**

**Acceptance Criteria:**
- `claim-budget.mjs --target 80` reports every category at or past 16, which is
  80 keyable claims in the bank. **This is the gate, and the exit fires on it**
- The aim of 100 is reported and is not a gate
- Every query is recorded verbatim

---

### QUIZ-238 · Map the DevOps ledger to the bank at L4
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-237

**Shipped:** 2026-09-10. A mapping pass, zero queries. The ledger is at **L4**.

**Every surviving reference matches its question's new category.** Eight
references across three files, checked one at a time:

| Reference | Question's category | Claim's category | |
|---|---|---|---|
| `sre.ts#3` | Integration & Build Pipelines | `devops-02` | matches |
| `sre.ts#6` | Branching, Merging & Feature Flags | `devops-17`, `-18` | matches |
| `sre.ts#7` | Integration & Build Pipelines | `devops-22` | matches |
| `platform.ts#3` | Adoption & Delivery Performance | `devops-10`, `-11`, `-12` | matches |
| `staff.ts#5` | Branching, Merging & Feature Flags | `devops-06`, `-20` | matches |

Nothing needed fixing, which is worth recording rather than passing over: the
vocabulary was drawn from the subject and the existing evidence had been keyed
from the subject, so they agreed without being made to.

**The two questions the ledger flagged for particular care both turned out to be
strays**, and both are on QUIZ-239's list rather than fixed here.
`platform.ts#2` asks about error-budget policy, which observability owns under
ADR 0003. `staff.ts#7` asks about platform-team value and keyed `devops-14`,
which QUIZ-232 moved to the agile ledger, so it now keys nothing. `platform.ts#5`
lost its reference the same way.

**`## Uncited by design` is deliberately not declared.** At L4 that section turns
on a warning for every question keying nothing, and 31 of 40 questions key
nothing today. They are not uncited by design; they are uncited because the bank
has not been authored yet. Declaring the section now would assert something
false, and E19 declared it only at the end for three genuinely deliberate cases.

**The validator reports 76 warnings that a keyable claim carries no question.**
That is the supply the five authoring rounds spend, and it is the expected state
at L4 mid-epic. 84 keyable claims against 400 questions is 4.76 a claim.

Generated citations hold at 1,667 with five DevOps questions cited. Domain 391
and server 319 passing.

**Discovered by:** planning E20 on 2026-09-10

A mapping pass and not a research pass. Zero queries.

**Acceptance Criteria:**
- Every remaining `Questions` reference is read against its question's new
  category, and a mismatch is fixed rather than accepted
- `platform.ts#2` on error-budget policy and `staff.ts#7` on platform-team value
  are read with particular care. The ledger flags both as asserting practice
  claims after the 2026-08-23 sharpening pass, and both are on QUIZ-239's list
- Any question that keys nothing on purpose is declared under
  `## Uncited by design`
- `validate-ledger.mjs` reports L4. A warning that a keyable claim carries no
  question is expected here: those claims are the supply the five rounds spend

---

### QUIZ-239 · Rewrite the thirteen DevOps questions that belong to another bank
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-226, QUIZ-232, QUIZ-238

**Shipped:** 2026-09-10. **Fourteen questions rewritten in place, none deleted.**
The bank still holds exactly 40 questions, 10 a tier, and every question sits at
the index it sat at before.

**Fourteen, not thirteen.** `staff.ts#7` joined the list. It asks about
platform-team value, which is DevOps's own subject, but it keyed `devops-14` and
QUIZ-232 moved that claim to the agile ledger, so it was left keying nothing. It
is now keyed to `devops-94`, which measures how little evidence platform
engineering actually has, with the folklore row `devops-95` as its distractor.

**The grid, measured by `bank-grid.mjs`:**

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 2 | 3 | 2 | 1 | 8 |
| Branching, Merging & Feature Flags | **0** | 2 | 1 | 2 | 5 |
| Release & Change Control | 1 | 1 | 2 | 2 | 6 |
| Environments & Reproducibility | 6 | 4 | 4 | 3 | 17 |
| Adoption & Delivery Performance | 1 | **0** | 1 | 2 | 4 |

**Empty cells fall from seven to two and the floor rises from 2 to 4.** The two
remaining holes are Branching in the rookie tier and Adoption in the SRE tier,
and QUIZ-240 fills them alongside the no-empty-cell guard.

**Cited questions go from 5 to 19**, and eight of the fourteen rewrites key a
folklore distractor, which this bank could not do at all before QUIZ-234.

---

**This ticket found a defect bigger than the one it was guarding against, and it
is filed as QUIZ-247.**

The append-only diff came back **0 entries removed, 16 added** — the positional
rule held. But two of the fourteen rewrites produced no citation at all, and the
reason was not positional.

`generate-citations.mjs` keys the generated file by stem alone in a single global
namespace. It fails when two questions **inside one area** share a stem, and it
does not look across areas. Where two banks share a stem, the last area written
wins and the other's citations are discarded in silence.

**It was live and it was running the wrong way.** Before this ticket, two
**system design** questions were displaying **DevOps** evidence:
`What does the evidence favour?` resolved to `devops-06` and `devops-20`, and
`What does the evidence report?` to `devops-02`. Rewording six DevOps stems
returned both keys to `system_design-02` and `system_design-94`. Those are the
two changed entries in the diff, and they are a repair rather than a regression.

Measured across the whole project: **49 stems are shared by two or more banks and
47 of them are cited.** `What should you conclude?` is owned by four banks and
resolves to one. **DevOps now holds zero cross-bank collisions**; the other banks
are QUIZ-247's job.

The generator's own within-area check is what caught the first half of this: it
refused `staff.ts#3` and `staff.ts#5` sharing "What does the evidence favour?"
during this ticket, which is the guard working exactly as intended and the reason
to give it the cross-area half.

---

**Gates.** `answer-length-stats.mjs` flags 2 of 40, both pre-existing and owned by
QUIZ-246; the two it flagged in `staff.ts` are gone because those questions were
rewritten, and one flag this ticket introduced in `platform.ts#2` was fixed here
by lengthening its wrong answers rather than shortening the key.
`question-friction.mjs` flags 0 of 40. All 40 stems are unique. Domain 391 and
server 319 passing. The floor guard is ratcheted to 4.

**Discovered by:** grilling E20 on 2026-09-10

Thirteen of forty questions ask about a subject another bank owns under ADR 0003:
five observability, five system design, one agile, and two that no ledger grades
at all. They were written before either bank was converted.

**Rewrite in place. Delete nothing.** A deletion moves every question below it up
one index, and this bank carries 12 positional citation references across three
files. That is QUIZ-226's defect arriving by the other door, and it would fire on
all three files at once.

**Acceptance Criteria:**
- All thirteen are rewritten onto the four thin lines, each keying a claim the
  ledger now holds at L4
- The bank still holds exactly 40 questions, 10 a tier, and every question sits
  at the index it sat at before
- The per-category floor in `domain/tests/devops-bank.test.ts` is ratcheted to
  what this ticket achieved
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area devops --dry-run` is diffed against the previous
  run, and no existing entry changed
- The `Shipped:` note records which bank each of the thirteen went to, so the
  boundary is auditable later

---

### QUIZ-240 · Grow the DevOps bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-230, QUIZ-239

**Shipped:** 2026-09-10. **72 questions appended, 18 a tier, taking the bank from
40 to 112.**

**The grid, measured by `bank-grid.mjs`:**

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 5 | 6 | 6 | 5 | 22 |
| Branching, Merging & Feature Flags | 5 | 6 | 6 | 6 | 23 |
| Release & Change Control | 5 | 5 | 6 | 6 | 22 |
| Environments & Reproducibility | 7 | 6 | 6 | 5 | 24 |
| Adoption & Delivery Performance | 6 | 5 | 4 | 6 | 21 |

**Zero empty cells of twenty**, floor **21**, tier spread 1.00x. Every category
is past ten answerable questions, so both of QUIZ-241's conditions are met.

**The no-empty-cell guard ships in this diff**, as QUIZ-230 said it would, and
the floor is ratcheted from 4 to 21.

**Cited questions go from 19 to 88.** 69 new key references and 5 folklore
distractors were added to the ledger.

**The append-only rule held.** `generate-citations.mjs --dry-run` diffed against
the round baseline: **0 entries removed, 87 added.** The two entries that changed
are QUIZ-239's repair returning two stems to system design, not a positional
shift.

**Two questions were deliberately left uncited, and the hand read is why.**
`staff.ts#14` on the cost of skipping predicted-safe builds, and `staff.ts#19` on
whether the literature compares a change board against automated gating. Both had
been keyed during authoring, and reading each key against its claim showed the
answer did not rest on it: `devops-80` names selective build execution as a
technique without measuring its trade, and `devops-59` measures freeze policy
rather than the absence of a board comparison. Keying either would have promised
evidence the claim does not carry, so both keys were removed. `staff.ts#26` was
never keyed, because its subject is `devops-03` and a `contested` claim may not
key an answer.

**Three stems had to be reworded before the generator would accept them.** One
was an internal duplicate the generator caught itself. Two collided with other
banks and were found by the check QUIZ-247 exists to automate. The bank now holds
112 unique stems with **zero collisions inside it and zero against any other
bank**, which is a property no other bank in this project currently has.

**Gates.** `answer-length-stats.mjs` flags 0 of 112, after fourteen fixes during
authoring — every one made by adjusting wrong answers, except two where the key
was an abbreviation and the fuller form was equally accurate.
`question-friction.mjs` flags 0 of 112. Domain 392 and server 319 passing.

**A note on `claim-budget.mjs` for the next round.** It now reports per category,
and it attributes a claim to a category through the questions that key it, not
through the claim itself. Environments & Reproducibility therefore shows 7 claims
rather than the 20 it holds: only seven of them have a question yet. That number
rises as the rounds spend the supply, and it is not a shortfall.

**Discovered by:** planning E20 on 2026-09-10

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
remaining empty cells, and it must take every line past ten answerable questions
so QUIZ-241 can run.

**Acceptance Criteria:**
- The bank holds about 112 questions and the tiers stay within a tenth
- No category-by-tier cell is empty, and **the no-empty-cell guard ships in this
  same diff**
- Every category holds more than ten questions
- The per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area devops --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-241 · Offer DevOps topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-240

**Shipped:** 2026-09-10. `topicsPickable: true` on the DevOps quiz definition,
and `'devops'` has left `UNDER_CONVERSION`, which returns that list to its
resting state of empty.

**Both conditions were met by round 1 and both were measured, not assumed.**
`bank-grid.mjs` reports 0 empty cells of 20 and a per-category floor of 21, so
every category holds well past the ten answerable questions QUIZ-158 requires
before it will offer a topic. The picker comes on at round 1, as it did for
architecture and observability, rather than waiting for 400.

**No component work was needed.** The picker has been one component shared by
`GameLobby.vue` and `RoleTrack.vue` since QUIZ-162, so declaring the categories
and flipping the flag is the whole of it. That is the finding the skill predicts
and it held.

Server 319, domain 392 and frontend 795 passing. The `drafted-topics` guard
passes with an empty `UNDER_CONVERSION`, which is the assertion that pickable
banks are exactly the categorised banks.

**Filed from this ticket: QUIZ-248.** `validate-quiz.mjs` reports FAIL for
DevOps, and it reports the same FAIL for code quality and observability. It
expects four tier files and exactly forty questions, so it fails every bank a
depth epic has grown, counting the categories file as a fifth tier. E18 and E19
both shipped past it. A gate that is red when everything is right is a gate
nobody runs.

**Discovered by:** planning E20 on 2026-09-10

Two conditions, both measurable with `bank-grid.mjs`: every category past ten
answerable questions, so QUIZ-158 does not strike it out immediately, and no
empty cell. Architecture met both after round 1, which is why its picker came on
at round 1 and not at round 5.

**Acceptance Criteria:**
- `frontend/src/quizzes/devops/devops-quiz.definition.ts` sets `topicsPickable: true`
- `'devops'` leaves `UNDER_CONVERSION`
- A ten-question sitting drafted from two topics draws only from those two
- The picker is one component shared by `GameLobby.vue` and `RoleTrack.vue` since
  QUIZ-162, so component work here is a finding and not an expectation

---

### QUIZ-242 · Grow the DevOps bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-240

**Shipped:** 2026-09-10. **72 questions appended, 18 a tier, taking the bank from
112 to 184.** Zero empty cells of twenty, per-category floor ratcheted from 21 to
**35**, tier spread 1.00x.

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 9 | 10 | 10 | 8 | 37 |
| Branching, Merging & Feature Flags | 8 | 10 | 10 | 10 | 38 |
| Release & Change Control | 9 | 8 | 10 | 10 | 37 |
| Environments & Reproducibility | 10 | 9 | 10 | 8 | 37 |
| Adoption & Delivery Performance | 10 | 9 | 6 | 10 | 35 |

**Cited questions go from 88 to 157**, on 69 new key references and 4 folklore
distractors. The append-only diff holds at **0 entries removed**.

**Four questions were deliberately left uncited.** Two rest on subjects no claim
covers: naming configuration drift, which is definitional, and the trade between
grouping commits and skipping predicted-safe builds, which this ledger does not
hold. Two rest on `devops-03`, which is `contested` and may not key an answer.
Round 1 left two uncited for the same reasons, and both counts are recorded
rather than papered over.

**A scripted stem repair went wrong mid-round and is worth recording.** Fifteen
stems needed rewording for collisions. The first attempt indexed questions by
counting split segments and was off by one, so it overwrote fifteen *neighbouring*
stems, eleven of them on round-1 questions that were already correct. The damage
was visible immediately, because each replacement stem then appeared twice and
the duplicate check reported it.

The repair was to restore each overwritten stem by anchoring on its `setup`,
which is unique, rather than on a position. **Anchor a scripted edit on content,
never on a count** is the lesson, and it is the same lesson the citation
references teach: a positional index is the fragile thing in this bank.

**Nothing was lost.** The citation diff against the round baseline reports 0
entries removed, the cited-question counts per file match what round 1 left, and
every restored question was read back against its own key.

**Gates.** `answer-length-stats.mjs` flags 0 of 184 after thirteen fixes during
authoring. `question-friction.mjs` flags 0 of 184. All 184 stems are unique
inside the bank and against every other bank. Domain 392 and server 319 passing.

**Discovered by:** planning E20 on 2026-09-10

About 72 questions, to a bank of about 184. Raise the floor.

Hand-read every option against its stem, keep every stem unique, check answer
form with `answer-length-stats.mjs`, and **append, never insert**, diffing the
generated citations against the previous run.

---

### QUIZ-243 · Grow the DevOps bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-242

**Shipped:** 2026-09-10. **72 questions appended, 18 a tier, taking the bank from
184 to 256.** Zero empty cells of twenty, per-category floor ratcheted from 35 to
**48**, tier spread 1.00x. Cited questions go from 157 to **220**, on 63 new key
references and 5 folklore distractors. The append-only diff holds at **0 entries
removed**.

**This is the round where the claim ceiling bit, and the epic's second rung was
taken.** Five claims went past five keyed questions, so
`## Claim ceilings` now exists in the ledger and names the findings each of them
holds:

| Claim | Ceiling | Distinct findings |
|---|---|---|
| `devops-97` | 8 | The proliferation of metrics, and the absence of agreed definitions |
| `devops-67` | 7 | Repeated failed commands, caching, the 40% misuse rate, and the queueing effect |
| `devops-59` | 6 | Change volume admitted, outages reduced, proportion gated |
| `devops-84` | 6 | The branch asymmetry, branch duration, developer overlap |
| `devops-94` | 6 | The 2.3% share, the two-to-three-year lag, who produced the instruments |

**Rung one was not needed and rung three is untouched.** The epic's order is
another research pass, then declared facets, then the pre-authorised ratio of
5.3. A research pass would have been the wrong answer here: the ledger holds 84
keyable claims and **45 of them carry two questions or fewer**, so this was a
distribution problem and not a supply one. The ratio of 5.3 stays unspent.

**QUIZ-244 now has a specific job.** 220 keyed questions across 84 claims is 2.6
each, against a ceiling of five and 144 questions still to write. Aiming by
subject would push the popular claims past their declared ceilings while 45
claims sit at two or fewer. Round 4 aims by headroom, as the epic already says,
and round 5 finishes on whatever is left.

**Nine questions in this round are deliberately uncited.** Five are entry-rung
definitions where no finding speaks to the answer: what a pipeline changes, what
version control gives a build, when version control reports a conflict, what a
rollback restores, and what a container uses from its host. Two more are the same
shape in the SRE tier. One rests on a recorded coverage gap and one on
`devops-03`, which is contested.

**Gates.** `answer-length-stats.mjs` flags 0 of 256 after sixteen fixes during
authoring. `question-friction.mjs` flags 0 of 256. All 256 stems unique inside
the bank and against every other bank, after two rewordings.

**One authoring slip, caught by the compiler.** A scripted stem reword consumed
the trailing comma after the `question` field, and `tsc` reported it as a missing
comma on the following line before any test ran. It is recorded because the fix
in QUIZ-242 for the same class of scripting error did not cover this one: that
lesson was about anchoring on content, and this one is about restoring
punctuation the slice removed.

**Discovered by:** planning E20 on 2026-09-10

About 72 questions, to a bank of about 256. Raise the floor. Same four checks.

---

### QUIZ-244 · Grow the DevOps bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-243

**Shipped:** 2026-09-10. **72 questions appended, 18 a tier, taking the bank from
256 to 328.** Zero empty cells of twenty, per-category floor ratcheted from 48 to
**63**, tier spread 1.00x. The append-only diff holds at **0 entries removed**.

**This round was aimed by headroom rather than by subject, and it worked.**
QUIZ-243 left 45 keyable claims carrying two questions or fewer while five sat
at their declared ceilings. Every one of this round's 72 keys landed on a claim
in that under-used set.

| | After round 3 | After round 4 |
|---|---|---|
| Keyed questions | 220 | **292** |
| Claims with two questions or fewer | 45 | **10** |
| Claims past the default ceiling | 5, all declared | **5, unchanged** |

**No claim went past its ceiling and none needed a new declaration.** The five
declared in QUIZ-243 were closed to this round and stayed closed. That is the
whole point of aiming by headroom: the distribution flattened without spending
the pre-authorised ratio of 5.3, which remains untouched.

**Every question in this round is keyed.** The uncited count stays at fifteen,
all of them from earlier rounds: entry-rung definitions, two subjects no claim
covers, and two resting on `devops-03`, which is contested.

**Cited questions go from 220 to 292**, on 72 key references and 4 folklore
distractors.

**Gates.** `answer-length-stats.mjs` flags 0 of 328 after nine fixes during
authoring. `question-friction.mjs` flags 0 of 328. All 328 stems are unique
inside the bank and against every other bank, after four rewordings — two
internal and two against other banks, which is the QUIZ-247 check run by hand
again.

**What round 5 has left.** 72 questions and 10 claims still carrying two or
fewer. The arithmetic is comfortable: 292 keyed against 84 claims is 3.5 each,
and 400 questions with fifteen uncited is 385 keyed, which is 4.58 a claim
against a ceiling of five plus the five declared exceptions. E19 shipped at 4.46
and this lands close to it without the ratio being spent.

**Discovered by:** planning E20 on 2026-09-10

About 72 questions, to a bank of about 328. Raise the floor. Same four checks.

**Aim this round by headroom rather than by subject**, as QUIZ-221 did: draw on
claims carrying three questions or fewer, and avoid the claims already at five.

---

### QUIZ-245 · Grow the DevOps bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-244

**Shipped:** 2026-09-10. **72 questions appended, taking the bank to 400.** Every
category holds exactly 80 and every tier exactly 100.

| | rookie | sre | platform | staff | total |
|---|---|---|---|---|---|
| Integration & Build Pipelines | 20 | 21 | 20 | 19 | **80** |
| Branching, Merging & Feature Flags | 19 | 20 | 20 | 21 | **80** |
| Release & Change Control | 19 | 20 | 20 | 21 | **80** |
| Environments & Reproducibility | 20 | 19 | 20 | 21 | **80** |
| Adoption & Delivery Performance | 22 | 20 | 20 | 18 | **80** |

**0 empty cells of 20, per-category floor 80, tier spread 1.00x.** The ledger is
clean at L4 with no claim past its ceiling. The append-only diff holds at **0
entries removed** across all five rounds.

**352 keyed references over 84 keyable claims is 4.19 a claim**, against a
ceiling of five plus five declared exceptions. E19 shipped at 4.46. **The
pre-authorised ratio of 5.3 was never spent**, and neither was rung one: no extra
research pass was needed after QUIZ-237.

**This ticket ends with 48 questions declared uncited by design, and that is the
number worth arguing about.** Code quality declared three. The gap is not
carelessness and it is not one cause:

- **Thirty-one are entry-rung vocabulary** inherited from the bank's original
  forty and written in this epic's own entry tier. What a container packages,
  what a region contains, what version control gives a build. No finding speaks
  to what a word means.
- **Nine rest on something this ledger refuses to assert.** Five sit on the
  `devops-21` coverage gap and four on `devops-03`, which is `contested`. A
  question whose honest answer is that the evidence does not settle it must not
  key a claim implying it does.
- **Two have no claim at all**, on grouping commits against skipping
  predicted-safe builds.
- **Six were refused a key in this round rather than mis-keyed**, because their
  claim had reached its ceiling.

**Four keys were placed and then removed by the hand read, and that is the part
worth keeping.** A headroom-aware assigner filled `rookie#91` with `devops-66`,
`platform#86` with `devops-89`, `platform#100` with `devops-98` and `staff#89`
with `devops-90`. Every one passed the validator, the ceiling check and the
build. Reading each key against its own claim showed that none of the four
answers rested on the claim it now named. **The gates measure shape, ceilings and
resolution. Nothing measures whether the citation is true, and nothing can.**
That is QUIZ-068's lesson, arriving through a different door.

**Gates.** `answer-length-stats.mjs` flags 0 of 400. `question-friction.mjs`
flags 0 of 400. All 400 stems are unique inside the bank and against every other
bank in the project, which no other bank can currently say. Domain 392, server
319 and frontend 795 passing.

**This ticket closes E20.** `bank-grid.mjs` reports 400 questions, five declared
categories, 0 of 20 empty cells, a per-category floor of 80 and a tier spread of
1.00x. `validate-ledger.mjs` is clean at L4.

**Discovered by:** planning E20 on 2026-09-10

About 72 questions, to a bank of 400 and 100 a tier. Raise the floor to 80. Same
four checks.

**This ticket closes E20.** The epic is done when `bank-grid.mjs` reports 400
questions, five declared categories, 0 of 20 empty cells, a per-category floor of
80 and a tier spread at or under 1.10x, and when `validate-ledger.mjs` is clean
at L4 with no keyable claim left uncovered.

---

## E21 — Agile Bank Depth

E16 took Software Testing from 121 questions to 400. E17, E18, E19 and E20 ran
the same arc on architecture, observability, code quality and DevOps, and E20
finished on 2026-09-10. This epic runs it a sixth time, on
`domain/src/agile_questions/`.

E21 follows `.claude/skills/converting-a-bank-to-categories/` for the order, the
guard timing and the round size, and
`.claude/skills/keying-a-bank-to-its-ledger/` for the research and the citation
wiring.

Measured on 2026-09-11, before any change:

| | DevOps at E20 | Agile today |
|---|---|---|
| Questions | 40 | **40** |
| Tiers | 10/10/10/10 | **10/10/10/10** |
| Categories | fourteen free tags, picker off | **thirteen free first tags, picker off** |
| Ledger maturity | L2, two passes | **L4, four passes** |
| Keyable claims | 12 | **60** |
| Claims in the thinnest line | 0 | **6** |
| Folklore claims | 0 | **1** |
| Questions owned by another bank | 13 | **4** |
| Citations enabled | yes | **yes**, 27 references over 22 claims |

The tier order is team_member, scrum_master, agile_coach, enterprise_coach,
which is the order `AgileQuestioner` passes to `TieredQuestioner` as easy,
medium, hard and extreme. The ledger's `Banks:` line already names all four
files, so nothing of the kind QUIZ-231 did applies here.

**Agile goes before Security.** `NOW.md` named Security as the next conversion
because its ledger sits at L2. Agile's ledger sits at L4 with 60 keyable claims,
and the gate is 37 claims away against the 68 DevOps needed. It is the readiest
bank the project holds, and E21 is the epic before Security rather than instead
of it.

**This epic owes no tooling.** The four scripts under `.claude/skills/*/scripts/`
take a bank directory or a ledger path. `agile` is already in `ENABLED_AREAS` at
`scripts/generate-citations.mjs:36`.

**400 is fixed, and so is six.** A shortfall is answered with another research
pass, then with declared facets under `## Claim ceilings`, then with the
pre-authorised ratio of 5.3 that E19 named and E20 never spent. Never with a
smaller bank.

---

### The boundary with the other banks

ADR 0003 applies: when two banks want one subject, it belongs to the bank whose
ledger already grades its claims. Every neighbouring `*-categories.ts` was read
before the lines below were drawn.

| Subject | Goes to | On the count |
|---|---|---|
| DORA metrics, deployment frequency, lead time for changes | **devops** | Adoption & Delivery Performance holds them at 400-question depth against 0 graded here |
| Team structure mirroring system architecture, Conway's Law | **agile** | `agile-44` to `-47` against 0 in the system design ledger |
| Psychological safety, autonomy, norm clarity | **agile** | `agile-66` to `-70`, moved in from DevOps by QUIZ-232 |

The DevOps seam is symmetric. QUIZ-232 moved five team-practice claims from
`devops.md` into this ledger, and QUIZ-252 sends the four DORA questions the
other way by rewriting them in place. `## Open gaps` in `agile.md` named those
four on 2026-08-24, before ADR 0003 existed.

Conway's Law stays here but is not a line. Four claims cannot reach a gate of
sixteen, and the subject is a team-structure question, so it sits inside Teams,
Autonomy & Safety.

### The vocabulary

Six lines, cut by what a team does: estimates, reflects, limits work, scales,
organises itself, and asks whether any of it worked. Each line passes all three
tests in `CONTEXT.md`.

| Category | Entry rung | Top rung | Keyable claims today |
|---|---|---|---|
| Estimation & Planning | what is a story point? | planning poker beats the mechanical average and not the expert | **6** |
| Retrospectives & Improvement | what is a retrospective for? | a retrospective without data reflects opinion and not reality | **7** |
| Flow & Work-in-Progress | what does a WIP limit do? | WIP correlates with productivity, against the Kanban claim | **7** |
| Scaling & Transformation | what is SAFe? | the choice of scaling framework barely matters to team effectiveness | **14** |
| Teams, Autonomy & Safety | what makes a Scrum team effective? | learning behaviour mediates safety and performance | **15** |
| Outcomes & Method Effect | what does agile claim to deliver? | agile moves two of five success dimensions | **10** |

`agile-17`, `-18`, `-19`, `-22`, `-60` and `-61` sit in Estimation & Planning.
`-24` to `-28`, `-30` and `-59` sit in Retrospectives & Improvement. `-31` to
`-36` and `-62` sit in Flow & Work-in-Progress. `-11`, `-37` to `-43`, `-53`,
`-54`, `-56`, `-57`, `-58` and `-63` sit in Scaling & Transformation. `-12` to
`-16`, `-44` to `-47`, `-49`, `-51` and `-67` to `-70` sit in Teams, Autonomy &
Safety. `-01` to `-08`, `-64` and `-65` sit in Outcomes & Method Effect.
`-20`, `-21`, `-23` and `-66` are `contested` and may not be keyed. `-09`,
`-10`, `-29`, `-48` and `-50` are `unsupported`.

**Six, not five, because the claims fall into six clusters.** Merging Outcomes
into Scaling puts "does agile work" beside "how to scale it", which fails the
one-subject test. Merging Retrospectives into Teams puts a 22-claim line beside a
6-claim line, which makes the floor impossible to ratchet. Observability shipped
six and the tooling reads the count from the file.

**Scrum was rejected as a line.** It is the most common tag today at eleven
questions, and a named method is a ceremony and not a subject. E19 rejected the
same cut. Its questions distribute into Estimation, Retrospectives and Teams.

**Scaling as a bare name was rejected.** System design already declares Scaling
& Resource Cost, and two lines with the same first word in two pickers is the
confusion ADR 0003 exists to prevent.

**Delivery performance was rejected.** DevOps owns it.

### The grid, before anything changes

`bank-grid.mjs` reads the first tag and reports thirteen of them, 28 empty
cells of 52 and a floor of 1. That grid measures the tags and not the lines.
QUIZ-249 records the grid measured against the six lines after the retag, and it
is that grid the guards and the rounds are sized against.

### No probe pass

The skill's step 1 sends a bank to a probe first when its claims sit in fewer
than half the candidate lines. Here the thinnest line holds six and every subject
has been queried across four passes. The order is the skill's default: retag
first, so `claim-budget.mjs` reports per line and aims the research.

### The claim budget

400 over six categories is 67 each. `claim-budget.mjs` computes
`ceil(target / 5)`, so `--target 67` gives 14 and `--target 80` gives 16. **The
gate is 16**, the same as every earlier epic, so the five depth epics stay
comparable and every line carries headroom.

| | Flag | Claims a category | Job |
|---|---|---|---|
| The gate | `--target 80` | 16 | QUIZ-257 cannot pass below it |
| The aim | `--target 96` | 20 | what a pass is trying to reach |

The gate is **37 more** claims: 10 for Estimation, 9 for Retrospectives, 9 for
Flow, 6 for Outcomes, 2 for Scaling, 1 for Teams. **Folklore buys no budget:**
`folklore`, `contested` and `unsupported` rows may never key an answer.

**The ledger holds one folklore row against a rubric of one folklore distractor
a question.** `## Open gaps` names the candidates: that story points convert to
hours, that velocity is comparable across teams, and four more with measurements
already against them. QUIZ-253 harvests them.

**Every research ticket reports its measured claims-a-pass rate.** E20's L3
pass ran about 20 a pass. **Below twelve claims a pass, QUIZ-254 to QUIZ-257
are re-sliced into more tickets.** That re-slice is authorised here.

**The ledger stays at L4.** There is no rung above it, so each pass is recorded
under `### Queries already run` with its date and its yield.

**The exit fires on the gate and never on the aim.**

**Zero uncited stays the rule, decided 2026-09-15.** The ledger says the
definitional part of security may never enter it, and E22 finished at zero
uncited by design, so every one of the 400 questions keys a claim, the entry
tier included. At E22's 3.6 questions a claim that is 111 claims, so the aim of
120 is the working number and the gate of 96 is the floor. A line that cannot
reach 20 declares facets under `## Claim ceilings`, as E22 did for Indexes &
Query Plans, and never asks a definitional question.

### When a guard ships

The tiers are level at 10/10/10/10, so the balance guard is true the day the
retag lands. The per-category floor lands at whatever QUIZ-249 measures, and it
is ratcheted by QUIZ-252 before any round runs. No-empty-cell is false and ships
inside QUIZ-259.

### Append, never insert — and never delete

QUIZ-226 and QUIZ-247 are both still open. A ledger reference is a positional
index, and moving a question above one slides every later reference in that
file onto the wrong stem, with no error and no red test. This bank carries 27
references across all four files, eight of them in `team_member.ts`.

So every round appends to the end of each tier array, QUIZ-252 rewrites in place
and deletes nothing, and every ticket re-runs
`node scripts/generate-citations.mjs --area agile --dry-run` and diffs the
generated file against the previous run. Any change to an existing entry is a
shift, and the ticket stops.

### The rounds

Five rounds of 72, over 24 cells. This is E20's ladder with one more line, so
each round adds about three a cell instead of 3.6.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3 |
| Round 2 | ~184 | ~46 | ~3 |
| Round 3 | ~256 | ~64 | ~3 |
| Round 4 | ~328 | ~82 | ~3 |
| Round 5 | 400 | 100 | ~3 |

Authoring is sliced by round, never by tier and never by category, for the
reasons E20 records.

**Every round hand-reads every option against its stem.** Nothing verifies that
the key is the true answer, and nothing can.

**Every round keeps every stem unique.** The generator resolves a reference by
stem text.

**Check answer form with `answer-length-stats.mjs`**, not `short-form-stats.mjs`.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-249 · Group the agile bank into six categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-11. `agile-categories.ts` declares the six, the questioner
exposes them, and all forty questions carry the category first and a free tag
second. `'agile'` is in `UNDER_CONVERSION`. Domain 392 and server 319 passing.
The citation dry run is unchanged at 23 questions cited.

**The grid, measured by `bank-grid.mjs`:**

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 3 | 4 | 3 | 1 | 11 |
| Retrospectives & Improvement | 1 | 1 | 1 | **0** | 3 |
| Flow & Work-in-Progress | **0** | 2 | 3 | **0** | 5 |
| Scaling & Transformation | **0** | **0** | **0** | 6 | 6 |
| Teams, Autonomy & Safety | 4 | **0** | 2 | 1 | 7 |
| Outcomes & Method Effect | 2 | 3 | 1 | 2 | 8 |

**Seven empty cells of 24, a per-category floor of 3, tier spread 1.00x.** No
line is below two, so the redraw trigger did not fire. Scaling & Transformation
holds all six of its questions in `enterprise_coach.ts`, which is why the tier
clause was dropped from the trigger before this ran.

The four DORA questions sit provisionally in Flow (`agile_coach.ts#1`, `#2`) and
Outcomes (`scrum_master.ts#4`, `agile_coach.ts#7`) until QUIZ-252 rewrites
them.

**Discovered by:** planning E21 on 2026-09-11

Declare the vocabulary above in `domain/src/agile_questions/agile-categories.ts`
and retag all forty questions to exactly two tags, the category first. Position
is the contract: `claim-budget.mjs` and the topic picker both read `tags[0]`.

The four DORA questions owned by DevOps are tagged provisionally into the
nearest line and rewritten by QUIZ-252. A retag is mechanical and a rewrite is
not, so they are separate tickets.

`topicsPickable` stays off. QUIZ-260 turns it on after round 1.

**Acceptance Criteria:**
- `agile-categories.ts` declares the six lines, with the rejected candidates
  recorded in its file comment
- `AgileQuestioner` exposes `readonly categories`
- Every question in the four tier files carries exactly two tags, the category
  first
- `'agile'` is added to `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- The dist build is rebuilt, and domain and server tests pass
- The grid measured by `bank-grid.mjs` is recorded in this ticket, with the
  empty-cell count and the per-category floor
- **If any line holds fewer than two questions after the retag, the retag stops
  and the vocabulary is redrawn before QUIZ-251 ships.** A one-question line was
  drawn from the ledger and not from the bank. A clause on tier emptiness was
  drafted and dropped on 2026-09-11: it fired on Scaling & Transformation, the
  richest line at 14 claims, because every scaling question was authored into
  `enterprise_coach.ts`. It measured authoring history and not the subject
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed

---

### QUIZ-250 · Six agile answers are guessable from their length
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-11. `answer-length-stats.mjs` flags **0 of 40** across all
four tier files. Five were fixed in `00324db` by lengthening or shortening the
wrong answers and touching no key. `enterprise_coach.ts#1` went the other way:
the key "Visibility" is one word and the finding, so the wrong answers became
one word each. `agile_coach.ts#2` was rewritten wholesale by QUIZ-252 and lost
its tell there.

**Discovered by:** planning E21 on 2026-09-11

`answer-length-stats.mjs` flags six of forty keyed answers: `team_member.ts`
Q6 and Q9, `scrum_master.ts` Q7, `agile_coach.ts` Q2, and `enterprise_coach.ts`
Q1 and Q4. In five of them the key is three words against two-word distractors,
and in `enterprise_coach.ts#1` the key is one word against two. This is
QUIZ-246's defect in a second bank.

`agile_coach.ts#2` is also on QUIZ-252's DORA list, so it is rewritten
there and recorded here, as QUIZ-246 did with `staff.ts#7`. The other five are
this ticket's alone.

**Acceptance Criteria:**
- `answer-length-stats.mjs` flags zero questions in all four tier files
- Wrong answers are lengthened or shortened to match. **Never shorten the key at
  the cost of accuracy**, and never pad it, which is the rule QUIZ-246 states
- Every fix is in place, so no citation reference moves
- Re-run in every authoring round, and treat a new flag as a defect in that round

---

### QUIZ-251 · Hold the agile tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249

**Shipped:** 2026-09-11. `domain/tests/agile-bank.test.ts`, six tests, all green
on landing: two tags, a known category, the category first only, no unused
category, `QUESTIONS_PER_CATEGORY = 3`, and tiers within a tenth. No-empty-cell
is left for QUIZ-259, as filed. Domain 398 passing.

**Discovered by:** planning E21 on 2026-09-11

Ship only the guards that already pass: two tags a question, a known category,
the category first, tiers within a tenth of each other, and a per-category floor
of 2, or the measured floor if higher. QUIZ-249 cannot leave a line below two.
`domain/tests/devops-bank.test.ts` is the template, with its
`QUESTIONS_PER_CATEGORY` constant that every round ratchets. The no-empty-cell
guard is false and ships inside QUIZ-259.

**Acceptance Criteria:**
- A domain test fails when any agile question carries a tag count other than
  two, an unknown category, or the category second
- A domain test fails when any tier drifts more than a tenth from the others
- A domain test fails when any category falls below `QUESTIONS_PER_CATEGORY`,
  which lands at 2 or at the measured floor if higher
- A domain test fails when a declared category has no question behind it, as
  `devops-bank.test.ts:56` does
- Every guard is green on the day it lands

---

### QUIZ-252 · Rewrite the four DORA questions in place
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249, QUIZ-251

**Shipped:** 2026-09-11. All four rewritten in place, none deleted, each keyed to
an uncovered claim in its tier and aimed at the thinnest cell:

| Question | Was | Now | Keys |
|---|---|---|---|
| `scrum_master.ts#4` | the four DORA metrics | what a team gives up joining a release train | agile-56 |
| `agile_coach.ts#1` | deploy frequency and batch size | what a stalled transformation neglected | agile-41 |
| `agile_coach.ts#2` | DORA lead time against cycle time | data collected and not used in retrospectives | agile-27 |
| `agile_coach.ts#7` | change failure rate against restore time | agile leads on two of five success dimensions | agile-65 |

**The grid after:** Estimation 3/4/3/1, Retrospectives 1/1/2/0, Flow 0/2/1/0,
Scaling 0/1/1/6, Teams 4/0/2/1, Outcomes 2/2/1/2. **Five empty cells of 24**,
down from seven. The floor stays at 3, now Flow rather than Retrospectives, so
the guard did not move. Citations regenerated: 83 lines added, 0 removed, 27
agile questions cited. The ledger's DORA note is rewritten to say so.

**Discovered by:** planning E21 on 2026-09-11

`scrum_master.ts#4` and `agile_coach.ts#1`, `#2` and `#7` ask about DORA
metrics, which DevOps owns under Adoption & Delivery Performance. Each is
rewritten in the same index onto an uncovered agile claim in the same tier, so
no reference moves. The ledger has 38 keyable claims no question covers, so
the supply is there.

**Acceptance Criteria:**
- The four questions are rewritten in place, and none is deleted
- Each rewrite keys a claim in this ledger and cites it
- Each rewrite lands in the line that is thinnest in its tier at the time, and
  the ticket records the grid after, so QUIZ-259 sizes round 1 against it
- The per-category floor is ratcheted to the new measured floor
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-253 · Harvest the folklore the agile distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249

**Shipped:** 2026-09-11. Six queries, nineteen sources, **31 claims: 15 folklore
and 16 keyable.** The ledger goes from 1 folklore row to 16, at least two in
every line, and `validate-ledger.mjs` passes.

| Line | Folklore rows added | Keyable claims after |
|---|---|---|
| Estimation & Planning | agile-71, -73, -75, -76 | 9 |
| Retrospectives & Improvement | agile-78, -79, -83 | 10 |
| Flow & Work-in-Progress | agile-84, -85 | 10 |
| Scaling & Transformation | agile-89, -90 | 15 |
| Teams, Autonomy & Safety | agile-92, -96 | 18 |
| Outcomes & Method Effect | agile-97, -98 | 13 |

**The best material is in estimation, where the belief is the method's stated
rationale.** agile-73 and -74: in an experiment with 102 professionals, relative
estimates in story points were less accurate and slower to produce than hours,
and far from developer-independent. agile-71 and -72: story points correlate
strongly with development time in 7 percent of 37 open-source projects. Both
contradict the reason teams adopt points.

**Querying the disconnect worked, as the skill says.** Each folklore query
returned both the belief and its correction, so the pass ran at about five
claims a query.

**A measurement note that binds QUIZ-254 to QUIZ-257.** `claim-budget.mjs`
counts a claim toward a line only through the questions that key it, so before
the rounds it reports keyed claims and not keyable ones. The per-line counts
above are by hand against the ledger. The rounds will make the script agree.

**Discovered by:** planning E21 on 2026-09-11

The ledger holds one folklore row, `agile-55`, against a rubric that asks for one
folklore distractor a question. `## Open gaps` names the targets: that story
points convert to hours, that velocity is comparable across teams, and four
beliefs with measurements already recorded against them.

**Acceptance Criteria:**
- At least twelve `folklore` rows, each with the source that measures against
  it. The four converted ledgers shipped with 8 to 13
- At least two folklore rows in every line, or the ticket records why a line
  cannot produce two
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes

---

### QUIZ-254 · Evidence for Estimation & Planning
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249

**Shipped:** 2026-09-11. Two queries, thirteen sources, **13 keyable claims**, of
which ten sit in Estimation & Planning. The line goes from **9 to 19**, past the
gate and one short of the aim; the queries were still returning, and the ticket
stopped at the aim's edge because the next results were repeats of anchoring.
Three claims landed in other lines and are counted there: agile-112 in
Retrospectives, agile-113 and -114 in Outcomes.

**The evidence is deeper on bias than on method.** Anchoring is the best
measured finding in the area: 381 professionals anchored on numbers that were
imprecise and from low-credibility sources alike (agile-102), a bias workshop
halved the effect without removing it (agile-103), obsolete requirements
inflated estimates by twice their share (agile-104), and a first impression
outlasted instructions to forget it (agile-105). The same expert estimating the
same task twice differed by 71 percent (agile-106).

**A claim that corrects a belief the bank does not yet test.** agile-107: expert
judgement beat formal models in ten of sixteen studies, most often when the model
was not calibrated. The folklore that a model beats a guess is not yet a row.

**Measured claims-a-pass: 6.5 a query**, above the twelve-a-pass floor that
triggers a re-slice.

**Discovered by:** planning E21 on 2026-09-11

The line holds six keyable claims and three contested ones, and needs ten more
to reach the gate. The estimation literature is deep, so the risk is grading
rather than supply: `agile-20`, `-21` and `-23` are contested because the
studies disagree, and a pass must not resolve them by fiat.

**Acceptance Criteria:**
- Estimation & Planning reaches 16 keyable claims by `claim-budget.mjs --target 80`
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- The measured claims-a-pass rate is recorded
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes

---

### QUIZ-255 · Evidence for Retrospectives & Improvement
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249

**Shipped:** 2026-09-11. One query, five sources, **five keyable claims and one
folklore row** in Retrospectives & Improvement, plus agile-121 for Teams. The
line goes from **11 to 16**, exactly the gate. The query was run in the same
sitting as QUIZ-256's and the two share a research-log row.

**The finding that matters is about what happens after the meeting.** agile-115:
about half of successful improvement projects backslide within a year and a
third within two, and the root cause is leaders withdrawing support. agile-116
is the folklore it debunks, that a continuous-improvement culture emerges on its
own. agile-119 is the software-specific echo: improvements validated inside a
team are lost unless the organisation changes to receive them.

**Measured claims-a-pass: 6 a query.** The line reached the gate and not the
aim; the keep-going rule was applied and the second query was spent on Flow.

**Discovered by:** planning E21 on 2026-09-11

The line holds seven keyable claims and needs nine more. `## Open gaps` already
names three uncovered strong claims here, `agile-25`, `-27` and `-28`, so the
first job is questions and the second is claims.

**Acceptance Criteria:**
- Retrospectives & Improvement reaches 16 keyable claims by
  `claim-budget.mjs --target 80`
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- The measured claims-a-pass rate is recorded
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes

---

### QUIZ-256 · Evidence for Flow & Work-in-Progress
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-249

**Shipped:** 2026-09-11. One query, five new sources plus two the ledger already
held, **six keyable claims** in Flow & Work-in-Progress. The line goes from **10
to 16**, exactly the gate.

**The source-quality caution was warranted.** The Kanban-labelled literature
returned little new; the supply was lean and waste research outside the label:
Sedano's nine wastes from two years of participant observation (agile-123),
Alahyari's ranking of task-switching first and extra features last across 14
organisations (agile-124), and Petersen's cumulative-flow measures (agile-127).
Middleton's BBC numbers, already a source since pass 2, now key a claim of
their own (agile-122). agile-125's training experiment is an unreviewed working
paper and its boundary says so.

**Measured claims-a-pass: 6 a query.**

**Discovered by:** planning E21 on 2026-09-11

The line holds seven keyable claims and needs nine more. `agile-34` and `-35`
record that the Kanban literature is largely descriptive and carries almost no
negative results, so the pass carries a source-quality caution of the kind
QUIZ-235 carried. Lean and flow measurement outside the Kanban label is the
likelier supply.

**Acceptance Criteria:**
- Flow & Work-in-Progress reaches 16 keyable claims by
  `claim-budget.mjs --target 80`
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- The measured claims-a-pass rate is recorded
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes

---

### QUIZ-257 · Take Outcomes, Scaling and Teams to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-254, QUIZ-255, QUIZ-256

**Shipped:** 2026-09-11. Two queries, nine new sources, **ten keyable claims**,
five each to Scaling & Transformation and Outcomes & Method Effect. Both reach
the aim of 20. Every line is now at or past the gate, and the ledger holds
**111 keyable claims and 17 folklore rows** across 159 sources.

| Line | Before E21 | After QUIZ-257 |
|---|---|---|
| Estimation & Planning | 6 | **19** |
| Retrospectives & Improvement | 7 | **16** |
| Flow & Work-in-Progress | 7 | **16** |
| Scaling & Transformation | 14 | **20** |
| Teams, Autonomy & Safety | 15 | **19** |
| Outcomes & Method Effect | 10 | **21** |

**Across QUIZ-253 to QUIZ-257: fourteen queries, 67 claims** (51 keyable, 16
folklore), **4.8 claims a query**. E20's L3 pass ran about 20 a pass over
several queries; this epic's passes ran two queries each, so the per-pass rate
is about ten. No re-slice was needed.

**The finding worth a question in every bank:** agile-133. Across 477 projects,
agile and hybrid raised stakeholder success over traditional while achieving
the same budget, time, scope and quality, and hybrid matched agile. Paired with
agile-134, where 88 Scrum professionals report no demonstrable benefit on cost,
schedule or scope, the belief that agile is faster and cheaper has its
correction.

**Discovered by:** planning E21 on 2026-09-11

Outcomes & Method Effect needs six, Scaling & Transformation needs two, and
Teams, Autonomy & Safety needs one. This ticket closes the research and reports
the whole ledger against the gate.

**Acceptance Criteria:**
- Every line reaches 16 keyable claims by `claim-budget.mjs --target 80`
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes
- The ticket records the total claims added across QUIZ-253 to QUIZ-257 and
  the claims-a-pass rate, so the next epic can size its passes

---

### QUIZ-258 · Map the agile ledger to the bank
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-252, QUIZ-257

**Shipped:** 2026-09-11. **Uncovered keyable claims fell from 85 to 72**, thirteen
against a criterion of twelve. Every one of the forty questions now keys a
claim. The stale validator note is corrected. Citations regenerated at 2,032
with 40 agile questions cited, 0 entries removed. Domain 398 and server 319
passing. The floor guard is ratcheted to 4.

**Thirteen questions keyed nothing, and twelve were definitional**, which no
mapping can fix. They were rewritten in place onto uncovered claims, each in
its own index so no reference moved, and four were aimed at empty cells:
`team_member.ts#6` to Flow (agile-86), `#10` to Scaling (agile-53),
`scrum_master.ts#3` to Teams (agile-93) and `enterprise_coach.ts#5` to
Retrospectives (agile-115). `enterprise_coach.ts#8` on velocity ranking was
right as it stood and now keys agile-74, with its explanation naming the
measurement.

**The grid after:** Estimation 1/4/2/1, Retrospectives 1/1/2/1, Flow 1/1/2/0,
Scaling 1/1/1/6, Teams 4/1/1/1, Outcomes 2/2/2/1. **One empty cell of 24**,
down from five: Flow in `enterprise_coach`. Floor 4.

**QUIZ-247 fired on the first draft.** "What do practitioners report?" was
already a system design stem, and the regenerated citations file dropped that
bank's entry for it. The dry-run diff caught it: 17 lines removed. The stem is
now "What do users of INVEST report?" and every new stem was checked against
all fourteen banks. This is the check the rounds must keep running.

**Discovered by:** planning E21 on 2026-09-11

`validate-ledger.mjs` reports 38 keyable claims no question covers, including
`agile-66` to `-70`, which QUIZ-232 moved in and never keyed. A 40-question bank
cannot cover 96 claims, so the job is to key every existing question that can
key a claim, and record the rest as the supply the rounds spend. The validator
note in `agile.md` claiming `countQuestions` excludes `rookie.ts` is stale, as
QUIZ-231 found for DevOps.

**Acceptance Criteria:**
- The count of uncovered keyable claims reported by `validate-ledger.mjs` falls
  by at least twelve from the count QUIZ-257 leaves
- Every question whose `explanation` names a study or a finding graded in the
  ledger carries a `key` or `d` reference to it
- The stale validator note is corrected
- `validate-ledger.mjs` passes, and the count of uncovered keyable claims is
  recorded as the round supply
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed

---

### QUIZ-259 · Grow the agile bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-251, QUIZ-258

**Shipped:** 2026-09-11. **72 questions appended, 18 a tier, taking the bank from
40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 18. Domain 399 and server 319 passing.

**The grid, measured by `bank-grid.mjs`:**

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 5 | 5 | 5 | 4 | 19 |
| Retrospectives & Improvement | 5 | 5 | 5 | 4 | 19 |
| Flow & Work-in-Progress | 5 | 5 | 5 | 4 | 19 |
| Scaling & Transformation | 4 | 4 | 4 | 6 | 18 |
| Teams, Autonomy & Safety | 5 | 4 | 4 | 5 | 18 |
| Outcomes & Method Effect | 4 | 5 | 5 | 5 | 19 |

**Zero empty cells of 24, floor 18, tier spread 1.00x.** Every line is past ten,
so QUIZ-260 can run. Uncovered keyable claims fell from 72 to 15; 71 distinct
claims are keyed by round 1's 72 questions, so no claim was stacked.

**Twenty of the first-draft stems collided with another bank.** The append
script checks every new stem against all fourteen banks before it writes, and
it refused the batch. Short interrogatives such as "What is missing?" and "What
does the evidence say?" are already taken several times over. Every stem was
made specific to its setup and the batch went in clean.

**Thirty-five answers were flagged for length on the first draft**, all keys of
three words against two-word distractors. The wrong answers were lengthened to
match and no key was touched. A round of 72 short-form questions should expect
this and budget the levelling pass.

**A line diff of the generated citations misleads.** `git diff` showed 37
removed lines after this round, all of them code quality entries that moved
because the file is sorted by stem. An entry-level comparison against `HEAD`
showed **72 added, 0 changed, 0 removed**, which is the check that matters.
Rounds 2 to 5 use the entry comparison.

**Discovered by:** planning E21 on 2026-09-11

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it must take every line past ten answerable questions so
QUIZ-260 can run.

**Acceptance Criteria:**
- The bank holds about 112 questions and the tiers stay within a tenth
- No category-by-tier cell is empty, and **the no-empty-cell guard ships in this
  same diff**
- Every category holds more than ten questions
- The per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-260 · Offer agile topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-259

**Shipped:** 2026-09-11. `topicsPickable: true` in
`frontend/src/quizzes/agile/agile-quiz.definition.ts`, `'agile'` removed from
`UNDER_CONVERSION`, which is empty again. Server 319 and frontend 795 passing;
the pickable-equals-categorised guard is green with the list empty. No component
work was needed, as expected since QUIZ-162.

Both conditions from `bank-grid.mjs` held: zero empty cells, and every line at
18 or 19 answerable questions. The accepted consequence stands: a line survives
one sitting a player until QUIZ-261.

**Discovered by:** planning E21 on 2026-09-11

Turn `topicsPickable` on in
`frontend/src/quizzes/agile/agile-quiz.definition.ts` and remove `'agile'` from
`UNDER_CONVERSION`. QUIZ-241 is the template.

**Accepted consequence.** A sitting is ten questions and each line holds about
18 after round 1, so a line survives exactly one sitting a player before the
picker stops offering it. It comes back when QUIZ-261 lands. DevOps shipped at
the same 112 and did not record this.

**Acceptance Criteria:**
- The lobby offers the six agile lines
- A drafted sitting on any one line fills without repeating a question
- `server/tests/drafted-topics.test.js` passes with `'agile'` removed from
  `UNDER_CONVERSION`

---

### QUIZ-261 · Grow the agile bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-259

**Shipped:** 2026-09-11. **72 questions appended, three a cell, taking the bank
from 112 to 184.** Floor ratcheted to 30. Domain 399 and server 319 passing.

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 8 | 8 | 8 | 7 | 31 |
| Retrospectives & Improvement | 8 | 8 | 8 | 7 | 31 |
| Flow & Work-in-Progress | 8 | 8 | 8 | 7 | 31 |
| Scaling & Transformation | 7 | 7 | 7 | 9 | 30 |
| Teams, Autonomy & Safety | 8 | 7 | 7 | 8 | 30 |
| Outcomes & Method Effect | 7 | 8 | 8 | 8 | 31 |

**Zero empty cells, floor 30, tier spread 1.00x.** This round spent the fifteen
claims no question covered, so **every keyable claim in the ledger now keys at
least one question** and none is past its ceiling. Citations: 72 entries added,
0 changed, 0 removed. Ten first-draft stems collided and were made specific;
nineteen answers needed levelling.

**Discovered by:** planning E21 on 2026-09-11

About 72 questions to a bank of about 184.

**Acceptance Criteria:**
- The bank holds about 184 questions and the tiers stay within a tenth
- No cell is empty, and the per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean
- `validate-ledger.mjs` reports no claim past its ceiling

---

### QUIZ-262 · Grow the agile bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-261

**Shipped:** 2026-09-11. **72 questions appended, three a cell, taking the bank
from 184 to 256.** Floor ratcheted to 42. Domain 399 and server 319 passing.
Citations: 72 entries added, 0 changed, 0 removed. No claim past its ceiling.

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 11 | 11 | 11 | 10 | 43 |
| Retrospectives & Improvement | 11 | 11 | 11 | 10 | 43 |
| Flow & Work-in-Progress | 11 | 11 | 11 | 10 | 43 |
| Scaling & Transformation | 10 | 10 | 10 | 12 | 42 |
| Teams, Autonomy & Safety | 11 | 10 | 10 | 11 | 42 |
| Outcomes & Method Effect | 10 | 11 | 11 | 11 | 43 |

**A levelling pass touched the wrong question once.** Two `scrum_master.ts`
questions key the same answer text, "Psychological safety", and the levelling
script matched the earlier one from round 2. The diff caught it, the round-2
answers were restored, and the script now searches only from the round's first
index. Rounds 4 and 5 use the bounded script.

**Discovered by:** planning E21 on 2026-09-11

About 72 questions to a bank of about 256. Same criteria as QUIZ-261 at the new
total.

**Acceptance Criteria:**
- The bank holds about 256 questions and the tiers stay within a tenth
- No cell is empty, and the per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean
- `validate-ledger.mjs` reports no claim past its ceiling

---

### QUIZ-263 · Grow the agile bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-262

**Shipped:** 2026-09-11. **72 questions appended, three a cell, taking the bank
from 256 to 328.** Floor ratcheted to 54. Domain 399 and server 319 passing.
Citations: 72 entries added, 0 changed, 0 removed. No claim past its ceiling.

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 14 | 14 | 14 | 13 | 55 |
| Retrospectives & Improvement | 14 | 14 | 14 | 13 | 55 |
| Flow & Work-in-Progress | 14 | 14 | 14 | 13 | 55 |
| Scaling & Transformation | 13 | 13 | 13 | 15 | 54 |
| Teams, Autonomy & Safety | 14 | 13 | 13 | 14 | 54 |
| Outcomes & Method Effect | 13 | 14 | 14 | 14 | 55 |

**Ceiling check for round 5.** Retrospectives and Flow hold sixteen claims each
against 55 questions, so their claims run at 3.4 each with twelve still to
place. Every claim in both lines has room, and no extra research pass is
needed. The other four lines are at or under 2.9 a claim.

**Discovered by:** planning E21 on 2026-09-11

About 72 questions to a bank of about 328. Same criteria as QUIZ-261 at the new
total. If any line is within five of its claim ceiling, this ticket says so, and
the extra research pass the epic body authorises runs before QUIZ-264.

**Acceptance Criteria:**
- The bank holds about 328 questions and the tiers stay within a tenth
- No cell is empty, and the per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean
- `validate-ledger.mjs` reports no claim past its ceiling

---

### QUIZ-264 · Grow the agile bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-263

**Shipped:** 2026-09-11. **72 questions appended, taking the bank to 400.** Every
tier holds exactly 100 and every line 66 or 67. Domain 399, server 319 and
frontend 795 passing.

| | team_member | scrum_master | agile_coach | enterprise_coach | total |
|---|---|---|---|---|---|
| Estimation & Planning | 17 | 17 | 17 | 16 | **67** |
| Retrospectives & Improvement | 17 | 17 | 17 | 16 | **67** |
| Flow & Work-in-Progress | 17 | 17 | 17 | 16 | **67** |
| Scaling & Transformation | 16 | 16 | 16 | 18 | **66** |
| Teams, Autonomy & Safety | 17 | 16 | 16 | 17 | **66** |
| Outcomes & Method Effect | 16 | 17 | 17 | 17 | **67** |

**0 empty cells of 24, floor 66, cap 68 held, tier spread 1.00x.** The ledger is
clean at L4. Citations: 72 entries added, 0 changed, 0 removed, and the
append-only record holds at **0 entries changed across all five rounds**.

**400 keyed references over 111 keyable claims is 3.60 a claim**, against a
ceiling of five. E20 shipped at 4.19 and E19 at 4.46. Six claims sit at exactly
five, all in Retrospectives and Flow, the two lines with sixteen claims; none is
past it. The pre-authorised ratio of 5.3 was never spent and no extra research
pass ran after QUIZ-257.

**Zero questions are uncited by design.** DevOps declared 48 and code quality
three. Every one of the 400 keys a strong or moderate claim, because the twelve
definitional questions were rewritten in QUIZ-258 before the rounds began
rather than carried.

**What the rounds cost.** Each round of 72 collided on six to twenty first-draft
stems and needed 17 to 35 answers levelled. The stem check and the bounded
levelling script are in the session scratchpad and not in the repo; the next
epic will want them in `.claude/skills/`, which is a ticket for the backlog.

**This ticket closes E21.** `bank-grid.mjs` reports 400 questions, six declared
categories, 0 of 24 empty cells, every category between 66 and 68, and a tier
spread of 1.00x. `validate-ledger.mjs` passes at L4 with no claim past its
ceiling. `NOW.md` is updated in this diff.

**Discovered by:** planning E21 on 2026-09-11

About 72 questions to a bank of 400, with every line at 66 to 68 and every tier
at 100.

**This ticket closes E21.** The epic is done when `bank-grid.mjs` reports 400
questions, six declared categories, 0 of 24 empty cells, every category between
66 and 68 questions, and a tier spread at or under 1.10x, and when
`validate-ledger.mjs` is clean at L4 with no claim past its ceiling.

**Acceptance Criteria:**
- The bank holds 400 questions and the tiers stay within a tenth
- No cell is empty, and every category holds between 66 and 68 questions, which
  is the tightest band 400 over six permits
- Every option is hand-read against its stem, and every stem stays unique
- `generate-citations.mjs --area agile --dry-run` is diffed against the previous
  run, and no existing entry changed
- `answer-length-stats.mjs` and `question-friction.mjs` are clean
- `validate-ledger.mjs` reports no claim past its ceiling
- The ticket records the questions-a-claim ratio and the count of questions
  uncited by design, as QUIZ-245 did
- `NOW.md` is updated in the same diff

---

## E22 — Databases Bank Depth

E16 took Software Testing from 121 questions to 400. E17 through E21 ran the
same arc on architecture, observability, code quality, DevOps and agile, and E21
finished on 2026-09-11. This epic runs it a seventh time, on
`domain/src/databases_questions/`.

E22 follows `.claude/skills/converting-a-bank-to-categories/` for the order, the
guard timing and the round size, and
`.claude/skills/keying-a-bank-to-its-ledger/` for the research and the citation
wiring. The bank has no ledger, so the order is E18's and not E21's: **ledger
first, then retag**, because `claim-budget.mjs` reports nothing without both.

Measured on 2026-09-13, before any change:

| | Agile at E21 | Databases today |
|---|---|---|
| Questions | 40 | **40** |
| Tiers | 10/10/10/10 | **10/10/10/10** |
| Categories | thirteen free first tags, picker off | **eighteen free first tags, picker off, 43 empty cells of 72** |
| Ledger maturity | L4, four passes | **none** |
| Keyable claims | 60 | **0** |
| Folklore claims | 1 | **0** |
| Questions owned by another bank | 4 | **5** |
| Citations enabled | yes | **no**, `databases` is not in `ENABLED_AREAS` |
| Answers flagged for length | 6 of 40 | **33 of 40** |
| Stems flagged for friction | 0 of 40 | **7 of 40** |

The tier order is application_developer, backend_engineer, database_engineer,
principal_data_engineer, which is the order `DatabasesQuestioner` passes to
`TieredQuestioner` as easy, medium, hard and extreme. The file names are the
rung names, so nothing of the kind QUIZ-179 needed applies here.

**Databases goes before Security.** `NOW.md` named Security as the next
conversion because its ledger sits at L2. Databases has no ledger at all, and
it is the largest branch of the Backend Developer track. The user chose it on
2026-09-13, and E22 is the epic before Security rather than instead of it.

**This epic owes one piece of tooling, and it is already filed.** QUIZ-265
lands the stem-collision check, the bounded levelling script, the entry-level
citation diff and the claim-usage report in `.claude/skills/`. Every E21 round
needed all four and they exist only in a session scratchpad. **QUIZ-265 is the
second step of this epic, right after QUIZ-266**, so that the scripts exist
long before round 1 needs them and are not rebuilt in a scratchpad a third
time. It stays an E2 ticket. Grilled and decided on 2026-09-13. The other
scripts take a bank directory or a ledger path and need no change.

**`databases` is not in the research skill's Scope.** Neither is observability,
which E18 omitted. QUIZ-266 admits both.

**E22 is complete, 2026-09-13.** The bank holds 400 questions across six
categories, the ledger holds 130 rows at L4 with 111 keyable, and every form
and structural gate is clean. Fifteen tickets shipped and QUIZ-271 was
skipped as merged. The count the ledger decided was six, the transactions
kill condition never fired, and Indexes & Query Plans finished with nine
claims at the ceiling, which is where the next pass on this bank starts.

**400 is fixed. The count is not, and the ledger decides it.** `CONTEXT.md`
says the count is the number of subjects the ledger grades, and never a number
chosen first. The six lines below are candidates that aim the L1 and L2
passes. QUIZ-266 reports the clusters the graded claims fall into, and
QUIZ-267 declares that count, whether it is five, six, or a different six. A
shortfall in one line is answered with another research pass, then with
declared facets under `## Claim ceilings`, then with a merge. Never with a
smaller bank. Grilled and decided on 2026-09-13.

---

### The boundary with the other banks

ADR 0003 applies: when two banks want one subject, it belongs to the bank whose
ledger already grades its claims. Every neighbouring `*-categories.ts` was read
before the lines below were drawn, and the system design ledger was grepped for
every database subject.

| Subject | Goes to | On the count |
|---|---|---|
| Strong against eventual consistency and its throughput cost, consistency per operation, CAP | **system_design** | Consistency & Its Price holds `-14` to `-20` and `-43` at 400-question depth against 0 graded here |
| Whether an engine delivers the isolation level it advertises, and which level a workload needs | **system_design** | `-78` to `-83`, from Elle, black-box anomaly checkers and read-committed robustness, all keyed |
| Database decomposition in a microservice migration, shared databases as debt | **system_design** | `-07` and `-30` |
| Query cost in a time-series store | **observability** | `-45` and `-53` under Cardinality & Cost |
| SQL injection | **databases** | the security ledger grades nothing on it |
| Schema migrations run against production | **databases** | the DevOps ledger grades nothing on it |
| Locks, MVCC, deadlocks, and what an isolation level does to a workload inside one engine | **databases**, by a hand-drawn seam | see below |

**The transactions seam is drawn by hand and it is the risk in this epic.**
System design keeps whether an engine honours its advertised level and which
level a workload needs, which is what `[73]` to `[77]` measure. Databases keeps
the mechanism: what a lock, a snapshot and a deadlock detector do, what a
long-running transaction costs, and what an application-level check does under
concurrent writes. The literature on the second half exists outside those five
sources, and QUIZ-266 must show that it does before the line is kept. **A claim
that cites a source already in the system design ledger belongs to system
design.**

Four questions sit on system design's ground today: `backend_engineer.ts#5`
(read-your-writes after a replica read), `principal_data_engineer.ts#1` (the
dual write), `#4` (CAP) and `#8` (eventual consistency as a default). A fifth,
`principal_data_engineer.ts#6` (an idempotency key), is on no bank's graded
ground and is off this bank's subject: it asks about an API endpoint. All five
are tagged provisionally into the nearest line by QUIZ-267, which marks them
as provisional in its grid so QUIZ-274 subtracts them from its aim, and all
five are rewritten in place by QUIZ-272. None is deleted.

### The vocabulary

Six lines, cut by what a database does for an application: it answers a query,
finds the row, holds the shape, keeps the writes honest, changes shape without
an outage, and survives a crash. Each line passes all three tests in
`CONTEXT.md`.

| Category | Entry rung | Top rung | Today, by hand |
|---|---|---|---|
| Queries & SQL | what does NULL mean? | the N+1 pattern is the measured cost of an ORM in production applications | **6** |
| Indexes & Query Plans | what does an index save the database from doing? | cardinality misestimates, not the cost model, are what pick the bad plan | **7** |
| Schema Design & Constraints | what does a primary key guarantee? | a constraint the schema does not carry is a check the application forgets | **6** |
| Transactions & Concurrency Control | what is a transaction? | an application-level uniqueness check does not hold under concurrent writes | **6**, plus three strays |
| Schema Change & Migrations | what does a migration do? | schema and code co-evolve, and the schema change is what breaks the application | **3** |
| Storage & Durability | what does the write-ahead log guarantee? | most engines mishandle a failed fsync | **7**, plus two strays |

**The top rungs are what the L1 pass goes looking for, and none is a graded
claim until the ledger says so.** E21 could write its top rungs from an L4
ledger. This table is written from none. A rung the ledger contradicts is
replaced by what it found, and never kept.

The counts are a hand read of the forty stems folded into the lines, and the
retag ticket records the grid the script measures. Indexes and Query Performance
fold into Indexes & Query Plans, with EXPLAIN, the sequential scan and the
statistics check. SQL, Joins, Aggregation, the N+1 and the OFFSET page go to
Queries & SQL. Connections, Durability, Storage, Partitioning,
Sharding and the two workload-separation questions go to Storage &
Durability.

**Six, not five, because schema design and schema change are different
subjects.** One asks what shape to give the data and the other asks how to
change that shape under load without an outage. Merging them puts a
normalisation question beside a lock-timeout question. Migrations holds three
questions today, which is above the redraw trigger, and it is the fold
candidate if the evidence is thin.

**The expected merge, if the count is five.** Schema Change & Migrations folds
into Schema Design & Constraints as **Schema Design & Evolution**, and the gate
becomes 80 for five. QUIZ-266 may report a different merge, or a cluster none
of the six names, if that is where the claims land. 400 does not move either
way.

**Distributed Data & Consistency was rejected.** System design owns every graded
claim on it, and the DevOps lesson is that a line drawn on another bank's
ground gets withdrawn after it ships.

**Database Selection, NoSQL against Relational, and PostgreSQL were rejected.**
The first two are product choice, which `system_design-19` already grades, and
all three name a product or a tool rather than a subject.

**Performance was rejected.** It is a difficulty band and not a subject: every
line above has a performance question at its top rung.

**Operations & Reliability was rejected.** E20 drew it, filed it and withdrew
it, and observability holds the ground at 400-question depth.

### The grid, before anything changes

`bank-grid.mjs` reads the first tag and reports eighteen of them, 43 empty
cells of 72 and a floor of 1. That grid measures the tags and not the lines.
QUIZ-267 records the grid measured against the six lines after the retag, and
it is that grid the guards and the rounds are sized against.

### The claim budget

400 over six categories is 67 each. `claim-budget.mjs` computes
`ceil(target / 5)`, so `--target 80` gives 16 and `--target 96` gives 20. **The
gate is 16**, the same as every earlier epic.

| | Flag | Claims a category | Bank total | Job |
|---|---|---|---|---|
| The gate | `--target 80` | 16 | 96 | QUIZ-275 cannot pass below it |
| The aim | `--target 96` | 20 | 120 | what a pass is trying to reach |

The gate is **96 keyable claims from zero.** E18 opened observability at about
32 keyable claims an opening pass and E16's late passes ran at about seven.
E21's aimed passes ran at 4.8 claims a query, about ten a pass. Ninety-six is
therefore two opening passes and four to six aimed ones, which is why the
research is five tickets and not one.

**Folklore buys no budget.** `folklore`, `contested` and `unsupported` rows may
never key an answer. QUIZ-273 buys distractors and nothing else.

**Every research ticket reports its measured claims-a-pass rate. Below twelve
claims a pass, QUIZ-274 and QUIZ-275 are re-sliced into more tickets.** That
re-slice is authorised here.

**The exit fires on the gate and never on the aim.**

### When a guard ships

The tiers are level at 10/10/10/10, so the balance guard is true the day the
retag lands. The per-category floor lands at whatever QUIZ-267 measures, and it
is ratcheted by QUIZ-272 before any round runs. No-empty-cell is false and ships
inside QUIZ-276.

### Append, never insert — and never delete

QUIZ-226 and QUIZ-247 are both still open. A ledger reference is a positional
index, and moving a question above one slides every later reference in that
file onto the wrong stem, with no error and no red test. This bank carries no
references today, and it will carry forty by QUIZ-272.

So every round appends to the end of each tier array, QUIZ-272 rewrites in
place and deletes nothing, and every ticket after QUIZ-272 re-runs
`node scripts/generate-citations.mjs --area databases --dry-run` and compares the
generated file entry by entry against the previous run. Any change to an
existing entry is a shift, and the ticket stops.

### The form of the bank

Thirty-three of forty keys are longer than their distractors, and in
`database_engineer.ts` it is ten of ten. The keys are prose sentences of ten to
sixteen words. This is not six fixes as it was in agile. QUIZ-272 rewrites every
question that keys nothing or carries a length flag, and a rewrite lands
short-form, so the length defect is paid inside the rewrite and QUIZ-269 is
the closing check.

### The rounds

Five rounds of 72, over 24 cells, at three a cell. If QUIZ-267 declares five
lines, the ladder is E20's: 72 over 20 cells at 3.6 a cell, and the round size
does not change.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3 |
| Round 2 | ~184 | ~46 | ~3 |
| Round 3 | ~256 | ~64 | ~3 |
| Round 4 | ~328 | ~82 | ~3 |
| Round 5 | 400 | 100 | ~3 |

Authoring is sliced by round, never by tier and never by category, for the
reasons E20 records.

**Every round hand-reads every option against its stem.** Nothing verifies that
the key is the true answer, and nothing can.

**Every round keeps every stem unique across all fourteen banks.** QUIZ-265's
stem check runs before the append.

**Check answer form with `answer-length-stats.mjs`**, one tier file at a time,
since the script takes a file and not a directory.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-266 · Open a databases evidence ledger and take it to L2
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-09-13. `docs/research/practice/databases.md` at L2 over two
passes: 87 rows, of which **71 are keyable** (3 `strong`, 68 `moderate`), one
`contested` and 14 `folklore`. Twelve queries, 87 sources. `validate-ledger.mjs`
passes at L2.

**The count is six and the kill condition does not fire.** Keyable claims by
line, counted by hand: Indexes & Query Plans 16, Schema Change & Migrations 13,
Storage & Durability 13, Queries & SQL 11, Transactions & Concurrency Control
9, Schema Design & Constraints 9. No two lines share a subject and the widest
is under twice the thinnest, so nothing merges. Transactions holds nine claims
that cite nothing in the system design ledger, from a different body of work
(application-level integrity, deadlock diagnosis, MVCC under long
transactions), and its unqueried subjects are on this side of the seam.

**The rate is about 36 keyable claims a pass**, which is E18's opening rate
and not E21's late one. The estimate for the gate of 96 is one aimed pass on
the three thinnest lines and one more on the rest, which QUIZ-274 and QUIZ-275
already are.

**One folklore query returned nothing usable.** `developers beliefs database
performance misconceptions contradicted by measurement` returned benchmarking
methodology, not beliefs. The fourteen folklore rows came from re-reading the
L1 sources for the belief each one corrects, and from the index and
benchmarking queries. The observability ledger found the same: the disconnect
query works in areas where practitioners publish their beliefs, and database
practitioners publish benchmarks instead.

**Normalisation is the one contested subject.** `-43`, `-44` and `-45` measure
normalisation winning and `-46` measures denormalisation winning by 99 percent.
`-46` is graded `contested` with the buffer-pool boundary named, and it keys
nothing.

`databases` and `observability` are added to the research skill's Scope. No
question keys anything yet.

**Discovered by:** planning E22 on 2026-09-13

There is no `docs/research/practice/databases.md`. Nothing in the bank can key
a claim, `claim-budget.mjs` cannot run, and the retag would aim nothing.
QUIZ-194 is the template: two invocations of
`evidence-based-practice-questions`, L1 then L2, one rung a run.

The L1 pass is also the probe the transactions seam needs. Locks, MVCC and
application-level concurrency control must show a route to sixteen keyable
claims that cite nothing already in the system design ledger. If they do not,
the line is redrawn before QUIZ-267 ships.

**Acceptance Criteria:**
- `docs/research/practice/databases.md` exists at L2, its `Banks:` line naming
  all four tier files, and `validate-ledger.mjs` passes at that rung
- L1 runs four queries across the six lines and records in `## Open gaps`
  which parts of the bank no claim can reach
- L2 grades every claim, and the ticket records a per-line count by hand
  against the six lines, since the tags do not carry the categories yet
- The ticket reports keyable claims a pass and estimates the total keyable
  supply per line. **If the estimate is below 96 across six, the fold fires and
  the ticket says so**
- **The kill condition for Transactions & Concurrency Control.** The ticket
  counts the keyable claims on locks, MVCC, deadlocks and application-level
  concurrency control that cite no source in `[73]` to `[77]` of the system
  design ledger. Below sixteen, with no route to sixteen the ticket can name,
  the line is not drawn: its questions distribute into the other lines as
  what the engine does to a write, and QUIZ-267 declares the count without it
- `databases` and `observability` are added to the Scope section of
  `.claude/skills/evidence-based-practice-questions/SKILL.md`
- No question keys anything yet. The `Questions` column is empty by design

---

### QUIZ-267 · Group the databases bank into six categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-266

**Shipped:** 2026-09-13. `databases-categories.ts` declares the six the ledger
decided, the questioner exposes them, and all forty questions carry the
category first and a free tag second. `'databases'` is in `UNDER_CONVERSION`.
Domain 399 and server 319 passing. The citation dry run reports no references,
which is the baseline: nothing is keyed until QUIZ-272.

**The grid, measured by `bank-grid.mjs`:**

| | application_developer | backend_engineer | database_engineer | principal_data_engineer | total |
|---|---|---|---|---|---|
| Queries & SQL | 4 | 2 | **0** | **0** | 6 |
| Indexes & Query Plans | 1 | 2 | 3 | 1 | 7 |
| Schema Design & Constraints | 3 | 2 | 1 | **0** | 6 |
| Transactions & Concurrency Control | 1 | 2 | 2 | 4 (3 provisional) | 9 |
| Schema Change & Migrations | **0** | 1 | 1 | 1 | 3 |
| Storage & Durability | 1 | 1 (provisional) | 3 | 4 (1 provisional) | 9 |

**Four empty cells of 24, a per-category floor of 3, tier spread 1.00x.** No
line is below two, so the redraw trigger did not fire. The five provisional
questions are `backend_engineer.ts#5` (Storage & Durability) and
`principal_data_engineer.ts#1`, `#6`, `#8` (Transactions & Concurrency
Control) and `#4` (Storage & Durability). Subtracting them, Transactions holds
6 and Storage & Durability 7, and QUIZ-274 aims against those.

**`claim-budget.mjs` reports nothing**, as QUIZ-253 recorded: it counts a
claim toward a line only through the questions that key it, and none does
yet. The per-line counts in QUIZ-266 are the aim until QUIZ-272 makes the
script agree.

Four lint errors in `mbti-questioner.ts` and `work-style-bank.test.ts`
predate this change and are left alone.

**Discovered by:** planning E22 on 2026-09-13

Declare the vocabulary above in
`domain/src/databases_questions/databases-categories.ts` and retag all forty
questions to exactly two tags, the category first. Position is the contract:
`claim-budget.mjs` and the topic picker both read `tags[0]`.

The four questions on system design's ground and the one off-subject question
are tagged provisionally into the nearest line and rewritten by QUIZ-272. A
retag is mechanical and a rewrite needs L2 claims, so they are separate
tickets.

`topicsPickable` stays off. QUIZ-277 turns it on after round 1.

**Acceptance Criteria:**
- `databases-categories.ts` declares the six lines, or five if the fold fired,
  with the rejected candidates recorded in its file comment
- `DatabasesQuestioner` exposes `readonly categories`
- Every question in the four tier files carries exactly two tags, the category
  first
- `'databases'` is added to `UNDER_CONVERSION` in
  `server/tests/drafted-topics.test.js`
- The dist build is rebuilt, and domain and server tests pass
- The grid measured by `bank-grid.mjs` is recorded in this ticket, with the
  empty-cell count and the per-category floor, and the five provisional
  questions are marked in it
- `claim-budget.mjs` is run against the new tags and its per-line report is
  recorded, which is the aim for QUIZ-274 and QUIZ-275
- **If any line holds fewer than two questions after the retag, the retag stops
  and the vocabulary is redrawn before QUIZ-268 ships**

---

### QUIZ-268 · Hold the databases tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-267

**Shipped:** 2026-09-13. `domain/tests/databases-bank.test.ts`, six tests, all
green on landing: two tags, a known category, the category first only, no
unused category, `QUESTIONS_PER_CATEGORY = 3`, and tiers within a tenth.
No-empty-cell is left for QUIZ-276, as filed. Domain 405 passing.

**Discovered by:** planning E22 on 2026-09-13

Ship only the guards that already pass: two tags a question, a known category,
the category first, tiers within a tenth of each other, and a per-category floor
of 2, or the measured floor if higher. `domain/tests/agile-bank.test.ts` is the
template, with its `QUESTIONS_PER_CATEGORY` constant that every round ratchets.
The no-empty-cell guard is false and ships inside QUIZ-276.

**Acceptance Criteria:**
- A domain test fails when any databases question carries a tag count other
  than two, an unknown category, or the category second
- A domain test fails when any tier drifts more than a tenth from the others
- A domain test fails when any category falls below `QUESTIONS_PER_CATEGORY`,
  which lands at 2 or at the measured floor if higher
- A domain test fails when a declared category has no question behind it
- Every guard is green on the day it lands

---

### QUIZ-270 · Take the databases ledger to L3
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-266

**Shipped:** 2026-09-13 as pass 3. One query, four sources, **three new
claims** and 74 boundaries. Maturity reads L3 and `validate-ledger.mjs` passes
at that rung.

**The one query was aimed at the in-memory concurrency results, and it paid.**
`-20` to `-24` were measured on main-memory engines and the bank runs on
PostgreSQL. `serializable snapshot isolation overhead PostgreSQL disk-based
OLTP measured throughput` returned the disk-based counterpart: PostgreSQL's
serializable level runs only slightly below snapshot isolation and beats
two-phase locking on read-heavy work (`-88`), making an application
serializable by hand costs a few percent to 60 percent depending on contention
(`-89`), and one long query collapses throughput on disk-resident MVCC too
(`-90`). The folklore row `-80`, that serializable is too slow to use, now
cites both settings against it. Transactions & Concurrency Control holds
twelve keyable claims.

**Four claims are bounded to stay weak.** `-04`, `-32`, `-49` and `-72` each
rest on a single low-citation study, and the boundary says so, so a question
may key the direction and not the number. `-41` says it measures distributed
stores. The crash-consistency rows name 2014 and 2020 engine versions.

**Discovered by:** planning E22 on 2026-09-13

A claim with no boundary cannot be keyed by a calibration question, because the
question cannot say where the finding holds. `validate-ledger.mjs` requires
boundaries at L3, and 360 new questions cannot be written against claims that
do not have them. QUIZ-195 is the template. Advance one rung and stop.

The boundaries this area needs most are the engine and the version. A finding
about PostgreSQL's vacuum or MySQL's clustered index is not a finding about
databases, and a benchmark on one storage engine says nothing about another.

**Acceptance Criteria:**
- Every keyable claim carries a boundary, or a stated reason why it needs none
- Every claim measured on one engine names the engine and the version
- Maturity reads L3 and `validate-ledger.mjs` passes at that rung
- Any claim whose direction is not established says so, so that no question
  may imply causation from it

---

### QUIZ-273 · Harvest the folklore the databases distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-267

**Shipped:** 2026-09-13 as pass 4. Two queries, six sources, **six rows: three
folklore and three keyable.** The ledger goes from 14 folklore rows to 17, at
least two in every line, and `validate-ledger.mjs` passes.

| Line | Folklore rows | Keyable after |
|---|---|---|
| Indexes & Query Plans | `-74`, `-75`, `-76` | 16 |
| Queries & SQL | `-79`, `-92` | 12 |
| Transactions & Concurrency Control | `-80`, `-82` | 12 |
| Schema Change & Migrations | `-83`, `-94` | 14 |
| Storage & Durability | `-81`, `-84`, `-85`, `-86` | 13 |
| Schema Design & Constraints | `-77`, `-78`, `-87`, `-96` | 10 |

**The L2 pass had already bought fourteen**, so this ticket's job was the two
lines with one row each. The migration query paid twice: schema-related
engine bugs (34 across six engines, where a schema built two ways answers the
same query differently) give both the folklore row `-94` and the keyable
`-93`, and constraint-testing research gives `-95` and `-96` to Schema Design.
The injection query returned mostly low-grade material; `-91` and `-92` rest
on the two usable sources and their boundary says so.

**The disconnect query does not work in this area.** As QUIZ-266 found,
database practitioners publish benchmarks and not beliefs, so a folklore row
comes from reading a measurement paper for the belief it corrects. Both
passes ran that way.

**Discovered by:** planning E22 on 2026-09-13

The ledger will open with few or no folklore rows, and the rubric asks for one
folklore distractor a question. This area is rich in stated belief: that an
index is free, that normalisation is always right, that SERIALIZABLE is too slow
to use, that a NoSQL store scales where a relational one cannot, that an ORM
hides the database, that a UUID key is harmless. Query the disconnect, as
QUIZ-253 did, so each query returns both the belief and its correction.

**Acceptance Criteria:**
- At least twelve `folklore` rows, each with the source that measures against
  it
- At least two folklore rows in every line, or the ticket records why a line
  cannot produce two
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes

---

### QUIZ-274 · Evidence for the three thinnest databases categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-267, QUIZ-270

**Shipped:** 2026-09-13 as pass 5. Six queries, 31 sources, **23 keyable claims
and one folklore row.** All three lines reach the gate and two pass the aim:

| Line | Before | After |
|---|---|---|
| Schema Design & Constraints | 10 | **16** |
| Queries & SQL | 12 | **20** |
| Transactions & Concurrency Control | 12 | **21** |

**Measured claims a pass: about four a query, twelve a pair**, at the
re-slice threshold and not below it. The expected thinnest line was Schema
Change & Migrations at 14, but the retag left it and Storage & Durability the
last two under the gate, so QUIZ-275 takes those.

**Transactions came from the application side, as the seam predicts.** Ad hoc
transactions in eight web applications, 53 of 91 with correctness issues
(`-113`); 22 verified concurrency attacks across twelve deployed e-commerce
applications (`-114`); 93 real concurrency bugs fixed with ad hoc solutions
(`-115`); 2,789 transactions and 418 isolation adjustments across 4,222 PHP
applications (`-116`). None cites a system design source. The folklore row
`-120`, that a transaction protects against races, is the belief every one of
those measures against.

**Queries & SQL came from the SQL-error literature.** Logical errors are the
ones writers never fix, across three cohorts and 33,000 queries (`-104`), and
join omission returns a wrong answer without an error for four confirmed
cognitive reasons (`-105`). Every study is on students, and the boundary says
so. The pagination claim `-103` rests on one zero-citation study.

**Schema Design came from constraint practice.** Real PostgreSQL databases and
deployed web applications miss the constraints their data needs (`-99`,
`-100`, graded `strong` across four independent measurements), and NULL
causes distinct problems that practitioners report and testers mispredict
(`-101`, `-102`).

**Discovered by:** planning E22 on 2026-09-13

`claim-budget.mjs --target 80`, run after the retag, names the three lines
furthest from sixteen. Schema Change & Migrations is the expected first, since
it holds three questions today. Aim the pass at those three and record the
rate.

**Acceptance Criteria:**
- Each of the three lines reaches 16 keyable claims by
  `claim-budget.mjs --target 80`, or the ticket records the measured rate and
  re-slices
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- Every query is recorded verbatim under `### Queries already run`
- The ticket reports measured claims a pass
- `validate-ledger.mjs` passes

---

### QUIZ-275 · Take the remaining databases categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-273, QUIZ-274

**Shipped:** 2026-09-13 as pass 6. Four queries, thirteen sources, **ten keyable
claims**, five each to Schema Change & Migrations and Storage & Durability.
Every line is now at or past the gate, and the ledger holds **111 keyable
claims and 18 folklore rows** across 141 sources at L3.

| Line | Before E22 | After QUIZ-275 |
|---|---|---|
| Indexes & Query Plans | 0 | **16** |
| Queries & SQL | 0 | **20** |
| Transactions & Concurrency Control | 0 | **21** |
| Schema Change & Migrations | 0 | **19** |
| Storage & Durability | 0 | **18** |
| Schema Design & Constraints | 0 | **16** |

**Across QUIZ-266 to QUIZ-275: 24 queries, 129 rows** (111 keyable, 18
folklore, one contested), **5.4 rows a query**. The opening passes ran at 36
claims a pass and the aimed passes at ten to twelve, which is E18's and E21's
shape. No re-slice was needed.

**The finding worth a question in every tier:** `-126`. Tuning five knobs
reaches 99 percent of what tuning many does, on Cassandra and again on
PostgreSQL. Paired with `-128`, that defaults leave 40 percent on the table,
the belief that a database is fast out of the box has its correction and its
remedy in two rows.

**Two lines came from the same seam.** Migrations gained the continuous
deployment literature: CI/CD for database applications cut failed deployments
in three industrial cases (`-124`), which questions fixed release windows.
Storage gained the tuning literature and the vacuum mechanism (`-129`,
`-130`), the second on a thin source and bounded as such.

**Discovered by:** planning E22 on 2026-09-13

The other three lines, to sixteen each. This ticket closes the research and
reports the whole ledger against the gate.

**Acceptance Criteria:**
- Every line reaches 16 keyable claims by `claim-budget.mjs --target 80`
- A pass that reaches the gate keeps going while the same query set still
  returns gradable sources, and stops at the aim of 20 or when the queries run
  dry
- Every query is recorded verbatim under `### Queries already run`
- `validate-ledger.mjs` passes
- The ticket records the total claims added across QUIZ-273 to QUIZ-275 and
  the claims-a-pass rate, so the next epic can size its passes

---

### QUIZ-271 · Map the databases ledger to the bank at L4, and enable its citations
**Type:** Content | **Priority:** P1 | **Status:** ⏭️ Skipped
**Depends on:** QUIZ-267, QUIZ-270

**Skipped 2026-09-13, before any work started.** E18 split the map from the
rewrite because 26 of 40 observability questions already keyed a claim and 14
were rewritten. Here the ratio is reversed: 33 of 40 carry a length flag and
every flagged question is a rewrite, so a map ticket would record references
that the next sitting replaces. The work is merged into QUIZ-272, which maps
what survives, rewrites the rest, enables the area and records the first
citation baseline.

**Found by:** a grilling session on 2026-09-13, reading QUIZ-271 back against
the widened QUIZ-272.

---

### QUIZ-272 · Map the databases ledger to the bank at L4, and rewrite in place every question that keys nothing or is guessable from length
**Type:** Content | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-268, QUIZ-270, QUIZ-275

**Shipped:** 2026-09-13. **All forty questions rewritten in place**, none
deleted, each keying one `strong` or `moderate` claim, with twelve folklore
distractors placed. `databases` is in `ENABLED_AREAS`, the ledger reads L4,
and `generate-citations.mjs` cites 40 of 40. The entry-level baseline is
**40 added, 0 changed, 0 removed** against `HEAD`. Domain 405 and server 319
passing.

**Every question was a Replace.** Thirty-three carried a length flag and the
other seven were definitional (what a LEFT JOIN returns, what a foreign key is
for), which the keying skill triages as Replace on a bank with a ledger. The
four questions on system design's ground and the idempotency question are
gone: `backend_engineer.ts#5` now asks how common blocking schema changes are,
and `principal_data_engineer.ts#1`, `#4`, `#6` and `#8` ask about ORM data
access, CHECK constraints in production, raw-SQL anti-patterns and CI/CD for
database changes.

**The grid after:**

| | application_developer | backend_engineer | database_engineer | principal_data_engineer | total |
|---|---|---|---|---|---|
| Queries & SQL | 4 | 2 | **0** | 2 | 8 |
| Indexes & Query Plans | 1 | 2 | 3 | 1 | 7 |
| Schema Design & Constraints | 3 | 2 | 1 | 1 | 7 |
| Transactions & Concurrency Control | 1 | 2 | 2 | 1 | 6 |
| Schema Change & Migrations | **0** | 2 | 1 | 2 | 5 |
| Storage & Durability | 1 | **0** | 3 | 3 | 7 |

**Three empty cells of 24**, down from four. The floor is ratcheted from 3 to 5.

**One stem collided on the first draft.** "What is the likely cause?" is in
`system_design_questions/architect.ts`, and the rewrite script refused the
batch until it was reworded. Two answers were flagged for length and levelled
without touching the key. Friction 0 of 40. Every `c` was re-read against its
stem as a separate pass.

**Discovered by:** planning E22 on 2026-09-13

**The research runs first.** Grilled and decided on 2026-09-13: forty rewrites
onto a two-pass ledger would spend the claims the rounds need and land with
invented distractors, because QUIZ-273's folklore rows would not exist yet.
The keying skill's rule against converting straight after L1 is the same
argument one rung up. The retag already aims the research, so the rewrite
aims nothing and can wait.

First map: every question that already keys a `strong` or `moderate` claim
and carries no length flag gets its `<file>#<index>:key` reference in the
ledger's `Questions` column. QUIZ-196 is the template for that half. Then
every question that keys nothing, and every question
`answer-length-stats.mjs` flags, is rewritten in the same index onto an
uncovered keyable claim in the same tier, short-form, with one folklore
distractor where the ledger holds one. A prose key of fourteen words cannot be
levelled by lengthening its distractors without leaving short form, so a
length flag is a rewrite here and not a levelling. Grilled and decided on
2026-09-13. The four questions on system design's
ground and the off-subject idempotency question go first: `backend_engineer.ts#5`, `principal_data_engineer.ts#1`, `#4`,
`#6` and `#8`. Each lands in the line that is thinnest in its tier at the time.
None is deleted, so no reference moves.

Expect nearly all of the forty. The bank is "What is X?" stems keyed to prose
answers, which the keying skill triages as Replace and not Reword, and 33 of
the 40 carry a length flag before any claim is mapped.

**Acceptance Criteria:**
- Every question in the bank keys a `strong` or `moderate` claim and cites it
- `databases` is in `ENABLED_AREAS` in `scripts/generate-citations.mjs`
- `validate-citation-wiring.mjs` and `validate-ledger.mjs` pass, and the
  maturity reads L4
- The five strays no longer ask about consistency across replicas, CAP, the
  dual write or an idempotent endpoint
- The ticket records the grid after, so QUIZ-276 sizes round 1 against it
- The per-category floor is ratcheted to the new measured floor
- `generate-citations.mjs --area databases --dry-run` output is recorded as
  the baseline every later ticket compares against, entry by entry
- `answer-length-stats.mjs` and `question-friction.mjs` are clean across all
  four tier files
- Every `c` is re-read against its own stem as a separate pass

---

### QUIZ-269 · Thirty-three databases answers are guessable from their length
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-272

**Shipped:** 2026-09-13, inside QUIZ-272. `answer-length-stats.mjs` flags
**0 of 40** across all four tier files and `question-friction.mjs` flags 0 of
40. The rewrite landed thirty-eight clean; `application_developer.ts#7` and
`database_engineer.ts#10` were levelled by lengthening or shortening the wrong
answers, and no key was touched. Nothing was left for a separate diff.

**Discovered by:** planning E22 on 2026-09-13

`answer-length-stats.mjs` flags 33 of 40 keyed answers: 7 in
`application_developer.ts`, 7 in `backend_engineer.ts`, 10 in
`database_engineer.ts` and 9 in `principal_data_engineer.ts`. The keys are prose
sentences and the distractors are not. `question-friction.mjs` flags 7 stems
over ten words. This is QUIZ-246's defect in a fourth bank, at five times the
size.

QUIZ-272 rewrites every flagged question, so this ticket is the closing
check: it re-runs both scripts after QUIZ-272 and levels any flag a rewrite
introduced. It expects to touch few questions or none.

**Acceptance Criteria:**
- `answer-length-stats.mjs` flags zero questions in all four tier files
- `question-friction.mjs` flags zero
- Wrong answers are lengthened or shortened to match. **Never shorten the key
  at the cost of accuracy**, and never pad it
- Every fix is in place, so no citation reference moves
- Re-run in every authoring round, and treat a new flag as a defect in that
  round

---

### QUIZ-276 · Grow the databases bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-265, QUIZ-269, QUIZ-272

**Shipped:** 2026-09-13. **72 questions appended, 18 a tier, taking the bank from
40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 17. Domain 406 and server 319 passing.

**The grid, measured by `bank-grid.mjs`:**

| | application_developer | backend_engineer | database_engineer | principal_data_engineer | total |
|---|---|---|---|---|---|
| Queries & SQL | 5 | 5 | 5 | 5 | 20 |
| Indexes & Query Plans | 4 | 5 | 5 | 5 | 19 |
| Schema Design & Constraints | 5 | 5 | 5 | 4 | 19 |
| Transactions & Concurrency Control | 4 | 5 | 5 | 5 | 19 |
| Schema Change & Migrations | 5 | 4 | 4 | 4 | 17 |
| Storage & Durability | 5 | 4 | 4 | 5 | 18 |

**Zero empty cells of 24, floor 17, tier spread 1.00x.** Every line is past ten,
so QUIZ-277 can run. 112 questions key 105 distinct claims, so no claim is
near the ceiling; `claim-usage.mjs` reports zero spent in every line.

**QUIZ-265's scripts ran the round.** The append refused the batch once, on
"What did a study of six engines find?", which QUIZ-272 had already used in
`database_engineer.ts`. Sixteen answers were flagged for length on the first
draft, all keys of one or three words against two-word distractors, and the
levelling script rewrote 48 wrong answers from index 11 up without touching a
key. The entry-level comparison against `HEAD` reads **72 added, 0 changed, 0
removed**. Friction 0 of 112.

**Discovered by:** planning E22 on 2026-09-13

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it must take every line past ten answerable questions so
QUIZ-277 can run. QUIZ-259 is the template, and the four scripts QUIZ-265 lands
run before the append.

**Acceptance Criteria:**
- The bank holds about 112 questions and the tiers stay within a tenth
- No category-by-tier cell is empty, and **the no-empty-cell guard ships in
  this same diff**
- Every category holds more than ten questions
- The per-category floor is ratcheted again
- Every option is hand-read against its stem, and every stem is unique across
  all fourteen banks
- The citation dry run is compared entry by entry against the previous run,
  and no existing entry changed
- No claim carries more than five questions without a declared facet
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-277 · Offer databases topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-276

**Shipped:** 2026-09-13. `topicsPickable: true` in
`frontend/src/quizzes/databases/databases-quiz.definition.ts`, `'databases'`
removed from `UNDER_CONVERSION`, which is empty again, and the frontend bundle
rebuilt in the same diff. Server 319 and frontend 795 passing; the
pickable-equals-categorised guard is green with the list empty. No component
work was needed, as expected since QUIZ-162.

Both conditions from `bank-grid.mjs` held: zero empty cells, and every line at
17 to 20 answerable questions. The accepted consequence stands: a line survives
one sitting a player until QUIZ-278.

**Discovered by:** planning E22 on 2026-09-13

Turn `topicsPickable` on in
`frontend/src/quizzes/databases/databases-quiz.definition.ts` and remove
`'databases'` from `UNDER_CONVERSION`. QUIZ-260 is the template.

**Accepted consequence.** A sitting is ten questions and each line holds about
18 after round 1, so a line survives one sitting a player before the picker
stops offering it. It comes back when QUIZ-278 lands.

**Acceptance Criteria:**
- The lobby offers the databases lines
- A drafted sitting on any one line fills without repeating a question
- `server/tests/drafted-topics.test.js` passes with `'databases'` removed from
  `UNDER_CONVERSION`
- The frontend bundle is rebuilt in the same diff, as `477b7f5` had to do for
  agile

---

### QUIZ-278 · Grow the databases bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-276

**Shipped:** 2026-09-13. **72 questions appended, 18 a tier, three a cell,
taking the bank from 112 to 184.** Every line holds 29 to 32, the floor is
ratcheted to 29, and no claim is at the ceiling. Domain 406 and server 319
passing. Entry comparison against `HEAD`: **72 added, 0 changed, 0 removed**.
Friction 0 of 184.

**Three stems collided on the first draft** ("What is the likely cause?",
"What is the risk?", "What did the comparison show?"), all short
interrogatives other banks already hold. Twenty-four answers were flagged for
length and levelled from index 29 up. One reference was written inverted, a
folklore row as the key and its correction as the distractor; the ledger
validator caught it before the citations were generated, and it was swapped.

**Discovered by:** planning E22 on 2026-09-13

About 72 more, 18 a tier, to a bank of about 184, three a cell. Aim each
question at the cell that is thinnest in its tier and at a claim with a free
slot.

**Acceptance Criteria:**
- The bank holds about 184 questions and the tiers stay within a tenth
- The per-category floor is ratcheted
- Every option is hand-read against its stem, and every stem is unique across
  all fourteen banks
- The citation dry run is compared entry by entry against the previous run,
  and no existing entry changed
- No claim carries more than five questions without a declared facet
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-279 · Grow the databases bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-278

**Shipped:** 2026-09-13. **72 questions appended, 18 a tier, three a cell,
taking the bank from 184 to 256.** Every line holds 41 to 44, the floor is
ratcheted to 41, and no claim is at the ceiling. Domain 406 and server 319
passing. Entry comparison against `HEAD`: **72 added, 0 changed, 0 removed**.
Friction 0 of 256.

One stem collided on the first draft ("What explains the difference?", in
system design). Twenty-three answers were flagged for length and levelled from
index 47 up, three of them twice, since a first levelling that lengthens the
distractors past a one-word key trips the gate the other way.

**Indexes & Query Plans is the line to watch.** It holds fourteen keyable
claims against a target of about 67 questions, which is 4.8 a claim against a
ceiling of five. Rounds 4 and 5 must place its 24 remaining questions on the
claims with two or fewer, and any claim that reaches five needs a declared
facet or the round stops.

**Discovered by:** planning E22 on 2026-09-13

About 72 more, to a bank of about 256. Same shape as QUIZ-278.

**Acceptance Criteria:**
- The bank holds about 256 questions and the tiers stay within a tenth
- The per-category floor is ratcheted
- Every option is hand-read against its stem, and every stem is unique across
  all fourteen banks
- The citation dry run is compared entry by entry against the previous run,
  and no existing entry changed
- No claim carries more than five questions without a declared facet
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-280 · Grow the databases bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-279

**Shipped:** 2026-09-13. **74 questions appended, taking the bank from 256 to
330**, at 82/83/83/82 a tier, which is within a tenth and leaves round 5 an
even 18/17/17/18 to reach 100 each. Every line holds 52 to 59, the floor is
ratcheted to 52. Domain 406 and server 319 passing. Entry comparison against
`HEAD`: **74 added, 0 changed, 0 removed**. Friction 0 of 330 after one setup
was trimmed by four words.

**Indexes & Query Plans took eleven, not twelve.** It holds fourteen keyable
claims and `databases-57` reached the ceiling of five this round, so round 5
places its remaining eleven on the thirteen claims still open. Queries & SQL
took the two spare, and the line totals stay within seven of each other.

Twenty answers were flagged for length and levelled from index 65 up. The
floor was first typed as 53 against a measured 52 and the guard caught it.

**Discovered by:** planning E22 on 2026-09-13

About 72 more, to a bank of about 328. Same shape as QUIZ-278.

**Acceptance Criteria:**
- The bank holds about 328 questions and the tiers stay within a tenth
- The per-category floor is ratcheted
- Every option is hand-read against its stem, and every stem is unique across
  all fourteen banks
- The citation dry run is compared entry by entry against the previous run,
  and no existing entry changed
- No claim carries more than five questions without a declared facet
- `answer-length-stats.mjs` and `question-friction.mjs` are clean

---

### QUIZ-281 · Grow the databases bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-280

**Shipped:** 2026-09-13. **70 questions appended, 18/17/17/18, taking the bank
from 330 to exactly 400 at 100 a tier.** This closes E22. Domain 406 and
server 319 passing. Entry comparison against `HEAD`: **70 added, 0 changed, 0
removed**. Friction 0 of 400, length 0 of 400 after 23 were levelled from
index 83 up.

**The final grid, measured by `bank-grid.mjs`:**

| | application_developer | backend_engineer | database_engineer | principal_data_engineer | total |
|---|---|---|---|---|---|
| Queries & SQL | 16 | 17 | 17 | 16 | 66 |
| Indexes & Query Plans | 16 | 17 | 16 | 16 | 65 |
| Schema Design & Constraints | 17 | 17 | 17 | 16 | 67 |
| Transactions & Concurrency Control | 16 | 17 | 16 | 17 | 66 |
| Schema Change & Migrations | 18 | 16 | 16 | 16 | 66 |
| Storage & Durability | 17 | 16 | 18 | 19 | 70 |

**Zero empty cells of 24, floor 65, tier spread 1.00x.**

**What the next epic needs.** 400 questions key 111 keyable claims at **3.60
a claim**, the same ratio E21 landed on, with **zero uncovered claims and zero
uncited by design**, since the definitional questions the old bank asked were
replaced rather than kept. 54 questions carry a folklore distractor from the
ledger's eighteen rows. Ten claims sit at the ceiling of five, nine of them
in Indexes & Query Plans, which held fourteen keyable claims against a line
of 65 and finished at 4.6 a claim. That line has no headroom: another round
there needs a research pass first, or declared facets.

**Across the five rounds:** 360 questions appended, five stem collisions
refused by the append script, 106 answers levelled by the bounded script,
one inverted reference caught by the ledger validator, one floor typed ahead
of the grid caught by the guard. Every round ran the four QUIZ-265 scripts in
the order the skill names.

**Discovered by:** planning E22 on 2026-09-13

The last 72, to exactly 400 at 100 a tier. This round closes the epic, so it
also records what the next epic needs: the final grid, the claims-a-question
ratio, the uncited-by-design count, and the per-line claim count against the
gate.

**Acceptance Criteria:**
- The bank holds exactly 400 questions at 100 a tier
- The per-category floor is ratcheted to its final value
- Every option is hand-read against its stem, and every stem is unique across
  all fourteen banks
- The citation dry run is compared entry by entry against the previous run,
  and no existing entry changed
- No claim carries more than five questions without a declared facet
- `answer-length-stats.mjs` and `question-friction.mjs` are clean
- `NOW.md` and the E22 row in the epics table record the completion date

---

## E23 — Security Bank Depth

E16 took Software Testing from 121 questions to 400. E17 through E22 ran the
same arc on architecture, observability, code quality, DevOps, agile and
databases, and E22 finished on 2026-09-13. This epic runs it an eighth time, on
`domain/src/security_questions/`.

E23 follows `.claude/skills/converting-a-bank-to-categories/` for the order, the
guard timing and the round size, and
`.claude/skills/keying-a-bank-to-its-ledger/` for the research and the citation
wiring. The ledger sits at L2, so the order is E17's and E21's and not E22's:
**retag first, then research**, because `claim-budget.mjs` reads a ledger and
the first tags, and the retag is what makes its report aim the passes.

Measured on 2026-09-15, before any change:

| | Databases at E22 | Security today |
|---|---|---|
| Questions | 40 | **40** |
| Tiers | 10/10/10/10 | **10/10/10/10** |
| Categories | eighteen free first tags, picker off | **ten free first tags, picker off, 19 empty cells of 40, floor 1** |
| Ledger maturity | none | **L2, two passes, last researched 2026-08-30** |
| Keyable claims | 0 | **47**, 10 `strong` and 37 `moderate`, plus one `contested` |
| Claims in the thinnest line | 0 | **7** |
| Folklore claims | 0 | **7** |
| Boundary column | — | **empty on every row**, which L3 requires |
| Questions that key a claim | 0 | **40 of 40** |
| Questions owned by another bank | 5 | **0**, by hand read |
| Citations enabled | no | **yes**, `security` is in `ENABLED_AREAS` at `scripts/generate-citations.mjs:36` |
| Answers flagged for length | 33 of 40 | **9 of 40** |

The tier order is security_analyst, penetration_tester, security_engineer,
ciso, which is the order `SecurityQuestioner` passes to `TieredQuestioner` as
easy, medium, hard and extreme. The file names are the rung names, so nothing of
the kind QUIZ-179 needed applies here.

**This epic owes no tooling.** The eight scripts under `.claude/skills/*/scripts/`
take a bank directory or a ledger path. `security` is in the research skill's
Scope and in `ENABLED_AREAS`.

**400 is fixed. The count is not, and the ledger decides it.** `CONTEXT.md`
says the count is the number of subjects the ledger grades. The six lines below
are candidates, and every one holds seven or more graded claims today, so the
"probe first" row of the skill does not fire. A shortfall in one line is
answered with another research pass, then with declared facets under
`## Claim ceilings`, then with a merge. Never with a smaller bank.

**E23 is complete, 2026-09-15.** The bank holds 400 questions across six
categories, 66 or 67 each, and the ledger holds 138 rows at L4 with 109 keyable
and 28 folklore, from 47 keyable and 7 folklore at the start. Every one of the
400 questions keys a `strong` or `moderate` claim, at **3.67 questions a claim**,
and zero are uncited by design. Fourteen tickets shipped in one day and one
defect was filed on the way, QUIZ-296. Five claims sit at the ceiling of five:
`-109` and `-111` in Passwords & Authentication, and `-12`, `-44` and `-46` in
Secure Code Review, so those two lines are where the next pass on this bank
starts and it needs research first. Eight banks now hold 400 and six hold about
40.

---

### The boundary with the other banks

ADR 0003 applies: when two banks want one subject, it belongs to the bank whose
ledger already grades its claims. Every neighbouring `*-categories.ts` was read
before the lines below were drawn, and every neighbouring ledger was grepped for
security subjects.

| Subject | Goes to | On the count |
|---|---|---|
| Infrastructure and cloud security smells, Kubernetes misconfiguration, encryption at rest | **devops** | `devops-31`, `-32`, `-36`, `-46` and `-48` at 400-question depth against 0 graded here |
| Release cadence and the vulnerability rate | **devops** | `devops-54` |
| SQL injection and prepared statements | **databases** | `databases-91` and `-92` |
| Alert fatigue in security operations, the on-call incident | **observability** | `observability-41`, and Incident Response & Debugging holds the incident at 400 |
| Code review's effect on post-release defects and design anti-patterns | **code_quality** | `code_quality-02` to `-05` and `-59` |
| Whether review finds *vulnerabilities*, and what makes a security review work | **security**, by a hand-drawn seam | `security-11`, `-12`, `-42` to `-46` and `-48` against 0 in the code quality ledger |

**Two seams are drawn by hand and go into the categories file.** The code
review seam is the outcome variable, decided 2026-09-15: a claim whose measured
outcome is a vulnerability belongs to security, and a claim whose outcome is a
defect, an anti-pattern or a review smell belongs to code quality. So
`security-43` and `-46` stay here although `code_quality-02` and `devops-61`
grade the same review metrics against defects. Security keeps disclosure, time to patch and bug bounty
outcomes, and observability keeps the on-call incident. Security never draws an
infrastructure line.

### The vocabulary

Six lines, cut by where a security outcome is decided: at the login, in the
person, in the reviewer, in the tool, in the design, and in the organisation.
Each line passes all three tests in `CONTEXT.md`. The counts are a hand read of
the ledger's keyable rows.

| Category | Entry rung | Top rung | Keyable today |
|---|---|---|---|
| Passwords & Authentication | what makes a password hard to guess? | an attacker holding an old password derives the replacement, so expiry fails its own goal | **9**, security-25 to -33 |
| Awareness Training & Behaviour | what does awareness training teach? | the behavioural effect is not distinguishable from zero in meta-analysis | **7**, security-18 to -24 |
| Secure Code Review | what is a reviewer asked to look for? | more reviewers on a file predicts more vulnerabilities, not fewer | **8**, security-11, -12, -42 to -46, -48 |
| Automated Vulnerability Detection | what does a scanner report? | most warnings in a vulnerable function are unrelated to its vulnerability | **7**, security-34 to -40 |
| Secure Design & Lifecycle | which phase is cheapest to fix in? | no causal evidence exists that threat modelling makes shipped software safer | **7**, security-01, -02, -08, -13, -14, -41, -47 |
| Practice Adoption & Governance | what does a security policy file do? | mature, maintained and widely used projects gain more from the same practices than small or inactive ones (security-06, since -05 is `contested` and may not key) | **9**, security-03, -04, -06, -07, -09, -10, -15, -16, -17 |

The ledger's `## Open gaps` route to lines: MFA and account recovery to
Passwords & Authentication, cryptographic API misuse to Secure Design &
Lifecycle, supply chain, disclosure and bug bounties to Governance, and the
practitioner-belief folklore pass to all six.

**Static Analysis was rejected as a name, 2026-09-15.** It names a tool class,
which is the second `CONTEXT.md` test. The line is kept as Automated
Vulnerability Detection, which names the problem a machine is asked to solve
and leaves Secure Code Review as the human half of the same problem.

**Governance, Risk & Vulnerability Management was rejected as a name,
2026-09-15.** Three nouns listed is a line drawn around the leftovers. The nine
claims share one subject, how an organisation decides what to do about security
and whether the decision works, and Practice Adoption & Governance names it.

**Cryptography was rejected.** It is settled mathematics with nothing to grade,
as the ledger's own `## Open gaps` says. API misuse, if graded, sits under
Secure Design & Lifecycle.

**Web Application Vulnerabilities and OWASP were rejected.** The subject is
definitional, and SQL injection is on databases' ground.

**Infrastructure & Cloud Security was rejected.** DevOps owns five graded claims
on it at 400-question depth.

**Penetration Testing was rejected.** It is a tier name and a tool, and the
ledger grades nothing on it.

**Incident Response was rejected.** Observability holds the line at 400.
Security disclosure outcomes live inside Governance instead.

**Security Culture was rejected.** It is a facet of every line, so it is a
difficulty band and not a subject.

### The grid, before anything changes

`bank-grid.mjs` reads the first tag and reports ten of them, 19 empty cells of
40 and a floor of 1. That grid measures the tags and not the lines. QUIZ-282
records the grid measured against the six lines after the retag, and it is that
grid the guards and the rounds are sized against.

### The claim budget

400 over six categories is 67 each. `claim-budget.mjs` computes
`ceil(target / 5)`, so `--target 80` gives 16 and `--target 96` gives 20. **The
gate is 16**, the same as every earlier epic.

| | Flag | Claims a category | Bank total | Job |
|---|---|---|---|---|
| The gate | `--target 80` | 16 | 96 | QUIZ-288 cannot pass below it |
| The aim | `--target 96` | 20 | 120 | what a pass is trying to reach |

The gate is **49 keyable claims away from 47.** E21's aimed passes ran at 4.8
claims a query, about ten a pass, so the gate is about five aimed passes, which
is why the research is four tickets and not one.

**Folklore buys no budget.** `folklore`, `contested` and `unsupported` rows may
never key an answer. QUIZ-286 buys distractors and nothing else.

**Every research ticket reports its measured claims-a-pass rate. Below twelve
claims a pass, QUIZ-287 and QUIZ-288 are re-sliced into more tickets.** That
re-slice is authorised here.

**The exit fires on the gate and never on the aim.**

### When a guard ships

The tiers are level at 10/10/10/10, so the balance guard is true the day the
retag lands. The per-category floor lands at whatever QUIZ-282 measures and is
ratcheted by QUIZ-290 before any later round runs. No-empty-cell is false and
ships inside QUIZ-290.

### Append, never insert — and never delete

QUIZ-226 and QUIZ-247 are both still open. A ledger reference is a positional
index, and moving a question above one slides every later reference in that
file onto the wrong stem, with no error and no red test. This bank carries
forty references today.

So every round appends to the end of each tier array, QUIZ-284 rewrites in
place and deletes nothing, and every ticket after QUIZ-282 re-runs
`node scripts/generate-citations.mjs --area security --dry-run` and
`citation-entry-diff.mjs --area security`. Any change to an existing entry is a
shift, and the ticket stops.

### The form of the bank

Nine of forty keys are longer than their distractors, and every one is a
three-word `c` against two-word wrong answers. QUIZ-284 rewrites the nine in
place, and `answer-length-stats.mjs` is the closing check per tier file.

### The rounds

Five rounds of 72, over 24 cells, at three a cell.

| Round | Bank after | Per tier | Per cell |
|---|---|---|---|
| Round 1 | ~112 | ~28 | ~3 |
| Round 2 | ~184 | ~46 | ~3 |
| Round 3 | ~256 | ~64 | ~3 |
| Round 4 | ~328 | ~82 | ~3 |
| Round 5 | 400 | 100 | ~3 |

Authoring is sliced by round, never by tier and never by category, for the
reasons E20 records.

**Every round hand-reads every option against its stem.** Nothing verifies that
the key is the true answer, and nothing can.

**Every round keeps every stem unique across all fourteen banks.** The stem
check in `append-questions.mjs` runs before the append.

**Check answer form with `answer-length-stats.mjs`**, one tier file at a time.

**The tickets below are in dependency order, not id order.**

---

### QUIZ-282 · Group the security bank into six categories
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-15. `security-categories.ts` declares the six lines, the
questioner exposes them, and all forty questions carry the category first and a
free tag second. `'security'` is in `UNDER_CONVERSION`, and
`drafted-topics.test.js` now uses `frontend` as its unconverted proof bank,
since `security` was that proof. Domain 406 and server 319 passing. The
citation dry run reports 40 questions cited, unchanged.

**The grid, measured by `bank-grid.mjs`:**

| | security_analyst | penetration_tester | security_engineer | ciso | total |
|---|---|---|---|---|---|
| Passwords & Authentication | 5 | **0** | **0** | 1 | 6 |
| Awareness Training & Behaviour | 2 | **0** | **0** | 4 | 6 |
| Secure Code Review | **0** | 3 | 3 | 1 | 7 |
| Automated Vulnerability Detection | 1 | 5 | 1 | **0** | 7 |
| Secure Design & Lifecycle | **0** | 2 | 4 | 1 | 7 |
| Practice Adoption & Governance | 2 | **0** | 2 | 3 | 7 |

**Eight empty cells of 24, a per-category floor of 6, tier spread 1.00x.** No
question is provisional: every one keys a security claim, so none sits on
another bank's ground.

**Discovered by:** planning E23 on 2026-09-15

Declare the six lines above in `security-categories.ts`, retag all forty
questions to two tags with the category first, and hold the picker off.
QUIZ-267 is the template.

**Acceptance Criteria:**
- `domain/src/security_questions/security-categories.ts` declares the six
  categories `as const`, a derived type, the six rejected lines with the test
  each failed, and the two hand-drawn seams
- `domain/src/questioners/security-questioner.ts` exposes `readonly categories`
- Every question in the four tier files carries exactly two tags, the category
  first
- `'security'` is in `UNDER_CONVERSION` in `server/tests/drafted-topics.test.js`
- `server/src/domain/dist/**` is rebuilt by `npm run build` in `domain`
- The `Shipped:` note carries the grid `bank-grid.mjs` measures, and any
  provisional question is marked in it
- `generate-citations.mjs --area security --dry-run` reports 40 references,
  unchanged from before the retag
- Domain and server tests pass

---

### QUIZ-283 · Hold the security tiers level and ratchet a per-category floor
**Type:** Test | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-282

**Shipped:** 2026-09-15. `domain/tests/security-bank.test.ts`, six tests: two
tags, a known category, the category first only, no empty category, a floor of
6 and the tiers within a tenth. No-empty-cell is left for QUIZ-290. Domain 412
passing.

**Discovered by:** planning E23 on 2026-09-15

`domain/tests/security-bank.test.ts`, modelled on
`domain/tests/system-design-bank.test.ts`. Only the guards that already pass.

**Acceptance Criteria:**
- Two tags a question, a known category, the category in the first tag only
- A per-category floor at the minimum QUIZ-282 measured
- The tiers within a tenth, with the tolerance a named constant and the draw as
  its reason
- No no-empty-cell guard, which ships in QUIZ-290
- Domain tests pass

---

### QUIZ-284 · Nine security answers are guessable from their length
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-15. Twenty-seven wrong answers levelled to three words, no
key touched, no question moved. `answer-length-stats.mjs` reports 0 of 10 for
each tier file. The citation entry diff reads 0 changed, 0 removed. Domain 412
passing.

**Discovered by:** running `answer-length-stats.mjs` while planning E23 on
2026-09-15. Every flag is a three-word `c` against two-word distractors: ciso 1,
3 and 10; penetration_tester 9 and 10; security_analyst 6 and 10;
security_engineer 7 and 9.

**Acceptance Criteria:**
- The nine options are rewritten in place, no question moves and none is
  deleted
- `answer-length-stats.mjs` reports 0 flagged for each of the four tier files
- `citation-entry-diff.mjs --area security` reads 0 changed and 0 removed
- Domain tests pass

---

### QUIZ-285 · Take the security ledger to L3
**Type:** Research | **Priority:** P1 | **Status:** ✅ Done

**Shipped:** 2026-09-15 as pass 3. Two queries, eight sources, **47 boundaries**
and **eight new rows**: seven `moderate` and one `folklore`. Maturity reads L3 and
`validate-ledger.mjs` passes. Keyable claims go from 47 to 54, so the gate is 42
away. Secure Code Review gained `-56` to `-59` (review coverage against security
bugs, the Chromium case-control attributes, developers not spontaneously
reviewing for security, and which issue kinds review catches). Practice Adoption
& Governance gained `-60` to `-62` on dependency persistence, coordinated
disclosure and issue resolution, plus folklore `-63`. security-05 stays
`contested` with its confounders named; -11 and -45 both hold as breadth against
frequency; -41 keys a claim about the literature. Measured rate: 3.5 keyable
claims a query.

**Discovered by:** planning E23 on 2026-09-15. Every keyable row has `—` in its
Boundary column, and the validator requires boundaries at L3.

**Acceptance Criteria:**
- Every `strong` and `moderate` row in `docs/research/practice/security.md`
  carries a Boundary
- security-05 is settled, either regraded or kept `contested` with the
  attention-against-exposure reading written down
- security-11 against security-45 has its breadth-against-frequency boundary
  stated
- security-41 records how it may be keyed: as a claim about the literature
- Every keyable claim the boundary queries return is graded and added, since a
  moderator is often a new claim, and the ticket reports how many. The exit is
  the boundaries, never a claim count. Decided 2026-09-15
- The research log records the pass and its verbatim queries
- `validate-ledger.mjs` passes at L3

---

### QUIZ-286 · Harvest the folklore the security distractors need
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done

**Shipped:** 2026-09-15 as pass 4. Two queries aimed at the disconnect, fifteen
sources, **six folklore rows** (`-65`, `-67`, `-69`, `-72`, `-80`, `-81`) each
beside the finding that corrects it, and **fourteen findings** banked on the way.
Folklore goes from 8 to 14. Keyable goes from 54 to 68, so the gate is 28 away.
Secure Design & Lifecycle gained five (conceptual misunderstanding over slips,
trust in insecure AI suggestions, app developers' security rationale, forum
snippets, AI shifting security to review) and Practice Adoption & Governance
gained eight (breach effect, developer motivation, six bounty rows). Measured
rate: 7 keyable claims a query, so no re-slice. Folklore per line: Passwords 3,
Awareness 1, Review 1, Automated 1, Design 3, Governance 5.

**Discovered by:** planning E23 on 2026-09-15. Seven folklore rows serve forty
questions today and the ledger's `## Open gaps` names this as the binding
shortage.

**Acceptance Criteria:**
- A practitioner-belief pass on scanner coverage, penetration-test value,
  secure-coding training, MFA and supply chain, graded as the literature returns
  it and never manufactured to fill a quota
- Each new folklore row names the line it serves
- The ticket reports the folklore count per line
- `validate-ledger.mjs` passes

---

### QUIZ-287 · Evidence for the three thinnest security categories
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-282, QUIZ-285

**Shipped:** 2026-09-15 as pass 5. Two queries, 21 sources, **twenty findings
and five folklore rows**. By the time it ran, QUIZ-286 had lifted Secure Design
& Lifecycle to 12, so the pass took the two lines still at 7: Awareness
Training & Behaviour went to 19 (`-84` to `-98`, led by the randomised null on
annual and embedded training, graded `strong` on three converging studies) and
Automated Vulnerability Detection went to 15 (`-99` to `-108`, on how developers
handle warnings, suppressions and false-alarm filters). Keyable claims 88, gate
8 away. Rate 10 keyable a query, no re-slice. Lines: Passwords 9, Awareness 19,
Review 13, Automated 15, Design 12, Governance 20.

**Discovered by:** planning E23 on 2026-09-15

Aimed by `claim-budget.mjs --target 96` after the retag. Awareness Training &
Behaviour, Automated Vulnerability Detection and Secure Design & Lifecycle
hold seven each. Cryptographic API misuse lands under Secure Design if graded.

**Acceptance Criteria:**
- Each of the three lines gains keyable claims toward 20
- The ticket reports the measured claims a pass, and re-slices if below twelve
- Every claim that cites a source in another bank's ledger is sent to that bank
- `validate-ledger.mjs` passes

---

### QUIZ-288 · Take the remaining security categories to the gate
**Type:** Research | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-287

**Shipped:** 2026-09-15 as pass 6. Four queries, 24 sources, **21 findings and
nine folklore rows**. Passwords & Authentication went from 9 to 16 on MFA, its
adoption and account recovery (`-109` to `-118`). Secure Design & Lifecycle went
from 12 to 20 on cryptographic API misuse, graded `strong` on three converging
studies, and ad hoc threat modelling (`-119` to `-128`). Secure Code Review went
from 13 to 16 (`-129` to `-133`), Automated Vulnerability Detection to 17 and
Practice Adoption & Governance to 21. The shift-left cost multiplier is graded
folklore at `-138`: the aimed query returned simulations and position papers and
no measurement. **Keyable claims 109, every line at 16 or more by hand count**,
so the gate holds. `claim-budget.mjs` still reports 6 or 7 a line because it
counts referenced claims only, and QUIZ-289 is what makes it report the ledger.
Rate 5.25 keyable a query. Folklore 28. Lines: Passwords 16, Awareness 19,
Review 16, Automated 17, Design 20, Governance 21.

**Discovered by:** planning E23 on 2026-09-15

Passwords & Authentication via MFA, phishing-resistant factors and account
recovery. Secure Code Review via what makes a security review work. Governance
via supply chain, disclosure, time to patch and bug bounties.

**Acceptance Criteria:**
- `claim-budget.mjs --target 80` reports every line at 16 or more
- The ticket reports the measured claims a pass
- `validate-ledger.mjs` passes

---

### QUIZ-289 · Map the security ledger to the bank at L4
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-284, QUIZ-286, QUIZ-288

**Shipped:** 2026-09-15 as pass 7. Maturity reads L4. All forty questions
already keyed a claim and none rested on folklore, so nothing was rewritten and
no index moved. **69 keyable claims are uncovered** and listed by line in
`## Open gaps`, which is what the rounds draw from. The validator names each as
a warning and passes. `validate-citation-wiring.mjs` passes and the dry run
cites 40 of 40. The displaced CSP question stays displaced: no pass graded a
browser-enforced mitigation.

**Discovered by:** planning E23 on 2026-09-15

The mapping pass. All forty questions key a claim today, so the job is the
uncovered list and the displaced CSP question in `## Open gaps`.

**Acceptance Criteria:**
- Every keyable claim is either referenced or listed as uncovered
- The displaced CSP question is recovered only if a browser-mitigation claim was
  graded, and by append in QUIZ-290, never by insert
- `validate-ledger.mjs` passes at L4 and `validate-citation-wiring.mjs` passes
- `citation-entry-diff.mjs --area security` reads 0 changed and 0 removed

---

### QUIZ-290 · Grow the security bank, round 1 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-283, QUIZ-289

**Shipped:** 2026-09-15. **72 questions appended, 18 a tier, taking the bank from
40 to 112.** The no-empty-cell guard ships in this diff and the floor is
ratcheted to 18. Domain 413 and server 319 passing. `returning-player.test.js`
now uses `frontend` as its 40-question bank, since it hard-coded `security` at
40.

**The grid, measured by `bank-grid.mjs`:**

| | security_analyst | penetration_tester | security_engineer | ciso | total |
|---|---|---|---|---|---|
| Passwords & Authentication | 8 | 3 | 3 | 4 | 18 |
| Awareness Training & Behaviour | 5 | 3 | 3 | 7 | 18 |
| Secure Code Review | 3 | 6 | 6 | 4 | 19 |
| Automated Vulnerability Detection | 4 | 8 | 4 | 3 | 19 |
| Secure Design & Lifecycle | 3 | 5 | 7 | 4 | 19 |
| Practice Adoption & Governance | 5 | 3 | 5 | 6 | 19 |

**Zero empty cells of 24, floor 18, tier spread 1.00x.** Every line is past ten,
so QUIZ-291 can run. 112 questions key 101 distinct claims and `claim-usage.mjs`
reports zero at the ceiling in every line. Twenty-six questions carry a folklore
distractor.

**The scripts ran the round.** The append refused nothing. Twelve answers were
flagged for length on the first draft, all keys of three words against two-word
distractors, and the levelling script rewrote 36 wrong answers from index 11 up
without touching a key. Friction 0 of 112 per tier file. The entry-level
comparison against `HEAD` reads **72 added, 40 changed, 0 removed**, and every
one of the 40 is a `boundary` field going from empty to the L3 text, because the
generated file had not been regenerated since QUIZ-285. No stem moved.

**Found and filed, not fixed:** `append-questions.mjs` writes no comma after the
last existing question, so a tier file whose tenth question ends without one
fails to parse after the append. All four security files did. QUIZ-296.

**Discovered by:** planning E23 on 2026-09-15

About 72 questions, 18 a tier, to a bank of about 112. Round 1's job is the
empty cells, and it must take every line past ten answerable questions so
QUIZ-291 can run. QUIZ-276 is the template.

**Acceptance Criteria:**
- The bank holds about 112 questions and the tiers stay within a tenth
- No category-by-tier cell is empty, and the no-empty-cell guard ships in this
  diff
- The floor is ratcheted to the new minimum
- Every question is appended, none inserted, and the citation entry diff reads
  72 added, 0 changed, 0 removed
- `answer-length-stats.mjs` is clean per tier file
- Domain and server tests pass

---

### QUIZ-291 · Offer the six security topics in the picker
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-290

**Shipped:** 2026-09-15. `security-quiz.definition.ts` gains `topicsPickable:
true` and `UNDER_CONVERSION` is empty again, its resting state. `bank-grid.mjs`
shows every category at 18 or more and no empty cell. Server 319 and frontend
795 passing. No component work: the picker has been one component since
QUIZ-162.

**Discovered by:** planning E23 on 2026-09-15

**Acceptance Criteria:**
- `frontend/src/quizzes/security/security-quiz.definition.ts` gains
  `topicsPickable: true`
- `'security'` leaves `UNDER_CONVERSION`
- `bank-grid.mjs` shows every category past ten and no empty cell
- Frontend and server tests pass

---

### QUIZ-292 · Grow the security bank, round 2 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-290

**Shipped:** 2026-09-15. **72 appended, 18 a tier, 112 to 184.** Floor ratcheted
to 30, zero empty cells, tier spread 1.00x. Every line holds 30 or 31. The
append refused two stems already in system design and agile, reworded before
the apply. Ten answers flagged for length on the first draft, levelled from
index 29 up without touching a key. Friction 0 of 46 per file. Entry diff
**72 added, 0 changed, 0 removed**. 184 questions over 106 claims, none at the
ceiling. Domain 413 and server 319 passing.

**Discovered by:** planning E23 on 2026-09-15

About 72 appended, to about 184. Same criteria as QUIZ-290 less the guard, and
the floor ratchets.

---

### QUIZ-293 · Grow the security bank, round 3 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-292

**Shipped:** 2026-09-15. **72 appended, 18 a tier, 184 to 256.** Floor ratcheted
to 42, zero empty cells, tier spread 1.00x. Aimed at claims still carrying one
question, and every one of the 109 keyable claims now carries at least one. The
append refused three stems, one already in this bank and two in agile and
system design, reworded before the apply. Fourteen answers flagged for length,
levelled from index 47 up. Friction 0 of 64 per file. Entry diff **72 added, 0
changed, 0 removed**. None at the ceiling. Domain 413 and server 319 passing.

**Discovered by:** planning E23 on 2026-09-15

About 72 appended, to about 256. The floor ratchets.

---

### QUIZ-294 · Grow the security bank, round 4 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-293

**Shipped:** 2026-09-15. **72 appended, 18 a tier, 256 to 328.** Floor ratcheted
to 54, zero empty cells, tier spread 1.00x. The append refused nothing.
Seventeen answers flagged for length, levelled from index 65 up, and three
stems or setups over the friction budget shortened by hand before the
citations were regenerated. Friction 0 of 82 per file. Entry diff **72 added, 0
changed, 0 removed**. None at the ceiling. Domain 413 and server 319 passing.

**Discovered by:** planning E23 on 2026-09-15

About 72 appended, to about 328. The floor ratchets.

---

### QUIZ-295 · Grow the security bank, round 5 of five
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-294

**Shipped:** 2026-09-15. **72 appended, 18 a tier, 328 to exactly 400, 100 a
tier.** Floor ratcheted to 66, where every category holds 66 or 67. Zero empty
cells, tier spread 1.00x. The append refused one stem already in observability,
reworded. Twenty-two answers flagged for length, levelled from index 83 up, and
two setups and one stem over the friction budget shortened by hand. Friction 0
of 100 per file, no em or en dash in any file. Entry diff **72 added, 0 changed,
0 removed**. Five claims reached the ceiling of five: `-109` and `-111` in
Passwords & Authentication, `-12`, `-44` and `-46` in Secure Code Review, which
is where the next pass on this bank starts. Domain 413, server 319 and frontend
795 passing. `NOW.md` and the E23 rows record the completion.

**Discovered by:** planning E23 on 2026-09-15

To exactly 400, 100 a tier. The floor ratchets. `NOW.md` and the E23 row in
the epics table record the completion date, and the E23 header gains a
completion paragraph with the final questions-a-claim ratio and the line
nearest its ceiling, which is where the next pass on this bank starts.

---

## E24 — AI-Assisted Developer Track

Filed on 2026-10-31 from a planning question: what does a new path for AI
prompting involve? QUIZ-084 opened the ledger at L1. Nothing after it was
filed. The user chose a second role track over a branch on the Backend
Developer track.

**Widened the same day.** The user asked for a track as full as the Backend
Developer track, with its own quiz types, and chose ten branches:

| Branch | Depends on |
|---|---|
| `prompting` | — |
| `llm-fundamentals` | — |
| `context-retrieval` | `llm-fundamentals` |
| `llm-evaluation` | `llm-fundamentals` |
| `llm-apis` | `llm-fundamentals` |
| `ai-code-review` | `prompting` |
| `ai-workflow` | `prompting` |
| `ai-governance` | `prompting` |
| `agentic-coding` | `llm-apis`, `context-retrieval` |
| `ai-security` | `agentic-coding` |

Each branch is two tickets: a ledger to L2, then a branch on the track keyed to
it. The ledger is usable alone as a graded answer, as QUIZ-084 was. A branch
ticket depends on the branch tickets of its prerequisites, because
`trackProblems` rejects a dependency that is not a branch of the track.

**Two banks may not own one subject (ADR 0003).** The security ledger already
grades AI-generated code claims (`security-48`, `-68`, `-75`, `-135`), and
the code quality ledger grades claims on the impact of AI-assisted coding. The
ledger tickets for `ai-code-review`, `ai-workflow` and `ai-security` settle
those lines before any claim is graded.

A bank, a questioner and a track entry are one ticket here, not three. A bank
that no track names is unreachable, so the layer split in "How tickets are
split" applies.

---

### QUIZ-305 · Take the prompting ledger to L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning E24 on 2026-10-31. `prompting.md` says that no
question may come from an L1 grade, and every grade there rests on one query.

**Value alone:** a graded answer to six beliefs that practitioners hold about
prompting, useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- The pass aims at practitioner belief, one query for each of the six
  candidates in `## Open gaps` of `docs/research/practice/prompting.md`
- One further query covers multi-turn and agentic use
- Every new claim names the model generation it was measured on
- `-18` and `-27` rest on more than two studies, or keep `contested` with
  the reason logged
- `Maturity:` reads L2, and `## Open gaps` is rewritten for L3
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/prompting.md`
- **One rung only.** No questions are authored in this ticket

**Shipped:** 2026-10-31, by a parallel session. `docs/research/practice/prompting.md` at
Maturity L2 after two passes, 77 claims: 10 strong, 51 moderate, 3 contested, 13 folklore.
`validate-ledger.mjs` passes. The evidence skill **Scope** names `prompting` (`8cd8cd3`).

---

### QUIZ-306 · Open an AI-Assisted Developer track with a prompting branch
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-305
**Discovered by:** planning E24 on 2026-10-31.

**Value alone:** a player who opens `?track=ai-assisted-developer` sits a
prompting quiz keyed to evidence, inside a track that rates it. The track id is
an assumption made at filing and is open to change.

Today `roleTracks` in `domain/src/role-track.ts` holds one track, and
`LINKABLE_TRACKS` in `frontend/src/track-link.ts` is a second list of the
same ids. `/api/track` in `server/src/app.js` already returns 404 for an id
that `trackById` does not know.

**Acceptance Criteria:**
- `domain/src/prompting_questions/{junior,mid,senior,staff}.ts` exist, the
  path that the ledger `Banks:` line names, with 10 questions a tier
- Every question is keyed to a claim graded at L2, per
  `keying-a-bank-to-its-ledger`
- The quiz is wired per `adding-a-quiz`: `questioner-factory.ts`,
  `quiz-registry.ts` and `frontend/src/quizzes/prompting/`
- A second `RoleTrack` in `roleTracks` holds the `prompting` branch alone.
  Later E24 tickets add the other nine. `trackProblems` returns an empty list
- `LINKABLE_TRACKS` names the new track
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-10-31. `aiAssistedDeveloperTrack` in `domain/src/role-track.ts`
draws all ten branches and is in `roleTracks`. `LINKABLE_TRACKS` names it. The
factory builds a role test per track, and `RoleTrack.vue` starts the role test of
the track it shows. `prompting_questions/` holds 40 questions keyed to the L2
ledger. Domain 434 tests, server 319, frontend 697 and Playwright 43 pass (`3836617`).

---

### QUIZ-307 · Let a player choose a track at `/`
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-306
**Discovered by:** planning E24 on 2026-10-31. NOW.md names a second track as
the moment that `/` needs a chooser.

`DEFAULT_TRACK` in `frontend/src/track-link.ts` opens the Backend Developer
track while there is only one. With two tracks, a player who opens `/` cannot
find the second track without its link.

**Value alone:** both tracks are reachable from the page that the app opens on.

**Acceptance Criteria:**
- `/` with no `?track=` shows one entry for each track in `roleTracks`
- Choosing an entry opens that track, and its link carries `?track=`
- `/?track=<known id>` opens that track directly, as today
- Tests, build and linter pass in `frontend/`, and the Playwright suite passes

**Shipped:** 2026-10-31. The chooser shipped dormant with QUIZ-308 and shows now
that `LINKABLE_TRACKS` holds two tracks. Each entry is a plain `?track=` link,
so the URL carries the choice. `e2e/support/candidate.ts` enters a track by its
link. Domain 434 tests, server 319, frontend 697 and Playwright 43 pass (`3836617`).

---

### QUIZ-308 · An unknown `?track=` id shows not found instead of the default track
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-306
**Discovered by:** planning E24 on 2026-10-31. NOW.md names a second track as
the moment that an unknown id must stop falling back.

`trackFromLocation` in `frontend/src/track-link.ts` returns null for an id
that is not in `LINKABLE_TRACK_IDS`, so a mistyped link opens the Backend
Developer track. With one track that was harmless. With two, a player who
mistypes the AI-Assisted Developer link sits the wrong track and is not told.

**Value alone:** a broken track link says that it is broken.

**Acceptance Criteria:**
- `?track=<unknown id>` shows a not-found screen with a link to `/`
- No `?track=` at all still opens the app as it does today
- A test covers the unknown id, and one covers the missing parameter
- Tests, build and linter pass in `frontend/`

**Shipped:** 2026-10-31. `trackFromLocation` in `frontend/src/track-link.ts` returns
`none`, `unknown` or a track, and `GamePage.vue` opens `#track-not-found` with a
link to `/` for `unknown`. The QUIZ-307 chooser shipped in the same change and
stays dormant until a second track exists. Frontend 697 tests pass, the build
passes, and `e2e/role-track.spec.ts` passes 15. `frontend/` has no linter.

---


### QUIZ-309 · Open a How LLMs Work evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** widening E24 on 2026-10-31.

The ledger for the `llm-fundamentals` branch. It covers tokens, context windows, sampling and temperature, hallucination, and how a model generation changes a finding.

**Value alone:** a graded answer to what is known about how llms work,
useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `llm_fundamentals`, with
  its bounds
- `docs/research/practice/llm_fundamentals.md` exists at Maturity L2, following
  `references/ledger-template.md`, with `Banks:` naming
  `domain/src/llm_fundamentals_questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief, so folklore rows are earned
- Every claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/llm_fundamentals.md`
- No questions are authored in this ticket

**Shipped:** 2026-10-31, by a parallel session. `docs/research/practice/llm_fundamentals.md` at
Maturity L2 after two passes, 41 claims: 8 strong, 24 moderate, 1 contested, 8 folklore.
`validate-ledger.mjs` passes. The evidence skill **Scope** names `llm_fundamentals` (`8cd8cd3`).

---

### QUIZ-310 · Add the How LLMs Work branch to the AI-Assisted Developer track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-309, QUIZ-306
**Discovered by:** widening E24 on 2026-10-31.

**Value alone:** a player on `?track=ai-assisted-developer` can sit the
How LLMs Work branch, rated like every other branch.

**Acceptance Criteria:**
- `domain/src/llm_fundamentals_questions/{junior,mid,senior,staff}.ts` exist with 10
  questions a tier, each keyed to a claim in the QUIZ-309 ledger
- The quiz is wired per `adding-a-quiz`
- The track gains a `llm-fundamentals` branch labelled How LLMs Work, and
  `trackProblems` returns an empty list
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-10-31. `domain/src/llm_fundamentals_questions/` holds 40 questions keyed to
the ledger, authored by the same session as the ledger. The coordinator wired
`llm-fundamentals` into the factory, the registry and the track, and enabled `llm_fundamentals`
in `scripts/generate-citations.mjs`. `validate-quiz.mjs` passes it. Domain 434 tests, server 319, frontend 697 and Playwright 43 pass (`3836617`).

---

### QUIZ-311 · Open a Context & Retrieval evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** widening E24 on 2026-10-31.

The ledger for the `context-retrieval` branch. It covers retrieval augmentation, embeddings, what to put in a context window, and how long contexts degrade.

**Value alone:** a graded answer to what is known about context & retrieval,
useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `context_retrieval`, with
  its bounds
- `docs/research/practice/context_retrieval.md` exists at Maturity L2, following
  `references/ledger-template.md`, with `Banks:` naming
  `domain/src/context_retrieval_questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief, so folklore rows are earned
- Every claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/context_retrieval.md`
- No questions are authored in this ticket

**Shipped:** 2026-10-31, by a parallel session. `docs/research/practice/context_retrieval.md` at
Maturity L2 after two passes, 54 claims: 15 strong, 28 moderate, 1 contested, 1 unsupported, 9 folklore.
`validate-ledger.mjs` passes. The evidence skill **Scope** names `context_retrieval` (`8cd8cd3`).

---

### QUIZ-312 · Add the Context & Retrieval branch to the AI-Assisted Developer track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-311, QUIZ-310
**Discovered by:** widening E24 on 2026-10-31.

**Value alone:** a player on `?track=ai-assisted-developer` can sit the
Context & Retrieval branch, rated like every other branch.

**Acceptance Criteria:**
- `domain/src/context_retrieval_questions/{junior,mid,senior,staff}.ts` exist with 10
  questions a tier, each keyed to a claim in the QUIZ-311 ledger
- The quiz is wired per `adding-a-quiz`
- The track gains a `context-retrieval` branch labelled Context & Retrieval depending on `llm-fundamentals`, and
  `trackProblems` returns an empty list
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-10-31. `domain/src/context_retrieval_questions/` holds 40 questions keyed to
the ledger, authored by the same session as the ledger. The coordinator wired
`context-retrieval` into the factory, the registry and the track, and enabled `context_retrieval`
in `scripts/generate-citations.mjs`. `validate-quiz.mjs` passes it. Domain 434 tests, server 319, frontend 697 and Playwright 43 pass (`3836617`).

---

### QUIZ-313 · Open a Evaluating LLM Output evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** widening E24 on 2026-10-31.

The ledger for the `llm-evaluation` branch. It covers eval sets, a model used as a judge, testing nondeterministic output, and benchmark contamination.

**Value alone:** a graded answer to what is known about evaluating llm output,
useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `llm_evaluation`, with
  its bounds
- `docs/research/practice/llm_evaluation.md` exists at Maturity L2, following
  `references/ledger-template.md`, with `Banks:` naming
  `domain/src/llm_evaluation_questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief, so folklore rows are earned
- Every claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/llm_evaluation.md`
- No questions are authored in this ticket

**Shipped:** 2026-10-31, by a parallel session. `docs/research/practice/llm_evaluation.md` at
Maturity L2 after two passes, 48 claims: 6 strong, 32 moderate, 3 contested, 7 folklore.
`validate-ledger.mjs` passes. The evidence skill **Scope** names `llm_evaluation` (`8cd8cd3`).

---

### QUIZ-314 · Add the Evaluating LLM Output branch to the AI-Assisted Developer track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-313, QUIZ-310
**Discovered by:** widening E24 on 2026-10-31.

**Value alone:** a player on `?track=ai-assisted-developer` can sit the
Evaluating LLM Output branch, rated like every other branch.

**Acceptance Criteria:**
- `domain/src/llm_evaluation_questions/{junior,mid,senior,staff}.ts` exist with 10
  questions a tier, each keyed to a claim in the QUIZ-313 ledger
- The quiz is wired per `adding-a-quiz`
- The track gains a `llm-evaluation` branch labelled Evaluating LLM Output depending on `llm-fundamentals`, and
  `trackProblems` returns an empty list
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-10-31. `domain/src/llm_evaluation_questions/` holds 40 questions keyed to
the ledger, authored by the same session as the ledger. The coordinator wired
`llm-evaluation` into the factory, the registry and the track, and enabled `llm_evaluation`
in `scripts/generate-citations.mjs`. `validate-quiz.mjs` passes it. Domain 434 tests, server 319, frontend 697 and Playwright 43 pass (`3836617`).

---

### QUIZ-315 · Open a Building on LLM APIs evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** widening E24 on 2026-10-31.

The ledger for the `llm-apis` branch. It covers tool calls, structured output, streaming, cost, caching and rate limits.

**Value alone:** a graded answer to what is known about building on llm apis,
useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `llm_apis`, with
  its bounds
- `docs/research/practice/llm_apis.md` exists at Maturity L2, following
  `references/ledger-template.md`, with `Banks:` naming
  `domain/src/llm_apis_questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief, so folklore rows are earned
- Every claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/llm_apis.md`
- No questions are authored in this ticket

**Shipped:** 2026-10-31, by a parallel session. `docs/research/practice/llm_apis.md` at
Maturity L2 after two passes, 49 claims: 7 strong, 35 moderate, 1 contested, 6 folklore.
`validate-ledger.mjs` passes. The evidence skill **Scope** names `llm_apis` (`8cd8cd3`).

---

### QUIZ-316 · Add the Building on LLM APIs branch to the AI-Assisted Developer track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-315, QUIZ-310
**Discovered by:** widening E24 on 2026-10-31.

**Value alone:** a player on `?track=ai-assisted-developer` can sit the
Building on LLM APIs branch, rated like every other branch.

**Acceptance Criteria:**
- `domain/src/llm_apis_questions/{junior,mid,senior,staff}.ts` exist with 10
  questions a tier, each keyed to a claim in the QUIZ-315 ledger
- The quiz is wired per `adding-a-quiz`
- The track gains a `llm-apis` branch labelled Building on LLM APIs depending on `llm-fundamentals`, and
  `trackProblems` returns an empty list
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-10-31. `domain/src/llm_apis_questions/` holds 40 questions keyed to
the ledger, authored by the same session as the ledger. The coordinator wired
`llm-apis` into the factory, the registry and the track, and enabled `llm_apis`
in `scripts/generate-citations.mjs`. `validate-quiz.mjs` passes it. Domain 434 tests, server 319, frontend 697 and Playwright 43 pass (`3836617`).

---

### QUIZ-317 · Open a Reviewing AI-Generated Code evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** widening E24 on 2026-10-31.

The ledger for the `ai-code-review` branch. It covers defects in generated code, review effort, trust in suggestions, and what review misses.

**Value alone:** a graded answer to what is known about reviewing ai-generated code,
useful whether or not a question is ever written from it.

**Overlap to settle first.** The security ledger grades `security-48`, `-68`, `-75` and `-135` on AI-generated code. Read `domain/src/security_questions/security-categories.ts` and settle which ledger owns each claim before grading (ADR 0003).

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `ai_code_review`, with
  its bounds
- `docs/research/practice/ai_code_review.md` exists at Maturity L2, following
  `references/ledger-template.md`, with `Banks:` naming
  `domain/src/ai_code_review_questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief, so folklore rows are earned
- Every claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/ai_code_review.md`
- No questions are authored in this ticket

**Shipped:** 2026-10-31, by a parallel session. `docs/research/practice/ai_code_review.md` at
Maturity L2 after two passes, 47 claims: 5 strong, 31 moderate, 2 contested, 9 folklore.
`validate-ledger.mjs` passes. The evidence skill **Scope** names `ai_code_review` (`8cd8cd3`).

---

### QUIZ-318 · Add the Reviewing AI-Generated Code branch to the AI-Assisted Developer track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-317, QUIZ-306, 
**Discovered by:** widening E24 on 2026-10-31.

**Value alone:** a player on `?track=ai-assisted-developer` can sit the
Reviewing AI-Generated Code branch, rated like every other branch.

**Acceptance Criteria:**
- `domain/src/ai_code_review_questions/{junior,mid,senior,staff}.ts` exist with 10
  questions a tier, each keyed to a claim in the QUIZ-317 ledger
- The quiz is wired per `adding-a-quiz`
- The track gains a `ai-code-review` branch labelled Reviewing AI-Generated Code depending on `prompting`, and
  `trackProblems` returns an empty list
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-10-31. `domain/src/ai_code_review_questions/` holds 40 questions keyed to
the ledger, authored by the same session as the ledger. The coordinator wired
`ai-code-review` into the factory, the registry and the track, and enabled `ai_code_review`
in `scripts/generate-citations.mjs`. `validate-quiz.mjs` passes it. Domain 434 tests, server 319, frontend 697 and Playwright 43 pass (`3836617`).

---

### QUIZ-319 · Open a AI-Assisted Workflow evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** widening E24 on 2026-10-31.

The ledger for the `ai-workflow` branch. It covers measured productivity, which tasks gain and which lose, onboarding, and skill atrophy.

**Value alone:** a graded answer to what is known about ai-assisted workflow,
useful whether or not a question is ever written from it.

**Overlap to settle first.** The code quality ledger grades claims on the impact of AI-assisted coding. Read `domain/src/code_quality_questions/code-quality-categories.ts` and settle the line before grading (ADR 0003).

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `ai_workflow`, with
  its bounds
- `docs/research/practice/ai_workflow.md` exists at Maturity L2, following
  `references/ledger-template.md`, with `Banks:` naming
  `domain/src/ai_workflow_questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief, so folklore rows are earned
- Every claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/ai_workflow.md`
- No questions are authored in this ticket

**Shipped:** 2026-10-31, by a parallel session. `docs/research/practice/ai_workflow.md` at
Maturity L2 after two passes, 31 claims: 3 strong, 20 moderate, 3 contested, 5 folklore.
`validate-ledger.mjs` passes. The evidence skill **Scope** names `ai_workflow` (`8cd8cd3`).

---

### QUIZ-320 · Add the AI-Assisted Workflow branch to the AI-Assisted Developer track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-319, QUIZ-306, 
**Discovered by:** widening E24 on 2026-10-31.

**Value alone:** a player on `?track=ai-assisted-developer` can sit the
AI-Assisted Workflow branch, rated like every other branch.

**Acceptance Criteria:**
- `domain/src/ai_workflow_questions/{junior,mid,senior,staff}.ts` exist with 10
  questions a tier, each keyed to a claim in the QUIZ-319 ledger
- The quiz is wired per `adding-a-quiz`
- The track gains a `ai-workflow` branch labelled AI-Assisted Workflow depending on `prompting`, and
  `trackProblems` returns an empty list
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-10-31. `domain/src/ai_workflow_questions/` holds 40 questions keyed to
the ledger, authored by the same session as the ledger. The coordinator wired
`ai-workflow` into the factory, the registry and the track, and enabled `ai_workflow`
in `scripts/generate-citations.mjs`. `validate-quiz.mjs` passes it. Domain 434 tests, server 319, frontend 697 and Playwright 43 pass (`3836617`).

---

### QUIZ-321 · Open a Responsible AI evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** widening E24 on 2026-10-31.

The ledger for the `ai-governance` branch. It covers licensing of generated code, privacy of prompts and data, and the EU AI Act.

**Value alone:** a graded answer to what is known about responsible ai,
useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `ai_governance`, with
  its bounds
- `docs/research/practice/ai_governance.md` exists at Maturity L2, following
  `references/ledger-template.md`, with `Banks:` naming
  `domain/src/ai_governance_questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief, so folklore rows are earned
- Every claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/ai_governance.md`
- No questions are authored in this ticket

**Shipped:** 2026-10-31, by a parallel session. `docs/research/practice/ai_governance.md` at
Maturity L2 after two passes, 37 claims: 4 strong, 27 moderate, 6 folklore.
`validate-ledger.mjs` passes. The evidence skill **Scope** names `ai_governance` (`8cd8cd3`).

---

### QUIZ-322 · Add the Responsible AI branch to the AI-Assisted Developer track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-321, QUIZ-306, 
**Discovered by:** widening E24 on 2026-10-31.

**Value alone:** a player on `?track=ai-assisted-developer` can sit the
Responsible AI branch, rated like every other branch.

**Acceptance Criteria:**
- `domain/src/ai_governance_questions/{junior,mid,senior,staff}.ts` exist with 10
  questions a tier, each keyed to a claim in the QUIZ-321 ledger
- The quiz is wired per `adding-a-quiz`
- The track gains a `ai-governance` branch labelled Responsible AI depending on `prompting`, and
  `trackProblems` returns an empty list
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-10-31. `domain/src/ai_governance_questions/` holds 40 questions keyed to
the ledger, authored by the same session as the ledger. The coordinator wired
`ai-governance` into the factory, the registry and the track, and enabled `ai_governance`
in `scripts/generate-citations.mjs`. `validate-quiz.mjs` passes it. Domain 434 tests, server 319, frontend 697 and Playwright 43 pass (`3836617`).

---

### QUIZ-323 · Open a Agents & Tool Use evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** widening E24 on 2026-10-31.

The ledger for the `agentic-coding` branch. It covers agent loops, tool use, the Model Context Protocol, autonomy levels and guardrails, and multi-turn degradation.

**Value alone:** a graded answer to what is known about agents & tool use,
useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `agentic_coding`, with
  its bounds
- `docs/research/practice/agentic_coding.md` exists at Maturity L2, following
  `references/ledger-template.md`, with `Banks:` naming
  `domain/src/agentic_coding_questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief, so folklore rows are earned
- Every claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/agentic_coding.md`
- No questions are authored in this ticket

**Shipped:** 2026-10-31, by a parallel session. `docs/research/practice/agentic_coding.md` at
Maturity L2 after two passes, 52 claims: 4 strong, 37 moderate, 1 contested, 10 folklore.
`validate-ledger.mjs` passes. The evidence skill **Scope** names `agentic_coding` (`8cd8cd3`).

---

### QUIZ-324 · Add the Agents & Tool Use branch to the AI-Assisted Developer track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-323, QUIZ-316, QUIZ-312
**Discovered by:** widening E24 on 2026-10-31.

**Value alone:** a player on `?track=ai-assisted-developer` can sit the
Agents & Tool Use branch, rated like every other branch.

**Acceptance Criteria:**
- `domain/src/agentic_coding_questions/{junior,mid,senior,staff}.ts` exist with 10
  questions a tier, each keyed to a claim in the QUIZ-323 ledger
- The quiz is wired per `adding-a-quiz`
- The track gains a `agentic-coding` branch labelled Agents & Tool Use depending on `llm-apis` and `context-retrieval`, and
  `trackProblems` returns an empty list
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-10-31. `domain/src/agentic_coding_questions/` holds 40 questions keyed to
the ledger, authored by the same session as the ledger. The coordinator wired
`agentic-coding` into the factory, the registry and the track, and enabled `agentic_coding`
in `scripts/generate-citations.mjs`. `validate-quiz.mjs` passes it. Domain 434 tests, server 319, frontend 697 and Playwright 43 pass (`3836617`).

---

### QUIZ-325 · Open a AI Security evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** widening E24 on 2026-10-31.

The ledger for the `ai-security` branch. It covers prompt injection, data exfiltration through tools, and poisoned models or packages.

**Value alone:** a graded answer to what is known about ai security,
useful whether or not a question is ever written from it.

**Overlap to settle first.** The security bank owns the security of code a developer writes. This branch owns attacks on a system that runs a model. Read `domain/src/security_questions/security-categories.ts` and record the line (ADR 0003).

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `ai_security`, with
  its bounds
- `docs/research/practice/ai_security.md` exists at Maturity L2, following
  `references/ledger-template.md`, with `Banks:` naming
  `domain/src/ai_security_questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief, so folklore rows are earned
- Every claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/ai_security.md`
- No questions are authored in this ticket

**Shipped:** 2026-10-31, by a parallel session. `docs/research/practice/ai_security.md` at
Maturity L2 after two passes, 51 claims: 11 strong, 28 moderate, 1 contested, 11 folklore.
`validate-ledger.mjs` passes. The evidence skill **Scope** names `ai_security` (`8cd8cd3`).

---

### QUIZ-326 · Add the AI Security branch to the AI-Assisted Developer track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-325, QUIZ-324
**Discovered by:** widening E24 on 2026-10-31.

**Value alone:** a player on `?track=ai-assisted-developer` can sit the
AI Security branch, rated like every other branch.

**Acceptance Criteria:**
- `domain/src/ai_security_questions/{junior,mid,senior,staff}.ts` exist with 10
  questions a tier, each keyed to a claim in the QUIZ-325 ledger
- The quiz is wired per `adding-a-quiz`
- The track gains a `ai-security` branch labelled AI Security depending on `agentic-coding`, and
  `trackProblems` returns an empty list
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-10-31. `domain/src/ai_security_questions/` holds 40 questions keyed to
the ledger, authored by the same session as the ledger. The coordinator wired
`ai-security` into the factory, the registry and the track, and enabled `ai_security`
in `scripts/generate-citations.mjs`. `validate-quiz.mjs` passes it. Domain 434 tests, server 319, frontend 697 and Playwright 43 pass (`3836617`).

---

## E25 — Vibe and Agentic Coding

Filed on 2026-11-01 from a planning question: what does a path for a developer
who writes a plan and then lets the agent go involve? The user chose to widen
the AI-Assisted Developer track over a third track.

**Why two branches and one ledger pass, not a track.** Most agentic subjects
already have an owner under ADR 0003. `agentic_coding` owns agent loops,
guardrails, autonomy levels, verifier gaming (`-42`) and constraints enforced
in the environment (`-39`). `ai_code_review` owns review, `ai_workflow` owns
productivity, and `security` owns the vulnerability rate of generated code. Two
subjects have no owner: code built without a read of the code, and what a
developer writes before the hand-off. Each gets a branch. Harnesses, sandboxes,
permissions and parallel agents stay in `agentic_coding`, which needs a further
pass rather than a rival ledger.

**The evidence argues with the premise.** `agentic_coding-50` grades "hand the
agent the whole task in one go" as folklore, and `-47` says that staying in the
loop resolves more issues. The new branches test when unattended hand-off holds
and when it fails. They do not assume that it works.

| Branch | Depends on |
|---|---|
| `vibe-coding` | `prompting` |
| `agent-specs` | `agentic-coding` |

The track goes from ten branches to twelve. Each branch is two tickets, a
ledger to L2 and then a branch keyed to it, as in E24.

---

### QUIZ-327 · Open a Vibe Coding evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning E25 on 2026-11-01.

The ledger for the `vibe-coding` branch. It covers software built from prompts
by a developer who does not read the generated code: who builds this way,
prototype against production use, the measured quality and maintainability of
the result, and the point at which a builder must start to read the code.

**Value alone:** a graded answer to what is known about vibe coding, useful
whether or not a question is ever written from it.

**Overlap to settle first (ADR 0003).** `security` owns the vulnerability rate
of generated code (`security-48`, `-68`, `-75`, `-135`). `ai_code_review` owns
what a review of generated code catches. `ai_workflow` owns productivity and
skill atrophy. Read those three ledgers and record the line before any claim is
graded. This ledger owns the outcome of not reading the code at all.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `vibe_coding`,
  with its bounds
- `docs/research/practice/vibe_coding.md` exists at Maturity L2, following
  `references/ledger-template.md`, with `Banks:` naming
  `domain/src/vibe_coding_questions/{junior,mid,senior,staff}.ts`
- The overlap line is written in the ledger header
- At least one pass aims at practitioner belief, so folklore rows are earned
- Every claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/vibe_coding.md`
- No questions are authored in this ticket

**Shipped:** 2026-11-01, by a parallel agent. `docs/research/practice/vibe_coding.md` at
Maturity L2 after two passes, 37 claims: 1 strong, 28 moderate, 1 contested, 7 folklore.
The overlap line is in the header. `validate-ledger.mjs` passes. The evidence skill
**Scope** names `vibe_coding` (`9d64ab0`).

---

### QUIZ-328 · Add the Vibe Coding branch to the AI-Assisted Developer track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-327, QUIZ-306
**Discovered by:** planning E25 on 2026-11-01.

**Value alone:** a player on `?track=ai-assisted-developer` can sit the Vibe
Coding branch, rated like every other branch.

**Acceptance Criteria:**
- `domain/src/vibe_coding_questions/{junior,mid,senior,staff}.ts` exist with
  10 questions a tier, each keyed to a claim in the QUIZ-327 ledger
- The quiz is wired per `adding-a-quiz`, and `vibe_coding` is enabled in
  `scripts/generate-citations.mjs`
- The track gains a `vibe-coding` branch labelled Vibe Coding depending on
  `prompting`, and `trackProblems` returns an empty list
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-11-01. `domain/src/vibe_coding_questions/` holds 40 questions keyed to
29 claims, with all 7 folklore rows placed as distractors. The coordinator wired
`vibe-coding` into the factory, the registry and the track, and enabled `vibe_coding`
in `scripts/generate-citations.mjs`. `validate-quiz.mjs` passes it. Domain 438 tests, server 319 and frontend 697 pass. The domain linter reports 0 errors after `f8fefdf` removed 4 that predated E25. Playwright passes 46 and skips 1, a Likert journey that no branch starts, and both new branches reach their own results screens (`edbdcc6`).

---

### QUIZ-329 · Open an Agent Specs & Planning evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning E25 on 2026-11-01.

The ledger for the `agent-specs` branch. It covers what a developer writes
before a hand-off to an agent: the specification, the plan, the breakdown into
tasks, and acceptance criteria that the agent can check.

**Value alone:** a graded answer to what a good hand-off contains, useful
whether or not a question is ever written from it.

**Overlap to settle first (ADR 0003).** `prompting` owns the wording and
format of one prompt. `agentic_coding` owns checkpoints during a run (`-47`,
`-50`) and context files (`-14`, `-16`, `-17`). Read both ledgers and record
the line before any claim is graded. This ledger owns the document written
before the run.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `agent_specs`,
  with its bounds
- `docs/research/practice/agent_specs.md` exists at Maturity L2, following
  `references/ledger-template.md`, with `Banks:` naming
  `domain/src/agent_specs_questions/{junior,mid,senior,staff}.ts`
- The overlap line is written in the ledger header
- At least one pass aims at practitioner belief, so folklore rows are earned
- Every claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/agent_specs.md`
- No questions are authored in this ticket

**Shipped:** 2026-11-01, by a parallel agent. `docs/research/practice/agent_specs.md` at
Maturity L2 after two passes, 48 claims: 4 strong, 34 moderate, 2 contested, 8 folklore.
Four claims name only a year, and `## Open gaps` records this. `validate-ledger.mjs`
passes. The evidence skill **Scope** names `agent_specs` (`9d64ab0`).

---

### QUIZ-330 · Add the Agent Specs & Planning branch to the AI-Assisted Developer track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-329, QUIZ-324
**Discovered by:** planning E25 on 2026-11-01.

**Value alone:** a player on `?track=ai-assisted-developer` can sit the Agent
Specs & Planning branch, rated like every other branch.

**Acceptance Criteria:**
- `domain/src/agent_specs_questions/{junior,mid,senior,staff}.ts` exist with
  10 questions a tier, each keyed to a claim in the QUIZ-329 ledger
- The quiz is wired per `adding-a-quiz`, and `agent_specs` is enabled in
  `scripts/generate-citations.mjs`
- The track gains an `agent-specs` branch labelled Agent Specs & Planning
  depending on `agentic-coding`, and `trackProblems` returns an empty list
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/dist` is rebuilt from `domain/`
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

**Shipped:** 2026-11-01. `domain/src/agent_specs_questions/` holds 40 questions keyed to
all 38 keyable claims, with all 8 folklore rows placed as distractors. The coordinator
wired `agent-specs` into the factory, the registry and the track, and enabled
`agent_specs` in `scripts/generate-citations.mjs`. `validate-quiz.mjs` passes it. Domain 438 tests, server 319 and frontend 697 pass. The domain linter reports 0 errors after `f8fefdf` removed 4 that predated E25. Playwright passes 46 and skips 1, a Likert journey that no branch starts, and both new branches reach their own results screens (`edbdcc6`).

---

### QUIZ-331 · Take the agentic coding ledger to L3 on harnesses and unattended runs
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning E25 on 2026-11-01. The `## Open gaps` section of
`docs/research/practice/agentic_coding.md` lists permission models, the
checkpoint interval and agent memory as subjects that no query reached. An
unattended run depends on each of them.

**Value alone:** a graded answer to what lets an agent run without a human in
the loop, useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- One pass covers each subject: the verification harness (tests and CI as the
  oracle), sandboxes, permission models and approval prompts, parallel agents
  on one repository, the checkpoint interval, and memory across sessions
- The pass does not re-query a subject that `## Open gaps` gives to
  `prompting`, `ai_code_review` or `ai_security`
- `-16` keeps `contested` or is settled, with the reason logged
- Every new claim names the model generation it was measured on
- No citation appears that did not come back from a tool call
- `Maturity:` reads L3, and `## Open gaps` is rewritten for L4
- `node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/agentic_coding.md`
- **One rung only.** No questions are authored in this ticket

**Shipped:** 2026-11-01. `docs/research/practice/agentic_coding.md` at Maturity L3 after a
third pass, 73 claims. The pass added 21 rows, `-53` to `-73`: 16 moderate, 4 folklore
and 1 unsupported. `-16` stays contested, because its query returned no study with a
positive arm. No study measured whether developers read an approval prompt.
`validate-ledger.mjs` passes.

---

## Summary Table

| ID | Title                                                                                                                         | Epic | Priority | Complete? |
|----|-------------------------------------------------------------------------------------------------------------------------------|------|----------|-----------|
| QUIZ-001 | Fix `accuracyRate` contract mismatch                                                                                          | E1 Bug Fixes | P0 | Yes       |
| QUIZ-002 | Remove dead board-game movement code                                                                                          | E1 Bug Fixes | P1 | Yes       |
| QUIZ-003 | Handle fetch errors on the frontend                                                                                           | E1 Bug Fixes | P1 | Yes       |
| QUIZ-004 | Remove orphaned celebrity MBTI questioner dist files                                                                          | E1 Bug Fixes | P2 | Yes       |
| QUIZ-005 | Remove hardcoded `questionerType` checks from `GamePlay.vue`                                                                  | E2 Tech Debt | P1 | Yes       |
| QUIZ-006 | Replace `Statistics.vue` modal inline styles with Tailwind                                                                    | E2 Tech Debt | P2 | Yes       |
| QUIZ-007 | Add server-side session TTL / cleanup                                                                                         | E2 Tech Debt | P2 | Yes       |
| QUIZ-008 | Clean up dead code in `game-runner.ts`                                                                                        | E2 Tech Debt | P3 | Yes       |
| QUIZ-009 | Extract questioner factory from `game.ts`                                                                                     | E2 Tech Debt | P3 | Yes       |
| QUIZ-010 | Author System Design question bank                                                                                            | E3 Question Banks | P1 | Yes       |
| QUIZ-011 | Author DevOps & Cloud question bank                                                                                           | E3 Question Banks | P1 | Yes       |
| QUIZ-012 | Author Agile & Team Practices question bank                                                                                   | E3 Question Banks | P2 | Yes       |
| QUIZ-013 | Author Security Awareness question bank                                                                                       | E3 Question Banks | P2 | Yes       |
| QUIZ-014 | Author Data Structures & Algorithms question bank                                                                             | E3 Question Banks | P2 | Yes       |
| QUIZ-015 | Author Frontend Specialisation question bank                                                                                  | E3 Question Banks | P2 | Yes       |
| QUIZ-016 | Author Code Quality & Clean Code question bank                                                                                | E3 Question Banks | P3 | Yes       |
| QUIZ-017 | Author Leadership & Communication Style question bank                                                                         | E3 Question Banks | P2 | Yes       |
| QUIZ-018 | Build System Design Quiz                                                                                                      | E4 New Quizzes | P1 | Yes       |
| QUIZ-019 | Build DevOps & Cloud Quiz                                                                                                     | E4 New Quizzes | P1 | Yes       |
| QUIZ-020 | Build Agile & Team Practices Quiz                                                                                             | E4 New Quizzes | P2 | Yes       |
| QUIZ-021 | Build Security Awareness Quiz                                                                                                 | E4 New Quizzes | P2 | Yes       |
| QUIZ-022 | Build Data Structures & Algorithms Quiz                                                                                       | E4 New Quizzes | P2 | Yes       |
| QUIZ-023 | Build Frontend Specialisation Quiz                                                                                            | E4 New Quizzes | P2 | Yes       |
| QUIZ-024 | Build Code Quality & Clean Code Quiz                                                                                          | E4 New Quizzes | P3 | Yes       |
| QUIZ-025 | Build Leadership & Communication Style Quiz                                                                                   | E4 New Quizzes | P2 | Yes       |
| QUIZ-026 | Design and implement session result storage                                                                                   | E5 Persistence | P0 | Yes       |
| QUIZ-027 | Choose and integrate a persistence layer                                                                                      | E5 Persistence | P0 | Yes       |
| QUIZ-028 | Add `GET /api/results/:sessionId` endpoint                                                                                    | E5 Persistence | P0 | Skipped   |
| QUIZ-029 | Add `GET /api/results` list endpoint                                                                                          | E5 Persistence | P1 | Yes       |
| QUIZ-030 | Add quiz selection description / preview                                                                                      | E6 Candidate UX | P1 | No        |
| QUIZ-031 | Show a per-question timer                                                                                                     | E6 Candidate UX | P1 | No        |
| QUIZ-032 | Add shareable results link on Game Over screen                                                                                | E6 Candidate UX | P0 | No        |
| QUIZ-033 | Collect candidate name and email before quiz                                                                                  | E6 Candidate UX | P1 | Skipped   |
| QUIZ-034 | Prevent back-navigation and refresh mid-quiz                                                                                  | E6 Candidate UX | P2 | No        |
| QUIZ-035 | Implement simple API key authentication for HR endpoints                                                                      | E7 HR Dashboard | P0 | No        |
| QUIZ-036 | Build HR results dashboard page                                                                                               | E7 HR Dashboard | P1 | No        |
| QUIZ-037 | Add cohort comparison view to the dashboard                                                                                   | E7 HR Dashboard | P2 | No        |
| QUIZ-038 | Add aggregate statistics per quiz type                                                                                        | E7 HR Dashboard | P3 | No        |
| QUIZ-039 | Move question answers out of client-side response                                                                             | E8 Anti-Cheat | P1 | No        |
| QUIZ-040 | Add server-side per-question time enforcement                                                                                 | E8 Anti-Cheat | P2 | No        |
| QUIZ-041 | Implement User Profile page with real data                                                                                    | E9 User Profile | P2 | No        |
| QUIZ-042 | Add MMR trend chart to User Profile                                                                                           | E9 User Profile | P3 | No        |
| QUIZ-043 | Add environment config for API host addresses                                                                                 | E10 Infrastructure | P1 | No        |
| QUIZ-044 | Set up CI pipeline with test and build gates                                                                                  | E10 Infrastructure | P1 | Skipped   |
| QUIZ-045 | Add database migration tooling                                                                                                | E10 Infrastructure | P1 | No        |
| QUIZ-046 | Add production-ready logging and error tracking                                                                               | E10 Infrastructure | P2 | No        |
| QUIZ-047 | Author Software Testing Practices self-assessment bank                                                                        | E3 Question Banks | P2 | Yes       |
| QUIZ-048 | Build Software Testing Practices Quiz                                                                                         | E4 New Quizzes | P2 | Yes       |
| QUIZ-049 | Author Work Style & Character Traits question bank (99)                                                                       | E3 Question Banks | P2 | Yes       |
| QUIZ-050 | Build Work Style & Character Traits Survey (99 per sitting)                                                                   | E4 New Quizzes | P2 | Yes       |
| QUIZ-051 | Make the personality payload generic instead of per-quiz                                                                      | E2 Tech Debt | P2 | Yes       |
| QUIZ-052 | Add Playwright end-to-end tests against the dev servers                                                                       | E10 Infrastructure | P1 | Yes       |
| QUIZ-053 | Ignore a second answer click while the first is in flight                                                                     | E8 Anti-Cheat | P1 | Yes       |
| QUIZ-054 | Extract the duplicated frontend test helpers into support/                                                                    | E2 Tech Debt | P2 | Yes       |
| QUIZ-055 | Extract the server test harness into support/                                                                                 | E2 Tech Debt | P3 | Yes       |
| QUIZ-056 | Wire up the coverage and mutation commands                                                                                    | E2 Tech Debt | P2 | Yes       |
| QUIZ-057 | Remove the dead tags argument and unreachable guard in WorkStyleQuestioner                                                    | E2 Tech Debt | P3 | Yes       |
| QUIZ-058 | Delete the unused d and f answers from the tiered banks                                                                       | E2 Tech Debt | P2 | Yes       |
| QUIZ-059 | Bring game.ts and statistics.ts up to the standard of the questioners                                                         | E2 Tech Debt | P2 | Yes       |
| QUIZ-060 | Delete the unreachable answer fallbacks in LeadershipQuestioner                                                               | E2 Tech Debt | P3 | Yes       |
| QUIZ-061 | Stop the server crashing on boot when NODE_ENV is unset                                                                       | E1 Bug Fixes | P1 | Yes       |
| QUIZ-062 | Fix the Lambda entry point, which calls the wrong export                                                                      | E1 Bug Fixes | P2 | Yes       |
| QUIZ-063 | Bring the Security Awareness bank up to standard                                                                              | E3 Question Banks | P1 | Yes       |
| QUIZ-064 | Bring the System Design bank up to standard                                                                                   | E3 Question Banks | P1 | Yes       |
| QUIZ-065 | Bring the Agile & Team Practices bank up to standard                                                                          | E3 Question Banks | P2 | Yes       |
| QUIZ-066 | Bring the Data Structures & Algorithms bank up to standard                                                                    | E3 Question Banks | P2 | Yes       |
| QUIZ-067 | Bring the Code Quality & Clean Code bank up to standard                                                                       | E3 Question Banks | P2 | Yes       |
| QUIZ-068 | Bring the DevOps & Cloud bank up to standard                                                                                  | E3 Question Banks | P2 | Yes       |
| QUIZ-069 | Enable evidence citations for Frontend Specialisation                                                                         | E3 Question Banks | P2 | Yes       |
| QUIZ-070 | Enable evidence citations for Agile & Team Practices                                                                          | E3 Question Banks | P2 | Yes       |
| QUIZ-071 | Decide whether DSA, Security and System Design get evidence ledgers                                                           | E3 Question Banks | P3 | Yes       |
| QUIZ-072 | Bring the developer bank up to standard                                                                                       | E3 Question Banks | P2 | Yes       |
| QUIZ-073 | Auto-advance every quiz and drop the per-question review                                                                      | E1 Bug Fixes | P0 | Yes       |
| QUIZ-074 | Stop re-asking questions a player has already answered                                                                        | E11 Replayability | P0 | Yes       |
| QUIZ-075 | Resume a player at the tier they reached                                                                                      | E11 Replayability | P1 | Yes       |
| QUIZ-076 | Show a per-tag mastery map with the gaps visible                                                                              | E11 Replayability | P0 | Yes       |
| QUIZ-077 | Rank a score against an anonymous cohort histogram                                                                            | E11 Replayability | P0 | Yes       |
| QUIZ-078 | Let a player draft the topics they are asked about                                                                            | E11 Replayability | P2 | Yes       |
| QUIZ-079 | Requeue the questions a player got wrong                                                                                      | E11 Replayability | P1 | Yes       |
| QUIZ-080 | Expose ledger claim grades and add the folklore hunt mode                                                                     | E11 Replayability | P2 | Yes       |
| QUIZ-081 | Add the grade-the-claim mode                                                                                                  | E11 Replayability | P3 | Yes       |
| QUIZ-082 | Show a belief audit at the end of a run                                                                                       | E11 Replayability | P2 | Yes       |
| QUIZ-083 | Author the first book-based question bank                                                                                     | E3 Question Banks | P2 | Yes       |
| QUIZ-084 | Open a prompting evidence ledger at L1                                                                                        | E3 Question Banks | P2 | Yes       |
| QUIZ-085 | Surface newly released banks so a drop is a reason to return                                                                  | E11 Replayability | P2 | Yes       |
| QUIZ-110 | Key a finished result to the player who sat it                                                                                | E11 Replayability | P2 | Yes       |
| QUIZ-086 | Expire a completed certification after a fixed period                                                                         | E11 Replayability | P3 | No        |
| QUIZ-087 | Let a buyer assign a re-test to a group                                                                                       | E11 Replayability | P3 | No        |
| QUIZ-088 | Give a player a result they can use outside the site                                                                          | E11 Replayability | P3 | No        |
| QUIZ-114 | Close out the frontend interface audit                                                                                        | Frontend | P3 | No        |
| QUIZ-117 | Chase the intermittent failure in the full e2e run                                                                            | Frontend | P3 | No        |
| QUIZ-115 | Ease the result modals open                                                                                                   | Frontend | P3 | No        |
| QUIZ-116 | Ease the topic picker open                                                                                                    | Frontend | P4 | No        |
| QUIZ-112 | Give the two result modals one theme                                                                                          | Frontend | P3 | No        |
| QUIZ-113 | Add a guard against Tailwind utilities that no longer exist                                                                   | Frontend | P3 | No        |
| QUIZ-089 | Serve a licensed vendor the banks over a keyed API                                                                            | E12 Bank Licensing | P2 | No        |
| QUIZ-090 | Give sharpening-quiz-questions a Scope and a Stop section                                                                     | E2 Tech Debt | P2 | Yes       |
| QUIZ-091 | Make the answer buttons taller and easier to hit                                                                              | E6 Candidate Experience | P1 | No        |
| QUIZ-092 | Open a security evidence ledger and take it to L2                                                                             | E3 Question Banks | P1 | Yes       |
| QUIZ-093 | Open a DSA evidence ledger and take it to L2                                                                                  | E3 Question Banks | P2 | Yes       |
| QUIZ-094 | Open a system design evidence ledger and take it to L2                                                                        | E3 Question Banks | P1 | Yes       |
| QUIZ-095 | Enable agile citations, which are recorded but unreachable                                                                    | E3 Question Banks | P1 | Yes       |
| QUIZ-096 | Grade the code quality ledger at L2                                                                                           | E3 Question Banks | P2 | Yes       |
| QUIZ-097 | Grade the frontend ledger at L2                                                                                               | E3 Question Banks | P2 | Yes       |
| QUIZ-098 | Convert the Frontend bank to key its ledger                                                                                   | E3 Question Banks | P3 | Yes       |
| QUIZ-099 | Entering a name slowly 404s, because the session is gone                                                                      | E1 Bug Fixes | P1 | Yes       |
| QUIZ-100 | Bring dev_questions/junior_dev.ts up to standard                                                                              | E3 Question Banks | P2 | Yes       |
| QUIZ-101 | Bring dev_questions/mid_level_dev.ts up to standard                                                                           | E3 Question Banks | P3 | Yes       |
| QUIZ-102 | Bring dev_questions/senior_dev.ts up to standard                                                                              | E3 Question Banks | P3 | Yes       |
| QUIZ-103 | Bring dev_questions/staff_dev.ts up to standard                                                                               | E3 Question Banks | P3 | Yes       |
| QUIZ-104 | Rehome the CSP question into the security bank                                                                                | E3 Question Banks | P3 | Skipped   |
| QUIZ-105 | Make the Clean Code bank reachable by a player                                                                                | E3 Question Banks | P2 | Yes       |
| QUIZ-106 | Duplicate stems in dev_questions stall a quiz at random                                                                       | E1 Bug Fixes | P2 | Yes       |
| QUIZ-107 | Shrink the session snapshot, which carries every unasked question                                                             | E2 Tech Debt | P2 | Yes       |
| QUIZ-108 | Hide the MBTI quiz behind a flag until its scoring is fixed                                                                   | E1 Bug Fixes | P1 | Yes       |
| QUIZ-109 | The work-style e2e run times out about two runs in five                                                                       | E1 Bug Fixes | P2 | No        |
| QUIZ-111 | Delete the dead CLI leftovers in `game-runner.ts` and `displayMessages.ts`                                                    | E2 Tech Debt | P3 | Yes       |
| QUIZ-118 | Draw the Backend Developer track as a readable page                                                                           | E13 Role Tracks | P1 | Yes       |
| QUIZ-119 | Put the tier a player reached on every branch node                                                                            | E13 Role Tracks | P1 | Yes       |
| QUIZ-120 | Start a quiz from a track node and come back to it                                                                            | E13 Role Tracks | P1 | Yes       |
| QUIZ-121 | Give each quiz a sentence saying what it measures                                                                             | E13 Role Tracks | P2 | Yes       |
| QUIZ-122 | Roll the branches up into one Backend Developer rating                                                                        | E13 Role Tracks | P2 | Yes       |
| QUIZ-123 | Put a cohort percentile beside each branch rating                                                                             | E13 Role Tracks | P3 | Yes       |
| QUIZ-124 | Author the Databases and SQL bank                                                                                             | E13 Role Tracks | P2 | Yes       |
| QUIZ-125 | Author the APIs and HTTP bank                                                                                                 | E13 Role Tracks | P2 | Yes       |
| QUIZ-126 | Author the Concurrency bank                                                                                                   | E13 Role Tracks | P3 | Yes       |
| QUIZ-127 | Author the Observability bank                                                                                                 | E13 Role Tracks | P3 | Yes       |
| QUIZ-128 | Sharpen the branch rating with accuracy, not the tier alone                                                                   | E13 Role Tracks | P3 | Yes       |
| QUIZ-129 | Make a track linkable                                                                                                         | E13 Role Tracks | P4 | Yes       |
| QUIZ-130 | `npm run build` in `domain` fails on stale citations                                                                          | E2 Tech Debt | P2 | No        |
| QUIZ-131 | Ask for a name once, and keep it                                                                                              | E14 Accounts | P1 | Yes       |
| QUIZ-132 | Sit one 10-question test drawn from every Backend Developer bank                                                              | E14 Accounts | P1 | Yes       |
| QUIZ-133 | Credit each sampler answer to the bank it came from                                                                           | E14 Accounts | P1 | Yes       |
| QUIZ-134 | Log in and out with Auth0                                                                                                     | E14 Accounts | P1 | Yes       |
| QUIZ-135 | Take the player id from the verified token                                                                                    | E14 Accounts | P0 | Yes       |
| QUIZ-136 | Claim an anonymous history into the account                                                                                   | E14 Accounts | P2 | Yes       |
| QUIZ-137 | Offer the account at the end of the role test                                                                                 | E14 Accounts | P2 | Yes       |
| QUIZ-138 | Wipe an account and everything keyed to it                                                                                    | E14 Accounts | P2 | Yes       |
| QUIZ-139 | Decide whether anything about a user is stored locally                                                                        | E14 Accounts | P3 | Yes       |
| QUIZ-140 | A NUL byte stands in for a space in `answered-questions.js`                                                                   | E2 Tech Debt | P3 | Yes       |
| QUIZ-141 | A rejected session reads as "failed to load the track"                                                                        | E1 Bug Fixes | P2 | No        |
| QUIZ-142 | An unapplied migration loses data silently                                                                                    | E2 Tech Debt | P1 | Yes       |
| QUIZ-143 | Serve the frontend as static output instead of through Fastify                                                                | E10 Infrastructure | P2 | Yes       |
| QUIZ-144 | Stop asking for a name at all                                                                                                 | E6 Candidate Experience | P2 | Yes       |
| QUIZ-145 | A branch card promises a hit target it does not have                                                                          | E6 Candidate Experience | P3 | No        |
| QUIZ-146 | The spine draws a ladder over a dependency graph                                                                              | E13 Role Tracks | P3 | Yes       |
| QUIZ-147 | Nested radii are not concentric on either card                                                                                | E2 Tech Debt | P4 | No        |
| QUIZ-148 | A dashed border means two different things                                                                                    | E2 Tech Debt | P4 | No        |
| QUIZ-149 | Score a sitting by net MMR                                                                                                    | E13 Role Tracks | P2 | Yes       |
| QUIZ-150 | Store net progress per branch                                                                                                 | E13 Role Tracks | P2 | Yes       |
| QUIZ-151 | Rate a branch from its progress toward the threshold                                                                          | E13 Role Tracks | P2 | Yes       |
| QUIZ-152 | Complete a branch, and score the role from progress                                                                           | E13 Role Tracks | P2 | Yes       |
| QUIZ-153 | Draw a branch sitting at random across the four tiers                                                                         | E13 Role Tracks | P2 | Yes       |
| QUIZ-154 | The role test writes a tier it can never read back                                                                            | E13 Role Tracks | P3 | Yes       |
| QUIZ-155 | Recycle an exhausted branch instead of stranding the player                                                                   | E13 Role Tracks | P2 | Yes       |
| QUIZ-156 | Stop comparing players to each other                                                                                          | E13 Role Tracks | P3 | Yes       |
| QUIZ-157 | Drop the unused score_histogram table                                                                                         | E13 Role Tracks | P4 | Yes       |
| QUIZ-158 | Offer only the topics that can fill a sitting                                                                                 | E15 Topic Selection | P2 | Yes       |
| QUIZ-159 | Regroup the Testing tags into six categories                                                                                  | E15 Topic Selection | P2 | Yes       |
| QUIZ-160 | Grow the Testing bank to twenty questions a category                                                                          | E15 Topic Selection | P2 | Yes       |
| QUIZ-161 | Cut the topic pick limit from three to two                                                                                    | E15 Topic Selection | P3 | Yes       |
| QUIZ-162 | Offer the topic picker on a track branch                                                                                      | E15 Topic Selection | P2 | Yes       |
| QUIZ-163 | Decide what a drafted pick does once it runs dry                                                                              | E15 Topic Selection | P4 | Yes       |
| QUIZ-164 | Decide whether every question must key a claim                                                                                | E16 Bank Depth | P1 | Yes       |
| QUIZ-165 | Measure the claim budget, and warn when one claim carries too many                                                            | E16 Bank Depth | P2 | Yes       |
| QUIZ-166 | Hold the four tiers level                                                                                                     | E16 Bank Depth | P2 | Yes       |
| QUIZ-167 | Report the questions that ask the same thing twice                                                                            | E16 Bank Depth | P2 | Yes       |
| QUIZ-168 | Harvest the folklore the distractors need                                                                                     | E16 Bank Depth | P2 | Yes       |
| QUIZ-169 | Evidence for what the bank already tests without a claim                                                                      | E16 Bank Depth | P2 | Yes       |
| QUIZ-170 | Evidence for the categories the budget reports thinnest                                                                       | E16 Bank Depth | P2 | Yes       |
| QUIZ-171 | Grow the bank, round 1 of four                                                                                                | E16 Bank Depth | P2 | Yes       |
| QUIZ-172 | Grow the bank, round 2 of four                                                                                                | E16 Bank Depth | P2 | Yes       |
| QUIZ-173 | Grow the bank, round 3 of four                                                                                                | E16 Bank Depth | P2 | Yes       |
| QUIZ-174 | Grow the bank, round 4 of four                                                                                                | E16 Bank Depth | P2 | Yes       |
| QUIZ-175 | Let a ledger hold more than ninety-nine claims                                                                                | E16 Bank Depth | P3 | Yes       |
| QUIZ-176 | Build a bank once per request, not three times                                                                                | E16 Bank Depth | P3 | Yes       |
| QUIZ-177 | Redraw Test Doubles & Isolation into Test Isolation                                                                           | E16 Bank Depth | P1 | Yes       |
| QUIZ-178 | Group the architecture bank into five categories                                                                              | E17 Architecture Bank Depth | P2 | Yes       |
| QUIZ-179 | Hold the architecture tiers level and ratchet a per-category floor                                                            | E17 Architecture Bank Depth | P2 | Yes       |
| QUIZ-180 | Take the architecture ledger to L3                                                                                            | E17 Architecture Bank Depth | P1 | Yes       |
| QUIZ-181 | Harvest the folklore the architecture distractors need                                                                        | E17 Architecture Bank Depth | P2 | Yes       |
| QUIZ-182 | Evidence for the two thinnest architecture categories                                                                         | E17 Architecture Bank Depth | P2 | Yes       |
| QUIZ-183 | Grow the architecture bank, round 1 of five                                                                                   | E17 Architecture Bank Depth | P2 | Yes       |
| QUIZ-184 | Grow the architecture bank, round 2 of five                                                                                   | E17 Architecture Bank Depth | P2 | Yes       |
| QUIZ-185 | Grow the architecture bank, round 3 of five                                                                                   | E17 Architecture Bank Depth | P2 | Yes       |
| QUIZ-186 | Grow the architecture bank, round 4 of five                                                                                   | E17 Architecture Bank Depth | P2 | Yes       |
| QUIZ-187 | Offer architecture topics in the picker                                                                                       | E17 Architecture Bank Depth | P2 | Yes       |
| QUIZ-188 | Map the architecture ledger to the bank at L4                                                                                 | E17 Architecture Bank Depth | P1 | Yes       |
| QUIZ-189 | Evidence for the remaining three architecture categories                                                                      | E17 Architecture Bank Depth | P2 | Yes       |
| QUIZ-190 | Grow the architecture bank, round 5 of five                                                                                   | E17 Architecture Bank Depth | P2 | Yes       |
| QUIZ-191 | Check that the deployed bundle matches the frontend source                                                                    | E10 Infrastructure | P2 | No        |
| QUIZ-192 | Group the observability bank into six categories                                                                              | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-193 | Hold the observability tiers level and ratchet a per-category floor                                                           | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-194 | Open an observability evidence ledger and take it to L2                                                                       | E18 Observability Bank Depth | P1 | Yes       |
| QUIZ-195 | Take the observability ledger to L3                                                                                           | E18 Observability Bank Depth | P1 | Yes       |
| QUIZ-196 | Map the observability ledger to the bank at L4, and enable its citations                                                      | E18 Observability Bank Depth | P1 | Yes       |
| QUIZ-197 | Harvest the folklore the observability distractors need                                                                       | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-198 | Evidence for the three thinnest observability categories                                                                      | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-199 | Evidence for the remaining three observability categories                                                                     | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-200 | Map the observability ledger to the bank at L4                                                                                | E18 Observability Bank Depth | P1 | Skipped   |
| QUIZ-201 | Grow the observability bank, round 1 of five                                                                                  | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-202 | Grow the observability bank, round 2 of five                                                                                  | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-203 | Grow the observability bank, round 3 of five                                                                                  | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-204 | Grow the observability bank, round 4 of five                                                                                  | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-205 | Grow the observability bank, round 5 of five                                                                                  | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-206 | Offer observability topics in the picker                                                                                      | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-207 | Write the bank-conversion skill before a third bank is converted                                                              | E2 Tech Debt | P1 | Yes       |
| QUIZ-208 | Rewrite the fourteen observability questions that key nothing                                                                 | E18 Observability Bank Depth | P2 | Yes       |
| QUIZ-209 | The observability answers are guessable from their length                                                                     | E18 Observability Bank Depth | P1 | Yes       |
| QUIZ-210 | Group the code quality bank into five categories                                                                              | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-211 | Hold the code quality tiers level and ratchet a per-category floor                                                            | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-212 | Take the code quality ledger to L3                                                                                            | E19 Code Quality Bank Depth | P1 | Yes       |
| QUIZ-213 | Rewrite the four legacy-code questions that key nothing                                                                       | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-214 | Harvest the folklore the code quality distractors need                                                                        | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-215 | Evidence for the three thinnest code quality categories                                                                       | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-216 | Evidence for the remaining two code quality categories                                                                        | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-217 | Map the code quality ledger to the bank at L4                                                                                 | E19 Code Quality Bank Depth | P1 | Yes       |
| QUIZ-218 | Grow the code quality bank, round 1 of five                                                                                   | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-219 | Grow the code quality bank, round 2 of five                                                                                   | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-220 | Grow the code quality bank, round 3 of five                                                                                   | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-221 | Grow the code quality bank, round 4 of five                                                                                   | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-222 | Grow the code quality bank, round 5 of five                                                                                   | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-223 | Offer code quality topics in the picker                                                                                       | E19 Code Quality Bank Depth | P2 | Yes       |
| QUIZ-224 | The code quality ledger's validator note contradicts its own `Banks:` line                                                    | E2 Tech Debt | P3 | Yes       |
| QUIZ-225 | Pay the three Common Mistakes the bank-conversion skill owes                                                                  | E2 Tech Debt | P2 | Yes       |
| QUIZ-226 | An inserted question silently reassigns every later citation in its file                                                      | E2 Tech Debt | P1 | No        |
| QUIZ-227 | Five code quality answers are guessable from their length                                                                     | E19 Code Quality Bank Depth | P2 | No        |
| QUIZ-228 | Probe the two unmeasured DevOps lines before the vocabulary is committed                                                      | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-229 | Group the DevOps bank into five categories                                                                                    | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-230 | Hold the DevOps tiers level and ratchet a per-category floor                                                                  | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-231 | Bring the rookie  tier into the DevOps ledger                                                                                 | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-232 | Move the team-practice claims from the DevOps ledger to agile                                                                 | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-233 | Take the DevOps ledger to L3                                                                                                  | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-234 | Harvest the folklore the DevOps distractors need                                                                              | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-235 | Evidence for Release & Change Control                                                                                         | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-236 | Evidence for Environments & Reproducibility                                                                                   | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-237 | Take the three stocked lines to the gate                                                                                      | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-238 | Map the DevOps ledger to the bank at L4                                                                                       | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-239 | Rewrite the thirteen DevOps questions that belong to another bank                                                             | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-240 | Grow the DevOps bank, round 1 of five                                                                                         | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-241 | Offer DevOps topics in the picker                                                                                             | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-242 | Grow the DevOps bank, round 2 of five                                                                                         | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-243 | Grow the DevOps bank, round 3 of five                                                                                         | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-244 | Grow the DevOps bank, round 4 of five                                                                                         | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-245 | Grow the DevOps bank, round 5 of five                                                                                         | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-246 | Four DevOps answers are guessable from their length                                                                           | E20 DevOps Bank Depth | P2 | Yes       |
| QUIZ-247 | A stem shared by two banks makes one of them show the other's evidence                                                        | E2 Tech Debt | P1 | No        |
| QUIZ-248 | validate-quiz.mjs reports FAIL for every converted bank                                                                       | E2 Tech Debt | P3 | No        |
| QUIZ-265 | Land the authoring-round scripts in a skill                                                                                   | E2 Tech Debt | P2 | Yes       |
| QUIZ-249 | Group the agile bank into six categories                                                                                      | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-250 | Six agile answers are guessable from their length                                                                             | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-251 | Hold the agile tiers level and ratchet a per-category floor                                                                   | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-252 | Rewrite the four DORA questions in place                                                                                      | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-253 | Harvest the folklore the agile distractors need                                                                               | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-254 | Evidence for Estimation & Planning                                                                                            | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-255 | Evidence for Retrospectives & Improvement                                                                                     | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-256 | Evidence for Flow & Work-in-Progress                                                                                          | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-257 | Take Outcomes, Scaling and Teams to the gate                                                                                  | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-258 | Map the agile ledger to the bank                                                                                              | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-259 | Grow the agile bank, round 1 of five                                                                                          | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-260 | Offer agile topics in the picker                                                                                              | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-261 | Grow the agile bank, round 2 of five                                                                                          | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-262 | Grow the agile bank, round 3 of five                                                                                          | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-263 | Grow the agile bank, round 4 of five                                                                                          | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-264 | Grow the agile bank, round 5 of five                                                                                          | E21 Agile Bank Depth | P2 | Yes       |
| QUIZ-266 | Open a databases evidence ledger and take it to L2                                                                            | E22 Databases Bank Depth | P1 | Yes       |
| QUIZ-267 | Group the databases bank into six categories                                                                                  | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-268 | Hold the databases tiers level and ratchet a per-category floor                                                               | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-269 | Thirty-three databases answers are guessable from their length                                                                | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-270 | Take the databases ledger to L3                                                                                               | E22 Databases Bank Depth | P1 | Yes       |
| QUIZ-271 | Map the databases ledger to the bank at L4, and enable its citations                                                          | E22 Databases Bank Depth | P1 | Skipped   |
| QUIZ-272 | Map the databases ledger to the bank at L4, and rewrite in place every question that keys nothing or is guessable from length | E22 Databases Bank Depth | P1 | Yes       |
| QUIZ-273 | Harvest the folklore the databases distractors need                                                                           | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-274 | Evidence for the three thinnest databases categories                                                                          | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-275 | Take the remaining databases categories to the gate                                                                           | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-276 | Grow the databases bank, round 1 of five                                                                                      | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-277 | Offer databases topics in the picker                                                                                          | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-278 | Grow the databases bank, round 2 of five                                                                                      | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-279 | Grow the databases bank, round 3 of five                                                                                      | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-280 | Grow the databases bank, round 4 of five                                                                                      | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-281 | Grow the databases bank, round 5 of five                                                                                      | E22 Databases Bank Depth | P2 | Yes       |
| QUIZ-282 | Group the security bank into six categories                                                                                   | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-283 | Hold the security tiers level and ratchet a per-category floor                                                                | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-284 | Nine security answers are guessable from their length                                                                         | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-285 | Take the security ledger to L3                                                                                                | E23 Security Bank Depth | P1 | Yes       |
| QUIZ-286 | Harvest the folklore the security distractors need                                                                            | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-287 | Evidence for the three thinnest security categories                                                                           | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-288 | Take the remaining security categories to the gate                                                                            | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-289 | Map the security ledger to the bank at L4                                                                                     | E23 Security Bank Depth | P1 | Yes       |
| QUIZ-290 | Grow the security bank, round 1 of five                                                                                       | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-291 | Offer the six security topics in the picker                                                                                   | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-292 | Grow the security bank, round 2 of five                                                                                       | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-293 | Grow the security bank, round 3 of five                                                                                       | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-294 | Grow the security bank, round 4 of five                                                                                       | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-295 | Grow the security bank, round 5 of five                                                                                       | E23 Security Bank Depth | P2 | Yes       |
| QUIZ-296 | `append-questions.mjs` leaves the tier file unparseable when the last question has no trailing comma                          | E2 Tech Debt | P2 | No        |
| QUIZ-297 | The tests reach a quiz through the tracks, not through the lobby                                                              | E13 Role Tracks | P1 | Yes       |
| QUIZ-298 | The app opens on the Backend Developer track                                                                                  | E13 Role Tracks | P1 | Yes       |
| QUIZ-299 | Delete the unreachable lobby                                                                                                  | E2 Tech Debt | P2 | Yes       |
| QUIZ-300 | Three quizzes are unplaced                                                                                                    | E13 Role Tracks | P2 | Yes       |
| QUIZ-301 | Two specs still wait on a question heading that can repeat                                                                    | E2 Tech Debt | P3 | No        |
| QUIZ-302 | Delete the Clean Code bank                                                                                                    | E13 Role Tracks | P3 | Yes       |
| QUIZ-303 | Delete the Data Structures & Algorithms bank                                                                                  | E13 Role Tracks | P3 | Yes       |
| QUIZ-304 | The landmark e2e test reads the page before it renders                                                                        | E2 Tech Debt | P3 | No        |
| QUIZ-305 | Take the prompting ledger to L2                                                                                               | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-306 | Open an AI-Assisted Developer track with a prompting branch                                                                   | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-307 | Let a player choose a track at `/`                                                                                            | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-308 | An unknown `?track=` id shows not found instead of the default track                                                          | E24 AI-Assisted Developer Track | P3 | Yes       |
| QUIZ-309 | Open a How LLMs Work evidence ledger at L2                                                                                    | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-310 | Add the How LLMs Work branch to the AI-Assisted Developer track                                                               | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-311 | Open a Context & Retrieval evidence ledger at L2                                                                              | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-312 | Add the Context & Retrieval branch to the AI-Assisted Developer track                                                         | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-313 | Open a Evaluating LLM Output evidence ledger at L2                                                                            | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-314 | Add the Evaluating LLM Output branch to the AI-Assisted Developer track                                                       | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-315 | Open a Building on LLM APIs evidence ledger at L2                                                                             | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-316 | Add the Building on LLM APIs branch to the AI-Assisted Developer track                                                        | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-317 | Open a Reviewing AI-Generated Code evidence ledger at L2                                                                      | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-318 | Add the Reviewing AI-Generated Code branch to the AI-Assisted Developer track                                                 | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-319 | Open a AI-Assisted Workflow evidence ledger at L2                                                                             | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-320 | Add the AI-Assisted Workflow branch to the AI-Assisted Developer track                                                        | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-321 | Open a Responsible AI evidence ledger at L2                                                                                   | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-322 | Add the Responsible AI branch to the AI-Assisted Developer track                                                              | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-323 | Open a Agents & Tool Use evidence ledger at L2                                                                                | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-324 | Add the Agents & Tool Use branch to the AI-Assisted Developer track                                                           | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-325 | Open a AI Security evidence ledger at L2                                                                                      | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-326 | Add the AI Security branch to the AI-Assisted Developer track                                                                 | E24 AI-Assisted Developer Track | P2 | Yes       |
| QUIZ-327 | Open a Vibe Coding evidence ledger at L2                                                                                      | E25 Vibe and Agentic Coding     | P2 | Yes       |
| QUIZ-328 | Add the Vibe Coding branch to the AI-Assisted Developer track                                                                 | E25 Vibe and Agentic Coding     | P2 | Yes       |
| QUIZ-329 | Open an Agent Specs & Planning evidence ledger at L2                                                                          | E25 Vibe and Agentic Coding     | P2 | Yes       |
| QUIZ-330 | Add the Agent Specs & Planning branch to the AI-Assisted Developer track                                                      | E25 Vibe and Agentic Coding     | P2 | Yes       |
| QUIZ-331 | Take the agentic coding ledger to L3 on harnesses and unattended runs                                                         | E25 Vibe and Agentic Coding     | P2 | Yes       |
