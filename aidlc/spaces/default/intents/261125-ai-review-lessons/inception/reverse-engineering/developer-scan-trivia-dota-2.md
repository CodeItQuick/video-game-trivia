# Developer Code Scan: Reviewing AI-Generated Code Lessons

- Intent: `ai-review-lessons` (Minimal depth)
- Repo: trivia-dota-2 (registered repo)
- Commit: 187e966106406fb5d0ac2764b00eeef067625633
- Date: 2026-11-25
- Breadth: focused scan. The store was from intent `ai-workflow-lessons` at commit 7e88bd15. E58 added the `ai_workflow` lessons after that commit, so the store was STALE for the lesson wiring.

## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**:
  - domain/src/ai_code_review_questions/ (`ai-code-review-categories.ts` in full, the first tag of all 400 questions, the default export of each tier file)
  - domain/src/questioners/ai-code-review-questioner.ts
  - docs/research/practice/ai_code_review.md (header, ADR 0003 lines, every Claims ledger row, Research log, Open gaps)
  - domain/src/lessons/index.ts (the import blocks, `allLessons`)
  - domain/src/lessons/groups.ts (the imports, the doc comment, the helpers, the destructures, the `ai_workflow` entry)
  - domain/src/lessons/boss-fight.ts (the tier imports, `lessonBanks`)
  - domain/src/lessons/ai_workflow.ts (the head comment, the batch markers, the lesson count, the claim ids)
  - domain/tests/lessons.test.ts (the id literal, the reading-order table, the `ai_workflow` block)
  - server/tests/role-track.test.js (the lessonCount block)
- **Skimmed only**:
  - domain/src/role-track.ts (the `ai-code-review` branch line)
  - domain/src/questioners/questioner-factory.ts (the `ai-code-review` entry)
  - scripts/generate-citations.mjs (`ENABLED_AREAS`)
  - domain/src/lessons/llm_fundamentals.ts (one search for `llm_fundamentals-32`)
  - .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs (ran it, read-only)
- **Left out**:
  - server/src/domain/dist/ (build output, read only by the script above)
  - server/public/ (build output)
  - node_modules/
  - .claude/ and aidlc/ (AI-DLC install), except the script above and the code knowledge base

### Packages Found
- `domain` — library — TypeScript — banks, lessons, generated citations. This scan touches only its lesson wiring and the Reviewing AI-Generated Code bank.
- `server`, `frontend` — unchanged. See the store's `code-structure.md`.

### Build System
- **Type**: npm per package. Unchanged from the store.
- **Config Files**: unchanged.
- **Build Dependencies**: `claims-without-lesson.mjs` reads the built `server/src/domain/dist`. Its output below comes from the dist on disk at this commit.

### APIs Discovered
- No new API. `areaOf('ai-code-review')` is `ai_code_review`. `GET /api/lessons?area=ai_code_review` and `GET /api/track` serve the area with no route change.

### Frameworks & Libraries
- No change. Vitest for `domain/tests` and `server/tests`.

### Test Coverage
- **Test Directories**: `domain/tests/`, `server/tests/`
- **Test Frameworks**: Vitest
- **Coverage Config**: present (from the store). No threshold.
- Literals a new lesson area must update (state after E58):
  - `domain/tests/lessons.test.ts:15`: one ordered id literal of all 287 lessons. The last id is `'confidence-and-critical-thinking'`. The `ai_code_review` ids go at the end.
  - `domain/tests/lessons.test.ts:21-29`: the `it.each` table of the per-group reading order, newest area first. `ai_workflow` is at line 22. An `ai_code_review` row goes at line 22.
  - `domain/tests/lessons.test.ts:179-203`: the `ai_workflow` block, the latest per-area pattern. It pins the 35 ids, 35 boss counts of 5, the five group titles, `areaOf('ai-workflow')` and a bank length of 400. A new block goes after line 203, before the tool selection toggle block at line 205.
  - `server/tests/role-track.test.js:85-86`: `{ agentic: 26, prompting: 35, evaluation: 24, fundamentals: 29, retrieval: 37, vibe: 26, specs: 35, apis: 40, workflow: 35 }`. An entry such as `review: counts['ai-code-review']` goes on line 85, and its count on line 86.

### Code Quality Indicators
- **Linting**: `npm run lint:domain` (from the store).
- **CI/CD**: none, on purpose (QUIZ-044).
- **Documentation**: `ai_workflow.ts` opens with a comment that names E58 and its plan note (`docs/notes/2026-11-24-ai-workflow-lesson-plan.md`). E58 wrote 35 lessons in twelve batches (QUIZ-828 to QUIZ-839). Eleven batches held three lessons, and the last held two. Markers name two categories where a batch spans a group boundary.

### Technical Debt Signals
- Ledger Open gaps says "the 98 keyable claims" and "Twenty-two claims carry the ceiling of five". The ledger holds 97 keyable claims (`-24` is retired), and 23 claims key five questions (`-92` gained the rewritten `junior.ts#9`).
- Ledger Open gaps, "Every line is at the gate of sixteen after pass 8": Human Review now holds 15 keyable claims, because the retired `-24` was one of them.
- Research log pass 9 says "40 of 40 questions" and "62 keyable claims uncovered". That is history. The bank holds 400 questions, all keyed.
- The ledger header says "Last researched: 2026-11-01", but the QUIZ-493 edits are dated 2026-11-09.
- `ai-code-review-categories.ts:5-6` says "six free first tags across forty questions". That is history, and it carries no stale claim count.
- `domain/tests/lessons.test.ts:14` names the test "lists the nine lessons in order". The literal holds 287 ids.
- The per-area hand lists in `index.ts`, `groups.ts` and `boss-fight.ts` remain (store debt item 5).

## Reviewing AI-Generated Code Area Facts

- **No `ai_code_review` lesson exists.** No file `domain/src/lessons/ai_code_review.ts`, no `ai_code_review` key in `lessonGroups` or `lessonBanks`. No lesson of any area names an `ai_code_review-` claim.
- **Branch.** `ai-code-review` is on the AI-Assisted Developer track and depends on `prompting` (`role-track.ts:74`).
- **Questioner.** `AICodeReviewQuestioner` extends `TieredQuestioner` with the four tier files and `AI_CODE_REVIEW_CATEGORIES`. The factory maps `'ai-code-review'` to it (`questioner-factory.ts:68`).
- **Citations.** `ai_code_review` is in `ENABLED_AREAS` (`generate-citations.mjs:44`).
- **Bank.** Four tier files of 100 questions each, default exports `aiCodeReviewJuniorQuestions` and so on. Every question has two tags, a category first. Questions per category: Generated Code Defects 66, Verification & Tests 67, Human Review 67, Trust & Acceptance 67, AI Reviewers 67, Pull Request Outcomes 66. Each tier holds 16 to 18 of each category.
- **Categories (lines), in reading order** (`ai-code-review-categories.ts:54-61`): Generated Code Defects, Verification & Tests, Human Review, Trust & Acceptance, AI Reviewers, Pull Request Outcomes. Six categories. The file records ten rejected lines (QUIZ-397).
- **Ledger.** Maturity L4, 9 passes, last researched 2026-11-01. 118 rows, `ai_code_review-01` to `-118`:
  - strong 9 (`-01`, `-02`, `-08`, `-09`, `-10`, `-62`, `-86`, `-88`, `-111`), moderate 88, folklore 13, contested 7, retired 1 (`-24`), unsupported 0
  - folklore (myth candidates), by the category of the questions they distract: Verification & Tests `-39`, `-40`, `-68`. Human Review `-41`, `-79`, `-80`. Trust & Acceptance `-43`, `-44`, `-75`. AI Reviewers `-45`. Pull Request Outcomes `-47`. Two rows span two lines: `-46` (AI Reviewers and Human Review) and `-78` (Human Review and Pull Request Outcomes). Generated Code Defects has none. They key distractors only (118 distractor references).
  - contested: `-28`, `-37`, `-42`, `-56`, `-65`, `-77`, `-89`. They key no question.
- **Keyable claims: 97** (strong or moderate, with one or more `:key` references). Every strong and moderate row keys a question. The 97 claims carry 400 key references, one for each question. Every keyable claim keys questions of one category only. By category:
  - Generated Code Defects, 16: `-01` to `-06`, `-62` to `-64`, `-86` to `-88`, `-90`, `-91`, `-111`, `-112`
  - Verification & Tests, 16: `-08` to `-12`, `-14`, `-66`, `-67`, `-69` to `-73`, `-104` to `-106`
  - Human Review, 15: `-07`, `-16` to `-19`, `-30`, `-51`, `-58`, `-59`, `-92` to `-94`, `-116` to `-118`
  - Trust & Acceptance, 16: `-20` to `-23`, `-25`, `-38`, `-74`, `-76`, `-81` to `-85`, `-107` to `-109`
  - AI Reviewers, 18: `-13`, `-15`, `-26`, `-27`, `-29`, `-31`, `-48` to `-50`, `-61`, `-95` to `-98`, `-110`, `-113` to `-115`
  - Pull Request Outcomes, 16: `-32` to `-36`, `-52` to `-55`, `-57`, `-60`, `-99` to `-103`
- **Keys per claim.** 2 claims key 1 question (`-22` `mid.ts#9`, `-33`). 5 claims key 3 (`-48`, `-61`, `-97`, `-98`, `-113`). 67 claims key 4. 23 claims key 5 (`-02`, `-07`, `-09`, `-10`, `-16`, `-17`, `-18`, `-20`, `-21`, `-23`, `-25`, `-30`, `-32`, `-35`, `-36`, `-38`, `-53`, `-67`, `-82`, `-92`, `-93`, `-99`, `-111`).
- **Untaught claims.** `node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs ai_code_review` printed "ai_code_review: 97 claims have no lesson" and exited 0. The list is all 97 keyable claims.
- **Registration of an area, from the AI-Assisted Workflow wiring**:
  - `index.ts:31`: one import line of the batch arrays from `./ai_workflow.js`. `index.ts:87-98`: one `...quizNNNLessons,` spread a line at the end of `allLessons`, before `];` at line 99.
  - `groups.ts:9`: the import of the category tuple and its type. `groups.ts:25`: the doc comment line that names the plan note. `groups.ts:59`: a typed helper (`workflowGroup`). `groups.ts:61`: a destructure of the tuple. `groups.ts:409-455`: the `ai_workflow: [...]` entry, last before `};` at line 456.
  - `boss-fight.ts:36-39`: four tier imports. `boss-fight.ts:63`: one `lessonBanks` entry, before `};` at line 64.

## Overlap Risk

- The ledger header (ADR 0003) names four neighbours:
  - `security` keeps every claim whose outcome is a vulnerability (`security-40`, `-48`, `-68`, `-69`, `-75`, `-135`).
  - `code_quality` keeps defect density and quality impact (`code_quality-29`, `-84`, `-104`). This ledger keeps the kind of defect and whether review finds it.
  - `prompting` keeps `prompting-26`, `-27` and `-30`. QUIZ-590 settles `prompting-73` to `-76` against `-06` and `-56` here.
  - `ai_workflow`: QUIZ-493 gave suggestion acceptance (`-22`) and pull request outcomes (`-33`) to this ledger and retired `ai_workflow-22` and `-31`. `-24` here is retired for `ai_workflow-08`.
- `vibe_coding` is not in the ledger header. The categories file names it (Unreviewed Generated Apps rejected), with `agentic_coding`, `llm_evaluation` and `llm_fundamentals`. The `vibe_coding` ledger header gives review findings to `ai_code_review`.
- Taught neighbours, which now have lessons:
  - `ai_workflow-08` (where developer time goes, the duplicate of retired `-24`) is taught in `where-the-time-goes` (`ai_workflow.ts`). The E58 Workload & Reliance lessons `the-verification-load`, `trust-in-the-assistant` and `how-ai-code-gets-checked` sit next to Human Review and Trust & Acceptance. Lesson text must stay inside the `ai_code_review` rows.
  - `ai_code_review-10` duplicates `llm_fundamentals-32` (Open gaps). `llm_fundamentals-32` is taught in `checking-its-own-work` (`llm_fundamentals.ts`).
- No lesson names a retired row (`ai_code_review-24`, `ai_workflow-22`, `ai_workflow-31`).

## Handoff Summary
- **Intent-relevant finding**: the Reviewing AI-Generated Code area has no lessons and 97 keyable claims in six categories of 15 to 18 claims each (`docs/research/practice/ai_code_review.md`). `claims-without-lesson.mjs ai_code_review` reports 97. A new area is one file `domain/src/lessons/ai_code_review.ts`, three hand-list edits (`index.ts:31` and `:87-98` pattern, `groups.ts:9`, `:25`, `:59`, `:61` and `:409-456`, `boss-fight.ts:36-39` and `:63`) and four test literals (`lessons.test.ts:15`, `:22`, a new per-area block after `:203`, `role-track.test.js:85-86`). No route, schema or frontend change is needed.
- **Risks / follow-up**:
  - `-22` and `-33` key one question each. A lesson that holds either one needs other claims to fill the five boss questions that the per-area test pins.
  - The area is a little smaller than AI-Assisted Workflow per line: 97 claims in six groups. With two to four claims a lesson, the plan holds about 30 to 40 lessons.
  - The ledger Open gaps counts (98 keyable, 22 at five keys, Human Review 16) disagree with the rows. The plan must count from the ledger rows and the bank.
  - 13 folklore rows can be myths. Generated Code Defects has no folklore row. Seven contested rows and one retired row cannot be a claim or a myth.
  - Many rows name a 2022-2024 model, and some rest on non-code tasks (`-38`, `-81`, `-82`, `-85`). A lesson sentence must not move a finding to a newer model or to code when its row does not.
