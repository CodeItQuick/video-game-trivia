# Reverse Engineering Timestamp

## Run Record

- Date: 2026-11-22
- Commit: 8aeb537c32f36e453e245744bbaee7f98851841f
- Intent: vibe-coding-lessons

Focused scan, Minimal depth, scope express, merged into a STALE store. The developer agent scanned and synthesized alone (collaborators off). No tests, builds or programs ran. The scan read the lesson system, the Vibe Coding bank and ledger, the lesson build check, the two test files that pin each lesson area, and the frontend lesson views. The prose of the 2026-11-21 run (intent `context-retrieval-lesson`, commit 5ab8416980f5b75e2d7436e121dd14cee97bd98e) is kept outside that area. Its deep paths that this run did not reread are now shallow, because they could not be verified again.

## Scope of Analysis

```yaml
scope_version: 1
kind: partial
intent: vibe-coding-lessons
fingerprint: 354892cb511450cafdf2a3d13cdb4b6f65c9671c
analyzed:
  paths:
    - domain/src/lessons/
    - domain/src/vibe_coding_questions/
    - docs/research/practice/vibe_coding.md
    - scripts/check-lessons.mjs
    - domain/tests/lessons.test.ts
    - server/tests/role-track.test.js
    - frontend/src/features/lessons/
  components:
    - Lesson Schema
    - Lesson Registry
    - Lesson Groups
    - Lesson Check
    - Lesson Text
    - Lesson View
    - Boss Fight
    - Area Lesson Files
    - Vibe Coding Bank
    - Vibe Coding Ledger
    - Lesson Build Check
    - Lesson Steps
    - Lesson Page
    - Lesson List
    - Area Lesson Tests
shallow:
  paths:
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
