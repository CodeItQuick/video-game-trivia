# Developer Code Scan: AI-Assisted Workflow Lessons

- Intent: `ai-workflow-lessons` (express scope, Minimal depth)
- Repo: trivia-dota-2 (unrecorded project-root repo)
- Commit: 7e88bd15db9e626323d60980d12b5d28d78c00ee
- Date: 2026-11-24
- Breadth: focused scan. The store was from commit cf4d359d. E57 added the `llm_apis` lessons after that commit, so the store was STALE for the lesson wiring.

## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**:
  - domain/src/ai_workflow_questions/ (`ai-workflow-categories.ts` in full, the first tag of all 400 questions, the default export of each tier file)
  - domain/src/questioners/ai-workflow-questioner.ts
  - docs/research/practice/ai_workflow.md (header, ADR 0003 lines, every Claims ledger row, Research log, the head of Open gaps)
  - domain/src/lessons/index.ts, domain/src/lessons/boss-fight.ts (the import blocks, `allLessons`, `lessonBanks`)
  - domain/src/lessons/groups.ts (the imports, the doc comment, the helpers, the destructures, the `llm_apis` entry)
  - domain/src/lessons/llm_apis.ts (the head comment, the batch markers, the lesson count)
  - domain/tests/lessons.test.ts (the id literal, the reading-order table, the `llm_apis` block)
  - server/tests/role-track.test.js (the lessonCount block)
- **Skimmed only**:
  - domain/src/role-track.ts (the AI-Assisted Developer branch list)
  - domain/src/questioners/questioner-factory.ts (the `ai-workflow` entry)
  - domain/src/lessons/lesson-view.ts (`areaOf`)
  - the categories files of `vibe_coding`, `prompting` and `ai_code_review` (their `ai_workflow` overlap comments)
  - docs/research/practice/vibe_coding.md (its `ai_workflow` lines)
  - scripts/generate-citations.mjs (`ENABLED_AREAS`)
  - server/src/domain/dist/ai_workflow_questions/ (read by a key count script)
  - .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs (ran it, read-only)
- **Left out**:
  - server/public/ (build output)
  - node_modules/
  - .claude/ and aidlc/ (AI-DLC install), except the script above

### Packages Found
- `domain` — library — TypeScript — banks, lessons, generated citations. This scan touches only its lesson wiring and the AI-Assisted Workflow bank.
- `server`, `frontend` — unchanged. See the store's `code-structure.md`.

### Build System
- **Type**: npm per package. Unchanged from the store.
- **Config Files**: unchanged.
- **Build Dependencies**: `claims-without-lesson.mjs` and the key count read the built `server/src/domain/dist`. The counts below come from the dist on disk at this commit. The dist tier files are CommonJS (`exports.default`).

### APIs Discovered
- No new API. `areaOf('ai-workflow')` is `ai_workflow` (`lesson-view.ts:36-38`). `GET /api/lessons?area=ai_workflow` and `GET /api/track` serve the area with no route change.

### Frameworks & Libraries
- No change. Vitest for `domain/tests` and `server/tests`.

### Test Coverage
- **Test Directories**: `domain/tests/`, `server/tests/`
- **Test Frameworks**: Vitest
- **Coverage Config**: present (from the store). No threshold.
- Literals a new lesson area must update (state after E57):
  - `domain/tests/lessons.test.ts:15`: one ordered id literal of all 252 lessons. The last id is `'what-an-integration-costs-to-keep'`. The `ai_workflow` ids go at the end.
  - `domain/tests/lessons.test.ts:21-28`: the `it.each` table of the per-group reading order. The rows are `llm_apis` (line 22), `agent_specs`, `vibe_coding`, `context_retrieval`, `llm_fundamentals`, `llm_evaluation`, newest first. An `ai_workflow` row goes at line 22.
  - `domain/tests/lessons.test.ts:151-175`: the `llm_apis` block, the latest per-area pattern. It pins the 40 ids, `[5, 5, ...]` boss questions (40 entries), the six group titles, `areaOf('llm-apis')` and a bank length of 400. A new block goes after line 175, before the tool selection toggle block at line 177.
  - `server/tests/role-track.test.js:78-79`: `{ agentic: 26, prompting: 35, evaluation: 24, fundamentals: 29, retrieval: 37, vibe: 26, specs: 35, apis: 40 }`. An entry such as `workflow: counts['ai-workflow']` goes on line 78, and its count on line 79.

### Code Quality Indicators
- **Linting**: `npm run lint:domain` (from the store).
- **CI/CD**: none, on purpose (QUIZ-044).
- **Documentation**: `llm_apis.ts` opens with a comment that names E57 and its plan note. Each batch has a `// ---- QUIZ-NNN: lessons X to Y, <category>. ----` marker and an exported `quizNNNLessons` array. E57 wrote 40 lessons in fourteen batches (QUIZ-811 to QUIZ-824). Twelve batches held three lessons, and the last two held two.

### Technical Debt Signals
- `ai-workflow-categories.ts:16-17` says "Five and not six, because the ledger holds 22 keyable claims". The ledger now holds 113. The comment is history, and the five lines stay.
- Ledger Open gaps, pass 8 paragraph: "The 30 new rows key no question yet. Round 2 is where they first key." That is stale. All 113 keyable claims key questions now, and the bank holds 400 questions. Research log pass 7 says "40 of 40 questions" and "61 keyable claims uncovered", which is history.
- The ledger header says that every claim names its model generation. `ai_workflow-28` (folklore) names no model and no year. 59 rows name a year or a model class but no model by name.
- `domain/tests/lessons.test.ts:14` names the test "lists the nine lessons in order". The literal holds 252 ids.
- The per-area hand lists in `index.ts`, `groups.ts` and `boss-fight.ts` remain (store debt item 5).

## AI-Assisted Workflow Area Facts

- **No AI-Assisted Workflow lesson exists.** No file `domain/src/lessons/ai_workflow.ts`, no `ai_workflow` key in `lessonGroups` or `lessonBanks`.
- **Branch.** `ai-workflow` is on the AI-Assisted Developer track and depends on `prompting` (`role-track.ts:75`). No branch depends on it. The track page shows a Lessons link once `lessonCount` is above zero.
- **Questioner.** `AIWorkflowQuestioner` extends `TieredQuestioner` with the four tier files and `AI_WORKFLOW_CATEGORIES` (`ai-workflow-questioner.ts`). The factory maps `'ai-workflow'` to it (`questioner-factory.ts:63`).
- **Citations.** `ai_workflow` is in `ENABLED_AREAS` (`generate-citations.mjs:37`), so its claims are in `citationsByStem` and its folklore rows are in `folklore-claims.ts`.
- **Bank.** Four tier files of 100 questions each, each a default export (`aiWorkflowJuniorQuestions` and so on). Every question has two tags: a category first, then a free tag. Each category has 80 questions.
- **Categories (lines), in reading order** (`ai-workflow-categories.ts:70-76`): Productivity & Measurement, Task & Setting Fit, Learning & Skill Formation, Comprehension & Onboarding, Workload & Reliance. Five categories. The file records the rejected lines (QUIZ-410).
- **Ledger.** Maturity L4, 8 passes, last researched 2026-11-09. 128 rows, `ai_workflow-01` to `ai_workflow-128`:
  - strong 3 (`-01`, `-02`, `-10`), moderate 110, folklore 9, contested 4, retired 2 (`-22`, `-31`), unsupported 0
  - folklore (myth candidates), by category of the questions they distract: Productivity & Measurement `-07`, `-27`, `-28` (`-28` also distracts a Workload & Reliance question). Learning & Skill Formation `-15`, `-52`, `-54`, `-56`. Comprehension & Onboarding `-20`. Workload & Reliance `-61`. Task & Setting Fit has none. They key distractors only.
  - contested: `-05` (who gains most, decided by the measure), `-13` (loss after access ends, decided by the outcome), `-21` (entry-level hiring, decided by country and data source), `-35` (prior knowledge and retention). They key no question.
  - Model names: 69 rows name a tool or model by name (for example 2022 Copilot, Cursor with Claude 3.5 and 3.7 Sonnet, ChatGPT-4.5). 59 name none. 58 of those 59 name a year ("2025 to 2026 assistants", "late-2025 chat assistant"). `-28` names neither. 127 of 128 rows name a year.
- **Keyable claims: 113** (strong or moderate, with one or more `:key` references). Every strong and moderate row keys a question. The 113 claims carry 400 key references, one for each question. Every keyable claim keys questions of one category only. By category:
  - Productivity & Measurement, 22: `-01`, `-02`, `-06`, `-26`, `-30`, `-32`, `-46`, `-47`, `-49`, `-64`, `-81` to `-87`, `-99` to `-103`
  - Task & Setting Fit, 23: `-03`, `-04`, `-23` to `-25`, `-48`, `-50`, `-51`, `-66` to `-69`, `-71`, `-80`, `-97`, `-98`, `-104` to `-110`
  - Learning & Skill Formation, 24: `-10`, `-11`, `-14`, `-33`, `-34`, `-36` to `-38`, `-53`, `-55`, `-57`, `-58`, `-89` to `-94`, `-111` to `-116`
  - Comprehension & Onboarding, 22: `-12`, `-17` to `-19`, `-42` to `-45`, `-72` to `-79`, `-117` to `-122`
  - Workload & Reliance, 22: `-08`, `-09`, `-16`, `-29`, `-39` to `-41`, `-59`, `-60`, `-62`, `-63`, `-65`, `-70`, `-88`, `-95`, `-96`, `-123` to `-128`
- **Untaught claims.** `node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs ai_workflow` printed "ai_workflow: 113 claims have no lesson" and exited 0. The list is all 113 keyable claims.
- **Keys per claim.** 52 claims key 3 questions. 61 claims key 4. No claim keys 2 or 5.
- **Registration of an area, from the LLM APIs wiring**:
  - `index.ts:30`: one import line of the batch arrays from `./llm_apis.js`. `index.ts:72-85`: one `...quizNNNLessons,` spread a line at the end of `allLessons`, before `];` at line 86.
  - `groups.ts:8`: the import of the category tuple and its type. `groups.ts:23`: the doc comment line that names the plan note. `groups.ts:53`: a typed helper (`apisGroup`). `groups.ts:55`: a destructure of the tuple. `groups.ts:349-402`: the `llm_apis: [...]` entry, last before `};` at line 403.
  - `boss-fight.ts:32-35`: four tier imports. `boss-fight.ts:58`: one `lessonBanks` entry, before `};` at line 59.

## Overlap Risk

- No lesson of any area names an `ai_workflow` claim. A search of `domain/src/lessons/` for `ai_workflow-` finds nothing, and the script counts all 113 keyable claims as untaught.
- No lesson names a retired duplicate of an `ai_workflow` row (`prompting-20` to `-23`, `-25`, `-28`, `-31`, `ai_code_review-24`).
- Vibe Coding lessons sit next to two lines. `vibe_coding.md:32` gives productivity, time saved and skill atrophy to `ai_workflow`. `vibe_coding-22` (novices understood generated code in 32.5 percent of instances) is near Comprehension & Onboarding. Lesson text must stay inside the `ai_workflow` rows.
- The ledger header (ADR 0003) gives these subjects to other ledgers:
  - `code_quality` keeps the quality of AI-written code: defect density, complexity, smells and maintainability (`code_quality-29`, `-84`, `-104`). This ledger grades time only as measured in trials.
  - `security` keeps the security of generated code and the overconfidence of assistant users about it (`security-48`, `-68`, `-75`, `-135`).
  - `ai_code_review` keeps review of AI output as a review task, suggestion acceptance and pull request outcomes (`-22` and `-31` here are retired for it), and trust as a review decision. This ledger keeps reliance while authoring (`-16`, `-29`).
  - `prompting-20` to `-23`, `-25`, `-28` and `-31` are retired as duplicates of rows here, and `prompting-24` moved here as `-32`.
  - The categories file, not the ledger header, adds `agentic_coding`: it keeps agent loops, guardrails and delegation. The effect of agent adoption on newcomers (`-19`) stays here.
  - This ledger owns measured productivity, learning, self-estimates and where developer time goes.

## Handoff Summary
- **Intent-relevant finding**: the AI-Assisted Workflow area has no lessons and 113 keyable claims in five categories of 22 to 24 claims each (`docs/research/practice/ai_workflow.md`, rows `ai_workflow-01` to `-128`). `claims-without-lesson.mjs ai_workflow` reports 113. A new area is one file `domain/src/lessons/ai_workflow.ts`, three hand-list edits (`index.ts:30` and `:72-85` pattern, `groups.ts:8`, `:23`, `:53`, `:55` and `:349-403`, `boss-fight.ts:32-35` and `:58`) and four test literals (`lessons.test.ts:15`, `:22`, a new per-area block after `:175`, `role-track.test.js:78-79`). No route, schema or frontend change is needed.
- **Risks / follow-up**:
  - Every claim keys 3 or 4 questions, so a lesson of two claims or more fills the five boss questions that the per-area test pins. A lesson of one claim gets only 3 or 4.
  - The area is a little smaller than LLM APIs: 113 claims against 117, in five groups, not six. With two to five claims a lesson, the plan holds about 35 to 40 lessons.
  - The categories comment ("22 keyable claims") and the ledger Open gaps ("key no question yet") disagree with the bank on disk. The plan must count from the ledger rows and the bank.
  - 9 folklore rows can each be the myth of one lesson. Task & Setting Fit has no folklore row. Four contested rows and two retired rows cannot be used as a claim or a myth.
  - Many rows are student or education studies (`-10`, `-11`, `-16`, `-33`, `-34`), and their boundaries say so. A lesson sentence must not generalize a student finding to professionals.
  - 59 rows name no model by name. A lesson sentence must not add a model name that its row does not give.
