# Developer Code Scan: Building on LLM APIs Lessons

- Intent: `llm-apis-lessons` (express scope, Minimal depth)
- Repo: trivia-dota-2 (unrecorded project-root repo)
- Commit: cf4d359dee75fe7e5171650838473069084c0891
- Date: 2026-11-22
- Breadth: focused scan. The store was from commit 5815850f. E56 added the `agent_specs` area after that commit, so the store was STALE for the lesson wiring.

## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**:
  - domain/src/llm_apis_questions/ (`llm-apis-categories.ts` in full, the first tag of all 400 questions, the default export of each tier file)
  - domain/src/questioners/llm-apis-questioner.ts
  - docs/research/practice/llm_apis.md (header, ADR 0003 lines, every Claims ledger row, Research log, Open gaps)
  - domain/src/lessons/index.ts, domain/src/lessons/boss-fight.ts (the import block and `lessonBanks`)
  - domain/src/lessons/groups.ts (the imports, the helpers, the destructures, the `agent_specs` entry)
  - domain/tests/lessons.test.ts (the id literal, the reading-order table, the `agent_specs` block)
  - server/tests/role-track.test.js (the lessonCount block)
- **Skimmed only**:
  - domain/src/lessons/agent_specs.ts (head comment and batch markers)
  - domain/src/lessons/agentic_coding.ts (the `tool-selection` lesson)
  - domain/src/lessons/lesson-view.ts (`areaOf`)
  - domain/src/role-track.ts (the AI-Assisted Developer branch list)
  - domain/src/questioners/questioner-factory.ts (the `llm-apis` entry)
  - the categories files of `agentic_coding`, `context_retrieval` and `llm_fundamentals` (the `llm_apis` overlap comments)
  - docs/research/practice/agentic_coding.md (the `llm_apis` duplicate rows)
  - scripts/generate-citations.mjs (`ENABLED_AREAS`)
  - server/src/domain/dist/llm_apis_questions/ (read by a key count script)
  - .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs (ran it, read-only)
- **Left out**:
  - server/public/ (build output)
  - node_modules/
  - .claude/ and aidlc/ (AI-DLC install), except the script above

### Packages Found
- `domain` — library — TypeScript — banks, lessons, generated citations. This scan touches only its lesson wiring and the LLM APIs bank.
- `server`, `frontend` — unchanged. See the store's `code-structure.md`.

### Build System
- **Type**: npm per package. Unchanged from the store.
- **Config Files**: unchanged.
- **Build Dependencies**: `claims-without-lesson.mjs` and the key count read the built `server/src/domain/dist`. The counts below come from the dist on disk at this commit.

### APIs Discovered
- No new API. `areaOf('llm-apis')` is `llm_apis` (`lesson-view.ts:36-38`, a `-` to `_` replace). `GET /api/lessons?area=llm_apis` and `GET /api/track` serve the area with no route change.

### Frameworks & Libraries
- No change. Vitest for `domain/tests` and `server/tests`.

### Test Coverage
- **Test Directories**: `domain/tests/`, `server/tests/`
- **Test Frameworks**: Vitest
- **Coverage Config**: present (from the store). No threshold.
- Literals a new lesson area must update:
  - `domain/tests/lessons.test.ts:15`: one ordered id literal of all 212 lessons today. The `llm_apis` ids go at the end, after `'what-spec-driven-tools-deliver'`.
  - `domain/tests/lessons.test.ts:21-27`: the `it.each` table of the per-group reading order. The rows are `agent_specs` (line 22), `vibe_coding`, `context_retrieval`, `llm_fundamentals`, `llm_evaluation`, newest first. An `llm_apis` row goes at line 22.
  - `domain/tests/lessons.test.ts:123-147`: the `agent_specs` block, the latest per-area pattern. It pins the ids, `[5, 5, ...]` boss questions per lesson (35 entries), the group titles, `areaOf('agent-specs')` and a bank length of 400. A new block goes after line 147, before the tool selection toggle block at line 149.
  - `server/tests/role-track.test.js:78-79`: `{ agentic: 26, prompting: 35, evaluation: 24, fundamentals: 29, retrieval: 37, vibe: 26, specs: 35 }`. An entry such as `apis: counts['llm-apis']` goes on line 78, and its count on line 79.

### Code Quality Indicators
- **Linting**: `npm run lint:domain` (from the store).
- **CI/CD**: none, on purpose (QUIZ-044).
- **Documentation**: `agent_specs.ts` opens with a comment that names E56 and its plan note. Each batch has a `// ---- QUIZ-NNN: lessons X to Y, <category>. ----` marker and an exported `quizNNNLessons` array. A marker names two categories when a batch spans a group boundary (QUIZ-802, QUIZ-804, QUIZ-806).

### Technical Debt Signals
- `docs/research/practice/llm_apis.md` header says 7 passes. Research log pass 7 says "40 of 40 questions" and "77 keyable claims listed as uncovered". The bank now has 400 questions, all keyed by 117 claims. The Open gaps paragraph "After E30" holds the current count.
- `llm-apis-categories.ts:5-6` says "seven free first tags, and eighteen tags in all, across forty questions". That is history. The comment does not state the current count.
- The ledger header says that every claim names its model generation. Four folklore rows (`-13`, `-20`, `-40`, `-44`) name no model and no year. `-17` names models (Gemini 2.5 Pro, GPT-5-Thinking, o3-mini) and no year.
- `domain/tests/lessons.test.ts:14` names the test "lists the nine lessons in order". The literal holds 212 ids.
- The per-area hand lists in `index.ts`, `groups.ts` and `boss-fight.ts` remain (store debt item 5).

## LLM APIs Area Facts

- **No LLM APIs lesson exists.** No file `domain/src/lessons/llm_apis.ts`, no `llm_apis` key in `lessonGroups` or `lessonBanks`.
- **Branch.** `llm-apis` is on the AI-Assisted Developer track and depends on `llm-fundamentals` (`role-track.ts:77`). `agentic-coding` depends on it (`role-track.ts:78`). The track page shows a Lessons link once `lessonCount` is above zero.
- **Questioner.** `LLMApisQuestioner` extends `TieredQuestioner` with the four tier files and `LLM_APIS_CATEGORIES` (`llm-apis-questioner.ts`). The factory maps `'llm-apis'` to it (`questioner-factory.ts:67`).
- **Citations.** `llm_apis` is in `ENABLED_AREAS` (`generate-citations.mjs:37`), so its claims are in `citationsByStem` and its folklore rows are in `folklore-claims.ts`.
- **Bank.** Four tier files of 100 questions each, each a default export (`llmApisJuniorQuestions` and so on). Every question has two tags: a category first, then a free tag. Four categories have 67 questions and two have 66.
- **Categories (lines), in reading order** (`llm-apis-categories.ts:64-71`): Tool Calling & Selection (67), Structured Output & Schemas (67), Caching & Reuse (67), Cost & Model Selection (67), Latency & Streaming (66), Failures & Maintenance (66). Six categories. The file records twelve rejected lines (QUIZ-384).
- **Ledger.** Maturity L4, 7 passes, last researched 2026-11-01. 131 rows, `llm_apis-01` to `llm_apis-131`:
  - strong 8 (`-01`, `-02`, `-15`, `-28`, `-30`, `-32`, `-35`, `-51`), moderate 109, folklore 13, contested 1, retired 0, unsupported 0
  - folklore (myth candidates), by category: Tool Calling `-13`. Structured Output `-20`, `-82`. Caching `-40`, `-90`. Cost `-33`, `-75`, `-78`, `-80`. Latency `-26`, `-81`. Failures `-44`, `-100`. They key distractors only.
  - contested: `-24` (the format tax, decided by model capacity). It keys no question.
  - Model names: 38 rows name a model by name (for example GPT-4o, Claude Sonnet 4.6, Qwen2.5). 93 rows name no model by name. 89 of those 93 name a year or a model class ("2025 models", "19 frontier and open-weight models in 2026"). 4 rows name no model and no year: `-13`, `-20`, `-40`, `-44`, all folklore. 126 of 131 rows name a year.
- **Keyable claims: 117** (strong or moderate, with one or more `:key` references). Every strong and moderate row keys a question. The 117 claims carry 400 key references, one for each question. Every keyable claim keys questions of one category only. By category:
  - Tool Calling & Selection, 21: `-01` to `-12`, `-92` to `-97`, `-124`, `-128`, `-131`
  - Structured Output & Schemas, 22: `-14` to `-19`, `-21` to `-23`, `-50` to `-59`, `-127`, `-129`, `-130`
  - Caching & Reuse, 19: `-35` to `-39`, `-83` to `-89`, `-91`, `-116` to `-121`
  - Cost & Model Selection, 19: `-30` to `-32`, `-34`, `-60` to `-67`, `-74`, `-76`, `-77`, `-79`, `-115`, `-122`, `-123`
  - Latency & Streaming, 19: `-25`, `-27` to `-29`, `-68` to `-73`, `-108` to `-114`, `-125`, `-126`
  - Failures & Maintenance, 17: `-41` to `-43`, `-45` to `-49`, `-98`, `-99`, `-101` to `-107`
- **Untaught claims.** `node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs llm_apis` printed "llm_apis: 116 claims have no lesson" and exited 0. The list is the 117 keyable claims less `llm_apis-01`. The ids: `-02` to `-12`, `-14` to `-19`, `-21` to `-23`, `-25`, `-27` to `-32`, `-34` to `-39`, `-41` to `-43`, `-45` to `-74`, `-76`, `-77`, `-79`, `-83` to `-89`, `-91` to `-99`, `-101` to `-131`.
- **Keys per claim.** 68 claims key 3 questions. 49 claims key 4. No claim keys 2 or 5. Agent Specs had 2 to 5.
- **Registration of an area, from the Agent Specs wiring**:
  - `index.ts:29`: one import line of the batch arrays from `./agent_specs.js`. `index.ts:59-70`: one `...quizNNNLessons,` spread a line at the end of `allLessons`, before `];` at line 71.
  - `groups.ts:7`: the import of the category tuple and its type. `groups.ts:21`: the doc comment line that names the plan note. `groups.ts:47`: a typed helper (`specsGroup`). `groups.ts:49`: a destructure of the tuple. `groups.ts:294-342`: the `agent_specs: [...]` entry, last before `};` at line 343.
  - `boss-fight.ts:28-31`: four tier imports. `boss-fight.ts:53`: one `lessonBanks` entry, before `};` at line 54.
- **Shape of an area file** (`agent_specs.ts`): an opening comment names the epic and the plan note. One `export const <camelCaseId>: Lesson` per lesson under a batch marker. One `export const quizNNNLessons` array per batch ticket. E56 wrote 35 lessons in twelve batches (QUIZ-797 to QUIZ-808).

## Overlap Risk

- One lesson of another area names an `llm_apis` claim. `tool-selection` (`agentic_coding.ts:20-25`) has `claimIds: ['agentic_coding-26', 'agentic_coding-31', 'llm_apis-01']` and uses `llm_apis-01` in its graphic and its apply step. So `claimsWithoutLesson` counts `-01` as taught. Boss fights filter by `c.area === lesson.area`, so no `llm_apis` lesson boss fight uses the three `-01` questions until an `llm_apis` lesson names `-01`. The lesson check allows one lesson per claim inside an area, so an `llm_apis` lesson can name `-01` too.
- `agentic_coding-26`, `-28`, `-30` and the folklore row `-31` duplicate `llm_apis-01`, `-02`, `-08` and `-13` (`agentic_coding.md:307-309`). `agentic-coding-categories.ts:16-19` says that `llm_apis` owns Tool Calling & Selection. `tool-selection` already teaches the long tool list. An `llm_apis` lesson on `-01`, `-02` or `-13` repeats it.
- `agentic_coding-145` grades the prompt-cache share of an agent bill. It is next to Caching & Reuse.
- The ledger header (ADR 0003) gives these subjects to other ledgers. Lesson text must stay inside the `llm_apis` rows:
  - `llm_fundamentals` keeps temperature, run-to-run nondeterminism and silent drift of a named model. `llm-fundamentals-categories.ts:56` cedes cost and latency to `llm_apis`.
  - `prompting` keeps the wording and format of the prompt text. `llm_apis` keeps the format a schema forces.
  - `context_retrieval` keeps retrieval as a technique. Rows `-01`, `-02` and `-13` grade tool retrieval only (`context-retrieval-categories.ts:49`).
  - `agentic_coding` keeps the agent loop. `llm_apis` keeps the single tool call and its failure semantics.
  - `ai_security` keeps every attack, including reasoning-token inflation. `llm_evaluation` keeps eval design.

## Handoff Summary
- **Intent-relevant finding**: the LLM APIs area has no lessons and 117 keyable claims in six categories of 17 to 22 claims each (`docs/research/practice/llm_apis.md`, rows `llm_apis-01` to `-131`). `claims-without-lesson.mjs llm_apis` reports 116, because `tool-selection` names `-01`. A new area is one file `domain/src/lessons/llm_apis.ts`, three hand-list edits (`index.ts:29` and `:59-70` pattern, `groups.ts:7`, `:21`, `:47`, `:49` and `:294-343`, `boss-fight.ts:28-31` and `:53`) and four test literals (`lessons.test.ts:15`, `:22`, a new per-area block after `:147`, `role-track.test.js:78-79`). No route, schema or frontend change is needed.
- **Risks / follow-up**:
  - Every claim keys 3 or 4 questions, so a lesson of two claims or more fills the five boss questions that the per-area test pins. No claim needs a pairing for its key count.
  - The area is larger than Agent Specs: 117 claims against 111. With two to five claims a lesson, the plan holds about 35 to 40 lessons.
  - The plan must decide whether an `llm_apis` lesson names `-01`. If none does, its three questions stay out of every `llm_apis` boss fight.
  - The ledger pass 7 count ("40 of 40 questions", "77 keyable claims") disagrees with the bank on disk. The plan must count from the ledger rows and the bank.
  - 13 folklore rows can each be the myth of one lesson. They key distractors only, so they add no boss questions. Four of them name no model and no year.
  - 93 rows name no model by name. A lesson sentence must not add a model name that its row does not give.
