# Code Generation Plan: u1-lesson-plan

## Summary

- Builds: the Context & Retrieval lesson plan note and its epic with 3-lesson tickets
- Touches: `docs/notes/2026-11-21-context-retrieval-lesson-plan.md` (new), `jira.md` (new epic and tickets), `NOW.md`
- Tests: no test files, because U1 changes no code; two script checks (`validate-backlog.mjs`, and the plan ids against `claims-without-lesson.mjs`)

Upstream: `inception/units-generation/unit-of-work.md` (U1), `inception/requirements-analysis/requirements.md` (FR1, FR2). The Testing Contract is test-after. U1 holds none of its testable layers (data model, data access, business logic, API, frontend), so the layer steps do not apply.

## Steps

- [x] **Step 1. Load the skills.** Load `writing-a-lesson` (its plan-note rules and the E53 batch rules) and `maintaining-the-backlog`. (FR1, FR2.2)
- [x] **Step 2. Read the inputs.** Run `node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs context_retrieval` for the 119 claim ids. Read the ledger `docs/research/practice/context_retrieval.md` rows for those ids and its folklore rows. Read `domain/src/context_retrieval_questions/` categories for the six group names. Read `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md` as the format precedent. (FR1)
- [x] **Step 3. Write the plan note** at `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. For each lesson: its id, title, group, order, claim ids, the folklore rows it corrects as myths, and its games. Each of the 119 ids appears in exactly one lesson. Each lesson sits in one of the six groups. Folklore rows appear only as myths. The 3 contested rows, the unsupported row, `-145` and `-146` appear in no lesson. (FR1.1 to FR1.4)
- [x] **Step 4. Check the plan ids.** Compare the claim ids in the plan note with the claims script output: every listed id once, and no other id. Report any difference and fix the plan. (FR1.2)
- [x] **Step 5. File the epic.** With `maintaining-the-backlog`, add the next free epic number and one ticket per 3-lesson batch, in reading order, in the format of QUIZ-753 to QUIZ-756. The first ticket also carries the area opening (FR3.1 to FR3.3). Each ticket names its lessons from the plan note. Append to `jira.md`; never insert into the middle of an existing epic. (FR2.1)
- [x] **Step 6. Run the backlog validator.** `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs` exits 0. (FR2.2)
- [x] **Step 7. Update `NOW.md`.** Point **Next** at the new epic and its plan note, in ten lines or fewer. (team practice)
- [x] **Step 8. Run the project checks.** The tests, the domain build and `npm run lint:domain`, in that order. U1 changes no code, so they confirm that nothing broke. (NFR1)
- [x] **Step 9. Commit.** One `. d` commit for the plan note, and one `. d` commit for the epic and `NOW.md`. No push. (NFR3, NFR4)
- [x] **Step 10. Stop for the person.** Report the plan note path, the lesson and ticket counts, and wait for the person to approve the plan note before U2 starts. (FR2.3)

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
