# Component Inventory

Each heading below is a component name. The Scope of Analysis block in `reverse-engineering-timestamp.md` uses these names verbatim. The `lint-error-fixes` scan (2026-11-27) analyzed the six components under "Lint Setup". The other sections come from earlier scans.

## Lint Setup

### Domain Lint Config
- **Location**: `domain/eslint.config.js`, `domain/package.json` (`lint`, `lint:fix`), root `npm run lint:domain`
- **Responsibility**: lints all of `domain/` with `@eslint/js` recommended, `@typescript-eslint/recommended`, sonarjs recommended, unicorn recommended and ai-feedback `writing-tests`. A `**/*.ts` block turns off `no-console`, `no-explicit-any` and `explicit-function-return-type`, and sets `no-unused-expressions` to warn. A `**/*.test.ts` block turns off `no-undef`. No `ignores` entry, so `src/generated/` is linted. 854 errors (366 fixable) and 11 warnings on 2026-11-27.
- **Depends on**: eslint 10.15.0, eslint-plugin-sonarjs 4.2.3, eslint-plugin-unicorn 80.0.0, eslint-plugin-ai-feedback 1.1.0, `@typescript-eslint` ^8.56.0.

### Server Test Lint Config
- **Location**: `server/eslint.config.mjs`, `server/package.json` (`lint`: `eslint tests`), root `npm run lint:server`
- **Responsibility**: lints `server/tests/` only with sonarjs, unicorn and ai-feedback `writing-tests`. 324 errors (118 fixable) and 5 warnings on 2026-11-27.
- **Depends on**: eslint ^10.15.0 and the three plugins.

### Frontend Test Lint Config
- **Location**: `frontend/eslint.config.mjs`, `frontend/package.json` (`lint`: `eslint test`), root `npm run lint:frontend`
- **Responsibility**: lints `frontend/test/` only. Sets the TypeScript parser for `**/*.ts`, then sonarjs, unicorn and ai-feedback `writing-tests`. 159 errors (61 fixable) and 5 warnings on 2026-11-27.
- **Depends on**: eslint ^10.15.0, `@typescript-eslint/parser` ^8.74.0 and the three plugins.

### Domain Test Suite
- **Location**: `domain/tests/`, `domain/tests/support/`
- **Responsibility**: Vitest tests of the domain. The 21 `*-bank.test.ts` files share one shape: `bank.map(categoryOf)` near line 55 and an inner `countIn` arrow near line 70. That shape gives 42 lint errors (batch B9a). The other heavy files are `tiered-questioner.test.ts` (18 errors) and `work-style-questioner.test.ts` (18).
- **Depends on**: the domain source.

### Server Test Suite
- **Location**: `server/tests/`, `server/tests/support/`
- **Responsibility**: Vitest tests of the routes and the stores. Some tests `require` built domain files by path (`app.test.js:11-12`, `drafted-topics.test.js:14`). The heavy lint files are `app.test.js` (65 errors, 59 of them `res`) and `drafted-topics.test.js` (49).
- **Depends on**: `server/src/`, `server/src/domain/dist/`.

### Frontend Test Suite
- **Location**: `frontend/test/`, `frontend/test/support/`
- **Responsibility**: Vitest and `@vue/test-utils` tests of the views. 25 files take the PascalCase name of their component. `support/fetch-stubs.ts` stubs the API JSON, nulls included. The heavy lint files are `features/role-track/RoleTrack.test.ts` (16 errors) and `pages/GamePage.test.ts` (12).
- **Depends on**: `frontend/src/`.

## Lesson System

### Lesson Schema
- **Location**: `domain/src/lessons/lesson.ts`
- **Responsibility**: the `Lesson` type and its parts: `Graphic` (bars, flow, toggle, table, lineup), `Game`, `GapGuesser`, `Detective`, `ShipIt`, `Finding`, `TruthCheck`, `StepKey`.
- **Depends on**: nothing.

### Lesson Registry
- **Location**: `domain/src/lessons/index.ts`
- **Responsibility**: `allLessons`, the ordered list of every lesson from the area files (287 lessons at commit 187e9661). The batch areas are spread in as `...quizNNNLessons`.
- **Depends on**: `agentic_coding.ts`, `prompting.ts`, `llm_evaluation.ts`, `llm_fundamentals.ts`, `context_retrieval.ts`, `vibe_coding.ts`, `agent_specs.ts`, `llm_apis.ts`, `ai_workflow.ts` (the `ai_workflow` import at `index.ts:31`, its spreads at `:87-98`, `];` at `:99`). A Reviewing AI-Generated Code batch adds an import of its `quizNNNLessons` from `ai_code_review.ts` here.

### Lesson Groups
- **Location**: `domain/src/lessons/groups.ts`
- **Responsibility**: `lessonGroups`, the groups and reading order per area. Each group title is a bank category. Each area has a typed helper (for example `workflowGroup`) and a destructure of its category tuple.
- **Depends on**: the nine `*-categories.ts` tuples. The `ai_workflow` entry is last at commit 187e9661 (`groups.ts:409-455`, `};` at `:456`, import at `:9`, plan-note doc line at `:25`, helper `workflowGroup` at `:59`, destructure at `:61`).

### Lesson Check
- **Location**: `domain/src/lessons/lesson-check.ts`
- **Responsibility**: `lessonProblems` (every design rule as one message per breach) and `claimsWithoutLesson`. The rules:
  - Claims: a known id, not retired or unsupported, folklore only as the myth, every used claim in `claimIds`, and one lesson per claim inside an area.
  - Values: each bars, game and gap guesser value is in its claim text, with or without thousands commas (QUIZ-780).
  - Games: three game rounds with no tie, two or more picked games, a takeaway step, one ship-it option with no claim, a detective culprit that is a suspect, one claim per table row, and no empty lineup bin.
  - Text: 900 words, 3 to 5 sentences a paragraph, one sentence per apply step, headlines of 10 words, statements of 20 words, badges of 8 words, asides of 5 sentences, and no bank question stem.
  - Structure: an `order` that names each page once, both or neither of `apply` and `applyIntro`, exactly one of `close` and `bossFight`, and each lesson in exactly one group of its area.
  - Lint: 30 errors on 2026-11-27, the most of any hand-written domain file, including sonarjs/cognitive-complexity at line 86.
- **Depends on**: Lesson View (`claimsById`), Lesson Groups, Lesson Text.

### Lesson Text
- **Location**: `domain/src/lessons/lesson-text.ts`
- **Responsibility**: sentence split (abbreviation aware), word count, paragraphs, asides, read minutes at 200 words a minute.
- **Depends on**: Lesson Schema.

### Lesson View
- **Location**: `domain/src/lessons/lesson-view.ts`
- **Responsibility**: `buildLessonView`, `readingOrder`, `nextLessonOf`, `lessonSummaries`, `lessonIndex`, `lessonCountFor`, `areaOf`, `claimsById`. `areaOf` replaces `-` with `_` (`lesson-view.ts:36-38`). Five `null` values on 2026-11-27 (unicorn/no-null).
- **Depends on**: generated citations, Role Tracks types, Lesson Groups, Lesson Text.

### Boss Fight
- **Location**: `domain/src/lessons/boss-fight.ts`
- **Responsibility**: `lessonBanks` (four tiers per lesson area) and `bossQuestions` (up to five keyed questions, round-robin by claim, filtered to the lesson area).
- **Depends on**: the tier files of the lesson areas (36 imports at commit 187e9661, the `ai_workflow` four at `:36-39`). The file holds 40 `_questions/` path references on 2026-11-27, so the folder renames reach it.

### Area Lesson Files
- **Location**: `domain/src/lessons/agentic_coding.ts`, `prompting.ts`, `llm_evaluation.ts`, `llm_fundamentals.ts`, `context_retrieval.ts`, `vibe_coding.ts`, `agent_specs.ts`, `llm_apis.ts`, `ai_workflow.ts`, and `ai_code_review.ts` (exists on 2026-11-27)
- **Responsibility**: lesson data. 26, 35, 24, 29, 37, 26, 35, 40 and 35 lessons at commit 187e9661. `ai_workflow.ts` is the latest shape that a scan read: E58, twelve batches, QUIZ-828 to QUIZ-839 (see `code-structure.md`, "Code Patterns"). Two taught neighbours touch the Reviewing AI-Generated Code area: `where-the-time-goes` (`ai_workflow.ts`) teaches `ai_workflow-08`, the row that replaced the retired `ai_code_review-24`. `checking-its-own-work` (`llm_fundamentals.ts`) teaches `llm_fundamentals-32`, which `ai_code_review-10` duplicates. One lesson of another area names an `llm_apis` claim: `tool-selection` in `agentic_coding.ts` names `llm_apis-01`. All nine snake_case file names fail unicorn/filename-case.
- **Depends on**: Lesson Schema.

### Context Retrieval Bank
- **Location**: `domain/src/context_retrieval_questions/` (`junior.ts`, `mid.ts`, `senior.ts`, `staff.ts`, `context-retrieval-categories.ts`)
- **Responsibility**: 400 questions with two tags each, one a category from `CONTEXT_RETRIEVAL_CATEGORIES`.
- **Depends on**: nothing. Read by Context Retrieval Questioner and Citation Generator.

### Context Retrieval Ledger
- **Location**: `docs/research/practice/context_retrieval.md`
- **Responsibility**: 146 graded claims with boundaries, sources and question keys. Sections: Claims ledger, Research log, Open gaps, Sources.
- **Depends on**: nothing. Read by Citation Generator.

### Vibe Coding Bank
- **Location**: `domain/src/vibe_coding_questions/` (`junior.ts`, `mid.ts`, `senior.ts`, `staff.ts`, `vibe-coding-categories.ts`)
- **Responsibility**: 400 questions, 100 per tier, with two tags each. The first tag is a category from `VIBE_CODING_CATEGORIES`: Builders & Skills, Whole-App Generation, Checking Unread Code, Iteration & Repair, Prototype to Production. Each category has 80 questions. The categories file records the rejected and renamed lines (QUIZ-461).
- **Depends on**: nothing. Read by the Vibe Coding questioner and Citation Generator.

### Vibe Coding Ledger
- **Location**: `docs/research/practice/vibe_coding.md`
- **Responsibility**: 103 graded claims, `vibe_coding-01` to `vibe_coding-103`, maturity L4, 8 passes, last researched 2026-11-11. Sections: Claims ledger, Research log, Open gaps, Sources. The header draws the ADR 0003 line against `security`, `ai_code_review`, `ai_workflow`, `code_quality`, `prompting` and `agentic_coding`.
  - Grades: 1 strong (`-13`), 83 moderate, 11 folklore, 1 contested (`-32`), 7 retired (`-48`, `-55` to `-58`, `-60`, `-91`).
  - Folklore rows: `-05`, `-11`, `-20`, `-26`, `-28`, `-30`, `-34`, `-54`, `-59`, `-64`, `-66`.
  - 84 keyable claims. Each keys 4 or 5 questions of one category. All 400 questions are keyed.
  - Builders & Skills, 17: `-01` to `-04`, `-29`, `-38` to `-40`, `-68` to `-70`, `-84`, `-85`, `-87`, `-93` to `-95`.
  - Whole-App Generation, 19: `-13` to `-18`, `-37`, `-41` to `-44`, `-62`, `-63`, `-65`, `-81`, `-96` to `-99`.
  - Checking Unread Code, 16: `-06`, `-19`, `-21`, `-22`, `-36`, `-45`, `-46`, `-53`, `-71` to `-76`, `-100`, `-101`.
  - Iteration & Repair, 16: `-07`, `-23` to `-25`, `-27`, `-33`, `-47`, `-49`, `-61`, `-82`, `-83`, `-86`, `-88` to `-90`, `-92`.
  - Prototype to Production, 16: `-08` to `-10`, `-12`, `-31`, `-35`, `-50` to `-52`, `-67`, `-77` to `-80`, `-102`, `-103`.
- **Depends on**: nothing. Read by Citation Generator.

### Agent Specs Bank
- **Location**: `domain/src/agent_specs_questions/` (`junior.ts`, `mid.ts`, `senior.ts`, `staff.ts`, `agent-specs-categories.ts`), questioner `domain/src/questioners/agent-specs-questioner.ts`
- **Responsibility**: 400 questions, 100 per tier, with two tags each. The first tag is a category from `AGENT_SPECS_CATEGORIES`: Spec Content & Structure (66), Gaps & Clarification (67), Plans & Decomposition (67), Acceptance Criteria & Tests (67), Drafting & Reviewing Specs (67), Spec-Driven Workflow (66). The categories file records the rejected lines (QUIZ-474). `AgentSpecsQuestioner` extends `TieredQuestioner`, and the factory maps `'agent-specs'` to it.
- **Depends on**: nothing. Read by the Agent Specs questioner and Citation Generator.

### Agent Specs Ledger
- **Location**: `docs/research/practice/agent_specs.md`
- **Responsibility**: 128 graded claims, `agent_specs-01` to `agent_specs-128`, maturity L4, 10 passes, last researched 2026-11-11. Sections: Claims ledger, Research log, Open gaps, Sources. The header draws the ADR 0003 line against `prompting`, `agentic_coding`, `ai_code_review` and `llm_fundamentals`.
  - Grades: 6 strong (`-09`, `-14`, `-17`, `-29`, `-64`, `-98`), 105 moderate, 14 folklore, 3 contested (`-10`, `-48`, `-83`), none retired or unsupported.
  - Folklore rows: `-08`, `-21`, `-22`, `-26`, `-33`, `-35`, `-41`, `-45`, `-60`, `-79`, `-80`, `-85`, `-104`, `-123`. They key distractors only.
  - 111 keyable claims. Each keys 2 to 5 questions of one category: 6 key 2, 35 key 3, 67 key 4, 3 key 5. All 400 questions are keyed.
  - Spec Content & Structure, 19: `-01`, `-02`, `-05` to `-07`, `-09`, `-13`, `-105` to `-111`, `-124` to `-128`.
  - Gaps & Clarification, 18: `-14` to `-20`, `-81`, `-82`, `-84`, `-86` to `-93`.
  - Plans & Decomposition, 17: `-29` to `-32`, `-34`, `-36`, `-37`, `-94` to `-103`.
  - Acceptance Criteria & Tests, 18: `-24`, `-28`, `-38` to `-40`, `-42`, `-43`, `-112` to `-122`.
  - Drafting & Reviewing Specs, 21: `-23`, `-25`, `-27`, `-61` to `-78`.
  - Spec-Driven Workflow, 18: `-03`, `-04`, `-11`, `-12`, `-44`, `-46`, `-47`, `-49` to `-59`.
- **Depends on**: nothing. Read by Citation Generator.

### LLM APIs Bank
- **Location**: `domain/src/llm_apis_questions/` (`junior.ts`, `mid.ts`, `senior.ts`, `staff.ts`, `llm-apis-categories.ts`), questioner `domain/src/questioners/llm-apis-questioner.ts`
- **Responsibility**: 400 questions, 100 per tier, each tier file a default export. Each question has two tags. The first tag is a category from `LLM_APIS_CATEGORIES`: Tool Calling & Selection (67), Structured Output & Schemas (67), Caching & Reuse (67), Cost & Model Selection (67), Latency & Streaming (66), Failures & Maintenance (66). The categories file records the rejected lines (QUIZ-384). `LLMApisQuestioner` extends `TieredQuestioner`, and the factory maps `'llm-apis'` to it (`questioner-factory.ts:67`).
- **Depends on**: nothing. Read by the LLM APIs questioner and Citation Generator.

### LLM APIs Ledger
- **Location**: `docs/research/practice/llm_apis.md`
- **Responsibility**: 131 graded claims, `llm_apis-01` to `llm_apis-131`, maturity L4, 7 passes, last researched 2026-11-01. The header draws the ADR 0003 line against `llm_fundamentals`, `prompting`, `context_retrieval`, `agentic_coding` and `ai_security`.
  - Grades: 8 strong, 109 moderate, 13 folklore, 1 contested (`-24`), none retired or unsupported.
  - 117 keyable claims in six categories of 17 to 22 claims. Each keys 3 or 4 questions of one category. All 400 questions are keyed.
  - E57 taught them in 40 lessons (`domain/src/lessons/llm_apis.ts`). The per-category claim ids are in the `llm-apis-lessons` scan record (`aidlc/spaces/default/intents/261122-llm-apis-lessons/inception/reverse-engineering/developer-scan.md`).
- **Depends on**: nothing. Read by Citation Generator.

### AI Workflow Bank
- **Location**: `domain/src/ai_workflow_questions/` (`junior.ts`, `mid.ts`, `senior.ts`, `staff.ts`, `ai-workflow-categories.ts`), questioner `domain/src/questioners/ai-workflow-questioner.ts`
- **Responsibility**: 400 questions, 100 per tier, each tier file a default export (`aiWorkflowJuniorQuestions` and so on). Each question has two tags. The first tag is a category from `AI_WORKFLOW_CATEGORIES` (`ai-workflow-categories.ts:70-76`): Productivity & Measurement, Task & Setting Fit, Learning & Skill Formation, Comprehension & Onboarding, Workload & Reliance. Each category has 80 questions. The categories file records the rejected lines (QUIZ-410). `AIWorkflowQuestioner` extends `TieredQuestioner`, and the factory maps `'ai-workflow'` to it (`questioner-factory.ts:63`).
- **Depends on**: nothing. Read by the AI Workflow questioner and Citation Generator.

### AI Workflow Ledger
- **Location**: `docs/research/practice/ai_workflow.md`
- **Responsibility**: 128 graded claims, `ai_workflow-01` to `ai_workflow-128`, maturity L4, 8 passes, last researched 2026-11-09. Sections: Claims ledger, Research log, Open gaps, Sources. The header draws the ADR 0003 line against `code_quality`, `security`, `ai_code_review` and `prompting`, and says that this ledger owns measured productivity, learning, self-estimates and where developer time goes.
  - Grades: 3 strong (`-01`, `-02`, `-10`), 110 moderate, 9 folklore, 4 contested (`-05`, `-13`, `-21`, `-35`), 2 retired (`-22`, `-31`), none unsupported.
  - Folklore rows, by the category they distract: Productivity & Measurement `-07`, `-27`, `-28`. Learning & Skill Formation `-15`, `-52`, `-54`, `-56`. Comprehension & Onboarding `-20`. Workload & Reliance `-61`. They key distractors only. The contested rows key nothing.
  - 113 keyable claims. Each keys 3 or 4 questions of one category: 52 key 3, 61 key 4. All 400 questions are keyed.
  - Productivity & Measurement, 22: `-01`, `-02`, `-06`, `-26`, `-30`, `-32`, `-46`, `-47`, `-49`, `-64`, `-81` to `-87`, `-99` to `-103`.
  - Task & Setting Fit, 23: `-03`, `-04`, `-23` to `-25`, `-48`, `-50`, `-51`, `-66` to `-69`, `-71`, `-80`, `-97`, `-98`, `-104` to `-110`.
  - Learning & Skill Formation, 24: `-10`, `-11`, `-14`, `-33`, `-34`, `-36` to `-38`, `-53`, `-55`, `-57`, `-58`, `-89` to `-94`, `-111` to `-116`.
  - Comprehension & Onboarding, 22: `-12`, `-17` to `-19`, `-42` to `-45`, `-72` to `-79`, `-117` to `-122`.
  - Workload & Reliance, 22: `-08`, `-09`, `-16`, `-29`, `-39` to `-41`, `-59`, `-60`, `-62`, `-63`, `-65`, `-70`, `-88`, `-95`, `-96`, `-123` to `-128`.
  - E58 taught them in 35 lessons (`domain/src/lessons/ai_workflow.ts`).
- **Depends on**: nothing. Read by Citation Generator.

### AI Code Review Bank
- **Location**: `domain/src/ai_code_review_questions/` (`junior.ts`, `mid.ts`, `senior.ts`, `staff.ts`, `ai-code-review-categories.ts`), questioner `domain/src/questioners/ai-code-review-questioner.ts`
- **Responsibility**: 400 questions, 100 per tier, each tier file a default export (`aiCodeReviewJuniorQuestions` and so on). Each question has two tags. The first tag is a category from `AI_CODE_REVIEW_CATEGORIES` (`ai-code-review-categories.ts:54-61`): Generated Code Defects (66), Verification & Tests (67), Human Review (67), Trust & Acceptance (67), AI Reviewers (67), Pull Request Outcomes (66). Each tier holds 16 to 18 questions of each category. The categories file records ten rejected lines (QUIZ-397). `AICodeReviewQuestioner` extends `TieredQuestioner`, and the factory maps `'ai-code-review'` to it (`questioner-factory.ts:68`).
- **Depends on**: nothing. Read by the AI Code Review questioner and Citation Generator.

### AI Code Review Ledger
- **Location**: `docs/research/practice/ai_code_review.md`
- **Responsibility**: 118 graded claims, `ai_code_review-01` to `ai_code_review-118`, maturity L4, 9 passes, last researched 2026-11-01. Sections: Claims ledger, Research log, Open gaps, Sources. The header says that every claim names the model generation it was measured on, and draws the ADR 0003 line against `security`, `code_quality`, `prompting` and `ai_workflow`.
  - Grades: 9 strong (`-01`, `-02`, `-08`, `-09`, `-10`, `-62`, `-86`, `-88`, `-111`), 88 moderate, 13 folklore, 7 contested (`-28`, `-37`, `-42`, `-56`, `-65`, `-77`, `-89`), 1 retired (`-24`), none unsupported.
  - Folklore rows, by the category they distract: Verification & Tests `-39`, `-40`, `-68`. Human Review `-41`, `-79`, `-80`. Trust & Acceptance `-43`, `-44`, `-75`. AI Reviewers `-45`. Pull Request Outcomes `-47`. `-46` spans AI Reviewers and Human Review, and `-78` spans Human Review and Pull Request Outcomes. Generated Code Defects has none. They key distractors only. The contested and retired rows key nothing.
  - 97 keyable claims. Each keys questions of one category: 2 key 1 (`-22`, `-33`), 5 key 3 (`-48`, `-61`, `-97`, `-98`, `-113`), 67 key 4, 23 key 5. All 400 questions are keyed.
  - Generated Code Defects, 16: `-01` to `-06`, `-62` to `-64`, `-86` to `-88`, `-90`, `-91`, `-111`, `-112`.
  - Verification & Tests, 16: `-08` to `-12`, `-14`, `-66`, `-67`, `-69` to `-73`, `-104` to `-106`.
  - Human Review, 15: `-07`, `-16` to `-19`, `-30`, `-51`, `-58`, `-59`, `-92` to `-94`, `-116` to `-118`.
  - Trust & Acceptance, 16: `-20` to `-23`, `-25`, `-38`, `-74`, `-76`, `-81` to `-85`, `-107` to `-109`.
  - AI Reviewers, 18: `-13`, `-15`, `-26`, `-27`, `-29`, `-31`, `-48` to `-50`, `-61`, `-95` to `-98`, `-110`, `-113` to `-115`.
  - Pull Request Outcomes, 16: `-32` to `-36`, `-52` to `-55`, `-57`, `-60`, `-99` to `-103`.
  - The claims that key five questions are in the `ai-review-lessons` scan record (`aidlc/spaces/default/intents/261125-ai-review-lessons/inception/reverse-engineering/developer-scan-trivia-dota-2.md`).
- **Depends on**: nothing. Read by Citation Generator.

### Citation Generator
- **Location**: `scripts/generate-citations.mjs`, output `domain/src/generated/practice-citations.ts`, `folklore-claims.ts` and `citations/<area>.ts`
- **Responsibility**: inverts ledger keys into `citationsByStem`. `--check` fails the domain build when the output is stale. It writes `year: ... || null` (`:88`), the source of 99 domain no-null errors, and names each `citations/<area>.ts` file by its snake_case area id (`:240`). 119 domain lint errors sit in its output.
- **Depends on**: ledgers, banks, `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs`.

### Lesson Build Check
- **Location**: `scripts/check-lessons.mjs`
- **Responsibility**: runs `lessonProblems` on the built domain, prints each problem to stderr, and prints the untaught claim count per area that has lessons. Exits 1 on any problem.
- **Depends on**: `server/src/domain/dist`.

### Lesson Routes
- **Location**: `server/src/app.js` (lines 601 to 680)
- **Responsibility**: `GET /api/lessons`, `GET /api/lessons/:id`, `POST /api/lessons/:id/progress`, `GET /api/lesson-index`, `GET /api/folklore`.
- **Depends on**: Lesson Registry, Lesson View, Boss Fight, Role Tracks, Lesson Progress Store, `auth.js`.

### Lesson Progress Store
- **Location**: `server/src/lesson-progress.js`, `server/migrations/010_lesson_progress.sql`
- **Responsibility**: started and completed stamps per player and lesson. Postgres with a memory fallback. Also `forget` and `reassign`.
- **Depends on**: `@neondatabase/serverless`, `DATABASE_URL`.

### Lesson Link
- **Location**: `frontend/src/lesson-link.ts`
- **Responsibility**: reads `?lesson=`, `?step=`, `?lessons=` and `?folklore=`. Never throws.
- **Depends on**: nothing.

### Lesson Steps
- **Location**: `frontend/src/features/lessons/lesson-steps.ts`
- **Responsibility**: the step pages of a lesson in its `order` (one page per finding), and the remembered step in `localStorage`.
- **Depends on**: `lesson-types.ts`.

### Lesson Page
- **Location**: `frontend/src/features/lessons/LessonPage.vue` and its game, graphic and badge views
- **Responsibility**: draws one step at a time, posts progress, links to the next lesson. Reads the area from the lesson it loads.
- **Depends on**: Lesson Routes, Lesson Steps, `auth-session.ts`, `player-identity.ts`.

### Lesson List
- **Location**: `frontend/src/features/lessons/LessonList.vue`, `FolkloreList.vue`
- **Responsibility**: the cards of one area under group headings, with status. The area is a prop.
- **Depends on**: Lesson Routes, `GET /api/track`.

### Weakest Topic Lessons
- **Location**: `frontend/src/features/game-over/WeakestTopicLessons.vue`
- **Responsibility**: on the results screen, links to the lesson group whose title equals a weakest topic tag.
- **Depends on**: `GET /api/statistics`, `GET /api/lessons`.

### Area Lesson Tests
- **Location**: `domain/tests/lessons.test.ts`, `server/tests/role-track.test.js`
- **Responsibility**: pin the lessons of each area as literals. The lines are listed in `code-quality-assessment.md`, "Lesson Tests That a New Area Must Update".
- **Depends on**: Lesson Registry, Lesson Groups, Boss Fight, Lesson View, Lesson Routes.

## Platform

### Role Tracks
- **Location**: `domain/src/role-track.ts`, `frontend/src/features/role-track/RoleTrack.vue`
- **Responsibility**: the two tracks and their branches. The track page shows a Lessons link when `lessonCount` is above zero. The `ai-code-review` branch is on the AI-Assisted Developer track and depends on `prompting` (`role-track.ts:74`), and no branch depends on it. The `ai-workflow` branch depends on `prompting` (`role-track.ts:75`), and no branch depends on it. The `vibe-coding` branch depends on `prompting` (`role-track.ts:76`). The `llm-apis` branch depends on `llm-fundamentals` (`role-track.ts:77`), and `agentic-coding` depends on it. The `agent-specs` branch depends on `agentic-coding` (`role-track.ts:79`).
- **Depends on**: Questioner Factory (mutual import, QUIZ-132).

### Questioner Factory
- **Location**: `domain/src/questioners/questioner-factory.ts`, `tiered-questioner.ts`, one questioner per quiz (for example `context-retrieval-questioner.ts`)
- **Responsibility**: builds the questioner for a type string. `TieredQuestioner` serves tiered banks with citations. On 2026-11-27 the questioners hold 10 no-null errors and many of the domain name-replacements errors (for example `DevOpsQuestioner`, `correctIdx`).
- **Depends on**: banks, generated citations, Role Tracks.

### Game Engine
- **Location**: `domain/src/game.ts`, `game-runner.ts`, `player.ts`, `turn.ts`, `question.ts`, `statistics.ts`, `mastery-map.ts`, `branch-rating.ts`, `track-rating.ts`, `belief-audit.ts`, `folklore.ts`
- **Responsibility**: a sitting, its score and its statistics. `statistics.ts` holds 22 lint errors on 2026-11-27 (array iteration rules and no-array-sort).
- **Depends on**: Questioner Factory.

### Session and Player Stores
- **Location**: `server/src/session-store.js`, `session-snapshots.js`, `session-codec.js`, `results-repository.js`, `answered-questions.js`, `player-tier.js`, `branch-progress.js`, `schema-check.js`
- **Responsibility**: sitting state across serverless instances, results, history, tiers and branch progress.
- **Depends on**: Postgres, migrations 001 to 009.

### Auth
- **Location**: `server/src/auth.js`, `frontend/src/auth.ts`, `auth-session.ts`, `claim-history.ts`, `delete-account.ts`
- **Responsibility**: Auth0 sign-in, token check, player resolution, history claim, account delete.
- **Depends on**: `jose`, `@auth0/auth0-vue`.

### Quiz Registry
- **Location**: `frontend/src/quiz-registry/quiz-registry.ts`, `frontend/src/quizzes/`
- **Responsibility**: quiz definitions and quiz-specific results views.
- **Depends on**: `GamePage.vue`.

## Project Tooling

### Writing-a-Lesson Skill Scripts
- **Location**: `.claude/skills/writing-a-lesson/SKILL.md`, `scripts/claims-without-lesson.mjs`
- **Responsibility**: the lesson writing process in nine steps, and the list of untaught claims of one area.
- **Depends on**: `server/src/domain/dist`.

### Backlog Validator
- **Location**: `.claude/skills/maintaining-the-backlog/SKILL.md`, `scripts/validate-backlog.mjs`, `docs/backlog/`, `NOW.md`
- **Responsibility**: checks that `docs/backlog/` tickets and the summary table agree on status, and that dependencies resolve.
- **Depends on**: `docs/backlog/`.
