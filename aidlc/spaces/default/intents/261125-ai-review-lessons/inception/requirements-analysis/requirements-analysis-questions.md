# Requirements Analysis Questions: Reviewing AI-Generated Code Lessons

Context: the Reviewing AI-Generated Code bank holds 400 questions in six
categories on an L4 ledger (`docs/research/practice/ai_code_review.md`). The
claims script lists 97 claims with no lesson, and the area has no lesson file.
E58 AI-Assisted Workflow Lessons is the template: one plan note, one epic, one
ticket per batch of about three lessons, the first batch on the working branch
and the later batches in parallel worktrees. Your request settles the
deliverable (the epic, the stories and every lesson) and the flow (E58's). The
next free epic id is E59, and the next free ticket id is QUIZ-844.

## Q1. [Developer] Which branch collects the work?

The team rule says that the work of an intent collects on one working branch,
which merges into `main` through one pull request. You are on
`more-lessons-available` now, and it holds E55, E56, E57 and E58, none of them
merged into `main` yet.

A. `more-lessons-available`, the branch you are on, as E55 to E58 did.
B. A new branch, `ai-review-lessons`, cut from `more-lessons-available`, so this epic gets its own pull request.
X. Other (please specify)

[Answer]: A
