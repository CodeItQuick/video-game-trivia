# Requirements Analysis Questions

The intent statement, the scope document and the team practices settle most of the requirements. These questions cover only what they leave open.

## Q1. [Product] How do the lesson batches run?

The team practice is one batch a ticket in parallel git worktrees. The batches also follow a reading order.

A. Parallel worktrees, one ticket branch for each batch, merged into `aws-dlc-workflow` with a real merge commit
B. One batch after the other, on `aws-dlc-workflow`, in reading order
C. Not yet defined
X. Other (please specify)

[Answer]: A

## Q2. [Product] Do you review the plan note before the first lesson is written?

The intent statement says that you decide the plan.

A. Yes: stop after the plan note and the epic, and wait for your approval before any lesson
B. No: the AI-DLC approval gates are enough, and the lessons start after the epic is filed
C. Not yet defined
X. Other (please specify)

[Answer]: A

## Q3. [Product] What happens when the fresh agent read finds an overclaim in a batch?

A. Fix the sentence in the same batch, then run one more read. If the second read fails, report it and stop.
B. Fix the sentence in the same batch, with no second read
C. File a ticket and mark the batch done
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- The plan note and the epic come first. Then the work stops for your approval of the plan note. [Q2]
- The first batch opens the area on `aws-dlc-workflow`. The other batches run in parallel worktrees, one ticket branch each, merged with a real merge commit. [Q1]
- A fresh agent reads each batch against its ledger rows. An overclaim gets one fix and one more read. If that read fails, the work stops and you get a report. [Q3]
- The pass test is the scope test: the claims script prints 0, every lesson has a group and an order, and no sentence states more than its row.

- Looks correct
- Request changes

[Answer]: Looks correct
