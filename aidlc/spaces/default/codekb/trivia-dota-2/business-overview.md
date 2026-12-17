# Business Overview

## Purpose

The app is a quiz and assessment tool for the evaluation of developer skills. The repository name `trivia-dota-2` is historical. The app is not a game. A candidate opens a role track, sits quizzes on its branches, and reads lessons on the research behind the questions.

## Key Functionality

- **Role tracks.** Two tracks exist: Backend Developer and AI-Assisted Developer (`domain/src/role-track.ts`). Each branch of a track is one quiz. Context & Retrieval is the third branch of the AI-Assisted Developer track and depends on How LLMs Work. Reviewing AI-Generated Code (`ai-code-review`) is the fifth branch and depends on Prompting (`role-track.ts:74`). No branch depends on it. AI-Assisted Workflow (`ai-workflow`) is the sixth branch and depends on Prompting (`role-track.ts:75`). No branch depends on it. Vibe Coding is the seventh branch and depends on Prompting. Building on LLM APIs (`llm-apis`) is the eighth branch and depends on How LLMs Work. Agents & Tool Use depends on it (`role-track.ts:77-78`).
- **Tiered quizzes.** Each bank has four tiers (easy, medium, hard, extreme) and a score unit called MMR per question. A player climbs the tiers in a sitting.
- **Evidence ledgers.** Each AI and engineering area has a ledger in `docs/research/practice/<area>.md`. A ledger row is a claim with a grade (strong, moderate, contested, folklore, unsupported, retired), a boundary, sources, and the questions that it keys.
- **Lessons.** A lesson is a set of step pages that teach a few ledger claims through games. The last page is a boss fight of bank questions on the same claims. Lessons exist for nine areas: Agents & Tool Use (26), Prompting (35), Evaluating LLM Output (24), How LLMs Work (29), Context & Retrieval (37), Vibe Coding (26), Agent Specs & Planning (35), Building on LLM APIs (40) and AI-Assisted Workflow (35). That is 287 lessons at commit 187e9661.
- **Progress.** The server records which branches and lessons a player started and completed, keyed by a browser GUID or an Auth0 subject.
- **Results.** The results screen shows strengths, weaknesses and a link to the lessons for the weakest topic.

## Business Domain Terms

The glossary is `CONTEXT.md`. The main terms are quiz, bank, tier, MMR, category, branch, track, claim, ledger, grade, and lesson. A category of a bank is also the title of a lesson group, so a weakest topic can lead to its lessons.

## Context & Retrieval Area

- The bank `domain/src/context_retrieval_questions/` holds 400 questions, 100 in each tier file.
- Six categories, in reading order: Grounding in Sources, Search & Ranking, Chunking & Document Preparation, Context Selection, Long Context & Placement, Code & Repository Context.
- The ledger `docs/research/practice/context_retrieval.md` is at maturity L4 with 146 rows: 23 strong, 98 moderate, 21 folklore, 3 contested and 1 unsupported.
- E54 shipped 37 lessons in six groups in `domain/src/lessons/context_retrieval.ts`, in thirteen batches (QUIZ-766 to QUIZ-778).

## Vibe Coding Area

- The area covers software built from prompts by someone who does not read the generated code.
- The bank `domain/src/vibe_coding_questions/` holds 400 questions, 100 in each tier file, 80 in each category.
- Five categories, in reading order: Builders & Skills, Whole-App Generation, Checking Unread Code, Iteration & Repair, Prototype to Production.
- The ledger `docs/research/practice/vibe_coding.md` is at maturity L4 with 103 rows. It has 84 keyable claims (strong or moderate, and keyed to questions). The counts per grade and per category are in `component-inventory.md`, "Vibe Coding Ledger".
- E55 shipped 26 lessons in five groups in `domain/src/lessons/vibe_coding.ts`, in nine batches (QUIZ-783 to QUIZ-791).

## Agent Specs & Planning Area

- The bank `domain/src/agent_specs_questions/` holds 400 questions in six categories. The ledger `docs/research/practice/agent_specs.md` has 128 rows and 111 keyable claims.
- E56 shipped 35 lessons in six groups in `domain/src/lessons/agent_specs.ts`, in twelve batches (QUIZ-797 to QUIZ-808).

## Building on LLM APIs Area

- The area covers what happens when a developer builds on a hosted model: tool calls, structured output, caching, cost and model choice, latency and streaming, and failures after launch.
- The bank `domain/src/llm_apis_questions/` holds 400 questions in six categories. The ledger `docs/research/practice/llm_apis.md` has 131 rows and 117 keyable claims.
- E57 shipped 40 lessons in six groups in `domain/src/lessons/llm_apis.ts`, in fourteen batches (QUIZ-811 to QUIZ-824).

## AI-Assisted Workflow Area

- The area covers what happens to a developer and a team when an AI coding tool enters the daily workflow: measured productivity, which tasks gain, learning, onboarding, and where time and reliance go.
- The bank `domain/src/ai_workflow_questions/` holds 400 questions, 100 in each tier file, 80 in each category.
- Five categories, in reading order: Productivity & Measurement, Task & Setting Fit, Learning & Skill Formation, Comprehension & Onboarding, Workload & Reliance.
- The ledger `docs/research/practice/ai_workflow.md` is at maturity L4 with 128 rows: 3 strong, 110 moderate, 9 folklore, 4 contested and 2 retired. It has 113 keyable claims. The counts per category are in `component-inventory.md`, "AI Workflow Ledger".
- E58 shipped 35 lessons in five groups of seven in `domain/src/lessons/ai_workflow.ts`, in twelve batches (QUIZ-828 to QUIZ-839).

## Reviewing AI-Generated Code Area

- The area covers what goes wrong in generated code, what review of it catches and misses, how far trust in a suggestion tracks its quality, what AI reviewers add, and what happens to the pull request.
- The bank `domain/src/ai_code_review_questions/` holds 400 questions, 100 in each tier file, 66 or 67 in each category.
- Six categories, in reading order: Generated Code Defects, Verification & Tests, Human Review, Trust & Acceptance, AI Reviewers, Pull Request Outcomes.
- The ledger `docs/research/practice/ai_code_review.md` is at maturity L4 with 118 rows: 9 strong, 88 moderate, 13 folklore, 7 contested and 1 retired. It has 97 keyable claims. The counts per category are in `component-inventory.md`, "AI Code Review Ledger".
- At commit 187e9661 the area had no lesson, and intent `ai-review-lessons` planned them. On 2026-11-27 the file `domain/src/lessons/ai_code_review.ts` exists (seen in the lint run). The `lint-error-fixes` scan did not count its lessons.

## Code Quality Work

- Intent `lint-error-fixes` (2026-11-27) fixes the lint errors that the new sonarjs and unicorn rules report. It adds no feature and changes no route on purpose. The inventory and the fix batches are in `code-quality-assessment.md`.

## Users

- Candidates, who sit quizzes and read lessons.
- The project owner, who authors banks, ledgers and lessons with agent help, and keeps the backlog in `docs/backlog/`.
