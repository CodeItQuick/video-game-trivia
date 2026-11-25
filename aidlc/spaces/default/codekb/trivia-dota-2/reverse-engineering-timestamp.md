# Reverse Engineering Timestamp

## Run Record

- Date: 2026-11-24
- Commit: 7e88bd15db9e626323d60980d12b5d28d78c00ee
- Intent: ai-workflow-lessons

Focused scan, Minimal depth, scope express, merged into a STALE store. The developer agent scanned alone and wrote the store candidate into the staging directory, as its brief said. No tests, builds or linters ran. The scan ran two read-only programs: `claims-without-lesson.mjs ai_workflow` and a count of the ledger keys against the built `server/src/domain/dist/ai_workflow_questions/`. The scan read the AI-Assisted Workflow bank, its questioner and its ledger, the lesson wiring in `index.ts`, `groups.ts` and `boss-fight.ts` as E57 left it, the shape of `llm_apis.ts`, and the two test files that pin each lesson area. The prose of the earlier run (intent `llm-apis-lessons`, commit cf4d359dee75fe7e5171650838473069084c0891) is kept outside that area. Its deep paths that this run did not read again are now shallow.

## Scope of Analysis

```yaml
scope_version: 1
kind: partial
intent: ai-workflow-lessons
fingerprint: 39bb3980b91f019907a29635e6b6a9ee1f4ff773
analyzed:
  paths:
    - domain/src/ai_workflow_questions/
    - domain/src/questioners/ai-workflow-questioner.ts
    - docs/research/practice/ai_workflow.md
    - domain/src/lessons/index.ts
    - domain/src/lessons/groups.ts
    - domain/src/lessons/boss-fight.ts
    - domain/src/lessons/llm_apis.ts
    - domain/tests/lessons.test.ts
    - server/tests/role-track.test.js
  components:
    - Lesson Registry
    - Lesson Groups
    - Boss Fight
    - Area Lesson Files
    - AI Workflow Bank
    - AI Workflow Ledger
    - Area Lesson Tests
shallow:
  paths:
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
    - domain/src/ai_code_review_questions/ai-code-review-categories.ts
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
    - server/src/domain/dist/ai_workflow_questions/
```
