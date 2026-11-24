# Requirements Analysis Questions: Building on LLM APIs Lessons

Context: the Building on LLM APIs bank holds 400 questions in six categories
on an L4 ledger (`docs/research/practice/llm_apis.md`). The claims script
lists 116 claims with no lesson, and the area has no lesson file. One more
claim, `llm_apis-01`, is already in the Agents & Tool Use lesson
`tool-selection`. E56 Agent Specs & Planning Lessons is the template: one plan
note, one epic, one ticket per batch of about three lessons. The next free
ticket id is QUIZ-811.

## Q1. [Product owner] What must this workflow deliver?

You asked to build the area the same way as Vibe Coding and Agent Specs &
Planning. E55 and E56 wrote every lesson in the workflow. The answer decides
whether Code Generation writes lesson text or only the plan.

A. The epic, its batch tickets in `jira.md` and the lesson plan note in `docs/notes/`. The lessons are written later, ticket by ticket.
B. The epic, the tickets, the plan note, and every lesson in the epic, batch by batch, in this workflow, as E55 and E56 did.
C. The epic, the tickets, the plan note, and the first batch only, which opens the `llm_apis` area.
X. Other (please specify)

[Answer]: B
## Q2. [Product owner] Which claims go into lessons?

E56 put every listed claim into a lesson and made each folklore row the myth of
one lesson. The Building on LLM APIs ledger has 116 listed claims and 13
folklore rows. 68 claims key 3 questions, so the plan pairs thin claims in one
lesson to fill each boss fight of 5.

A. All 116 listed claims, with each folklore row the myth of one lesson, as E56 did.
B. All 116 listed claims, and folklore rows only where a lesson needs a myth.
C. A first slice: some categories of lessons now, the rest in a later epic.
X. Other (please specify)

[Answer]: A
## Q3. [Developer] Which branch collects the work?

The team rule says that the work of an intent collects on one working branch,
which merges into `main` through one pull request. You are on
`more-lessons-available` now, and it holds E55 and E56.

A. `more-lessons-available`, the branch you are on, as E55 and E56 did.
B. A new branch, `llm-apis-lessons`, cut from `more-lessons-available`.
X. Other (please specify)

[Answer]: A
## Q4. [Developer] How do the batch tickets run?

E56 ran the first batch on the working branch, then each later batch in its
own git worktree on a ticket branch, merged with a real merge commit.

A. As E56: the first batch opens the area, then parallel worktrees, one per ticket.
B. One batch after another on the working branch, with no worktrees.
X. Other (please specify)

[Answer]: A