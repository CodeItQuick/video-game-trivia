# Unit Test Instructions: u1-lesson-plan

## Test Framework

U1 writes documents only (a plan note in `docs/notes/` and an epic in `jira.md`), so it has no unit test files. Its checks are two existing scripts.

## How to Run This Unit's Checks

1. The backlog validator, which checks the new epic and tickets:

   ```
   node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs
   ```

   Pass: exit 0.

2. The claim list that the plan note must cover:

   ```
   node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs context_retrieval
   ```

   Pass: every id it prints appears exactly once in `docs/notes/2026-11-21-context-retrieval-lesson-plan.md`, and the plan names no other claim id.

## Expected Coverage Targets

None for this Unit: it adds no source code. Line coverage is measured by Build and Test on the full suite, and must not go down from its value before the epic.

## Mocking and Stubbing

None.

## Test Data

The ledger `docs/research/practice/context_retrieval.md` is the source of the claim ids. The checks read it and do not change it.
