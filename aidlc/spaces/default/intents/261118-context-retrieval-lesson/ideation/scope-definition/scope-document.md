# Scope Document: Context & Retrieval Lessons

Upstream: `ideation/intent-capture/intent-statement.md` (approved 2026-11-18). Answers: `scope-definition-questions.md`.

## Goal

A developer who plays the Context & Retrieval branch can read a lesson before a sitting, and each question on a lesson claim links to its lesson (intent statement).

## In Scope

- A lesson plan note in `docs/notes/` that lists each lesson, its claims, its myths, its games, its group and the reading order. [Q3]
- One epic in `jira.md` with one ticket for each batch of three lessons. Each ticket names its lessons from the plan note. [Q3] [Q4]
- Lessons for all 119 claims that `claims-without-lesson.mjs context_retrieval` lists today. [Q1]
- Six lesson groups, one for each bank category: Grounding in Sources, Search & Ranking, Chunking & Document Preparation, Context Selection, Long Context & Placement, and Code & Repository Context. [Q2]
- A reading order inside and across the groups. The batches are written in that order. [Q5]
- Folklore rows appear only as the myth that a lesson corrects. [Q6]
- A new area file `domain/src/lessons/context_retrieval.ts`, wired into `index.ts`, `groups.ts` and `boss-fight.ts`, as QUIZ-753 did for How LLMs Work.

## Out of Scope

- The 3 contested rows. They appear in no lesson. [Q6]
- The 1 unsupported row, and the rows `-145` and `-146`, which the claims script does not list.
- Changes to the lesson format or the lesson games. The lessons use what `writing-a-lesson` writes today.
- Changes to the question bank or the ledger, except where `writing-a-lesson` records a gap that a run finds.

## Pass Test

The epic is done when all three are true: [Q7]

1. `claims-without-lesson.mjs context_retrieval` prints 0 claims with no lesson.
2. Each lesson has a group and an `order` that `groups.ts` reads.
3. A fresh agent read finds no sentence that states more than its ledger row.

## Decisions and Reporting

- The user decides the plan. A fresh agent read against the ledger rows is enough before a batch is marked done. (intent statement)
- Progress is reported only at the end of the epic. (intent statement)
- There is no deadline. [Q8]

## Assumptions & Open Questions

- The lesson count and the ticket count are set by the plan note. E53 averaged about 3.5 claims a lesson, so this epic can hold about 34 lessons in about 12 tickets. [assumption]
