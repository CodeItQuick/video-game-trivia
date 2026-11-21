# Delivery Planning Questions

A Bolt is one build pass over a piece of the work that ends in something that runs. The upstream answers settle most of the plan:

- Order: U1 `u1-lesson-plan`, then U2 `u2-context-retrieval-lessons`. The DAG is a chain, so no other order exists. (`unit-of-work-dependency.md`)
- Bolt size: one Unit for each Bolt. The tickets inside U2 are not Bolts. (units Q2)
- Parallel Bolts: none. The two Bolts run in series. Inside U2, the batches after the first run in parallel worktrees. (requirements Q1)
- Walking skeleton: none. The lesson system already runs end to end. (`team-practices.md`)
- Outside dependency: only your approval of the plan note between U1 and U2. (requirements Q2)

## Q1. [Delivery] Which risk do we tackle first inside U2?

A. Overclaims: run the fresh agent read on the first batch before any parallel batch starts, so the read finds a writing pattern early
B. Merge conflicts: merge each parallel batch as soon as it is done, so the conflicts stay small
C. Claim coverage: run the claims script after each merge, so a missed claim shows early
D. All three, in that order
X. Other (please specify)

[Answer]: D

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Bolt 1 is U1: the plan note and the epic, then a stop for your approval.
- Bolt 2 is U2: the first ticket opens the area, and a fresh agent reads it before any parallel batch starts. [Q1]
- Each parallel batch merges into `aws-dlc-workflow` as soon as it is done, and the claims script runs after each merge. [Q1]
- The two Bolts run in series, and `aidlc-developer-agent` builds both.

- Looks correct
- Request changes

[Answer]: Looks correct
