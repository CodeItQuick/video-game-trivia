# Reverse Engineering Timestamp

## Run Record

- Date: 2026-11-15
- Commit: 2a1f82d32c9d0595081d2a9940e13564f5a2db22

Focused first scan (NO_STORE), Minimal depth, for intent `llm-lessons`. The developer agent scanned and synthesized alone (collaborators off). No tests, builds or programs ran.

## Scope of Analysis

```yaml
scope_version: 1
kind: partial
intent: llm-lessons
fingerprint: 2f500540e90bb0a1dc83207c5dd4125a3478aa41
analyzed:
  paths:
    - domain/src/lessons/lesson.ts
    - domain/src/lessons/index.ts
    - domain/src/lessons/groups.ts
    - domain/src/lessons/boss-fight.ts
    - domain/src/lessons/lesson-text.ts
    - domain/src/lessons/lesson-check.ts
    - domain/src/lessons/lesson-view.ts
    - domain/src/llm_fundamentals_questions/llm-fundamentals-categories.ts
    - docs/research/practice/llm_fundamentals.md
    - frontend/src/lesson-link.ts
    - frontend/src/features/lessons/lesson-steps.ts
    - server/src/lesson-progress.js
    - .claude/skills/writing-a-lesson/
  components:
    - Lesson Schema
    - Lesson Registry
    - Lesson Groups
    - Lesson Check
    - Lesson Text
    - Lesson View
    - Boss Fight
    - LLM Fundamentals Ledger
    - Lesson Link
    - Lesson Steps
    - Lesson Progress Store
    - Writing-a-Lesson Skill
shallow:
  paths:
    - domain/src/lessons/llm_evaluation.ts
    - domain/src/lessons/agentic_coding.ts
    - domain/src/lessons/prompting.ts
    - domain/src/llm_fundamentals_questions/junior.ts
    - domain/src/llm_fundamentals_questions/mid.ts
    - domain/src/llm_fundamentals_questions/senior.ts
    - domain/src/llm_fundamentals_questions/staff.ts
    - frontend/src/features/
    - frontend/src/pages/
    - server/src/app.js
    - domain/src/role-track.ts
    - frontend/src/quiz-registry/
    - scripts/check-lessons.mjs
    - package.json
    - domain/package.json
    - frontend/package.json
    - server/package.json
```
