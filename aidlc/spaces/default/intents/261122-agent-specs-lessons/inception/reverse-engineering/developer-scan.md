# Developer Code Scan: Agent Specs & Planning Lessons

- Intent: `agent-specs-lessons` (express scope, Minimal depth)
- Repo: trivia-dota-2 (unrecorded project-root repo)
- Commit: 5815850f6ea28f659d9998b088c2239f71350ecd
- Date: 2026-11-22
- Breadth: focused scan. The store is from commit 8aeb537c. Later commits on `more-lessons-available` added the Vibe Coding lessons, so the store is STALE for the lesson wiring.

## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**:
  - domain/src/agent_specs_questions/ (`agent-specs-categories.ts` in full, the first tag of all 400 questions, the first questions of `junior.ts`)
  - domain/src/questioners/agent-specs-questioner.ts
  - docs/research/practice/agent_specs.md (header, overlap line, every Claims ledger row, Research log)
  - domain/src/lessons/index.ts, domain/src/lessons/boss-fight.ts (the import block and `lessonBanks`)
  - domain/src/lessons/groups.ts (the imports, the helpers, the destructures, the `vibe_coding` entry)
  - domain/tests/lessons.test.ts (the id literal, the reading-order table, the `vibe_coding` block)
  - server/tests/role-track.test.js (the lessonCount block)
- **Skimmed only**:
  - domain/src/lessons/vibe_coding.ts (head comment and batch markers)
  - domain/src/lessons/lesson-view.ts (`areaOf`)
  - domain/src/role-track.ts (the AI-Assisted Developer branch list)
  - domain/src/questioners/questioner-factory.ts (the `agent-specs` entry)
  - domain/src/agentic_coding_questions/agentic-coding-categories.ts (the overlap comment)
  - scripts/generate-citations.mjs (`ENABLED_AREAS`)
  - .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs (ran it, read-only)
- **Left out**:
  - server/src/domain/dist/ (build output)
  - server/public/ (build output)
  - node_modules/
  - .claude/ and aidlc/ (AI-DLC install), except the script above

### Packages Found
- `domain` — library — TypeScript — banks, lessons, generated citations. This scan touches only its lesson wiring and the Agent Specs bank.
- `server`, `frontend` — unchanged. See the store's `code-structure.md`.

### Build System
- **Type**: npm per package. Unchanged from the store.
- **Config Files**: unchanged.
- **Build Dependencies**: `claims-without-lesson.mjs` reads the built `server/src/domain/dist`. The count below comes from the dist on disk at this commit.

### APIs Discovered
- No new API. `areaOf('agent-specs')` is `agent_specs` (`lesson-view.ts:36-38`, a `-` to `_` replace). `GET /api/lessons?area=agent_specs` and `GET /api/track` serve the area with no route change.

### Frameworks & Libraries
- No change. Vitest for `domain/tests` and `server/tests`.

### Test Coverage
- **Test Directories**: `domain/tests/`, `server/tests/`
- **Test Frameworks**: Vitest
- **Coverage Config**: present (from the store). No threshold.
- Literals a new lesson area must update:
  - `domain/tests/lessons.test.ts:15`: one ordered id literal of all 177 lessons today. The `agent_specs` ids go at the end, after `accessibility-of-generated-apps`.
  - `domain/tests/lessons.test.ts:21-26`: the `it.each` table of the per-group reading order. The rows are `vibe_coding`, `context_retrieval`, `llm_fundamentals`, `llm_evaluation`, newest first. An `agent_specs` row goes at line 22.
  - `domain/tests/lessons.test.ts:95-119`: the `vibe_coding` block, the latest per-area pattern. It pins the ids, `[5, 5, ...]` boss questions per lesson, the group titles, `areaOf('vibe-coding')` and a bank length of 400.
  - `server/tests/role-track.test.js:78-79`: `{ agentic: 26, prompting: 35, evaluation: 24, fundamentals: 29, retrieval: 37, vibe: 26 }`. An entry such as `specs: counts['agent-specs']` goes here.

### Code Quality Indicators
- **Linting**: `npm run lint:domain` (from the store).
- **CI/CD**: none, on purpose (QUIZ-044).
- **Documentation**: `vibe_coding.ts` opens with a comment that names E55 and its plan note. Each batch has a `// ---- QUIZ-NNN: lessons X to Y, <category>. ----` marker and an exported `quizNNNLessons` array.

### Technical Debt Signals
- `docs/research/practice/agent_specs.md` Research log pass 10 says "40 of 40 questions key a strong or moderate claim, 73 keyable claims uncovered". The bank now has 400 questions, and all 400 are keyed by 111 claims.
- `agent-specs-categories.ts:5` says "five free first tags across forty questions". That is history. The comment does not state the current count.
- `domain/tests/lessons.test.ts:14` names the test "lists the nine lessons in order". The literal holds 177 ids.
- The per-area hand lists in `index.ts`, `groups.ts` and `boss-fight.ts` remain (store debt item 5).

## Agent Specs Area Facts

- **No Agent Specs lesson exists.** No file `domain/src/lessons/agent_specs.ts`, no `agent_specs` key in `lessonGroups` or `lessonBanks`. No lesson of any area names an `agent_specs` claim (a search of `domain/src/lessons/` found none).
- **Branch.** `agent-specs` is on the AI-Assisted Developer track and depends on `agentic-coding` (`role-track.ts:79`). The track page shows a Lessons link once `lessonCount` is above zero.
- **Questioner.** `AgentSpecsQuestioner` extends `TieredQuestioner` with the four tier files and `AGENT_SPECS_CATEGORIES` (`agent-specs-questioner.ts`). The factory maps `'agent-specs'` to it (`questioner-factory.ts:73`).
- **Citations.** `agent_specs` is in `ENABLED_AREAS` (`generate-citations.mjs:37`), so its claims are in `citationsByStem` and its folklore rows are in `folklore-claims.ts`.
- **Bank.** Four tier files of 100 questions each. Every question has two tags: a category first, then a free tag. Four categories have 67 questions and two have 66.
- **Categories (lines), in reading order** (`agent-specs-categories.ts:53-60`): Spec Content & Structure (66), Gaps & Clarification (67), Plans & Decomposition (67), Acceptance Criteria & Tests (67), Drafting & Reviewing Specs (67), Spec-Driven Workflow (66). Six categories.
- **Ledger.** Maturity L4, 10 passes, last researched 2026-11-11. 128 rows, `agent_specs-01` to `agent_specs-128`:
  - strong 6 (`-09`, `-14`, `-17`, `-29`, `-64`, `-98`), moderate 105, folklore 14, contested 3, retired 0, unsupported 0
  - folklore (myth candidates): `-08`, `-21`, `-22`, `-26`, `-33`, `-35`, `-41`, `-45`, `-60`, `-79`, `-80`, `-85`, `-104`, `-123`. They key distractors only.
  - contested: `-10`, `-48`, `-83`. They key no question.
- **Keyable claims: 111** (strong or moderate, with one or more `:key` references). Every strong and moderate row keys a question. `claims-without-lesson.mjs agent_specs` prints "111 claims have no lesson". The 111 claims carry 400 key references, one for each question. Every keyable claim keys questions of one category only. By category:
  - Spec Content & Structure, 19: `-01`, `-02`, `-05` to `-07`, `-09`, `-13`, `-105` to `-111`, `-124` to `-128`
  - Gaps & Clarification, 18: `-14` to `-20`, `-81`, `-82`, `-84`, `-86` to `-93`
  - Plans & Decomposition, 17: `-29` to `-32`, `-34`, `-36`, `-37`, `-94` to `-103`
  - Acceptance Criteria & Tests, 18: `-24`, `-28`, `-38` to `-40`, `-42`, `-43`, `-112` to `-122`
  - Drafting & Reviewing Specs, 21: `-23`, `-25`, `-27`, `-61` to `-78`
  - Spec-Driven Workflow, 18: `-03`, `-04`, `-11`, `-12`, `-44`, `-46`, `-47`, `-49` to `-59`
- **Keys per claim.** 6 claims key 2 questions (`-02`, `-04`, `-63`, `-65`, `-73`, `-128`). 35 claims key 3. 67 claims key 4. 3 claims key 5. Vibe Coding had only 4 and 5.
- **Registration of an area, from the Vibe Coding wiring**:
  - `index.ts:28`: one import line of the batch arrays from `./vibe_coding.js`. `index.ts:49-57`: one `...quizNNNLessons,` spread a line at the end of `allLessons`.
  - `groups.ts:6`: the import of the category tuple and its type. `groups.ts:41`: a typed helper (`vibeGroup`). `groups.ts:43`: a destructure of the tuple. `groups.ts:250-287`: the `vibe_coding: [...]` entry, last before `};` at line 288. The doc comment at `groups.ts:19` names the plan note.
  - `boss-fight.ts:24-27`: four tier imports. `boss-fight.ts:48`: one `lessonBanks` entry.
- **Shape of an area file** (`vibe_coding.ts`): an opening comment names the epic and the plan note. One `export const <camelCaseId>: Lesson` per lesson under a batch marker. One `export const quizNNNLessons` array per batch ticket. E55 wrote 26 lessons in nine batches (QUIZ-783 to QUIZ-791).

## Overlap Risk

- No lesson of another area names an `agent_specs` claim, so `claimsWithoutLesson` counts all 111 as untaught.
- The ledger header (ADR 0003) gives these subjects to other ledgers. Lesson text must stay inside the `agent_specs` rows:
  - `prompting` keeps the wording and format of one prompt, specificity and length, and requirements over several turns. Taught today by `specific-is-not-the-same-as-long`, `prompts-for-code` and `feedback-topics-and-stale-requirements`.
  - `agentic_coding` keeps checkpoints during a run, one-shot delegation and rule files. Taught today by `checking-a-plan-and-stepping-in`, `step-by-step-or-all-at-once` and `what-a-rule-file-does`. `agentic-coding-categories.ts:45` says that `agent_specs` owns the document written before the run.
  - `vibe_coding` owns building from prompts without reading the code. `a-whole-app-from-a-spec` and `saying-what-you-want` are the nearest Vibe Coding lessons.
  - `ai_code_review` keeps tests that clarify intent for a reviewer. `llm_fundamentals` keeps self-correction without outside feedback (`checking-its-own-work`).

## Handoff Summary
- **Intent-relevant finding**: the Agent Specs area has no lessons and 111 keyable claims in six categories of 17 to 21 claims each (`docs/research/practice/agent_specs.md`, rows `agent_specs-01` to `-128`). A new area is one file `domain/src/lessons/agent_specs.ts`, three hand-list edits (`index.ts:28` and `:49-57` pattern, `groups.ts:6`, `:41`, `:43` and `:250-288`, `boss-fight.ts:24-27` and `:48`) and four test literals (`lessons.test.ts:15`, `:21-26`, a new per-area block after `:119`, `role-track.test.js:78-79`). No route, schema or frontend change is needed.
- **Risks / follow-up**:
  - 41 claims key fewer than 4 questions, and 6 key only 2. A lesson needs claims whose keys add to 5 or more for a full boss fight, which the per-area test pins. The plan must pair claims by key count.
  - The area is larger than Vibe Coding: 111 claims against 84. With two to five claims a lesson, the plan holds about 30 to 37 lessons.
  - The ledger pass 10 count ("40 of 40 questions") disagrees with the bank on disk. The plan must count from the ledger rows and the bank.
  - 14 folklore rows can each be the myth of one lesson. They key distractors only, so they add no boss questions.
