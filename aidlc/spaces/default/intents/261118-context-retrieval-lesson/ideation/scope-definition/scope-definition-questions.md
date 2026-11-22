# Scope Definition Questions

## Sources

- [desc] Initial description: "I want to build the @jira.md plan for Context & Retrieval Lessons, then code the solution once complete"
- [scope] Workflow-selected scope: `mvp`.

Context from the approved intent statement (`ideation/intent-capture/intent-statement.md`): the reader is a developer who plays the Context & Retrieval branch, and success is that every kept claim has a lesson in a group and a reading order.

Context from the repository: `docs/research/practice/context_retrieval.md` holds 146 claim rows (23 strong, 98 moderate, 3 contested, 21 folklore, 1 unsupported). Its ADR 0003 lines with Prompting and How LLMs Work were settled by QUIZ-487. `claims-without-lesson.mjs context_retrieval` lists 119 claims with no lesson. The bank has six categories: Grounding in Sources, Search & Ranking, Chunking & Document Preparation, Context Selection, Long Context & Placement, and Code & Repository Context.

## Q1. [Product owner] What must the first delivery hold?

A. The whole epic: lessons for all 119 listed claims, in groups and in a reading order
B. A first slice: one category's lessons end to end, then the rest in later tickets of the same epic
C. The plan and the `jira.md` epic only, with the lessons written in a later workflow
D. Not yet defined
X. Other (please specify)

[Answer]: A

## Q2. [Product owner] How do the lessons group?

E53 grouped the How LLMs Work lessons by the bank's six categories.

A. One group for each of the six bank categories, as E53 did
B. Groups that the lesson plan draws, which can differ from the categories
C. No groups: one reading order across all lessons
D. Not yet defined
X. Other (please specify)

[Answer]: A

## Q3. [Product owner] Before the tickets, is there a lesson plan note?

E53 wrote `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`, which lists each lesson, its claims, its myths, its games and the reading order. Each E53 ticket names lessons from that note.

A. Yes: a plan note in `docs/notes/` first, then one epic with tickets that name the lessons of the note, as E53 did
B. No note: the epic and its tickets list the lessons and claims directly
C. Not yet defined
X. Other (please specify)

[Answer]: A

## Q4. [Developer] How many lessons does one ticket hold?

E53 used three lessons in each ticket and commit.

A. Three lessons a ticket, as E53 did
B. One category a ticket
C. One lesson a ticket
D. Not yet defined
X. Other (please specify)

[Answer]: A

## Q5. [Product owner] In what order are the batches written?

A. Reading order: the first batch holds the first lessons that a player reads
B. Strongest evidence first: lessons over `strong` claims before lessons over `moderate` claims
C. Most-asked first: lessons over the claims that the most questions cite
D. Not yet defined
X. Other (please specify)

[Answer]: A

## Q6. [Product owner] What are the 3 contested rows and the 21 folklore rows in the lessons?

E53 kept contested rows out of every lesson, and used folklore rows as the myth that a lesson corrects.

A. As E53: contested rows stay out, and folklore rows appear only as myths that a lesson corrects
B. Contested rows appear as open questions inside a lesson, and folklore rows as myths
C. Both stay out of the lessons
D. Not yet defined
X. Other (please specify)

[Answer]: A

## Q7. [Quality] What is the pass test for the success metrics?

The intent review asked for a checkable form of "every kept claim has a lesson" and "groups in a reading order".

A. `claims-without-lesson.mjs context_retrieval` prints 0 claims with no lesson, and each lesson has a group and an `order` that `groups.ts` reads
B. A, and a fresh agent read finds no sentence that states more than its ledger row
C. Leave the exact test to requirements analysis
D. Not yet defined
X. Other (please specify)

[Answer]: B

## Q8. [Product owner] Is there a deadline for any part of this work?

A. No deadline
B. The plan and the epic by a date, with the lessons later
C. The whole epic by a date
D. Not yet defined
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
