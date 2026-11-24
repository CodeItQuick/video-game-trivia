# Business Overview

## Purpose

The app is a quiz and assessment tool for the evaluation of developer skills. The repository name `trivia-dota-2` is historical. The app is not a game. A candidate opens a role track, sits quizzes on its branches, and reads lessons on the research behind the questions.

## Key Functionality

- **Role tracks.** Two tracks exist: Backend Developer and AI-Assisted Developer (`domain/src/role-track.ts`). Each branch of a track is one quiz. Context & Retrieval is the third branch of the AI-Assisted Developer track and depends on How LLMs Work. Vibe Coding is the seventh branch and depends on Prompting. Building on LLM APIs (`llm-apis`) is the eighth branch and depends on How LLMs Work. Agents & Tool Use depends on it (`role-track.ts:77-78`).
- **Tiered quizzes.** Each bank has four tiers (easy, medium, hard, extreme) and a score unit called MMR per question. A player climbs the tiers in a sitting.
- **Evidence ledgers.** Each AI and engineering area has a ledger in `docs/research/practice/<area>.md`. A ledger row is a claim with a grade (strong, moderate, contested, folklore, unsupported, retired), a boundary, sources, and the questions that it keys.
- **Lessons.** A lesson is a set of step pages that teach a few ledger claims through games. The last page is a boss fight of bank questions on the same claims. Lessons exist for seven areas: Agents & Tool Use (26), Prompting (35), Evaluating LLM Output (24), How LLMs Work (29), Context & Retrieval (37), Vibe Coding (26) and Agent Specs & Planning (35). That is 212 lessons. Building on LLM APIs has no lesson.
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
- The bank `domain/src/llm_apis_questions/` holds 400 questions, 100 in each tier file.
- Six categories, in reading order: Tool Calling & Selection (67), Structured Output & Schemas (67), Caching & Reuse (67), Cost & Model Selection (67), Latency & Streaming (66), Failures & Maintenance (66).
- The ledger `docs/research/practice/llm_apis.md` is at maturity L4 with 131 rows: 8 strong, 109 moderate, 13 folklore and 1 contested. It has 117 keyable claims. The counts per category are in `component-inventory.md`, "LLM APIs Ledger".
- The area has no lesson today. The active intent `llm-apis-lessons` adds the lessons in `domain/src/lessons/llm_apis.ts`.

## Users

- Candidates, who sit quizzes and read lessons.
- The project owner, who authors banks, ledgers and lessons with agent help, and keeps the backlog in `jira.md`.
