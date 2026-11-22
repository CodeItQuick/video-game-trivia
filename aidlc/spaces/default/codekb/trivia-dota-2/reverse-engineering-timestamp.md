# Reverse Engineering Timestamp

## Run Record

- Date: 2026-11-22
- Commit: cf4d359dee75fe7e5171650838473069084c0891
- Intent: llm-apis-lessons

Focused scan, Minimal depth, scope express, merged into a STALE store. The developer agent scanned alone and wrote the store files in place, as its brief said. No tests, builds or linters ran. The scan ran two read-only programs: `claims-without-lesson.mjs llm_apis` and a count of the ledger keys against the built `server/src/domain/dist/llm_apis_questions/`. The scan read the LLM APIs bank, its questioner and its ledger, the lesson wiring in `index.ts`, `groups.ts` and `boss-fight.ts`, and the two test files that pin each lesson area. The prose of the earlier run (intent `agent-specs-lessons`, commit 5815850f6ea28f659d9998b088c2239f71350ecd) is kept outside that area. Its deep paths are now shallow, because this run did not read all of them again.

## Scope of Analysis

```yaml
scope_version: 1
kind: partial
intent: llm-apis-lessons
fingerprint: 9a116c8af0d3e8a0cf02501407bf54325de73cda
analyzed:
  paths:
    - domain/src/llm_apis_questions/
    - domain/src/questioners/llm-apis-questioner.ts
    - docs/research/practice/llm_apis.md
    - domain/src/lessons/index.ts
    - domain/src/lessons/groups.ts
    - domain/src/lessons/boss-fight.ts
    - domain/tests/lessons.test.ts
    - server/tests/role-track.test.js
  components:
    - Lesson Registry
    - Lesson Groups
    - Boss Fight
    - LLM APIs Bank
    - LLM APIs Ledger
    - Area Lesson Tests
shallow:
  paths:
    - domain/src/agent_specs_questions/
    - domain/src/questioners/agent-specs-questioner.ts
    - docs/research/practice/agent_specs.md
    - domain/src/lessons/
    - domain/src/lessons/vibe_coding.ts
    - domain/src/lessons/lesson-view.ts
    - domain/src/vibe_coding_questions/
    - docs/research/practice/vibe_coding.md
    - scripts/check-lessons.mjs
    - frontend/src/features/lessons/
    - domain/src/agentic_coding_questions/agentic-coding-categories.ts
    - domain/src/context_retrieval_questions/context-retrieval-categories.ts
    - domain/src/questioners/context-retrieval-questioner.ts
    - docs/research/practice/context_retrieval.md
    - .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs
    - server/src/lesson-progress.js
    - server/migrations/010_lesson_progress.sql
    - frontend/src/lesson-link.ts
    - frontend/src/features/game-over/WeakestTopicLessons.vue
    - domain/package.json
    - domain/tsconfig.json
    - server/package.json
    - server/vercel.json
    - frontend/package.json
    - package.json
    - domain/src/context_retrieval_questions/junior.ts
    - domain/src/context_retrieval_questions/mid.ts
    - domain/src/context_retrieval_questions/senior.ts
    - domain/src/context_retrieval_questions/staff.ts
    - domain/src/questioners/
    - domain/src/generated/
    - domain/src/role-track.ts
    - domain/src/question.ts
    - domain/tests/
    - domain/tests/vibe-coding-bank.test.ts
    - server/src/app.js
    - server/src/
    - server/migrations/
    - server/tests/
    - frontend/src/pages/GamePage.vue
    - frontend/src/features/role-track/RoleTrack.vue
    - frontend/src/
    - frontend/test/
    - e2e/
    - scripts/generate-citations.mjs
    - .claude/skills/writing-a-lesson/SKILL.md
    - .claude/skills/maintaining-the-backlog/
    - docs/
    - jira.md
    - NOW.md
    - README.md
    - CONTEXT.md
    - domain/src/lessons/agent_specs.ts
    - domain/src/lessons/agentic_coding.ts
    - domain/src/questioners/questioner-factory.ts
    - domain/src/llm_fundamentals_questions/llm-fundamentals-categories.ts
    - docs/research/practice/agentic_coding.md
    - server/src/domain/dist/llm_apis_questions/
```
