# Reverse Engineering Timestamp

## Run Record

- Date: 2026-11-22
- Commit: 5815850f6ea28f659d9998b088c2239f71350ecd
- Intent: agent-specs-lessons

Focused scan, Minimal depth, scope express, merged into a STALE store. The developer agent scanned alone. No tests, builds or programs ran, except the read-only script `claims-without-lesson.mjs agent_specs`. The scan read the Agent Specs bank, its questioner and its ledger, the lesson wiring in `index.ts`, `groups.ts` and `boss-fight.ts`, and the two test files that pin each lesson area. The prose of the earlier run (intent `vibe-coding-lessons`, commit 8aeb537c32f36e453e245744bbaee7f98851841f) is kept outside that area. Its deep paths are now shallow, because this run did not read them again.

## Scope of Analysis

```yaml
scope_version: 1
kind: partial
intent: agent-specs-lessons
fingerprint: 979943799496a5bffe5f28280a61e457681ad32b
analyzed:
  paths:
    - domain/src/agent_specs_questions/
    - domain/src/questioners/agent-specs-questioner.ts
    - docs/research/practice/agent_specs.md
    - domain/src/lessons/index.ts
    - domain/src/lessons/groups.ts
    - domain/src/lessons/boss-fight.ts
    - domain/tests/lessons.test.ts
    - server/tests/role-track.test.js
  components:
    - Lesson Registry
    - Lesson Groups
    - Boss Fight
    - Agent Specs Bank
    - Agent Specs Ledger
    - Area Lesson Tests
shallow:
  paths:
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
```
