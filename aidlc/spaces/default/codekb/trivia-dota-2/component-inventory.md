# Component Inventory

## Lesson Schema
`domain/src/lessons/lesson.ts`. The `Lesson` type and its game and graphic types. Depends on nothing.

## Lesson Registry
`domain/src/lessons/index.ts`. `allLessons`. A new area adds its import and entries here. Depends on each area lesson file.

## Lesson Groups
`domain/src/lessons/groups.ts`. `lessonGroups` by area, in reading order. Titles come from each bank's `*-categories.ts`. Has no `llm_fundamentals` entry today.

## Lesson Check
`domain/src/lessons/lesson-check.ts`, run by `scripts/check-lessons.mjs` at the end of the domain build. Rules:
- every claim id is in a ledger, and none is `retired` or `unsupported`
- a folklore claim is only the myth, and the myth is folklore
- each claim used in a graphic, game, finding or step is in `claimIds`
- `bars`, roulette and gap guesser values appear in the text of their claim (unless the roulette is illustrative)
- roulette has 3 rounds and no tie; one ship-it option has no claim; table `claimIds` match the rows; lineup bins and cards match
- no lesson string contains a question stem
- at least 2 picked games; headlines on graded apply steps; one takeaway step
- `order` names each page once
- at most 900 words; 3 to 5 sentences a paragraph; one sentence an apply step; headline at most 10 words; statement at most 20; badge at most 8; aside at most 5 sentences
- `apply` and `applyIntro` together; exactly one of `close` and `bossFight`; `seeLessonId` exists
- a claim is in one lesson of its area; each lesson of a grouped area is in exactly one group
Also exports `claimsWithoutLesson` (strong and moderate key claims with no lesson).

## Lesson Text
`domain/src/lessons/lesson-text.ts`. Sentence and word rules used by the check and the read time (200 words a minute).

## Lesson View
`domain/src/lessons/lesson-view.ts`. Joins a lesson with its claims; reading order; next lesson; list rows; claim index.

## Boss Fight
`domain/src/lessons/boss-fight.ts`. `lessonBanks` holds the four tiers of each area with lessons. `bossQuestions` picks up to 5 keyed questions. Has no `llm_fundamentals` entry today. `domain/tests/boss-fight.test.ts` fails a boss fight whose claims key fewer than 3 questions.

## LLM Fundamentals Bank
`domain/src/llm_fundamentals_questions/`. 400 questions; six categories in `llm-fundamentals-categories.ts`. Ledger rows cite them as `<tier>.ts#<n>:key|distractor`.

## LLM Fundamentals Ledger
`docs/research/practice/llm_fundamentals.md`. L4, 131 rows (15 strong, 91 moderate, 18 folklore, 2 contested, 5 retired). Columns: ID, Claim, Grade, Boundary, Sources, Questions. Also a research log, open gaps and sources.

## Lesson Link
`frontend/src/lesson-link.ts`. Parses the lesson query parameters.

## Lesson Steps
`frontend/src/features/lessons/lesson-steps.ts`. Turns `order` into pages (`findings` gives one page a finding) and keeps the last step in `localStorage`.

## Lesson Progress Store
`server/src/lesson-progress.js`. Postgres (`lesson_progress`) with an in-memory fallback.

## Writing-a-Lesson Skill
`.claude/skills/writing-a-lesson/` (the project's own skill). The authoring process: list candidate claims, choose one mechanism a lesson, read each row and boundary, write in the blog voice and build order, check each sentence against its row, log decisions in `docs/notes/2026-11-07-lesson-decision-log.md`, build and look at each page, stop for the user read. Its script `scripts/claims-without-lesson.mjs <area>` reads the built dist, so build `domain/` first.
