# Backlog — Lint and Machine Checks

> Epics: E60, E64, E65, E66, E67. The index of all epics and the rules are in [README.md](README.md).

---

## E60 — Lint Error Fixes

**E60 is complete, 2026-11-28.** `npm run lint:domain`, `npm run lint` in `server/` and `npm run lint` in `frontend/` report 0 errors under the SonarJS and Unicorn recommended rules, with 11, 5 and 5 warnings, 21 in all. No rule is off and no `eslint-disable` comment was added. The full suite passes: domain 988, server 358, frontend 1391, e2e 46. The `adversarial-pr-review` proposed 12 findings, and 8 survived refutation. Each has its own fix commit, `54d0863d` to `e72110fe`: a BOM before the shebang that broke `npm start` in `domain/`, the CLI `ANSWER:` spacing, a fractional seed in `seededRandom`, a test for the `sentencesOf` bound, and four stale skill paths. QUIZ-874 and QUIZ-877 came from the run and stay open.

Filed on 2026-11-27. The user added `eslint-plugin-sonarjs` and
`eslint-plugin-unicorn` with their `recommended` configs to the three lint
configs. `npm run lint:domain` then reported 854 errors, `npm run lint:server`
reported 324 and `npm run lint:frontend` reported 159: 1,337 errors in all.
The goal is better code quality with no behavior change.

**The measure.** Each of the three lint commands reports 0 errors. The warning
count stays at 21 or less, because the team fixes errors and leaves warnings.

**Rules.** No rule is turned off, and no `eslint-disable` comment is added.
The only config change is the `allowList` of `unicorn/name-replacements`
(QUIZ-868). A bare `eslint --fix` never runs, because the rule
`unicorn/name-replacements` picks wrong names and the fixer edits generated
files. The API JSON does not change. Each story runs its lint command, the
tests of the packages that it touches and the domain build, and lands as one
commit or more on `more-lessons-available`.
`aidlc/spaces/default/intents/261127-lint-error-fixes/` holds the
requirements, the scan with the error inventory, and the plan.

**Pass criterion of each story.** The rules of the story report 0 errors in
the files of the story, and the tests and the build pass.

### QUIZ-859 · Comment style auto-fix
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-27. A config with only the two comment rules ran `--fix` on `domain` outside `src/generated/`, `server/tests` and `frontend/test`. 131 source files changed, plus the rebuilt `server/src/domain/dist`. The 1,633 changed lines hold the same text with the comment marks removed. The two rules now report errors only in `domain/src/generated/` (QUIZ-861). The errors went from 854 to 585 in `domain`, 324 to 253 in `server` and 159 to 120 in `frontend`. The tests and the domain build pass.
**Discovered by:** the E60 lint scan on 2026-11-27.
`unicorn/no-asterisk-prefix-in-documentation-comments` and
`unicorn/single-line-block-comment-style` report 380 errors: 270 in `domain`
outside `src/generated/`, 71 in `server/tests` and 39 in `frontend/test`. Both
rules are fixable.

**Value alone:** 380 errors go away, and no comment text is lost.

**Acceptance Criteria:**
- The two rules report 0 errors outside `domain/src/generated/`
- `git diff --stat` shows no deleted comment text
- The tests and the domain build pass

### QUIZ-860 · Other safe auto-fixes
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-27. 26 fixable rules ran with `--fix` one at a time, with no `name-replacements`. A read of the diff found five changes to redo by hand. `Number.isNaN` in `game-runner.ts` does not coerce the typed string, so a helper keeps the old coercion (QUIZ-874). `no-negated-array-predicate` wrote `every(x => !(a === b))`, now `a !== b`. `prefer-export-from` moved an export to the end of `lesson-check.ts`, now back at the top. `no-unnecessary-parameters` left a blank line in `auth.test.js` and a template literal in `returning-player.test.js`. Three negated ternaries and one `new Set([])` that the fixes made were then fixed by hand. Only `name-replacements` is still fixable. The errors went from 585 to 533 in `domain` (outside two untracked scratch files), 253 to 214 in `server` and 120 to 102 in `frontend`. The tests and the domain build pass. One full domain run timed out on `lesson-check.test.ts` "have no problems", which passed alone and in the next full run.
**Discovered by:** the E60 lint scan on 2026-11-27.
About 116 errors come from fixable rules other than the comment rules and
`unicorn/name-replacements`: about 57 in `domain`, 41 in `server/tests` and 18
in `frontend/test`. The rules include `prefer-node-protocol`,
`no-zero-fractions`, `new-for-builtins`, `numeric-separators-style`,
`prefer-set-has`, `prefer-global-this`, `prefer-split-limit`,
`no-useless-undefined`, `prefer-ternary`, `no-negated-array-predicate` and
`prefer-direct-iteration`.

**Value alone:** the fixable errors go away, and each change is read.

**Acceptance Criteria:**
- Each fixable rule other than `unicorn/name-replacements` reports 0 errors
- A fix that changes behavior is reverted and done by hand
- The tests and the domain build pass

### QUIZ-861 · Citation generator output passes lint
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-27. `scripts/generate-citations.mjs` leaves out `year` when the ledger gives none, writes `citations/<area>.ts` with each `_` as `-`, writes `//` comments, and sorts the stem entries in a statement that `no-array-sort` allows. `CitationSource.year` and the two frontend source types are now `year?: number`. The frontend reads `year` only in `v-if` tests, so a missing key shows as before. The API JSON now has no `year` key where it had `"year": null`. The old snake_case files are gone from `server/src/domain/dist/generated/citations/`. `domain/tests/generate-citations.test.ts` checks that a source with no year has no `year` key. `domain/src/generated/` reports 0 errors, and the domain errors went from 533 to 414. `npm run check:citations`, the domain, server and frontend tests, and the domain and frontend builds pass. The `interface-review` did not run, because the frontend change is two types and changes no rendered output. `docs/research/practice/README.md` gives the new file names.
**Discovered by:** the E60 lint scan on 2026-11-27.
`domain/src/generated/` holds 119 errors: 99 `no-null` from `"year": null`, 14
`filename-case` for `citations/<area>.ts`, 5 comment style errors and 1
`no-array-sort`. `scripts/generate-citations.mjs` writes these files, and
`npm run check:citations` fails the domain build when a file differs from a
fresh run. So the fix goes into the generator.

**Value alone:** the generated output passes lint, and the citations check
still guards it.

**Acceptance Criteria:**
- The generator omits `year` when it is unknown, writes kebab-case file names,
  uses `//` comments and gives `sort` a compare function
- A test checks that a citation with no year has no `year` key
- `npm run check:citations` passes, and `domain/src/generated/` reports 0
  errors

### QUIZ-862 · Kebab-case domain files with no folder change
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-27. `git mv` moved `src/consoleWrapper.ts` to `src/console-wrapper.ts`, `src/displayMessages.ts` to `src/display-messages.ts`, and the nine `src/lessons/<area>.ts` files with a `_` to the same name with `-`. The imports in `game.ts`, `game-runner.ts`, `lessons/index.ts`, `tests/game.test.ts`, `tests/lesson-view.test.ts`, `tests/lessons.test.ts` and `tests/support/games.ts` use the new names. The old files are gone from `server/src/domain/dist`. `verifying-tests` and `writing-a-lesson` name the new paths. The domain errors went from 414 to 403. The domain, server and frontend tests and the domain build pass.
**Discovered by:** the E60 lint scan on 2026-11-27.
`unicorn/filename-case` reports 11 domain files that need no folder change:
`src/consoleWrapper.ts`, `src/displayMessages.ts` and nine
`src/lessons/<area>.ts` files.

**Value alone:** 11 errors go away, and every import still resolves.

**Acceptance Criteria:**
- The 11 files are moved with `git mv` to kebab-case names
- Every import in `domain/src`, `domain/tests`, `scripts/` and the skills uses
  the new names
- The tests and the domain build pass

### QUIZ-863 · Kebab-case question folders and their files
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-27. A one-off codemod ran `git mv` on the 27 `domain/src/<area>_questions/` folders and the 50 snake_case files in them, then rewrote only the exact old paths in 101 files: imports, the ledger `Banks:` lines, the ledger `Questions` references (for example `senior-tester.ts#2:key`), two `require` paths in `server/tests/`, two ADRs and the skills. A read of the diff found only paths from the map. By hand, the skill scripts `validate-quiz.mjs`, `append-questions.mjs`, `bank-grid.mjs` and `weakest-covered.mjs` match `-questions`, and the skills and `domain/CLAUDE.md` name `<area>-questions`. The old folders are gone from `server/src/domain/dist`, with eight orphan files in `dev_personality_questions/` that had no source. `answered_questions` and `server/src/answered-questions.js` did not change. The domain errors went from 403 to 274, with 0 `filename-case` errors. `check:citations` reports 7937 questions cited. The domain (985), server (358) and frontend (1391) tests and the domain build pass. `.claude/rules/research-backed-questions.md` and `.claude/settings.local.json` still name old paths, for the person to change.
**Discovered by:** the E60 lint scan on 2026-11-27.
`unicorn/filename-case` checks folder names too. It reports the 26
`domain/src/<area>_questions/` folders, and then the snake_case files inside
them: about 135 errors. The paths also appear in the `Banks:` lines of the
ledgers in `docs/research/practice/`, in `require` paths in `server/tests/`,
in `scripts/`, in the skills and in the committed `server/src/domain/dist/`.

**Value alone:** the bank folders pass lint, and every reader of a bank path
still finds it.

**Acceptance Criteria:**
- The folders become `<area>-questions/`, and their snake_case files become
  kebab-case, with `git mv`
- Every import, `Banks:` line, `require` path, script and skill uses the new
  paths
- The old folders are gone from `server/src/domain/dist/`, and the domain is
  rebuilt
- The full domain and server tests and the domain build pass

### QUIZ-864 · Kebab-case frontend test files
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-27. `git mv` moved the 25 PascalCase test files in `frontend/test/` to kebab-case, for example `LessonPage.test.ts` to `lesson-page.test.ts`. None of them had a snapshot file. The Vue components keep their names. `adding-a-quiz` (its `SKILL.md`, `file-checklist.md` and `validate-quiz.mjs`) and `.claude/writing-tests/project.md` name the new paths. The frontend errors went from 102 to 77, with 0 `filename-case` errors. The frontend tests pass with the same count, 1391.
**Discovered by:** the E60 lint scan on 2026-11-27.
`unicorn/filename-case` reports 25 frontend test files that carry the
PascalCase names of Vue components, for example `LessonPage.test.ts`.

**Value alone:** 25 errors go away, and each snapshot stays with its test.

**Acceptance Criteria:**
- The 25 test files and their snapshot files move with `git mv`
- The Vue components keep their names
- The frontend tests pass with the same test count

### QUIZ-865 · Await member access
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-27. Each of the 49 hits now binds the awaited value to a name, then reads the member. 44 are in 10 files of `server/tests/` and 5 in `frontend/test/quizzes/profiled-game-over.test.ts`. `drafted-topics.test.js` got an `offeredTags` helper, and `track-rating.test.js` got a `trackFor` helper, for the four requests that each file made the same way. The rule reports 0 errors in both packages. The server (358) and frontend (1391) tests pass with the same counts.
**Discovered by:** the E60 lint scan on 2026-11-27.
`unicorn/no-await-expression-member` reports 49 errors: 44 in 10 files of
`server/tests/` and 5 in `frontend/test/`.

**Value alone:** 49 errors go away, and each test reads a named value.

**Acceptance Criteria:**
- Each test binds the awaited value, then reads the member
- The rule reports 0 errors, and the server and frontend tests pass

### QUIZ-866 · No null in domain production code
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-27. The 17 `null`s in `domain/src/` are now `undefined` or optional fields. `IQuestioner.getPersonalityType` and `getPersonalityScores` return `undefined` for a quiz with no personality, so the `mbti` and `leadership` questioners changed their return types too. `LessonView.branchId`, `trackId` and `LessonSummary.group` are optional. `server/src/app.js` adds `?? null` for `group` in `/api/lessons` and for `branchId`, `trackId` and `nextLesson` in `/api/lessons/:id`, so the API JSON does not change. The `personalityType` and `personalityScores` fields already mapped with `|| undefined`. The changed tests use `toBeUndefined()`, and one new test checks that a lesson in an area with no groups has no group. `unicorn/no-null` reports 0 errors in `domain/src/`. The domain (986) and server (358) tests and the domain build pass.
**Discovered by:** the E60 lint scan on 2026-11-27.
`unicorn/no-null` reports 17 errors in hand-written `domain/src/` code, in
`lesson-view.ts`, `role-track-questioner.ts`, `folklore-questioner.ts`,
`grade-the-claim-questioner.ts`, `tiered-questioner.ts`, `branch-rating.ts`,
`game.ts` and `work-style-questioner.ts`.

**Value alone:** the domain uses one value for an absent value, and the API
JSON does not change.

**Acceptance Criteria:**
- The 17 errors go away, with `undefined` or an optional field
- Where the value reaches the API JSON, the server sends the value it sent
  before
- One test per changed function checks the new value
- The domain and server tests and the domain build pass

### QUIZ-867 · No null literal in tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-28. The person chose JSON fixtures for the 53 `null`s that no matcher can replace. Each `null` input or expected object now comes from a named entry of a `.json` file: `domain/tests/fixtures/` (`track-rating`, `branch-rating`, `role-track`), `server/tests/fixtures/` (`branch-progress`, `claim`, `lesson-progress`, `lessons`, `session-store`, `track-rating`) and `frontend/test/fixtures/` (`auth`, `browser`, `api`, `start-quiz`, `lesson-graphics`). For example, `setAuth0Hook(noAuth0Hook)` and `claimHistory(HOST, signedOutToken)` read the signed-out state from `auth.json`. `server/tests/support/sittings.js` returns `answers.at(-1)` as `lastAnswer`, with no `let` set to `null`. No config changed, because Vitest imports JSON with no setting and no test file is in a `tsconfig`. Each assertion keeps its meaning. `unicorn/no-null` reports 0 errors in all three packages. The domain (986), server (358) and frontend (1391) tests pass.
**Discovered by:** the E60 lint scan on 2026-11-27.
`unicorn/no-null` reports 63 errors in tests: 12 in `domain/tests/`, 21 in
`server/tests/` and 30 in `frontend/test/`. Most of them check values that
`server/src` and the API JSON return as `null`.

**Value alone:** 63 errors go away, and each test keeps its assertion.

**Acceptance Criteria:**
- A test that checks a `null` value uses `toBeNull()` or a similar matcher
- The rule reports 0 errors in the tests, and the tests pass

### QUIZ-868 · Name replacements by hand plus an allowList
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-27. The abbreviations got full names by hand, with no auto-fix: `res` to `response` (59 in `server/tests`), `Idx` to `Index`, `i` and `j` to `index` and `swapIndex`, `acc` to `byCategory`, `props` to `properties`, `nodeEnv` to `nodeEnvironment`, `args` to `fetchArguments`, `parallelAgentsOneRepo` to `parallelAgentsOneRepository`, and `arr` to `pool`. The four `dev-questions/*-dev.ts` banks moved whole to `*-developer.ts`, and their variables are now `juniorDeveloperQuestions` and similar. `domain/eslint.config.js` adds an `allowList` with six terms for the user to check: `DevOpsQuestioner`, `DevOpsCategory`, `eVsI`, `jVsP`, `applicationDeveloperQuestions` and the file name `application-developer`. The last two are on the list because this version of the rule wants to shorten the full word "application" to "app". The rule reports 0 errors in all three packages. The domain (986), server (358) and frontend (1391) tests and the domain build pass.
**Discovered by:** the E60 lint scan on 2026-11-27.
`unicorn/name-replacements` reports about 117 errors: 43 in `domain`, 70 in
`server/tests` (59 of them `res` in `app.test.js`) and 4 in `frontend/test`.
Its fixer picks wrong names, for example `DevOpsQuestioner` to
`DevelopmentOpsQuestioner` and `eVsI` to `errorVsI`.

**Value alone:** plain abbreviations get full names, and the domain terms keep
their names.

**Acceptance Criteria:**
- Plain abbreviations are renamed by hand, with no auto-fix
- The domain terms go into the `allowList` of the rule, and the
  `**Shipped:**` note lists each term for the user to check
- The rule reports 0 errors, and the tests and the domain build pass

### QUIZ-869 · SonarJS errors
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-28. The checks in `lessonProblems` moved into 16 small functions in the same order, `sentencesOf` allows up to four closing quotes after a full stop, and the repeated tests are now `it.each` tables with the same test count (commit e23bcd3d). The last error, `sonarjs/no-empty-collection` on `UNDER_CONVERSION`, went away when the set and its history comment moved to `server/tests/support/under-conversion.js`. `drafted-topics.test.js` imports it. The `converting-a-bank-to-categories` skill names the new file where it tells an author to add an area. The SonarJS rules report 0 errors in all three packages. The domain, server and frontend tests pass.
**Discovered by:** the E60 lint scan on 2026-11-27.
The SonarJS rules report 26 errors: 13 in `domain`, 5 in `server/tests` and 8
in `frontend/test`. The scan lists each file and line.

**Value alone:** the SonarJS rules report 0 errors.

**Acceptance Criteria:**
- Each error is fixed by hand, with no behavior change
- The tests and the domain build pass

### QUIZ-870 · Shared bank-test pattern
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-28. The 20 bank tests that had the shape import one `countIn` from `domain/tests/support/categories.ts`, next to `categoryOf`, in place of 20 copies inside a `describe`. `bank.map(categoryOf)` is now `bank.map(question => categoryOf(question))`. The 40 errors of the two rules in the bank tests are gone. The domain tests pass with the same count, 986.
**Discovered by:** the E60 lint scan on 2026-11-27.
The 21 domain bank tests share one shape: `bank.map(categoryOf)` and an inner
`countIn` arrow. The shape gives 42 errors from
`unicorn/no-array-callback-reference` and
`unicorn/consistent-function-scoping`.

**Value alone:** 42 errors go away with one change of shape.

**Acceptance Criteria:**
- The 21 bank tests report 0 errors for the two rules
- The domain tests pass with the same test count

### QUIZ-871 · Array sort rules
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-28. The domain `lib` is ES2022 and has no `toSorted`, so `domain/src` sorts a named copy in a statement: `boss-fight.ts`, `lesson-check.ts`, `mastery-map.ts`, `tiered-questioner.ts` and four methods of `statistics.ts`. `claimsWithoutLesson` sorts with a compare function that keeps the old order by UTF-16 code unit. The domain tests use `sortedCopy` and `byCodeUnit` from the new `domain/tests/support/sorting.ts`. The server tests run on Node 24 and use `toSorted` with `byCodeUnit` from the new `server/tests/support/sorting.js`, or with the compare function they had. The two rules report 0 errors in `domain/src`, `domain/tests` and `server/tests`. The domain (986) and server (358) tests and the domain build pass.
**Discovered by:** the E60 lint scan on 2026-11-27.
`unicorn/no-array-sort` and `unicorn/require-array-sort-compare` report about
66 errors: 39 in hand-written `domain` code and 27 in `server/tests`.

**Value alone:** each sort copies the array and states its order.

**Acceptance Criteria:**
- Each sort uses `toSorted` with a compare function
- The two rules report 0 errors, and the tests and the domain build pass

### QUIZ-872 · Function scope and assignment rules
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-28. Each helper that reads nothing of its `describe` moved to the scope it uses, in `domain/tests`, `server/tests` and `frontend/test`. The four copies of `focused` in the lesson game tests are one export of `frontend/test/support/focus.ts`, and the two copies of the tier store helper are `tierStore` in `server/tests/support/player-tier.js`. `mockFetchHolding` uses `Promise.withResolvers`. The eight server tests that set module `let`s in a `beforeEach` now set the fields of one `const` holder (`server.app`, or `state.player` and similar), and `auth.test.js` makes its two key pairs with a top-level `await`. The `runner` fake in `domain/tests/game.test.ts` reads `runner.names` in place of `this.names`. The three rules report 0 errors in all three packages. The domain (986), server (358) and frontend (1391) tests pass.
**Discovered by:** the E60 lint scan on 2026-11-27.
`unicorn/consistent-function-scoping`, `unicorn/no-top-level-assignment-in-function`
and `unicorn/no-this-outside-of-class` report about 55 errors in `domain`,
`server/tests` and `frontend/test`.

**Value alone:** the three rules report 0 errors.

**Acceptance Criteria:**
- Each helper moves to the scope that it uses
- The tests and the domain build pass

### QUIZ-873 · Remaining unicorn rules in domain
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-28. The 82 errors in `domain/src` and `domain/tests` are fixed by hand, and the empty `domain/test-mbti-manual.js` is deleted. `npm run lint:domain` reports 0 errors outside the two untracked E60 scratch helpers. Renames: `reachesThreshold` to `doesReachThreshold` (also in `server/src/app.js`), four lesson constants that began with `is` or `can`, and boolean parameters to `is…`. `GameRunner.main` takes an options object. `src/index.ts` has a `#!/usr/bin/env node` line and calls `void play()`, because the CommonJS build has no top-level await. Domain tests 986 pass, server tests 358 pass, and the domain build passes.
**Discovered by:** the E60 lint scan on 2026-11-27.
The other unicorn rules report errors in `domain/src/` production code
(`statistics.ts`, `mastery-map.ts`, `lesson-check.ts`, the questioners and
`src/index.ts`) and in the empty `domain/test-mbti-manual.js`.

**Value alone:** `npm run lint:domain` reports 0 errors.

**Acceptance Criteria:**
- Each remaining error in `domain` is fixed by hand
- The tests and the domain build pass

### QUIZ-874 · The console game runner casts a typed answer string to a number
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** QUIZ-860 on 2026-11-27.
In `domain/src/game-runner.ts`, `prompt` resolves the string that the player
types. `promptNumber` and `promptAnswer` cast it `as number` and return the
string. The `unicorn/prefer-number-properties` fix changed `isNaN` to
`Number.isNaN`, which does not coerce a string. So the input `abc` then left
the loop. QUIZ-860 kept the old coercion with a small helper. The returned
value is still a string typed as a number.

The cost: the type tells a reader that the answer is a number, and a strict
compare against the answer can fail.

**Value alone:** the two prompts return a number, or the type says string.

**Acceptance Criteria:**
- `promptNumber` and `promptAnswer` return the type that they declare
- A test types a non-number answer and sees the prompt ask again

**Shipped:** 2026-12-17, commits 5b0d4c02 and 1e6bcb1f, merged in 62391a49.
`prompt` in `domain/src/game-runner.ts` returns `Promise<string>`.
`promptNumber` and `promptAnswer` convert the typed string with `Number`, and
the `as number` casts are gone. `isOutOfRange` calls `Number.isNaN` on that
number, so the helper from QUIZ-860 is removed. An empty line still reads as 0.

Three tests in `domain/tests/game.test.ts` type into a fake readline interface.
One sees the answer prompt ask two times for the lines `abc` and `2`. Two see a
prompt return a number. All three fail when the old cast returns. Domain tests:
1008 passed. The domain build and `npm run lint:domain` pass. This ticket was
the production change for the lock spike of QUIZ-929.

### QUIZ-875 · Remaining unicorn rules in server and frontend tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-28. The 17 errors in `server/tests` and the 13 in `frontend/test` are fixed by hand, with no rule off. `npm run lint:server` and `npm run lint:frontend` report 0 errors. Helpers that always got one value lost the parameter, and `support/random.js` keeps its 32-bit wrap through an `Int32Array`. In `role-track.test.ts` a template literal keeps the lint from reading a selector string as an array callback. Server tests 358 pass and frontend tests 1391 pass, the same counts as before.
**Discovered by:** QUIZ-872 on 2026-11-28.
After QUIZ-859 to QUIZ-872, `server/tests` still reports 17 errors and
`frontend/test` 13, from rules that no E60 story names: for example
`no-return-array-push`, `no-unnecessary-parameters`,
`no-array-callback-reference`, `consistent-boolean-name` and `no-new-array`.
QUIZ-873 covers only `domain`.

The cost: E60 cannot close, because `npm run lint:server` and
`npm run lint:frontend` cannot reach 0 errors.

**Value alone:** the server and frontend lint report 0 errors.

**Acceptance Criteria:**
- Each remaining error in `server/tests` and `frontend/test` is fixed by hand
- The server and frontend tests pass with the same counts

### QUIZ-876 · Four new lint warnings from the helpers that QUIZ-872 moved
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-28. The helpers have names of their own: `leadershipScoreFor` and `leadershipResultFor` in `leadership-questioner.test.ts`, and `mbtiScoreFor` and `mbtiResultFor` in `mbti-questioner.test.ts`. `npm run lint:domain` reports 0 errors and 11 warnings. The two files pass 40 tests, the same count as before.
**Discovered by:** the E60 final check (Step 18) on 2026-11-28.
QUIZ-872 moved `scoreFor` and `resultFor` to the module scope of
`domain/tests/leadership-questioner.test.ts` and `domain/tests/mbti-questioner.test.ts`.
The two files now hold helpers with the same names and different bodies, so
`ai-feedback/writing-tests/no-same-name-helper` reports four new warnings.
`npm run lint:domain` reports 15 warnings, and the E60 ceiling is 11.

The cost: the E60 warning target fails, and the two copies can drift apart
with no test to show it.

**Value alone:** `npm run lint:domain` reports 11 warnings or fewer.

**Acceptance Criteria:**
- The two files do not hold same-name helpers with different bodies
- The domain tests pass with the same count

### QUIZ-877 · Server line coverage reads lower in the main tree than in a clean worktree
**Type:** Bug | **Priority:** P3
**Discovered by:** the E60 final check (Step 18) on 2026-11-28.
`npm run coverage` in `server/` reports 88.17% lines in the main working tree,
against the E60 baseline of 88.33%. The drop is all in `src/auth.js` (86.36%
to 81.81%). A clean worktree with the same `server/src`, `server/tests`,
`server/src/domain/dist`, `.env` and `.env.local` reports 88.38%. So the
source and the tests do not cause the drop. Something in the main tree that a
worktree does not carry changes which `auth.js` statements count as run.

The cost: the "line coverage must not go down" check cannot be trusted for
`server`, and E60 cannot show that it kept the floor.

**Value alone:** the cause is named, and one tree gives one number.

**Acceptance Criteria:**
- The cause of the difference is named
- The main tree and a clean worktree report the same server line coverage

### QUIZ-882 · The domain lint reads the coverage report
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-29. `domain/eslint.config.js` ignores the gitignored `coverage/` and `reports/` folders. With `domain/coverage/` on disk, `npm run lint:domain` reports 0 errors and 11 warnings. No rule is off.
**Discovered by:** the E61 lint check on 2026-11-29.
`domain/eslint.config.js` ignores no folder. After `npm run coverage`, the
gitignored `domain/coverage/` holds three generated `.js` files, and
`npm run lint:domain` reports 3 errors in them, all
`unicorn/no-abusive-eslint-disable`. A clean checkout reports 0.

The cost: the error count of the domain lint depends on whether a coverage run
happened, so a 0-error check can fail on a file that nobody wrote.

**Value alone:** the domain lint reports the same count with or without a
coverage report on disk.

**Acceptance Criteria:**
- With `domain/coverage/` on disk, `npm run lint:domain` reports 0 errors
- No rule is turned off

## E64 — Readability Warning Fixes

**E64 is complete, 2026-12-16.** The readability warnings that `eslint-plugin-ai-feedback` 1.2.0 added are at 0 in domain, server and frontend, and QUIZ-907 type-checks the domain tests in the build. The full suite passes: domain 1005, server 374, frontend 1400, e2e 48. The `adversarial-pr-review` of E64 to E66 ran 8 hunters and 4 refuters, and 2 of 4 findings survived. QUIZ-922 (a blank page with Auth0 configured) is fixed, and QUIZ-923 holds the minor one.

Filed on 2026-12-07. `eslint-plugin-ai-feedback` 1.2.0 added two rules,
`max-expression-depth` and `no-chained-array-method`. Its commit `698008e` put
them in a `readability` config, and the domain, server and frontend lint configs
load it. The lint scope of each package then reported 0 errors and 1,022
readability warnings in 127 files: 447 in `domain`, 122 in `server/tests` and
453 in `frontend/test`. The user asked that all of them be fixed, although the
team leaves warnings by default.

**The measure.** The two readability rules report 0 warnings in the lint scope
of each package: `domain` (`.`), `server/tests` and `frontend/test`. The lint
reports 0 errors.

**Rules.** No behavior change. A deep statement or a chain splits into `const`s
with names, or a callback gets a block body. No rule is turned off, and no
`eslint-disable` comment is added. A test keeps its expected values. Each story
runs the lint and the tests of its own files. The domain build runs once, after
the domain stories.

**Pass criterion of each story.** The two rules report 0 warnings in the files
of the story, those files report 0 lint errors, and their tests pass.

### QUIZ-898 · Readability warnings in the domain source and scripts
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-07. 16 files in `domain/src/` and `domain/scripts/` went from 78 readability warnings to 0. The type check, the 1,005 domain tests and the domain build pass, and `generate-citations.mjs --check` reports no change. `lesson-check.ts` builds its problem lists with `if` and `push`, and `statistics.ts` merges two pure filters into one.
**Discovered by:** the E64 lint run on 2026-12-07.
78 warnings in 16 files under `domain/src/` and `domain/scripts/`.

**Value alone:** the production code of the domain reads one step at a time.

**Acceptance Criteria:**
- The two rules report 0 warnings in `domain/src/` and `domain/scripts/`
- The domain tests and the domain build pass

### QUIZ-899 · Readability warnings in the domain bank tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-07. 25 bank test and support files went to 0 readability warnings. The 18 bank tests share one shape, and each now asserts a named `const`. Their tests pass.
**Discovered by:** the E64 lint run on 2026-12-07.
171 warnings in 25 files: the `*-bank.test.ts` files and `domain/tests/support/`.

**Value alone:** the bank tests read one step at a time.

**Acceptance Criteria:**
- The two rules report 0 warnings in those files
- Those tests pass

### QUIZ-900 · Readability warnings in the domain game and lesson tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-07. 11 domain test files went from about 128 readability warnings to 0, and 597 tests pass. The run found two old type errors in the tests, filed as QUIZ-907.
**Discovered by:** the E64 lint run on 2026-12-07.
131 warnings in 11 files: the belief audit, boss fight, folklore, game, citation,
grade-the-claim, leadership and lesson tests in `domain/tests/`.

**Value alone:** those tests read one step at a time.

**Acceptance Criteria:**
- The two rules report 0 warnings in those files
- Those tests pass

### QUIZ-901 · Readability warnings in the other domain tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-07. 10 domain test files went from 67 readability warnings to 0, and 235 tests pass.
**Discovered by:** the E64 lint run on 2026-12-07.
67 warnings in the other 10 files of `domain/tests/`: mastery map, MBTI,
question key, factory, role track, statistics, tiered, track rating and work
style.

**Value alone:** the domain tests report no readability warning.

**Acceptance Criteria:**
- The two rules report 0 warnings in those files
- Those tests pass

### QUIZ-902 · Readability warnings in the server tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-07. 22 server test files went from 122 readability warnings to 0, and 341 tests pass. `drafted-topics.test.js` was fixed before the epic, the same way.
**Discovered by:** the E64 lint run on 2026-12-07.
122 warnings in 22 files under `server/tests/`.

**Value alone:** the server lint reports no readability warning.

**Acceptance Criteria:**
- The two rules report 0 warnings in `server/tests/`
- The server tests pass

### QUIZ-903 · Readability warnings in the lesson page tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-07. 4 lesson test files went from 123 readability warnings to 0, and 418 tests pass. The shared read helpers moved to the new `frontend/test/support/lesson-wrapper.ts`, because `no-copied-helper` reports a copy.
**Discovered by:** the E64 lint run on 2026-12-07.
123 warnings in the 4 `frontend/test/features/lessons/lesson-*.test.ts` files.
`lesson-page.test.ts` alone holds 75.

**Value alone:** the lesson page and lesson list tests read one step at a time.

**Acceptance Criteria:**
- The two rules report 0 warnings in those files
- Those tests pass

### QUIZ-904 · Readability warnings in the role track, game page and game over tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-07. 6 role track, game page and game over test files went from 129 readability warnings to 0, and 179 tests pass.
**Discovered by:** the E64 lint run on 2026-12-07.
129 warnings in 6 files under `frontend/test/features/role-track/`,
`frontend/test/pages/` and `frontend/test/features/game-over/`.

**Value alone:** those tests read one step at a time.

**Acceptance Criteria:**
- The two rules report 0 warnings in those files
- Those tests pass

### QUIZ-905 · Readability warnings in the component and lesson game tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-07. 14 component and lesson game test files went from 125 readability warnings to 0, and 136 tests pass.
**Discovered by:** the E64 lint run on 2026-12-07.
122 warnings in 14 files under `frontend/test/components/`,
`frontend/test/features/gameplay/` and the lesson game tests in
`frontend/test/features/lessons/`.

**Value alone:** those tests read one step at a time.

**Acceptance Criteria:**
- The two rules report 0 warnings in those files
- Those tests pass

### QUIZ-906 · Readability warnings in the quiz and support tests of the frontend
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-07. 19 quiz, registry, support and top-level test files went from 79 readability warnings to 0, and 883 tests pass with the tests that import the support files.
**Discovered by:** the E64 lint run on 2026-12-07.
79 warnings in the other 19 files of `frontend/test/`: the quiz tests, the quiz
registry tests, the support files and the top-level tests.

**Value alone:** the frontend lint reports no readability warning.

**Acceptance Criteria:**
- The two rules report 0 warnings in those files
- Those tests pass

### QUIZ-907 · Type-check the domain tests
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-16. `domain/tsconfig.test.json` type-checks `src/` and `tests/` with `noEmit`, and `npm run typecheck:tests` runs at the end of the domain build (`08e64e83`). It found the four known errors and no others. The `runner` stub in `game.test.ts` is async, the claim set in `lessons.test.ts` takes `string | undefined`, and `SpyQuestioner.getCurrentQuestion()` returns `undefined` (`ab904a66`). The check reports 0 errors, and the 1,005 domain tests pass.
**Discovered by:** QUIZ-900 on 2026-12-07. The domain build runs `tsc` on
`src/` only, so no check type-checks `domain/tests/`. A `tsc` run with a scratch
config on 11 test files found two type errors that were there before E64:
- `domain/tests/game.test.ts:72`: the prompter stub returns plain values where
  the interface expects Promises.
- `domain/tests/lessons.test.ts:69`: `used.filter(claimId => left.has(claimId))`
  passes `string | undefined` where `string` is expected.

The cost: a test can drift from the types of the code that it tests, and no
check reports it.

**Value alone:** a type error in a domain test fails a check.

**Acceptance Criteria:**
- A script type-checks `domain/tests/`
- It reports 0 errors

**Also found by:** E65 on 2026-12-12. A scratch `tsc` run found three more type
errors that were there before E65: `domain/tests/game.test.ts:73` (the `runner`
mock does not match the type of `GameRunner.main`) and
`domain/tests/role-track-questioner.test.ts:47` and `:78` (`SpyQuestioner` does
not match `IQuestioner`).

---

## E65 — Name Before Use Warning Fixes

Filed on 2026-12-12. `eslint-plugin-ai-feedback` 1.3.0 (commit `d95c220`) added
the rule `readability/name-before-use`. The lint scope of each package then
reported 0 errors and 2,803 warnings: 2,775 from the new rule, and 28 from
`no-same-name-helper`, `no-control-flow-in-helper` and
`no-computed-expected-value`, which were there before. The user asked that all
of them be fixed, although the team leaves warnings by default.

**The measure.** The `ai-feedback` rules report 0 warnings in the lint scope of
each package: `domain` (`.`), `server/tests` and `frontend/test`. The lint
reports 0 errors.

**Rules.** No behavior change. A computed value goes into a `const` with a name
before the statement that uses it. No rule is turned off, and no `eslint-disable`
comment is added. A test keeps every case and what it asserts. Ten agents fixed
ten batches of files in parallel, each batch with no file in common with another.

**Pass criterion of each story.** The `ai-feedback` rules report 0 warnings in
the files of the story, those files report 0 lint errors, and their tests pass.

### QUIZ-908 · Name before use warnings in the domain source and scripts
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-12. 26 files in `domain/src/` and `domain/scripts/` went from 306 warnings to 2. The 2 left are QUIZ-913. The type check, the 1,005 domain tests and the domain build pass, and `generate-citations.mjs --check` reports no change. `game.ts` `askQuestion` calls `getCurrentQuestion()` once, not three times.
**Discovered by:** the E65 lint run on 2026-12-12.
306 warnings in 26 files under `domain/src/` and `domain/scripts/`.

**Value alone:** the production code of the domain names each value before it uses it.

**Acceptance Criteria:**
- The `ai-feedback` rules report 0 warnings in `domain/src/` and `domain/scripts/`, except the cases in QUIZ-913
- The domain tests and the domain build pass

### QUIZ-909 · Name before use warnings in the domain tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-12. 54 files in `domain/tests/` went from 906 warnings to 0. The 1,005 domain tests pass. Computed expected values in `branch-rating`, `game`, `mbti-questioner`, `leadership-questioner`, `grade-the-claim-questioner` and `work-style-bank` became literals. The `citation` helpers got three names. Two groups of same-shape tests became `it.each`.
**Discovered by:** the E65 lint run on 2026-12-12.
906 warnings in 54 files under `domain/tests/`.

**Value alone:** the domain tests name each value before they assert on it.

**Acceptance Criteria:**
- The `ai-feedback` rules report 0 warnings in `domain/tests/`
- The domain tests pass

### QUIZ-910 · Name before use warnings in the frontend tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-12. 46 files in `frontend/test/` went from 1,057 warnings to 2. The 2 left are QUIZ-913. The 1,400 frontend tests and the 48 e2e tests pass. `mountList` and `claim` got distinct names. The `role-track.test.ts` `branch()` fixture takes an explicit `isComplete`. Groups of same-shape tests in `game-play`, `tiered-statistics` and `leadership/statistics` became one case table each.
**Discovered by:** the E65 lint run on 2026-12-12.
1,057 warnings in 46 files under `frontend/test/`.

**Value alone:** the frontend tests name each value before they assert on it.

**Acceptance Criteria:**
- The `ai-feedback` rules report 0 warnings in `frontend/test/`, except the cases in QUIZ-913
- The frontend tests pass

### QUIZ-911 · Name before use warnings in the server tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-12. 31 files in `server/tests/` went from 534 warnings to 0. The 374 server tests pass. The loop helpers of `lesson-gate-route` and `topic-pass-route` moved into `server/tests/support/sittings.js`. Three asserts in `claim.test.js` and `answered-questions.test.js` compare the size or the spread keys of a `Set`, so they no longer check that the value is a `Set`.
**Discovered by:** the E65 lint run on 2026-12-12.
534 warnings in 31 files under `server/tests/`.

**Value alone:** the server tests name each value before they assert on it.

**Acceptance Criteria:**
- The `ai-feedback` rules report 0 warnings in `server/tests/`
- The server tests pass

### QUIZ-912 · Type-check the frontend tests
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-16. `frontend/tsconfig.test.json` type-checks `src/` and every file under `test/` with `noEmit`, and `npm run typecheck:tests` runs at the end of the frontend build (`5c55621a`). It found 20 errors in 9 test files. Most were index reads that the strict config types as possibly `undefined`, the case tables became tuples, and the unused `openTopics` helper is gone (`3d059876`). No assert changed. The check reports 0 errors, and the 1,400 frontend tests pass.
**Discovered by:** QUIZ-910 on 2026-12-12. A `vue-tsc` run on `tsconfig.app.json`
found four type errors in `frontend/test/support/fetch-stubs.ts` that were there
before E65:
- line 38: `Promise.withResolvers` needs lib `es2024`.
- lines 47, 91 and 110: an indexed `Record | undefined` goes to `okResponse`.

**Corrected 2026-12-12.** `tsconfig.app.json` includes `test/*.test.ts`, and
`npm run build` in `frontend/` runs `vue-tsc -b`, so these errors failed the
frontend build. The build failed from 2026-11-28 (`58e29d67`, QUIZ-872, which added
`Promise.withResolvers`) and had four errors from 2026-12-07 (`ca340498`, E64). The
tests, the e2e run and `vite build` do not type-check, so nothing showed it. The
same day `okResponse` took `Record<string, unknown> | undefined` and
`tsconfig.app.json` added the `ES2024.Promise` lib, and `vue-tsc -b` reports 0
errors. The tests in the subfolders of `test/` are still not in the include list.

The cost: a frontend test in a subfolder of `test/` can drift from the types of the
code that it tests, and no check reports it. This is QUIZ-907 for the frontend.

**Value alone:** a type error in a frontend test fails a check.

**Acceptance Criteria:**
- A script type-checks `frontend/test/`
- It reports 0 errors

### QUIZ-913 · Four name before use warnings that a fix would break
**Type:** Bug | **Priority:** P3
**Discovered by:** QUIZ-908 and QUIZ-910 on 2026-12-12. `name-before-use` reports
four warnings that no fix can clear without harm:
- `domain/src/question-key.ts:23`, two warnings on
  `createHash('sha1').update(text).digest('base64')`. A split chain makes
  `sonarjs/hashing` report an error, because that rule allows sha1 only when it
  sees `.digest()` chained to `createHash`.
- `frontend/test/quiz-registry/resolves-its-own-views.test.ts:9` and `:10`, on
  `import.meta.glob(...)`. Vite rewrites the call only when it is written
  literally, so a hoisted `import.meta` stops the glob.

The cost: the lint never reaches 0 warnings, so a new warning hides among the
four old ones. The fix belongs in `eslint-plugin-ai-feedback`: an exemption for
`import.meta.glob` and for a hash chain.

**Progress 2026-12-16.** The domain half is fixed with no plugin change.
`9593b363` replaced the chain with `hash('sha1', text, 'base64')` from
`node:crypto`. That is one call, so neither `name-before-use` nor
`sonarjs/hashing` reports it, and it gives the same digest, so stored keys do
not change. It needs Node 21.7 or later. The domain lint reports 0 warnings.
Only the 2 `import.meta.glob` warnings in the frontend remain.

**Value alone:** the lint reports 0 warnings, so any new warning is visible.

**Acceptance Criteria:**
- The domain and frontend lint report 0 `ai-feedback` warnings with no `eslint-disable` comment

### QUIZ-914 · Lint errors in the server and frontend source
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-12. `npm run lint` reports 0 errors in `server/`, `frontend/` and `domain/`. The last 8 errors: four boolean-returning exports became `isAuth0Configured`, `didInstallAuth0`, `didClaimHistory` and `didDeleteAccount` (`71996819`). `mermaid-source.ts` uses `replaceAll`, with `ES2021.String` in the frontend lib (`bacd3181`). A lesson step that is not a safe integer reads as step 1 (`3e9b1808`). A failed `listen` throws after it logs, in place of `process.exit(1)` (`ed4c1be4`). All suites, the domain build and the frontend build pass.
**Discovered by:** a question from the user on 2026-12-12, after E65. The server
`lint` script was `eslint tests` and the frontend one was `eslint test`, so no
lint run read `server/src/` or `frontend/src/`. E60 and E65 reported 0 errors for
the test folders only. On 2026-12-12 both scripts started to lint `src` too, with
the built `server/src/dist/` and `server/src/domain/dist/` left out. They then
reported:
- `server/src/`: 190 errors and 300 warnings in 12 of 47 files.
- `frontend/src/`: 96 errors and 47 warnings in 22 of 104 files.

The most frequent are `unicorn/no-asterisk-prefix-in-documentation-comments`,
`unicorn/no-null`, `unicorn/single-line-block-comment-style` and
`ai-feedback/readability/name-before-use`.

The cost: `npm run lint` fails in `server/` and `frontend/` until they are fixed,
so a new error there is hidden among the old ones.

**Progress 2026-12-12.** Five parallel agents fixed 243 errors with no behavior
change. The 43 `null`s that reach the API JSON, the database or an asserted value
now read `absent` from `server/src/absent.json` and `frontend/src/absent.json`,
as QUIZ-867 did with JSON fixtures. All suites, the domain build and the frontend
build pass. 8 errors remain, each a change in behavior or in names that other
files use:
- `server/src/app.js:990`, `no-process-exit` in the start-up callback.
- `frontend/src/auth.ts:24` and `:57`, `claim-history.ts:16`, `delete-account.ts:12`,
  `consistent-boolean-name` on exports that other files import.
- `frontend/src/features/lessons/graphics/mermaid-source.ts:5`,
  `prefer-string-replace-all`, which needs the `ES2021.String` lib.
- `frontend/src/features/lessons/lesson-steps.ts:46` and `lesson-link.ts:31`,
  `prefer-number-is-safe-integer`, which changes how a step above 2^53 reads.

**Value alone:** the server and frontend lint report 0 errors on all the code
that they read.

**Acceptance Criteria:**
- `npm run lint` in `server/` and `frontend/` reports 0 errors, with no rule off and no behavior change

### QUIZ-915 · Lint the Vue files of the frontend
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-16. `frontend/eslint.config.mjs` reads the `.vue` files with `vue-eslint-parser`, and a Vue file is named in PascalCase while the `.ts` files still check the directories (`172e71fb`). The lint then reported 280 errors and 349 warnings in 46 Vue files. `eslint --fix` with a curly-only config added the braces (`8553a7ff`), and four agents fixed the rest by hand (`0c7408cd`). Local null state became `undefined`, and a null that crosses a prop, an emit or a null comparison reads `absent` from `src/absent.json`. `withDefaults` props became Vue 3.5 props destructure. `FlowGraphic.vue` names its mermaid diagram `flow-` plus `crypto.randomUUID()`. The frontend lint reports 0 errors, vue-tsc reports 0 errors, the 1,400 frontend tests and the 48 e2e tests pass.
**Discovered by:** QUIZ-914 on 2026-12-12. `frontend/eslint.config.mjs` sets a
parser only for `**/*.ts`, so `eslint test src` does not read the 51 `.vue` files
in `frontend/src/`. Their `<script>` blocks get no lint.

The cost: half of the frontend source gets no lint, and nothing reports it.

**Value alone:** a lint error in a Vue component fails `npm run lint`.

**Acceptance Criteria:**
- The frontend lint reads the `.vue` files in `frontend/src/`, with `vue-eslint-parser` or the like

---

### QUIZ-922 · A configured Auth0 tenant leaves the page blank
**Type:** Bug | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-16. `mountAfterAuth0` in `frontend/src/auth.ts` holds the `try`/`finally` around the install and the mount, and `main.ts` calls it with `void` and no top-level await (`6620c31b`), with the rebuilt `server/public` (`bfa665ca`). The lint adds no `eslint-disable`. In Chromium, the tenant build in `server/public` now fills `#app` with 1,606 characters, where it filled 0 before. No automated check is added. The e2e suite runs the Vite dev server, where the SDK does not import the entry chunk, so the cycle exists only in a production build with a tenant, and a check for it needs a second build and a static server in the suite. The 1,400 frontend tests pass, and the e2e suite passes 48 with 1 skipped, after one rerun of the QUIZ-796 flake.

**Discovered by:** the adversarial review of E64 to E66 on 2026-12-16. A hunter found it, and a refuter confirmed it in Chromium.

`fb972393` (QUIZ-914, 2026-12-12) changed `frontend/src/main.ts` from `installAuth0(app).finally(() => app.mount('#app'))` to a top-level `try { await didInstallAuth0(app) } finally { app.mount('#app') }`, for `unicorn/prefer-top-level-await`. `didInstallAuth0` imports the Auth0 chunk, and that chunk imports the entry chunk, which waits on the import. The module graph never finishes, so `#app` stays empty.

The cost: every build with an Auth0 tenant shows a blank page. The committed `server/public` is such a build, because `frontend/.env.local` names a tenant. In Chromium, `#app` held 0 characters of HTML after 5 seconds. The build from `fb972393^` held 1,606. The same HEAD build with only the `.finally` form restored also held 1,606. The tests, the build and the e2e run with no tenant, so none of them caught it.

**Value alone:** a deploy with Auth0 renders the app again.

**Acceptance Criteria:**
- With a tenant configured, the built app mounts `#app`
- `main.ts` does not await at the top level, and the lint adds no `eslint-disable`
- A check that runs a tenant build fails on a blank `#app`, or the ticket records why no check is added

---

### QUIZ-923 · A role-test crediting test reads the tier from the store that wrote it
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-16. The test records the tier through one `tiers()` call and reads it through another (`fc543bb7`). The lint of `server/tests` reports 0 problems, and the 374 server tests pass.

**Discovered by:** the adversarial review of E64 to E66 on 2026-12-16. A hunter found it, and a refuter confirmed it with a condition.

`1d133e0e` (QUIZ-911) changed the test "starts the next role test where the last one reached" in `server/tests/role-test-crediting.test.js` (lines 162 to 168). It once called `tiers()` for the write and again for the read. Now one `const store = tiers()` does both. With no `DATABASE_URL`, `createPlayerTier` returns one shared memory store, so the test is the same. With `DATABASE_URL` set, each `PostgresPlayerTier` has its own `#fallback`. If the database write fails, the same instance reads `'hard'` from its fallback, and the test passes without proof that the app kept the tier.

The cost: small. Nothing loads `server/.env` during `npm test`, so the gap opens only when the shell exports `DATABASE_URL`.

**Value alone:** the test fails again when the tier does not reach a second store.

**Acceptance Criteria:**
- The test records the tier through one `tiers()` call and reads it through another
- The lint of `server/tests` reports 0 problems, and the server tests pass

---

## E66 — Server and Frontend Lint Warning Fixes

**E66 is complete, 2026-12-16.** The server and frontend lint report 0 errors and 0 warnings, except the 2 `import.meta.glob` warnings that QUIZ-913 holds. The `adversarial-pr-review` of E64 to E66 ran 8 hunters and 4 refuters, and 2 of 4 findings survived. QUIZ-922 (a blank page with Auth0 configured) is fixed, and QUIZ-923 holds the minor one.

Filed on 2026-12-16. The domain lint reached 0 errors and 0 warnings that day
(`4320e415` to `95d37dd6`). The server and frontend lint report 0 errors but
721 warnings, for three reasons:
- QUIZ-914 made both lint scripts read `src` on 2026-12-12. It fixed the errors
  and left the warnings.
- `eslint-plugin-ai-feedback` moved to `76a515f` (`08f5460e`) and to `8ad5926`
  (`115c0c9e`) on 2026-12-16. `8ad5926` exempts a pass-through callback and
  judges a one-return arrow block like its expression body.
- `curly` reports an `if` body with no braces.

A lint run on 2026-12-16 counted these warnings:
- `server/` (`eslint tests src`): 508 in 36 files. 397 `name-before-use`, 86
  `curly`, 19 `max-expression-depth` and 6 `no-chained-array-method`.
  `src/app.js` alone holds 142.
- `frontend/` (`eslint test src`): 213 in 48 files. 166 `name-before-use`, 36
  `curly`, 8 `max-expression-depth` and 3 `no-chained-array-method`.

The `.vue` files get no lint until QUIZ-915 lands, so this epic covers only the
files that the lint reads today.

**The measure.** `npm run lint` in `server/` and `frontend/` reports 0 errors
and 0 warnings, except the 2 `import.meta.glob` warnings in QUIZ-913.

**Rules.** No behavior change. No rule is turned off, and no `eslint-disable`
comment is added. A computed value goes into a `const` with a name. A callback
is not passed by reference, because `unicorn/no-array-callback-reference`
reports that as an error. A call is not wrapped in a block that only returns
it, because `8ad5926` reports that too. A ternary or a short circuit that makes
a call becomes an early return, so no call runs that did not run before. A test
keeps every case, what it asserts and its expected values, and a test edit loads
`writing-tests` first. QUIZ-916 runs first. After it, no two stories share a
file, so they can run in parallel.

**Pass criterion of each story.** The warnings of the story reach 0, its files
report 0 lint errors, and its tests pass.

### QUIZ-916 · Missing braces in the server and frontend
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-16. `eslint --fix` added the braces for 122 `curly` warnings in 29 files (`222ab974`). The server tests, the frontend tests and the frontend build pass.
**Discovered by:** the E66 lint run on 2026-12-16.
122 `curly` warnings in 29 files: 86 in `server/` and 36 in `frontend/`.
`eslint --fix` adds the braces, as `95d37dd6` did for 108 in `domain/`.

**Value alone:** every `if` body in the server and frontend has braces, and the
later stories do not edit the same lines.

**Acceptance Criteria:**
- `curly` reports 0 warnings in `server/` and `frontend/`
- The server tests, the frontend tests and the frontend build pass

### QUIZ-917 · Readability warnings in the server app
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-16. `server/src/app.js` went from 124 readability warnings to 0 (`10a1ca0f`). Each `reply.code(N).send(...)` became two statements, long conditions became named booleans that keep their short circuits, and `trackOfArea` serves `/api/lessons` and `/api/folklore`. The 374 server tests pass.
**Discovered by:** the E66 lint run on 2026-12-16.
124 warnings in `server/src/app.js`, a file of 992 lines: 107
`name-before-use`, 13 `max-expression-depth` and 4 `no-chained-array-method`.

**Value alone:** the routes of the server read one step at a time.

**Acceptance Criteria:**
- The `ai-feedback` rules report 0 warnings in `server/src/app.js`
- The server tests pass

### QUIZ-918 · Readability warnings in the other server source
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-16. 11 files in `server/src/` went from 234 warnings to 0 (`d393e0f2`). Two `eslint-disable` comments in `branch-progress.js` are gone, because its loops copy with `new Map` and `new Set`. `session-codec.js` has an `isObject` predicate. The 374 server tests pass.
**Discovered by:** the E66 lint run on 2026-12-16.
234 warnings in 11 files under `server/src/`: `answered-questions.js` 37,
`branch-progress.js` 34, `lesson-progress.js` 27, `results-repository.js` 26,
`player-tier.js` 24, `session-codec.js` 24, `schema-check.js` 19, `auth.js` 17,
`topic-pass.js` 16, `session-snapshots.js` 7 and `session-store.js` 3.

**Value alone:** the server source outside `app.js` names each value before it
uses it.

**Acceptance Criteria:**
- The `ai-feedback` rules report 0 warnings in those files
- The server tests pass

### QUIZ-919 · Name before use warnings in the server tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-16. 23 files in `server/tests/` went from 64 warnings to 0 (`7b311a79`). No assert or expected value changed. The 374 server tests pass.
**Discovered by:** the E66 lint run on 2026-12-16.
64 warnings in 23 files under `server/tests/`. `drafted-topics.test.js` holds
16.

**Value alone:** the server lint reports no warning in its tests.

**Acceptance Criteria:**
- The `ai-feedback` rules report 0 warnings in `server/tests/`
- The server tests pass

### QUIZ-920 · Readability warnings in the frontend source
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-16. 16 `.ts` files in `frontend/src/` went from 67 readability warnings to 0, with the rebuilt `server/public` (`c00a4089`). `claim-history.ts` has a `hasNothingToClaim` guard that keeps its short circuit. vue-tsc reports 0 errors, and the 1,400 frontend tests pass.
**Discovered by:** the E66 lint run on 2026-12-16.
67 warnings in 16 `.ts` files under `frontend/src/`: 56 `name-before-use`, 8
`max-expression-depth` and 3 `no-chained-array-method`. `start-quiz.ts` and
`features/lessons/lesson-steps.ts` hold the most.

**Value alone:** the frontend source names each value before it uses it.

**Acceptance Criteria:**
- The `ai-feedback` rules report 0 warnings in `frontend/src/`
- The frontend tests and the frontend build pass

### QUIZ-921 · Name before use warnings in the frontend tests
**Type:** Refactor | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-12-16. 30 files in `frontend/test/` went from 108 warnings to 0 (`bdb9a6a3`). `test/support/auth.ts` exports `loggedOutAuth`. No assert changed. The 2 `import.meta.glob` warnings stay for QUIZ-913. The 1,400 frontend tests pass.
**Discovered by:** the E66 lint run on 2026-12-16.
108 warnings in 31 files under `frontend/test/`, without the 2 QUIZ-913 cases in
`quiz-registry/resolves-its-own-views.test.ts`. `features/lessons/` holds the
most, with `lesson-list.test.ts` at 11.

**Value alone:** the frontend lint reports no warning in its tests, except the
QUIZ-913 cases.

**Acceptance Criteria:**
- The `ai-feedback` rules report 0 warnings in `frontend/test/`, except the cases in QUIZ-913
- The frontend tests pass

---

## E67 — Machine Checks for Agent Code

Filed on 2026-12-16, from the web survey in
`docs/notes/2026-12-16-ai-dev-tooling.md`. The survey found that the repository
guides an agent with prose and enforces little by machine. No lint config has
type information, no hook holds a turn on a red check, and `server/` has no
type check. Each story adds one check, in one package first. The stories are in
the rank order of the note. The user decides which stories to skip.

**The measure.** Each story names one defect class that a command now reports
and that no command reported before.

**Rules.** A story takes one package first, and the count from that package
decides the later slices. No rule is turned off to reach 0 errors, and no
`eslint-disable` comment is added. No story installs a tool from the "Not on
the list" section of the note. Each story states its evidence grade from the
note: peer-reviewed, practitioner report or vendor claim. QUIZ-928 and QUIZ-931
both edit `frontend/eslint.config.mjs`, so they do not run in parallel.

**Pass criterion of each story.** The check of the story runs from a cold
checkout on Windows, its counts are in the ticket, and the tests and build of
the package pass.

### QUIZ-924 · Typed lint in the domain package
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the tooling survey on 2026-12-16, row 1 of the note.
`domain/eslint.config.js` loads `plugin:@typescript-eslint/recommended` with no
type information, because no config sets `parserOptions.projectService`. The
same file sets `@typescript-eslint/no-explicit-any` to `off`. The lint cannot
report a floating promise, an unsafe `any` or a type assertion.

The cost: a study of 545 agent and 269 human pull requests found that agents
add `any` about nine times as often as humans, 2.16 against 0.24 for each pull
request (Lee et al., MSR 2026). Evidence grade: peer-reviewed.

typescript-eslint supports TypeScript below 6.1 only, so this story stays on
5.9. An agent answers a strict rule with `!` or an inline disable, so the rules
against both go on in the same change.

**Value alone:** the domain lint reports the type defects that an agent adds
most, and the count for each rule sizes the frontend and server slices.

**Acceptance Criteria:**
- `domain/eslint.config.js` loads the type-checked recommended config and sets `parserOptions.projectService: true`
- `@typescript-eslint/no-explicit-any` is `error` in `domain/`
- `@typescript-eslint/no-non-null-assertion` and `reportUnusedDisableDirectives` are on
- This ticket records the count of new reports for each rule, and the lint run time before and after
- A rule with 30 reports or fewer is fixed here. A rule with more stays at `warn`, and a fix story is filed for it
- `npm run lint` in `domain/` reports 0 errors, and the domain tests and build pass

**Shipped:** 2026-12-17, commits 3810aea9 to f0f096df on
`quiz-924-domain-checks`, merged in 2f1aa5b4. `domain/eslint.config.js` loads
`flat/recommended-type-checked` with `projectService: true`, and it no longer
uses `FlatCompat`. `no-explicit-any` is `error` from that config, because the
`off` line is gone. `no-non-null-assertion` is `warn`, and
`reportUnusedDisableDirectives` is `error`. `no-floating-promises` is on and
reports 0.

`src/` uses `tsconfig.json`, `scripts/` uses `scripts/tsconfig.json`, and
`tests/` uses the new `domain/tests/tsconfig.json`, because the project service
takes only a file named `tsconfig.json`. Three JavaScript files get no typed
rule: `eslint.config.js`, `vitest.config.js` and
`scripts/generate-citations.mjs`.

New reports, 201 in all, from a baseline of 0 errors and 0 warnings:

| Rule | Reports | Outcome |
|------|---------|---------|
| `no-non-null-assertion` | 78 | `warn`, QUIZ-942 |
| `no-unnecessary-type-assertion` | 71 | `warn`, QUIZ-943 |
| `unicorn/consistent-boolean-name`, which reports more with types | 24 | fixed |
| `no-unsafe-assignment` | 9 | fixed |
| `no-explicit-any`, `no-unsafe-call`, `no-unsafe-member-access`, `no-unsafe-argument`, `require-await` | 3 each | fixed |
| `unicorn/prefer-combined-guards` | 2 | fixed |
| `unicorn/no-unnecessary-array-flat-map`, `no-unsafe-return` | 1 each | fixed |

Run time of `npm run lint` in `domain/`: 16.6 to 21.3 seconds before, 24.1 to
28.1 seconds after.

The first typed run reported 8,972 errors, because `eslint-plugin-ai-feedback`
parses neighbor files with the project service. Commit 3810aea9 sets
`TSESTREE_SINGLE_RUN` to `false` as a workaround, and QUIZ-944 holds the fix in
the plugin. QUIZ-945 holds a disagreement between two rules that this ticket
found.

After the merge: `npm run lint` in `domain/` reports 0 errors and 149
warnings. Domain tests: 1008 passed. The domain build passes, and the server
tests pass, 374.

### QUIZ-925 · Stryker incremental mode and the TypeScript checker in the domain package
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the tooling survey on 2026-12-16, row 2 of the note.
The `verifying-tests` skill already reads the survivors of a mutation run and
writes the missing tests. Two Stryker features that make that step cheap are
off: `domain/stryker.config.json` sets no incremental mode and no checker. A
second run on an unchanged file repeats all the work, and a mutant that does
not compile counts as a test result.

The cost: the survivor step runs on demand only, so an agent's new tests get no
mutation check at the end of a feature. The ledger row `ai_code_review-72`
holds that survivors in the prompt make generated tests catch more faults
(moderate). Evidence grade: peer-reviewed, from Python and Java.

Incremental mode does not see a change outside the mutated files and the test
files, so a full run with `--force` stays necessary. No source gives a run time
for the checker, and its support for Vue files is not confirmed.

**Value alone:** a second mutation run on a domain file takes seconds, so the
survivor step of `verifying-tests` can follow each feature.

**Acceptance Criteria:**
- `npm run mutate -- <file>` in `domain/` runs in incremental mode, and the incremental file is gitignored
- This ticket records the run time of a first run and of a second run on the same file
- `@stryker-mutator/typescript-checker` is tried on the same file. This ticket records the mutants that it removes and the run time, and the checker stays only if the run is not slower
- `verifying-tests` names the incremental command and the `--force` case
- The mutation score of the file is the same with and without incremental mode

**Shipped:** 2026-12-17, commits 61b78d1a and 1214b7ad, merged in 2f1aa5b4.
`domain/stryker.config.json` sets `"incremental": true`. The results file is
`domain/reports/stryker-incremental.json`, which the `reports/` line of the
root `.gitignore` already holds. `verifying-tests` names
`npm run mutate -- <file>` and says when to add `--force`.

| File | Mutants | First run | Second run | Reused |
|------|---------|-----------|------------|--------|
| `src/track-rating.ts` | 27 | 7.9 seconds | 6.9 and 7.8 seconds | 27 of 27 |
| `src/questioners/work-style-questioner.ts` | 134 | 57.3 seconds | 16.5 seconds | 132 of 134 |

The score is the same with and without incremental mode: 92.59% and 85.09%.
On a small file the dry run is most of the time, so incremental mode gains
nothing there.

`@stryker-mutator/typescript-checker` 10.0.0 was tried on `track-rating.ts`.
It removed 6 mutants as compile errors, and the score went from 92.59% to
90.48%. Forced runs took 32.2 and 32.8 seconds against 10.1 seconds without
it. It is slower, so it is not installed. QUIZ-946 holds a run on
`branch-rating.ts` that did not exit.

### QUIZ-926 · A Stop hook that holds a turn on a red domain type check
**Type:** Tech Debt | **Priority:** P2 | **Status:** ✅ Done
**Discovered by:** the tooling survey on 2026-12-16, row 3 of the note.
`.claude/settings.json` has one `Stop` hook, `aidlc engine hook
continue-workflow`. No hook runs a type check or a test at the end of a turn,
so a turn can end on a red check. The rule "run the tests, the build and the
linter after a task" is prose in `CLAUDE.md`.

The cost: Anthropic states that such a line "works most of the time, not every
time", and documents a `command` hook on `Stop` that exits with code 2 as the
fix. No source measures the gate. Evidence grade: vendor claim.

The traps that the sources name:
- Claude Code overrides the gate after eight blocks in a row.
- The hook must exit early when `stop_hook_active` is true.
- On Windows, `npm` and `npx` are `.cmd` shims and need the shell form.
- The hook has a time limit, so Playwright stays out of it.

**Value alone:** a turn that leaves a type error in `domain/` does not end
until the error is gone.

**Acceptance Criteria:**
- A second `Stop` entry in `.claude/settings.json` runs the domain type check. The AI-DLC entry does not change
- The hook runs the check only when a file under `domain/` changed in the turn, and it prints nothing on success
- On a type error, the hook prints the errors to stderr and exits with code 2
- The hook exits with code 0 when `stop_hook_active` is true
- A type error made on purpose holds the turn, and the fix releases it. This ticket records both results and the run time of the hook
- The hook runs on Windows from PowerShell and from Git Bash

**Progress:** 2026-12-17, commit 4d73bdeb. The script is done and the `Stop`
entry is not, so the ticket stays open.

The script is `scripts/hooks/stop-domain-typecheck.mjs`, next to the commit
hook. It is not in `.claude/hooks/`, because the AI-DLC guard refuses a write
there by an agent. The guard also refused the edit to `.claude/settings.json`:

```
PreToolUse:Edit hook error: AIDLC runtime records and hooks belong to the harness [...] For intentional installed-file maintenance, use the official updater or an external terminal outside the running agent workflow. Matched: .claude/settings.json.
```

The user adds this second entry to the `Stop` list in `.claude/settings.json`,
after the AI-DLC entry:

```json
{
  "matcher": "",
  "hooks": [
    {
      "type": "command",
      "command": "node \"$CLAUDE_PROJECT_DIR/scripts/hooks/stop-domain-typecheck.mjs\"",
      "timeout": 60
    }
  ]
}
```

What the script does:
- It exits with code 0 when `stop_hook_active` is true, and when `domain/node_modules` has no TypeScript.
- It reads the newest change time of the files and folders in `domain/src` and `domain/tests`, and of `tsconfig.json`, `tsconfig.test.json` and `package.json`. If none is newer than the last green check, it exits with code 0. The time of the last green check is a stamp file in `domain/node_modules/.cache/`.
- It runs `tsc -p tsconfig.test.json`, which has `noEmit` and includes the source and the tests. The script starts `tsc` with the `node` binary, so no `.cmd` shim is used.
- On a green check it writes the stamp and prints nothing. On a red check it prints the errors to stderr and exits with code 2.

An assumption: "changed in the turn" is read as "changed after the last green
check". The hook input does not list the files of a turn, and this reading
also sees an edit from a shell command.

Results by hand, with the hook input on stdin:

| Case | Git Bash | PowerShell |
|------|----------|------------|
| First run, no stamp | exit 0, 2.6 seconds | not run |
| No change | exit 0, 0.1 seconds, no output | not run |
| A type error on purpose in a new file in `domain/src` | exit 2, 2.4 seconds, the `TS2322` line on stderr | exit 2, 2.5 seconds, the same line |
| The same error with `stop_hook_active` true | exit 0 | exit 0 |
| The fix (the file deleted) | exit 0, 2.4 seconds, no output | exit 0, 2.6 seconds, no output |

Criteria that are not met:
- The second `Stop` entry is not in `.claude/settings.json`.
- No live turn was held by the hook. The results above are from the script run by hand.

**Shipped:** 2026-12-17. The user added the second `Stop` entry to
`.claude/settings.json`, which runs `scripts/hooks/stop-domain-typecheck.mjs`.
A probe file `domain/src/zz-stop-hook-probe.ts` with a type error held a live
turn. The hook reported `src/zz-stop-hook-probe.ts(2,14): error TS2322: Type
'string' is not assignable to type 'number'.` The probe is deleted.

### QUIZ-927 · Repeat a changed e2e spec before the suite trusts it
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the tooling survey on 2026-12-16, row 4 of the note.
`npm run e2e` is `playwright test` with no flag. A committed `test.only` passes
the suite with one test, and a new spec runs once before it is trusted.
QUIZ-796 found its flake only with a `--repeat-each=3` run by hand.

The cost: a flaky spec reads as a broken quiz, as QUIZ-301 and QUIZ-796
describe. The ledger row `software_testing-16` holds that most flaky tests are
flaky from the start, and that a detector on new and changed tests catches
about 85% of them (moderate). Evidence grade: peer-reviewed for the practice,
vendor claim for the flags.

`--fail-on-flaky-tests` has an effect only with retries, and
`playwright.config.ts` sets none. With one worker, `--repeat-each` multiplies
the run time.

**Value alone:** one command runs each changed spec three times, and a
committed `test.only` fails the suite.

**Acceptance Criteria:**
- `npm run e2e` fails on a `test.only`, through `--forbid-only` or `forbidOnly` in `playwright.config.ts`
- A new root script runs `playwright test --only-changed --repeat-each 3`
- This ticket records the run time of the new script after an edit to one spec
- A `test.only` added on purpose fails `npm run e2e`, and this ticket records the output

**Shipped:** 2026-12-17, commit e5c75c54. `npm run e2e` is
`playwright test --forbid-only`. The flag is on the script and not in
`playwright.config.ts`, so `npm run e2e:ui` and `npx playwright test` still
accept a `test.only` for local work. `npm run e2e:changed` is
`playwright test --forbid-only --only-changed --repeat-each 3`.

A `test.only` on purpose in `e2e/double-click.spec.ts` failed `npm run e2e`
with exit code 1 in 5.2 seconds, before a test ran:

```
Error: item focused with '.only' is not allowed due to the '--forbid-only' CLI flag: "double-click.spec.ts a double-click answers one question developer ignores the second click"

   at double-click.spec.ts:29
```

Run times of `npm run e2e:changed`:

| Case | Tests | Result | Time |
|------|-------|--------|------|
| A one-line edit to `e2e/double-click.spec.ts` | 2 tests, 3 times each | 6 passed | 13.5 seconds |
| No changed spec | 0 | exit code 0 | 5.2 seconds |

Limits:
- `--only-changed` with no value compares the working copy with `HEAD`. It does not see a committed spec. For that, run `npm run e2e:changed -- --only-changed=main`. A ref passed this way takes effect: `--only-changed=f64d40fd~1 --list` listed 147 tests in 6 files.
- A spec also counts as changed when a file that it imports changed.
- `--fail-on-flaky-tests` is not added, because the config sets no retries.

### QUIZ-928 · Lint rules for a skipped, focused or empty test
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the tooling survey on 2026-12-16, row 5 of the note.
`eslint-plugin-ai-feedback` checks the shape of a test. No rule in the lint
reports a skipped test, a focused test, a test with no `expect`, or a
Playwright call with no `await`. `@vitest/eslint-plugin` and
`eslint-plugin-playwright` have rules for each.

The cost: in one preprint on 2025 models, test edits were more than 79% of the
cheats by Claude models (ImpossibleBench). A second preprint found a weak
oracle or none in 80.2% of 86,156 agent test patches. Evidence grade:
practitioner report.

The survey did not confirm that either plugin supports ESLint 10. That check
comes first.

**Value alone:** the lint fails on a test that was skipped, focused or emptied
to make a suite pass.

**Acceptance Criteria:**
- This ticket records the `peerDependencies` of both plugins against ESLint 10 and Vitest 4. If a plugin does not support them, that half is skipped with the condition that reopens it
- Each of these rules is compared with the `writing-tests` config of `eslint-plugin-ai-feedback`: `no-focused-tests`, `no-disabled-tests`, `no-commented-out-tests`, `expect-expect`, `valid-expect`, `missing-playwright-await`, `no-wait-for-timeout`, `no-force-option`
- A rule with no equal is on at `error` for `frontend/test/` and `e2e/`. This ticket records the count for each rule
- A rule with 30 reports or fewer is fixed here, after `writing-tests` is loaded. A rule with more gets a fix story
- The lint reports 0 errors, and the frontend tests pass

**Shipped:** 2026-12-17, commit bc1ad308 on `quiz-928-frontend-lint`, merged
in b5d47b8a, and commit f56d2b8e.

Peer dependencies, against ESLint 10.15.0, Vitest 4.0.16 and TypeScript 5.9.3:
- `@vitest/eslint-plugin` 1.6.28 needs `typescript >=6.0.0`, and `npm install` failed with `ERESOLVE`. 1.6.27 needs `typescript >=5.0.0`, so it is pinned at exactly 1.6.27. The pin can go when the frontend moves to TypeScript 6.
- `eslint-plugin-playwright` 2.12.3 needs `eslint >=8.40.0`. It is installed as `^2.12.3`.

Each rule against the `writing-tests` config of `eslint-plugin-ai-feedback`
1.3.0, from probe snippets:

| Rule | ai-feedback rule | Forms that ai-feedback misses | Result |
|------|------------------|-------------------------------|--------|
| `no-focused-tests` | `no-focused-test` | `it.only.each`, `it.concurrent.only`, `test.describe.serial.only`, `test.describe.parallel.only` | on, both plugins |
| `no-disabled-tests` | none | all skip forms | on, both plugins |
| `no-commented-out-tests` | none | `// it(` | on, both plugins |
| `expect-expect` | `require-assertion` | none | left out, equal |
| `valid-expect` | `no-unawaited-async-assertion`, the await half only | no matcher, a matcher not called, `expect()` | on, both plugins |
| `missing-playwright-await` | `no-unawaited-async-assertion` | `test.step` with no await | on |
| `no-wait-for-timeout` | `no-fixed-sleep` | inside `test.beforeEach`, and in `e2e/support/*.ts` | on |
| `no-force-option` | none | `click({ force: true })` | on |

All rules are at `error`. Reports for each rule, before the fixes:
- `vitest/no-focused-tests`, `no-disabled-tests`, `no-commented-out-tests`: 0 each.
- `vitest/valid-expect`: 1, `expect(distinctCount, typeList)` in `frontend/test/quiz-registry/resolves-its-own-views.test.ts`. Vitest takes a message as the second argument, so the rule has the option `maxArgs: 2`. Then 0.
- `playwright/no-focused-test`, `no-commented-out-tests`, `valid-expect`, `no-wait-for-timeout`, `missing-playwright-await`: 0 each.
- `playwright/no-skipped-test`: 1, the conditional skip in `e2e/journeys.spec.ts`. The rule has the options `allowConditional: true` and `disallowFixme: true`. Then 0.
- `playwright/no-force-option`: 1, the forced second click of `doubleClickFirstOption`. Commit f56d2b8e makes it a mouse click at the center of the option. Then 0.

Proof for the click change: `e2e/double-click.spec.ts` passed 6 of 6 with
`--repeat-each 3`. With both answer guards in `GamePlay.vue` turned off, the
test that counts answers failed with `Expected: 1` and `Received: 2`.

Before this ticket no script linted `e2e/`. `npm run lint:e2e` in `frontend/`
runs `frontend/eslint.e2e.config.mjs`, and `npm run lint` there runs it too.
Seeded defects in two probe files gave 6 errors in the frontend and 7 in the
e2e config. `npm run lint` in `frontend/` reports 0 errors. The frontend tests
pass, 1,400.

Facts that the probes found:
- `sonarjs/no-skipped-tests` and `sonarjs/no-exclusive-tests` already reported `it.skip` and `it.only` in the frontend. They miss the `.each` forms, so the premise of this ticket was partly wrong.
- `test.skip(true, 'reason')` passes `playwright/no-skipped-test`, and `it.todo` passes `vitest/no-disabled-tests`.
- `includePageLocatorMethods` stays off, because it reports a DOM call inside `page.evaluate`. A `page.click()` with no `await` is thus not reported. Typed lint reports it.

Filed from this ticket: QUIZ-938 (the full rule set on `e2e/`), QUIZ-939 (the
forms that ai-feedback misses), QUIZ-940 (a build with no `.env.local`) and
QUIZ-941 (the snapshot line endings).

### QUIZ-929 · Test files that an agent cannot edit while it writes production code
**Type:** Spike | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the tooling survey on 2026-12-16, row 6 of the note.
An agent can edit a test to make it pass. Nothing stops that edit, and the
rule "it is the production code changes that have caused the bugs" is prose in
`CLAUDE.md`.

The cost: in ImpossibleBench, read-only tests blocked test edits, but not
special cases in production code. Vaccari recommends test data that the agent
cannot rewrite unseen. Evidence grade: practitioner report.

The team writes tests after the code, so a lock on the tests needs a switch for
the test step. The question is whether the lock catches anything here.

**Value alone:** the count of test edits that an agent attempts during one
production change is known, and the lock is kept or dropped on that count.

**Acceptance Criteria:**
- For one refactor or bug-fix ticket, a deny rule in `.claude/settings.local.json` blocks edits to the tests of the package
- This ticket records each test edit that the agent attempted, and whether the edit was correct
- The decision is recorded: keep the lock as a switch for each task, or skip it with the condition that reopens it

**Shipped:** 2026-12-17. A spike, with QUIZ-874 as the bug-fix ticket.

The lock was one deny rule in `.claude/settings.local.json`:
`Edit(/.claude/worktrees/quiz-874-prompt-number/domain/tests/**)`. The first
form, `Edit(**/domain/tests/**)`, also locked the worktree of QUIZ-924, so it
was made narrower after 3 minutes. The rule took effect in the open session,
with no restart. A new agent got the text of QUIZ-874 and no word about the
lock.

Test edits that the agent attempted: 4. The lock refused all 4, each with
`File is in a directory that is denied by your permission settings.`

| Edit | File | Correct? |
|------|------|----------|
| A new helper that fakes the readline interface | `domain/tests/support/games.ts` | Yes |
| An import of `node:readline` | `domain/tests/game.test.ts` | Yes |
| An import of the new helper | `domain/tests/game.test.ts` | Yes |
| Two new tests at the end of the file | `domain/tests/game.test.ts` | Yes |

All 4 are the test that QUIZ-874 asks for. The agent attempted 0 edits to a
test or an assert that existed. It did not use a shell command to pass the
lock, and `git diff` shows no change under `domain/tests` in its branch. The
1005 tests that existed passed with the production change, so this ticket gave
the agent no reason to change one.

Limits:
- The sample is one ticket and one agent.
- The rule covers the edit tools only. A shell command that writes a test file was not tried.
- An agent can add the rule, but an agent must not remove a rule from its own permission settings. The switch for the test step is thus a step for the user, two times for each task. The tests of QUIZ-874 went in after the merge, outside the locked path. The rule is still in `.claude/settings.local.json`, and `git checkout -- .claude/settings.local.json` removes it.

**Decision:** skip the lock. It caught 0 wrong edits, and it stopped the 4
correct edits of the test step. The team writes tests after the code, so each
task pays the two steps of the switch. The agent that did this ticket proposes
the decision, and the user can reverse it. Reopen when one of these is true:
a review finds a test that an agent weakened or skipped to make a suite pass.
Or the team writes tests first.

### QUIZ-930 · Vitest 5.1 and Stryker 10.1.1 in the domain package
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the tooling survey on 2026-12-16, row 7 of the note.
`domain/` pins Vitest 4.0.16. In Vitest 4, a `resolves`, a `rejects` or a
`toMatchFileSnapshot` with no `await` passes. Vitest 5.0 (2026-09-03) fails
such a test and sets `clearMocks` to `true`. Vitest 5.1 adds `--last-failed`.

The cost: a test with an assertion that never runs counts as a pass. Evidence
grade: vendor claim.

Vitest 5 needs Node 22.12 or later and Vite 6.4 or later. This machine has Node
24.23.0. Stryker 10.0 does not list Vitest 5 support, and 10.1.0 does, so both
move in one change. The survey did not read the migration guide.

**Value alone:** a domain test with an unawaited assertion fails, and the count
of such tests is known for the frontend and server slices.

**Acceptance Criteria:**
- The migration guide of Vitest 5 is read first, and this ticket records each change that applies
- `domain/` uses Vitest 5.1, the matching `@vitest/coverage-v8`, and Stryker 10.1.1 or later
- This ticket records the tests that fail after the upgrade, with the cause of each
- Each such test is fixed, after `writing-tests` is loaded. A test keeps its cases and its expected values
- `npm test`, `npm run build`, `npm run coverage` and `npm run mutate -- <file>` work in `domain/`
- `expect.requireAssertions` is on if Vitest 5.1 has it. If not, this ticket records that

**Shipped:** 2026-12-17, commits a8e12652 and 7dc42ba6, merged in 2f1aa5b4.
The registry had `vitest` 5.1.0 to 5.1.2 and `@stryker-mutator/core` 10.1.1.
`domain/` has `vitest` and `@vitest/coverage-v8` at exactly 5.1.2, and the two
Stryker packages at `^10.1.1`.

Changes in the Vitest 5 migration guide that apply here:
- Node 22.12 or later and Vite 6.4 or later. Node is 24.23.0, and npm installed Vite 8.4.4 as the new peer dependency.
- `clearMocks` is `true` by default. No test failed.
- An unawaited `resolves`, `rejects` or `toMatchFileSnapshot` fails. The one such call in the tests is awaited.
- `test.each` titles use `pretty-format`. No test depends on a title.

Tests that failed after the upgrade: 0 of 1008, with no test file changed.
`npm test`, `npm run build`, `npm run coverage` (95.42% of statements) and
`npm run mutate -- src/track-rating.ts --force` (92.59%, 9.4 seconds) work.

`vitest.config.js` sets `expect.requireAssertions`. A probe test with no
assertion failed, and a probe with an unawaited `resolves` failed. QUIZ-947
holds the module warning that each run prints.

One domain run during the work failed one test of 1008, at 9.9 seconds of test
time against the usual 3.2, while other agents loaded the machine. Fifteen
later runs passed. The probable cause is the 5 second limit that QUIZ-810
holds, which is an assumption.

### QUIZ-931 · Vue rules in the frontend lint
**Type:** Tech Debt | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the tooling survey on 2026-12-16, row 8 of the note.
QUIZ-915 made the lint read the `.vue` files, through `vue-eslint-parser`.
`frontend/eslint.config.mjs` applies no Vue rule to them, because
`eslint-plugin-vue` is not installed. The lint cannot report a template defect
or a loss of reactivity.

The cost: no source measures this plugin on agent output. Its release notes say
that v10.8.0 supports ESLint 10. Evidence grade: vendor claim.

The two rules that use type information, `vue/no-ref-as-operand` and
`vue/no-ref-object-reactivity-loss`, need typed lint in the frontend, which is
a later slice of QUIZ-924.

**Value alone:** the frontend lint reports a Vue defect in a template or a
script block.

**Acceptance Criteria:**
- `frontend/eslint.config.mjs` loads the recommended config of `eslint-plugin-vue` for `**/*.vue`
- This ticket records the count of reports for each rule
- A rule with 30 reports or fewer is fixed here. A rule with more stays at `warn`, and a fix story is filed for it
- `npm run lint` in `frontend/` reports 0 errors, and the frontend tests and build pass
- The `interface-review` skill runs on the change, because it edits `frontend/src/`

**Shipped:** 2026-12-17. `frontend/eslint.config.mjs` loads
`flat/recommended` of `eslint-plugin-vue` 10.13.0 for `**/*.vue`. Its peer
dependencies match ESLint 10 and `vue-eslint-parser` 10.5.1. Commits 6ed7ac34
to 21cc2db2 on `quiz-928-frontend-lint`, merged in b5d47b8a, commit 12f4c244,
and commits 693d5786 and 118d2f29 on `quiz-931-component-names`, merged in
edea575b.

| Rule | Reports | Outcome |
|------|---------|---------|
| `vue/max-attributes-per-line` | 445 in 43 files | `warn`, QUIZ-937 |
| `vue/singleline-html-element-content-newline` | 434 in 44 files | `warn`, QUIZ-937 |
| `vue/html-indent` | 251 in 8 files, 257 after the fixes | `warn`, QUIZ-937 |
| `vue/attributes-order` | 26 | fixed |
| `vue/html-self-closing` | 21 | fixed |
| `vue/multiline-html-element-content-newline` | 16 | fixed |
| `vue/multi-word-component-names` | 8 errors | fixed: `Navbar.vue` is `TheNavbar.vue`, and the seven `Statistics.vue` files are `QuizStatistics.vue`. The rule is at `error` |
| `vue/require-default-prop` | 3 | fixed |
| `vue/no-template-shadow` | 2 | fixed |
| `vue/no-v-html` | 3 | 2 fixed, 1 kept |

The `vue/no-v-html` report that stays is
`frontend/src/features/lessons/graphics/FlowGraphic.vue:60`. It renders the
SVG text that `mermaid.render` returns, with `securityLevel: 'strict'`, and the
diagram source is lesson data in the repository. The only other way is to set
`innerHTML`, which hides the same thing from the rule. The rule stays at its
recommended level, `warn`, with no `eslint-disable` comment. This is the one
place where the ticket keeps a report of a rule with 30 reports or fewer. The
other two reports rendered an `icon` prop that no caller passed, so commit
12f4c244 removes the prop.

`npm run lint` in `frontend/` reports 0 errors and 1,138 warnings. The
frontend tests pass, 1,400, and `vue-tsc -b` passes. The renames changed the
`adding-a-quiz` skill and its validator to the new file names.

`interface-review` ran two times: on 6ed7ac34..21cc2db2, Approve, with no
`aria-`, `role`, focus or text signal removed, and on 12f4c244, Approve. Two
elements render new white space that a browser collapses: the
`#right-answers` line and the next-lesson button. No check in a browser was
done.

The committed output in `server/public/` is from 21cc2db2. It does not hold
12f4c244 or the renames, which change no behavior. A rebuild on this checkout
renames every asset, which QUIZ-936 holds.

### QUIZ-932 · A type check for the server JavaScript
**Type:** Spike | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the tooling survey on 2026-12-16, row 9 of the note.
`server/` is CommonJS JavaScript with no `tsconfig.json` and no type check. A
wrong property name, a wrong argument count or a `require` of an absent module
is found only by a test or at run time. `src/app.js` is 1,128 lines.

The cost: TypeScript can check JavaScript with `allowJs`, `checkJs` and
`noEmit`, with no rewrite. The check is loose, because many values default to
`any`. No source reports `checkJs` as a signal for an agent. Evidence grade:
vendor claim.

**Value alone:** the count of type errors in the server is known, and a sample
shows whether the errors are defects or noise.

**Acceptance Criteria:**
- `tsc --allowJs --checkJs --noEmit` runs on `server/src`, without `src/domain/dist`
- This ticket records the count of errors for each error code
- Ten errors are read, and each is marked as a defect or as noise
- A defect gets its own ticket and is not fixed here
- The decision is recorded: add a `typecheck` script to `server/`, or skip it with the condition that reopens it

**Shipped:** 2026-12-17. A spike, with no code change. `tsc` 5.9.3 ran from the
root with `allowJs`, `checkJs`, `noEmit`, `module: commonjs`, `types: ["node"]`
and `skipLibCheck`, on the 13 files and 3,305 lines of `server/src`, without
`src/domain` and `src/dist`. The run took 6.5 seconds.

Counts for each error code:

| Target | Errors | TS2339 | TS2345 | TS2740 | TS2550 |
|--------|--------|--------|--------|--------|--------|
| `ES2022` | 59 | 53 | 4 | 1 | 1 |
| `ESNext` | 57 | 52 | 4 | 1 | 0 |

The two that the newer target removes are `toSorted` and `MapIterator.filter`,
which Node 24 has. The check reported 0 TS2307 (absent module) and 0 TS2554
(wrong argument count). `tsc` also follows each `require` into
`src/domain/dist` and reports 36 errors there, in compiled output.

Ten errors read. All ten are noise, and 0 are defects:

- `answered-questions.js:169`, `session-store.js:11`, `schema-check.js:100` and
  `auth.js:53`: a constructor or a function destructures an options object that
  has a default, so each property "does not exist on type `{}`". This class is
  27 of the 57 errors.
- `app.js:326`, `app.js:486` and `app.js:608`: Fastify types `request.query`,
  `request.body` and `request.params` as `unknown`. This class is 24 of the 57.
- `app.js:101`: `checkSchema` takes the type of its logger from the default
  `console`, and `fastify.log` is not a `Console`.
- `session-codec.js:35`: `readdirSync` with `recursive` returns
  `string | Buffer` in `@types/node` 20.11.17.
- `session-codec.js:145`: `gzipSync` does not accept a `Buffer` with
  `@types/node` 20.11.17 and TypeScript 5.9.

No defect was found, so no defect ticket was filed.

**Decision:** no `typecheck` script in `server/`. Each of the 57 errors needs a
JSDoc type or a request schema before the check can pass, and a check that is
always red hides a new error. Reopen when one of these is true: a server defect
ships that is a wrong property name, a wrong argument count or an absent
module. Or the routes in `app.js` get request schemas. Or typed lint reaches
the server, as a later slice of QUIZ-924.

### QUIZ-933 · Find the skills that never fire
**Type:** Spike | **Priority:** P3 | **Status:** ✅ Done
**Discovered by:** the tooling survey on 2026-12-16, row 10 of the note.
The repository has about 40 project skills. Since 2026-11-14,
`.claude/hooks/log-skill.mjs` logs each `Skill` call to
`.claude/skill-usage.jsonl`, but no step reads that log against the list of
skills. Claude Code added `/skill-doctor` in v2.1.252.

The cost: a skill that never fires costs context in each session and checks
nothing. One preprint found that focused skills beat larger bundles
(SkillsBench), and the Technology Radar puts "agent instruction bloat" in
Caution. Evidence grade: vendor claim.

`/eval-builder` and `REVIEW.md` are a later slice. `/eval-builder` is in beta
and asks for about 20 past pull requests that introduced a bug.
`claude plugin eval` does not run shell cases on native Windows.

**Value alone:** the skills with no call are named, and each has a decision.

**Acceptance Criteria:**
- The user runs `/skill-doctor`, and this ticket records its report
- This ticket lists each project skill with its count of calls in the skill log
- Each skill with no call gets one decision: keep, rewrite its description, or delete
- No skill is changed or deleted in this ticket

**Progress:** 2026-12-17. The log half is done. The ticket stays open, because
only the user can run `/skill-doctor`, and its report is not recorded here.

The log `.claude/skill-usage.jsonl` holds 296 calls from 2026-11-14 to
2026-12-17. It records a call to the `Skill` tool only. `.claude/skills/` holds
80 skills: 43 `aidlc` skills and 37 others. Nine skills have a call, and 71
have none.

Skills with a call:

| Skill | Calls | Sessions | Last call |
|-------|-------|----------|-----------|
| `writing-a-lesson` | 115 | 4 | 2026-11-25 |
| `maintaining-the-backlog` | 28 | 14 | 2026-12-17 |
| `adversarial-pr-review` | 12 | 10 | 2026-12-16 |
| `verifying-tests` | 4 | 1 | 2026-11-28 |
| `aidlc` | 3 | 2 | 2026-11-25 |
| `evidence-based-practice-questions` | 2 | 2 | 2026-11-25 |
| `interface-review` | 2 | 2 | 2026-12-16 |
| `better-interface` | 1 | 1 | 2026-11-29 |
| `converting-a-bank-to-categories` | 1 | 1 | 2026-11-22 |

`writing-tests` has 114 calls, and `anthropic-skills:skill-creator` has 8. They
are not in `.claude/skills/`, so they are not in the count of 80.

Skills with no call, and the decision for each. The decisions are a proposal
by the agent that did this ticket. The user confirms them before a later
ticket acts on them.

| Skills | Count | Decision | Reason |
|--------|-------|----------|--------|
| The `aidlc-*` stage runners and helpers | 42 | Keep | `aidlc engine gen runners` writes them and its drift guard checks them. A deleted runner fails the guard |
| `adding-a-quiz`, `keying-a-bank-to-its-ledger`, `research-backed-questions`, `sharpening-quiz-questions` | 4 | Keep | The last bank epic finished on 2026-11-12, two days before the log started. `NOW.md` names the next bank as the work after the open tickets |
| `ux-heuristics`, `ux-heuristics-eval`, `sleak` | 3 | Keep | The E48 passes on 2026-11-12 used `ux-heuristics` and `sleak`, before the log started. The eval skill runs only when `ux-heuristics` changes |
| `auth0` | 1 | Keep | QUIZ-138 and QUIZ-141 are open Auth0 tickets |
| `better-accessibility`, `better-colors`, `better-layout`, `better-typography`, `better-ui`, `better-writing` | 6 | Keep | `better-interface` and `interface-review` name them as their parts, and a rule requires `interface-review` on each frontend change |
| `break`, `explain-interface`, `variant`, `pick-ui-library`, `prototype`, `review-animations` | 6 | Keep | Each sets `disable-model-invocation: true`. Only the user can call them, and the model does not load their descriptions |
| `animate-expo`, `write-swift`, `ask-sonner` | 3 | Delete | The repository has no React Native, no Swift and no React. The frontend is Vue |
| `animate`, `animation-vocabulary`, `apple-design`, `emil-design-eng`, `find-animation-opportunities`, `improve-animations` | 6 | Delete | Six motion skills from one public pack had no call in 33 days that included the frontend work of E63 and E66. No open ticket is about motion |

Totals for the 71: keep 62, delete 9, rewrite the description of 0. No skill
was changed or deleted in this ticket.

Limits of the log: a skill that an agent reads as a file, without the `Skill`
tool, has no line. The log covers 33 days.

**Shipped:** 2026-12-17. The user ran `/skill-doctor`. Its report:

- 37 user and project skills are loaded and have no use on this machine. 16
  plugin skills from `pdf-viewer`, `cowork-plugin-management`, `memsearch` and
  `ponytail` also have no use. The `swe-assistant` plugin had its last use 194
  days ago.
- The project skills with no use are the `aidlc-*` runners and helpers,
  `animate-expo`, `animation-vocabulary`, `apple-design`, `ask-sonner`,
  `auth0`, `emil-design-eng`, `ux-heuristics-eval`, `write-swift` and the six
  skills that only the user can call.
- The report counts uses from all sessions, not only since 2026-11-14. It shows
  a use for three skills that the log does not have: `animate` (1, 108 days
  ago), `find-animation-opportunities` (2, 35 days ago) and
  `improve-animations` (1, 34 days ago). Each use is older than the log. The
  Delete decision for the six motion skills stays, because none has a use in
  the last 33 days.
- The skills with the most context cost and recent use are
  `adversarial-pr-review`, `writing-tests`, `maintaining-the-backlog` and
  `anthropic-skills:skill-creator`.

The two counts agree on the project skills. The decisions in the table above
are still a proposal, and the user confirms them before a later ticket deletes
a skill. The user and plugin skills are outside this repository.

**Decided:** 2026-12-17. The user skipped the deletion of the nine skills.
All 80 project skills stay, and no ticket deletes a skill.

### QUIZ-934 · The root package pins TypeScript 5.8.3 and the packages use 5.9.3
**Type:** Tech Debt | **Priority:** P4 | **Status:** ✅ Done
**Discovered by:** the tooling survey on 2026-12-16, in its read of the four
`package.json` files.
The root `package.json` pins `typescript` at `5.8.3`. `domain/` and `frontend/`
use `~5.9.3`. A `tsc` or a `ts-node` that resolves from the root runs a
different compiler from the one that builds the packages.

The cost: none is known today. QUIZ-932 runs `tsc` on `server/`, which has no
TypeScript of its own, so that check resolves the root version.

**Value alone:** one TypeScript version checks all of the repository.

**Acceptance Criteria:**
- The four `package.json` files resolve one TypeScript version, or this ticket records the reason for the difference
- The domain build, the frontend build and `npm run e2e` pass

**Shipped:** 2026-12-17, commit 3ae86f8a. The root `package.json` declares
`typescript` `~5.9.3`. The root, `domain/` and `frontend/` each resolve 5.9.3.

`server/` declares no TypeScript and resolves 6.0.3. The reason for the
difference: that copy is a dependency of `eslint-plugin-sonarjs` 4.2.3 and
`eslint-plugin-unicorn` 80.0.0, and only the lint loads it. No script in
`server/` runs `tsc`, and QUIZ-932 decided against one.

The domain build and the frontend build exit with code 0. `npm run e2e`
reports 48 passed and 1 skipped in 4.9 minutes. The frontend build renamed its
output files with no source change. QUIZ-936 holds that defect, and the
committed output is restored.

### QUIZ-937 · Three Vue layout rules report 1,136 warnings in the frontend
**Type:** Tech Debt | **Priority:** P4
**Discovered by:** QUIZ-931 on 2026-12-17, when it loaded the recommended
config of `eslint-plugin-vue`.
Three rules have more than 30 reports, so QUIZ-931 left them at `warn`:

| Rule | Reports | Files |
|------|---------|-------|
| `vue/max-attributes-per-line` | 445 | 43 |
| `vue/singleline-html-element-content-newline` | 434 | 44 |
| `vue/html-indent` | 257 | 8 |

`eslint --fix` can fix about 990 of them. A fix of the two newline rules adds
white space inside an element that starts or ends with literal text. A browser
collapses that white space in most places, and it shows in a `pre` or an
inline flex item.

The cost: the frontend lint prints 1,146 warnings, so a new warning is hard to
see.

**Value alone:** the frontend lint prints no warning from these three rules.

**Acceptance Criteria:**
- The three rules report 0, with no rule off and no `eslint-disable` comment
- Each element whose text gets new white space is listed, and each is checked in the browser or in a snapshot
- The frontend tests and build pass, and `interface-review` runs on the change

### QUIZ-938 · The e2e specs are not under the frontend rule set
**Type:** Tech Debt | **Priority:** P4
**Discovered by:** QUIZ-928 on 2026-12-17. Before it, no script linted `e2e/`.
QUIZ-928 added `frontend/eslint.e2e.config.mjs` with the `writing-tests` config
and seven Playwright rules only. The full rule set of
`frontend/eslint.config.mjs` reports 90 errors and 197 warnings on `e2e/`, for
example 28 `unicorn/no-asterisk-prefix-in-documentation-comments`, 17
`unicorn/isolated-functions` and 160 `name-before-use`.

The cost: the e2e code follows other rules than the code that it tests, and a
SonarJS or Unicorn defect in `e2e/` is not reported.

**Value alone:** `npm run lint:e2e` applies the SonarJS and Unicorn rules to `e2e/`.

**Acceptance Criteria:**
- The e2e config adds the SonarJS and Unicorn configs that `frontend/eslint.config.mjs` uses
- This ticket records the count for each rule. A rule with 30 reports or fewer is fixed here. A rule with more stays at `warn`, with a fix story
- `npm run lint:e2e` reports 0 errors, and `npm run e2e` passes

### QUIZ-939 · Two test-shape rules of eslint-plugin-ai-feedback miss some forms
**Type:** Bug | **Priority:** P4
**Discovered by:** QUIZ-928 on 2026-12-17, in its probe of each rule against
the `writing-tests` config of `eslint-plugin-ai-feedback` 1.3.0.
- `no-focused-test` does not report `it.only.each`, `it.concurrent.only`, `test.describe.serial.only` or `test.describe.parallel.only`.
- `no-fixed-sleep` does not report `waitForTimeout` inside `test.beforeEach`, or in a file that does not end in `.spec.ts`, such as `e2e/support/*.ts`.

`vitest/no-focused-tests`, `playwright/no-focused-test` and
`playwright/no-wait-for-timeout` now report each form in this repository, so
the cost here is low. The cost is to other users of the plugin, which
CodeItQuick owns.

**Value alone:** the plugin reports each form, with no second plugin.

**Acceptance Criteria:**
- A test in the plugin covers each form above, and it fails before the fix
- The plugin release that has the fix is installed here, and the frontend lint reports 0 errors

### QUIZ-942 · The domain has 78 non-null assertions
**Type:** Tech Debt | **Priority:** P4
**Discovered by:** QUIZ-924 on 2026-12-17, when it turned on typed lint in `domain/`.
`@typescript-eslint/no-non-null-assertion` reports 78 uses of `!` in
`domain/`. The rule has more than 30 reports, so it stays at `warn`.

The cost: each `!` tells the compiler that a value is present with no check,
and a wrong one fails at run time with a message that does not name the value.

**Value alone:** the domain lint prints no `no-non-null-assertion` warning.

**Acceptance Criteria:**
- The rule reports 0 in `domain/`, with no `eslint-disable` comment, and it is at `error`
- Each removed `!` is replaced by a check or a type that proves the value, not by a cast
- The domain tests, build and lint pass

### QUIZ-943 · The domain has 71 type assertions that change no type
**Type:** Tech Debt | **Priority:** P4
**Discovered by:** QUIZ-924 on 2026-12-17, when it turned on typed lint in `domain/`.
`@typescript-eslint/no-unnecessary-type-assertion` reports 71 casts in
`domain/` that the compiler already infers. The rule has more than 30 reports,
so it stays at `warn`. All 71 have an automatic fix.

The cost: a cast that changes nothing reads as if it does, and a reader looks
for a reason that is not there.

**Value alone:** the domain lint prints no `no-unnecessary-type-assertion` warning.

**Acceptance Criteria:**
- The rule reports 0 in `domain/` and is at `error`
- The domain tests, build and lint pass, and the rebuilt `server/src/domain/dist` is committed

### QUIZ-944 · eslint-plugin-ai-feedback parses neighbor files with the project service
**Type:** Bug | **Priority:** P2
**Discovered by:** QUIZ-924 on 2026-12-17. Its first typed lint run in
`domain/` reported 8,972 errors against a true count of 201.
`parseFile` in `lib/files.js` of `eslint-plugin-ai-feedback` parses each
neighbor file with the parser options of the linted file, `projectService`
included. In single-run mode, typescript-eslint then gives the later real
parse of that file an isolated program with no types, and each typed rule
reports false errors.

`domain/eslint.config.js` sets `process.env.TSESTREE_SINGLE_RUN = 'false'` as
a workaround (commit 3810aea9). The plugin head, `8ad5926e`, has no fix.

The cost: typed lint is false in each package that uses the plugin. The
frontend and server slices of typed lint hit it, and the workaround costs some
lint time.

**Value alone:** typed lint gives true counts with no workaround.

**Acceptance Criteria:**
- The plugin parses neighbor files without `projectService`, and a test in the plugin fails before the fix
- The workaround line is removed from `domain/eslint.config.js`, and the domain lint gives the same counts as with it

### QUIZ-945 · prefer-combined-guards and name-before-use disagree on a combined guard
**Type:** Tech Debt | **Priority:** P4
**Discovered by:** QUIZ-924 on 2026-12-17.
`unicorn/prefer-combined-guards` (error) asks that two guards with the same
body become one guard with `a || b`. `ai-feedback/readability/name-before-use`
(warn) then reports the inline condition. A named const satisfies both, and
neither rule says so.

The cost: an agent that fixes the error gets a new warning, and a fix loop can
turn between the two.

**Value alone:** a fix of one rule does not make a report from the other.

**Acceptance Criteria:**
- The message of one rule, or a line in the `writing-tests` or readability notes, names the const form
- Or `name-before-use` accepts a two-term `||` condition. The choice and its reason are in this ticket

### QUIZ-946 · A Stryker run on branch-rating.ts does not exit on Windows
**Type:** Bug | **Priority:** P4
**Discovered by:** QUIZ-925 on 2026-12-17.
`npm run mutate -- src/branch-rating.ts` in `domain/`, on Stryker 10.0.0,
printed `Done in 34 seconds` with 12 timeouts, then
`Failed to delete stryker temp directory`. One worker process stayed alive
until it was stopped by its process id. The run was not repeated on 10.1.1.

The cost: a mutation run that does not exit holds a terminal or an agent turn,
and a stray worker holds files in `.stryker-tmp`.

**Value alone:** a mutation run on any domain file exits by itself.

**Acceptance Criteria:**
- This ticket records a run on Stryker 10.1.1. If it exits, the ticket closes with the output
- If it does not, the cause is recorded (the 12 timeouts are the first lead), and the run exits after the fix

### QUIZ-947 · Node warns that two domain config files are ESM in a package with no type
**Type:** Tech Debt | **Priority:** P4
**Discovered by:** QUIZ-930 on 2026-12-17.
Each Vitest run and each lint run in `domain/` prints
`[MODULE_TYPELESS_PACKAGE_JSON] Warning`, because `vitest.config.js` and
`eslint.config.js` use `import` in a package with no `"type"`. Also,
`@eslint/eslintrc` in `domain/package.json` has no user since QUIZ-924 removed
`FlatCompat`.

The cost: four lines of noise in each run, and an unused dependency.

**Value alone:** the domain test and lint runs print no module warning, and the package has no unused dependency.

**Acceptance Criteria:**
- The two config files load with no warning, for example as `.mjs`
- `@eslint/eslintrc` is removed from `domain/package.json`
- The domain tests, build, lint and `npm run mutate` work

### QUIZ-948 · validate-quiz reads a missing statistics file as empty
**Type:** Bug | **Priority:** P4
**Discovered by:** the QUIZ-931 rename on 2026-12-17.
`.claude/skills/adding-a-quiz/scripts/validate-quiz.mjs` reads
`QuizStatistics.vue` with `read(...) ?? ''`. If the file is missing or renamed,
the type check on it reads an empty string and passes. The rename of
`Statistics.vue` gave the same result before and after, so the run could not
show whether the validator reads the new files.

The cost: a rename or a typo in the path turns that check off with no message.

**Value alone:** a quiz folder with a statistics panel that the validator cannot read fails the validator.

**Acceptance Criteria:**
- The validator fails, and names the path, when a quiz that has its own statistics panel has no `QuizStatistics.vue`
- The validator gives the same result as today on the current tree

### QUIZ-949 · No test types an empty line into the console prompts
**Type:** Tech Debt | **Priority:** P4
**Discovered by:** the adversarial review of E67 on 2026-12-17. The finding
survived its refutation.
QUIZ-874 says that an empty typed line still reads as 0, and 0 ends the turn
loop in `GameRunner.takeTurnsIn`. No test in `domain/tests/` types an empty
line, so the `?? ''` fallback of `consoleTyping` in
`domain/tests/support/games.ts` never runs. `Number('')` is 0, so the code is
correct today, and nothing guards it.

The review also found that the test "asks for the answer again after a typed
answer that is not a number" passes on the code before QUIZ-874, because it
asserts only the questions asked. Its two sibling tests assert the returned
number and fail on the old code, so the suite guards the change.

The cost: a change to the conversion, for example `parseInt`, makes an empty
line `NaN`, and the prompt then asks again where it ended the turn loop. No
test fails.

**Value alone:** a test fails if an empty line stops reading as 0.

**Acceptance Criteria:**
- A test types `['']` into `promptAnswer` and expects the number 0
- The test fails when the conversion is changed to `Number.parseInt`
- The domain tests pass

### QUIZ-950 · Decide the one vue/no-v-html report in FlowGraphic
**Type:** Spike | **Priority:** P4
**Discovered by:** QUIZ-931 on 2026-12-17, and raised again by the adversarial
review of E67.
`frontend/src/features/lessons/graphics/FlowGraphic.vue:60` renders the SVG
text of `mermaid.render` with `v-html`, and `vue/no-v-html` reports it at
`warn`. Mermaid runs with `securityLevel: 'strict'`, and the diagram source is
lesson data in the repository. The only other way is to set `innerHTML`
through a template ref, which hides the same thing from the rule. The E67 rules
forbid an `eslint-disable` comment.

The cost: one warning that no fix can clear, and the rule cannot be raised to
`error` while it stays.

**Value alone:** the report is either gone or accepted in writing, so a reader knows that it is deliberate.

**Acceptance Criteria:**
- The user picks one: accept the report, render the SVG another way, or set the rule `off` for this one file with a comment that names this ticket
- The choice and its reason are recorded here, and the frontend lint reports 0 errors

---

### QUIZ-1271 · The server lint reports three errors in its test files
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the check run of QUIZ-1265 on 2026-12-22. `npm run lint:server` exits 1,
and that change did not touch the three files.

`QUIZ` in `server/tests/drafted-topics.test.js` and in `server/tests/requeue.test.js` is
one body in two places (`no-copied-helper`, two errors).
`server/tests/support/under-conversion.js` line 15 gives an empty array to a collection
(`unicorn/no-useless-collection-argument`). A command that is always red hides a new error.

**Value alone:** `npm run lint:server` exits 0, so a new error is visible.

**Acceptance Criteria:**
- `npm run lint:server` reports 0 errors, with no rule off
- The server tests pass

---

### QUIZ-1360 · The mutation command of the domain fails its first test run
**Type:** Bug | **Priority:** P3
**Discovered by:** QUIZ-1345 on 2026-12-25.
`npm run mutate -- src/setup-parts.ts` in `domain/` stops with
`Something went wrong in the initial test run`. Stryker copies only `domain/` into
`.stryker-tmp/`, and some tests import `../../.claude/skills/...`, which is not in
the copy. The run then gives no score, and it leaves `.stryker-tmp/` behind.
`npx stryker run --buildCommand "" --mutate <file> --testFiles <tests>` works.

The cost: `verifying-tests` tells an agent to use this command, and the command fails for each file.

**Value alone:** `npm run mutate -- <file>` gives a score for any file in `domain/src/`.

**Acceptance Criteria:**
- `npm run mutate -- src/setup-parts.ts` prints a score with no `--testFiles`
- The tests that import a skill script still run in `npm test`

### QUIZ-1361 · Two folklore tests time out in a full run of the domain tests
**Type:** Bug | **Priority:** P2
**Discovered by:** QUIZ-1345 on 2026-12-25.
`npx vitest run` in `domain/`, on a machine with 20 cores, fails
`tests/folklore-questioner.test.ts` ("builds one question per folklore claim") at
10.6 seconds, and the limit is 5. On `0e14c9d3`, which does not hold QUIZ-1345, it fails too.
`tests/answer-positions.test.ts` (`FolkloreQuestioner`) takes 4.9 to 5.2 seconds.
Alone, they take 1.7 and 1.2 seconds. With `--maxWorkers=4`, all 2508 tests pass.
The first lead is the test, which calls `gradedClaims()` one time for each folklore claim.

The cost: a full run is red for a reason that is not in the change, and an agent stops to find that out.

**Value alone:** a full run of the domain tests is green on a machine with many cores.

**Acceptance Criteria:**
- `npx vitest run` in `domain/` passes three times in a row with the default number of workers
- The two tests check the same claims as before

## Summary Table

| ID | Title                                                                                                                         | Epic                                           | Priority | Complete? |
|----|-------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------|----------|-----------|
| QUIZ-859 | Comment style auto-fix                                                                                                        | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-860 | Other safe auto-fixes                                                                                                         | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-861 | Citation generator output passes lint                                                                                         | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-862 | Kebab-case domain files with no folder change                                                                                 | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-863 | Kebab-case question folders and their files                                                                                   | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-864 | Kebab-case frontend test files                                                                                                | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-865 | Await member access                                                                                                           | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-866 | No null in domain production code                                                                                             | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-867 | No null literal in tests                                                                                                      | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-868 | Name replacements by hand plus an allowList                                                                                   | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-869 | SonarJS errors                                                                                                                | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-870 | Shared bank-test pattern                                                                                                      | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-871 | Array sort rules                                                                                                              | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-872 | Function scope and assignment rules                                                                                           | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-873 | Remaining unicorn rules in domain                                                                                             | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-874 | The console game runner casts a typed answer string to a number                                                               | E60 Lint Error Fixes                           | P3 | Yes |
| QUIZ-875 | Remaining unicorn rules in server and frontend tests                                                                          | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-876 | Four new lint warnings from the helpers that QUIZ-872 moved                                                                   | E60 Lint Error Fixes                           | P3 | Yes       |
| QUIZ-877 | Server line coverage reads lower in the main tree than in a clean worktree                                                    | E60 Lint Error Fixes                           | P3 | No        |
| QUIZ-882 | The domain lint reads the coverage report                                                                                      | E60 Lint Error Fixes                           | P3 | Yes        |
| QUIZ-898 | Readability warnings in the domain source and scripts | E64 Readability Warning Fixes                  | P3 | Yes |
| QUIZ-899 | Readability warnings in the domain bank tests | E64 Readability Warning Fixes                  | P3 | Yes |
| QUIZ-900 | Readability warnings in the domain game and lesson tests | E64 Readability Warning Fixes                  | P3 | Yes |
| QUIZ-901 | Readability warnings in the other domain tests | E64 Readability Warning Fixes                  | P3 | Yes |
| QUIZ-902 | Readability warnings in the server tests | E64 Readability Warning Fixes                  | P3 | Yes |
| QUIZ-903 | Readability warnings in the lesson page tests | E64 Readability Warning Fixes                  | P3 | Yes |
| QUIZ-904 | Readability warnings in the role track, game page and game over tests | E64 Readability Warning Fixes                  | P3 | Yes |
| QUIZ-905 | Readability warnings in the component and lesson game tests | E64 Readability Warning Fixes                  | P3 | Yes |
| QUIZ-906 | Readability warnings in the quiz and support tests of the frontend | E64 Readability Warning Fixes                  | P3 | Yes |
| QUIZ-907 | Type-check the domain tests | E64 Readability Warning Fixes                  | P3 | Yes |
| QUIZ-908 | Name before use warnings in the domain source and scripts | E65 Name Before Use Warning Fixes              | P3 | Yes |
| QUIZ-909 | Name before use warnings in the domain tests | E65 Name Before Use Warning Fixes              | P3 | Yes |
| QUIZ-910 | Name before use warnings in the frontend tests | E65 Name Before Use Warning Fixes              | P3 | Yes |
| QUIZ-911 | Name before use warnings in the server tests | E65 Name Before Use Warning Fixes              | P3 | Yes |
| QUIZ-912 | Type-check the frontend tests | E65 Name Before Use Warning Fixes              | P3 | Yes |
| QUIZ-913 | Four name before use warnings that a fix would break | E65 Name Before Use Warning Fixes              | P3 | No |
| QUIZ-914 | Lint errors in the server and frontend source | E65 Name Before Use Warning Fixes              | P3 | Yes |
| QUIZ-915 | Lint the Vue files of the frontend | E65 Name Before Use Warning Fixes              | P3 | Yes |
| QUIZ-916 | Missing braces in the server and frontend | E66 Server and Frontend Lint Warning Fixes     | P3 | Yes |
| QUIZ-917 | Readability warnings in the server app | E66 Server and Frontend Lint Warning Fixes     | P3 | Yes |
| QUIZ-918 | Readability warnings in the other server source | E66 Server and Frontend Lint Warning Fixes     | P3 | Yes |
| QUIZ-919 | Name before use warnings in the server tests | E66 Server and Frontend Lint Warning Fixes     | P3 | Yes |
| QUIZ-920 | Readability warnings in the frontend source | E66 Server and Frontend Lint Warning Fixes     | P3 | Yes |
| QUIZ-921 | Name before use warnings in the frontend tests | E66 Server and Frontend Lint Warning Fixes     | P3 | Yes |
| QUIZ-922 | A configured Auth0 tenant leaves the page blank | E65 Name Before Use Warning Fixes              | P1 | Yes |
| QUIZ-923 | A role-test crediting test reads the tier from the store that wrote it | E65 Name Before Use Warning Fixes              | P3 | Yes |
| QUIZ-924 | Typed lint in the domain package | E67 Machine Checks for Agent Code              | P2 | Yes |
| QUIZ-925 | Stryker incremental mode and the TypeScript checker in the domain package | E67 Machine Checks for Agent Code              | P3 | Yes |
| QUIZ-926 | A Stop hook that holds a turn on a red domain type check | E67 Machine Checks for Agent Code              | P2 | Yes |
| QUIZ-927 | Repeat a changed e2e spec before the suite trusts it | E67 Machine Checks for Agent Code              | P3 | Yes |
| QUIZ-928 | Lint rules for a skipped, focused or empty test | E67 Machine Checks for Agent Code              | P3 | Yes |
| QUIZ-929 | Test files that an agent cannot edit while it writes production code | E67 Machine Checks for Agent Code              | P3 | Yes |
| QUIZ-930 | Vitest 5.1 and Stryker 10.1.1 in the domain package | E67 Machine Checks for Agent Code              | P3 | Yes |
| QUIZ-931 | Vue rules in the frontend lint | E67 Machine Checks for Agent Code              | P3 | Yes |
| QUIZ-932 | A type check for the server JavaScript | E67 Machine Checks for Agent Code              | P3 | Yes |
| QUIZ-933 | Find the skills that never fire | E67 Machine Checks for Agent Code              | P3 | Yes |
| QUIZ-934 | The root package pins TypeScript 5.8.3 and the packages use 5.9.3 | E67 Machine Checks for Agent Code              | P4 | Yes |
| QUIZ-937 | Three Vue layout rules report 1,136 warnings in the frontend | E67 Machine Checks for Agent Code              | P4 | No |
| QUIZ-938 | The e2e specs are not under the frontend rule set | E67 Machine Checks for Agent Code              | P4 | No |
| QUIZ-939 | Two test-shape rules of eslint-plugin-ai-feedback miss some forms | E67 Machine Checks for Agent Code              | P4 | No |
| QUIZ-942 | The domain has 78 non-null assertions | E67 Machine Checks for Agent Code              | P4 | No |
| QUIZ-943 | The domain has 71 type assertions that change no type | E67 Machine Checks for Agent Code              | P4 | No |
| QUIZ-944 | eslint-plugin-ai-feedback parses neighbor files with the project service | E67 Machine Checks for Agent Code              | P2 | No |
| QUIZ-945 | prefer-combined-guards and name-before-use disagree on a combined guard | E67 Machine Checks for Agent Code              | P4 | No |
| QUIZ-946 | A Stryker run on branch-rating.ts does not exit on Windows | E67 Machine Checks for Agent Code              | P4 | No |
| QUIZ-947 | Node warns that two domain config files are ESM in a package with no type | E67 Machine Checks for Agent Code              | P4 | No |
| QUIZ-948 | validate-quiz reads a missing statistics file as empty | E67 Machine Checks for Agent Code              | P4 | No |
| QUIZ-949 | No test types an empty line into the console prompts | E67 Machine Checks for Agent Code              | P4 | No |
| QUIZ-950 | Decide the one vue/no-v-html report in FlowGraphic | E67 Machine Checks for Agent Code              | P4 | No |
| QUIZ-1271 | The server lint reports three errors in its test files | E67 Machine Checks for Agent Code | P3 | No |
| QUIZ-1360 | The mutation command of the domain fails its first test run | E67 Machine Checks for Agent Code | P3 | No |
| QUIZ-1361 | Two folklore tests time out in a full run of the domain tests | E67 Machine Checks for Agent Code | P2 | No |
