# Practices Discovery Evidence

> Integrated by `aidlc-pipeline-deploy-agent`. Collaborators were off, so no support review ran and no contribution files exist.

## Sources Inspected

| Source | What it showed | Inference |
|---|---|---|
| `git log --oneline -40` | Every summary uses Arlo's Commit Notation. Lesson batches came from ticket branches, merged with `! m Merge QUIZ-<n> ...` commits. `main` receives work by pull request (`Merge pull request #49 from CodeItQuick/fill-out-epics`). | Short branches, real merges (not squash), pull request into `main`. |
| `git branch -a` | `main` is the remote default (`origin/HEAD -> origin/main`). Many `quiz-<n>-*`, `claude/*` and `worktree-agent-*` branches. The current branch is `aws-dlc-workflow`. | Parallel worktrees per ticket. This intent runs on an epic branch. |
| `git config --local` | `core.hooksPath` is `scripts/hooks`. `commit.template` is `.gitmessage`. | The commit notation is enforced, not only advised. |
| `scripts/hooks/commit-msg` | Rejects a summary that does not match `^[.^!@] [FfBbRrDdmteacCpsn@] .+`. Lets `Merge `, `Revert `, `fixup! ` and `squash! ` through. | Hard rule for the commit summary. |
| `.gitmessage` | The notation cheat sheet and the 8-line rule. | Same rule, as a template. |
| Root `CLAUDE.md` | The per-task routine (tests, TypeScript build, linter). Test-after for features. Bug fixes wait for approval. Fix lint errors, never warnings. One fix cycle only. The 8-line rule. `NOW.md` and `jira.md` rules. Rule 7 on the build output. | Source of the Testing Posture and most Discovered Rules. |
| `NOW.md` | CI is not done (QUIZ-044 skipped). E14 shipped to production by PR #18. Preview branches need Auth0 callback aliases. Append, never insert, in a bank. `npm run check:schema` after a migration deploy. | Deployment is manual through Vercel. No pipeline gate. |
| `.github/workflows/claude.yml`, `claude-code-review.yml` | Both run Claude agents on comments, issues and reviews. No build or test step. | No CI quality gate exists. |
| `server/vercel.json` | One `@vercel/node` function for `src/app.js` and static files from `public/**`. | Vercel hosts the app. Previews per branch. |
| Root and workspace `package.json` | Root: `test` runs domain, server, frontend and e2e. `lint:domain`. Domain: `build` runs `generate-citations.mjs --check`, `tsc` and `check-lessons.mjs`. Each package has `coverage` and `mutate`. `server` has `migrate` and `check:schema`. No `e2e/package.json`. | The domain build is the lesson gate. |
| `eslint.config.js`, `domain/eslint.config.js` | `@typescript-eslint/recommended`. No Prettier config at the root or in a package. | ESLint only. No formatter. |
| `.claude/rules/` | Rules for `adversarial-pr-review` before an epic closes, `interface-review` on `frontend/src/`, `writing-a-lesson`, `writing-tests`, `verifying-tests`, `maintaining-the-backlog` and others. | Skill-load rules become Mandated items. |
| `.claude/skills/writing-a-lesson/SKILL.md` | A lesson is a game of step pages, at most 900 words of prose, written in the build order. `npm run build` in `domain/` fails on each lesson rule breach. Restart the server after each rebuild. | The lesson check routine is the build. |
| `codekb/trivia-dota-2/code-quality-assessment.md` | CI/CD rated poor. Tests good. No enforced coverage threshold. Lists the test literals a new lesson area must update. | Coverage floor is open. |
| `codekb/trivia-dota-2/technology-stack.md`, `architecture.md`, `code-structure.md`, `dependencies.md`, `business-overview.md` | Vitest, Playwright, Stryker, ESLint. Modular monolith on Vercel with Neon Postgres. Context & Retrieval has a 400-question bank, six categories, an L4 ledger of 146 rows, and no lessons. | A new lesson area is data plus hand-list edits. No new runtime piece. |
| `jira.md` (targeted search only) | QUIZ-044 "Set up a CI pipeline with test and build gates", status Skipped. | Confirms that CI is a decision, not a gap. |

## Interview Decisions

The person answered each question in `practices-discovery-questions.md` and confirmed the summary with "Looks correct".

| Question | Answer | Effect on the drafts |
|---|---|---|
| Q1. Which branch does the work for this intent merge into? | A. `aws-dlc-workflow`, then `main` through one pull request at the end | The integration branch stays `main`. Intent work collects on the working branch `aws-dlc-workflow`, which merges to `main` by one pull request. |
| Q2. How is a batch branch merged? | A. A real merge commit, as the history shows | Batch branches merge with a real merge commit. This replaces the org default of a squash merge. |
| Q3. Build a thin end-to-end slice first? | A. No: the lesson system already runs end to end, so the first batch is ordinary work | No walking skeleton and no skeleton checkpoint for lesson work. |
| Q4. What test bar applies before a merge? | C. No CI, but the coverage report runs and must not go down | No CI and no fixed floor. Line coverage must not go down. The org 80% floor and CI before merge do not apply. |
| Q5. How does a change reach production? | X. Other, in the person's words: "do not push the code, I'll do that" | Agents never push. The person pushes and deploys. Added `- NEVER push to a remote; the person pushes and deploys.` under `## Forbidden`. The draft "production deploys from `main` after a pull request merges" was removed, because the person did not affirm it. |
| Q6. Does a lesson content commit (`C`) fall under the 8-line rule? | A. Yes: large batches stay `!` | The 8-line rule covers `C` commits. A large lesson batch commit stays at `!`. |

## Settled Without a Question

- No formatter config exists. The evidence settled this, so the statement is no longer a draft.
- Vercel hosts the app with a preview per branch (`server/vercel.json`, `NOW.md`).
- Rollback for this intent is a revert of the lesson commits plus a rebuild of `server/src/domain/dist`. The intent ships no migration.

## Contradictions Found

- The org default for `mvp` and `feature` scopes adds an 80% line floor and CI before merge. The project has no CI by decision (QUIZ-044). Q4 resolved this for the team.
- The org default merge style is squash. The history shows real merge commits. Q2 resolved this for the team.

## Open Uncertainties

1. The root `CLAUDE.md` tells agents to run `npm run eslint`. The root `package.json` has no `eslint` script. It has `lint:domain`. The rules in `discovered-rules.md` and `team-practices.md` name `npm run lint:domain`.
2. Rule 7 in the root `CLAUDE.md` names `server/src/dist`, and `README.md` names the same wrong path. The domain builds to `server/src/domain/dist` (`domain/tsconfig.json`). QUIZ-763 is open for this. The rule in `discovered-rules.md` names `server/src/domain/dist`.
3. The coverage report has no stored baseline. "Line coverage must not go down" needs a before-and-after run of the `coverage` scripts on each merge.
