# Developer tools that this codebase uses today (local inventory, 2026-12-17)

All sources are file paths in `C:\Users\evano\WebstormProjects\trivia-dota-2`. A number after a colon is a line number. No web source was used. No `.env` value was read.

## 1. What is the stack?

### Takeaway
The repository is three npm packages (`domain/`, `server/`, `frontend/`) plus a root package that holds Playwright. The stack is TypeScript 5.9 and Vue 3 on Vite 7, a plain JavaScript Fastify 5 server on Vercel, Neon Postgres, and Auth0.

### Cited Findings
- **Root package.** Name `fastify`, `"type": "module"`. Dependencies: `fastify ^5.6.2`, `@fastify/cors ^11.2.0`. Dev dependencies: `@playwright/test ^1.62.1`, `typescript 5.8.3`, `@types/node 20.11.17`. — `package.json:2-27`
- **`domain/`.** TypeScript `~5.9.3`, `ts-node ^10.9.2`, `vitest 4.0.16`, `@vitest/coverage-v8 ^4.0.16`, Stryker `^10.0.0` with the Vitest runner, `@typescript-eslint/*` `^8.56.0`, `eslint-plugin-sonarjs ^4.2.3`, `eslint-plugin-unicorn ^80.0.0`, `eslint-plugin-ai-feedback` from `github:CodeItQuick/eslint-plugin-ai-feedback`. It has no runtime dependency. — `domain/package.json:17-34`
- **`domain/` compiler.** `strict: true`, target `ES2022`, module `nodenext`, `outDir` `../server/src/domain/dist`. — `domain/tsconfig.json:3-13`
- **`server/`.** CommonJS JavaScript, no TypeScript. Dependencies: `fastify ^5.6.2`, `@fastify/cors ^11.2.0`, `@fastify/static ^9.0.0`, `@neondatabase/serverless ^1.1.0` (database driver), `jose ^6.2.10` (JWT check). Dev: `vitest ^4.0.18`, `@vitest/coverage-v8 ^4.1.11`, Stryker `^10.0.0`, `eslint ^10.15.0`, the same three ESLint plugins. — `server/package.json:5,31-47`
- **`frontend/`.** `vue ^3.5.24`, `vite ^7.2.4`, `@vitejs/plugin-vue ^6.0.1`, `tailwindcss ^4.1.18` with `@tailwindcss/vite`, `reka-ui ^2.7.0`, `@auth0/auth0-vue ^2.9.0`, `chart.js ^4.6.1`, `vue-chartjs ^5.3.4`, `mermaid ^12.3.0`. Dev: `vue-tsc ^3.1.4`, `typescript ~5.9.3`, `vitest 4.0.16`, `jsdom ^28.1.0`, `@vue/test-utils ^2.4.6`, `eslint ^10.15.0`, `vue-eslint-parser ^10.5.1`, Stryker `^10.0.0`. — `frontend/package.json:16-47`
- **Frontend build target.** Vite writes to `../server/public`. Plugins are `vue()` and `tailwindcss()`. — `frontend/vite.config.ts:8,17-19`
- **`e2e/`.** It has no `package.json`. Playwright is installed at the root and reads `./e2e`. — `playwright.config.ts:14`, `package.json:13-14,24`
- **Host.** Vercel, with `@vercel/node` for `src/app.js` and `@vercel/static` for `public/**`. — `server/vercel.json:3-12`
- **Auth.** The frontend uses the Auth0 Vue SDK. The server verifies the access token with `jose` (`createRemoteJWKSet`, `jwtVerify`) against `AUTH0_DOMAIN` and `AUTH0_AUDIENCE`. — `frontend/package.json:17`, `server/src/auth.js:39-40,79-87`
- **Runtime.** `README.md:19` requires "Node.js 20 or later". The local machine runs Node v24.23.0 and npm 11.21.3 (`node --version`, `npm --version`). No `package.json` has an `engines` field, and no `.nvmrc` exists (root and package listings).
- **Product.** The app is a quiz and assessment app for developer skills. The repository name is historical. — `README.md:3`

### Inferences
- The root pins TypeScript 5.8.3 and `@types/node` 20.11.17, and the packages use 5.9.3 and `^24.10.4`. QUIZ-934 holds the TypeScript half (`docs/backlog/lint-and-machine-checks.md:1237`).
- `domain/package.json` does not list `eslint` itself. It lists `@eslint/js` and `@eslint/eslintrc` only (`domain/package.json:18-19`). The `eslint` binary reaches `domain/` through another package.
- Three documents name the domain output as `server/src/dist/` (`README.md:11`, `domain/CLAUDE.md`, `server/CLAUDE.md`). The compiler writes to `server/src/domain/dist` (`domain/tsconfig.json:13`). Git tracks 237 files in `server/src/domain/dist` and 3 in `server/src/dist` (`git ls-files`).

### Gaps
- The Vercel project settings (Node version, environment names) are not in git. `server/.vercel/` exists and is not tracked.
- The Neon plan and the Auth0 tenant settings are not in the repository.

## 2. What does each npm script do?

### Takeaway
Each package has test, lint, coverage and mutation scripts. Only `domain/` and `frontend/` have a build. The root has no build and no lint of its own, and it chains the four test suites.

### Cited Findings
- **Root** (`package.json:5-17`):
  - Dev server: `start:server` (Node with `--env-file-if-exists`), `start:frontend` (`npx vite`).
  - Test: `test` runs `test:domain`, `test:server`, `test:frontend`, then `e2e`. `e2e` is `playwright test`. `e2e:ui` is `playwright test --ui`.
  - Content check: `generate:citations`, and `check:citations` (the same script with `--check`).
  - Lint: `lint:domain`, `lint:server`, `lint:frontend`. Each one runs the lint of that package.
- **`domain/`** (`domain/package.json:6-15`):
  - Build: `build` = `generate-citations.mjs --check`, then `tsc`, then `check-lessons`, then `typecheck:tests`.
  - Type check: `typecheck:tests` = `tsc -p tsconfig.test.json` (`noEmit`, `domain/tsconfig.test.json:3-5`).
  - Content check: `check-lessons`, `claims-without-lesson` (both through `ts-node`).
  - Test: `test` = `vitest`. Lint: `lint` = `eslint .`, `lint:fix`.
  - Coverage: `coverage` = `vitest run --coverage` with the `text` and `json-summary` reporters.
  - Mutation: `mutate` = `stryker run --buildCommand "" --mutate`.
  - `start` = `ts-node src/index.ts`.
- **`server/`** (`server/package.json:7-15`):
  - Dev server: `dev` and `start`. Both build the frontend first, then run `src/app.js`.
  - Migrate: `migrate` = `scripts/migrate.mjs`. Schema check: `check:schema` = `scripts/check-schema.mjs`.
  - Test: `vitest`. Coverage and mutation: the same commands as `domain/`. Lint: `eslint tests src`.
- **`frontend/`** (`frontend/package.json:5-14`):
  - Dev server: `dev` = `vite`, `preview` = `vite preview`.
  - Build: `build` = `vue-tsc -b`, then `vite build --emptyOutDir`, then `typecheck:tests`.
  - Test: `vitest run --environment jsdom`. Coverage and mutation: as above. Lint: `eslint test src`.
  - Design check: `check:tokens` = `scripts/check-tokens.mjs`.

### Inferences
- The root `CLAUDE.md` names `npm run eslint` and `npm run eslint:domain`. Neither script exists. The real names are `lint:domain`, `lint:server` and `lint:frontend` (`package.json:15-17`).
- `server/` has no build and no type check. Its `dev` and `start` scripts build the frontend as a side effect.

### Gaps
- No script runs all three lints or all builds with one command.

## 3. Which tools exist for each kind, and where is each one configured?

### Takeaway
The repository is strong on tests, lint, mutation tests, custom content checks and commit rules. All of them run on the developer machine only. Deploy, migrations and logs use the smallest tool that works.

### Cited Findings

**Package manager and workspaces**
- npm, with four separate lock files: root, `domain/`, `server/`, `frontend/` (file listing). The root `package.json` has no `workspaces` field. Setup needs `npm install` in four folders (`README.md:25`).

**TypeScript config**
- `domain/tsconfig.json`, `domain/tsconfig.test.json`, `domain/scripts/tsconfig.json`. Frontend: `tsconfig.json` (references), `tsconfig.app.json`, `tsconfig.node.json`, `tsconfig.runtime.json`, `tsconfig.test.json` (file listing).
- The frontend adds `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, `noFallthroughCasesInSwitch` and `noUncheckedSideEffectImports` to `strict` (`frontend/tsconfig.app.json:9-14`).

**Bundler**
- Vite 7 for the frontend only (`frontend/vite.config.ts`). `domain/` uses plain `tsc`. `server/` has no bundler.

**Linter and plugins**
- Four flat configs: `eslint.config.js` (root), `domain/eslint.config.js`, `server/eslint.config.mjs`, `frontend/eslint.config.mjs`.
- `domain/` loads `@eslint/js` recommended, `@typescript-eslint/recommended` through `FlatCompat`, SonarJS recommended, Unicorn recommended, and two configs of the custom plugin: `writing-tests` and `readability` (`domain/eslint.config.js:14-17,42-43`). `no-explicit-any` is `off` (`domain/eslint.config.js:27`). No config sets `projectService`, so the lint has no type information.
- `server/` loads SonarJS, Unicorn and the two custom configs, and ignores `src/**/dist/` (`server/eslint.config.mjs:6`).
- `frontend/` parses `.vue` files with `vue-eslint-parser` and loads the same four rule sets. It loads no Vue rule plugin (`frontend/eslint.config.mjs:9-17`).
- **Custom ESLint plugin.** `eslint-plugin-ai-feedback` is the owner's own plugin, installed from GitHub in all three packages. The installed version is 1.3.0 (`domain/node_modules/eslint-plugin-ai-feedback/package.json`). E65 waits on a push of this plugin (`NOW.md:7`).
- The root config has no script that runs it, and the root package does not install ESLint (`package.json:23-27`).

**Formatter**
- None. No `.prettierrc`, `.editorconfig` or `biome.json` exists at the root or in a package (file listings). `aidlc/spaces/default/memory/team.md` (Code Style) states "No Prettier or other formatter config exists."

**Unit test runner**
- Vitest 4 in all three packages. Configs: `domain/vitest.config.js` and `server/vitest.config.js` (Node environment). The frontend passes `--environment jsdom` on the command line and uses `@vue/test-utils` (`frontend/package.json:10,34`).
- Counts on 2026-12-16: domain 1005 tests, server 374, frontend 1400, e2e 48 (`docs/backlog/lint-and-machine-checks.md:370`).

**End-to-end tests**
- Playwright 1.62, Chromium only, one worker, `fullyParallel: false`, list reporter, trace on failure, screenshot on failure (`playwright.config.ts:13-30`).
- The config starts both dev servers. The API server is never reused, and Vite is reused (`playwright.config.ts:32-58`).
- Six spec files: `accessibility`, `contrast`, `double-click`, `journeys`, `motion`, `role-track`. Support code is in `e2e/support/` (file listing).
- The comment in the config states that the suite is "not a deployment gate" (`playwright.config.ts:10-11`).

**Accessibility and design checks**
- Hand-written Playwright checks: reduced motion and accessible names (`e2e/accessibility.spec.ts:8-18`), and a 4.5:1 contrast ratio on rendered pixels (`e2e/contrast.spec.ts:11-21`). No `axe` package is installed (search of `e2e/`, `package.json`, `frontend/package.json`).
- `frontend/scripts/check-tokens.mjs` counts hard-coded design values and fails when a count rises above `check-tokens.baseline.json`. It lowers the baseline when a count falls (`frontend/scripts/check-tokens.mjs:1-2`). It has its own test file, `check-tokens.test.mjs`.

**Coverage**
- `@vitest/coverage-v8` in all three packages, with a `coverage` script in each. The server excludes `src/domain/dist/**` (`server/vitest.config.js:6-11`). No threshold is set in any config.
- `.claude/skills/verifying-tests/scripts/weakest-covered.mjs` reads the `json-summary` output (`docs/backlog/platform-and-accounts.md:698,702`).
- Recorded domain baseline: 91.07% statements, 93.8% logic-only across 23 files (`.claude/skills/verifying-tests/SKILL.md:38-39`).

**Mutation tests**
- Stryker 10 with the Vitest runner in all three packages: `domain/stryker.config.json`, `server/stryker.config.json`, `frontend/stryker.config.json`.
- `domain/` and `server/` use `coverageAnalysis: perTest`. The server sets `vitest.related: false` (`server/stryker.config.json:13-17`). No config sets incremental mode, a checker or a threshold.
- One file costs 6 to 11 seconds (`.claude/skills/verifying-tests/SKILL.md:30`).

**Snapshot tests**
- One snapshot file in the whole repository: `frontend/test/features/lessons/__snapshots__/lesson-steps.test.ts.snap`. `domain/tests` and `server/tests` have none (file counts).

**Git hooks and commit rules**
- `core.hooksPath` points to `scripts/hooks`, and `commit.template` is `.gitmessage` (`git config --local`).
- One hook: `scripts/hooks/commit-msg`. It rejects a summary that does not match Arlo's Commit Notation (`scripts/hooks/commit-msg:16`).
- No husky, lefthook or pre-commit config exists. No pre-commit or pre-push hook exists (`Test-Path` checks, `scripts/hooks` listing).
- `.gitattributes` forces LF on the hook, the template and the committed domain output (`.gitattributes:1-3`).

**CI**
- No workflow runs tests, a build or lint. `.github/workflows/` holds two files, and both run Claude (see key question 4).

**Host and deploy**
- `server/vercel.json` routes `/api/*` to `src/app.js` and all other paths to `public/`. The build output is committed, so the deploy ships committed files (`docs/backlog/platform-and-accounts.md:736-739`).
- Each branch gets a preview deployment, and each preview alias must go into the Auth0 callback lists (`NOW.md:9`, `team.md` Deployment).
- `.claude/launch.json` defines three local server configs: `server`, `server-memory` and `frontend`.

**Database migrations and schema check**
- 11 plain SQL files, `001` to `011`, in `server/migrations/`.
- `server/scripts/migrate.mjs` applies files in name order, or by a name prefix argument. Its comment states "Deliberately not a migration framework" (`server/scripts/migrate.mjs:1-3,19-29`). It keeps no record of applied migrations and has no rollback.
- `server/scripts/check-schema.mjs` reads `information_schema`, writes nothing, and exits 1 when the schema is behind (`server/scripts/check-schema.mjs:1-8`). `app.js` makes the same check at boot (`server/src/app.js:101`).

**Environment and secrets**
- Files that exist (names only): `server/.env`, `server/.env.local`, `server/.env.local.backup`, `frontend/.env.local`, `frontend/.env.example`.
- Git tracks only `frontend/.env.example` (`git ls-files`). The root `.gitignore` ignores `.env` and `.env.local` (`.gitignore:38-41`). `server/.gitignore:28` ignores `.env*`.
- Node loads the files with `--env-file-if-exists`. No dotenv package is installed (`package.json:5`, `server/package.json:9-12`).
- `vercel env pull` is the documented source of `DATABASE_URL` (`server/scripts/migrate.mjs:12`).
- `.config/auth0/config.json` exists and is not tracked. It is the Auth0 CLI state.

**Observability**
- The server uses the built-in Fastify logger, `logger: true`, and passes `fastify.log` to each store (`server/src/app.js:44,65-101`).
- No error tracker, tracer or analytics package is installed. A search of `server/src` (without `dist`) and `frontend/src` for sentry, opentelemetry, datadog, posthog, plausible, bugsnag, rollbar, `@vercel/analytics` and `speed-insights` found no real hit.

**API description**
- No OpenAPI or Swagger file exists. `server/src/app.js` has 17 route calls and no `schema:` key (pattern counts). A generated prose document exists at `aidlc/spaces/default/codekb/trivia-dota-2/api-documentation.md`.

**Documentation**
- `README.md`, `CONTEXT.md` (a glossary, 161 lines), a `CLAUDE.md` at the root and in each package, `docs/design-system.md`, and `e2e/README.md`.
- `docs/adr/`: 3 ADRs (`0001` to `0003`). `docs/notes/`: 41 files. `docs/research/practice/`: 23 evidence ledger files. `docs/superpowers/`: 11 plans and 8 specs.
- `aidlc/spaces/default/codekb/trivia-dota-2/`: 9 generated documents (architecture, technology stack, dependencies and others).

**Backlog**
- `NOW.md` holds the goal and the sequence. A hook injects it into each prompt (`.claude/settings.json:111-119`).
- The backlog moved from `jira.md` to `docs/backlog/` on 2026-12-17 (`jira.md:1-6`). It is 9 theme files plus `README.md`, with 917 ticket rows up to QUIZ-934 and epics E1 to E67.
- `.claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs` checks it.

**Custom build-time checks**
- `domain/scripts/generate-citations.mjs` builds citation files from the ledgers in `docs/research/practice/`. With `--check` it fails the build when the output is stale or a reference does not resolve (`domain/scripts/generate-citations.mjs:13,23-24`).
- `domain/scripts/check-lessons.ts` fails the domain build when a lesson breaks a design rule, and reports claims with no lesson (`domain/scripts/check-lessons.ts:2-3,21`). The rules are in `domain/scripts/checks/lesson-check.ts`.
- `domain/scripts/claims-without-lesson.ts` is a report script.

**Validator scripts under `.claude/skills/*/scripts/`**
- 43 script files in total. 17 belong to `aidlc-issue-report`. 26 belong to other skills (file listing).
- Project validators: `adding-a-quiz/validate-quiz.mjs`, `evidence-based-practice-questions/validate-ledger.mjs` (the citation generator imports its parser, `domain/scripts/generate-citations.mjs:30`), `keying-a-bank-to-its-ledger/validate-citation-wiring.mjs` and `claim-budget.mjs`, `maintaining-the-backlog/validate-backlog.mjs`, `research-backed-questions/validate-bank.mjs`, `verifying-tests/weakest-covered.mjs`.
- Question statistics: five scripts in `sharpening-quiz-questions/scripts/` and five in `converting-a-bank-to-categories/scripts/`. Two script folders carry a `.test.mjs` file.

**Editor**
- `.idea/` exists (JetBrains). `.vscode/extensions.json` recommends `Vue.volar` only.

### Inferences
- Every check is a command that a person or an agent must choose to run. The only automatic gate is the `commit-msg` hook, and it checks the message format, not the code.
- The custom checks (citations, lessons, tokens, backlog, ledgers) are a distinct kind of tool: content validators for data that lives in the source tree. Generic tool lists do not name this kind.
- The committed build output (`server/public`, `server/src/domain/dist`) replaces a build step at deploy. QUIZ-191 records the risk: nothing compares the bundle with the source (`docs/backlog/platform-and-accounts.md:734-739`).
- `e2e/README.md` is stale. It names `lobby-smoke.spec.ts` and "16 tests", and the folder now holds six other spec files and 48 tests.

### Gaps
- I did not read the rules inside `eslint-plugin-ai-feedback`, so its rule count is not in these notes.
- I searched only `server/src/app.js` for security middleware (helmet, rate limit). No hit. Other files were not searched for it.
- I did not search for visual regression tests (`toHaveScreenshot`).

## 4. What AI developer tooling does the repository configure?

### Takeaway
The AI layer is larger than the application tooling: 80 skills, 14 agents, 14 rules, 19 hook commands and a full AI-DLC workflow engine. Almost all of it guides the agent with text. Two GitHub workflows run Claude on pull requests and comments.

### Cited Findings
- **Hooks.** `.claude/settings.json` registers 19 hook commands across 9 events (`PreToolUse`, `PostToolUse`, `UserPromptSubmit`, `SessionStart`, `SessionEnd`, `PreCompact`, `SubagentStart`, `SubagentStop`, `Stop`). 17 are `aidlc engine hook ...` commands. 2 are the project's own: `log-skill.mjs` on the `Skill` tool, and the `NOW.md` injector (`.claude/settings.json:57-261`).
- `.claude/hooks/log-skill.mjs` appends one line for each skill call to `.claude/skill-usage.jsonl` (`.claude/hooks/log-skill.mjs:1-3`). `.claude/hooks/` holds 21 files.
- The one `Stop` hook runs `aidlc engine hook continue-workflow`. No hook runs a test, a type check or a lint (`.claude/settings.json:249-259`).
- **Permissions.** The allow list pre-approves `Edit(/**)`, `Task`, `WebSearch` and the AI-DLC commands (`.claude/settings.json:5-52`). `.claude/settings.local.json` exists and was not read.
- **Plugin.** `superpowers@claude-plugins-official` is enabled (`.claude/settings.json:262-264`).
- **Skills.** 80 folders in `.claude/skills/`. 43 start with `aidlc`. 37 do not (folder counts). `skills-lock.json` locks 26 third-party skills by hash, and `.agents/skills/` holds 26 folders. `frontend/skills-lock.json` locks 1.
- Project skills that carry scripts or project rules include `adding-a-quiz`, `adversarial-pr-review`, `converting-a-bank-to-categories`, `evidence-based-practice-questions`, `keying-a-bank-to-its-ledger`, `maintaining-the-backlog`, `research-backed-questions`, `sharpening-quiz-questions`, `ux-heuristics-eval`, `verifying-tests` and `writing-a-lesson` (folder listing).
- `.claude/writing-tests/` holds the project config for the user-level `writing-tests` skill: `config.json`, `found-by.md`, `project.md`.
- **Rules.** 14 files in `.claude/rules/`. Most are one-line triggers that load a skill before an edit to a path.
- **Agents.** 14 files in `.claude/agents/`, all AI-DLC roles.
- **AI-DLC.** `.claude/sensors/` has 6 sensors, with `aidlc-linter.md` and `aidlc-type-check.md` among them. `.claude/scopes/` has 11 scopes. `.claude/tools/` has 131 files. The default scope is `classic` (`.claude/settings.json:54-56`). `aidlc.settings.json` sets the model preset `balanced`.
- **`aidlc/` workspace.** One space (`default`) with `memory/` (org, team, project and phase rules), `codekb/` (9 generated documents), `knowledge/`, and 8 intent records dated 261115 to 261127.
- **MCP.** No `.mcp.json` exists at the root or in `.claude/` (`Test-Path`). `.claude/CLAUDE.md` describes one, so the text and the disk disagree.
- **Worktrees.** `.claude/worktrees/` holds 101 folders, and `git worktree list` shows 100 entries. `team.md` (Way of Working) records batch work in parallel worktrees.
- **GitHub workflows.** `.github/workflows/claude.yml` runs `anthropics/claude-code-action@v1` when a comment, review or issue names `@claude` (`claude.yml:15-19,35`). `.github/workflows/claude-code-review.yml` runs the `code-review` plugin on each pull request event (`claude-code-review.yml:4-5,39-41`). Both have read-only permissions on contents and pull requests.
- **Other agent files.** `.github/copilot-instructions.md` (one rule), `.memsearch/memory/`, `.superpowers/sdd/`, `.product-review/brief.md`.

### Inferences
- The split between text guidance and machine checks matches the finding of the earlier survey (`docs/notes/2026-12-16-ai-dev-tooling.md:9`).
- The skill usage log is the only measure of which skill fires. QUIZ-933 plans to read it (`docs/backlog/lint-and-machine-checks.md:1236`).

### Gaps
- I did not classify each of the 37 non-AI-DLC skills as project-written or third-party. The lock file gives 26 third-party skills, so about 11 are project-written.
- I did not read `.claude/settings.local.json`, so local hooks or permissions are unknown.

## 5. Which kinds of tool did the owner decide NOT to use, and what did the earlier survey already cover?

### Takeaway
The recorded "no" decisions are CI, a migration framework, coverage and mutation thresholds, a formatter, and a named list of newer TypeScript tools. Each one has a written reason, and most have a condition that reopens it. The survey of 2026-12-16 already ranked the checks for agent-written code, and E67 holds them as tickets.

### Cited Findings

**Decisions against a tool**
- **CI.** QUIZ-044 is skipped: "Skipped 2026-08-29. Not wanted yet. Revisit when more than one person commits, or when a validator gate is missed in review often enough to hurt." — `docs/backlog/platform-and-accounts.md:574-578`. `NOW.md:11` lists it under "Not doing". `team.md` (Deployment) repeats it.
- **Coverage floor.** "We have no CI and no fixed coverage floor. The coverage report runs before a merge, and line coverage must not go down." The org 80% floor does not apply. — `aidlc/spaces/default/memory/team.md`, Testing Posture.
- **Mutation threshold.** "No score threshold and no CI wiring. QUIZ-044 is skipped, and a mutation threshold is met most cheaply by weak assertions." — `docs/backlog/platform-and-accounts.md:704-705`.
- **Migration framework.** `migrate.mjs` is "Deliberately not a migration framework: QUIZ-045 owns that once schema changes need ordering, rollback and a record of what already ran." — `server/scripts/migrate.mjs:2-4`. QUIZ-045 is open (`platform-and-accounts.md:590-600`).
- **Formatter, Knip, `type-coverage`, `dependency-cruiser`.** "Each has vendor or practitioner support only, and a smaller gap than the ten rows." — `docs/notes/2026-12-16-ai-dev-tooling.md:62`.
- **TypeScript 7, Oxlint type-aware lint, Biome.** They do not run with `vue-tsc` and typescript-eslint yet. Look again when `vue-tsc` supports TypeScript 7.1. — `docs/notes/2026-12-16-ai-dev-tooling.md:59`.
- **Compiler flags past `strict`, `fast-check`, a new Playwright MCP server, the Playwright healer agent, more public skill packs.** Each has a stated reason. — `docs/notes/2026-12-16-ai-dev-tooling.md:60-64`.
- **E67 rule.** "No story installs a tool from the 'Not on the list' section of the note." — `docs/backlog/lint-and-machine-checks.md:894-895`.
- **Agent push and deploy.** Agents never push. The person pushes and deploys. — `team.md`, Way of Working and Deployment.
- **Squash merge.** The team uses a real merge commit, not the org default squash merge. — `team.md`, Way of Working.
- **`data-testid`.** The e2e tests select by role or text, and none exists today. — `e2e/README.md:54-60`.
- **A `users` table.** QUIZ-139 decided against it, with the conditions that reopen it. This is a data decision, not a tool decision. — `docs/backlog/platform-and-accounts.md:2049-2054`.

**The earlier survey and E67 (do not repeat)**
- Scope: tools that give agent-written code a better check. It covered linters, TypeScript, tests and the Claude Code harness only (`docs/notes/2026-12-16-ai-dev-tooling.md:3`).
- Main finding: the repository is strong on controls that a model reads and weak on controls that a machine enforces (`...ai-dev-tooling.md:9`).
- The full report ranks 19 additions (`reports/AI development tooling survey.md:19-43`). The note keeps 10, and E67 files them as QUIZ-924 to QUIZ-933 (`docs/backlog/lint-and-machine-checks.md:1227-1236`):
  1. QUIZ-924: typed lint in `domain/`, with `no-explicit-any` at error.
  2. QUIZ-925: Stryker incremental mode and the TypeScript checker.
  3. QUIZ-926: a `Stop` hook that holds a turn on a red domain type check.
  4. QUIZ-927: repeat a changed e2e spec (`--repeat-each`, `--only-changed`).
  5. QUIZ-928: lint rules for a skipped, focused or empty test (Vitest and Playwright plugins).
  6. QUIZ-929: test files that an agent cannot edit while it writes production code.
  7. QUIZ-930: Vitest 5.1 with Stryker 10.1.1.
  8. QUIZ-931: `eslint-plugin-vue` rules.
  9. QUIZ-932: a type check for the server JavaScript (`checkJs`).
  10. QUIZ-933: find the skills that never fire.
- QUIZ-934 holds the TypeScript version mismatch at the root.
- The report rows that the note left out: Knip, a `type-coverage` ratchet, `fast-check`, a layer rule (`dependency-cruiser`), Fastify route schemas with `ts-reset`, `eslint-plugin-regexp`, the `typescript-lsp` plugin, compiler flags past `strict`, and a formatter (`reports/AI development tooling survey.md:33-43`).
- The report also names a pre-commit hook with lint, type check and tests as a second home for the gate (`reports/AI development tooling survey.md:49`).
- No E67 story is started. All rows show `No` (`lint-and-machine-checks.md:1227-1237`).

### Inferences
- The earlier survey did not cover these kinds: CI and delivery, dependency updates, security scans, secrets, observability, database tools, API description, performance, containers, and documentation tools. A new report on tool kinds adds value there.
- The CI decision has a clear trigger: a second committer. The repository has one author today (key question 7).

### Gaps
- `reports/` and `research_notes/` are ignored by git (`.gitignore:36`, `docs/notes/2026-12-16-ai-dev-tooling.md:5`), so the full survey report exists only on this machine.
- I read lines 1 to 70 of the survey report, not the last sections on writers and unconfirmed marks.

## 6. Which kinds of tool are absent with no recorded decision?

### Takeaway
No decision is on record for dependency updates, security and secret scans, uptime checks, bundle analysis, an API description, a runtime version pin, a pre-commit gate, containers or a workspace tool. Error tracking is absent and has an open ticket, QUIZ-046.

### Cited Findings
Evidence base for "no config file": the full root listing and the full listings of `domain/`, `server/`, `frontend/` and `.github/` (each without `node_modules`).

- **Dependency update automation.** No `.github/dependabot.yml`, no `renovate.json`. A search of `docs/backlog/*.md`, `README.md` and `CLAUDE.md` for `dependabot|renovate` found no hit.
- **Dependency vulnerability scan.** No `.snyk`. The same search for `npm audit|snyk` found no hit.
- **Secret scan.** No `.gitleaks.toml` and no pre-commit hook. The same search for `gitleaks|secret scan` found no hit. The only control is `.gitignore`.
- **Static security scan (SAST).** No CodeQL or similar workflow in `.github/workflows/`. `eslint-plugin-sonarjs` is the nearest tool.
- **Error tracking and log aggregation.** Absent. QUIZ-046 is open with no status and asks for an error tracker and a `LOG_LEVEL` variable (`docs/backlog/platform-and-accounts.md:722-731`). So this kind has a ticket and no decision.
- **Frontend error tracking and product analytics.** No vendor package in `frontend/package.json:16-25`, and no hit in `frontend/src`.
- **Uptime monitor and alerts.** The search for `uptime` found one line about a different subject (`quizzes-and-banks.md:2029`). No config exists.
- **Bundle analysis and performance budget.** No visualizer plugin in `frontend/vite.config.ts:8`. No `.lighthouserc`. The search for `lighthouse|bundle anal` found no hit.
- **API description.** No `openapi.*` or `swagger.*` file, no `@fastify/swagger` in `server/package.json:31-37`, and no route schema in `server/src/app.js`.
- **Runtime version pin.** No `.nvmrc`, `.node-version`, `.tool-versions` or `engines` field.
- **Pre-commit code gate.** Only `commit-msg` exists in `scripts/hooks/`. No lint-staged, husky or lefthook.
- **Containers and dev environment.** No `Dockerfile`, compose file or `.devcontainer`.
- **Workspace or task runner.** No `workspaces` field, `turbo.json`, `nx.json` or `pnpm-workspace.yaml`. The root scripts use `cd <package> && npm ...` (`package.json:8-17`).
- **Editor config.** No `.editorconfig`.
- **Repository hygiene files.** No `CODEOWNERS`, pull request template or issue template in `.github/`.
- **Accessibility library.** No `axe` package. Hand-written Playwright checks cover three guarantees and one contrast rule (key question 3).
- **Component workshop, API mocks, load tests.** No Storybook, `msw` or load test package in any `package.json`.
- **Server type check.** Absent today. QUIZ-932 plans it, so this kind has a ticket.
- **Deploy check of the committed bundle.** Absent. QUIZ-191 is open (`platform-and-accounts.md:734-745`).
- **Rollback for migrations.** Absent. QUIZ-045 is open.

### Inferences
- Three absent kinds already have tickets (QUIZ-046, QUIZ-045, QUIZ-191), so the owner knows them. The others have no trace in the backlog files that I searched.
- Several absent kinds need a CI runner or a hosted service to be useful (dependency update pull requests, SAST workflows, uptime checks). The CI decision therefore limits them too.
- Vercel and GitHub can supply some of these kinds from their dashboards (dependency alerts, deploy logs, analytics). The repository cannot show whether they are on.

### Gaps
- Dashboard settings on GitHub, Vercel, Neon and Auth0 are outside the repository. I cannot state that Dependabot alerts, secret scan alerts or Vercel analytics are off.
- The backlog search covered `docs/backlog/*.md`, `README.md` and the root `CLAUDE.md`. It did not cover the 41 files in `docs/notes/`.

## 7. What facts about scale decide which tools pay off?

### Takeaway
One person wrote all 2,370 commits in about 12 months, with heavy agent use and up to 13 parallel worktrees for one epic. The code is small, the content is large, and no hosted gate exists. Tools that serve a team pay off less, and tools that check agent output on the local machine pay off more.

### Cited Findings
- **Developers.** `git shortlog -sn HEAD` shows 1 author with 2,370 commits. The first commit is dated 2025-12-31 and the last 2026-12-17 (`git log`).
- **Pull requests.** Work still reaches `main` through GitHub pull requests, for example #55 (`git log --oneline -30`, `team.md` Way of Working).
- **Packages.** 3 packages plus the root and an `e2e/` folder. 4 lock files. No workspace link.
- **Source files.** `domain/src`: 224 `.ts` files and 356,901 lines, in 27 `*-questions` folders and 16 lesson files. Most of it is content and generated citations. `server/src`: 12 `.js` files outside `dist`. `frontend/src`: 53 `.ts` and 51 `.vue` files. (File counts on 2026-12-17.)
- **Tests.** `domain/tests`: 45 files, 1005 tests. `server/tests`: 25 files, 374 tests. `frontend/test`: 43 files, 1400 tests. `e2e`: 6 spec files, 48 tests. Test counts are from `docs/backlog/lint-and-machine-checks.md:370`.
- **Tracked files.** 1,828 (`git ls-files`). 66 of them are in `server/public` and 237 in `server/src/domain/dist`.
- **Backlog.** 917 ticket rows, the highest id is QUIZ-934, and 67 epics (`docs/backlog/`).
- **Parallel work.** E54 ran 13 batches in parallel worktrees, and E57 ran 13 (`NOW.md:7`). 100 git worktrees exist now.
- **Durations.** One mutation run on one file takes 6 to 11 seconds (`.claude/skills/verifying-tests/SKILL.md:30`). The e2e suite took "about a minute" at 16 tests (`e2e/README.md:6`), and it holds 48 tests now. One e2e test has a 120 second limit and one worker (`playwright.config.ts:16,19`).
- **Platform.** Windows 11 with Git Bash and PowerShell. The E67 pass criterion requires each check to run "from a cold checkout on Windows" (`docs/backlog/lint-and-machine-checks.md:899-901`).
- **Known flaky tests.** QUIZ-796 (a branch play-through) and QUIZ-810 (a lesson-check test that passes its timeout under load) are open (`NOW.md:7`).
- **Database.** Migrations are applied by hand for each database, and `NOW.md:9` warns that a missed migration loses data in memory.

### Inferences
- With one committer, code review tools, `CODEOWNERS` and branch rules add little. The reopen condition for CI names the second committer.
- Agents write most changes in parallel worktrees. A check that runs in each worktree on the local machine (lint, type check, hooks, content validators) fits this shape better than a hosted pipeline.
- The content volume (about 357,000 lines in `domain/src`) explains the custom validators. Generic tools do not check a question bank or a ledger.
- The app is in production with accounts and a database, and it has no error tracker and no uptime check. The gap between test depth and production visibility is the widest one in this inventory.

### Gaps
- No log states the wall time of the full `npm test`, of the domain build or of a lint run. I did not run them, by instruction. `frontend/vite_out.log` holds no build time.
- The number of production users and the request volume are not in the repository.
- The share of commits that an agent wrote is not recorded. The commit author is one person for all of them.
