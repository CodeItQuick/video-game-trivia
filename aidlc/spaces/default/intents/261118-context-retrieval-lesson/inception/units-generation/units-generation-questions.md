# Units Generation Questions

Domain Design was skipped: the work adds data to the existing lessons component. These questions set how the work splits into AI-DLC Units. The lesson tickets in `jira.md` are a separate split, inside a Unit.

## Q1. [Architect] How fine are the Units?

Each Unit runs its own Construction stages (design, code, build and test).

A. Two Units: `u1-lesson-plan` (the plan note and the epic, FR1 and FR2), then `u2-context-retrieval-lessons` (the area, all batches, the reads and the close, FR3 to FR6)
B. Three Units: the plan, the area opening with the first batch, then the remaining batches and the close
C. One Unit for all the work
X. Other (please specify)

[Answer]: A

## Q2. [Architect] Where do the parallel batch worktrees sit?

A. Inside the lessons Unit: the Unit's Code Generation runs the tickets, with the first ticket first and the rest in parallel worktrees
B. One AI-DLC Unit for each ticket, so the AI-DLC swarm runs them in parallel
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Two Units. `u1-lesson-plan` (kind `spec`) holds the plan note and the epic. `u2-context-retrieval-lessons` (kind `library`) holds the area, every batch, the reads and the close. [Q1]
- `u2` depends on `u1`, so no lesson starts before the plan exists and you approve it. [Q1]
- The parallel batch worktrees run inside `u2`: the first ticket first, the rest in parallel. [Q2]

- Looks correct
- Request changes

[Answer]: Looks correct
