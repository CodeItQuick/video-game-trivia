# Units of Work

Upstream: `inception/requirements-analysis/requirements.md`. Answers: `units-generation-questions.md`. Domain Design was skipped, so the Units group requirements, not new components.

| Unit ID | Directory | Kind | Complexity | Deployment |
|---------|-----------|------|------------|------------|
| U1 | u1-lesson-plan | spec | M | Embedded: documents in the repo (`docs/notes/`, `jira.md`) |
| U2 | u2-context-retrieval-lessons | library | XL | Embedded: data in the domain package, shipped through the rebuilt `server/src/domain/dist` |

## U1 u1-lesson-plan

- **Description:** The lesson plan for the 119 Context & Retrieval claims, and the epic that schedules it.
- **Owns:** the plan note in `docs/notes/` (FR1), and the epic with its 3-lesson tickets in `jira.md` (FR2).
- **Delivers:** a plan note where each listed claim sits in exactly one lesson, each lesson has a group and a place in the order, and folklore rows appear only as myths. An epic whose tickets name every plan lesson, with `validate-backlog.mjs` passing.
- **Ends with:** a stop for the person's approval of the plan note (FR2.3).
- **Constraints:** `jira.md` is read only by targeted search and edited only with `maintaining-the-backlog`. No source code changes.

## U2 u2-context-retrieval-lessons

- **Description:** The Context & Retrieval lesson area and every lesson the plan lists.
- **Owns:**
  - `domain/src/lessons/context_retrieval.ts`, and its wiring in `index.ts`, `groups.ts` and all four tiers of `boss-fight.ts` (FR3.1).
  - The literals in `domain/tests/lessons.test.ts` and `server/tests/role-track.test.js` (FR3.2).
  - Every later batch, one ticket branch each in a parallel worktree, merged with a real merge commit (FR4).
  - The fresh agent read for each batch (FR5), and the epic close (FR6).
- **Delivers:** lessons for all 119 claims, a claims script that prints 0, a passing build, test suite and lint, and one report to the person.
- **Constraints:**
  - The first ticket lands on `aws-dlc-workflow` before any batch worktree branches from it (FR3.3).
  - Each lesson follows `writing-a-lesson` as it is today. The format and the games do not change.
  - `server/src/domain/dist` changes only through the domain build.
  - No agent pushes.

## Assumptions & Open Questions

- U2 runs its tickets inside its own Code Generation, so the AI-DLC swarm does not run them. [Q2]
