# Reverse Engineering Timestamp

## Run Record

- Date: 2026-11-25
- Commit: 187e966106406fb5d0ac2764b00eeef067625633
- Intent: ai-review-lessons

Focused scan, Minimal depth, merged into a STALE store. The developer agent scanned alone and wrote the store candidate into the staging directory, as its brief said. No tests, builds or linters ran. The scan ran one read-only program: `claims-without-lesson.mjs ai_code_review`, plus a count of the ledger rows and bank tags. The scan read the Reviewing AI-Generated Code bank, its questioner and its ledger, the lesson wiring in `index.ts`, `groups.ts` and `boss-fight.ts` as E58 left it, the shape of `ai_workflow.ts`, and the two test files that pin each lesson area. The prose of the earlier runs (latest: intent `ai-workflow-lessons`, commit 7e88bd15db9e626323d60980d12b5d28d78c00ee) is kept outside that area. Its deep paths that this run did not read again are now shallow. The prior block listed two build output folders under `shallow.paths`. They are left out of this block, because build output does not go in it.

## Scope of Analysis

```yaml
scope_version: 1
kind: partial
intent: ai-review-lessons
fingerprint: 7170861da68d9306feed7076963364a85bd0edd5
analyzed:
  paths:
    - domain/src/ai_code_review_questions/
    - domain/src/questioners/ai-code-review-questioner.ts
    - docs/research/practice/ai_code_review.md
    - domain/src/lessons/index.ts
    - domain/src/lessons/groups.ts
    - domain/src/lessons/boss-fight.ts
    - domain/src/lessons/ai_workflow.ts
    - domain/tests/lessons.test.ts
    - server/tests/role-track.test.js
  components:
    - Lesson Registry
    - Lesson Groups
    - Boss Fight
    - Area Lesson Files
    - AI Code Review Bank
    - AI Code Review Ledger
    - Area Lesson Tests
shallow:
  paths:
    - domain/src/ai_workflow_questions/
    - domain/src/questioners/ai-workflow-questioner.ts
    - docs/research/practice/ai_workflow.md
    - domain/src/lessons/llm_apis.ts
    - domain/src/lessons/llm_fundamentals.ts
    - domain/src/llm_apis_questions/
    - domain/src/questioners/llm-apis-questioner.ts
    - docs/research/practice/llm_apis.md
    - domain/src/agent_specs_questions/
    - domain/src/questioners/agent-specs-questioner.ts
    - docs/research/practice/agent_specs.md
    - domain/src/lessons/
    - domain/src/lessons/vibe_coding.ts
    - domain/src/lessons/lesson-view.ts
    - domain/src/vibe_coding_questions/
    - domain/src/vibe_coding_questions/vibe-coding-categories.ts
    - domain/src/prompting_questions/prompting-categories.ts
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
```
