# Backlog — Role Tracks

> Epics: E13, E24, E25, E45, E47, E63. The index of all epics and the rules are in [README.md](README.md).

---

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
**Superseded in part:** 2026-11-29 by QUIZ-891. Completion is no longer permanent: a branch also needs all its lessons complete. The role score rule stays.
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

## E45 — Track Page Order

**E45 is complete, 2026-11-12.** Each branch card closes its topics behind a toggle, the AI-Assisted Developer branches sit in a recommended order, and the first unfinished branch says "Next step". A browser check and the role-track, accessibility and journey e2e specs passed on both tracks. QUIZ-657 then led each lesson to the next one in its reading order.

Filed on 2026-11-12. A Sleak review of the AI-Assisted Developer track page
found two problems. First, every branch card shows its topic picker open, so
the page shows about 60 topic chips next to 12 start buttons. Second, the page
gives no order. The subtitle says "in the order they build on each other", but
the cards sit in depth rows, and a row does not say which card comes first.
QUIZ-654 hides the topics. QUIZ-655 arranges the branches in a recommended
order. QUIZ-656 marks the next step. Each ticket ships and plays alone.

`RoleTrack.vue` draws every track, so each change also reaches the Backend
Developer page. The tickets accept that.

### QUIZ-654 · Hide each branch's topics until the player asks for them
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `359ede85`. `TopicPicker.vue` opens from a "Pick topics" button with `aria-expanded` and `aria-controls`, names "Topics: N picked" while closed, and fetches `/api/tags` on its first open. The card is one column. A browser check found 0 chips and 0 tags requests on load, and a 44 px toggle at 375 px. Frontend 960/960.
**Discovered by:** the user, on 2026-11-12, in a Sleak review of the
AI-Assisted Developer page. The optional topics took too much space and added
too many buttons. Sleak rates this High: about 60 chips compete with the one
primary action, the role test.

QUIZ-162 put the `TopicPicker` open in a right column of each branch card,
"with no toggle". A player who wants a full sitting does not need the chips.
Replace the open column with a disclosure button under the start button. The
button reads "Pick topics". With picks made and the list closed, it reads
"Topics: 2 picked", so a closed list does not hide a narrowed sitting.

The card becomes one column, so the `branch--topics-left` mirror goes away. The
picker fetches `/api/tags` when it first opens, not when the card mounts. This
removes 12 requests from the page load.

**Acceptance Criteria:**
- Every topic list is closed when the page loads
- The toggle is a `<button>` with `aria-expanded` and `aria-controls`, and its
  hit area is 44 px on touch screens
- With picks made and the list closed, the toggle names the count of picks
- Picks survive a close and an open, and the branch sitting still sends them
- No `/api/tags` request goes out before a toggle opens
- A branch without `topicsPickable` shows no toggle

---

### QUIZ-655 · Arrange the AI-Assisted Developer branches in a recommended order
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `77d42fd9`. `aiAssistedDeveloperTrack.branches` is in the order below, and `trackProblems` reports "comes before ..., which it depends on". `RoleTrack.vue` draws one `ol.track-list` in array order, with no number, and the depth rows are gone. The role test shuffles its branches, so the order changes only the page. Domain 666/666, server 331/331.
**Discovered by:** the user, on 2026-11-12, in the same Sleak review. The page
gives no order for the lessons and quizzes. The depth rows put 5 cards first,
and nothing says which of them to start with.

The order of `branches` in `domain/src/role-track.ts` becomes the recommended
order, so the track needs no new field. `trackProblems` gets one rule: a branch
must come after every branch it depends on. The Backend Developer array already
passes that rule. The AI-Assisted Developer array passes it, but it puts AI
Security before Vibe Coding. Reorder it to this path:

1. How LLMs Work. It explains why a model acts the way the later branches assume.
2. Prompting
3. Context & Retrieval
4. Evaluating LLM Output
5. Reviewing AI-Generated Code
6. AI-Assisted Workflow
7. Vibe Coding
8. Building on LLM APIs
9. Agents & Tool Use
10. Agent Specs & Planning
11. AI Security
12. Responsible AI

The page draws the branches as one `<ol>` in that order, two cards a row,
read left to right. The position is the order, so no card shows a number.
The depth rows go. The "After ..." line stays,
because it still states the real edges. Inside a step, Lessons comes before
the start button, as it does now. The subtitle changes to "Every branch of the
role, in a recommended order."

**Acceptance Criteria:**
- `trackProblems` reports a branch that comes before a branch it depends on
- The AI-Assisted Developer branches are in the order above, and the track has
  no problems
- The page lists the branches in a single `<ol>` in array order, with no
  visible number
- The Backend Developer page shows its branches in their current array order
- The subtitle no longer claims an order the page does not show

---

### QUIZ-656 · Mark the next step on a track
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `32844fbd`. `nextStepId` in `RoleTrack.vue` is the first built branch not complete, once the player has a rung anywhere. That card carries a "Next step" chip and the only full-accent start button, and the role test becomes an outline. With every branch complete, no card is marked and the role test takes the accent back. Frontend 964/964.
**Discovered by:** the user, on 2026-11-12, in the same Sleak review. The card
order tells a player the path, but not where they are on it.
**Depends on:** QUIZ-655

The next step is the first built branch, in order, that is not complete. Its
card says "Next step", and its start button carries the full accent. Every
other start button stays neutral, as now. The role test stays the primary
action until the player has a rating on any branch. After that, the next step
takes the accent and the role test becomes an outline button. This keeps one
full accent on the page, per Sleak's accent rule.

**Acceptance Criteria:**
- A player with no ratings sees the role test as the only full-accent button
- A player with a rating sees exactly one "Next step" card, the first built
  branch not complete
- A player who completed every branch sees no "Next step" card
- The "Next step" label is text, not only colour

---

### QUIZ-657 · Lead each lesson to the next lesson in its reading order
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `22c84d9e`. `readingOrder` and `nextLessonOf` in `domain/src/lessons/lesson-view.ts`, and `lessonSummaries` reads `readingOrder`. `/api/lessons/:id` sends `nextLesson`, and the last step of `LessonPage.vue` shows "Next lesson: <title> →". `wording-and-structure-that-help` leads to `choosing-few-shot-examples`, and `what-makes-someone-good-at-prompting` leads nowhere. Domain 671/671, server 333/333, frontend 967/967. A browser check followed step 9 of `wording-and-structure-that-help` to `choosing-few-shot-examples`, and found no next link and no console error on step 10 of `what-makes-someone-good-at-prompting`.
**Discovered by:** the user, on 2026-11-12, after E45. The user asked for a
logical order for the lessons as well. E41 and E42 already put both lesson
areas in groups, in a reading order, but the order shows only on the list. The
last step of a lesson has no way forward, so a player goes back to the list
after each of the 61 lessons to find the next one.

The reading order is `lessonGroups` in `domain/src/lessons/groups.ts`, read
across the group boundaries. An area with no groups uses `allLessons` order.
`lessonSummaries` already places the lessons in that order, so one function
gives the order to both the list and the lesson. `/api/lessons/:id` sends a
`nextLesson` with its id and title, or null for the last lesson of the area.

On the last step, the place of the "Next →" button shows "Next lesson: <title>
→". The last lesson of an area shows no such link, and its "Back to the track"
link stays. The groups and their order do not change, because
`docs/notes/2026-11-08-prompting-lesson-plan.md` and
`docs/notes/2026-11-08-agentic-coding-lesson-plan.md` give their reasons.

**Acceptance Criteria:**
- The list and the next-lesson link use one reading order
- The last lesson of a group leads to the first lesson of the next group
- The last lesson of an area has a `nextLesson` of null, and its page shows no
  next-lesson link
- A step other than the last shows no next-lesson link
- The order of the lesson list does not change

---

## E47 — Track Page Polish

**E47 is complete, 2026-11-12.** The cards keep their action rows level when topics open, the navigation fits one line at 375 px, the score has a label, every action row is the same, a branch never played shows no chip, the descriptions lead with their subject, the topic counts have a label, and the tab names the track. Frontend 978/978, and the role-track, accessibility and journey e2e specs passed 39 with the existing Likert skip. When topics open, only that card grows. A `better-interface` pre-review found that the signed-in navigation scrolled out of view, and `ba9e1fc4` fixed it. The user accepted its four low findings in place of an `interface-review` run. The frontend has no lint script, and the root `eslint.config.js` fails on a missing `@eslint/eslintrc`.

Filed on 2026-11-12. A design critique of the AI-Assisted Developer track page,
signed out with no progress, at 800 px and at 375 px, found eleven problems.
The notes are in `docs/notes/2026-11-12-track-page-design-critique.md`. E45
already decided two of them. QUIZ-655 chose a left-to-right order with no
visible number, and QUIZ-656 keeps the role test as the start until the player
has a rating. The critique found no new evidence against either decision, so
neither has a ticket here. The rest are QUIZ-664 to QUIZ-671. Each ticket
ships alone.

`RoleTrack.vue` draws every track, so each change also reaches the Backend
Developer page. The tickets accept that.

### QUIZ-664 · Keep a card the same when its neighbour opens topics
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `ab5e03db`. `.track-list` is a two-column grid, and each `.branch` spans two rows as a subgrid: the card body, then `TopicPicker`. `8a518a12` then drew each card as its body and a topic panel set to `align-self: start`, so only the open card grows. A browser check found the Prompting body and panel at the same position and size before and after How LLMs Work opened its topics.
**Discovered by:** the design critique on 2026-11-12. With "Pick topics" open
on How LLMs Work, the Prompting card next to it stretched to the same height.
Its "Lessons" link and start button dropped to the bottom of the card and left
an empty area of about 120 px. QUIZ-654 put the picker under the start button,
and the row of `.track-list` stretches every card in it to the tallest card.

**Acceptance Criteria:**
- With topics open on one card, the action row of the card next to it stays
  in the same place
- The cards in a row still read as one row when every list is closed
- The card beside an open list keeps its own height (added 2026-11-12, after the user saw the neighbour still stretch)

---

### QUIZ-665 · Keep the navigation on one line on a phone
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `5050e8a1`. `Navbar.vue` uses `text-sm`, `px-4 py-3` and `whitespace-nowrap` under 640 px, and `justify-center-safe` with `overflow-x-auto`, so a wider signed-in bar scrolls instead of clipping. `ba9e1fc4` replaced the scroll with `flex-wrap` and `mx-1`, so the signed-in controls wrap whole. A browser check at 375 px measured 47 px signed out, and 73 px on two lines with the signed-in controls added by hand.
**Discovered by:** the design critique on 2026-11-12. At 375 px each navigation
label wraps: "Backend Developer" and "AI-Assisted Developer" take two lines,
and "Log in" breaks after "Log". The header is about 120 px high on an 812 px
screen.

**Acceptance Criteria:**
- At 375 px, no navigation label wraps
- At 375 px, the header is 64 px high or less
- The current track stays marked as current

---

### QUIZ-666 · Say what the track score counts
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `8471a8fe`. `.track-score` is one `<p>`, and it reads "0 / 100 progress on the role".
**Discovered by:** the design critique on 2026-11-12. The track header shows
"0 / 100" next to "0 of 12 branches complete". Nothing on the page says what
the 100 counts, so a new player cannot read the number.

**Acceptance Criteria:**
- The score carries a label, or a line next to it says what it counts
- A screen reader reads the score and its label as one statement

---

### QUIZ-667 · Give every branch card the same action row
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `93edb9bd`. `.branch__actions` is a column, so "Lessons" sits above the start button. A browser check measured every start button at 374 px and both links at 24 px.
**Discovered by:** the design critique on 2026-11-12. Two of the twelve cards,
Prompting and Agents & Tool Use, show a "Lessons" link in the action row. The
link takes width from the start button, so the start buttons have two widths
across the grid. The link is also 20 px high, under the 24 px of WCAG 2.5.8.

**Acceptance Criteria:**
- The start button has the same width on every card
- The "Lessons" link keeps its place before the start button in reading order
- The "Lessons" link has a hit area of 24 px or more

---

### QUIZ-668 · Hide "Not started" on a branch the player never played
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `65837a85`. A branch at level 0 shows no rating chip, `.chip--unplayed` is gone, and `.chip` is 12 px. `e2e/role-track.spec.ts` checks `.chip--rated` in place of the "Not started" text.
**Discovered by:** the design critique on 2026-11-12. With no progress, all
twelve cards show the same "Not started" chip, at 11.5 px. It repeats one fact
twelve times and adds a row to every card.

**Acceptance Criteria:**
- A branch with no sitting shows no rating chip
- A branch with a sitting shows its rating chip as now
- A rating chip is 12 px or larger

---

### QUIZ-669 · Lead each branch description with its subject
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `81a1188e`. All 28 `Measures ...` descriptions lead with their subject, and the track subtitle adds "Each one tests what you know of one subject." `description.test.ts` lost its QUIZ-121 "Measures or Maps" prefix rule and now checks that a description does not start with its label. The two role-test descriptions share four words, but neither is a branch card.
**Discovered by:** the design critique on 2026-11-12. All twelve descriptions
start with "Measures whether you know" or "Measures whether your". The part that
tells the branches apart starts after the fourth or fifth word, so a reader who
scans the grid reads the same words twelve times.

**Acceptance Criteria:**
- No two descriptions start with the same four words
- The page says once, above the list, what a branch measures

---

### QUIZ-670 · Label the question count on a topic chip
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `64290911`. The count carries a hidden " questions left for you", and the hint adds "The number is the questions left for you." The count is what the player can still be asked, not the bank size.
**Discovered by:** the design critique on 2026-11-12. An open topic list shows
chips such as "Hallucination & Fabrication 67". The number has no label, so a
player cannot tell a count of questions from a score.

**Acceptance Criteria:**
- Each chip says or exposes "67 questions", not a bare number
- A screen reader reads the label with the count

---

### QUIZ-671 · Name the track in the browser tab
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `825f31ea`. `RoleTrack.vue` sets `<label> · Developer Quizzes` when the track loads and restores "Developer Quizzes" on unmount.
**Discovered by:** the design critique on 2026-11-12. Every page has the title
"Developer Quizzes" from `frontend/index.html`, so two open tracks look the same
in the tab bar and in the browser history.

**Acceptance Criteria:**
- A track page has the track name in its title, for example
  "AI-Assisted Developer · Developer Quizzes"
- Other pages keep the current title

---

### QUIZ-1146 · Keep the case of an acronym in a topic name
**Type:** Bug | **Priority:** P3
**Discovered by:** the user's screenshot of the track page on 2026-12-21, while
the cards were aligned. The card for Reviewing AI-Generated Code says "Ai
reviewers". `sentenceCase` in `frontend/src/progress.ts` lowers every letter
after the first, so each acronym in a category name shows in the wrong case. At
least eight category names carry one, such as "Queries & SQL" and "CSS & Layout".

**Value alone:** a player reads each topic name as it is spelled, on the track
card, the chapter and the progress page.

**Acceptance Criteria:**
- "AI Reviewers" shows as "AI reviewers", and "Queries & SQL" shows as "Queries & SQL"
- "Provider APIs & Documentation" shows as "Provider APIs & documentation"
- "JavaScript & the DOM" keeps the case of both names

## E63 — Lessons First Track Page

**E63 is complete, 2026-11-29.** The track page is a table of contents: each branch card is one link to its chapter, with a topic bar, "N of M topics done" and "Lessons x of y · Quiz N%". No rung name shows, and "Pick topics" is gone. The chapter shows each topic's lessons as rows, with "Quiz this topic" and "Quiz the whole branch". A sitting on one topic passes it at 8 of 10 (migration `011_topic_pass.sql`), and a branch is complete only with its lessons and its quiz threshold. Backend Developer is hidden until it has lessons, so `/` opens AI-Assisted Developer. The full suite passes: domain 1005, server 374, frontend 1400, e2e 48. The `interface-review` fixed one finding, the topic in each topic quiz button's screen reader name. The `adversarial-pr-review` ran 8 hunters and 5 refuters: 14 of 15 findings survived. Three major ones were fixed: a spent topic now recycles (`ad15c9ad`), and route and page tests now cover the lesson gate and the topic replay. QUIZ-893 to QUIZ-897 hold the 11 minor ones.

Filed on 2026-11-29 from a grilling session on the AI-Assisted Developer
branch card. The card showed `Junior · 0 / 2400`, a "Next step" chip, a
"Lessons" text link, a "Climb this branch" button and "Pick topics". The user
found the rung and the MMR number confusing. The main button started a quiz,
and the lessons were a small link.

Each lesson group in `domain/src/lessons/groups.ts` uses a bank category as its
title. So a branch already has one unit for reading and quizzing: **topic =
lesson group = quiz category**.

**Decisions (2026-11-29):**
- Two pages, like a book. The track page is the table of contents. The branch
  page (`?lessons=<area>`) is the chapter.
- A branch is complete when all its lessons are complete **and** its quiz MMR
  reached the threshold.
- A topic is done when all its lessons are complete **and** the player scored
  at least 8 of 10 in one sitting that draws only that topic. Attempts have no
  limit.
- A topic sitting counts toward the branch MMR, as a drafted sitting does now.
- The rung names (Junior to Staff) leave the track page. Quiz progress shows as
  `Quiz N%` of the threshold.
- The track card says "N of M topics done". It never names a topic, so topics
  done out of order need no special text.
- "Pick topics" goes. "Quiz this topic" and "Quiz the whole branch" replace it.
  The whole-branch quiz has no lock.
- The role test keeps today's rule: primary until the player has a score on a
  branch, secondary after.

**Not decided:** what the `/ 100` role score in the track header measures. It
stays as it is.

**The measure.** A new player sees each branch as one link with a topic bar. On
the branch page, the main action reads a lesson, and each topic offers its own
quiz.

### QUIZ-887 · Show quiz progress as a percentage, not a rung
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-29. `RoleTrack.vue` shows `Quiz N%` in the rated chip, from `quizPercent`, rounded down and capped at 100. `role-track.test.ts` pins `Quiz 62%` for 1500 of 2400 and `Quiz 100%` for 2600.
**Discovered by:** the grilling session on 2026-11-29. The user called
`Junior · 0 / 2400` confusing. The 0 is net MMR floored at zero, so a player
who sat the branch once can see 0.
The chip in `frontend/src/features/role-track/RoleTrack.vue` shows
`{{ rating.label }} · {{ rating.progress }} / {{ rating.threshold }}`.

**Value alone:** the branch card says how far the quiz is in one plain number.

**Work:**
- Replace the chip text with `Quiz N%`, where N is `progress / threshold`, rounded down and capped at 100

**Acceptance Criteria:**
- No rung name (Junior, Mid, Senior, Staff) shows on the track page
- 840 of 2400 shows `Quiz 35%`, and 2600 of 2400 shows `Quiz 100%`
- A branch never sat shows no quiz figure, as now (QUIZ-668)

### QUIZ-888 · Make each branch card one link to its chapter
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-29. Each branch card in `RoleTrack.vue` is one `a.branch__link` to `?lessons=<area>`, with a chevron and no control inside it. It draws one segment a topic from `/api/track` `topics`, the line "N of M topics done" and the line "Lessons x of y · Quiz N%", or "Lessons coming soon". A small "Next step" label and a 2 px accent edge replace the chip. The branch quiz starts on the chapter, and a chapter with no topics (Fundamentals) still offers "Quiz the whole branch". `e2e/support/candidate.ts` starts a branch through the card and the chapter. The full e2e run passed 47 of 48, and the one failure passed three reruns: the QUIZ-796 flake.
**Depends on:** QUIZ-887
**Discovered by:** the grilling session on 2026-11-29. With topic tiles on the
track page, twelve branches made 72 tiles. The user chose two pages, a table
of contents and a chapter, to keep each page short.

**Value alone:** the track page reads as a table of contents, and one click
opens a branch's lessons.

**Work:**
- Make the whole branch card one link to `?lessons=<area>`, with a chevron, and remove its buttons
- Add a segmented bar, one segment for each lesson group, in group order. A segment fills when the group's lessons are complete (QUIZ-890 adds the topic pass)
- Add the line "N of M topics done" and the line "Lessons x of y · Quiz N%"
- Replace the "Next step" chip with an accent border and a small "Next step" label on the same card

**Acceptance Criteria:**
- A branch card holds no button or link inside its link
- Vibe Coding shows five segments, and How LLMs Work shows six
- Topics done out of order fill their own segments and leave gaps
- A keyboard user reaches each card with Tab and opens it with Enter
- A branch with no lessons (AI Security, Responsible AI) stays on the track and still links to a chapter. Its card says "Lessons coming soon" in place of the lesson count. Its chapter shows "Lessons coming soon" in each topic section in place of lesson rows, and keeps "Quiz this topic" and "Quiz the whole branch"

### QUIZ-889 · Give each topic on the branch page its own quiz
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-29. `branchTopics` in `domain/src/lessons/lesson-view.ts` gives a branch's topics in reading order, and a bank category with no lesson group is a topic with no lessons. `/api/track` sends `topics` on each branch. `LessonList.vue` draws one section a topic with dots, "Quiz this topic" and "Lessons coming soon", short lesson rows, a header with "Lessons x of y · Quiz N%" and "Quiz the whole branch". The existing Start or Continue button is the one primary action and opens the first unread lesson, and that row says "Next". The rows drop the opening sentence and the question count. A sitting started here returns to this page. `TopicPicker.vue` is deleted. `e2e/role-track.spec.ts` starts a topic quiz from `?lessons=llm_fundamentals`.
**Discovered by:** the grilling session on 2026-11-29. The user wanted lessons
first and a quiz after each topic, then a whole-branch quiz at the end.
`frontend/src/features/lessons/LessonList.vue` shows the lessons in topic
sections and has no quiz.

**Value alone:** a player can read a topic and quiz on that topic from the same
page.

**Work:**
- Add "Quiz the whole branch" to the branch page header
- Add "Quiz this topic" to each topic section. It starts a branch sitting drafted to that one category
- Show each topic's progress as one dot for each lesson
- Show a "Read" button on the first unread lesson in reading order
- Replace the large lesson cards (E40) with short rows: a check mark when complete, the title and the minutes
- Show "Lessons x of y · Quiz N%" in the branch page header
- Remove "Pick topics" from the track page

**Acceptance Criteria:**
- "Quiz this topic" on Tokens & Training starts a sitting where every question carries that category
- The `#<topic>` link from the results screen still scrolls to its section (QUIZ-629)
- Exactly one primary button shows on the page
- Each lesson is one row with its status, title and minutes, and the row opens the lesson
- The header shows the same lesson count and Quiz % as the branch card on the track page

### QUIZ-890 · Record a topic pass at 8 of 10
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-29. `server/src/topic-pass.js` stores passes (memory and Postgres), and migration `011_topic_pass.sql` adds the `topic_pass` table. A sitting drafted to one topic passes it at 8 of 10 (`TOPIC_PASS_MARK`). `/api/track` sends `passed` on each topic. The card counts a topic done when its lessons are complete and its quiz is passed. The chapter shows "✓ Quiz passed" and "Quiz again", and the results screen says "Topic passed." or "You need 8 to pass this topic.". Play again keeps the topic. A deploy must run `npm run migrate -- 011`, then `npm run check:schema`. The chapter reads the passes from `/api/track`, not `/api/lessons` as the Work list said: the chapter already reads that route for its topics. The adversarial review found that a spent topic refused to start, so it could never be passed. `ad15c9ad` lets a sitting on one topic recycle that topic.
**Depends on:** QUIZ-889
**Discovered by:** the grilling session on 2026-11-29. The user chose that a
topic is done only after its lessons **and** its quiz. The server stores MMR
for each branch, not for each topic, so nothing records a topic result now.

**Value alone:** a topic segment fills only when the player read it and showed
that they know it.

**Work:**
- Store a pass for each player and each topic when a sitting drafted to that one topic ends with at least 8 of 10 correct
- A migration adds the store. The deploy runs it before the code that uses it
- Send the passed topics with `/api/track` and `/api/lessons`
- A topic segment and a topic section show done only with all lessons complete and a pass

**Acceptance Criteria:**
- 8 of 10 records a pass, and 7 of 10 does not
- A sitting drafted to two topics records no pass
- A pass recorded before the lessons are complete counts when the last lesson is complete
- After a topic sitting, the results screen gives the score and the pass mark: "7 of 10. You need 8 to pass this topic." or "8 of 10. Topic passed."
- On the branch page, a passed topic shows "✓ Quiz passed" in place of "Quiz this topic", and a player can still start that topic quiz again
- `npm run check:schema` passes after the migration

### QUIZ-891 · Complete a branch only when its lessons are complete too
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-29. `/api/track` sends `progress.complete` as the stored completion and `areAllLessonsCompleted` (`domain/src/lessons/lesson-view.ts`). The stored completion stays permanent, and the lessons are a second gate on top of it, so a branch complete by MMR alone shows complete again once its lessons are. The track header count and the next-step branch read the same field. A branch with no lessons keeps the quiz rule alone. The domain tests pin the rule, and `server/tests/lesson-gate-route.test.js` checks the route: a branch past its threshold with one unread lesson is not complete, then is complete after that lesson.
**Discovered by:** the grilling session on 2026-11-29. The user chose that a
branch needs both its lessons and its quiz threshold. Now `progress.complete`
uses only the MMR.

**Value alone:** "✓ Complete" means that the player read the branch and passed
its quiz.

**Work:**
- Set a branch complete only when all its lessons are complete and the MMR reached the threshold
- Use the same rule for "N of M branches complete" in the track header and for the next-step branch

**Acceptance Criteria:**
- A branch at the threshold with one unread lesson does not show "✓ Complete"
- A branch with no lessons keeps the MMR rule alone
- A branch that is complete by MMR alone loses "✓ Complete" until its lessons are complete. This replaces the permanent completion of QUIZ-152
- The `/ 100` role score does not change

### QUIZ-892 · Hide the Backend Developer track until it has lessons
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-29. `track-link.ts` gives each track a `listed` flag, and Backend Developer is `false`. `LISTED_TRACKS` feeds the navbar and `DEFAULT_TRACK`, so `/` opens AI-Assisted Developer, and `?track=backend-developer` still opens the hidden track. `game-page.test.ts` and `e2e/role-track.spec.ts` cover both.
**Discovered by:** the E63 gap review on 2026-11-29. No Backend Developer
branch has lessons, so QUIZ-888 would make eleven cards that open a chapter
with no reading. The user chose to hide the track until its lessons exist.
`frontend/src/track-link.ts` lists it in `LINKABLE_TRACKS`, and `RoleTrack.vue`
opens it when no `?track=` is given.

**Value alone:** a player sees only the track that has lessons, and `/` opens it.

**Work:**
- Remove Backend Developer from the navbar
- Open AI-Assisted Developer at `/`
- Keep the track data, the banks and the questioners. Nothing is deleted

**Acceptance Criteria:**
- The navbar names only AI-Assisted Developer
- `/` opens AI-Assisted Developer
- `?track=backend-developer` still opens the track, so an old link does not break
- The e2e tests that open `/` expect AI-Assisted Developer

**Show the track again when:** Backend Developer has lessons for its branches.

### QUIZ-893 · Show one primary button on a chapter whose lessons are all read
**Type:** Bug | **Priority:** P3
**Discovered by:** the E63 adversarial review on 2026-11-29. QUIZ-889 says that exactly one primary button
shows on the branch page. In `frontend/src/features/lessons/LessonList.vue`
the primary button is Start or Continue, with `v-if="nextUp"`. When every lesson
is complete, or the branch has no lessons, the only header button is the
secondary "Quiz the whole branch". The page then has no primary action at the
moment that the whole-branch quiz is the next step. The test "shows exactly one
primary button" mounts only a chapter with unread lessons.

**Value alone:** a player who finished the reading sees the branch quiz as the next step.

**Work:**
- Make "Quiz the whole branch" primary when no lesson is left to read

**Acceptance Criteria:**
- A chapter with every lesson complete shows exactly one primary button, "Quiz the whole branch"
- A chapter with no lessons shows the same
- A chapter with unread lessons keeps Start or Continue as its one primary button

### QUIZ-894 · Show a topic pass that fell back to memory, or stop saying it is kept
**Type:** Bug | **Priority:** P3
**Discovered by:** the E63 adversarial review on 2026-11-29. The doc of `PostgresTopicPasses` in
`server/src/topic-pass.js` says that a failed write lands in memory, "so the
result is not lost for the session". `passedFor` never reads that fallback, so
a pass written while the database is down does not show until a later sitting
passes the topic again. `server/tests/topic-pass.test.js` checks only that the
failed write does not throw. `lesson-progress.js` states the same trade-off
honestly.

**Value alone:** the code and its doc agree on what a failed write keeps.

**Work:**
- Either merge the fallback into the result of `passedFor`, or correct the doc to say that a read answers nothing from the fallback

**Acceptance Criteria:**
- A test writes a pass to an unreachable database, reads it back, and asserts the chosen result

### QUIZ-895 · Give the topic pass mark one source
**Type:** Bug | **Priority:** P3
**Discovered by:** the E63 adversarial review on 2026-11-29. `TOPIC_PASS_MARK = 8` is declared in
`server/src/topic-pass.js` and again in
`frontend/src/features/game-over/GameOver.vue`. Nothing ties the two. If one
changes, the results screen says "Topic passed." for a sitting that the server
did not record as a pass.

**Value alone:** the results screen and the stored pass use the same mark.

**Work:**
- Send the mark from the server, for example on each topic of `/api/track` or with the end of the sitting, and read it in `GameOver.vue`

**Acceptance Criteria:**
- The frontend holds no literal pass mark
- A test fails if the mark that the results screen uses differs from the server's

### QUIZ-896 · Close the test gaps that the E63 review found
**Type:** Test | **Priority:** P3
**Discovered by:** the E63 adversarial review on 2026-11-29. Each gap below lets a regression pass the suite.
- No route test checks that a claim moves topic passes to the account, or that a player delete removes them (`topicPasses.reassign` and `forget` in `server/src/app.js`).
- `frontend/test/features/role-track/role-track.test.ts` has an `it.each` row that asserts the card text does not contain '/'. The quiz figure is now `Quiz N%`, so the row cannot fail.
- E63 deleted the RoleTrack test "carries the recycle notice up with the sitting", and no test replaced it.
- `frontend/test/features/lessons/lesson-list.test.ts` has no test of the header quiz figure at the 100% cap, or of no figure for a branch never sat.
- `e2e/role-track.spec.ts` "a topic quiz starts from the branch lessons" checks only that a sitting starts, not that it is drafted to the topic.

**Value alone:** each of these behaviors has a test that fails when it breaks.

**Acceptance Criteria:**
- Each gap above has a test, and each new test fails when the behavior it covers is removed

### QUIZ-897 · Tidy two leftovers of the E63 change
**Type:** Refactor | **Priority:** P3
**Discovered by:** the E63 adversarial review on 2026-11-29.
- The comment above `onReplay` in `frontend/src/pages/GamePage.vue` says that topic picks are not carried, but the code now carries the topic of a topic sitting.
- `startType` in `frontend/src/features/role-track/RoleTrack.vue` has one caller, so its `tags` and `startingId` parameters always get `[]` and `ROLE_TEST`.

**Value alone:** the code says what it does, with no parameter that carries nothing.

**Acceptance Criteria:**
- The `onReplay` comment describes the topic replay
- `startType` takes no parameter that has only one value

---

## E69 — Forward Deployment Engineer Track

**Closed 2026-12-19.** QUIZ-980 to QUIZ-993 are done. The adversarial review of the epic code kept three of four findings, all missing tests, and each is fixed in its own commit (`8a0b9b9e`, `4e08cc38`, `be241c2a`). The fourth was QUIZ-994. QUIZ-994, QUIZ-1009 and QUIZ-1010 closed the same day.

Filed on 2026-12-19 from a planning session. The user asked for a third role
track, "Forward Deployment Engineer" (FDE). An FDE works with a customer on
site: they find the problem, scope a solution, integrate it with the customer
systems, and deliver a pilot.

**Decisions (2026-12-19):**
- The track mixes banks. Seven branches reuse banks that exist. Four branches
  get new banks, each from a ledger at L2, as E24 did.
- The track ships with `listed: false` in `LINKABLE_TRACKS`. It is listed when
  its new branches have lessons, the QUIZ-892 rule.
- The first branch is `customer-discovery`, a new bank. `isPaidWhere` in
  `domain/src/paid-branch.ts` makes a bank free on every track when it is first
  on any track. A reused bank in first place would become free on the
  AI-Assisted Developer track too. Until its bank exists, the first branch
  carries a `null` questionerType, which matches no bank.

| Branch | Label | Bank | Depends on |
|---|---|---|---|
| `customer-discovery` | Customer Discovery | new | — |
| `api-design` | APIs & HTTP | reused | — |
| `llm-apis` | Building on LLM APIs | reused | — |
| `solution-scoping` | Solution Scoping | new | `customer-discovery` |
| `systems-integration` | Systems Integration | new | `api-design` |
| `context-retrieval` | Context & Retrieval | reused | `llm-apis` |
| `llm-evaluation` | Evaluating LLM Output | reused | `llm-apis` |
| `agentic-coding` | Agents & Tool Use | reused | `llm-apis`, `context-retrieval` |
| `security` | Security | reused | `systems-integration` |
| `observability` | Observability | reused | `systems-integration` |
| `pilot-delivery` | Pilots & Handover | new | `solution-scoping`, `systems-integration` |

**Two banks may not own one subject (ADR 0003).** Each ledger ticket settles its
lines before it grades a claim: `customer-discovery` and `solution-scoping`
against `leadership` and `agile`, `systems-integration` against `api-design`,
and `pilot-delivery` against `devops`.

---

### QUIZ-980 · Open the Forward Deployment Engineer track, unlisted
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning E69 on 2026-12-19.

**Value alone:** a player who opens `?track=forward-deployment-engineer` sees
the whole FDE graph, sits the seven reused branches, and sits a role test across
them. The navbar does not name the track yet.

**Acceptance Criteria:**
- `forwardDeploymentEngineerTrack` in `domain/src/role-track.ts` draws the eleven
  branches above, in that order. The four new branches carry `null`
- `trackProblems` returns an empty list for it
- The factory answers `forward-deployment-engineer` with a role test
- `LINKABLE_TRACKS` names the track with `listed: false`
- A role-test quiz folder exists in `frontend/src/quizzes/forward-deployment-engineer/`,
  and `quiz-registry.ts` registers it
- No reused bank becomes free: a test in `domain/tests/paid-branch.test.ts` says so
- `server/src/domain/dist` and `server/public` are rebuilt
- Tests, build and linter pass

**Shipped:** 2026-12-19. `forwardDeploymentEngineerTrack` in `domain/src/role-track.ts` draws eleven branches, and the four FDE branches carry `NO_BANK`. The factory answers `forward-deployment-engineer` with a role test over the seven reused banks. `LINKABLE_TRACKS` names the track with `listed: false`, and `frontend/src/quizzes/forward-deployment-engineer/` holds its role test. `paid-branch.test.ts` shows that `llm-apis` and `api-design` stay paid. `e2e/support/quiz-catalog.ts` lists a shared branch once. Domain 1026, server 431, frontend 1441 and Playwright 51 pass (`96ac1bac`, `7ae24222`).

---

### QUIZ-981 · Open a Customer Discovery evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning E69 on 2026-12-19.

The ledger for the `customer-discovery` branch. It covers problem interviews,
requirement elicitation with a customer, finding the real user, and the cost of
a wrong problem statement.

**Value alone:** a graded answer to what is known about customer discovery for
an engineer on site, useful whether or not a question is ever written from it.

**Acceptance Criteria:**
- `evidence-based-practice-questions`' **Scope** section names `customer_discovery`,
  with its bounds against `leadership` and `agile`
- `docs/research/practice/customer_discovery.md` exists at Maturity L2, with
  `Banks:` naming `domain/src/customer-discovery-questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief, so folklore rows are earned
- No citation appears that did not come back from a tool call
- `validate-ledger.mjs` passes on the ledger
- No questions are authored in this ticket

**Shipped:** 2026-12-19, in a parallel worktree. `docs/research/practice/customer_discovery.md` at Maturity L2 after two passes and 18 queries, 54 claims: 4 strong, 36 moderate, 2 contested, 11 folklore, 1 unsupported. The evidence skill **Scope** names `customer_discovery`. `validate-ledger.mjs` passes (`c55ebf4e`).

---

### QUIZ-982 · Add the Customer Discovery branch to the FDE track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-981, QUIZ-980
**Discovered by:** planning E69 on 2026-12-19.

**Value alone:** the free first branch of the FDE track plays a quiz keyed to
evidence.

**Acceptance Criteria:**
- `domain/src/customer-discovery-questions/{junior,mid,senior,staff}.ts` hold
  10 questions a tier, each keyed to an L2 claim per `keying-a-bank-to-its-ledger`
- The quiz is wired per `adding-a-quiz`, and the branch names its type
- No stem matches a stem in another bank, while QUIZ-247 is open
- `validate-quiz.mjs` passes, and `server/src/domain/dist` is rebuilt
- Tests, build and linter pass

**Shipped:** 2026-12-19, bank in a parallel worktree. `domain/src/customer-discovery-questions/` holds 40 questions, one for each of the 40 keyable claims, and 15 folklore distractor references. `CustomerDiscoveryQuestioner`, the factory entry, the branch type and `frontend/src/quizzes/customer-discovery/` wire it, and `ENABLED_AREAS` names `customer_discovery`. `validate-quiz.mjs` passes. Domain 1034, server 431, frontend 1457 pass, and Playwright 54 of 55, the one failure being QUIZ-796 (`0003f7d4`, `b5cfb083`).

---

### QUIZ-983 · Open a Solution Scoping evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning E69 on 2026-12-19.

The ledger for the `solution-scoping` branch. It covers estimates, scope
negotiation, build-or-buy choices, and proofs of concept against production
builds.

**Value alone:** a graded answer to what is known about scoping a customer
solution.

**Acceptance Criteria:**
- The evidence skill **Scope** names `solution_scoping`, with its bounds against
  `agile` and `customer_discovery`
- `docs/research/practice/solution_scoping.md` exists at Maturity L2, with
  `Banks:` naming `domain/src/solution-scoping-questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief
- No citation appears that did not come back from a tool call
- `validate-ledger.mjs` passes on the ledger
- No questions are authored in this ticket

**Shipped:** 2026-12-19, in a parallel worktree. `docs/research/practice/solution_scoping.md` at Maturity L2 after two passes and 16 queries, 56 claims: 3 strong, 40 moderate, 3 contested, 9 folklore, 1 unsupported. `agile` keeps how an estimate is made, and this ledger keeps the estimate once it is a price or a contract. `validate-ledger.mjs` passes (`18e29286`).

---

### QUIZ-984 · Add the Solution Scoping branch to the FDE track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-983, QUIZ-982
**Discovered by:** planning E69 on 2026-12-19.

**Value alone:** a player on the FDE track can sit the Solution Scoping branch.

**Acceptance Criteria:**
- `domain/src/solution-scoping-questions/{junior,mid,senior,staff}.ts` hold
  10 questions a tier, each keyed to an L2 claim
- The quiz is wired per `adding-a-quiz`, and the branch names its type
- No stem matches a stem in another bank
- `validate-quiz.mjs` passes, and `server/src/domain/dist` is rebuilt
- Tests, build and linter pass

**Shipped:** 2026-12-19, bank in a parallel worktree. `domain/src/solution-scoping-questions/` holds 40 questions keyed to 40 claims, with 7 folklore distractor references and `-52` unused. Wired as QUIZ-982 was, and `ENABLED_AREAS` names `solution_scoping`. `validate-quiz.mjs` passes, and the same suites pass (`831e477c`, `b5cfb083`).

---

### QUIZ-985 · Open a Systems Integration evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning E69 on 2026-12-19.

The ledger for the `systems-integration` branch. It covers integration with
customer systems you do not own: data contracts, legacy systems, authentication
across an organization boundary, and failure at an integration point.

**Value alone:** a graded answer to what is known about integration with a
customer system.

**Acceptance Criteria:**
- The evidence skill **Scope** names `systems_integration`, with its bounds
  against `api_design` and `security`
- `docs/research/practice/systems_integration.md` exists at Maturity L2, with
  `Banks:` naming `domain/src/systems-integration-questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief
- No citation appears that did not come back from a tool call
- `validate-ledger.mjs` passes on the ledger
- No questions are authored in this ticket

**Shipped:** 2026-12-19, in a parallel worktree. `docs/research/practice/systems_integration.md` at Maturity L2 after two passes and 16 queries, 69 claims: 5 strong, 51 moderate, 2 contested, 10 folklore, 1 unsupported. `api_design` keeps the interface you publish, and this ledger keeps the interface you consume and cannot change. `validate-ledger.mjs` passes (`83f4ea4c`).

---

### QUIZ-986 · Add the Systems Integration branch to the FDE track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-985, QUIZ-980
**Discovered by:** planning E69 on 2026-12-19.

**Value alone:** a player on the FDE track can sit the Systems Integration branch.

**Acceptance Criteria:**
- `domain/src/systems-integration-questions/{junior,mid,senior,staff}.ts` hold
  10 questions a tier, each keyed to an L2 claim
- The quiz is wired per `adding-a-quiz`, and the branch names its type
- No stem matches a stem in another bank
- `validate-quiz.mjs` passes, and `server/src/domain/dist` is rebuilt
- Tests, build and linter pass

**Shipped:** 2026-12-19, bank in a parallel worktree. `domain/src/systems-integration-questions/` holds 40 questions keyed to 40 of 56 keyable claims. Wired as QUIZ-982 was, and `ENABLED_AREAS` names `systems_integration`. `validate-quiz.mjs` passes, and the same suites pass (`a355e98f`, `b5cfb083`).

---

### QUIZ-987 · Open a Pilots & Handover evidence ledger at L2
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** planning E69 on 2026-12-19.

The ledger for the `pilot-delivery` branch. It covers pilot success criteria,
moving a pilot to production, handover to a customer team, and documentation
that a customer team uses.

**Value alone:** a graded answer to what is known about delivering and handing
over a customer pilot.

**Acceptance Criteria:**
- The evidence skill **Scope** names `pilot_delivery`, with its bounds against
  `devops` and `solution_scoping`
- `docs/research/practice/pilot_delivery.md` exists at Maturity L2, with
  `Banks:` naming `domain/src/pilot-delivery-questions/{junior,mid,senior,staff}.ts`
- At least one pass aims at practitioner belief
- No citation appears that did not come back from a tool call
- `validate-ledger.mjs` passes on the ledger
- No questions are authored in this ticket

**Shipped:** 2026-12-19, in a parallel worktree. `docs/research/practice/pilot_delivery.md` at Maturity L2 after two passes and 14 queries, 50 claims: 5 strong, 35 moderate, 1 contested, 9 folklore. No study names the forward deployment engineer role, so the claims come from pilot, handover and ML-to-production research. `validate-ledger.mjs` passes (`bd07d143`).

---

### QUIZ-988 · Add the Pilots & Handover branch to the FDE track
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-987, QUIZ-984, QUIZ-986
**Discovered by:** planning E69 on 2026-12-19.

**Value alone:** a player on the FDE track can sit the Pilots & Handover branch,
and every branch of the track has a bank.

**Acceptance Criteria:**
- `domain/src/pilot-delivery-questions/{junior,mid,senior,staff}.ts` hold
  10 questions a tier, each keyed to an L2 claim
- The quiz is wired per `adding-a-quiz`, and the branch names its type
- No stem matches a stem in another bank
- `validate-quiz.mjs` passes, and `server/src/domain/dist` is rebuilt
- Tests, build and linter pass

**Shipped:** 2026-12-19, bank in a parallel worktree. `domain/src/pilot-delivery-questions/` holds 40 questions keyed to the 40 keyable claims, with 11 folklore distractor references. Wired as QUIZ-982 was, and `ENABLED_AREAS` names `pilot_delivery`. Source 26 of the ledger was moved into one trailer so the generator reads it. Every branch of the track now has a bank. `validate-quiz.mjs` passes, and the same suites pass (`88f90155`, `0032117e`, `b5cfb083`).

---

### QUIZ-989 · Write the Customer Discovery lessons
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-982
**Discovered by:** planning E69 on 2026-12-19.

**Value alone:** a player can read before a Customer Discovery sitting.

**Acceptance Criteria:**
- `domain/src/lessons/customer-discovery.ts` holds a lesson for each claim that
  keys a question, per `writing-a-lesson`, with groups in `groups.ts`
- `index.ts` and `boss-fight.ts` name the area, and `domain/tests/lessons.test.ts`
  carries its literals
- `check-lessons.ts` reports no claim with no lesson for the area
- Tests, build and linter pass

**Shipped:** 2026-12-19, batch in a parallel worktree. `domain/src/lessons/customer-discovery.ts` holds 12 lessons that cover all 40 keyed claims, with boss fights of 3 or 4 questions and no groups. A fresh read against the ledger corrected six sentences. check-lessons reports 0 claims with no lesson (`5e563a03`, `86b665c5`).

---

### QUIZ-990 · Write the Solution Scoping lessons
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-984
**Discovered by:** planning E69 on 2026-12-19.

**Value alone:** a player can read before a Solution Scoping sitting.

**Acceptance Criteria:**
- `domain/src/lessons/solution-scoping.ts` holds a lesson for each claim that
  keys a question, per `writing-a-lesson`, with groups in `groups.ts`
- `index.ts` and `boss-fight.ts` name the area, and `domain/tests/lessons.test.ts`
  carries its literals
- `check-lessons.ts` reports no claim with no lesson for the area
- Tests, build and linter pass

**Shipped:** 2026-12-19, batch in a parallel worktree. `domain/src/lessons/solution-scoping.ts` holds 13 lessons that cover all 40 keyed claims, and `adding-people-to-a-late-project` keeps a `close` paragraph for its one finding. A fresh read corrected nine strings. check-lessons reports 0 claims with no lesson (`b7db6f35`, `d73d7363`).

---

### QUIZ-991 · Write the Systems Integration lessons
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-986
**Discovered by:** planning E69 on 2026-12-19.

**Value alone:** a player can read before a Systems Integration sitting.

**Acceptance Criteria:**
- `domain/src/lessons/systems-integration.ts` holds a lesson for each claim that
  keys a question, per `writing-a-lesson`, with groups in `groups.ts`
- `index.ts` and `boss-fight.ts` name the area, and `domain/tests/lessons.test.ts`
  carries its literals
- `check-lessons.ts` reports no claim with no lesson for the area
- Tests, build and linter pass

**Shipped:** 2026-12-19, batch in a parallel worktree. `domain/src/lessons/systems-integration.ts` holds 13 lessons that cover all 40 keyed claims, with no myths, because no folklore row keys a question. A fresh read corrected seven strings. check-lessons reports 0 claims with no lesson (`767f85f5`, `87a2f80a`).

---

### QUIZ-992 · Write the Pilots & Handover lessons
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-988
**Discovered by:** planning E69 on 2026-12-19.

**Value alone:** a player can read before a Pilots & Handover sitting.

**Acceptance Criteria:**
- `domain/src/lessons/pilot-delivery.ts` holds a lesson for each claim that
  keys a question, per `writing-a-lesson`, with groups in `groups.ts`
- `index.ts` and `boss-fight.ts` name the area, and `domain/tests/lessons.test.ts`
  carries its literals
- `check-lessons.ts` reports no claim with no lesson for the area
- Tests, build and linter pass

**Shipped:** 2026-12-19, batch in a parallel worktree. `domain/src/lessons/pilot-delivery.ts` holds 13 lessons that cover all 40 keyed claims, with eight myths. A fresh read corrected eight strings. check-lessons reports 0 claims with no lesson (`dd1746fb`, `682032ec`).

---

### QUIZ-993 · List the FDE track in the navbar
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-989, QUIZ-990, QUIZ-991, QUIZ-992
**Discovered by:** planning E69 on 2026-12-19.

**Value alone:** a player finds the FDE track from the navbar, without its link.

**Acceptance Criteria:**
- `LINKABLE_TRACKS` names the track with `listed: true`
- The navbar tests and the e2e specs that read the navbar expect it
- Tests, build and linter pass, and `interface-review` passes on the change

**Shipped:** 2026-12-19. `frontend/src/track-link.ts` lists Forward Deployment Engineer, so the navbar names it beside AI-Assisted Developer, and the navbar test in `game-page.test.ts` expects both. The interface review approved the change. Frontend 1513 tests pass (`9d50d45d`, `dbafc9fe`).

---

### QUIZ-994 · A lesson of a shared branch links back to the first track that holds it
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** planning E69 on 2026-12-19. The FDE track is the first track
that shares branches with another track.

`lessonView` in `domain/src/lessons/lesson-view.ts` sets `trackId` from the
first track in `roleTracks` that holds the area. A player who opens a Building
on LLM APIs lesson from the FDE track gets a link back to the AI-Assisted
Developer track. The player leaves the track they chose.

**Value alone:** a lesson link returns the player to the track they came from.

**Acceptance Criteria:**
- A lesson opened from a track links back to that track
- A test covers a branch that two tracks share
- Tests, build and linter pass

**Shipped:** 2026-12-19. The lessons, folklore and lesson routes in `server/src/app.js` take an optional `track` and prefer that track when it holds the area. A lesson link keeps `?track=`, and `lesson-link.ts` adds `lessonTrackFromLocation` and `withTrack`. The track page, the lesson list and the lesson page carry it through every lesson link. `server/tests/lessons.test.js` covers Agents & Tool Use, which the AI-Assisted Developer and FDE tracks share. Checked in the browser: a lesson opened from FDE links back to FDE (`7e39e228`, `a165bbf6`).

---

### QUIZ-1009 · Draw the three role-test results screens from one component
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** QUIZ-980 on 2026-12-19. The FDE role test needed a third
copy of `GameOver.vue`.

`frontend/src/quizzes/backend-developer/GameOver.vue`,
`ai-assisted-developer/GameOver.vue` and
`forward-deployment-engineer/GameOver.vue` differ only in the role name. A
fix to the account ask or to the rank colors reaches one copy and not the
others. QUIZ-718 removed the same kind of copy for the branch quizzes with
`rankedGameOver`.

**Value alone:** a change to the role-test results screen reaches every track.

**Acceptance Criteria:**
- One component draws the role-test results screen, given the role name
- The three role-test definitions use it, and the three copies are deleted
- Tests, build and linter pass, and `interface-review` passes on the change

**Shipped:** 2026-12-19. `frontend/src/components/RoleTestGameOver.vue` takes the role name, and `roleTestGameOver` in `role-test-game-over.ts` binds it in each role-test definition. The three `GameOver.vue` copies are deleted. `test/quizzes/role-test-game-over.test.ts` checks the FDE rank name (`5a15fe0c`).

---

### QUIZ-1010 · Ledger row solution_scoping-48 states the prototype risk backwards
**Type:** Defect | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the fresh read of the Solution Scoping lessons on 2026-12-19, during E69. The row says "Using production code as a prototype puts product quality at risk". Its own evidence column says that [60] measured lower robustness in prototype code, and the lesson reads it that way: prototype code that ships as the product.

The cost: the bank question and the lesson key on the row, so a reader who checks the row against the lesson finds them reversed.

**Acceptance Criteria:**
- The claim text of `solution_scoping-48` matches its sources, read against [60] and [61]
- The lesson and the bank question that cite the row still agree with it

## E78 — Progress You Can See

Filed on 2026-12-21 from a review of the track page and the How LLMs Work
chapter. The reviewer completed one lesson and one topic quiz at 7 of 10, and
the track page showed "Quiz 40%". The reviewer could not tell what that number
measured. The review wrote acceptance criteria in six sections. The mockups
for those sections are in the "Progress tracking mockups" canvas
(https://claude.ai/artifact/XKkhUsBvfVKq5BWqLVgwBz).

Today the site records three things: a completed lesson (`lesson_progress`,
keyed by lesson id), a topic pass at 8 of 10 (`topic_pass`, QUIZ-890) and the
MMR of each branch (`branch-progress.js`). It records no quiz attempt. So a
topic quiz at 7 of 10 leaves no mark on the chapter or the card, and "Quiz N%"
is the branch MMR as a share of its threshold (QUIZ-887).

The review separates three measures:
- **Lesson completion:** how much material the player covered.
- **Quiz completion:** which quizzes the player took, whatever the score.
- **Quiz performance:** how well the player scored.

**Decisions (2026-12-21):**
- The track card uses the compact layout of the mockup: each topic is a name
  line with its count, its quiz mark and its latest score, over one mini bar a
  lesson. The wide five-column card was rejected.
- A topic pass stays, and its mark is 7 of 10, not 8. A topic is passed when
  the best score of its quiz is 7 of 10 or more. The change shipped on
  2026-12-21 in `server/src/topic-pass.js` and `GameOver.vue`. A sitting at 7
  before that date recorded no pass, so it does not count.

- The user accepted the branch rule of QUIZ-1121 on 2026-12-21: a branch is
  complete when every lesson and topic is complete and its whole-branch quiz
  has an attempt, at any score. The MMR threshold (QUIZ-891) no longer decides it.

E79 to E81 hold the progress page, saved progress and accessibility.
QUIZ-1122, QUIZ-1123 and QUIZ-1124 moved to them on 2026-12-21.

**The measure.** A player who completes one lesson and one topic quiz at 7 of
10 sees `1/5`, a check and `7/10 (70%)` on that topic, on the track card and on
the chapter, with no unexplained percentage.

### QUIZ-1115 · Record each finished topic quiz and show it on the chapter
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the progress review on 2026-12-21. A topic quiz at 7 of 10
left no mark on the chapter, because the site stores only a pass at 8 of 10.

**Value alone:** after a topic quiz, the chapter shows that the player took it
and the score, whatever the score.

**Work:**
- Store one attempt for each topic sitting that reaches its last question: player, branch, topic, correct, total and finish time. A migration adds the store, and the deploy runs it first
- Send the latest attempt of each topic with `/api/track`
- Beside the topic quiz button on the chapter, show a check and the latest score, for example `7/10 (70%)`
- Change the button text from "Quiz this topic" to "Retake quiz" after the first attempt

**Acceptance Criteria:**
- A topic sitting at 4 of 10 shows a check and `4/10 (40%)`
- A sitting left before its last question records no attempt
- A retake replaces the latest score on the chapter
- A topic with no attempt shows an empty mark, not `0%`
- A stored `topic_pass` row shows as a completed quiz after the deploy
- The check has a text name for a screen reader, for example "Topic quiz completed, latest score 7 out of 10"
- `npm run check:schema` passes after the migration

**Shipped:** 2026-12-21. Each finished sitting stores its drafted tags (`statisticsPayload`), and `server/src/quiz-attempts.js` groups the attempts by topic, branch and role test. `/api/track` sends each topic with `taken` and `quiz`. `QuizStatus.vue` shows a check and `7/10 (70%) latest`, or an empty ring and "Not attempted", and the button says "Retake quiz" (`adff2d0f`, `d4414b42`).

### QUIZ-1116 · Show the best score, the attempts and the last date of a topic quiz
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1115
**Discovered by:** the progress review on 2026-12-21. A retake at a lower
score must not hide the better score.

**Value alone:** a player who retakes a topic quiz sees their best score and
how often they tried.

**Work:**
- Under the latest score on the chapter, show the best score, the number of attempts and the date of the latest attempt

**Acceptance Criteria:**
- Attempts of 7 of 10, then 5 of 10, show `5/10 (50%)` as latest and `7/10 (70%)` as best
- A retake does not change the count of topic quizzes completed
- Every score shows as `7/10 (70%)` where it appears

**Shipped:** 2026-12-21. `quizSummary` keeps the best share, the later one on a tie. The chapter shows "Best 7/10 (70%) · 2 attempts · 21 Dec 2026". `server/tests/quiz-attempts.test.js` kills every mutant of the module (`adff2d0f`, `d4414b42`).

### QUIZ-1117 · List the past attempts of a quiz
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1115
**Discovered by:** the progress review on 2026-12-21.

**Value alone:** a player can see each earlier attempt of a quiz, with its
score and time.

**Work:**
- Add a history view, opened from a finished quiz on the chapter, that lists each attempt with its finish time and score, and marks the latest and the best
- Keep topic quizzes, branch quizzes and role tests in separate lists

**Acceptance Criteria:**
- Two attempts show two rows, newest first
- An attempt of a topic quiz does not show in the list of the branch quiz

**Shipped:** 2026-12-21. `QuizHistory.vue` lists each attempt, newest first, behind a disclosure, with Latest and Best marked. Topic, whole-branch and role-test attempts are separate lists (`d4414b42`).

### QUIZ-1118 · Record the whole-branch quiz the same way
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1115
**Discovered by:** the progress review on 2026-12-21. The whole-branch quiz
changes the MMR only, so the chapter cannot say whether the player took it.

**Value alone:** the chapter shows whether the player took the whole-branch
quiz, and the score, apart from the topic quizzes.

**Work:**
- Store an attempt for each whole-branch sitting that reaches its last question
- Beside "Quiz the whole branch", show "Not attempted", or a check with the latest score, the best score and the attempts

**Acceptance Criteria:**
- A branch sitting at 6 of 10 shows a check and `6/10 (60%)` beside the branch quiz button
- A branch sitting does not change any topic quiz mark

**Shipped:** 2026-12-21. `/api/track` sends `branchQuiz`. The chapter shows its status under "Quiz the whole branch", and the track card a "Whole-branch quiz" line (`adff2d0f`, `d4414b42`).

### QUIZ-1119 · Show each topic as a row of lesson bars on the track card
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1115
**Discovered by:** the progress review on 2026-12-21. A lesson done shows on
the card only when its whole topic is done, so two minutes of reading leave the
card the same.

**Value alone:** each completed lesson changes the track card at once.

**Work:**
- Replace the one bar of topic segments with one row for each topic, in the compact layout of the mockup: the topic name, its lesson count, its quiz mark and its latest score, over one bar for each lesson
- Replace "N of M topics done" and "Lessons x of y · Quiz N%" with `x/29 lessons · y/6 topic quizzes`
- Add a whole-branch quiz line under the topic rows
- Make each topic name a link to its section on the chapter
- Give each lesson bar a tooltip on hover and on focus with the lesson title and its status

**Acceptance Criteria:**
- One lesson done of five fills one bar of five, also out of order
- A topic with no quiz attempt shows an empty mark and "—", not `0%`
- Not started, started and complete topics differ by more than color
- Each topic row has a screen reader name, for example "Sampling & reproducibility: 1 of 5 lessons completed"
- At 390 px wide, each topic name and count stays on one line, and the card does not scroll sideways

**Shipped:** 2026-12-21. The card heading links to the chapter. Each topic is a row with a link to its section, its count, its quiz mark and latest score, over one bar a lesson. A bar links to its lesson, has a 24 px target and a tooltip on hover and focus. The card counts lessons and topic quizzes apart. The QUIZ-888 one-link rule is replaced (`d4414b42`, `d576674c`).

### QUIZ-1120 · Name the next lesson on the track page
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the progress review on 2026-12-21. The "Next step" label
names a branch, not the activity to do next.

**Value alone:** a returning player continues with one click from the track
page.

**Work:**
- On the next-step branch card, show a link to the first lesson not yet completed in reading order, with its title

**Acceptance Criteria:**
- After "What temperature changes", the link reads "Next: Temperature zero still varies" and opens that lesson
- A branch with all its lessons complete shows no lesson link

**Shipped:** 2026-12-21. `/api/track` sends `nextLesson`, and the next-step card links it. It shows only once QUIZ-656 marks a next step; QUIZ-1141 asks whether that gate stays (`adff2d0f`, `d4414b42`).

### QUIZ-1121 · Complete a topic and a branch on completed lessons and quizzes
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1118
**Discovered by:** the progress review on 2026-12-21. Its criteria say that a
topic is complete when its lessons and its quiz are completed, and a branch
when its topics and its whole-branch quiz are completed. Today a branch needs
the MMR threshold (QUIZ-891).

**Decided (2026-12-21):** a topic still needs a pass, now at 7 of 10 (E78
decisions). A low score earns the quiz check of QUIZ-1115, but not a complete
topic.

**Decided (2026-12-21):** the user accepted the branch rule below. It replaces
the MMR threshold of the E63 decision.

**Value alone:** "complete" means one rule that a player can read on the page.

**Work:**
- Keep the topic rule: all its lessons complete and a pass at 7 of 10
- A branch is complete when all its topics are complete and its whole-branch quiz has an attempt
- Use the same rule for the track header count and the next-step branch

**Acceptance Criteria:**
- A topic with five lessons complete and one attempt at 4 of 10 is not complete, and its quiz shows a check
- A branch with all topics complete and no whole-branch attempt is not complete
- A completed quiz does not mark any lesson complete

**Shipped:** 2026-12-21. `isBranchComplete` in `server/src/app.js` needs every lesson and topic complete and a whole-branch attempt; the MMR threshold no longer decides it. `server/tests/lesson-gate-route.test.js` checks it. QUIZ-1140 asks what happens to branches completed before (`adff2d0f`).

### QUIZ-1125 · Record each role-wide test and list it in its own history
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1115, QUIZ-1117
**Discovered by:** the progress review on 2026-12-21, section 3. Its criteria say
that topic quizzes, branch quizzes and role-wide tests keep separate histories.
QUIZ-1115 and QUIZ-1118 record the first two, and nothing records the role test.

**Value alone:** a player sees each 10-question role test they took, apart from
their branch and topic quizzes.

**Work:**
- Store an attempt for each role-wide test that reaches its last question
- Add a role test list to the history view of QUIZ-1117

**Acceptance Criteria:**
- A role test at 6 of 10 shows in the role test list only
- A role test left before its last question records no attempt

**Shipped:** 2026-12-21. A role-test sitting is grouped apart, `/api/track` sends `roleTest`, and the track page shows its status and history under the test button (`adff2d0f`, `d4414b42`).


### QUIZ-1140 · Decide what a branch completed before attempts were kept shows
**Type:** Decision | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1121
**Discovered by:** the adversarial review of E78 to E81 on 2026-12-21. QUIZ-1121
needs a whole-branch attempt for a complete branch, and attempts exist only
from 2026-12-21. A sitting stored before then has no drafted tags, so
`groupAttempts` leaves it out. A player who completed a branch before now
reads it as not complete until they sit the whole-branch quiz again.

**Value alone:** a returning player does not lose a "✓ Complete" they earned.

**Decided (2026-12-21):** the user chose to count an old sitting with no
drafted tags as a whole-branch attempt. Every sitting before 2026-08-30
(`a5163546`) was a whole-branch sitting, and later ones cannot be told apart.

**Acceptance Criteria:**
- The user picks one of the two rules
- If the second, a route test shows an old sitting with no tags as the branch quiz

**Shipped:** 2026-12-21. `groupAttempts` in `server/src/quiz-attempts.js` puts a sitting with no `draftedTags` under the branch, so a branch completed before keeps its whole-branch attempt. A sitting drafted to one topic between 2026-08-30 and 2026-12-21 also counts as a branch attempt, because it cannot be told apart. The check is the unit test in `server/tests/quiz-attempts.test.js`, not a route test: no route can store a sitting with no tags now. Mutation testing kills every mutant of the module.

### QUIZ-1141 · Decide whether the next lesson shows before any quiz
**Type:** Decision | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1120
**Discovered by:** the adversarial review of E78 to E81 on 2026-12-21. The
"Next: <lesson>" link of QUIZ-1120 sits on the next-step card. QUIZ-656 marks a
next step only once the player has a rating on a branch, so a player who read
lessons and took no quiz sees no link.

**Value alone:** a reader who has not quizzed yet sees where to go next.

**Decided (2026-12-21):** the user chose to also mark a next step once a lesson
is complete.

**Acceptance Criteria:**
- The user picks one
- If the second, a player with one lesson and no quiz sees the next-lesson link

**Shipped:** 2026-12-21. `nextStepId` in `RoleTrack.vue` counts a completed lesson as a started track, as a rung does. A player with one lesson and no quiz sees "Next step" and the next-lesson link, and the role test button loses its full accent. `test/features/role-track/role-track.test.ts` checks it.

## E79 — The Progress Page

Filed on 2026-12-21 from boards 4 and 7 of the "Progress tracking mockups"
canvas (https://claude.ai/artifact/XKkhUsBvfVKq5BWqLVgwBz). Board 4 shows the
progress measures of a branch and of the role. Board 7 puts them on one "Your
progress" page, opened from the chapter. E78 records the quizzes and draws the
track card and the chapter. This epic gives the measures their own page.

**Decisions (2026-12-21):**
- QUIZ-1122 and QUIZ-1123 moved here from E78, with the same ids.
- The progress page opens from the chapter, at `?progress=<area>`.

**The measure.** From the chapter, one click shows lesson completion, quiz
completion and quiz score as separate numbers, each with a label, and the page
says how each number is calculated.

### QUIZ-1126 · Open a progress page for a branch from the chapter
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the progress review on 2026-12-21, board 7. The chapter
shows counts in one line, and no page explains them.

**Value alone:** a player opens one page that says how far they are in a
branch, from data the site already has.

**Work:**
- Add a "See your progress" link to the chapter header
- Add a page at `?progress=<area>` that shows lessons completed and topics complete, from the data `/api/track` sends now
- Give each number a short label that says what it measures
- Add "Back to the lessons", which opens the chapter

**Acceptance Criteria:**
- How LLMs Work with one lesson complete shows `1/29` lessons and `0/6` topics complete
- "Back to the lessons" opens `?lessons=llm_fundamentals`
- An unknown area shows the same not-found state as the chapter

**Shipped:** 2026-12-21. `?progress=<area>` opens `frontend/src/features/progress/ProgressPage.vue` from "See your progress" on the chapter, with "Back to the lessons" (`236aa63f`).

### QUIZ-1127 · Show each topic as a row on the progress page
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1126, QUIZ-1115, QUIZ-1116
**Discovered by:** the progress review on 2026-12-21, board 7.

**Value alone:** a player sees, for each topic, the lessons done, the quiz
taken and the scores, in one table.

**Work:**
- Add a table with one row a topic: the topic name as a link to its chapter section, one bar a lesson with the count, the quiz status, the latest score, the best score with the number of attempts, and the topic status

**Acceptance Criteria:**
- A topic with no attempt shows "Not attempted" and "—" for both scores
- Attempts of 7 of 10 and then 5 of 10 show `5/10 (50%)` as latest and `7/10 (70%) · 2 tries` as best
- The table is a `<table>` with a header row

**Shipped:** 2026-12-21. A `<table>` with a header row, one row a topic: link, lesson bars and count, quiz mark, latest, best with tries, status (`236aa63f`, `d576674c`).

### QUIZ-1122 · Show the progress measures of a branch apart, each with a label
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1118, QUIZ-1126
**Discovered by:** the progress review on 2026-12-21. "Quiz 40%" did not say
what it measured.

**Value alone:** a player reads lesson completion, quiz completion and quiz
score as separate numbers.

**Work:**
- On the progress page (QUIZ-1126), show lessons completed, topic quizzes completed, the average latest topic score, topics complete and the whole-branch quiz, each with a short label that says what it measures
- Remove "Quiz N%" from the chapter header and the track card

**Acceptance Criteria:**
- One lesson and one topic quiz at 7 of 10 on How LLMs Work show `1/29`, `1/6`, `70%`, `0/6` and "Not attempted"
- The average uses the latest attempt of each attempted topic and leaves out topics with no attempt
- A completed lesson does not change the average score

**Shipped:** 2026-12-21. The progress page shows the five measures apart, each with a label. "Quiz N%" is gone from the chapter and the card (`236aa63f`, `d4414b42`).

### QUIZ-1128 · Say how the progress numbers are calculated
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1122
**Discovered by:** the progress review on 2026-12-21, board 4. The criteria ask
that a combined number have a documented calculation on the page.

**Value alone:** a player can check each number on the progress page against
its rule.

**Work:**
- Add an open disclosure, "How these numbers are calculated", with one line for each number on the page
- Include the topic rule: all lessons complete and a pass at 7 of 10

**Acceptance Criteria:**
- Each number on the progress page has a line in the disclosure
- The disclosure says that a lesson never changes a score, and a quiz never marks a lesson complete

**Shipped:** 2026-12-21. An open disclosure gives one line for each number and the topic rule (`236aa63f`).

### QUIZ-1123 · Show the role measures apart, and say how the role score is calculated
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1122
**Discovered by:** the progress review on 2026-12-21. E63 left open what the
`/ 100` role score measures.

**Value alone:** the track header shows lessons, topics, quizzes and branches
as separate counts, and a combined number has its formula on the page.

**Work:**
- Show completed lessons, topics, quizzes and branches in the track header as four counts
- If a combined percentage stays, add a disclosure under it that gives its formula
- End the progress page (QUIZ-1126) with the same four counts and a link to the track

**Acceptance Criteria:**
- The four counts add up across every branch of the track
- A retake does not change the quiz count

**Shipped:** 2026-12-21. `roleCounts` in `frontend/src/progress.ts` adds lessons, topics, quizzes and branches over the track. The track header shows them and a disclosure with the formula of the `/ 100` score, and the progress page ends with them (`236aa63f`).

## E80 — Progress That Stays

Filed on 2026-12-21 from board 5 of the "Progress tracking mockups" canvas.
Board 5 shows where progress is kept, what happens at sign-in, and what a
second read of a lesson does.

The site keeps all progress on the server. A guest is a GUID in
`localStorage` (`frontend/src/player-identity.ts`), and an account is its
Auth0 subject. `/api/claim` moves a guest's records to the account, but it
answers `{ claimed: true }` with no counts. Lessons are stored by player and
lesson id (`010_lesson_progress.sql`), so a second read or a new lesson order
cannot change a count. No test proves that progress survives a reload or a new
browser session.

**Decisions (2026-12-21):**
- QUIZ-1124 moved here from E78, with the same id.
- The page does not say "synced N minutes ago". Nothing records a sync time.

**The measure.** A player can see where their progress is kept, and nothing
they did as a guest is lost at sign-in.

### QUIZ-1129 · Prove that progress survives a reload and a new browser session
**Type:** Spike | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the progress review on 2026-12-21, board 5. Its criteria say
that progress survives a refresh and a closed browser. Nothing tests either.

**Value alone:** the team knows whether progress survives, and a test keeps it
true.

**Work:**
- Add a Playwright test: complete a lesson, reload, and read `1/5` on the chapter. Then open a new context with the same storage state and read `1/5` again
- Add a route test: two clients read `/api/track` for one account id and get the same counts
- If a check fails, file a defect for it

**Acceptance Criteria:**
- Both tests pass, or a defect ticket exists for each one that fails

**Shipped:** 2026-12-21. `e2e/progress.spec.ts` reads `1/5` after a reload and in a new context with the same storage, and a route test reads the same counts from two clients of one account (`220c4463`, `b14c5ca4`).

### QUIZ-1130 · Say where progress is saved
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1126
**Discovered by:** the progress review on 2026-12-21, board 5. A guest cannot
tell that their progress lives on this device only.

**Value alone:** a guest learns that signing in keeps their progress on every
device.

**Work:**
- On the progress page, show "Saved on this device. Log in to keep it on every device." to a guest
- Show "Saved to your account" to a signed-in player

**Acceptance Criteria:**
- A guest sees the first line with a "Log in" link, and a signed-in player sees the second
- Neither line names a time

**Shipped:** 2026-12-21. The progress page says "Saved on this device. Log in to keep it on every device." to a guest, with a Log in button, and "Saved to your account" when signed in (`236aa63f`).

### QUIZ-1131 · Tell a player what moved to their account at sign-in
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the progress review on 2026-12-21, board 5. A guest who signs
in gets no sign that their progress came with them.

**Value alone:** a player who signs in sees that their guest progress is on
the account.

**Work:**
- Make `/api/claim` answer the number of lessons and quizzes that it moved
- After sign-in, show "Added N lessons and M quizzes from this device to your account."

**Acceptance Criteria:**
- A guest with one completed lesson sees "Added 1 lesson from this device to your account."
- A guest with nothing to move sees no message
- A lesson that the account already holds is not counted

**Shipped:** 2026-12-21. `/api/claim` answers `lessons` and `quizzes` moved, leaving out lessons the account held. `App.vue` shows "Added 1 lesson from this device to your account." and nothing when nothing moved (`b14c5ca4`, `236aa63f`).

### QUIZ-1124 · Move a guest's quiz attempts onto the account at sign-in
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1115
**Discovered by:** the progress review on 2026-12-21. QUIZ-661 moves a guest's
lessons at sign-in. The new attempt store needs the same move.

**Value alone:** a player who signs in keeps the quiz attempts they made as a
guest.

**Work:**
- At sign-in, move the guest's attempts to the account, as QUIZ-661 does for lessons

**Acceptance Criteria:**
- A guest with one attempt at 7 of 10 sees it on the chapter after sign-in, on a second device too
- An attempt that the account already holds does not show twice

**Shipped:** 2026-12-21. `/api/claim` already reassigns the results, and the attempts live there. `server/tests/progress-stays-route.test.js` shows a guest's topic quiz on the account after a claim (`b14c5ca4`).

### QUIZ-1132 · List the saved activity on the progress page
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1126, QUIZ-1115
**Discovered by:** the progress review on 2026-12-21, board 5. Its criteria say
that progress saves at once after a lesson or a quiz.

**Value alone:** a player sees that each lesson and quiz they finished is
saved, and when.

**Work:**
- On the progress page, list the last ten lesson completions and quiz attempts of the branch, newest first, each with its time
- Use the `lesson_progress` stamps and the attempt store of QUIZ-1115

**Acceptance Criteria:**
- A lesson completed, then a quiz at 7 of 10, show as two rows with the quiz first
- A second read of a completed lesson adds no row

**Shipped:** 2026-12-21. The lesson store reads the first completion time, and `/api/track` sends it per lesson. The progress page lists the last ten completions and attempts, newest first (`b14c5ca4`, `236aa63f`).

### QUIZ-1133 · Say that a second read of a lesson changes nothing
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the progress review on 2026-12-21, board 5. Its criteria say
that a revisit does not add to a count.

**Value alone:** a player who reads a lesson again knows that their progress
stays the same.

**Work:**
- On a completed lesson, show "You completed this lesson on <date>. Reading it again does not change your progress."

**Acceptance Criteria:**
- A completed lesson shows the line with its completion date
- After a second read, the topic count is the same

**Shipped:** 2026-12-21. `/api/lessons/:id` sends `completedAt` to its reader, and the first step of a completed lesson says when it was completed (`b14c5ca4`, `236aa63f`).

---

### QUIZ-1280 · The browser test of lesson progress can leave before the lesson is complete
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-12-22 in `b4459eeb`. The helper waits for the request with `completed: true`.
Both tests of the file passed 20 times of 20, and the full browser suite passes.
**Discovered by:** `npm run e2e` on 2026-12-22, in the last checks of E94. The test "a completed
lesson stays complete after a reload" of `e2e/progress.spec.ts` failed one time in the full
run, and then in 1 of 5 repeats. It reads `0/5` where it expects `1/5`.

**The cause:** `completeFirstLesson` opens step 1, then the last step, and waits for any `POST`
to a `/progress` address. The trace shows that it caught the late request of step 1, which has
`"completed":false`. The test then opened the next page, and the last step never sent its
request. The app is correct. The second test of the file has the same helper.

**The fix:** wait for the request whose body has `completed: true`.

**Value alone:** a red browser test is a real defect again.

**Acceptance Criteria:**
- `npx playwright test e2e/progress.spec.ts --repeat-each 20` passes

---

## E81 — Progress Everyone Can Read

Filed on 2026-12-21 from board 6 of the "Progress tracking mockups" canvas.
Board 6 shows progress states that do not depend on color, the screen reader
names, the next activity, and the phone layout.

**Decisions (2026-12-21):**
- A topic has three states: Not started (an empty ring), In progress (a half
  ring) and Complete (a check). Each state also shows its word.
- QUIZ-1119 names the rows of the track card. This epic covers the chapter and
  the progress page.

**The measure.** Every progress state can be read without color, by a screen
reader, and on a 390 px phone.

### QUIZ-1134 · Give each topic a status of icon and word
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the progress review on 2026-12-21, board 6. Topic states now
differ by color alone.

**Value alone:** a player who cannot tell the colors apart still reads each
topic's state.

**Work:**
- Show Not started, In progress or Complete, with its icon and its word, on the track card, the chapter and the progress page

**Acceptance Criteria:**
- In grayscale, the three states still differ
- A topic with one lesson complete shows "In progress"

**Shipped:** 2026-12-21. `TopicStatus.vue` shows an empty ring, a half ring or a check with its word, on the card, the chapter and the progress page (`d4414b42`, `236aa63f`).

### QUIZ-1135 · Show an empty mark on each incomplete lesson row
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the progress review on 2026-12-21, section 2. The criteria
ask for an empty indicator on each incomplete lesson. A chapter row shows a
check when complete and nothing when not.

**Value alone:** a player sees at a glance which lessons are left.

**Work:**
- On the chapter, show an empty ring on each lesson row that is not complete, with the screen reader name "Not completed"

**Acceptance Criteria:**
- The five rows of a new topic show five empty rings
- A completed lesson shows its check and no ring

**Shipped:** 2026-12-21. Each chapter lesson row not completed shows an empty ring named "Not completed" (`d4414b42`).

### QUIZ-1136 · Name every progress bar and quiz mark for a screen reader
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the progress review on 2026-12-21, board 6.

**Value alone:** a screen reader user hears the same progress that a sighted
player sees.

**Work:**
- Give each lesson bar group and each quiz mark on the chapter and the progress page `role="img"` and an `aria-label`

**Acceptance Criteria:**
- The topic row of Sampling & reproducibility reads "Sampling & reproducibility. 1 of 5 lessons completed. Topic quiz passed, latest score 7 out of 10, 70 percent."
- No bar or mark is read twice

**Shipped:** 2026-12-21. The card's topic link reads the AC sentence, each bar and quiz mark has a name, and on the progress page each cell says its own fact once (`236aa63f`, `d576674c`).

### QUIZ-1137 · Update the counts on return without a reload
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the progress review on 2026-12-21, board 6. Its criteria say
that progress shows at once, with no manual refresh. Nobody checked a return by
an in-page link.

**Value alone:** a player who finishes a lesson sees the new count on the page
they return to.

**Work:**
- Check first: complete a lesson, return by an in-page link, and read the chapter and the track card
- If a count is stale, fetch it again on return

**Acceptance Criteria:**
- An e2e test reads `1/5` after the return, with no `page.reload()`

**Shipped:** 2026-12-21. No refetch was needed: each return link is a page load. `e2e/progress.spec.ts` reads `1/5` after the return with no `page.reload()` (`220c4463`).

### QUIZ-1138 · Lead the progress page with the next activity
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1126
**Discovered by:** the progress review on 2026-12-21, board 6.

**Value alone:** a player continues from the progress page with one click.

**Work:**
- Add a "Next up" banner with the first lesson not yet complete in reading order, its topic, its minutes and a Continue link

**Acceptance Criteria:**
- After "What temperature changes", the banner names "Temperature zero still varies"
- A branch with every lesson complete names the first topic quiz not yet passed

**Shipped:** 2026-12-21. A "Next up" banner names the next lesson, its topic and minutes, or the first topic quiz not passed, with Continue (`236aa63f`).

### QUIZ-1139 · Lay out the progress page for a phone
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1127
**Discovered by:** the progress review on 2026-12-21, board 7, phone frame.

**Value alone:** a player on a phone reads their progress with no sideways
scroll.

**Work:**
- At 390 px wide, show the topic table as one card a topic, and the measures in two columns

**Acceptance Criteria:**
- At 390 px, the page does not scroll sideways
- Each topic card keeps its status word, its bars, its count and its quiz status

**Shipped:** 2026-12-21. At 640 px and under, the measures form two columns and each topic row is a two-column card with explicit table roles. At 390 px nothing scrolls sideways, checked in the browser (`236aa63f`, `d576674c`).

## Summary Table

| ID | Title                                                                                                                         | Epic                                           | Priority | Complete? |
|----|-------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------|----------|-----------|
| QUIZ-118 | Draw the Backend Developer track as a readable page                                                                           | E13 Role Tracks                                | P1 | Yes       |
| QUIZ-119 | Put the tier a player reached on every branch node                                                                            | E13 Role Tracks                                | P1 | Yes       |
| QUIZ-120 | Start a quiz from a track node and come back to it                                                                            | E13 Role Tracks                                | P1 | Yes       |
| QUIZ-121 | Give each quiz a sentence saying what it measures                                                                             | E13 Role Tracks                                | P2 | Yes       |
| QUIZ-122 | Roll the branches up into one Backend Developer rating                                                                        | E13 Role Tracks                                | P2 | Yes       |
| QUIZ-123 | Put a cohort percentile beside each branch rating                                                                             | E13 Role Tracks                                | P3 | Yes       |
| QUIZ-124 | Author the Databases and SQL bank                                                                                             | E13 Role Tracks                                | P2 | Yes       |
| QUIZ-125 | Author the APIs and HTTP bank                                                                                                 | E13 Role Tracks                                | P2 | Yes       |
| QUIZ-126 | Author the Concurrency bank                                                                                                   | E13 Role Tracks                                | P3 | Yes       |
| QUIZ-127 | Author the Observability bank                                                                                                 | E13 Role Tracks                                | P3 | Yes       |
| QUIZ-128 | Sharpen the branch rating with accuracy, not the tier alone                                                                   | E13 Role Tracks                                | P3 | Yes       |
| QUIZ-129 | Make a track linkable                                                                                                         | E13 Role Tracks                                | P4 | Yes       |
| QUIZ-146 | The spine draws a ladder over a dependency graph                                                                              | E13 Role Tracks                                | P3 | Yes       |
| QUIZ-149 | Score a sitting by net MMR                                                                                                    | E13 Role Tracks                                | P2 | Yes       |
| QUIZ-150 | Store net progress per branch                                                                                                 | E13 Role Tracks                                | P2 | Yes       |
| QUIZ-151 | Rate a branch from its progress toward the threshold                                                                          | E13 Role Tracks                                | P2 | Yes       |
| QUIZ-152 | Complete a branch, and score the role from progress                                                                           | E13 Role Tracks                                | P2 | Yes       |
| QUIZ-153 | Draw a branch sitting at random across the four tiers                                                                         | E13 Role Tracks                                | P2 | Yes       |
| QUIZ-154 | The role test writes a tier it can never read back                                                                            | E13 Role Tracks                                | P3 | Yes       |
| QUIZ-155 | Recycle an exhausted branch instead of stranding the player                                                                   | E13 Role Tracks                                | P2 | Yes       |
| QUIZ-156 | Stop comparing players to each other                                                                                          | E13 Role Tracks                                | P3 | Yes       |
| QUIZ-157 | Drop the unused score_histogram table                                                                                         | E13 Role Tracks                                | P4 | Yes       |
| QUIZ-297 | The tests reach a quiz through the tracks, not through the lobby                                                              | E13 Role Tracks                                | P1 | Yes       |
| QUIZ-298 | The app opens on the Backend Developer track                                                                                  | E13 Role Tracks                                | P1 | Yes       |
| QUIZ-300 | Three quizzes are unplaced                                                                                                    | E13 Role Tracks                                | P2 | Yes       |
| QUIZ-302 | Delete the Clean Code bank                                                                                                    | E13 Role Tracks                                | P3 | Yes       |
| QUIZ-303 | Delete the Data Structures & Algorithms bank                                                                                  | E13 Role Tracks                                | P3 | Yes       |
| QUIZ-305 | Take the prompting ledger to L2                                                                                               | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-306 | Open an AI-Assisted Developer track with a prompting branch                                                                   | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-307 | Let a player choose a track at `/`                                                                                            | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-308 | An unknown `?track=` id shows not found instead of the default track                                                          | E24 AI-Assisted Developer Track                | P3 | Yes       |
| QUIZ-309 | Open a How LLMs Work evidence ledger at L2                                                                                    | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-310 | Add the How LLMs Work branch to the AI-Assisted Developer track                                                               | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-311 | Open a Context & Retrieval evidence ledger at L2                                                                              | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-312 | Add the Context & Retrieval branch to the AI-Assisted Developer track                                                         | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-313 | Open a Evaluating LLM Output evidence ledger at L2                                                                            | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-314 | Add the Evaluating LLM Output branch to the AI-Assisted Developer track                                                       | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-315 | Open a Building on LLM APIs evidence ledger at L2                                                                             | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-316 | Add the Building on LLM APIs branch to the AI-Assisted Developer track                                                        | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-317 | Open a Reviewing AI-Generated Code evidence ledger at L2                                                                      | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-318 | Add the Reviewing AI-Generated Code branch to the AI-Assisted Developer track                                                 | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-319 | Open a AI-Assisted Workflow evidence ledger at L2                                                                             | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-320 | Add the AI-Assisted Workflow branch to the AI-Assisted Developer track                                                        | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-321 | Open a Responsible AI evidence ledger at L2                                                                                   | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-322 | Add the Responsible AI branch to the AI-Assisted Developer track                                                              | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-323 | Open a Agents & Tool Use evidence ledger at L2                                                                                | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-324 | Add the Agents & Tool Use branch to the AI-Assisted Developer track                                                           | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-325 | Open a AI Security evidence ledger at L2                                                                                      | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-326 | Add the AI Security branch to the AI-Assisted Developer track                                                                 | E24 AI-Assisted Developer Track                | P2 | Yes       |
| QUIZ-327 | Open a Vibe Coding evidence ledger at L2                                                                                      | E25 Vibe and Agentic Coding                    | P2 | Yes       |
| QUIZ-328 | Add the Vibe Coding branch to the AI-Assisted Developer track                                                                 | E25 Vibe and Agentic Coding                    | P2 | Yes       |
| QUIZ-329 | Open an Agent Specs & Planning evidence ledger at L2                                                                          | E25 Vibe and Agentic Coding                    | P2 | Yes       |
| QUIZ-330 | Add the Agent Specs & Planning branch to the AI-Assisted Developer track                                                      | E25 Vibe and Agentic Coding                    | P2 | Yes       |
| QUIZ-331 | Take the agentic coding ledger to L3 on harnesses and unattended runs                                                         | E25 Vibe and Agentic Coding                    | P2 | Yes       |
| QUIZ-654 | Hide each branch's topics until the player asks for them                                                                      | E45 Track Page Order                           | P2 | Yes       |
| QUIZ-655 | Arrange the AI-Assisted Developer branches in a recommended order                                                             | E45 Track Page Order                           | P2 | Yes       |
| QUIZ-656 | Mark the next step on a track                                                                                                 | E45 Track Page Order                           | P3 | Yes       |
| QUIZ-657 | Lead each lesson to the next lesson in its reading order                                                                      | E45 Track Page Order                           | P2 | Yes       |
| QUIZ-664 | Keep a card the same when its neighbour opens topics                                                                          | E47 Track Page Polish                          | P2 | Yes        |
| QUIZ-665 | Keep the navigation on one line on a phone                                                                                    | E47 Track Page Polish                          | P2 | Yes        |
| QUIZ-666 | Say what the track score counts                                                                                               | E47 Track Page Polish                          | P3 | Yes        |
| QUIZ-667 | Give every branch card the same action row                                                                                    | E47 Track Page Polish                          | P3 | Yes        |
| QUIZ-668 | Hide "Not started" on a branch the player never played                                                                        | E47 Track Page Polish                          | P3 | Yes        |
| QUIZ-669 | Lead each branch description with its subject                                                                                 | E47 Track Page Polish                          | P3 | Yes        |
| QUIZ-670 | Label the question count on a topic chip                                                                                      | E47 Track Page Polish                          | P3 | Yes        |
| QUIZ-671 | Name the track in the browser tab                                                                                             | E47 Track Page Polish                          | P3 | Yes        |
| QUIZ-887 | Show quiz progress as a percentage, not a rung                                                                               | E63 Lessons First Track Page                   | P2 | Yes       |
| QUIZ-888 | Make each branch card one link to its chapter                                                                                 | E63 Lessons First Track Page                   | P2 | Yes       |
| QUIZ-889 | Give each topic on the branch page its own quiz                                                                               | E63 Lessons First Track Page                   | P2 | Yes       |
| QUIZ-890 | Record a topic pass at 8 of 10                                                                                                | E63 Lessons First Track Page                   | P2 | Yes       |
| QUIZ-891 | Complete a branch only when its lessons are complete too                                                                      | E63 Lessons First Track Page                   | P2 | Yes       |
| QUIZ-892 | Hide the Backend Developer track until it has lessons                                                                         | E63 Lessons First Track Page                   | P2 | Yes       |
| QUIZ-893 | Show one primary button on a chapter whose lessons are all read | E63 Lessons First Track Page                   | P3 | No |
| QUIZ-894 | Show a topic pass that fell back to memory, or stop saying it is kept | E63 Lessons First Track Page                   | P3 | No |
| QUIZ-895 | Give the topic pass mark one source | E63 Lessons First Track Page                   | P3 | No |
| QUIZ-896 | Close the test gaps that the E63 review found | E63 Lessons First Track Page                   | P3 | No |
| QUIZ-897 | Tidy two leftovers of the E63 change | E63 Lessons First Track Page                   | P3 | No |
| QUIZ-980 | Open the Forward Deployment Engineer track, unlisted | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-981 | Open a Customer Discovery evidence ledger at L2 | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-982 | Add the Customer Discovery branch to the FDE track | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-983 | Open a Solution Scoping evidence ledger at L2 | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-984 | Add the Solution Scoping branch to the FDE track | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-985 | Open a Systems Integration evidence ledger at L2 | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-986 | Add the Systems Integration branch to the FDE track | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-987 | Open a Pilots & Handover evidence ledger at L2 | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-988 | Add the Pilots & Handover branch to the FDE track | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-989 | Write the Customer Discovery lessons | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-990 | Write the Solution Scoping lessons | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-991 | Write the Systems Integration lessons | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-992 | Write the Pilots & Handover lessons | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-993 | List the FDE track in the navbar | E69 Forward Deployment Engineer Track | P2 | Yes |
| QUIZ-994 | A lesson of a shared branch links back to the first track that holds it | E69 Forward Deployment Engineer Track | P3 | Yes |
| QUIZ-1009 | Draw the three role-test results screens from one component | E69 Forward Deployment Engineer Track | P3 | Yes |
| QUIZ-1010 | Ledger row solution_scoping-48 states the prototype risk backwards | E69 Forward Deployment Engineer Track | P3 | Yes |
| QUIZ-1115 | Record each finished topic quiz and show it on the chapter | E78 Progress You Can See | P2 | Yes |
| QUIZ-1116 | Show the best score, the attempts and the last date of a topic quiz | E78 Progress You Can See | P3 | Yes |
| QUIZ-1117 | List the past attempts of a quiz | E78 Progress You Can See | P3 | Yes |
| QUIZ-1118 | Record the whole-branch quiz the same way | E78 Progress You Can See | P3 | Yes |
| QUIZ-1119 | Show each topic as a row of lesson bars on the track card | E78 Progress You Can See | P2 | Yes |
| QUIZ-1120 | Name the next lesson on the track page | E78 Progress You Can See | P3 | Yes |
| QUIZ-1121 | Complete a topic and a branch on completed lessons and quizzes | E78 Progress You Can See | P3 | Yes |
| QUIZ-1122 | Show the progress measures of a branch apart, each with a label | E79 The Progress Page | P3 | Yes |
| QUIZ-1123 | Show the role measures apart, and say how the role score is calculated | E79 The Progress Page | P3 | Yes |
| QUIZ-1124 | Move a guest's quiz attempts onto the account at sign-in | E80 Progress That Stays | P3 | Yes |
| QUIZ-1125 | Record each role-wide test and list it in its own history | E78 Progress You Can See | P3 | Yes |
| QUIZ-1126 | Open a progress page for a branch from the chapter | E79 The Progress Page | P2 | Yes |
| QUIZ-1127 | Show each topic as a row on the progress page | E79 The Progress Page | P2 | Yes |
| QUIZ-1128 | Say how the progress numbers are calculated | E79 The Progress Page | P3 | Yes |
| QUIZ-1129 | Prove that progress survives a reload and a new browser session | E80 Progress That Stays | P2 | Yes |
| QUIZ-1130 | Say where progress is saved | E80 Progress That Stays | P3 | Yes |
| QUIZ-1131 | Tell a player what moved to their account at sign-in | E80 Progress That Stays | P3 | Yes |
| QUIZ-1132 | List the saved activity on the progress page | E80 Progress That Stays | P3 | Yes |
| QUIZ-1133 | Say that a second read of a lesson changes nothing | E80 Progress That Stays | P3 | Yes |
| QUIZ-1134 | Give each topic a status of icon and word | E81 Progress Everyone Can Read | P2 | Yes |
| QUIZ-1135 | Show an empty mark on each incomplete lesson row | E81 Progress Everyone Can Read | P3 | Yes |
| QUIZ-1136 | Name every progress bar and quiz mark for a screen reader | E81 Progress Everyone Can Read | P2 | Yes |
| QUIZ-1137 | Update the counts on return without a reload | E81 Progress Everyone Can Read | P3 | Yes |
| QUIZ-1138 | Lead the progress page with the next activity | E81 Progress Everyone Can Read | P3 | Yes |
| QUIZ-1139 | Lay out the progress page for a phone | E81 Progress Everyone Can Read | P3 | Yes |
| QUIZ-1140 | Decide what a branch completed before attempts were kept shows | E78 Progress You Can See | P2 | Yes |
| QUIZ-1141 | Decide whether the next lesson shows before any quiz | E78 Progress You Can See | P3 | Yes |
| QUIZ-1146 | Keep the case of an acronym in a topic name | E47 Track Page Polish | P3 | No |
| QUIZ-1280 | The browser test of lesson progress can leave before the lesson is complete | E80 Progress That Stays | P2 | Yes |
**Shipped:** 2026-12-19. Row `solution_scoping-48` now reads "Using prototype code as production code", as its sources [60] and [61] describe. The bank explanation in `senior.ts` and two lesson strings carried the same reversed wording and now match the row. The citations are regenerated (`d26c342d`).
