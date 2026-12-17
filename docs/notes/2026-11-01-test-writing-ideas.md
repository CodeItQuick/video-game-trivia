# Ideas for `writing-tests` and for test readability

Date: 2026-11-01. Status: Part 1 applied on 2026-11-01 to
`.claude/skills/writing-tests/`. Part 2 is applied to `domain/tests/game.test.ts`
only (`5f8cd1b`), with Example 1. The other files, and Examples 2 and 3, are
not applied. The user stopped the pass there on 2026-11-01.

What changed from the ideas when applied:

- The validator compares bodies only for functions and string constants. A
  pure line count still failed the six `bank` lists, which read the same and
  name different imports. The result is 3 copied helpers, not 21.
- A name in two files with different bodies is now a warning (8 today).
  QUIZ-054 renamed its `mountAndFlush` wrappers correctly: they shared only a
  name, not a body. Idea 2 below misreads that.
- Weak assertions are a counted warning: 66 today.

Sources are the two graded ledgers, `docs/research/practice/software_testing.md`
and `docs/research/practice/code_quality.md`, plus `CONTEXT.md`,
`e2e/README.md`, `docs/backlog/` and the root `CLAUDE.md`. A claim ID with its grade
follows each idea.

## The deferral trigger fired

The skill deferred naming, arrange/act/assert layout and fixture craft on
2026-08-29. The condition was "once the 68 is coming down". The validator
output on 2026-11-01:

| Measure | 2026-08-29 | 2026-11-01 |
|---|---|---|
| Test files scanned | 16 | 80 |
| Control flow inside test bodies | 68 in 7 files | 32 in 14 files |
| Control flow in helpers (warnings) | 11 | 27 in 10 files |
| Helpers defined in two spec files | 8 | 21 |

The body count fell by more than half. Thus the craft topics are open now.
The validator prints "Failures (53)". That figure adds the 32 body hits to the
21 duplicate names under one label (`validate-tests.mjs:214,224`).

## Part 1. Gaps in the skill

Ranked by value.

1. **Replace the stale numbers and references.** These are facts on disk and
   need no doc.
   - `server/tests/app.test.js:137` (SKILL.md:12): the `if` is gone. Lines
     125 to 141 hold the fixed test.
   - `work-style-questioner.test.ts` "alone had 26": it has 0 now (`f04de7a`).
   - `HOST`, `SESSION`, `mountAndFlush`, `mockFetchSuccess`, `startQuiz` and
     `escapeForRegExp`: QUIZ-054 and `6073bed` removed the copies.
   - `e2e/lobby-smoke.spec.ts` (SKILL.md:246): the file is deleted (`54598cc`).
   - A live example for the Overview is `server/tests/requeue.test.js:77`:
     `expect(queued.size).toBe(lastAnswer.correctAnswer === true ? 0 : 1)`.

2. **Compare duplicate helpers by body, not by name.** The name match gives
   false positives: `require` shows in 15 server files, and `bank` shows in 14
   bank tests with a different value each time. A rename also clears it. The
   QUIZ-054 Shipped note says that the wrappers "were renamed, not shared".
   - The skill says "the second copy is the defect" (SKILL.md:114). The ledger
     grades that view as folklore (code_quality-52). code_quality-48 (moderate)
     puts the cost on inconsistent change. Reword the rule: a copy is a
     defect when the two copies must change together.
   - Scope contradicts itself. It defers "fixture duplication" (:89), but
     :114 and the validator already enforce it. Delete that phrase from
     Deferred.

3. **Let an `if` drive inside a test double.** The invariant bans every `if`
   (:101). The Overview says that control flow which drives is fine (:36 to
   :43). `frontend/test/features/gameplay/GamePlay.test.ts:266` holds
   `if (call === 1) await answerHeld` inside a fetch stub. It decides no
   assertion. Add the rule that control flow in a stub drives, and move the
   stub to `frontend/test/support/`. software_testing-59 and -24 (moderate)
   say that smell rules misclassify often, which supports "classify before you
   act".

4. **Back "fix the setup" with a source and a method.** SKILL.md:134 says to
   fix the setup when the condition varies, but does not say how.
   software_testing-101 (moderate): an assertion on a value that the test does
   not control is brittle by construction. software_testing-83 (strong): the
   clock, randomness and the environment make a test non-deterministic.
   Tell the agent to control those three. The repo case is the random draw at
   `requeue.test.js:77`.

5. **Add a path for a new test.** The Process covers review only: measure,
   classify, stop and wait. The rule loads the skill on every test edit, and
   "wait" does not apply to a test that the agent writes now. Add: when you
   write a test, run the validator on that file before the commit, and do not
   stop. software_testing-23 (strong): smells come in with the first commit
   and stay. software_testing-16 (moderate): most flaky tests are flaky from
   the start.

6. **Give one command table per package.** The agent re-decides these on each
   run.

   | Package | Test root | Language | One file |
   |---|---|---|---|
   | domain | `domain/tests` | TS | `cd domain && npx vitest run tests/<file>` |
   | server | `server/tests` | JS | `cd server && npx vitest run tests/<file>` |
   | frontend | `frontend/test` | TS | `cd frontend && npx vitest run --environment jsdom test/<file>` |
   | e2e | `e2e` | TS | `npx playwright test e2e/<file>` |

   - The skill writes `cd server && npm test`. That script is bare `vitest`,
     which watches. The root script adds `-- --run`.
   - The server loads `server/src/domain/dist`. After a domain change, build
     the TypeScript first (root `CLAUDE.md`, rule 7).
   - On red, the root `CLAUDE.md` "Testing Tasks" says to ask the user whether
     the test or the code is wrong. SKILL.md:235 must point there.

7. **Carry the e2e conventions.** `e2e/README.md` "Conventions" says not to
   branch on what is on screen, because `isVisible()` does not wait. That is
   this skill's rule for e2e, and the skill does not cite it. QUIZ-297 found
   the same inline heading compare in `double-click` and `motion`, outside
   `waitForNextQuestion`, with the same flake. software_testing-14 and -15
   (strong): async wait is the main cause of flakiness in JavaScript. Today
   the skill justifies the named-helper rule by readability only.

8. **Put isolation doubles in `support/` first.** `CONTEXT.md:113,119-123`
   defines isolation from a dependency and from another test. Server tests save
   and restore `process.env.DATABASE_URL` by hand (`ORIGINAL_DATABASE_URL` in
   4 files, `UNREACHABLE` in 6). `fakeAuth` exists as 3 copies. The ceiling
   note on software_testing-36 (moderate) says that a wrong double makes every
   test that uses it pass. This idea enters the deferred area.

9. **Admit only the craft rules that the ledger supports.** This idea enters
   the deferred area.
   - Names: software_testing-121, -122, -123 (moderate) and code_quality-23
     (strong) support full words. No claim covers test titles, so a title
     convention is house style. Label it so.
   - Arrange/act/assert: no graded claim. `CONTEXT.md:112` lists AAA as a quiz
     category, which is not evidence. Leave it out, or label it house style.
   - Do not add "one assertion per test". software_testing-97 (strong): the
     assertion count drives fault detection.
   - `writing-process-skills` house rule 1 wants a gate for a countable rule.
     Weak asserts (Part 2, idea 1) are countable. Names are not.

## Part 2. Test readability

Counts exclude the `*-bank.test.ts` files.

1. **Exact asserts where the value is known.** `toBeDefined`, `toBeTruthy` and
   `toBeFalsy`: domain 12, frontend 9, server 6, e2e 1. `.length > 0`: server
   18, domain 9. `typeof` inside an `expect`: 13. Hot spots:
   `server/tests/app.test.js` (lines 23, 59 to 63, 118 to 121, 139 to 141),
   `session-store.test.js`, `domain/tests/mbti-questioner.test.ts:21-95`.
   Support: software_testing-97 (strong) and -100 (moderate: human asserts
   observe less state than they can).

2. **A name that promises more than the test checks.** The e2e test "each
   startable" checks one start button (Example 3). code_quality-92
   (moderate): a mismatch between a name and the code raises cognitive load.

3. **Name the magic numbers, and point at their source.** `game.test.ts` puts
   the meaning of 2000 and 40 to 60 in comments. Also `app.test.js:65-66`,
   `app.test.js:321,336` (99) and `role-track.spec.ts:19` (11).
   `work-style-questioner.test.ts` already does this with `SITTING`, `FACTORS`
   and `WINDOWS`, so it is the model in this repo. software_testing-101
   (moderate).

4. **Delete or merge the duplicate tests.**
   - `game.test.ts:187-204`: two tests, "when randomized" and "when not
     randomized", have the same body.
   - `GamePlay.test.ts:377-386`: three tests for the same `[3500]` payload.
     One `expect(wrapper.emitted('gameOver')).toEqual([[3500]])` covers
     "once, with the final MMR".
   - `Statistics.test.ts:181-198` and `session-store.test.js:71-83` overlap.
   software_testing-21 (strong): smells degrade comprehension.

5. **Find log lines by content, not by position.** `game.test.ts` has 19
   `getMessages()[n]` reads. A new log line moves every index.
   software_testing-22.

6. **State the behavior in the name.** "should …" is the main style in
   `game.test.ts` (28 names) and `mbti-questioner.test.ts` (8). Also "works
   correctly" (`GamePage.test.ts:213`). `RoleTrack.test.ts` and
   `TagMasteryMap.test.ts` are the model. software_testing-24 (moderate) says
   smell rules are too strict, so rename a file when you touch it, and do not
   sweep.

7. **Group a `describe` by behavior.** `game.test.ts:43` "The test environment"
   holds MMR, rotation and display tests. software_testing-119 (moderate).

8. **One behavior per test, not one assert per test.**
   `work-style-questioner.test.ts:~197` checks four unrelated getters.
   `app.test.js:114-124` mixes text, answers and indices. Keep the asserts
   (software_testing-97). Split by behavior (software_testing-84, moderate).

## Before and after

The values in each rewrite were checked against the production code. None of
the rewrites ran.

### Example 1. domain, `domain/tests/game.test.ts:271-286`

```ts
it('should award correct MMR when player answers correctly', () => {
    const consoleWrapper = new ConsoleWrapper();
    const game = new Game(new Questioner(), consoleWrapper);
    game.add("Chet");
    game.askQuestion();
    game.correctAnswer();

    const currentPlayer = game.currentPlayer();
    const startingMmr = 2000;

    // MMR should have increased from 2000
    expect(currentPlayer?.mmr).to.be.greaterThan(startingMmr);
    // Game starts at Junior Developer (easy) - questions range from 40-60 MMR
    expect(currentPlayer?.mmr).to.be.at.least(startingMmr + 40);
    expect(currentPlayer?.mmr).to.be.at.most(startingMmr + 60);
});
```

The first assert follows from the second. The comments carry the meaning of
the numbers.

```ts
const STARTING_MMR = 2000;                 // Player.mmr, domain/src/player.ts:6
const JUNIOR_MMR = { min: 40, max: 60 };   // the mmr values in domain/src/dev_questions/junior_dev.ts

it('adds the MMR of a Junior question, 40 to 60, for a correct answer', () => {
    const game = new Game(new Questioner(), new ConsoleWrapper());
    game.add("Chet");
    game.askQuestion();
    game.correctAnswer();

    const gain = game.currentPlayer()!.mmr - STARTING_MMR;

    expect(gain).to.be.at.least(JUNIOR_MMR.min);
    expect(gain).to.be.at.most(JUNIOR_MMR.max);
});
```

The wrong-answer test at line 288 takes the same change. `deductPenalty`
removes half of the question MMR (`player.ts:34`), so the loss is 20 to 30.

### Example 2. server, `server/tests/session-store.test.js:16-23`

```js
it('stores a session that can be retrieved by id', () => {
    store.create('abc', 'developer');
    const session = store.get('abc');
    expect(session).toBeDefined();
    expect(session.questionerType).toBe('developer');
    expect(session.winner).toBe(false);
    expect(session.correctAnswer).toBeNull();
    expect(typeof session.createdAt).toBe('number');
});
```

`create` returns the object that it stores, `reviews` starts as `[]`, and
`createdAt` is `Date.now()` (`server/src/session-store.js:21-35`).

```js
it('keeps a new session under its id, unscored and not yet won', () => {
    const created = store.create('abc', 'developer');

    expect(store.get('abc')).toBe(created);
    expect(created).toMatchObject({
        questionerType: 'developer', winner: false, correctAnswer: null, reviews: [],
    });
});

it('stamps a new session with the time it was created', () => {
    vi.useFakeTimers().setSystemTime(1_700_000_000_000);   // vi.useRealTimers() in afterEach
    expect(store.create('abc', 'developer').createdAt).toBe(1_700_000_000_000);
});
```

The second test controls the clock (software_testing-83), so it can assert the
exact time and not only its type.

### Example 3. e2e, `e2e/role-track.spec.ts:15-23`

```ts
test('the track draws every branch of the role, each startable', async ({ page }) => {
    await openTrack(page);

    // QUIZ-124 to QUIZ-127 filled the last four branches, so none is unbuilt.
    await expect(page.locator('.branch')).toHaveCount(11);
    await expect(page.locator('.branch--unbuilt')).toHaveCount(0);
    await expect(page.locator('#branch-databases')).not.toContainText('No bank yet');
    await expect(page.locator('#start-branch-databases')).toHaveCount(1);
});
```

The name says "each startable", but the test checks one start button. The 11
is a magic number.

```ts
const backendBranches = trackBranches.filter(branch => branch.trackId === 'backend-developer');

test('the Backend Developer track draws every built branch, each with a start button', async ({ page }) => {
    await openTrack(page);

    await expect(page.locator('.branch')).toHaveCount(backendBranches.length);
    await expect(page.locator('[id^="start-branch-"]')).toHaveCount(backendBranches.length);
    await expect(page.locator('.branch--unbuilt')).toHaveCount(0);
});
```

`trackBranches` comes from `e2e/support/quiz-catalog.ts:163`. It reads
`domain/src/role-track.ts` and skips unbuilt branches, so the count follows the
domain file and the comment is not necessary. The role-test button is
`start-role-test` (`RoleTrack.vue:27`), so the prefix selector does not count
it.

## Found on the way

- `e2e/README.md` is stale. It lists `lobby-smoke.spec.ts` and says "all 16
  tests". No ticket is filed yet.
- `app.test.js:139-141` is the fixed version of the old vacuous test. It still
  asserts `typeof … 'string'` and `length > 0` (Part 2, idea 1).
