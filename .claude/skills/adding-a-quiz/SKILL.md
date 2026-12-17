---
name: adding-a-quiz
description: Use when adding a new quiz to this app end to end, when a quiz starts from a track branch but plays the wrong questions or renders the developer quiz's results screens, or when a QUIZ- ticket says "domain + frontend" (QUIZ-024 Code Quality, QUIZ-048 Software Testing, QUIZ-025 Leadership). Covers domain/src/<topic>-questions, domain/src/questioners/questioner-factory.ts, domain/src/role-track.ts, frontend/src/quizzes/<topic>/ and frontend/src/quiz-registry/quiz-registry.ts. Also use when a quiz was added and the tests, the questioner-factory registration or the built server/src/domain/dist output turn out to be missing.
---

# Adding a Quiz

## Overview

`frontend/src/quizzes/CLAUDE.md` documents this in four steps and three required
files. Checked against the diffs, that list is short on every axis. The commit
that added the work-style quiz (`dfefe54`) touched a fourth source file the doc
never names (`work-style-factors.ts`), edited
`frontend/test/features/lobby/GameLobby.test.ts` (deleted by QUIZ-299), and
regenerated
`server/public/assets/`. The other five quiz commits each edited
`frontend/test/features/game-over/statistics.test.ts`, which appears in no
checklist. And the entire domain half — the bank, the questioner, the factory
registration, the build into `server/src/domain/dist/` — lands in a *separate*
commit that the doc reduces to "ensure the matching questioner exists".

That split is the failure this skill closes. A quiz whose frontend half is
merged without its domain half is still startable, as soon as a branch of a
role track names it. It then falls through
`QuestionerFactory.create`'s default and serves developer questions, and
`GameOver.vue` and `QuizStatistics.vue` both resolve their definition with
`quizRegistry.find(...) ?? quizRegistry[0]!`, so the results screens silently
render the *developer* quiz's. Nothing throws. Nothing is red.

**Confirmed baseline:** `scripts/validate-quiz.mjs` reports **7 of 11 registered
quizzes complete**. The four failures are all the same defect — `system-design`,
`devops`, `agile` and `security` carry questions with a single `tag`, against
QUIZ-010's "at least 2 relevant tags", which every later bank ticket inherits by
reference. All four tickets are marked Done. Assume a bank fails the tag
criterion until measured otherwise; it is the criterion that gets dropped,
because a single tag renders fine.

The same run reports that `statistics.test.ts`'s `questionerType` union omits
`code-quality`, `software-testing` and `work-style` — the three most recent
quizzes. The checklist item nobody has is the one that keeps being skipped.

**There are eleven quizzes, not seven.** `code-quality/` and `software-testing/`
exist and are registered, even though QUIZ-024 and QUIZ-048 are open. Those
tickets are asking for what is left, not for a build from nothing. Read the
directory before believing a ticket.

## When to Use

- "Add the Leadership quiz", "build the Code Quality quiz", "wire up QUIZ-048"
- A `QUIZ-` ticket whose acceptance criteria say "Same structure as QUIZ-018"
- A quiz starts from a branch but plays developer questions, or its Game Over
  screen looks like the developer one
- A `<topic>-questions/` bank exists in `domain/src/` with no quiz in front of it
- Adding a Likert survey variant, which is the same process with a different
  questioner base and no `mmr`

Not for: writing or revising the questions themselves. The bank's *content* is
owned by `sharpening-quiz-questions` and `evidence-based-practice-questions`;
this skill owns the wiring around it and only counts the questions.

## The seam with the two question skills

Order of operations is wiring → evidence → form. This skill runs first and last:
it puts the bank in place and it is the gate that says the quiz is complete.

| This skill | `evidence-based-practice-questions` | `sharpening-quiz-questions` |
|---|---|---|
| Is the quiz wired end to end? | Is the claim worth testing? | Can the answer be guessed from form? |
| The registry, the factory, the views, the build | The claims ledger | The `RawQuestion` text |
| Counts questions, tiers and tags | Grades evidence | Rewrites stems and options |
| `scripts/validate-quiz.mjs` | `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs` | `.claude/skills/sharpening-quiz-questions/scripts/answer-length-stats.mjs` and four more |

A bank that this skill passes can still be unfair and unfounded. A bank those two
pass can still be unreachable because nothing registered it.

(*Both neighbours need the mirrored row added; propose it, do not apply it.*)

## The seam with `writing-tests`

| This skill | `writing-tests` |
|---|---|
| Which tests a quiz needs | What shape those tests may be |
| The factory test, the Statistics union, the e2e branch case | Every `expect` runs on every pass |
| `scripts/validate-quiz.mjs` | `$HOME/.claude/skills/writing-tests/scripts/validate-tests.mjs` |

## The seam with `maintaining-the-backlog`

| This skill | `maintaining-the-backlog` |
|---|---|
| Is the quiz wired end to end? | Is the ticket's status true? |
| `domain/`, `frontend/`, `server/` | `docs/backlog/` only |
| Changes the code | Reads the code to check a claim |
| `scripts/validate-quiz.mjs` | `.claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs` |

This skill marks its own ticket done as the last step of a build. Reconciling
tickets nobody updated, and filing new ones, belongs to the other.

## Scope

**In:** any quiz served by a `questionerType` string, tiered or Likert, from the bank
files through to the built `server/src/domain/dist/` output.

**Out permanently:** the wording of questions (the two skills above), and
`server/src/domain/dist/` as a hand-edited target — it is `tsc` output from
`domain/`, and editing it is undone by the next build.

**Done:** QUIZ-717 drew the 25 identical statistics panels from
`frontend/src/components/TieredStatistics.vue`. A new tiered quiz points its
`statisticsComponent` at that file and writes no `QuizStatistics.vue` of its own.
QUIZ-718 did the same for the results screen: a tiered quiz sets
`gameOverComponent: rankedGameOver({ quizName, ranks })` from
`frontend/src/components/ranked-game-over.ts` and writes no `GameOver.vue`.

## Invariants

Check with `node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs .` for
every quiz, or `... . <quiz-id>` for the one being built.

- **`questionerType` in the definition matches the string in
  `QuestionerFactory.create` exactly.** It is not type-checked —
  `questionerType` is a plain `string` — so a typo compiles, falls through the default,
  and serves developer questions under the new quiz's name.
- **The definition is both imported and pushed into `quizRegistry`.** An import
  with no array entry compiles, ships, and displays nothing.
- **A definition sets both views, and each `./*.vue` view it imports exists.**
  A view is the quiz's own file or a shared one in `frontend/src/components/`.
  The generic screens resolve with `?? quizRegistry[0]!`, so a missing view
  renders the developer quiz's results rather than failing.
- **Stat types are imported from `frontend/src/quizzes/statistics-types.ts`.**
  A redeclared `StatisticsData` stops tracking the real shape the moment a field
  is added, and the mismatch shows as a blank section, not an error.
- **A tiered bank is 4 files x 10 questions, every question carrying at least 2
  `tags`.** QUIZ-010's criteria. Tags drive the strongest/weakest-topic sections;
  a single-tag question is invisible in them, which is why four shipped banks
  broke this rule without anyone noticing.
- **`domain/tests/questioner-factory.test.ts` names the new type.** It is the
  only test that fails when the registration is missing.
- **`npm run build` in `domain/` is part of the change, and its
  `server/src/domain/dist/` output is committed.** The server loads the built
  output, so an unbuilt domain half means the quiz works in the domain tests and
  nowhere else.

## Process

Work **one quiz per invocation**, and within it **domain first, frontend
second**. The two halves have been separate commits in every completed build, and
that order is the one that cannot leave a branch in front of a missing
questioner. Reversed, the broken state is live and silent.

### 1. Read the current state

Read `references/file-checklist.md` for the recovered file list, then check what
already exists:

```bash
ls frontend/src/quizzes/ domain/src/ | grep <topic>
node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs .
```

Half the backlog's "build the quiz" tickets are partly done. The baseline run
tells you which half is missing before you write anything.

### 2. Build the domain half

The bank, the questioner, the factory branch, the factory test. Copy
`domain/src/questioners/agile-questioner.ts` for a tiered quiz, `domain/src/questioners/work-style-questioner.ts`
for a Likert one. Question *content* is not this skill's job — hand the bank to
`sharpening-quiz-questions` before or after, not during.

```bash
cd domain && npm test -- --run && npm run build && npm run lint
```

Commit this half on its own, with the `server/src/domain/dist/` output it
produced.

### 3. Build the frontend half

The definition, the two views, the registry entry, and the `questionerType`
union in `frontend/test/features/game-over/statistics.test.ts`. Add a shared
`<topic>-factors.ts` only if both views need the same category vocabulary.

### 4. Validate

```bash
node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs . <quiz-id>
cd frontend && npm test -- --run && npm run build
npm run e2e                    # from the repo root
```

`npm run e2e` is the check that the static validator cannot make: it starts both
dev servers, plays the new quiz from its branch to Game Over, and asserts the
results screen is the quiz's own rather than the developer fallback. A new quiz
is picked up automatically — `e2e/quiz-catalog.ts` reads the definition files off
disk. Port 3000 must be free; the API server is not reused, because it loads the
built domain at startup and a stale one will serve a stale questioner.

There is no `lint` script in `frontend/`, and `npx eslint` from the root fails
on a missing `@eslint/eslintrc`. Only `npm run lint:domain` works. The frontend
build is `vue-tsc -b && vite build`, so a passing build is the type check.

The validator's `WARN` lines are not scoped to one quiz. Read them; fix only the
one your quiz caused.

### 5. Stop

Report the quiz id, the two commits, and the validator's line for it. **Do not
rewrite the questions of a bank you did not author, and do not fix another
quiz's failures in this change.** Four quizzes fail the tag criterion today;
folding their fix into a new quiz's commit is how a reviewable diff becomes an
unreviewable one. Say which ones are failing and let that be its own change.

## Common Mistakes

- **Trusting `frontend/src/quizzes/CLAUDE.md`'s three-file list.** It is the
  document this skill exists to correct. It omits the tests, the domain half and
  the shared factors file.
- **Registering the frontend half first.** It is the only ordering that produces
  a live, silent failure: a branch that serves developer questions and
  developer results screens with the new quiz's name on them.
- **Assuming the quiz does not exist because the ticket is open.**
  `code-quality/` and `software-testing/` are both built and registered against
  open tickets. `ls` first.
- **Making `id`, the directory name and `questionerType` equal because they
  usually are.** `frontend-specialisation/frontend-quiz.definition.ts` exports
  `id: 'frontend'`. Only `questionerType` has to match anything, and it has to
  match the factory.
- **Copying a `QuizStatistics.vue` for a tiered quiz.** 25 copies had the same
  bytes until QUIZ-717, so a style fix reached one of them. Use
  `TieredStatistics.vue`. A quiz with its own panel imports its types from
  `statistics-types.ts`, because a copy that inlines them rots separately.
- **Editing `server/src/domain/dist/` to make the server pick up the quiz.**
  It is `tsc` output. Build `domain/` instead; the next build discards the edit.
- **Shipping 40 questions with one tag each.** It renders perfectly and quietly
  empties the strongest/weakest-topic sections. Four shipped banks did it, and
  every one of those tickets is marked Done.
- **Forgetting `statistics.test.ts`'s `questionerType` union.** It is a type
  annotation in a test helper, so nothing fails until someone writes a test for
  the new quiz — the three most recent quizzes are all missing from it.
- **Naming a result field after the quiz.** `/api/statistics` carries
  `personalityType` and `personalityScores` for every quiz, and a new Likert
  quiz needs no server change at all. What the label means belongs to the quiz,
  in its own directory. QUIZ-051 removed the per-quiz pairs, and the failure
  they caused: a quiz that forgot its line in `app.js` rendered an empty result
  with no error.
