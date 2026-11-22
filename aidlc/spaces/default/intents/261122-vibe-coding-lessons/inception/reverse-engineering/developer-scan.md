# Developer Code Scan: Vibe Coding Lessons

- Intent: `vibe-coding-lessons` (express scope, Minimal depth)
- Repo: trivia-dota-2 (unrecorded project-root repo)
- Commit: 8aeb537c32f36e453e245744bbaee7f98851841f
- Date: 2026-11-22
- Breadth: focused scan, existing store verdict STALE

## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**:
  - domain/src/lessons/ (`lesson.ts`, `index.ts`, `groups.ts`, `boss-fight.ts`, `lesson-check.ts`, `lesson-text.ts`, the exports of `lesson-view.ts`, the head and batch markers of `context_retrieval.ts`. The other area files were read at batch-marker level only.)
  - domain/src/vibe_coding_questions/ (`vibe-coding-categories.ts` in full, the tags of all 400 questions, the first questions of `junior.ts`)
  - docs/research/practice/vibe_coding.md (header, overlap line, every Claims ledger row, Research log)
  - scripts/check-lessons.mjs
  - domain/tests/lessons.test.ts
  - server/tests/role-track.test.js (the lessonCount and lessonsCompleted blocks)
  - frontend/src/features/lessons/ (`lesson-steps.ts` in full, the fetch calls of `LessonList.vue` and `LessonPage.vue`. A search for area strings across the folder found none: the area comes from props and the API.)
- **Skimmed only**:
  - domain/src/role-track.ts (the AI-Assisted Developer branch list)
  - domain/tests/vibe-coding-bank.test.ts, domain/tests/questioner-factory.test.ts (vibe references only)
  - scripts/generate-citations.mjs (`ENABLED_AREAS`)
  - .claude/skills/writing-a-lesson/SKILL.md (header)
  - docs/notes/ (file names of the lesson plans)
- **Left out**:
  - server/src/domain/dist/ (build output)
  - server/public/ (build output)
  - node_modules/
  - .claude/ and aidlc/ (AI-DLC install), except the skill header above

### Packages Found
- `domain` — library — TypeScript — banks, lessons, generated citations. This scan touches only its lesson system and the Vibe Coding bank.
- `server`, `frontend` — unchanged since the 2026-11-21 store. See the store's `code-structure.md`.

### Build System
- **Type**: npm per package. The domain build runs `generate-citations.mjs --check`, `tsc`, then `scripts/check-lessons.mjs`.
- **Config Files**: unchanged from the store.
- **Build Dependencies**: `check-lessons.mjs` reads `server/src/domain/dist` (lines 9 to 12 of the script), so it needs `tsc` first.

### APIs Discovered
- No new API. The lesson routes are area-generic: `GET /api/lessons?area=vibe_coding` and `GET /api/track` serve a new area with no route change, because `areaOf('vibe-coding')` is `vibe_coding` (`lesson-view.ts:36`).

### Frameworks & Libraries
- No change. Vitest for `domain/tests` and `server/tests`.

### Test Coverage
- **Test Directories**: `domain/tests/`, `server/tests/`
- **Test Frameworks**: Vitest
- **Coverage Config**: present (from the store). No threshold.
- Literals a new lesson area must update:
  - `domain/tests/lessons.test.ts:15`: one ordered id literal of all 151 lessons today.
  - `domain/tests/lessons.test.ts:21-25`: the per-group reading order of each grouped area (QUIZ-782). A `vibe_coding` row goes here.
  - `domain/tests/lessons.test.ts:66-91`: the per-area block pattern (ids, five boss questions per lesson, group titles, `areaOf`, a bank length of 400).
  - `server/tests/role-track.test.js:78-79`: `{ agentic: 26, prompting: 35, evaluation: 24, fundamentals: 29, retrieval: 37 }`. A `vibe: counts['vibe-coding']` entry goes here.

### Code Quality Indicators
- **Linting**: `npm run lint:domain` (from the store).
- **CI/CD**: none, on purpose (QUIZ-044).
- **Documentation**: each area file opens with a comment that names its epic and plan note. Each batch has a `// ---- QUIZ-NNN: lessons X to Y, <category>. ----` marker and an exported `quizNNNLessons` array (`context_retrieval.ts:7`, `:350`).

### Technical Debt Signals
- `vibe-coding-categories.ts:16` says "the ledger holds 29 keyable claims". The ledger now has 84.
- `docs/research/practice/vibe_coding.md` Research log pass 8 says "40 of 40 questions key a strong or moderate claim". The bank now has 400 questions, and all 400 are keyed.
- `domain/tests/lessons.test.ts:14` names the test "lists the nine lessons in order". The literal holds 151 ids.
- The per-area hand lists in `index.ts`, `groups.ts` and `boss-fight.ts` remain (store debt item 5).

## Vibe Coding Area Facts

- **No Vibe Coding lesson exists.** No file `domain/src/lessons/vibe_coding.ts`, no `vibe_coding` key in `lessonGroups` or `lessonBanks`, and no `vibe_coding-NN` id in any lesson of any area.
- **Branch.** `vibe-coding` is on the AI-Assisted Developer track and depends on `prompting` (`role-track.ts:76`). The track page shows a Lessons link once `lessonCount` is above zero.
- **Citations.** `vibe_coding` is in `ENABLED_AREAS` (`generate-citations.mjs:37`), so its claims are in `citationsByStem` today.
- **Bank.** Four tier files of 100 questions each. Every question has two tags: a category from `VIBE_CODING_CATEGORIES` first, then a free tag. Each category has 80 questions.
- **Categories (lines), in reading order** (`vibe-coding-categories.ts:63-69`): Builders & Skills, Whole-App Generation, Checking Unread Code, Iteration & Repair, Prototype to Production. Five, not six.
- **Ledger.** Maturity L4, 8 passes, last researched 2026-11-11. 103 rows, `vibe_coding-01` to `vibe_coding-103`:
  - strong 1 (`-13`), moderate 83, folklore 11, contested 1 (`-32`), retired 7
  - folklore (myth candidates): `-05`, `-11`, `-20`, `-26`, `-28`, `-30`, `-34`, `-54`, `-59`, `-64`, `-66`
  - retired: `-48`, `-55`, `-56`, `-57`, `-58`, `-60`, `-91`
- **Keyable claims: 84** (strong or moderate, with one or more `:key` references). Each keys 4 or 5 questions. Every keyable claim keys questions of one category only. By the category of its keyed questions:
  - Builders & Skills, 17: `-01` to `-04`, `-29`, `-38` to `-40`, `-68` to `-70`, `-84`, `-85`, `-87`, `-93` to `-95`
  - Whole-App Generation, 19: `-13` to `-18`, `-37`, `-41` to `-44`, `-62`, `-63`, `-65`, `-81`, `-96` to `-99`
  - Checking Unread Code, 16: `-06`, `-19`, `-21`, `-22`, `-36`, `-45`, `-46`, `-53`, `-71` to `-76`, `-100`, `-101`
  - Iteration & Repair, 16: `-07`, `-23` to `-25`, `-27`, `-33`, `-47`, `-49`, `-61`, `-82`, `-83`, `-86`, `-88` to `-90`, `-92`
  - Prototype to Production, 16: `-08` to `-10`, `-12`, `-31`, `-35`, `-50` to `-52`, `-67`, `-77` to `-80`, `-102`, `-103`
- **What `check-lessons.mjs` enforces** (through `lessonProblems` in `lesson-check.ts`): known claim ids, no retired or unsupported claim, folklore only as the myth, every used claim in `claimIds`, game and bars values in the claim text, three game rounds, two or more picked games, a takeaway step, the page `order`, 900 words, 3 to 5 sentences a paragraph, one sentence per apply step, word limits on headlines (10), statements (20) and badges (8), no bank question stem in lesson text, one lesson per claim inside an area, and each lesson in exactly one group of its area. It then prints the untaught claim count per area that has lessons.
- **Shape of an area file** (`context_retrieval.ts`): an opening comment names the epic and the plan note. One `export const <camelCaseId>: Lesson` per lesson, under a batch marker. One `export const quizNNNLessons` array per batch ticket, three lessons a batch, the last batches two.
- **Registration of an area**: `index.ts` imports each `quizNNNLessons` and spreads it into `allLessons`. `groups.ts` imports the category tuple, adds a typed group helper, destructures the tuple, and adds one `<area>: [group(...)]` entry with a `// QUIZ-NNN` comment over each batch's ids. `boss-fight.ts` imports the four tier files and adds one `lessonBanks` entry.
- **Frontend**: `frontend/src/features/lessons/` holds no area string. A new area needs no frontend change.

## Handoff Summary
- **Intent-relevant finding**: the Vibe Coding area has no lessons and 84 keyable claims in five categories of 16 to 19 claims each (`docs/research/practice/vibe_coding.md`, rows `vibe_coding-01` to `-103`). A new area is one file `domain/src/lessons/vibe_coding.ts`, three hand-list edits (`index.ts:24-27` pattern, `groups.ts:35-37` and `:39`, `boss-fight.ts:20-23` and `:39`) and four test literals (`lessons.test.ts:15`, `:21-25`, a new per-area block, `role-track.test.js:78-79`). No route, schema or frontend change is needed.
- **Risks / follow-up**:
  - Two stale counts (`vibe-coding-categories.ts:16`, ledger pass 8) disagree with the bank and ledger on disk. The plan must count from the ledger rows, not from those comments.
  - The ledger header puts security, code quality, productivity, review and agent loops in other ledgers (ADR 0003). Lesson text must stay inside the `vibe_coding` rows.
  - `claimsWithoutLesson` treats a claim as taught when any lesson of any area names it. No other area names a `vibe_coding` claim today.
  - 20 keyable claims key 4 questions, and the other 64 key 5. A lesson of two or more claims fills a five-question boss fight, which the per-area test pins.
