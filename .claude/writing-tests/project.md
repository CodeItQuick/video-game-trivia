# writing-tests in this repository

This file is the project overlay for the `writing-tests` skill. It holds the
facts that are true only of this repository: baselines, helper folders, run
commands, seams with local skills, scope history, and the repository examples
behind the rules in `SKILL.md`.

## Confirmed baselines

`scripts/validate-tests.mjs` on 2026-08-29 reported 68
branches or loops inside test bodies across 7 of 16 test files, plus 11 in
helpers. On 2026-11-01, across 80 files, it reported:

| Finding | Count | Kind |
|---|---|---|
| Control flow inside a test body | 32 in 14 files | failure |
| Control flow in a test-file helper | 27 in 10 files | warning |
| One helper body copied into two spec files | 3 (`categoryOf` ×14, `UNREACHABLE` ×6, `HOST` ×2) | failure |
| One helper name with different bodies | 8 | warning |
| Weak assertion inside a test | 66 (domain 23, frontend 9, server 34, e2e 0) | warning |

Later on 2026-11-01, the validator found that it had never read an e2e test
body. It took the `{` of `async ({ page }) =>` as the body. With the body
read, control flow inside a test went from 32 to 40: 9 new e2e hits, and 1
false hit fewer. Five checks came in as failures on the same day:

| Finding | Count |
|---|---|
| Ambient state inside a test | 5, all `Date.now()` in `server/tests/session-store.test.js` |
| Fixed sleep inside a test | 4 in `e2e` |
| Test with no assertion | 0 |
| Comparison folded into a boolean assertion | 0 |
| One test body written twice in one file | 0 |
| A fake, spy or stub left in place after the test | 5 in 3 frontend files, all `vi.stubGlobal` |

Nine more checks came in later on 2026-11-01, at three levels:

| Finding | Count | Kind |
|---|---|---|
| `.only` left in a file | 0 | failure |
| Async assertion with no await | 0 | failure |
| One-time read inside an e2e assertion | 0 | failure |
| `process.env` inside a test | 22, all in `server/tests` | warning |
| Real network call inside a test | 0 | warning |
| State shared between tests | 0 | warning |
| Test body over 20 lines | 4 | warning |
| Mock of your own module | 6 | info, with `--info` |
| Variable reassigned inside a test | 12 | info, with `--info` |

An audit of ten test files on 2026-11-01 found shapes that these checks
missed. QUIZ-503 to QUIZ-508 added them, all as warnings:

| Finding | Count |
|---|---|
| A boolean collapsed by `every`, `some`, `has`, `includes` or `Array.isArray` | 24 |
| `.not.toBeNull()` or `.not.toBeUndefined()` | 6 |
| `toBeGreaterThan(0)` or `toBeLessThan(0)` on a value that is not a length | 11 |
| Control flow in a hook | 1 |
| Ambient state or a fixed sleep in a helper | 0 and 1 |
| A one-time e2e read held in a variable, then asserted | 7 |
| `console` output inside a test | 7 |

The three weak shapes raised the weak-assertion count from 63 to 104. The
reassigned info fell from 12 to 3, because a `for (let …)` counter no longer
counts. `exists()` with `toBe(true|false)` was measured and rejected: 55 hits,
and most of them check which component a page renders.

On 2026-11-02 the warnings and failures above were at 0, and one check came in
at two levels. `drafted-topics.test.js` asserted `toBe(MAX_DRAFTED_TAGS)`, a
constant imported from `player-questioner.js`. A wrong value there still
passes, because the code and the test read the same constant.

| Finding | Count | Kind |
|---|---|---|
| A SCREAMING_CASE name imported from the code under test, as the expected value | 6 in 3 files | failure |
| A module-level `const` that names a literal, as the expected value | 7 in 2 files | warning |

Later on 2026-11-02, QUIZ-515 taught the boolean checks chai. The collapsed
boolean found 6 more, all in `domain/tests/game.test.ts`, which asserts with
`.to.eq(true)`. The folded comparison found 0.

Later on 2026-11-02, QUIZ-535 added the `computed` warning. It found 11 hits
here. Five copy a formula: `400 *
THRESHOLD_TOP_TIER_QUESTIONS` in `branch-rating.test.ts`, two
`Math.round(worth * …)` in `game.test.ts`, and two `2000 -
FIRST_JUNIOR_DEV.mmr / 2` in `server/tests/app.test.js`. The rest relate two
reads, echo an input, or sort by the actual value. The classification is in
`found-by.md`.

Assume that a test file has these until you measure it. They are the default
shape here, not an exception.

The 20-line limit on a test body sits just above the 99th percentile of the
1,144 test bodies in the repo on 2026-11-01: median 4, p99 18, max 30.

## Scope history

On 2026-08-29 this skill deferred naming, arrange/act/assert layout and
fixture craft until the 68 came down. It came down to 32, so the craft topics
were read against the two ledgers in `docs/research/practice/`. They were
admitted on 2026-11-01. `CONTEXT.md` lists arrange/act/assert as a quiz
category, which is not evidence. The heuristics in `references/` were added on
2026-11-02.

## The seam with `verifying-tests`

| This skill | `verifying-tests` |
|---|---|
| Is this test honestly written? | Do the tests verify anything? |
| The text of a test file | Coverage and mutation reports |
| Finds what is untestable-by-construction | Finds what is untested |
| `scripts/validate-tests.mjs` | `.claude/skills/verifying-tests/scripts/weakest-covered.mjs` |

They meet at the vacuous test: this skill catches it by shape, that one by
consequence. Run this one first — it is a regex, not a test run.

## The seam with `adding-a-quiz`

| This skill | `adding-a-quiz` |
|---|---|
| What shape should this test be? | Which files does a quiz need? |
| Any test file | The quiz's own tests, among the rest of the wiring |
| `scripts/validate-tests.mjs` | `.claude/skills/adding-a-quiz/scripts/validate-quiz.mjs` |

`adding-a-quiz` says a new quiz needs a factory test and a lobby-union update.
This skill says what those tests may look like.

The quiz banks are not tests. A `RawQuestion` file is data, and
`sharpening-quiz-questions` owns it.

## Where helpers live

| Package | Test root | `support/` today | Language |
|---|---|---|---|
| domain | `domain/tests` | `games.ts`, `interleaving.ts`, `leadership.ts`, `sittings.ts`, `tiers.ts`, `work-style-bank.ts` | TS |
| server | `server/tests` | `app.js`, `sittings.js` | JS |
| frontend | `frontend/test` | `api.ts`, `fetch-stubs.ts`, `mounting.ts`, `quiz-game-over.ts`, `quiz-statistics.ts` | TS |
| e2e | `e2e` | `candidate.ts`, `quiz-catalog.ts` | TS |

The validator reads these four roots from `.claude/writing-tests/config.json`.

`CONTEXT.md` defines Test Isolation as isolation from a dependency and from
another test. Today `fakeAuth` has three bodies in three frontend specs, and
six server specs declare `UNREACHABLE` and save `process.env.DATABASE_URL` by
hand. Those are the next candidates for `support/`.

## Running one file

| Package | Command, from the repo root |
|---|---|
| domain | `cd domain && npx vitest run tests/<file>` |
| server | `cd server && npx vitest run tests/<file>` |
| frontend | `cd frontend && npx vitest run --environment jsdom test/<file>` |
| e2e | `npx playwright test e2e/<file>` |

Do not use `npm test` in `domain` or `server` alone. That script is bare
`vitest`, which watches and does not exit. The root scripts add `-- --run`.

The server and e2e load `server/src/domain/dist`. After a change in
`domain/src`, run the TypeScript build first, or those suites test the old code.

If you do not know whether the test or the production code is wrong, follow
"Testing Tasks" in the root `CLAUDE.md`.

## For `writing-test-heuristics`

- **Backlog:** `docs/backlog/`. File a ticket with the `maintaining-the-backlog`
  skill, and check it with
  `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs`.
- **Ledger:** `docs/research/practice/software_testing.md` and
  `docs/research/practice/code_quality.md`. Rebuild
  `writing-test-heuristics/references/evidence.md` from them with
  `node $HOME/.claude/skills/making-a-skill-portable/scripts/bundle-claims.mjs $HOME/.claude/skills/writing-test-heuristics,$HOME/.claude/skills/writing-tests docs/research/practice`.
- **Test folders:** `domain/tests frontend/test server/tests e2e`.
- **Skill validator:** from the `anthropic-skills:skill-creator` folder, run
  `python -m scripts.quick_validate $HOME/.claude/skills/writing-tests`.
  It needs PyYAML.

The first full run, on 2026-11-02, filed QUIZ-517 to QUIZ-531. The two
split heuristics are `84edef7` (one behavior per test) and `665ea5c` (the
owning layer).

## Examples in this repository

Each entry is the repository case behind a generic example in `SKILL.md`.

- **The ternary in an expectation.** `server/tests/requeue.test.js:77`, from
  `b938b61`:
  `expect(queued.size).toBe(lastAnswer.correctAnswer === true ? 0 : 1);`. The
  test answers with index 1 and does not know whether that answer is right.
- **The vacuous pass.** `server/tests/app.test.js`, before the fix at lines
  125 to 141 in `293e1fc`. Its four assertions sat behind
  `if (body.correctAnswer === false || …)`.
- **A controlled random draw.** `server/tests/app.test.js:131` starts a
  `software-testing` session because every question in that bank has an
  explanation.
- **A weak assertion made exact.** `server/src/session-store.js:21-35` says
  what `create()` stores. The test now asserts
  `toMatchObject({ questionerType: 'developer', winner: false, correctAnswer: null, reviews: [] })`.
- **A stub that drives.** `if (call === 1) await answerHeld` at
  `frontend/test/features/gameplay/GamePlay.test.ts:266`. `08662ca` moved the
  held-answer stub to `frontend/test/support/fetch-stubs.ts`.
- **A branch on what is on screen.** `e2e/README.md` "Conventions". QUIZ-297
  (`5299d6d`) found the same inline heading compare in `double-click.spec.ts`
  and `motion.spec.ts`, outside `waitForNextQuestion`, and both carried the
  same flake.
- **A support module named for its subject.** `e2e/support/quiz-catalog.ts`,
  `candidate.ts`, `sittings.ts`, `mounting.ts`.
- **A copied constant.** `frontend/test/support/api.ts` exported `HOST` from
  QUIZ-054 (`525ca43`), and `claim-history.test.ts` and
  `delete-account.test.ts` declared their own until 2026-11-02 (`40f2b9d`).
- **The second use.** `escapeForRegExp` was nine identical lines in two e2e
  specs. `startQuiz` and `escapeForRegExp` were copied between two e2e specs
  the day they were written (`bf0ec32`, QUIZ-052). `6073bed` moved them into
  `e2e/support/`.
- **A rename that was correct.** QUIZ-054 (`525ca43`) renamed two
  `mountAndFlush` wrappers that shared only a name, because their bodies
  differed.
- **An imported constant as the expected value.** `drafted-topics.test.js`
  asserted `toBe(MAX_DRAFTED_TAGS)`, imported from `player-questioner.js`
  (`a516354`).
- **Legal names.** `RIGHT_ON_A_ZERO_DRAW` as an input, and
  `toBe(backendDeveloperTrack)` as a camelCase import checked by identity.
- **One body in two files.** The bank tests share a body word for word and
  check different banks through their imports.
- **A literal with its source.** `toBe(2000); // Player.mmr, domain/src/player.ts:6`.
- **Named inputs.** `FACTORS` and `WINDOWS` in
  `domain/tests/work-style-questioner.test.ts`.
- **A title that disagrees with its code.** `role-track.spec.ts` promises
  "each startable" and checks one start button.
- **Title models.** `frontend/test/features/role-track/role-track.test.ts` and
  `frontend/test/components/tag-mastery-map.test.ts`.
- **An object found with `includes`.** Two "not asked again" tests used
  `second.filter(q => first.includes(q))` until QUIZ-513 (`26d4720`), and
  both failed when they compared the stem text.
- **The earlier wording of the generic examples.** A loop over the nine
  work-style factors, `expect(score).toBe(isReversed ? 2 : 4)`, the driving
  helper `playToGameOver(page, quiz)`, and
  `for (const quiz of quizzes) test(...)` in a `describe`.
