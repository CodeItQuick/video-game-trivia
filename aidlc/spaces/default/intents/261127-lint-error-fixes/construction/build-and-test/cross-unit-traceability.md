# Cross-Unit Traceability: E60 Lint Error Fixes

**Verdict:** fail. One ID is uncovered: NFR5.

Express scope has no Units. Every ID is owned by the stage `code-generation`.

| ID | Covered | Target file |
|---|---|---|
| FR1.1 | Yes | `domain/eslint.config.js` |
| FR1.2 | Yes | `server/eslint.config.mjs` |
| FR1.3 | Yes | `frontend/eslint.config.mjs` |
| FR2.1 | Yes | `jira.md` |
| FR2.2 | Yes | `jira.md` |
| FR2.3 | Yes | `.claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs` |
| FR3.1 | Yes | `domain/src/statistics.ts` |
| FR4.1 | Yes | `domain/src/game-runner.ts` |
| FR5.1 | Yes | `frontend/test/features/role-track/role-track.test.ts` |
| FR6.1 | Yes | `scripts/generate-citations.mjs` |
| FR6.2 | Yes | `domain/src/generated/practice-citations.ts` |
| FR6.3 | Yes | `domain/tests/generate-citations.test.ts` |
| FR7.1 | Yes | `domain/src/console-wrapper.ts` |
| FR7.2 | Yes | `domain/src/software-testing-questions/mid-tester.ts` |
| FR7.3 | Yes | `frontend/test/features/role-track/role-track.test.ts` |
| FR7.4 | Yes | `server/src/domain/dist/index.js` |
| FR8.1 | Yes | `domain/src/questioners/questioner-factory.ts` |
| FR8.2 | Yes | `server/tests/fixtures/claim.json` |
| FR9.1 | Yes | `server/tests/support/random.js` |
| FR9.2 | Yes | `domain/eslint.config.js` |
| FR10.1 | Yes | `domain/src/lessons/lesson-text.ts` |
| FR11.1 | Yes | `domain/tests/support/categories.ts` |
| FR11.2 | Yes | `domain/src/statistics.ts` |
| FR11.3 | Yes | `server/tests/support/under-conversion.js` |
| FR11.4 | Yes | `domain/src/index.ts` |
| NFR1 | Yes | `domain/tests/game.test.ts` |
| NFR2 | Yes | `server/src/domain/dist/index.js` |
| NFR3 | Yes | `domain/eslint.config.js` |
| NFR4 | Yes | `domain/eslint.config.js` |
| NFR5 | No | Deferred at Code Generation: server coverage, QUIZ-877 |
| NFR6 | Yes | `.gitmessage` |
