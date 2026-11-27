# Requirements: Reviewing AI-Generated Code Lessons

## Intent Analysis

The user asked: "now let's do the Reviewing AI-Generated Code epic
/aidlc-express finish this workflow, add the stories to @jira.md then generate
the code". The workflow request adds: "the same flow as the other lesson epics
in jira.md (for example E58 AI-Assisted Workflow Lessons) ... Skip the deploy
and observability steps." [desc]

The goal is study material for the Reviewing AI-Generated Code branch of the
AI-Assisted Developer track. A player can read a lesson before a sitting, and a
question on a lesson claim links to its lesson. E58 AI-Assisted Workflow
Lessons is the template, and this epic follows it for a new area. [desc]

The bank holds 400 questions, 100 a tier, in six categories: Generated Code
Defects, Verification & Tests, Human Review, Trust & Acceptance, AI Reviewers,
and Pull Request Outcomes. The ledger `docs/research/practice/ai_code_review.md`
is at L4, with 118 rows: 9 strong, 88 moderate, 13 folklore, 7 contested and 1
retired. All 97 keyable claims key a question. The claims script lists 97
claims with no lesson, and no `ai_code_review` lesson area exists.
(`inception/reverse-engineering/developer-scan-trivia-dota-2.md`)

Request type: new content in an existing system. Scope: one new data file,
three hand-list edits, two test files and a snapshot, the backlog and one plan
note. Complexity: standard, because the volume is large and each sentence
needs a ledger read.

## Functional Requirements

### FR1. The plan note

- **FR1.1** `docs/notes/2026-11-25-ai-code-review-lesson-plan.md` lists every
  lesson, with its claims, its myth, its games, its group and its reading
  order. Pass: each of the 97 listed claims appears in exactly one lesson row.
- **FR1.2** Each of the 13 folklore rows keys a distractor, and each is the
  myth of exactly one lesson, as E58 did. [desc] Pass: the plan names each
  folklore row id once.
- **FR1.3** The plan splits the lessons into batches of about three lessons,
  one batch a ticket, with the first batch named as the area opener. Pass:
  each lesson belongs to one batch.
- **FR1.4** Each lesson draws five boss-fight questions from its claims. Most
  claims key 4 questions, and `-22` and `-33` key 1, so each lesson holds two
  claims or more. Pass: the plan gives the key count of each lesson, and each
  count is 5 or more.
- **FR1.5** The plan lists its risks: claims measured on an older model
  generation, which a lesson must name; the student studies that must not be
  applied to professionals; the 7 contested rows and the retired row that no
  lesson uses; the overlap with `security`, `code_quality`, `prompting` and
  `ai_workflow` that the ledger header draws; `ai_code_review-10`, which
  duplicates `llm_fundamentals-32` in the taught lesson
  `checking-its-own-work`; `ai_workflow-08` in `where-the-time-goes`, which
  replaced the retired `-24`; and the stale counts in the ledger Open gaps.
  Pass: a "Risks" section exists.

### FR2. The backlog

- **FR2.1** `jira.md` gains an epic `E59 — Reviewing AI-Generated Code
  Lessons` after E58, in E58's shape: a measure, rules, how the batches run,
  the close, the open decisions and the value. Pass: the heading exists and
  the validator passes.
- **FR2.2** Each batch gets one ticket, from QUIZ-844 on, in E58's ticket
  shape: type Content, the lessons it writes, "Value alone", acceptance
  criteria and a commit line. One more ticket corrects the stale counts in the
  ledger Open gaps. Pass: one ticket a batch, each with a summary table row.
- **FR2.3** The first ticket opens the area. Every later batch ticket depends
  on it. Pass: each later batch ticket carries `**Depends on:**` the first
  ticket.
- **FR2.4** The Epics table at the top of `jira.md` gains the E59 row, and
  `NOW.md` points at E59.
- **FR2.5** `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs`
  reports the backlog as internally consistent after each `jira.md` change.

### FR3. The area opening (first batch)

- **FR3.1** `domain/src/lessons/ai_code_review.ts` exists, with a header
  comment that names E59 and the plan note, and a marked section for each
  batch.
- **FR3.2** `index.ts` adds the area lessons to `allLessons`. `groups.ts` adds
  an `ai_code_review` entry built from `AI_CODE_REVIEW_CATEGORIES`.
  `boss-fight.ts` adds the four `ai_code_review` tiers to `lessonBanks`.
- **FR3.3** `areaOf('ai-code-review')` gives `ai_code_review`, so the branch
  lists its lessons. Pass: the branch page shows the lessons of the first
  batch.
- **FR3.4** The literals in `domain/tests/lessons.test.ts`, the per-area count
  in `server/tests/role-track.test.js` and the frontend lesson-steps snapshot
  match the lessons on disk.

### FR4. The lessons

- **FR4.1** Every lesson follows `writing-a-lesson` from step 1 to step 9, in
  the build order: a hook, a guess before any figure, one finding a page with
  its check and badge, asides, the table as a recap, a ship-it payoff, and a
  boss fight. Pass: `npm run build` in `domain/` exits 0, which runs
  `scripts/check-lessons.mjs`.
- **FR4.2** No sentence states more than its ledger row and boundary, and each
  sentence keeps the tool, model or year and the population of its row. Pass:
  a fresh agent reads each batch against its rows and finds no overclaim.
- **FR4.3** Each lesson has `findings` and an `order`, and no page before a
  guess game shows the figure that it asks for.
- **FR4.4** A question on a lesson claim links to that lesson.
- **FR4.5** After the last batch, `claims-without-lesson.mjs ai_code_review`
  prints 0 claims.

### FR5. The batch process

- **FR5.1** The first batch lands on `more-lessons-available`. [Q1]
- **FR5.2** Each later batch runs in its own git worktree on a ticket branch
  (`quiz-<n>-ai-code-review`), branched from `more-lessons-available` after
  the first batch, and merges back with a real merge commit. [desc]
- **FR5.3** Each batch carries its rebuilt `server/src/domain/dist`, and the
  domain build runs again after each merge.
- **FR5.4** If a second fresh read of a batch still finds an overclaim, the
  work stops and the user gets a report (E55 rule).

### FR6. The close

- **FR6.1** After the last batch, a fresh read covers the whole area, and
  `adversarial-pr-review` runs on the epic diff from its merge base. Each
  surviving finding is fixed, filed, or accepted by the user.
- **FR6.2** The tickets and E59 are marked done, with `Shipped:` notes, in the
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
  with no new errors, and domain line coverage does not go down.
- **NFR4** Lesson prose follows ASD-STE100 and the user's blog voice. Each
  guess round uses the unit `%` for a percentage.

## Constraints

- Agents never push. The user pushes and deploys.
- The deploy and observability stages are skipped: the user does them by hand.
  [desc]
- Commits use Arlo's Commit Notation. A lesson batch commit stays at `!`.
- Never edit `server/src/domain/dist` by hand. Edit `domain/src` and build.
- Never insert a question into a bank file (QUIZ-226). This epic adds no
  question.
- Load `writing-a-lesson` before a lesson is written, `writing-tests` before a
  test file is edited, and `maintaining-the-backlog` before `jira.md` is
  edited.
- The ledger and the bank are not changed by this epic, except by the
  stale-count ticket. A defect found in them is filed as a ticket, not fixed.
- Each batch worktree branches from the current tip of
  `more-lessons-available`, and checks its base commit before its first edit.

## Assumptions

- The epic id is E59, because E58 is the last epic in `jira.md`. [assumption]
- About 35 lessons in about 12 batches, at E58's rate of about 3 claims a
  lesson. The plan note sets the real numbers. [assumption]
- The six categories are the six lesson groups, in the bank's reading order.
  [assumption]
- No migration and no frontend change is needed, because the lesson system
  runs end to end for nine areas (team practice, Walking Skeleton).
  [assumption]

## Out of Scope

- New questions, ledger rows or ledger grade changes.
- Changes to the lesson system, the frontend views or the server routes.
- The deploy and observability stages of this workflow. [desc]

## Open Questions

- None. The request settles the deliverable, the coverage and the batch
  process, and Q1 settles the branch.
