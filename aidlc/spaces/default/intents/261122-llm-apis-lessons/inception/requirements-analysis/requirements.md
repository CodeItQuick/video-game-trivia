# Requirements: Building on LLM APIs Lessons

## Intent Analysis

The user asked: "I want to build out Building on LLM APIs lessons the same
way we just did Vibe Coding and Agent Specs & Planning". [desc]

The goal is study material for the Building on LLM APIs branch of the
AI-Assisted Developer track. A player can read a lesson before a sitting, and a
question on a lesson claim links to its lesson. E56 Agent Specs & Planning
Lessons is the template, and this epic follows it for a new area. [Q1] [Q2]

The Building on LLM APIs bank holds 400 questions in six categories: Tool
Calling & Selection, Structured Output & Schemas, Caching & Reuse, Cost &
Model Selection, Latency & Streaming, and Failures & Maintenance. The ledger
`docs/research/practice/llm_apis.md` is at L4, with 131 rows: 8 strong, 109
moderate, 13 folklore and 1 contested. The claims script lists 116 claims with
no lesson, and no `llm_apis` lesson area exists. The Agents & Tool Use lesson
`tool-selection` already names `llm_apis-01`, so the script leaves it out.
(`inception/reverse-engineering/developer-scan.md`)

Request type: new content in an existing system. Scope: one new data file,
three hand-list edits, two test files, the backlog and one plan note.
Complexity: standard, because the volume is large and each sentence needs a
ledger read.

## Functional Requirements

### FR1. The plan note

- **FR1.1** `docs/notes/2026-11-22-llm-apis-lesson-plan.md` lists every
  lesson, with its claims, its myth, its games, its group and its reading
  order. Pass: each of the 116 listed claims appears in exactly one lesson row.
- **FR1.2** Each of the 13 folklore rows of the ledger is the myth of exactly
  one lesson. [Q2] Pass: the plan names each folklore row id once.
- **FR1.3** The plan splits the lessons into batches of about three lessons,
  one batch a ticket, with the first batch named as the area opener. Pass: each
  lesson belongs to one batch.
- **FR1.4** Each lesson draws five boss-fight questions from its claims. 68
  claims key 3 questions, so the plan pairs a thin claim with others in its
  lesson. Pass: the plan gives the key count of each lesson, and each count is
  5 or more.
- **FR1.5** The plan lists its risks, including the 93 rows that name no
  model, the 4 folklore rows with no model and no year, the overlap with
  `agentic_coding-26`, `-28`, `-30`, `-31` and `-145`, and the stale count in
  ledger pass 7 ("40 of 40 questions" against a bank of 400). Pass: a "Risks"
  section exists.

### FR2. The backlog

- **FR2.1** `jira.md` gains an epic `E57 — Building on LLM APIs Lessons` after
  E56, in E56's shape: a measure, rules, how the batches run, the close, the
  open decisions and the value. Pass: the heading exists and the validator
  passes.
- **FR2.2** Each batch gets one ticket, from QUIZ-811 on, in E56's ticket
  shape: type Content, the lessons it writes, "Value alone", acceptance
  criteria and a commit line. Pass: one ticket a batch, each with a summary
  table row.
- **FR2.3** The first ticket opens the area. Every later ticket depends on it.
  Pass: each later ticket carries `**Depends on:**` the first ticket.
- **FR2.4** The Epics table at the top of `jira.md` gains the E57 row.
- **FR2.5** `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs`
  reports the backlog as internally consistent after each `jira.md` change.

### FR3. The area opening (first batch)

- **FR3.1** `domain/src/lessons/llm_apis.ts` exists, with a header comment
  that names E57 and the plan note, and a marked section for each batch.
- **FR3.2** `index.ts` adds the area lessons to `allLessons`. `groups.ts` adds
  an `llm_apis` entry built from the Building on LLM APIs category tuple.
  `boss-fight.ts` adds the four `llm_apis` tiers to `lessonBanks`.
- **FR3.3** `areaOf('llm-apis')` gives `llm_apis`, so the branch lists its
  lessons. Pass: the branch page shows the lessons of the first batch.
- **FR3.4** The literals in `domain/tests/lessons.test.ts` and the per-area
  count in `server/tests/role-track.test.js` match the lessons on disk.

### FR4. The lessons

- **FR4.1** Every lesson follows `writing-a-lesson` from step 1 to step 9, in
  the build order: a hook, a guess before any figure, one finding a page with
  its check and badge, asides, the table as a recap, a ship-it payoff, and a
  boss fight. Pass: `npm run build` in `domain/` exits 0, which runs
  `scripts/check-lessons.mjs`.
- **FR4.2** No sentence states more than its ledger row and boundary, and each
  sentence keeps the model generation or year of its row. Pass: a fresh agent
  reads each batch against its rows and finds no overclaim.
- **FR4.3** Each lesson has `findings` and an `order`, and no page before a
  guess game shows the figure that it asks for.
- **FR4.4** A question on a lesson claim links to that lesson.
- **FR4.5** After the last batch, `claims-without-lesson.mjs llm_apis` prints
  0 claims. [Q2]

### FR5. The batch process

- **FR5.1** The first batch lands on `more-lessons-available`. [Q3] [Q4]
- **FR5.2** Each later batch runs in its own git worktree on a ticket branch
  (`quiz-<n>-llm-apis`), branched from `more-lessons-available` after the
  first batch, and merges back with a real merge commit. [Q4]
- **FR5.3** Each batch carries its rebuilt `server/src/domain/dist`, and the
  domain build runs again after each merge.
- **FR5.4** If a second fresh read of a batch still finds an overclaim, the
  work stops and the user gets a report (E55 rule).

### FR6. The close

- **FR6.1** After the last batch, a fresh read covers the whole area, and
  `adversarial-pr-review` runs on the epic diff from its merge base. Each
  surviving finding is fixed, filed, or accepted by the user.
- **FR6.2** The tickets and E57 are marked done, with `Shipped:` notes, in the
  same change as `NOW.md`.
- **FR6.3** The user reads the lessons before a ticket is marked done
  (`writing-a-lesson`, step 8).

## Non-Functional Requirements

- **NFR1** Each lesson has at most 900 words of prose, a check of at most 20
  words and a badge of at most 8 words (`writing-a-lesson`). Pass: the domain
  build check.
- **NFR2** Each lesson draws at desktop width and at 375 px, with no sideways
  scroll.
- **NFR3** After each batch, the tests, the TypeScript build and the domain
  lint (`npm test`, `npm run build` in `domain/`, `npm run lint:domain`) exit
  with no new errors.
- **NFR4** Lesson prose follows ASD-STE100 and the user's blog voice. Each
  guess round uses the unit `%` for a percentage.

## Constraints

- Agents never push. The user pushes and deploys.
- Commits use Arlo's Commit Notation. A lesson batch commit stays at `!`.
- Never edit `server/src/domain/dist` by hand. Edit `domain/src` and build.
- Never insert a question into a bank file (QUIZ-226). This epic adds no
  question.
- Load `writing-a-lesson` before a lesson is written, `writing-tests` before a
  test file is edited, and `maintaining-the-backlog` before `jira.md` is
  edited.
- The ledger and the bank are not changed by this epic. A defect found in them
  is filed as a ticket, not fixed.
- Each batch worktree branches from the current tip of
  `more-lessons-available`. E56 found that worktrees started from `main` by
  default.

## Assumptions

- The epic id is E57, because E56 is the last epic in `jira.md`. [assumption]
- About 36 lessons in about 12 batches, at E56's rate of 3.2 claims a lesson.
  The plan note sets the real numbers. [assumption]
- The six categories are the six lesson groups, in the bank's reading order.
  [assumption]
- `llm_apis-01` stays in the Agents & Tool Use lesson `tool-selection` and gets
  no `llm_apis` lesson, because a claim is in one lesson. [assumption]
- No migration and no frontend change is needed, because the lesson system
  runs end to end for seven areas (team practice, Walking Skeleton).
  [assumption]

## Out of Scope

- New questions, ledger rows or ledger grade changes.
- Changes to the lesson system, the frontend views or the server routes.
- A fix of the stale count in ledger pass 7. It gets a ticket in this epic.

## Open Questions

- None. The four answers settle the deliverable, the coverage, the branch and
  the batch process.
