# Reverse Engineering Timestamp

## Run Record

- Date: 2026-11-21
- Commit: 5ab8416980f5b75e2d7436e121dd14cee97bd98e

Full rescan requested over `./`, Standard depth, scope mvp, for intent `context-retrieval-lesson`. The developer agent scanned and synthesized alone (collaborators off). No tests, builds or programs ran. The scan read the lesson system and the Context & Retrieval area deeply and the rest of the repository at directory or header level. The block below records only the deep reads, so it is `kind: partial`.

## Scope of Analysis

```yaml
scope_version: 1
kind: partial
intent: context-retrieval-lesson
fingerprint: d8982763a30cbaa774351a53a96536818af1f6a9
analyzed:
  paths:
    - domain/src/lessons/lesson.ts
    - domain/src/lessons/index.ts
    - domain/src/lessons/groups.ts
    - domain/src/lessons/boss-fight.ts
    - domain/src/lessons/lesson-check.ts
    - domain/src/lessons/lesson-view.ts
    - domain/src/lessons/lesson-text.ts
    - domain/src/context_retrieval_questions/context-retrieval-categories.ts
    - domain/src/questioners/context-retrieval-questioner.ts
    - docs/research/practice/context_retrieval.md
    - scripts/check-lessons.mjs
    - .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs
    - server/src/lesson-progress.js
    - server/migrations/010_lesson_progress.sql
    - frontend/src/lesson-link.ts
    - frontend/src/features/lessons/lesson-steps.ts
    - frontend/src/features/game-over/WeakestTopicLessons.vue
    - domain/package.json
    - domain/tsconfig.json
    - server/package.json
    - server/vercel.json
    - frontend/package.json
    - package.json
  components:
    - Lesson Schema
    - Lesson Registry
    - Lesson Groups
    - Lesson Check
    - Lesson Text
    - Lesson View
    - Boss Fight
    - Context Retrieval Bank
    - Context Retrieval Ledger
    - Lesson Build Check
    - Lesson Routes
    - Lesson Progress Store
    - Lesson Link
    - Lesson Steps
    - Weakest Topic Lessons
    - Writing-a-Lesson Skill Scripts
shallow:
  paths:
    - domain/src/lessons/agentic_coding.ts
    - domain/src/lessons/prompting.ts
    - domain/src/lessons/llm_evaluation.ts
    - domain/src/lessons/llm_fundamentals.ts
    - domain/src/context_retrieval_questions/junior.ts
    - domain/src/context_retrieval_questions/mid.ts
    - domain/src/context_retrieval_questions/senior.ts
    - domain/src/context_retrieval_questions/staff.ts
    - domain/src/questioners/
    - domain/src/generated/
    - domain/src/role-track.ts
    - domain/src/question.ts
    - domain/tests/
    - server/src/app.js
    - server/src/
    - server/migrations/
    - server/tests/
    - frontend/src/features/lessons/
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
