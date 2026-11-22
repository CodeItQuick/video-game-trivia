# Code Generation Plan: u2-context-retrieval-lessons

## Summary

- Builds: the Context & Retrieval lesson area and its 37 lessons, in 13 batches (QUIZ-766 to QUIZ-778), then the E54 close
- Touches: `domain/src/lessons/context_retrieval.ts` (new), `index.ts`, `groups.ts`, `boss-fight.ts`, `domain/tests/lessons.test.ts`, `server/tests/role-track.test.js`, `server/src/domain/dist/`, `jira.md`, `NOW.md`
- Tests: the existing lesson suites, with their literals updated for each batch; `check-lessons.mjs` in the domain build; a fresh agent read for each batch

Upstream: `inception/units-generation/unit-of-work.md` (U2), `inception/requirements-analysis/requirements.md` (FR3 to FR6), `inception/delivery-planning/bolt-plan.md` (Bolt 2), and the approved plan note `docs/notes/2026-11-21-context-retrieval-lesson-plan.md` (approved by the person on 2026-11-21). The Testing Contract is test-after: each step writes the lesson data, then updates and runs that layer's tests. The only testable layer is the data model (the lesson data). U2 has no data access, business logic, API or frontend change.

## Steps

- [x] **Step 1. Verify the test runner.** Run the unit-scoped commands in `unit-test-instructions.md` on the unchanged tree, and record the line coverage of `npm --prefix domain run coverage` as the baseline. (NFR1, NFR2)
- [x] **Step 2. Open the area (QUIZ-766, setup commit).** On `aws-dlc-workflow`, load `writing-a-lesson` and `writing-tests`, then do the six area-opening steps of the plan note: add `domain/src/lessons/context_retrieval.ts` with `area: 'context_retrieval'`, import it in `index.ts`, add the `context_retrieval` entry to `lessonGroups` in `groups.ts` from `CONTEXT_RETRIEVAL_CATEGORIES`, add the four tiers to `lessonBanks` in `boss-fight.ts`, and update `server/tests/role-track.test.js` and `domain/tests/lessons.test.ts`. (FR3.1, FR3.2)
- [x] **Step 3. Write batch 1 (QUIZ-766, lessons 1 to 3).** Follow `writing-a-lesson` from step 1 to step 9 against the plan note rows. Then update the lesson literals, run the unit-scoped tests, rebuild `server/src/domain/dist`, and run the verification command. (FR3.1, FR4.2, FR4.3, FR4.4)
- [x] **Step 4. Read batch 1.** A fresh agent reads the batch against its ledger rows. If it finds an overclaim, fix the sentence and run one more read. If that read still finds one, stop and report. Commit batch 1 as `! C`, and mark QUIZ-766 done with its `Shipped:` note. QUIZ-766 lands on `aws-dlc-workflow` before any batch worktree branches. (FR3.3, FR5.1 to FR5.3)
- [x] **Step 5. Write batches 2 to 13 in parallel worktrees.** One git worktree and one agent per ticket, on `quiz-<n>-context-retrieval`, each branched from `aws-dlc-workflow` after QUIZ-766. Each agent follows `writing-a-lesson` from step 1 to step 9, updates the lesson literals for its batch (a batch that opens a group also grows the group-title and boss-count literals), runs the unit-scoped tests, rebuilds `server/src/domain/dist`, and commits as `! C`. Each batch gets its own fresh agent read, with one fix and one more read. (FR4.1 to FR4.4, FR5.1 to FR5.3)
- [x] **Step 6. Merge each batch as soon as it is done.** Merge into `aws-dlc-workflow` with a real merge commit (`! m Merge QUIZ-<n> ...`). Resolve conflicts in `context_retrieval.ts`, `groups.ts` and the test literals by keeping both sides in plan order. Run the domain build again so the merge result carries the rebuilt dist, then run the claims script and the unit-scoped tests. Mark the ticket done with its `Shipped:` note. (FR4.1, FR4.4)
- [x] **Step 7. Run the pass test (QUIZ-778 close).** `claims-without-lesson.mjs context_retrieval` prints 0, each of the 37 lessons has a group and an `order` that `groups.ts` reads, and a fresh agent read of the whole area finds no overclaim. Run the full verification command and the coverage report against the Step 1 baseline. (FR6.1, NFR1, NFR2)
- [x] **Step 8. Run `adversarial-pr-review`** on the E54 diff from its merge base. Fix, file or hand to the person each surviving finding. (FR6.2)
- [x] **Step 9. Close the epic.** Mark E54 done in `jira.md`, update `NOW.md`, and run `validate-backlog.mjs`, in one `. d` commit. No push. (FR6.3, NFR3, NFR4)
- [x] **Step 10. Report.** One report to the person: the claims script result, the lesson and ticket counts, the read results, and the review results. (FR6.4)

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "team",
  "ordering": "We write the production code or lesson content for a step, then update and run that layer's tests.",
  "scope": "mvp",
  "test_strategy": "standard",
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
    "strategy": "standard",
    "strategy_volume": [
      "Five to eight tests per component.",
      "Unit tests plus integration tests for key boundaries.",
      "Add E2E, performance, or security tests when requirements demand them."
    ],
    "scope_floor": [
      "Meet an 80% line-coverage floor.",
      "Run the selected tests in CI before merge."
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
  "input_sha256": "sha256:3c6df5c963815ff74edea0819e3f4aecf08af55a29b125c65684eb2ee46db87b",
  "contract_sha256": "sha256:38504be686faa7f5829cc79ce35f86d98a8b55520460b7649a7f6ae0a43eef57"
}
```
