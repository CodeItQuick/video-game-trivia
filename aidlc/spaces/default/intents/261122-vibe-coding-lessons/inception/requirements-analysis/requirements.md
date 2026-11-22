# Requirements: Vibe Coding Lessons

## Intent Analysis

The user asked: "I want to build the epic for Vibe Coding Lessons. Build out the
@jira.md file at the same time". [desc]

The goal is study material for the Vibe Coding branch of the AI-Assisted
Developer track. A player can read a lesson before a sitting, and a question on a
lesson claim links to its lesson. E54 Context & Retrieval Lessons is the
template, and this epic follows it for a new area. [Q1] [Q2]

The Vibe Coding bank holds 400 questions in five categories: Builders & Skills,
Whole-App Generation, Checking Unread Code, Iteration & Repair, and Prototype to
Production. The ledger `docs/research/practice/vibe_coding.md` is at L4. The
claims script lists 84 claims with no lesson, and no `vibe_coding` lesson area
exists. (codekb `business-overview.md`, "Vibe Coding Area")

Request type: new content in an existing system. Scope: one new data file, three
hand-list edits, two test files, the backlog and one plan note. Complexity:
standard, because the volume is large and each sentence needs a ledger read.

## Functional Requirements

### FR1. The plan note

- **FR1.1** `docs/notes/2026-11-22-vibe-coding-lesson-plan.md` lists every
  lesson, with its claims, its myth, its games, its group and its reading
  order. Pass: each of the 84 listed claims appears in exactly one lesson row.
- **FR1.2** Each folklore row of the ledger is the myth of exactly one lesson.
  [Q2] Pass: the plan names each folklore row id once.
- **FR1.3** The plan splits the lessons into batches of about three lessons,
  one batch a ticket, with the first batch named as the area opener. Pass: each
  lesson belongs to one batch.
- **FR1.4** The plan lists its risks, including rows that name no model or year
  and stale counts on disk (`vibe-coding-categories.ts:16` says 29 keyable
  claims, and the real count is 84). Pass: a "Risks" section exists.

### FR2. The backlog

- **FR2.1** `jira.md` gains an epic `E55 — Vibe Coding Lessons` after E54, in
  E54's shape: a measure, rules, how the batches run, the close, the open
  decisions and the value. Pass: the heading exists and the validator passes.
- **FR2.2** Each batch gets one ticket, from QUIZ-783 on, in E54's ticket shape:
  type Content, the lessons it writes, "Value alone", acceptance criteria and a
  commit line. Pass: one ticket a batch, each with a summary table row.
- **FR2.3** The first ticket opens the area. Every later ticket depends on it.
  Pass: each later ticket carries `**Depends on:**` the first ticket.
- **FR2.4** The Epics table at the top of `jira.md` gains the E55 row.
- **FR2.5** `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs`
  reports the backlog as internally consistent after each `jira.md` change.

### FR3. The area opening (first batch)

- **FR3.1** `domain/src/lessons/vibe_coding.ts` exists, with a header comment
  that names E55 and the plan note, and a marked section for each batch.
- **FR3.2** `index.ts` adds the area lessons to `allLessons`. `groups.ts` adds a
  `vibe_coding` entry built from the Vibe Coding category tuple. `boss-fight.ts`
  adds the four `vibe_coding` tiers to `lessonBanks`.
- **FR3.3** `areaOf` of the Vibe Coding branch gives `vibe_coding`, so the branch
  lists its lessons. Pass: the branch page shows the lessons of the first batch.
- **FR3.4** The literals in `domain/tests/lessons.test.ts` and the per-area count
  in `server/tests/role-track.test.js` match the lessons on disk.

### FR4. The lessons

- **FR4.1** Every lesson follows `writing-a-lesson` from step 1 to step 9, in the
  build order: a hook, a guess before any figure, one finding a page with its
  check and badge, asides, the table as a recap, a ship-it payoff, and a boss
  fight. Pass: `npm run build` in `domain/` exits 0, which runs
  `scripts/check-lessons.mjs`.
- **FR4.2** No sentence states more than its ledger row and boundary, and each
  sentence keeps the model generation or year of its row. Pass: a fresh agent
  reads each batch against its rows and finds no overclaim.
- **FR4.3** Each lesson has `findings` and an `order`, and no page before a guess
  game shows the figure that it asks for.
- **FR4.4** A question on a lesson claim links to that lesson.
- **FR4.5** After the last batch, `claims-without-lesson.mjs vibe_coding` prints
  0 claims. [Q2]

### FR5. The batch process

- **FR5.1** The first batch lands on `more-lessons-available`. [Q3] [Q4]
- **FR5.2** Each later batch runs in its own git worktree on a ticket branch
  (`quiz-<n>-vibe-coding`), and merges into `more-lessons-available` with a real
  merge commit. [Q4]
- **FR5.3** Each batch carries its rebuilt `server/src/domain/dist`, and the
  domain build runs again after each merge.
- **FR5.4** If a second fresh read of a batch still finds an overclaim, the work
  stops and the user gets a report (E54 rule).

### FR6. The close

- **FR6.1** After the last batch, `adversarial-pr-review` runs on the epic diff
  from its merge base. Each surviving finding is fixed, filed, or accepted by
  the user.
- **FR6.2** The tickets and E55 are marked done, with `Shipped:` notes, in the
  same change as `NOW.md`.
- **FR6.3** The user reads the lessons before a ticket is marked done
  (`writing-a-lesson`, step 8).

## Non-Functional Requirements

- **NFR1** Each lesson has at most 900 words of prose (`writing-a-lesson`).
  Pass: the domain build check.
- **NFR2** Each lesson draws at desktop width and at 375 px, with no sideways
  scroll.
- **NFR3** After each batch, the tests, the TypeScript build and the domain lint
  (`npm test`, `npm run build`, `npm run lint:domain`) exit with no new errors.
- **NFR4** Lesson prose follows ASD-STE100 and the user's blog voice.

## Constraints

- Agents never push. The user pushes and deploys.
- Commits use Arlo's Commit Notation. A lesson batch commit stays at `!`.
- Never edit `server/src/domain/dist` by hand. Edit `domain/src` and build.
- Never insert a question into a bank file (QUIZ-226). This epic adds no
  question.
- Load `writing-a-lesson` before a lesson is written, `writing-tests` before a
  test file is edited, and `maintaining-the-backlog` before `jira.md` is edited.
- The ledger and the bank are not changed by this epic. A defect found in them
  is filed as a ticket, not fixed.

## Assumptions

- The epic id is E55, because E54 is the last epic in `jira.md`. [assumption]
- About 28 lessons in about 10 batches, at E54's rate of 3.2 claims a lesson.
  The plan note sets the real numbers. [assumption]
- The five categories are the five lesson groups, in the bank's reading order.
  [assumption]
- No migration and no frontend change is needed, because the lesson system runs
  end to end for five areas (team practice, Walking Skeleton). [assumption]

## Out of Scope

- New questions, ledger rows or ledger grade changes.
- Changes to the lesson system, the frontend views or the server routes.
- A fix of the stale counts in `vibe-coding-categories.ts` and ledger pass 8.
  These get a ticket if the plan needs them fixed.

## Open Questions

- None. The four answers settle the deliverable, the coverage, the branch and
  the batch process.
