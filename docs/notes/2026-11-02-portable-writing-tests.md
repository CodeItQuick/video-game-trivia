# Making `writing-tests` portable

2026-11-02. An inventory of what ties `.claude/skills/writing-tests/` to this
repository, and a plan to remove it. The target is other JavaScript
codebases that share nothing else with this one.

## Inventory

A scratch scanner counted repository references in the skill's 24 files
(4,650 lines).

| Category | Count | Where |
|---|---|---|
| JS stack names (Vitest, Playwright, chai, jsdom) | 164 | validator, CLI cases, `SKILL.md` |
| Domain words (quiz, questioner, bank, MMR, tier, track) | 143 | 81 in CLI fixtures, 38 in `SKILL.md` |
| Repository paths (`domain/`, `server/`, `frontend/`, `e2e/`) | 69 | 29 in `SKILL.md`, 36 in references |
| Ledger claim ids and `docs/research` | 66 | 35 in `SKILL.md`, 10 in the validator |
| Dated baselines (`2026-…`) | 42 | |
| Ticket ids (`QUIZ-…`) | 33 | |
| Commit hashes | 26 | references only |
| Sibling skills | 15 | 12 in `SKILL.md` |
| Repository docs (`CONTEXT.md`, `docs/backlog/`) | 3 | `SKILL.md` |

The counts mix two kinds of ties.

**Ties that break the skill elsewhere.** These must change.

1. `scripts/validate-tests.mjs:28` hard-codes the test roots
   `['domain/tests', 'frontend/test', 'server/tests', 'e2e']`. In another
   repository, a bare run scans nothing.
2. The 24 ledger claims that `SKILL.md` and the validator cite live in
   `docs/research/practice/software_testing.md`. Elsewhere, every
   "software_testing-97 (strong)" points at nothing, and the Invariants lose
   their evidence.
3. The validator's regexes know Vitest (`vi.`), Playwright and chai. A
   codebase on Jest (`jest.useFakeTimers`) or Mocha slips past every check
   that names `vi.`.
4. "Where helpers live" and "Running one file" in `SKILL.md` give this
   repository's folders and commands. The note that the server tests load
   `server/src/domain/dist` is true only here.
5. The seam with `adding-a-quiz`, and the pointers to `CONTEXT.md` and
   `docs/backlog/`, name files that do not exist elsewhere.

**Ties that only mislead.** The skill still works, but the reader cannot
check the claim.

6. Examples and baselines: `requeue.test.js:77`, the 2026-08-29 count of 68,
   `HOST`, `escapeForRegExp`, `STARTING_MMR`.
7. The provenance in the 10 heuristic files: "Found by" cites QUIZ tickets,
   commits and repository lines. The Rule and "Apply it" fields are already
   general.
8. Comments in the validator that cite tickets and dates.

**Ties that are harmless.** Leave them.

9. Domain words inside the CLI fixtures. Each fixture is a self-contained
   string, so `'scores every answer'` reads as an example anywhere.
10. The `support/` folder convention. It is a rule of the skill, not a fact
    about this repository.

## Plan

**One core, one overlay.** Two full copies drift, and the skill's own
invariant forbids a copy that must change together (code_quality-48).

- **Core** (portable): rules, invariants, shapes, the validator, its tests,
  the heuristic questions, and the bundled evidence.
- **Overlay** (this repository): baselines, the helper table, the run
  commands, the seams with local skills, and the "Found by" provenance.

Steps, each one commit:

1. **Validator roots.** Default to every `*.test.*` and `*.spec.*` file
   under the working directory, without `node_modules`, `dist` and
   `coverage`. Read the roots from a config file if one exists. This
   repository's roots go in its config. Add CLI cases for both.
2. **Evidence.** A script copies the 24 cited rows (claim, grade, boundary,
   sources) and their bibliography entries into
   `references/evidence.md`. It drops the `Questions` column, which keys this
   repository's quiz banks. A check fails if `SKILL.md` cites a claim that is
   not in `evidence.md`.
3. **Overlay.** Move baselines, the helper table, the run commands, the
   `dist` note and the `adding-a-quiz` seam into a project file. The core
   `SKILL.md` says: read the project file first if it exists.
4. **Examples.** Rewrite each repository example in `SKILL.md` as a
   self-contained snippet that keeps its lesson.
5. **Heuristics.** Keep Rule, "Apply it", "Backed in code", Evidence and
   "Why no script" in the core. Move each "Found by" entry, with its
   tickets and commits, to the overlay. The core keeps a one-line
   description of the defect.
6. **Validator comments.** Drop ticket ids and dates. Keep claim ids, which
   now resolve in `evidence.md`.
7. **Test runners.** Only if a target uses Jest or Mocha: map
   `vi.useFakeTimers`, `vi.spyOn` and `vi.stubEnv` to their equivalents.
8. **Proof.** Run the core on one other codebase with no overlay. Every
   question that it cannot answer is a gap.

A check script measures the result: the count of the tie-breaking
categories (paths, tickets, commits, repository docs, local skills) in the
core must be 0.

## Then the extraction skill

Steps 1 to 8 become a skill for making any repository skill portable. By
the house rule in `writing-process-skills`, a skill from one run is a draft.
Its second run can be `verifying-tests` or `writing-test-heuristics`.

## Decisions

- The core lives in `$HOME/.claude/skills`, which is its own git repository.
- The target runners are Vitest, Jest, Mocha with chai, and Playwright. So
  step 7 ran.
- `writing-test-heuristics` travels with the core. Its project facts (the
  backlog, the ledger, the test folders, the skill validator) are in
  `.claude/writing-tests/project.md`.

## Status

Steps 1 to 8 are done, and the core moved to `$HOME/.claude/skills`. The
tie-breaking count in the core is 0.

Step 8 ran read-only on `cacheing-strategies` (Jest 30, CommonJS, no overlay).
The validator found all 31 test files, read the Jest forms, and reported 194
hits. A sample of each failure section showed no false hit from Jest syntax.
A fresh subagent then followed `SKILL.md` on one file. The gaps are in the
prose, not the scripts, and QUIZ-532 holds them.

One gap is known. The validator does not read a sinon sandbox as a setup, and
its leak message still says "afterEach or afterAll".
