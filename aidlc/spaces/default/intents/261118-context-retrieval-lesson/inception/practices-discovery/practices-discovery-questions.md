# Practices Discovery Questions

The lead draft is in `team-practices.md`, `discovered-rules.md` and `evidence.md` beside this file. These questions cover only what the evidence could not settle.

## Q1. [Release engineer] Which branch does the work for this intent merge into?

The current branch is `aws-dlc-workflow`. Pull requests target `main`.

A. `aws-dlc-workflow`, then `main` through one pull request at the end
B. `main` directly, with one pull request for each batch
C. Not yet defined
X. Other (please specify)

[Answer]: A

## Q2. [Release engineer] How is a batch branch merged?

The history shows real merge commits such as `! m Merge QUIZ-<n> ...`. The framework default is a squash merge.

A. A real merge commit, as the history shows
B. A squash merge into one commit
C. Not yet defined
X. Other (please specify)

[Answer]: A

## Q3. [Developer] Build a thin end-to-end slice first?

A walking skeleton is a minimal version that runs the whole way through, built first to prove the pieces connect before the real features go in.

A. No: the lesson system already runs end to end, so the first batch is ordinary work
B. Yes: ship one lesson end to end, and stop for a check before the other lessons
C. Not yet defined
X. Other (please specify)

[Answer]: A

## Q4. [Quality] What test bar applies before a merge?

There is no CI (QUIZ-044 is skipped on purpose) and no coverage threshold. The framework default for mvp work is an 80% line-coverage floor with CI before merge.

A. No coverage floor and no CI: the full suite, the TypeScript build and the lint stay green on your machine
B. An 80% line-coverage floor and CI before merge
C. No CI, but the coverage report runs and must not go down
D. Not yet defined
X. Other (please specify)

[Answer]: C

## Q5. [Release engineer] How does a change reach production?

A. A Vercel production deploy from `main` after you merge the pull request
B. A manual promote of a Vercel preview, approved by you
C. Not yet defined
X. Other (please specify)

[Answer]: X. Other: do not push the code, I'll do that

## Q6. [Developer] Does a lesson content commit (`C`) fall under the 8-line rule?

The history shows large lesson batches committed as `! C`.

A. Yes: large batches stay `!`
B. No: the 8-line rule covers only `F` and `B` commits
C. Not yet defined
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
