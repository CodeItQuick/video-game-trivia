# Requirements Analysis Questions: Vibe Coding Lessons

Context: the Vibe Coding bank holds 400 questions in five categories on an L4
ledger (`docs/research/practice/vibe_coding.md`). The claims script lists 84
claims with no lesson, and the area has no lesson file. E54 Context &
Retrieval Lessons is the template: one plan note, one epic, one ticket per
batch of about three lessons. The next free ticket id is QUIZ-783.

## Q1. [Product owner] What must this workflow deliver?

You asked to build the epic and to build out `jira.md` at the same time. The
answer decides whether Code Generation writes lesson text or only the plan.

A. The epic, its batch tickets in `jira.md` and the lesson plan note in `docs/notes/`. The lessons are written later, ticket by ticket.
B. The epic, the tickets, the plan note, and every lesson in the epic, batch by batch, in this workflow.
C. The epic, the tickets, the plan note, and the first batch only, which opens the `vibe_coding` area.
X. Other (please specify)

[Answer]: B

## Q2. [Product owner] Which claims go into lessons?

E54 put every listed claim into a lesson and made each folklore row the myth of
one lesson. The Vibe Coding ledger has 84 listed claims and about 22 folklore
rows.

A. All 84 listed claims, with each folklore row the myth of one lesson, as E54 did.
B. All 84 listed claims, and folklore rows only where a lesson needs a myth.
C. A first slice: one category of lessons now, the rest in a later epic.
X. Other (please specify)

[Answer]: A

## Q3. [Developer] Which branch collects the work?

The team rule says that the work of an intent collects on one working branch,
which merges into `main` through one pull request. You are on
`more-lessons-available` now.

A. `more-lessons-available`, the branch you are on.
B. A new branch, `vibe-coding-lessons`, cut from `more-lessons-available`.
C. `aws-dlc-workflow`, the branch E54 used.
X. Other (please specify)

[Answer]: A

## Q4. [Developer] How do the batch tickets run?

E54 ran the first batch on the working branch, then each later batch in its own
git worktree on a ticket branch, merged with a real merge commit.

A. As E54: the first batch opens the area, then parallel worktrees, one per ticket.
B. One batch after another on the working branch, with no worktrees.
X. Other (please specify)

[Answer]: A
