# Bolt Plan

A Bolt is one build pass over a piece of the work that ends in something that runs. This plan has two Bolts, run in series. Neither Bolt is a walking skeleton (a thin first slice that proves the parts connect), because the lesson system already runs end to end (`team-practices.md`).

Upstream: `inception/units-generation/unit-of-work.md`, `unit-of-work-dependency.md`, `inception/requirements-analysis/requirements.md`. Answers: `delivery-planning-questions.md`.

## Bolt 1: the lesson plan

- **Units:** U1 `u1-lesson-plan`.
- **Definition of Done:**
  - The plan note in `docs/notes/` puts each of the 119 listed claims in exactly one lesson, and gives each lesson a group and a place in the order (FR1).
  - The epic in `jira.md` names every plan lesson in a 3-lesson ticket, and `validate-backlog.mjs` exits 0 (FR2.1, FR2.2).
  - The work stops, and the person approves the plan note (FR2.3).
- **Confidence hypothesis:** the 119 claims fit about 34 lessons in six groups without a lesson that mixes two groups.
- **Expected demo:** the plan note and the epic, read by the person.

## Bolt 2: the lessons

- **Units:** U2 `u2-context-retrieval-lessons`.
- **Definition of Done:**
  - The first ticket opens the area and lands on `aws-dlc-workflow` (FR3).
  - A fresh agent reads the first batch before any parallel batch starts. [Q1]
  - Each later batch merges into `aws-dlc-workflow` as soon as it is done, with a real merge commit, and the claims script runs after each merge. [Q1]
  - Each batch passes its fresh agent read, with at most one fix and one more read (FR5).
  - The pass test holds, `adversarial-pr-review` runs, the tickets and the epic are marked done, and `NOW.md` is updated (FR6).
- **Confidence hypothesis:** the first batch read shows whether the `writing-a-lesson` rules stop overclaims for this ledger, before the parallel batches copy the same pattern.
- **Expected demo:** the Context & Retrieval branch lists its lessons in six groups, and the claims script prints 0.

## Assumptions & Open Questions

- The ticket count inside Bolt 2 comes from the plan note, about 12 tickets. [assumption]
