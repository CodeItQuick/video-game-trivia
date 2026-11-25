# Requirements Analysis Questions: AI-Assisted Workflow Lessons

Context: the AI-Assisted Workflow bank holds 400 questions in five categories
on an L4 ledger (`docs/research/practice/ai_workflow.md`). The claims script
lists 113 claims with no lesson, and the area has no lesson file. E57 Building
on LLM APIs Lessons is the template: one plan note, one epic, one ticket per
batch of about three lessons. The next free epic id is E58, and the next free
ticket id is QUIZ-828.

## Q1. [Product owner] What must this workflow deliver?

You asked to fill out `jira.md` with the plan and the stories, and then to
execute on it. E55, E56 and E57 wrote every lesson in the workflow.

A. The epic, its batch tickets in `jira.md` and the lesson plan note in `docs/notes/`. The lessons are written later, ticket by ticket.
B. The epic, the tickets, the plan note, and every lesson in the epic, batch by batch, in this workflow, as E55 to E57 did.
C. The epic, the tickets, the plan note, and the first batch only, which opens the `ai_workflow` area.
X. Other (please specify)

[Answer]: B

## Q2. [Product owner] Which claims go into lessons?

E57 put every listed claim into a lesson and made each folklore row that keys
a distractor the myth of one lesson. The AI-Assisted Workflow ledger has 113
listed claims and 9 folklore rows. Task & Setting Fit has no folklore row, so
its lessons have no myth. 52 claims key 3 questions, so the plan pairs thin
claims in one lesson to fill each boss fight of 5.

A. All 113 listed claims, with each folklore row the myth of one lesson, as E57 did.
B. All 113 listed claims, and folklore rows only where a lesson needs a myth.
C. A first slice: some categories of lessons now, the rest in a later epic.
X. Other (please specify)

[Answer]: A

## Q3. [Developer] Which branch collects the work?

The team rule says that the work of an intent collects on one working branch,
which merges into `main` through one pull request. You are on
`more-lessons-available` now, and it holds E55, E56 and E57.

A. `more-lessons-available`, the branch you are on, as E55 to E57 did.
B. A new branch, `ai-workflow-lessons`, cut from `more-lessons-available`.
X. Other (please specify)

[Answer]: A

## Q4. [Developer] How do the batch tickets run?

E57 ran the first batch on the working branch, then each later batch in its
own git worktree on a ticket branch, merged with a real merge commit.

A. As E57: the first batch opens the area, then parallel worktrees, one per ticket.
B. One batch after another on the working branch, with no worktrees.
X. Other (please specify)

[Answer]: A
