# Requirements — How LLMs Work Lessons

## Intent Analysis

Initial description: "I have my plans in @jira.md currently. I want to use this harness, and probably keep track of things in this file, to do the "How LLMs Work" track for lessons" [desc]

The user wants study material for the How LLMs Work branch (area `llm_fundamentals`) of the AI-Assisted Developer track. The bank holds 400 questions on an L4 ledger with 106 keyable claims, and the area has no lessons (`business-overview.md`). The backlog stays in `jira.md`. This workflow builds the plan, the backlog entries and the first batch. Later batches run from their tickets.

- Type: content plus area setup (enhancement).
- Scope: domain lessons, two server test files, `jira.md`, `docs/notes/`, `NOW.md`.
- Complexity: standard. The lesson system exists. Evaluating LLM Output (E52) is the pattern to copy.

## Functional Requirements

### FR1 — Lesson plan note

- **FR1.1** A plan note at `docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md` lists each lesson with its title, its claim ids, its myth (a folklore row, if any), its picked games and its group. [Q1]
- **FR1.2** Each strong or moderate claim of `docs/research/practice/llm_fundamentals.md` is in exactly one lesson, or is in an "Excluded" list with its reason. The output of `claims-without-lesson.mjs llm_fundamentals` is the start list.
- **FR1.3** The contested rows `llm_fundamentals-37` and `-64` and the five retired rows are in no lesson as a finding, a myth or an aside. [Q3]
- **FR1.4** Each lesson teaches one mechanism. The plan groups lessons under the six bank categories of `LLM_FUNDAMENTALS_CATEGORIES`, and gives a reading order.
- **FR1.5** The plan lists the rows that name no model generation or year, and its risks.
- **FR1.6** The plan splits the lessons into batches of three, and names the batch that opens the area.

### FR2 — Backlog entries

- **FR2.1** `jira.md` has a new epic E53 — How LLMs Work Lessons, in the shape of E52: the measure, the rules, the open decisions and the value. [Q1]
- **FR2.2** E53 has one ticket a batch, numbered from QUIZ-753, each with the E52 acceptance criteria and a `! C` commit line. [Q1]
- **FR2.3** `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs` passes after the edit.
- **FR2.4** A defect found during this work gets a ticket when it is found (project `CLAUDE.md`). The first one: the project and server `CLAUDE.md` files name `server/src/dist` as the domain build path, and the real path is `server/src/domain/dist` (`code-quality-assessment.md`).

### FR3 — Area setup in the first batch

- **FR3.1** `domain/src/lessons/llm_fundamentals.ts` exists and exports the first batch array. `index.ts` spreads it into `allLessons`.
- **FR3.2** `groups.ts` has an `llm_fundamentals` entry built from `LLM_FUNDAMENTALS_CATEGORIES`, so each group title is a bank category string.
- **FR3.3** `boss-fight.ts` `lessonBanks` has the four `llm_fundamentals` tiers.
- **FR3.4** The lesson count literals in `domain/tests/lessons.test.ts`, `server/tests/lessons.test.js` and `server/tests/role-track.test.js` match the new count.
- **FR3.5** `areaOf` of the How LLMs Work branch gives `llm_fundamentals`, so the branch card lists its lessons.

### FR4 — First batch of three lessons

- **FR4.1** The batch has the three lessons that the plan names first. Each follows `writing-a-lesson` steps 1 to 9. [Q2]
- **FR4.2** No sentence states more than its ledger row and boundary, and each sentence keeps the model generation or year of its row.
- **FR4.3** Each lesson has `findings` and an `order`. No page before a guess game shows the figure that the game asks for.
- **FR4.4** A claim moves to another lesson only with a log line in the plan, and the plan table changes to match.
- **FR4.5** A question on a lesson claim links to that lesson.
- **FR4.6** `writing-a-lesson` carries each gap that this batch found.

### FR5 — Done-marking

- **FR5.1** The user reads the batch before its ticket is marked done. [Q4]
- **FR5.2** When the batch ticket is done, `jira.md` carries a `**Shipped:**` line in the heading and the summary table, and `NOW.md` names E53 as the next step.

## Non-Functional Requirements

- **NFR1** `npm run build` in `domain/` exits 0. That build also runs the lesson check.
- **NFR2** `npm test`, the TypeScript build and the linter pass with no new error (project `CLAUDE.md`, task rule 4). Existing tests stay green (express test strategy: Minimal).
- **NFR3** Each lesson draws at desktop width and at 375 px with no sideways scroll.
- **NFR4** Each lesson keeps the build's limits, for example 900 words of prose at most. The build enforces them.

## Constraints

- No question bank file changes. Authoring rounds append and never insert (QUIZ-226).
- A lesson does not teach a subject that ADR 0003 gives to another ledger: prompt wording and chain of thought, retrieval and long-context position, benchmark contamination, the supply-chain attack (`business-overview.md`).
- Commits use Arlo's Commit Notation. A content batch over 8 lines is `! C`.
- Edit `domain/src`, never the built output in `server/src/domain/dist`.

## Assumptions

- About 26 lessons in about 9 batches, at about four claims a lesson as in E52. The plan sets the real count. [assumption]
- The six bank categories are the six groups, as in the three areas that have lessons. [assumption]
- QUIZ-753 is the first free ticket number and E53 the first free epic number (`jira.md` read on 2026-11-15).

## Out of Scope

- Batches 2 and later. Their tickets exist, and each one runs on its own.
- A build check that rejects a contested claim used as a finding (Q3 chose to leave the rows out, with no ticket).
- Any change to the ledger or the bank.

## Open Questions

- None for this stage. The plan can raise claims that duplicate another ledger under ADR 0003. These go to the plan's open decisions, as in E52.
