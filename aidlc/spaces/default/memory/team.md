# Team-Level Rules

> This team's affirmed practices and corrections. Loaded after `org.md` as
> strict-additive guidance.
> Populated by the practices-discovery affirmation gate. Edit at the gate,
> not directly.

## Way of Working

- **Integration branch**: main
- Finished work reaches `main` through a GitHub pull request (for example PR #49 from `fill-out-epics`, PR #18 for E14).
- The work for an intent collects on one working branch. For this intent the branch is `aws-dlc-workflow`. Batch branches merge into the working branch, and the working branch merges into `main` through one pull request at the end.
- We do batch work, such as one lesson batch per ticket, in parallel git worktrees on ticket branches (`quiz-745-llm-eval` to `quiz-752-llm-eval`).
- We merge each batch branch with a real merge commit (`! m Merge QUIZ-<n> ...`), not a squash merge. This replaces the org default of a squash merge. The history keeps each batch's own commits.
- We commit freely. Agents never push. The person pushes.
- Every commit summary uses Arlo's Commit Notation. The `scripts/hooks/commit-msg` hook rejects any other summary. `.gitmessage` is the commit template.
- A feature, bugfix or lesson content (`C`) commit that touches more than 8 lines, tests included, cannot claim `.` or `^`. We split the commit before we downgrade the claim. A large lesson batch commit stays at `!`.
- `NOW.md` holds the goal and the next step, in ten lines or fewer. When a step finishes, we update `NOW.md` and mark the ticket done in `docs/backlog/` in the same change, then run `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs`.
- When we find a defect or a gap mid-task, we file a ticket in `docs/backlog/` at that moment. Filing is not fixing.
- Before an epic closes, we run `adversarial-pr-review` on the epic diff from its merge base.
- For a bug, we first explain the cause and the fix, then wait for approval before the fix. While a `/goal` is set, the agent fixes a bug that blocks the goal without approval, in its own commit, and reports the cause and the fix.

## Walking Skeleton

- We do not build a walking skeleton for lesson work. The lesson system (`domain/src/lessons/`, the server routes, the frontend views) exists and runs end to end for four areas.
- The first lesson batch is ordinary work, with no skeleton checkpoint. A new area is data in one file plus hand-list edits in `index.ts`, `groups.ts` and `boss-fight.ts`.

## Testing Posture

- **Methodology**: test-after
- **Methodology evidence**: The root `CLAUDE.md` says "Write tests after the production code is written" for feature work. The org default is also test-after. The git history shows no test-first commits for lesson batches. Lesson content is checked by the domain build (`domain/scripts/check-lessons.ts`), not by a test that is written first.
- **Ordering**: We write the production code or lesson content for a step, then update and run that layer's tests.
- After each task, we run the tests, the TypeScript build and the linter, in that order (root `CLAUDE.md`, rule 4). The linter is `npm run lint:domain` from the root.
- Test runner: Vitest in `domain/`, `server/` and `frontend/`. Playwright (Chromium only) for `e2e/`. Root `npm test` runs all four.
- A new lesson area must update the literals in `domain/tests/lessons.test.ts` (the ordered id list and a per-area block) and the per-branch count in `server/tests/role-track.test.js`.
- Before we edit a test file, we load `writing-tests`. Before we change a module and trust its suite, we load `verifying-tests`.
- We have no CI and no fixed coverage floor. The coverage report runs before a merge, and line coverage must not go down. The org 80% line floor and the CI-before-merge rule do not apply to this team.
- We fix linter errors and leave warnings. We run one fix cycle for tests and one for lint, then report and stop.

## Guard Policy

<!-- Affirmed by the team. Mode: strict, relaxed, or off. Strict here holds for every intent, whatever one person asks in chat; relaxed or off here applies to every intent whose policy came from its scope, unless project.md or the person sets another; changing this line changes it. A section under the retired Change Control heading, written by an earlier release, is still read. -->

## Deployment

- Agents never push code to a remote. The person pushes and deploys.
- We have no CI pipeline. QUIZ-044 (CI) is skipped on purpose (`NOW.md`, "Not doing"). Tests, builds and lint run on the developer machine only. The two GitHub workflows run Claude agents on comments and reviews, not checks.
- Vercel hosts the app as one serverless function plus static files (`server/vercel.json`). Each branch gets a preview deployment, and each new preview alias must be added to the Auth0 callback lists.
- The domain build output in `server/src/domain/dist/` and the frontend build in `server/public/` are committed to git. A content change must carry its rebuilt output.
- After a deploy that ships a migration, we run `npm run check:schema` in `server/`. A deploy to a new database runs `npm run migrate -- 010` first.
- This intent ships lesson data only, with no migration. Rollback is a revert of the lesson commits plus a rebuild of `server/src/domain/dist`.

## Code Style

- ESLint with `@typescript-eslint/recommended` at the root (`eslint.config.js`) and in `domain/` (`domain/eslint.config.js`). The domain lint runs with `npm run lint:domain` from the root or `npm run lint` in `domain/`. `server/` and `frontend/` have no lint script.
- No Prettier or other formatter config exists. We follow the style of the existing code.
- We follow OOP, command/query separation and dependency injection where it makes code testable.
- Lesson files follow `writing-a-lesson`: the build-order format, at most 900 words of prose per lesson, and the blog voice. Prose follows ASD-STE100 Simplified Technical English (user global `CLAUDE.md`).
- We never edit the compiled output in `server/src/domain/dist` directly. We edit `domain/src` and build.
## Forbidden

<!-- Team-specific forbidden patterns -->

## Mandated

<!-- Team-specific mandates -->

## Corrections

<!-- Self-learning loop appends here. -->
