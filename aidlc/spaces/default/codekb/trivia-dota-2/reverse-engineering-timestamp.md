# Reverse Engineering Timestamp

## Run Record

- Date: 2026-11-27
- Commit: 9ef46cc32aa85bced1b6f53a892e8a0a8fb487e2
- Intent: lint-error-fixes

Focused scan of the lint area, Minimal depth, merged into a STALE store (prior intent `ai-review-lessons`, commit 187e966106406fb5d0ac2764b00eeef067625633). The developer agent scanned alone and wrote the store candidate into the staging directory. The scan ran the three lint commands read-only with a scratch summary formatter. It ran no tests, no builds and no `--fix`. The source includes the uncommitted lint setup on branch `more-lessons-available` (sonarjs and unicorn in the three configs and manifests). The analyzed paths below are linted file by file. The question bank folders and `domain/src/generated/` under `domain/src/` were counted for lint hits only. The prior deep paths are now shallow, and the prose of the earlier runs is kept outside the lint area.

## Scope of Analysis

```yaml
scope_version: 1
kind: partial
intent: lint-error-fixes
fingerprint: 9e2c54079eff202ea5a7e5bb732faa6730906c19
analyzed:
  paths:
    - domain/eslint.config.js
    - domain/package.json
    - domain/src/
    - domain/tests/
    - domain/test-mbti-manual.js
    - server/eslint.config.mjs
    - server/tests/
    - frontend/eslint.config.mjs
    - frontend/test/
  components:
    - Domain Lint Config
    - Server Test Lint Config
    - Frontend Test Lint Config
    - Domain Test Suite
    - Server Test Suite
    - Frontend Test Suite
shallow:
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
    - domain/tests/vibe-coding-bank.test.ts
    - server/src/app.js
    - server/src/
    - server/migrations/
    - frontend/src/pages/GamePage.vue
    - frontend/src/features/role-track/RoleTrack.vue
    - frontend/src/
    - e2e/
    - scripts/generate-citations.mjs
    - .claude/skills/writing-a-lesson/SKILL.md
    - .claude/skills/maintaining-the-backlog/
    - docs/
    - docs/research/practice/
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
