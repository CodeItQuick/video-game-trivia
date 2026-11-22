# Business Overview

## Purpose

The app is a quiz and assessment tool for the evaluation of developer skills. The repository name `trivia-dota-2` is historical. The app is not a game. A candidate opens a role track, sits quizzes on its branches, and reads lessons on the research behind the questions.

## Key Functionality

- **Role tracks.** Two tracks exist: Backend Developer and AI-Assisted Developer (`domain/src/role-track.ts`). Each branch of a track is one quiz. Context & Retrieval is the third branch of the AI-Assisted Developer track and depends on How LLMs Work.
- **Tiered quizzes.** Each bank has four tiers (easy, medium, hard, extreme) and a score unit called MMR per question. A player climbs the tiers in a sitting.
- **Evidence ledgers.** Each AI and engineering area has a ledger in `docs/research/practice/<area>.md`. A ledger row is a claim with a grade (strong, moderate, contested, folklore, unsupported, retired), a boundary, sources, and the questions that it keys.
- **Lessons.** A lesson is a set of step pages that teach a few ledger claims through games. The last page is a boss fight of bank questions on the same claims. Lessons exist for four areas: Agents & Tool Use (26), Prompting (35), Evaluating LLM Output (24) and How LLMs Work (29).
- **Progress.** The server records which branches and lessons a player started and completed, keyed by a browser GUID or an Auth0 subject.
- **Results.** The results screen shows strengths, weaknesses and a link to the lessons for the weakest topic.

## Business Domain Terms

The glossary is `CONTEXT.md`. The main terms are quiz, bank, tier, MMR, category, branch, track, claim, ledger, grade, and lesson. A category of a bank is also the title of a lesson group, so a weakest topic can lead to its lessons.

## Context & Retrieval Area

- The bank `domain/src/context_retrieval_questions/` holds 400 questions, 100 in each tier file.
- Six categories, in reading order: Grounding in Sources, Search & Ranking, Chunking & Document Preparation, Context Selection, Long Context & Placement, Code & Repository Context.
- The ledger `docs/research/practice/context_retrieval.md` is at maturity L4 with 146 rows: 23 strong, 98 moderate, 21 folklore, 3 contested and 1 unsupported.
- The area has no lesson today. The active intent adds the plan and the lessons in `domain/src/lessons/context_retrieval.ts`.

## Users

- Candidates, who sit quizzes and read lessons.
- The project owner, who authors banks, ledgers and lessons with agent help, and keeps the backlog in `jira.md`.
