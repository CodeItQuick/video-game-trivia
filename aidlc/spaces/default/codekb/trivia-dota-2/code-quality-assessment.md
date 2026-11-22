# Code Quality Assessment

The scan read files only. It ran no tests, builds or linters, so no pass or fail result is recorded here.

## Summary

| Area | Rating | Evidence |
|---|---|---|
| Tests | good | 50 domain, 30 server, 50 frontend and 7 e2e test files. Stryker mutation config in each package |
| Build checks | good | The domain build fails on stale citations and on each lesson rule breach |
| Linting | fair | ESLint at the root and in `domain/`. No lint script in `server/` or `frontend/` |
| CI/CD | poor | No build or test pipeline. CI was skipped on purpose (QUIZ-044). The two workflows run Claude agents only |
| Documentation | good | `README.md`, `CONTEXT.md`, three ADRs, plan notes, ticket ids in doc comments. Some build paths are wrong (below) |

## Test Coverage

- **Domain**: one test file per bank (`*-bank.test.ts`, including `context-retrieval-bank.test.ts`), plus `lessons.test.ts`, `lesson-check.test.ts`, `lesson-view.test.ts` and `boss-fight.test.ts` for the lesson system.
- **Server**: `lessons.test.js`, `lesson-progress.test.js` and `role-track.test.js` cover the lesson routes, the store and the per-branch lesson count.
- **Frontend**: one test per lesson view, `lesson-steps.test.ts` with a snapshot, and `lesson-link.test.ts`.
- **Coverage**: `coverage` scripts exist with `@vitest/coverage-v8`. The scan found no enforced threshold. The org default for scope mvp is an 80% line floor.

## Lesson Tests That a New Area Must Update

- `domain/tests/lessons.test.ts:15` holds every lesson id in order as one literal.
- Per-area blocks in the same file check the area ids, the group titles and a boss fight of five per lesson.
- `server/tests/role-track.test.js:78` holds the lesson count literal per branch: `{ agentic: 26, prompting: 35, evaluation: 24, fundamentals: 29 }`.
- `domain/tests/boss-fight.test.ts:58` wants three or more boss questions per lesson.

## Technical Debt

1. **Wrong build path in the agent instructions.** `README.md`, the root `CLAUDE.md` (rule 7), `domain/CLAUDE.md` and `server/CLAUDE.md` name `server/src/dist`. The domain writes to `server/src/domain/dist` (`domain/tsconfig.json`). QUIZ-763 is open. `README.md` is not in that ticket.
2. **Build output in git.** `server/src/domain/dist/` (217 files) and `server/public/` are tracked. Stale bundles sit in `dist/` and `server/src/dist/`. A diff of a lesson change also carries compiled output.
3. **Module type warning.** `domain/package.json` has no `"type"` field, so the domain lint prints `MODULE_TYPELESS_PACKAGE_JSON` (QUIZ-765).
4. **The build depends on agent tooling.** `scripts/generate-citations.mjs` imports `parseLedger` from `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs`.
5. **Hand lists per area.** `index.ts`, `groups.ts` and `boss-fight.ts` each need an edit for a new lesson area, and the tests above hold literals. A missed `lessonBanks` entry gives an empty boss fight at runtime, because `app.js` reads `lessonBanks[lesson.area] ?? []`. The boss fight test catches it only when it runs.
6. **Large generated file.** `domain/src/generated/practice-citations.ts` is 208,142 lines and compiles on every domain build.
7. **Large backlog file.** `jira.md` is about 1.7 MB in one file.
8. **Stray files.** `cpu_single_threaded.js`, `9-questions-example.md` and `domain/test-mbti-manual.js` are named only in `jira.md` and one plan in `docs/superpowers/plans/`. No code imports them.
9. **Circular import.** `questioner-factory.ts` and `role-track.ts` import each other. It is documented and safe today (QUIZ-132).
10. **Shared stems.** QUIZ-247 is open: 47 cited stems are shared between banks, so a question can show another bank's evidence. Lesson boss fights filter by `c.area === lesson.area`, so they are not affected.

## Security Notes

- Lesson reads are public. Progress writes trust the `completed` flag, which changes only the caller's own list.
- `resolvePlayer` makes a verified token win over `?player_id=`. A GUID player can be named by anyone who knows the GUID. Nothing identifying is stored against a GUID (`server/src/auth.js`).
- SQL uses tagged templates from `@neondatabase/serverless`, which bind parameters.
- No secret is in the scanned source. `.env` and `.env.local` are ignored.
