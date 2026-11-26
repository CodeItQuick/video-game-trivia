# Code Generation Plan: Reviewing AI-Generated Code Lessons

## Summary

- Builds: the lesson plan note, the E59 epic and its batch tickets in `jira.md`, the `ai_code_review` lesson area and a lesson for each of its 97 listed claims, then the E59 close
- Touches: `docs/notes/2026-11-25-ai-code-review-lesson-plan.md` (new), `jira.md`, `NOW.md`, `domain/src/lessons/ai_code_review.ts` (new), `index.ts`, `groups.ts`, `boss-fight.ts`, `domain/tests/lessons.test.ts`, `server/tests/role-track.test.js`, the frontend lesson-steps snapshot, `server/src/domain/dist/`
- Tests: the existing lesson suites, with their literals updated for each batch; `check-lessons.mjs` in the domain build; the claims script; a fresh agent read for each batch

Upstream: `inception/requirements-analysis/requirements.md` (FR1 to FR6, NFR1 to NFR4) and the code knowledge base `aidlc/spaces/default/codekb/trivia-dota-2/`. E58 in `jira.md` and `docs/notes/2026-11-24-ai-workflow-lesson-plan.md` are the templates. The Testing Contract is test-after: each step writes the lesson data or the backlog text, then updates and runs that layer's tests. The only testable layer is the data model (the lesson data). This work has no data access, business logic, API or frontend change. The working branch is `more-lessons-available`.

## Steps

- [x] **Step 1. Verify the test runner.** Run the commands in `unit-test-instructions.md` on the unchanged tree. Record the line coverage of `npm --prefix domain run coverage` as the baseline, and record that the claims script lists 97 `ai_code_review` claims. (NFR3)
- [x] **Step 2. Write the plan note.** Load `writing-a-lesson`. Read every row of `docs/research/practice/ai_code_review.md` and the six categories in `domain/src/ai_code_review_questions/ai-code-review-categories.ts`. Write `docs/notes/2026-11-25-ai-code-review-lesson-plan.md` in the shape of the E58 plan note: one row a lesson with its claims, its myth, its games, its group and its `order`; each of the 97 listed claims in exactly one lesson; each of the 13 folklore rows the myth of exactly one lesson; the count of questions that the lesson claims key, 5 or more for each lesson; the batches of about three lessons, the first named as the area opener; the area-opening steps; the links between lessons; the risks, including the model generation of each claim, student studies, the 7 contested rows and the retired row, the ADR 0003 overlaps with `security`, `code_quality`, `prompting` and `ai_workflow`, `ai_code_review-10` against `llm_fundamentals-32`, the thin claims `-22` and `-33`, and the stale counts in the ledger Open gaps. Commit as `. s`. (FR1.1 to FR1.5)
- [x] **Step 3. File the epic and the tickets.** Load `maintaining-the-backlog`. Add `E59 — Reviewing AI-Generated Code Lessons` after E58 in `jira.md`, in E58's shape, with the measure, the rules, how the batches run, the close, the open decisions and the value. Add one ticket a batch from QUIZ-844 on, in the E58 ticket shape, with every later batch ticket depending on the first, and one ticket for the stale Open gaps counts. Add the E59 row to the Epics table and one summary row a ticket. Point `NOW.md` at E59. Run `validate-backlog.mjs`. Commit as `. p`. (FR2.1 to FR2.5)
- [x] **Step 4. Open the area (first ticket, setup commit).** On `more-lessons-available`, load `writing-tests`, then do the area-opening steps of the plan note: add `domain/src/lessons/ai_code_review.ts` with `area: 'ai_code_review'` and a header that names E59 and the plan note, import it in `index.ts`, add the `ai_code_review` entry to `lessonGroups` in `groups.ts` from `AI_CODE_REVIEW_CATEGORIES`, add the four tiers to `lessonBanks` in `boss-fight.ts`, and update `server/tests/role-track.test.js` and `domain/tests/lessons.test.ts`. Check that `areaOf('ai-code-review')` gives `ai_code_review`. (FR3.1 to FR3.4)
- [x] **Step 5. Write batch 1 (first ticket).** Follow `writing-a-lesson` from step 1 to step 9 against the plan note rows. Then update the lesson literals, run the unit-scoped tests, rebuild `server/src/domain/dist`, and run the verification command. (FR4.1 to FR4.4, NFR1, NFR2, NFR4)
- [x] **Step 6. Read batch 1.** A fresh agent reads the batch against its ledger rows. If it finds an overclaim, fix the sentence and run one more read. If that read still finds one, stop and report. Commit batch 1 as `! C`. The first ticket lands on `more-lessons-available` before any batch worktree branches. (FR4.2, FR5.1, FR5.3, FR5.4)
- [ ] **Step 7. Write the later batches in parallel worktrees.** One git worktree and one agent per ticket, on `quiz-<n>-ai-code-review`, each branched from the tip of `more-lessons-available` after the first ticket. Each agent checks its base commit before any edit, follows `writing-a-lesson` from step 1 to step 9, updates the lesson literals for its batch (a batch that opens a group also grows the group-title and boss-count literals), runs the unit-scoped tests, rebuilds `server/src/domain/dist`, and commits as `! C`. Each batch gets its own fresh agent read, with one fix and one more read. (FR4.1 to FR4.4, FR5.2 to FR5.4, NFR1, NFR2, NFR4)
- [ ] **Step 8. Merge each batch in plan order.** Merge into `more-lessons-available` with a real merge commit (`! m Merge QUIZ-<n> ...`). Resolve conflicts in `ai_code_review.ts`, `groups.ts`, `index.ts` and the test literals by keeping both sides in plan order: the merge keeps the HEAD file and appends the batch's own section, and adds the `seeLessonId` link from the last lesson of HEAD to the first lesson of the batch. Run the domain build again so that the merge result carries the rebuilt dist, then run the claims script and the unit-scoped tests. (FR4.4, FR5.2, FR5.3)
- [ ] **Step 9. Run the pass test (last ticket close).** `claims-without-lesson.mjs ai_code_review` prints 0, each lesson has a group and an `order` that `groups.ts` reads, each lesson draws at 1280 px and 375 px with no sideways scroll, and a fresh agent read of the whole area finds no overclaim. Run `npm test`, `npm run build` in `domain/` and `npm run lint:domain`, and the coverage report against the Step 1 baseline. (FR4.5, FR6.1, NFR2, NFR3)
- [ ] **Step 10. Run `adversarial-pr-review`** on the E59 diff from its merge base. Fix, file or hand to the person each surviving finding. (FR6.1)
- [ ] **Step 11. Close the epic.** After the person reads the lessons, mark the tickets and E59 done in `jira.md`, update `NOW.md`, and run `validate-backlog.mjs`, in one `. d` commit. No push. (FR6.2, FR6.3)

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "team",
  "ordering": "We write the production code or lesson content for a step, then update and run that layer's tests.",
  "scope": "express",
  "test_strategy": "minimal",
  "project_type": "brownfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    },
    {
      "layer": "team",
      "text": "- **Methodology**: test-after\n- **Methodology evidence**: The root `CLAUDE.md` says \"Write tests after the production code is written\" for feature work. The org default is also test-after. The git history shows no test-first commits for lesson batches. Lesson content is checked by the domain build (`scripts/check-lessons.mjs`), not by a test that is written first.\n- **Ordering**: We write the production code or lesson content for a step, then update and run that layer's tests.\n- After each task, we run the tests, the TypeScript build and the linter, in that order (root `CLAUDE.md`, rule 4). The linter is `npm run lint:domain` from the root.\n- Test runner: Vitest in `domain/`, `server/` and `frontend/`. Playwright (Chromium only) for `e2e/`. Root `npm test` runs all four.\n- A new lesson area must update the literals in `domain/tests/lessons.test.ts` (the ordered id list and a per-area block) and the per-branch count in `server/tests/role-track.test.js`.\n- Before we edit a test file, we load `writing-tests`. Before we change a module and trust its suite, we load `verifying-tests`.\n- We have no CI and no fixed coverage floor. The coverage report runs before a merge, and line coverage must not go down. The org 80% line floor and the CI-before-merge rule do not apply to this team.\n- We fix linter errors and leave warnings. We run one fix cycle for tests and one for lint, then report and stop."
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
  "input_sha256": "sha256:c8be3e7575bb3594a17d64f0ae3e46e2a9976aac75d52d0593a18a59afb4dc82",
  "contract_sha256": "sha256:403bda80225ef01ac16e50f31946bb52c79f504f44ae0d8fcae5c0cacf7f972a"
}
```
