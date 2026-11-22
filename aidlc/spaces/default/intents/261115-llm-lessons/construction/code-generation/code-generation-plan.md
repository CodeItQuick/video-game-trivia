# Code Generation Plan — How LLMs Work Lessons (plan, backlog, batch 1)

## Summary

- Builds: the How LLMs Work lesson plan note, epic E53 with its tickets, the `llm_fundamentals` lesson area and its first batch of three lessons
- Touches: `docs/notes/`, `jira.md`, `NOW.md`, `domain/src/lessons/` (new `llm_fundamentals.ts`, `index.ts`, `groups.ts`, `boss-fight.ts`), `domain/tests/lessons.test.ts`, `server/tests/lessons.test.js`, `server/tests/role-track.test.js`, `.claude/skills/writing-a-lesson/`
- Tests: 6 new domain unit tests for the new area, plus the updated count literals; the existing suites stay green

Sources: `inception/requirements-analysis/requirements.md`, the code knowledge base at `aidlc/spaces/default/codekb/trivia-dota-2/`, and the E52 pattern in `jira.md`. This work has no user stories, so each step maps to the requirement it implements.

No data-model element is added. Lessons are typed static data, and the `Lesson` type does not change.

## Steps

- [x] **Step 1 — Verify the test runners (test-after baseline).** Run the commands in `unit-test-instructions.md` before any edit, and record the pass and fail counts. Maps to: NFR2.
- [x] **Step 2 — List the candidate claims.** Run `npm run build` in `domain/`, then `node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs llm_fundamentals`. Read `docs/research/practice/llm_fundamentals.md`, and the neighbouring ledgers for ADR 0003 overlaps. Maps to: FR1.2.
- [x] **Step 3 — Write the plan note** `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`, in the shape of `docs/notes/2026-11-13-llm-evaluation-lesson-plan.md`: each lesson with title, claim ids, myth, games and group; an Excluded list with reasons (contested `-37` and `-64`, the five retired rows, and any ADR 0003 duplicate); the reading order under the six `LLM_FUNDAMENTALS_CATEGORIES` groups; the rows that name no model; the risks; batches of three, with the batch that opens the area first. Maps to: FR1.1, FR1.3, FR1.4, FR1.5, FR1.6.
- [x] **Step 4 — Write the backlog entries.** Load the `maintaining-the-backlog` skill. Add epic E53 — How LLMs Work Lessons to `jira.md`, in the E52 shape, with one ticket a batch from QUIZ-753, each with the E52 acceptance criteria and a `! C` commit line. File the next free ticket for the wrong domain build path in the project and server `CLAUDE.md` files (`server/src/dist` against the real `server/src/domain/dist`). Add both to the summary table. Run `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs`. Maps to: FR2.1, FR2.2, FR2.3, FR2.4.
- [x] **Step 5 — Add the area (business logic).** Create `domain/src/lessons/llm_fundamentals.ts` with a marked batch section and an exported batch array. Spread it into `allLessons` in `domain/src/lessons/index.ts`. Add an `llm_fundamentals` entry to `lessonGroups` in `domain/src/lessons/groups.ts` with a typed helper over `LLMFundamentalsCategory`. Add the four `llm_fundamentals` tiers to `lessonBanks` in `domain/src/lessons/boss-fight.ts`. Check that `areaOf` of the `llm-fundamentals` branch gives `llm_fundamentals`. Maps to: FR3.1, FR3.2, FR3.3, FR3.5.
- [x] **Step 6 — Write the three lessons of batch 1.** Follow `writing-a-lesson` steps 2 to 7 for the three lessons that the plan names first: one mechanism a lesson, each claim row and boundary read before the text, the model generation or year kept in each sentence, `findings` and an `order`, no figure shown before the guess game that asks for it. Log each decision and each moved claim in the plan, and update the plan table to match. Maps to: FR4.1, FR4.2, FR4.3, FR4.4, NFR4.
- [x] **Step 7 — Write and run the area tests (test-after).** In `domain/tests/lessons.test.ts`, add the tests that `unit-test-instructions.md` lists. Update the lesson count literals in `domain/tests/lessons.test.ts`, `server/tests/lessons.test.js` and `server/tests/role-track.test.js`. Run the unit-scoped commands. Maps to: FR1.3, FR3.1, FR3.2, FR3.3, FR3.4, FR3.5, FR4.5.
- [x] **Step 8 — Build, lint and look at the pages.** Run `npm run build` in `domain/` (it runs the lesson check), `npm run lint:domain`, and the frontend type build. Open each new lesson at desktop width and at 375 px, and check that no page scrolls sideways. Maps to: NFR1, NFR2, NFR3, FR4.5.
- [x] **Step 9 — Carry the gaps into the skill.** Load `anthropic-skills:skill-creator`, then add each gap that this batch found to `.claude/skills/writing-a-lesson/` (a decision-log entry, and a rule when one is needed). If the batch found no gap, write that in `code-summary.md`. Maps to: FR4.6.
- [x] **Step 10 — Point `NOW.md` at E53 and stop for the read.** Change the **Next** line of `NOW.md` to name E53 and its first ticket. Do not mark the batch ticket done: the user reads the batch first. Maps to: FR5.1, FR5.2.

- [x] **Step 11 — Fix the stale staged-entry e2e test (QUIZ-764, loop-back 1).** In `e2e/motion.spec.ts`, the test "the results screen enters in three staged chunks" expects three `.enter-step` delays. QUIZ-623 put the right-answers line in the first block on purpose, so a multiple-choice results screen has four: `0s`, `0s`, `0.08s`, `0.16s`. Change the expected list to those four delays, keep the reduced-motion half, and change no file under `frontend/src`. Load the `writing-tests` skill first. Run `npx playwright test e2e/motion.spec.ts`. Mark QUIZ-764 done in `jira.md` (heading and table) with a `**Shipped:**` line, and run `validate-backlog.mjs`. Maps to: NFR2.

## Out of plan

- Batches 2 and later run from their own tickets.
- No commit: the person asks for commits.
- The ticket's `**Shipped:**` line waits for the user read (FR5.2).

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "org",
  "ordering": "implement each applicable testable layer, then write and run that layer's tests.",
  "scope": "express",
  "test_strategy": "minimal",
  "project_type": "brownfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    }
  ],
  "obligations": {
    "strategy": "minimal",
    "strategy_volume": [
      "One verifiable test per requirement at the narrowest effective level.",
      "At least one happy-path unit test per component.",
      "Unit tests are the default; a bugfix/security scope floor may require an integration or E2E regression when that is the narrowest level that reproduces the defect."
    ],
    "scope_floor": [
      "Keep the existing test suite green.",
      "This scope adds no extra new-test floor beyond the selected test strategy."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Verify the existing test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Verify the existing test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:93cc30bfac56d027325cddc54558e948a7b3c5795d8b95fdf54be9cef18eb687",
  "contract_sha256": "sha256:55ed9576f1182de0615d887392d7d201fa1b6dc3599767f7260b15939c91944b"
}
```
