# Code Quality Assessment

The scans read files only. They ran no tests, builds or linters, so no pass or fail result is recorded here.

## Summary

| Area | Rating | Evidence |
|---|---|---|
| Tests | good | 50 domain, 30 server, 50 frontend and 7 e2e test files. Stryker mutation config in each package |
| Build checks | good | The domain build fails on stale citations and on each lesson rule breach |
| Linting | fair | ESLint at the root and in `domain/`. No lint script in `server/` or `frontend/` |
| CI/CD | poor | No build or test pipeline. CI was skipped on purpose (QUIZ-044). The two workflows run Claude agents only |
| Documentation | good | `README.md`, `CONTEXT.md`, three ADRs, plan notes, ticket ids in doc comments. Some build paths and counts are wrong (below) |

## Test Coverage

- **Domain**: one test file per bank (`*-bank.test.ts`, including `context-retrieval-bank.test.ts` and `vibe-coding-bank.test.ts`), plus `lessons.test.ts`, `lesson-check.test.ts`, `lesson-view.test.ts` and `boss-fight.test.ts` for the lesson system.
- **Server**: `lessons.test.js`, `lesson-progress.test.js` and `role-track.test.js` cover the lesson routes, the store and the per-branch lesson count.
- **Frontend**: one test per lesson view, `lesson-steps.test.ts` with a snapshot, and `lesson-link.test.ts`.
- **Coverage**: `coverage` scripts exist with `@vitest/coverage-v8`. No threshold is enforced. The team rule is that line coverage must not go down before a merge.

## Lesson Tests That a New Area Must Update

State at commit 187e9661, after E58:

- `domain/tests/lessons.test.ts:15` holds every lesson id in order as one literal (287 ids, last `'confidence-and-critical-thinking'`). The `ai_code_review` ids go at the end.
- `domain/tests/lessons.test.ts:21-29` holds the group-by-group reading order of each grouped area (QUIZ-782), newest area first (`ai_workflow` at line 22). A new grouped area adds one row at line 22.
- `domain/tests/lessons.test.ts:179-203` (the `ai_workflow` block) is the latest per-area block pattern: the area ids, five boss questions per lesson, the group titles, `areaOf` of the branch, and a bank of 400. A new block goes after line 203, before the tool selection toggle block at line 205.
- `server/tests/role-track.test.js:85-86` holds the lesson count literal per branch: `{ agentic: 26, prompting: 35, evaluation: 24, fundamentals: 29, retrieval: 37, vibe: 26, specs: 35, apis: 40, workflow: 35 }`. Reviewing AI-Generated Code adds an entry for `counts['ai-code-review']` on both lines.
- `domain/tests/boss-fight.test.ts:58` wants three or more boss questions per lesson.

## Technical Debt

1. **Wrong build path in the agent instructions.** `README.md`, the root `CLAUDE.md` (rule 7), `domain/CLAUDE.md` and `server/CLAUDE.md` name `server/src/dist`. The domain writes to `server/src/domain/dist` (`domain/tsconfig.json`). QUIZ-763 is open. `README.md` is not in that ticket.
2. **Build output in git.** `server/src/domain/dist/` and `server/public/` are tracked. Stale bundles sit in `dist/` and `server/src/dist/`. A diff of a lesson change also carries compiled output.
3. **Module type warning.** `domain/package.json` has no `"type"` field, so the domain lint prints `MODULE_TYPELESS_PACKAGE_JSON` (QUIZ-765).
4. **The build depends on agent tooling.** `scripts/generate-citations.mjs` imports `parseLedger` from `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs`.
5. **Hand lists per area.** `index.ts`, `groups.ts` and `boss-fight.ts` each need an edit for a new lesson area, and the tests above hold literals. A missed `lessonBanks` entry gives an empty boss fight at runtime, because `app.js` reads `lessonBanks[lesson.area] ?? []`. The boss fight test catches it only when it runs.
6. **Large generated file.** `domain/src/generated/practice-citations.ts` is 208,142 lines and compiles on every domain build.
7. **Large backlog file.** `jira.md` is about 1.7 MB in one file.
8. **Stray files.** `cpu_single_threaded.js`, `9-questions-example.md` and `domain/test-mbti-manual.js` are named only in `jira.md` and one plan in `docs/superpowers/plans/`. No code imports them.
9. **Circular import.** `questioner-factory.ts` and `role-track.ts` import each other. It is documented and safe today (QUIZ-132).
10. **Shared stems.** QUIZ-247 is open: 47 cited stems are shared between banks, so a question can show another bank's evidence. Lesson boss fights filter by `c.area === lesson.area`, so they are not affected.
11. **Stale counts in the Vibe Coding area.** `vibe-coding-categories.ts:16` says that the ledger holds 29 keyable claims. It holds 84. Research log pass 8 in `docs/research/practice/vibe_coding.md` says "40 of 40 questions". The bank holds 400, all keyed. A plan must count from the ledger rows.
12. **Stale test name.** `domain/tests/lessons.test.ts:14` is named "lists the nine lessons in order". Its literal holds 287 ids.
13. **Stale count in the Agent Specs area.** Research log pass 10 in `docs/research/practice/agent_specs.md` says "40 of 40 questions". The bank holds 400, all keyed by 111 claims. A plan must count from the ledger rows.
14. **Thin keys in the Agent Specs area.** 41 of the 111 keyable claims key fewer than 4 questions, and 6 key only 2. A lesson needs claims whose keys add to 5 or more for the five boss questions that the per-area test pins.
15. **Stale counts in the LLM APIs area.** The ledger header says 7 passes, and Research log pass 7 says "40 of 40 questions" and "77 keyable claims listed as uncovered". The bank holds 400 questions, all keyed by 117 claims. `llm-apis-categories.ts:5-6` gives the old "seven free first tags ... forty questions" as history.
16. **Rows with no model in the LLM APIs area.** The ledger header says that every claim names its model generation. Four folklore rows (`-13`, `-20`, `-40`, `-44`) name no model and no year.
17. **Stale counts in the AI-Assisted Workflow area.** `ai-workflow-categories.ts:16-17` says "Five and not six, because the ledger holds 22 keyable claims". It holds 113. The Open gaps pass 8 paragraph in `docs/research/practice/ai_workflow.md` says "The 30 new rows key no question yet". All 113 keyable claims key questions, and the bank holds 400. Research log pass 7 says "40 of 40 questions". A plan must count from the ledger rows and the bank.
18. **Rows with no model in the AI-Assisted Workflow area.** The ledger header says that every claim names its model generation. `ai_workflow-28` (folklore) names no model and no year. 59 of 128 rows name no tool or model by name, and 58 of those name a year.
19. **Keys in the AI-Assisted Workflow area.** 52 of the 113 keyable claims key 3 questions and 61 key 4. No claim keys 2 or 5. Two claims give a full boss fight of 5.
20. **Stale counts in the Reviewing AI-Generated Code area.** The Open gaps in `docs/research/practice/ai_code_review.md` say "the 98 keyable claims" and "Twenty-two claims carry the ceiling of five". The ledger holds 97 keyable claims, because `-24` is retired, and 23 claims key five (`-92` gained the rewritten `junior.ts#9`). The Open gaps also say that every line holds 16 claims after pass 8. Human Review now holds 15. Research log pass 9 says "40 of 40 questions" and "62 keyable claims uncovered". The bank holds 400, all keyed. The header date (2026-11-01) is older than the QUIZ-493 edits (2026-11-09). `ai-code-review-categories.ts:5-6` gives the old "six free first tags across forty questions" as history. A plan must count from the ledger rows and the bank.
21. **Thin keys in the Reviewing AI-Generated Code area.** `ai_code_review-22` and `-33` key one question each. 5 claims key 3, 67 key 4 and 23 key 5. A lesson that holds `-22` or `-33` needs other claims to reach the five boss questions.
22. **Older models and non-code tasks in the Reviewing AI-Generated Code area.** Many rows rest on 2022 to 2024 models, and `-38`, `-81`, `-82` and `-85` rest on non-code tasks (Open gaps). A lesson sentence must not move a finding to a newer model or to code when its row does not.

## Security Notes

- Lesson reads are public. Progress writes trust the `completed` flag, which changes only the caller's own list.
- `resolvePlayer` makes a verified token win over `?player_id=`. A GUID player can be named by anyone who knows the GUID. Nothing identifying is stored against a GUID (`server/src/auth.js`).
- SQL uses tagged templates from `@neondatabase/serverless`, which bind parameters.
- No secret is in the scanned source. `.env` and `.env.local` are ignored.
- A new lesson area is static data. It adds no route, input or stored field.
