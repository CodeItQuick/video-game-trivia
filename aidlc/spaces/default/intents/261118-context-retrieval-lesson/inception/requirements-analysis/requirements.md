# Requirements: Context & Retrieval Lessons

Upstream: `ideation/intent-capture/intent-statement.md`, `ideation/scope-definition/scope-document.md`, `inception/practices-discovery/team-practices.md`, and the code knowledge base in `aidlc/spaces/default/codekb/trivia-dota-2/`. Answers: `requirements-analysis-questions.md`.

## Intent Analysis

A developer who plays the Context & Retrieval branch has nothing to read before a sitting. A question on a claim links to no lesson. [desc] [scope]

The goal is a lesson for each kept claim, in groups and a reading order, as the three earlier lesson areas have. The request is content work in an existing system. It adds one area file and edits three hand lists. The type is an enhancement, the scope is one component (`domain/src/lessons/`), and the complexity is standard.

## Functional Requirements

### FR1 Lesson plan note

- **FR1.1** A plan note in `docs/notes/` lists each lesson with its claims, its myths, its games, its group and its place in the reading order. [scope]
- **FR1.2** Each of the 119 claims that `claims-without-lesson.mjs context_retrieval` lists sits in exactly one lesson of the plan. [scope]
- **FR1.3** Each lesson sits in one of the six groups: Grounding in Sources, Search & Ranking, Chunking & Document Preparation, Context Selection, Long Context & Placement, Code & Repository Context. [scope]
- **FR1.4** A folklore row appears in the plan only as a myth that a lesson corrects. [scope]

Acceptance: Given the plan note, when the 119 listed claim ids are compared with the claims of the plan, then each id appears once and no other strong or moderate id appears.

### FR2 Epic and tickets

- **FR2.1** One epic in `jira.md` holds one ticket for each batch of three lessons, in reading order. Each ticket names its lessons from the plan note. [scope]
- **FR2.2** The epic and the tickets are filed with `maintaining-the-backlog`, and `validate-backlog.mjs` passes after the edit. [team-practices]
- **FR2.3** After the plan note and the epic are filed, the work stops. No lesson is written before the person approves the plan note. [Q2]

Acceptance: Given the filed epic, when the validator runs, then it exits 0, and each plan lesson appears in exactly one ticket.

### FR3 Area opening

- **FR3.1** The first ticket adds `domain/src/lessons/context_retrieval.ts` and wires it into `index.ts`, `groups.ts` and all four tiers of `boss-fight.ts`, as QUIZ-753 did. [scope]
- **FR3.2** The first ticket updates the literals in `domain/tests/lessons.test.ts` and the per-branch count in `server/tests/role-track.test.js`. [team-practices]
- **FR3.3** The first ticket lands on `aws-dlc-workflow` before any batch worktree branches from it. [Q1]

Acceptance: Given the first ticket merged, when the domain build and the full test suite run, then both exit 0, and the branch lists the first batch of lessons.

### FR4 Lesson batches

- **FR4.1** Each later batch is written in its own git worktree on its own ticket branch, and merged into `aws-dlc-workflow` with a real merge commit. [Q1]
- **FR4.2** Each lesson follows `writing-a-lesson` as it is today: the build-order format, at most 900 words of prose, and the blog voice. [scope] [team-practices]
- **FR4.3** Each lesson has a group and an `order` that `groups.ts` reads. [scope]
- **FR4.4** Each batch carries its rebuilt `server/src/domain/dist` output. [team-practices]

Acceptance: Given a batch branch, when `scripts/check-lessons.mjs` and the domain build run, then both exit 0.

### FR5 Batch read

- **FR5.1** A fresh agent reads each batch against its ledger rows before the ticket is marked done. [scope]
- **FR5.2** When the read finds a sentence that states more than its row, the sentence is fixed in the same batch and one more read runs. [Q3]
- **FR5.3** When the second read also finds an overclaim, the work stops and the person gets a report. [Q3]

Acceptance: Given a batch with an overclaim, when the second read still finds it, then no later batch starts and the report names the lesson and the row.

### FR6 Epic close

- **FR6.1** The pass test runs over the whole epic: the claims script prints 0, each lesson has a group and an order, and a fresh agent read finds no overclaim. [scope]
- **FR6.2** `adversarial-pr-review` runs on the epic diff from its merge base before the epic is marked done. [team-practices]
- **FR6.3** The tickets and the epic are marked done, and `NOW.md` is updated, in the same change. [team-practices]
- **FR6.4** The person gets one report at the end of the epic. [scope]

## Non-Functional Requirements

- **NFR1** After each ticket, the tests, the TypeScript build and `npm run lint:domain` pass, in that order. [team-practices]
- **NFR2** Line coverage does not go down from its value before the epic. [team-practices]
- **NFR3** Every commit summary uses Arlo's Commit Notation. A lesson batch commit over 8 lines claims `!`. [team-practices]
- **NFR4** No agent pushes to a remote. [team-practices]
- **NFR5** Lesson prose follows ASD-STE100 Simplified Technical English. [team-practices]

## Constraints

- The lesson format and the lesson games do not change. [scope]
- The question bank and the ledger do not change, except where `writing-a-lesson` records a gap. [scope]
- `server/src/domain/dist` is changed only by the domain build. [team-practices]
- `jira.md` is over 800,000 bytes. It is read only by a targeted search, and edited only with `maintaining-the-backlog`.

## Assumptions

- The parallel batches all append to `context_retrieval.ts`, so their merges can conflict. Each merge keeps both sides in reading order. This needs no requirement because a merge conflict cannot pass the build. [assumption]
- A claim that two lessons both cite is counted once by the claims script. FR1.2 prevents it in the plan. [assumption]
- A ledger row that changes during the epic is read again at the batch read, because FR5.1 reads the rows at that time. [assumption]
- The plan holds about 34 lessons in about 12 tickets, from the E53 average of about 3.5 claims a lesson. [assumption]

## Out of Scope

- The 3 contested rows, the 1 unsupported row, and the rows `-145` and `-146`. [scope]
- Changes to the lesson format, the games, the question bank or the ledger. [scope]
- Frontend changes. The views read the area through the existing routes.
- The defects found during discovery (`README.md` names `server/src/dist`, `CLAUDE.md` names `npm run eslint`). These get tickets, not fixes.

## Sources

- `[desc]` Initial description: "I want to build the @jira.md plan for Context & Retrieval Lessons, then code the solution once complete".
- `[scope]` Workflow-selected scope: `mvp`, and the approved `scope-document.md`.
- `[team-practices]` The approved `inception/practices-discovery/team-practices.md`.
- `[Q1]` to `[Q3]` The answers in `requirements-analysis-questions.md`.

## Assumptions & Open Questions

- Which lesson games fit which claims is decided in the plan note, not here.
