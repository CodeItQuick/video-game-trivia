# Test tools and test practices that make agent-written code verifiable (TypeScript, Vitest + Playwright, state at 2026-12-16)

Scope notes for the report writer:

- Every finding below comes from a page that was fetched on 2026-12-16. A claim that came only from a search snippet is in a Gaps list and is marked "snippet only".
- The project has Vitest 4.0, Playwright 1.62 and Stryker 10 installed. Each finding says which version first has the feature, where the source gives it.
- `main.vitest.dev` is the documentation for the main branch. Its version selector showed `v5.2.0-beta.3`. A CLI flag that is listed there is not proof that the flag exists in Vitest 4.0.
- GitHub release pages show a day and a month, with no year. The year 2026 for those dates is an inference from the release order.

## 1. Which Vitest features from 2025 and 2026 matter for agent work? What is new in Vitest 4.x, and is there a Vitest 5?

### Takeaway
Vitest 5.0 (2026-09-03) and 5.1 (2026-11-02) exist, and the project is two releases behind on agent features. The highest-value items are the `agent` reporter and tags (4.1), `--repeats` and failed unawaited assertions (5.0), and `--last-failed` plus `--since-last-run` (5.1).

### Cited Findings

Release line:

- The Vitest blog lists these posts: 3.0 (2025-01-17), 3.2 (2025-06-02), 4.0 (2025-10-22), 4.1 (2026-03-12), 5.0 (2026-09-03), 5.1 (2026-11-02). — [Vitest blog index](https://main.vitest.dev/blog)
- "Vitest 5 requires Vite >= 6.4.0 and Node.js >= 22.12.0." The project uses Vite 7, so the Vite requirement is met. — [Announcing Vitest 5.0, 2026-09-03](https://main.vitest.dev/blog/vitest-5)
- The main-branch documentation shows `v5.2.0-beta.3` as the current version. — [Seeded Tests guide](https://main.vitest.dev/guide/seeded-tests/)

Vitest 4.1 (2026-03-12), not yet installed (project has 4.0):

- `agent` reporter. Vitest enables it automatically when it detects an AI coding agent through `std-env`. The variable can be set by hand, for example `AI_AGENT=copilot vitest`. The reporter shows only failed tests and their errors. It suppresses output and console logs from tests that pass. If the config sets reporters explicitly, automatic detection is skipped and `'agent'` must be added by hand. — [Announcing Vitest 4.1](https://main.vitest.dev/blog/vitest-4-1)
- Test tags. Tags are declared in the `test.tags` config array with a `name`, an optional `description`, and test options such as `timeout` and `retry`. A test takes tags as `test('...', { tags: ['flaky', 'db'] }, ...)`. The filter flag is `--tags-filter` with `and`/`&&`, `or`/`||`, `not`/`!`, `*` and `()`. Example: `--tags-filter="frontend && !flaky"`. — [Announcing Vitest 4.1](https://main.vitest.dev/blog/vitest-4-1)
- `--coverage.changed` limits the coverage report to changed files and still runs all tests. `--changed` also limits which test files run. — [Announcing Vitest 4.1](https://main.vitest.dev/blog/vitest-4-1)
- `--detect-async-leaks` / `detectAsyncLeaks` uses `node:async_hooks` to report leaked timers, handles and unresolved async resources with source locations. It adds run-time overhead, so the post recommends it for debug runs. — [Announcing Vitest 4.1](https://main.vitest.dev/blog/vitest-4-1)
- `experimental.viteModuleRunner: false` runs tests with native Node `import` and no transforms. It is recommended for server-side tests, which fits the Fastify server suite. It is not available with Vite plugins, aliases or the `istanbul` provider. — [Announcing Vitest 4.1](https://main.vitest.dev/blog/vitest-4-1)
- Other 4.1 items: Vite 8 support, `aroundEach`/`aroundAll` hooks, `vi.defineHelper`, `mockThrow`, browser-mode trace markers (`page.mark`, `locator.mark`), a `github-actions` job summary that highlights flaky tests. — [Announcing Vitest 4.1](https://main.vitest.dev/blog/vitest-4-1)

Vitest 5.0 (2026-09-03):

- Breaking change with direct value for agent-written tests: `resolves`, `rejects` and `toMatchFileSnapshot` now fail the test if they are not awaited. Before 5.0 they produced only a warning. — [Announcing Vitest 5.0](https://main.vitest.dev/blog/vitest-5)
- Breaking change: `clearMocks` defaults to `true`, so mocks are cleared before each test. — [Announcing Vitest 5.0](https://main.vitest.dev/blog/vitest-5)
- `--repeats` repeats each test a set number of times regardless of the result. The post describes it as useful to find flaky tests. — [Announcing Vitest 5.0](https://main.vitest.dev/blog/vitest-5)
- `vi.when` adds per-argument mock behavior (`calledWith()` with `thenResolve()` and others) and a `toHaveBeenExhausted` assertion that checks that every behavior was consumed. — [Announcing Vitest 5.0](https://main.vitest.dev/blog/vitest-5)
- Browser mode: `browser.traceView: true` records interactions, assertions and `page.mark` as DOM snapshots. `browser.locators.errorFormat` accepts `'html' | 'aria' | 'all'`, so a locator error can show the ARIA tree. Locators are strict (`locators.exact`). — [Announcing Vitest 5.0](https://main.vitest.dev/blog/vitest-5)
- Output from `html`, `json`, `junit`, failure screenshots and traces goes to one `.vitest` directory. The `json` reporter has a `filterMeta` option. `TestCase.logs()` exposes console output to reporters. — [Announcing Vitest 5.0](https://main.vitest.dev/blog/vitest-5)
- `vitest doctor` runs the suite with alternative configs and recommends faster options. `fsModuleCache` keeps transformed modules on disk across runs. — [Announcing Vitest 5.0](https://main.vitest.dev/blog/vitest-5)

Vitest 5.1 (2026-11-02):

- `--last-failed` reruns the tests that failed in the last run, read from the results cache. It combines with other filters such as `-t login`. — [Announcing Vitest 5.1](https://main.vitest.dev/blog/vitest-5-1)
- `--since-last-run` (experimental) runs only tests whose loaded files changed or were deleted since their last run. It records each test's dependencies, which include dynamic imports, mocks, setup files and snapshot files. Tests that failed last time rerun until they pass. Git is not required. — [Announcing Vitest 5.1](https://main.vitest.dev/blog/vitest-5-1)
- The post gives explicit advice for agents: put in `AGENTS.md` an instruction to run `vitest run --since-last-run` after each change, and `vitest run` once before the work is finished. — [Announcing Vitest 5.1](https://main.vitest.dev/blog/vitest-5-1)
- Interactive snapshot review. In watch mode, `i` steps through failed snapshots one at a time, `a` accepts and `r` rejects. It covers inline snapshots, `.snap` files, file snapshots and ARIA snapshots in browser mode. — [Announcing Vitest 5.1](https://main.vitest.dev/blog/vitest-5-1)
- `TestCase.attempts()` returns the state, errors and timing of each retry or repeat. A custom reporter can detect a test that passed only after a retry. — [Announcing Vitest 5.1](https://main.vitest.dev/blog/vitest-5-1)
- `experimental.traceTimeline: true` records `expect.poll`, `vi.waitFor` and `vi.waitUntil` steps and prints a timeline under a failed test. — [Announcing Vitest 5.1](https://main.vitest.dev/blog/vitest-5-1)
- Browser-mode trace view is stable and on by default with `browser.traceView.mode` = `'failure-only'`. — [Announcing Vitest 5.1](https://main.vitest.dev/blog/vitest-5-1)

CLI options on the main-branch documentation (version of first release not confirmed unless stated above):

- `--changed`: "Run tests that are affected by the changed files (default: `false`)". `vitest related`: "Run only tests that cover a list of source files." — [Vitest CLI guide](https://main.vitest.dev/guide/cli)
- `--expect.requireAssertions`: "Require that all tests have at least one assertion". — [Vitest CLI guide](https://main.vitest.dev/guide/cli)
- Built-in reporters listed: default, agent, minimal, blob, verbose, dot, json, tap, tap-flat, junit, tree, hanging-process, github-actions. — [Vitest CLI guide](https://main.vitest.dev/guide/cli)
- `--allowOnly`: "Allow tests and suites that are marked as only (default: `!process.env.CI`)". With no CI, `.only` is allowed by default on this project. — [Vitest CLI guide](https://main.vitest.dev/guide/cli)
- `--listTags`: "List all available tags instead of running tests." — [Vitest CLI guide](https://main.vitest.dev/guide/cli)

Type tests:

- Vitest "allows you to write tests for your types, using `expectTypeOf` or `assertType` syntaxes." Files that match `*.test-d.ts` are type tests by default. The `--typecheck` flag enables them. — [Testing Types guide](https://main.vitest.dev/guide/testing-types)
- Vitest runs `tsc --noEmit` or `vue-tsc --noEmit`. "Vitest doesn't run these files, they are only statically analyzed by the compiler." Vitest also reports type errors in source code unless `typecheck.ignoreSourceErrors` is set. — [Testing Types guide](https://main.vitest.dev/guide/testing-types)
- Documented pitfall: a typo under `@ts-expect-error` causes a false pass. The guide says that adding the files to `test.include` makes Vitest run them, so the typo fails with a `ReferenceError`. — [Testing Types guide](https://main.vitest.dev/guide/testing-types)

Visual regression and snapshots (browser mode only):

- `await expect(element).toMatchScreenshot()` compares with a stored reference. Vitest "ships with `pixelmatch` as its built-in comparator." References live in `__screenshots__` folders next to the tests. File names include the browser and the platform, for example `button-chromium-darwin.png`. — [Visual Regression Testing guide](https://main.vitest.dev/guide/browser/visual-regression-testing)
- Rendering differs by OS, GPU and fonts, so a reference from one machine often fails on another. The guide recommends a shared environment for teams. Update command: `vitest --project vrt --update`. Stale screenshots are not removed automatically. — [Visual Regression Testing guide](https://main.vitest.dev/guide/browser/visual-regression-testing)

### Inferences
- An upgrade from Vitest 4.0 to 5.1 is the cheapest single change in this survey. It adds no new tool and gives the `agent` reporter, tags, `--repeats`, `--last-failed`, `--since-last-run` and failed unawaited assertions.
- The 5.0 breaking changes (`clearMocks: true`, failed unawaited `resolves`/`rejects`, strict locators) are likely to fail some existing tests. Each such failure is a real defect in a test, so the upgrade is also an audit.
- Stryker needs v10.1.0 or later for Vitest 5 (see question 3). The two upgrades go together.
- `--expect.requireAssertions` is a direct, zero-cost guard against the "no assertion" failure mode in question 8.
- Vitest visual regression needs browser mode. The project uses jsdom. Stryker did not support browser mode in January 2026 (question 3). A move to browser mode costs the mutation run for those tests.
- With one Windows machine and no CI, platform-tagged baselines (`win32`) are stable. The shared-environment advice applies to teams.

### Gaps
- The search snippets said that later 4.1.x patches made `agent` an alias of the `minimal` reporter and set the text coverage reporter to `skipFull` under an agent. Snippet only, not confirmed on a fetched page.
- The fetched pages do not say which Vitest version first shipped `toMatchScreenshot`, `--changed`, `vitest related`, `--retry`, or `expect.requireAssertions`. Check the 4.0 documentation before the report states that they work without an upgrade.
- No fetched page measures the token saving of the `agent` reporter.
- No published account of the Vitest tags feature in use with a coding agent was found.
- The Vitest 5 migration guide and the full changelog were not fetched.

## 2. What does Playwright offer for agents in 2026?

### Takeaway
The installed Playwright 1.62 already bundles the MCP server and the agent CLI (`npx playwright mcp`, `npx playwright cli`), plus Test Agents (since 1.56) and trace inspection from the command line (since 1.59). Token cost claims conflict: Microsoft says the CLI is cheaper, and a controlled July 2026 comparison found almost no difference.

### Cited Findings

Versions (newest on the release notes page is 1.66):

- 1.56: "Introducing Playwright Test Agents, three custom agent definitions designed to guide LLMs through the core process." The agents are planner, generator and healer. — [Playwright release notes](https://playwright.dev/docs/release-notes)
- 1.59: "Coding agents can now run `npx playwright test --debug=cli`" to debug tests through `playwright-cli`. `npx playwright trace` subcommands (`open`, `actions`, `action <n>`, `snapshot <n> --name`, `close`) let an agent inspect a trace from the command line. `browser.bind()` exposes a browser to `playwright-cli` and MCP clients. — [Playwright release notes](https://playwright.dev/docs/release-notes)
- 1.60: `ariaSnapshot()` has a `boxes` option described as "useful for AI consumption." `test.abort()` fails a test at once from a fixture, hook or route handler. — [Playwright release notes](https://playwright.dev/docs/release-notes)
- 1.62 (installed): Playwright bundles the MCP server and the CLI, runnable as `npx playwright mcp` and `npx playwright cli`. — [Playwright release notes](https://playwright.dev/docs/release-notes)
- 1.63: `ariaSnapshotJSON()`. The trace viewer has a "Display Aria" mode. `test.step()` accepts `subtitle` and `params`. — [Playwright release notes](https://playwright.dev/docs/release-notes)
- 1.64: `page.getByRef()` locates an element by the aria ref (for example `e2`) from `ariaSnapshot()` in `'ai'` mode. WebMCP support (`page.webmcp`). — [Playwright release notes](https://playwright.dev/docs/release-notes)
- 1.65: a `failures` reporter and an `onlyFailures` option. — [Playwright release notes](https://playwright.dev/docs/release-notes)
- 1.66: conditional retries and project-specific `webServer`. — [Playwright release notes](https://playwright.dev/docs/release-notes)

Test Agents:

- Init commands: `npx playwright init-agents --loop=claude`, `--loop=vscode`, `--loop=codex`, `--loop=opencode`. The definitions must be regenerated after each Playwright update. — [Playwright Test Agents docs](https://playwright.dev/docs/test-agents)
- The planner explores the app and writes a Markdown plan such as `specs/basic-operations.md`. It needs a seed test (`tests/seed.spec.ts`) that sets up the environment. The generator turns the plan into tests and checks selectors and assertions against the live app. — [Playwright Test Agents docs](https://playwright.dev/docs/test-agents)
- The healer replays the failed steps, inspects the current UI, suggests a patch (a locator update, a wait adjustment or a data fix), and reruns until the test passes or guardrails stop the loop. Its output is a test that passes, or a skipped test if the healer believes that the functionality is broken. — [Playwright Test Agents docs](https://playwright.dev/docs/test-agents)
- A practitioner review says each agent is a set of instructions and MCP tool definitions that the user's assistant runs, so LLM costs apply. It reports that the healer can produce "confident but incorrect fixes instead of true root-cause resolution," mostly with timing or async issues, and that its recovery is mostly limited to client-side failures. The review gives no success rate. — [Currents, "State of Playwright AI Ecosystem in 2026", 2026-03-02](https://currents.dev/posts/state-of-playwright-ai-ecosystem-in-2026)

MCP server:

- Playwright MCP works on the accessibility tree: it "Uses Playwright's accessibility tree, not pixel-based input." No vision model is needed. Requirement: Node.js 20 or newer. Claude Code install: `claude mcp add playwright npx @playwright/mcp@latest`. — [microsoft/playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md)
- Options include `--isolated`, `--caps` (vision, pdf, devtools and others), `--output-dir` and `--snapshot-mode` (`full` or `none`). Tracing uses the `browser_start_tracing` and `browser_stop_tracing` tools. — [microsoft/playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md)
- Windows: the default persistent profile is at `%LOCALAPPDATA%\ms-playwright-mcp\mcp-{channel}-{workspace-hash}`. — [microsoft/playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md)
- The MCP README itself recommends the CLI for many coding agents. It says modern agents "increasingly favor CLI–based workflows exposed as SKILLs over MCP" and "MCP remains relevant for specialized agentic loops that benefit from persistent state." — [microsoft/playwright-mcp README](https://raw.githubusercontent.com/microsoft/playwright-mcp/main/README.md)

CLI and skill form:

- `playwright-cli` is a command-line interface to Playwright for coding agents. Install: `npm install -g @playwright/cli@latest`. Skills install: `playwright-cli install --skills` writes to `.claude/skills`. Requirement: Node.js 20 or newer. — [microsoft/playwright-cli README](https://raw.githubusercontent.com/microsoft/playwright-cli/main/README.md)
- The README says CLI workflows are more token-efficient because "they avoid loading large tool schemas and verbose accessibility trees" into the context. It advises the CLI for coding agents with large codebases and limited context, and MCP for exploratory automation, self-healing tests or long autonomous workflows. — [microsoft/playwright-cli README](https://raw.githubusercontent.com/microsoft/playwright-cli/main/README.md)
- The README has no Windows-specific notes. — [microsoft/playwright-cli README](https://raw.githubusercontent.com/microsoft/playwright-cli/main/README.md)

Token cost and reliability reports:

- Stefan Judis (Checkly, 2026-07-30) ran the same shop task three times in fresh Claude Code sessions. Context at the end of the session was about 48k to 50k tokens with MCP and about 45k to 48k with the CLI and its skill. His conclusion: "There's no big difference in using CLIs or MCPs these days." He gives two causes. Harnesses now load MCP tool definitions on demand. Playwright MCP now writes page snapshots to disk and returns resource links. He also notes that `playwright-cli` calls the same MCP tools internally. — [Checkly, "CLIs are more token-efficient than MCP. Or are they?"](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/)
- The same post cites 2025 figures: the 48 tool schemas of the Playwright MCP server cost about 5.9k tokens at the start, and a skill description costs about 30 to 50 tokens. — [Checkly](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/)
- Currents (2026-03-02) cites about 114K tokens per test for MCP and about 27K for the CLI, about 4x. It states that these figures come from a third-party Medium benchmark, not from Playwright. This conflicts with the later Checkly result. — [Currents](https://currents.dev/posts/state-of-playwright-ai-ecosystem-in-2026); contradicted by [Checkly, 2026-07-30](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/)
- Currents recommends a deterministic base first (`getByRole`, `getByLabel`, shared fixtures), human review gates, and several runs of each generated test to catch nondeterminism. — [Currents](https://currents.dev/posts/state-of-playwright-ai-ecosystem-in-2026)

Flags for the agent loop:

- `--last-failed`: "Only re-run the failures." `--only-changed [ref]`: "Only run test files that have been changed between 'HEAD' and 'ref'." `--reporter` accepts "failures". `--debug` mode `cli` "allows attaching and debugging over the CLI." — [Playwright CLI docs](https://playwright.dev/docs/test-cli)

Aria snapshots:

- `expect(locator).toMatchAriaSnapshot()` checks the accessibility tree against a YAML template. Matching is case-sensitive and order-sensitive. "You can perform partial matches on nodes by omitting attributes or accessible names." Names and text accept regular expressions. — [Playwright aria snapshots docs](https://playwright.dev/docs/aria-snapshots)
- Snapshots can be stored in `.aria.yml` files. "only one snapshot is saved even if testing with multiple browsers." `--update-source-method` accepts `patch` (the default, a diff for `git apply`), `3way` or `overwrite`. — [Playwright aria snapshots docs](https://playwright.dev/docs/aria-snapshots)
- The page warns that snapshots can be accepted too easily and advises targeted assertions next to them. — [Playwright aria snapshots docs](https://playwright.dev/docs/aria-snapshots)

### Inferences
- No install is necessary to try the MCP server or the CLI. Playwright 1.62 has both. Only the skill files or the MCP registration are new.
- The CLI versus MCP choice is now about workflow, not tokens. The 4x figure is older and third-party. The controlled measurement is newer.
- The healer is a risk for this project's goal. It makes a failed test pass or skips it. That is the "test changed to pass" failure mode from question 8, done by a tool. A human must review each healer diff.
- Aria snapshots are text, with one file for all browsers and no pixel differences. They fit a Windows machine with no CI better than screenshots. A `patch` update gives a diff that a human can review before it is applied.
- `npx playwright trace` plus trace-on-failure (already configured) gives an agent the failure evidence without a GUI.

### Gaps
- No controlled reliability figure for the planner, generator or healer was found. The Currents review gives qualitative caveats only.
- A search snippet reported one user whose planner run used 156k tokens. Snippet only, single anecdote, not fetched.
- The Playwright version that first shipped `--last-failed` and `toMatchAriaSnapshot` was not on the fetched text. The release notes fetch covered only the first 100,000 characters.
- `--fail-on-flaky-tests`: the release notes place `testConfig.failOnFlakyTests` in 1.52. The exact wording was not read.
- No Windows-specific defect report for `playwright-cli` or the Test Agents was found or looked for.

## 3. What is the 2026 state of mutation tests in JavaScript? Is mutation score a better target than line coverage for agent-written tests?

### Takeaway
StrykerJS 10.1.1 is the latest release, and the project leaves two built-in features unused: incremental mode and the TypeScript checker. Published evidence supports mutation score over coverage as a target and supports "feed the surviving mutants to the agent", but the JavaScript-specific evidence is practitioner-level, not a controlled study.

### Cited Findings

Stryker state:

- Latest release: v10.1.1 (23 Oct), a re-release of v10.1.0 because of a provenance problem. v10.1.0 adds Vitest v5 support, Vitest pool options, test location reports, mutant `duration` in the mutation report, and opt-in test timing diagnostics for the mutation phase. — [stryker-js releases](https://github.com/stryker-mutator/stryker-js/releases)
- v10.0.0 (14 Aug): Node.js 22 or higher is required. It adds mutant filtering, a new empty-expression mutator, partial incremental reports that are saved when the process exits unexpectedly, Babel 8, and experimental TypeScript 7 support in the TypeScript checker. — [stryker-js releases](https://github.com/stryker-mutator/stryker-js/releases)
- Earlier: v9.4.0 (2025-11-23) added Vitest v4 support. v9.5.1 (2 Feb) added `--testFiles`, Vitest fixture support and a Windows fix. v9.6.0 (27 Feb) added percentage concurrency such as "50%". v9.6.1 (10 Apr) fixed hit count and coverage with Vitest 4.1. — [stryker-js releases](https://github.com/stryker-mutator/stryker-js/releases)
- The release notes do not mention MCP, agents or AI. — [stryker-js releases](https://github.com/stryker-mutator/stryker-js/releases)

Incremental mode (unused in the project):

- Enable with `npx stryker run --incremental` or `"incremental": true`. Results are stored in `reports/stryker-incremental.json`. The final report still contains all mutants. — [Stryker incremental docs](https://stryker-mutator.io/docs/stryker-js/incremental/)
- Stryker reuses a killed mutant if the test that killed it still exists and is unchanged. It reuses a surviving mutant if no new test covers it and no tests changed. A dry run still happens each time. — [Stryker incremental docs](https://stryker-mutator.io/docs/stryker-js/incremental/)
- Limitations, quoted: "Stryker will not detect any changes you've made in files other than mutated files and test files." "Any other changes to your environment are not detected". "Static mutants don't have test coverage; thus, Stryker won't detect test changes for them." — [Stryker incremental docs](https://stryker-mutator.io/docs/stryker-js/incremental/)
- Vitest has full support for test location reports, the same level as Jest and CucumberJS. — [Stryker incremental docs](https://stryker-mutator.io/docs/stryker-js/incremental/)
- A forced rerun of chosen lines: `npx stryker run --incremental --force --mutate src/app.js:5-7`. — [Stryker incremental docs](https://stryker-mutator.io/docs/stryker-js/incremental/)

TypeScript checker (unused in the project):

- The plugin type-checks each mutant. "Invalid mutants will be marked as `CompileError` in your Stryker report." Install `@stryker-mutator/typescript-checker` and set `checkers` to `["typescript"]`. — [Stryker TypeScript checker docs](https://stryker-mutator.io/docs/stryker-js/typescript-checker/)
- `typescriptChecker.prioritizePerformanceOverAccuracy` defaults to `true`. "Setting this option to `false` results in an accurate report but may take (way) longer." Project references are supported. — [Stryker TypeScript checker docs](https://stryker-mutator.io/docs/stryker-js/typescript-checker/)

Run time and limits:

- One practitioner reference run: 394 mutants in 7 files, a 90.86% score, 36 seconds. This is one project, not a benchmark. — [Alexander Opalic, alexop.dev, 2026-01-13](https://alexop.dev/posts/mutation-testing-ai-agents-vitest-browser-mode/)
- The same author reports that Stryker does not support Vitest browser mode, because its instrumentation assumes Node.js execution. The date is January 2026, before Stryker 10. — [alexop.dev, 2026-01-13](https://alexop.dev/posts/mutation-testing-ai-agents-vitest-browser-mode/)
- Atlassian reports that full-project mutation reports took more than 10 minutes on large projects, and that package-level runs reduced this bottleneck. — [Atlassian, 2026-03-09](https://www.atlassian.com/blog/development/automating-mutation-coverage-with-ai)

Surviving mutants as agent feedback:

- Atlassian built a "Mutation Coverage AI Assistant" on Rovo Dev CLI. It reads the mutation report, picks a class, writes tests, reruns the mutation tests, and checks the result. A developer approves each key step. Mutation coverage before and after on five Jira projects: 56 to 80, 70 to 88, 83 to 96, 71 to 80, 84 to 90. — [Atlassian, Karthick Kumar, 2026-03-09](https://www.atlassian.com/blog/development/automating-mutation-coverage-with-ai)
- Atlassian lessons: the rerun after test generation is essential, because it filters out tests that kill no extra mutant. Coverage often stopped near 60% in classes with too many responsibilities. Early runs produced meaningless assertions and too many tests. The assistant sometimes miscalculated coverage or looped with no progress. — [Atlassian, 2026-03-09](https://www.atlassian.com/blog/development/automating-mutation-coverage-with-ai)
- Opalic had Claude Code apply mutations by hand through a skill (read, mutate, run `pnpm test --run`, record, restore). The result was a "38% mutation score": 5 killed and 8 survived of 13. The survivors showed a boundary with no test, a DOM class with no assertion, and an error branch with no test. He says the method is not deterministic and is not fit for a gate. — [alexop.dev, 2026-01-13](https://alexop.dev/posts/mutation-testing-ai-agents-vitest-browser-mode/)
- Martin Fowler's site lists mutation tests as one way to validate tests that an agent wrote. — [Matteo Vaccari, "Tests as data", martinfowler.com, 2026-11-11](https://martinfowler.com/articles/tests-as-data.html)

Mutation score versus coverage:

- MutGen (Wang, Xu, Briand, Liu. arXiv 2506.02954, v1 2025-06-03, v8 2026-04-15) reports test suites with "100% coverage but only 4% mutation score". Its method puts mutation feedback into the prompt. On 204 subjects from two Java benchmarks it "significantly outperforms" EvoSuite and plain prompts on mutation score. — [arXiv 2506.02954](https://arxiv.org/abs/2506.02954)

### Inferences
- The project already has the strongest published countermeasure for weak agent tests. The gap is loop speed and report quality. Incremental mode makes a per-task mutation run practical. The TypeScript checker removes mutants that cannot compile, so the survivor list that goes to the agent has less noise.
- Stryker 10.1 adds mutant `duration` to the report and timing diagnostics. Those show which mutants make the run slow.
- The incremental limitations matter for an agent loop. A change to a helper file, a `.snap` file or a dependency is not detected. A periodic full run with `--force` is necessary.
- The evidence that mutation score beats coverage as a target is real but narrow. The measured gap (100% versus 4%) is from Java benchmarks. The JavaScript accounts are one company report and one blog experiment.
- Equivalent mutants and the 60% plateau in large classes mean that a fixed mutation score threshold is a poor contract for an agent. The survivor list is the useful artifact.

### Gaps
- No controlled study of Stryker plus a coding agent in TypeScript was read. A 2026 University of Twente master thesis (Everard de Vree) appears to compare agent test generation with and without Stryker feedback. The PDF did not parse, so no result is reported here. URL: https://essay.utwente.nl/fileshare/file/111098/Final%20Project%20Everard%20de%20Vree.pdf
- A search snippet reported a Laravel/Pest case where survivors fed to an agent raised the score from 71.58% to 89.62%. Snippet only, not fetched, not JavaScript.
- No run-time figure for the TypeScript checker on a medium code base was found. The docs say only that the accurate mode can take "(way) longer".
- Whether Stryker 10.1 supports Vitest browser mode was not confirmed. The only statement is from January 2026.
- Whether the TypeScript checker handles Vue single-file components was not on the fetched page.
- The exact years of the 2026 Stryker release dates are an inference. The page shows day and month only.

## 4. What is the state of property-based tests, and do agents use them well?

### Takeaway
`fast-check` is stable at 4.x with a 5.0 beta in progress, `@fast-check/vitest` gives `test.prop`, and the maintainer ships an agent skill. The Anthropic work shows that agents find real bugs with property-based tests, but 44% of the manually reviewed reports were invalid, and all of the measured evidence is Python with Hypothesis.

### Cited Findings

Tools:

- The fast-check site says the stable release is 4.x and that its documentation is for the preview 5.x. — [fast-check ecosystem docs](https://fast-check.dev/docs/ecosystem/)
- `fast-check v5.0.0-beta.2` (11 Dec, pre-release) drops `property` in favor of `asyncProperty`, removes global function capture and drops TypeScript below 5.7. The comparison link points to v4.11.0 as the version before it. A codemod (`codemod/v0.0.3`, 08 Dec) has v5 migration presets. — [fast-check releases](https://github.com/dubzzz/fast-check/releases)
- `@fast-check/vitest` is an official package. Tests import `test` and `fc` from it. `test.prop` accepts an array of arbitraries or an object of named arbitraries. Latest tag: `vitest/v0.6.2` (08 Dec). — [fast-check ecosystem docs](https://fast-check.dev/docs/ecosystem/); [fast-check releases](https://github.com/dubzzz/fast-check/releases)
- Other official packages: `@fast-check/worker` runs predicates in worker threads so that a synchronous predicate can be stopped. `@fast-check/poisoning` detects prototype poisoning. — [fast-check ecosystem docs](https://fast-check.dev/docs/ecosystem/)
- The site has an "AI-Powered Testing" section with a `javascript-testing-expert` skill. Install: `npx skills add dubzzz/fast-check --skill javascript-testing-expert`. — [fast-check ecosystem docs](https://fast-check.dev/docs/ecosystem/)
- Vitest 5.2 (beta) has a built-in "Seeded Tests" feature. A seeded test "makes its input from a seed" through `context.random` (for example `random.pick([...])`). `{ repeats: 99 }` gives 100 runs and a report such as "Failed 20 of 100 runs." A failure prints a replay command with `--seed` and `--replay-seed`. Vitest "looks for a simpler input that fails in the same way" (`--shrink`). Kept seeds run on every run. The guide does not mention property-based tests or fast-check. — [Vitest Seeded Tests guide, v5.2.0-beta.3](https://main.vitest.dev/guide/seeded-tests/); [Vitest CLI guide](https://main.vitest.dev/guide/cli)

Evidence on agents:

- Anthropic Frontier Red Team, "Finding bugs across the Python ecosystem with Claude and property-based testing", 2026-01-14 (Maaz, DeVoe, Hatfield-Dodds, Carlini). The agent is a custom Claude Code command. It reads the target, proposes properties from code, documentation and call sites, writes Hypothesis tests, runs them, reflects on each result, and writes a bug report only when it is confident. — [Anthropic research post](https://www.anthropic.com/research/property-based-testing)
- Scale and validity: more than 100 Python packages and 984 bug reports in phase 1 with Claude Opus 4.1. The authors reviewed 50 reports. 56% were valid bugs and 32% were valid and worth a report. Among the top-scored reports on a 15-point rubric, 86% were valid and 81% were valid and reportable. — [Anthropic research post](https://www.anthropic.com/research/property-based-testing)
- Examples: `numpy.random.wald` returned negative numbers (fix merged). `slice_dictionary()` in aws-lambda-powertools returned the first chunk again and again. An invalid report: `python-dateutil` `easter()` under the Julian calendar, which the maintainers called intended behavior. — [Anthropic research post](https://www.anthropic.com/research/property-based-testing)
- Lessons in the post: self-reflection reduces false alarms. In one run a test passed only because it was inside a try-catch block, and removal of the block exposed a real bug. Opus 4.1 and Sonnet 4.5 reflected better than Sonnet 4. Properties from code with implicit semantics stay hard. — [Anthropic research post](https://www.anthropic.com/research/property-based-testing)
- PBT-Bench (Jing, Wang, Zhang, Du. arXiv 2605.15229, v1 2026-05-13, NeurIPS 2026 Evaluations & Datasets Track): 100 problems, 40 Python libraries, 365 injected bugs. Bug recall is 42.1% to 83.4% across models with a PBT-guided prompt and 31.4% to 76.7% with an open-ended prompt. Hypothesis scaffolding raises mid-capability models by more than 20 points, helps the strongest models less, and made two models worse. — [arXiv 2605.15229](https://arxiv.org/abs/2605.15229)
- Martin Fowler's site lists property-based tests as one way to validate agent-written tests. — [Vaccari, martinfowler.com, 2026-11-11](https://martinfowler.com/articles/tests-as-data.html)
- A SWE-bench Verified study found that relational or range-style checks were rare in tests that agents wrote without guidance (2.98% to 7.86% of assertions). — [arXiv 2602.07900v2, 2026-04-09](https://arxiv.org/html/2602.07900v2)

### Inferences
- Agents can write useful property-based tests, but they do not do so by default. The default output is exact-value checks and prints. An explicit instruction or skill is necessary.
- The Anthropic finding about the try-catch block supports the project's existing lint rule that bans `try/catch` in tests.
- Roughly 44% of the reviewed Anthropic reports were invalid. A property failure from an agent needs a human decision on whether the property is correct.
- A property is a stronger oracle than an example because the agent cannot copy the expected value from the current output. This addresses the "assertion encodes actual behavior" failure mode in question 8.
- Timing risk: fast-check 5 is in beta with breaking changes. A project that adopts `@fast-check/vitest` now starts on 4.x and migrates with the codemod later. Vitest 5.2 seeded tests are a possible no-dependency alternative, but they are in beta and the guide does not position them against fast-check.
- Local cost is low. A property runs many cases in process. No fetched page gives a number.

### Gaps
- No study or documented experiment on agents that write `fast-check` properties in TypeScript was found. All measured evidence is Python with Hypothesis.
- The Vitest versions that `@fast-check/vitest` 0.6.x supports were not stated on the fetched pages. The v0.6.1 note mentions a compatibility clarification with no detail.
- The years of the December fast-check release dates are an inference.
- The Anthropic post does not report a cost per bug.
- The content and measured effect of the `javascript-testing-expert` skill were not read.
- "Spec-Driven PBT" (arXiv 2611.15920) appeared in search results and was not fetched.

## 5. Which tools detect flaky tests locally without CI?

### Takeaway
Both installed runners have flaky detection built in, so no new tool is necessary. Playwright has `--repeat-each` and `--fail-on-flaky-tests` now, and Vitest has `--repeats`, shuffle and async leak detection, with the better parts in 5.0 and 5.1.

### Cited Findings

Playwright (installed, 1.62):

- `--repeat-each <N>`: "Run each test `N` times (default: 1)." — [Playwright CLI docs](https://playwright.dev/docs/test-cli)
- `--retries <retries>`: "Maximum retry count for flaky tests, zero for no retries (default: no retries)." — [Playwright CLI docs](https://playwright.dev/docs/test-cli)
- `--fail-on-flaky-tests`: "Fail if any test is flagged as flaky (default: false)." The config form `testConfig.failOnFlakyTests` is in the 1.52 release notes. — [Playwright CLI docs](https://playwright.dev/docs/test-cli); [Playwright release notes](https://playwright.dev/docs/release-notes)
- `--trace` modes include `on-first-retry` and `on-all-retries`. — [Playwright CLI docs](https://playwright.dev/docs/test-cli)
- 1.66 (newer than installed) adds conditional retries. — [Playwright release notes](https://playwright.dev/docs/release-notes)

Vitest:

- `--repeats`: "Repeat every test a specific number of times regardless of the result (default: `0`)". The 5.0 post presents it as a tool to find flaky tests. — [Vitest CLI guide](https://main.vitest.dev/guide/cli); [Announcing Vitest 5.0](https://main.vitest.dev/blog/vitest-5)
- `--retry` with `retry.count`, `retry.delay` and `retry.condition` ("Regex pattern to match error messages that should trigger a retry."). — [Vitest CLI guide](https://main.vitest.dev/guide/cli)
- `--sequence.shuffle.tests`: "Run tests in a random order (default: `false`)". `--sequence.shuffle.files` does the same for files. `--seed` sets the order seed. — [Vitest CLI guide](https://main.vitest.dev/guide/cli)
- `--detectAsyncLeaks`: "Detect asynchronous resources leaking from the test file (default: `false`)". Added in 4.1. — [Vitest CLI guide](https://main.vitest.dev/guide/cli); [Announcing Vitest 4.1](https://main.vitest.dev/blog/vitest-4-1)
- `--no-isolate` turns off file isolation (`--isolate` default: `true`). — [Vitest CLI guide](https://main.vitest.dev/guide/cli)
- 5.1: `TestCase.attempts()` lets a custom reporter find tests that passed only after a retry. `experimental.traceTimeline` prints a wait timeline under a failed test. `fakeTimers.fakeNodeBuiltins` fakes `node:timers`. — [Announcing Vitest 5.1](https://main.vitest.dev/blog/vitest-5-1)
- 4.1: a tag can carry `retry` and `timeout`, so a `flaky` tag can isolate known flaky tests and `--tags-filter="!flaky"` can exclude them. — [Announcing Vitest 4.1](https://main.vitest.dev/blog/vitest-4-1)

Practice:

- Currents advises several runs of each generated Playwright test to catch nondeterminism. — [Currents, 2026-03-02](https://currents.dev/posts/state-of-playwright-ai-ecosystem-in-2026)

### Inferences
- A local flaky check for new or changed tests is one command per runner. For Playwright: retries on, `--repeat-each`, `--fail-on-flaky-tests`. For Vitest 5: `--repeats` with shuffle.
- With one Playwright worker, `--repeat-each` multiplies the wall time directly. Apply it to changed tests (`--only-changed`), not to the whole suite.
- Retries hide flaky tests unless a report shows them. `--fail-on-flaky-tests` in Playwright and `TestCase.attempts()` in Vitest 5.1 are the two features that make a retry visible.
- Order dependence is a common defect in generated suites. Shuffle with a printed seed finds it at no extra tool cost.

### Gaps
- No third-party local flaky-test tool for Vitest or Playwright was found that adds value above the built-in flags. Hosted dashboards need CI and are out of scope.
- Whether `--repeats` exists as a CLI flag in Vitest 4.0 was not confirmed. The 5.0 post lists it as a new item.
- No published account of an agent that used these flags in its own loop was found.

## 6. Which tools test at API contract level for a Fastify server?

### Takeaway
Fastify's own `inject()` is the base and needs no install. Schemathesis is the mature schema fuzzer, but it is a Python tool that runs against a live server. Pact is a poor fit for one team with one consumer. Evidence for all of this with coding agents is absent.

### Cited Findings

- "Fastify comes with built-in support for fake HTTP injection thanks to" `light-my-request`. "`.inject` ensures all registered plugins have booted up". It accepts method, url, query, payload, headers and cookies. — [Fastify testing guide](https://fastify.dev/docs/latest/Guides/Testing/)
- "Fastify can also be tested after starting the server with `fastify.listen()`". The guide shows undici, `fetch` and SuperTest against the real port. — [Fastify testing guide](https://fastify.dev/docs/latest/Guides/Testing/)
- The Fastify testing guide does not cover schema validation, response serialization or contract tests. — [Fastify testing guide](https://fastify.dev/docs/latest/Guides/Testing/)
- Schemathesis "automatically generates property-based tests from OpenAPI and GraphQL schemas or gRPC service descriptors." It supports OpenAPI 2.0, 3.0, 3.1 and 3.2. It "Catches server errors, schema violations, and validation gaps that hand-written tests miss." It chains operations into multi-step workflows and gives a minimal `curl` command for each finding. It runs through a CLI and `pytest`. — [Schemathesis docs](https://schemathesis.readthedocs.io/en/stable/)
- Pact JS: consumer tests generate a contract, and "Pact verifies that your provider adheres to the contract." "Node 16+ as of pact-js v12." The native part is prebuilt from v12. Windows x86_64 is supported and Windows arm64 is not. A broker is usual in practice. The page links a 15.x to 16.x migration guide. — [Pact JS docs](https://docs.pact.io/implementation_guides/javascript/readme)
- Schemathesis and Pact pages do not mention AI agents. — [Schemathesis docs](https://schemathesis.readthedocs.io/en/stable/); [Pact JS docs](https://docs.pact.io/implementation_guides/javascript/readme)
- Vaccari recommends the same test data against several runners, for example in-process and out-of-process. — [martinfowler.com, 2026-11-11](https://martinfowler.com/articles/tests-as-data.html)

### Inferences
- The lowest-cost contract check for this stack is `inject()` tests that assert the status code and the response body against the route's own JSON schema. This needs a response schema on each route. It needs no new tool.
- A Schemathesis run needs three things the project does not have: an OpenAPI document (for example from `@fastify/swagger`), a Python runtime, and a server on a port. It is the only tool here that generates inputs the agent did not choose. It has value for a periodic local run, not for each task.
- Pact verifies agreement between separate consumer and provider teams. This project has one Vue client and one server in one repository. The fit is weak.
- A JavaScript-native path to the same idea is `fast-check` arbitraries built from the route schemas and sent through `inject()`. No fetched source documents a maintained tool for this, so it is a design idea and not a finding.

### Gaps
- No fetched source shows Schemathesis against a Fastify server, and none shows it on Windows. The Schemathesis landing page states no version, no install command and no Windows support.
- No JavaScript-native OpenAPI fuzzer of comparable maturity was confirmed.
- Fastify's response validation and serialization options (`@fastify/response-validation`, `@fastify/swagger`, type providers) were not fetched.
- A search snippet mentioned Optic for breaking-change detection in Fastify OpenAPI output. Snippet only, and the source appears old.
- No published account of contract tools in a coding-agent loop was found.
- Local run cost: no figure found for any tool in this section.

## 7. What do practitioners say about approval tests or golden-master tests for agent-written code?

### Takeaway
2026 practitioner writing favors approval-style checks for agent work on one condition: a human approves the expected output, and the agent cannot rewrite it unseen. The one large study that classifies snapshot-only tests counts them as a weak oracle.

### Cited Findings

- Matteo Vaccari (martinfowler.com, 2026-11-11) states the problem as agents that write both production code and test code, which removes the assurance that tests give. He reports that AI-generated tests are often large, hard to read, coupled to the implementation, and sometimes confirm existing bugs. — ["Tests as data"](https://martinfowler.com/articles/tests-as-data.html)
- His proposal: "when AI writes the code, developers become its customers", and "moving that contract into test data rather than test code makes it easier to protect it". The data holds the test name, input, expected output and setup. The runner stays in code. — ["Tests as data"](https://martinfowler.com/articles/tests-as-data.html)
- Techniques he lists: parameter tables (CSV or YAML), because "a table makes it easy to see at a glance what cases are covered, and what cases may be missing". Approved Scenarios and Approved Logs, where a human reviews text files and a change shows as a diff. Read-only test data, or a check of which files changed. Mutation tests, oracles and property-based tests to validate the tests. Several runners for the same data. — ["Tests as data"](https://martinfowler.com/articles/tests-as-data.html)
- He cautions that these techniques add overhead, do not fit prototypes, and need exploratory tests next to them. — ["Tests as data"](https://martinfowler.com/articles/tests-as-data.html)
- Stack Overflow blog (Sancharini Panda, 2026-10-22): "Correctness isn't the goal here. The goal is a safety net that yells the moment behavior shifts." A baseline that was captured before an AI assistant refactors and updates the tests in one pass gives a check that does not share the assumptions of the change. — [Stack Overflow blog](https://stackoverflow.blog/2026/10/22/the-regression-tests-nobody-writes-capturing-how-software-actually-behaves/)
- Caveats from the same article: a failed characterization test means that behavior changed, not that a bug exists. Timestamps and generated IDs create noise, and only those fields must be ignored. — [Stack Overflow blog](https://stackoverflow.blog/2026/10/22/the-regression-tests-nobody-writes-capturing-how-software-actually-behaves/)
- The "All Smoke, No Alarm" study puts "snapshot match only" in its weak oracle categories (W5), with "mock or call verification only" (W4). The authors note that a reclassification of mock and snapshot categories as strong moved the weak rate by less than one percentage point. — [arXiv 2606.18168, 2026-06-16](https://arxiv.org/html/2606.18168v1)
- Playwright's own docs warn that snapshots can be accepted too easily and advise targeted assertions next to them. — [Playwright aria snapshots docs](https://playwright.dev/docs/aria-snapshots)
- Tool support in the installed runners: Vitest 5.1 has interactive snapshot review (`i`, then `a` to accept or `r` to reject) for inline, `.snap`, file and ARIA snapshots. Vitest 5.0 fails an unawaited `toMatchFileSnapshot`. Playwright `--update-source-method=patch` writes a diff for `git apply`. — [Announcing Vitest 5.1](https://main.vitest.dev/blog/vitest-5-1); [Announcing Vitest 5.0](https://main.vitest.dev/blog/vitest-5); [Playwright aria snapshots docs](https://playwright.dev/docs/aria-snapshots)

### Inferences
- The value of an approval test with an agent depends on who approves. If the agent runs `--update`, the snapshot records what the code does, and the test is a tautology. If a human approves the diff, the snapshot is a reviewed contract.
- The practical control is file-level: expected-output files that the agent can read and cannot write, or a check that lists changed golden files at the end of each task. With no CI, a local git hook or a Claude Code hook is the place for that check.
- Vitest file snapshots (`toMatchFileSnapshot`) already give the approval pattern. A separate `approvals` library adds little for this stack. No fetched source compares the two.
- The project's literal-expected-value rule matches Vaccari's table advice. Data tables with literal outputs are the same idea at a larger scale.

### Gaps
- No 2026 post by Emily Bache, Kent Beck, Kent C. Dodds or Simon Willison on approval tests with agents was found.
- The `approvals` npm package (version, maintenance state, Vitest support) was not fetched.
- No measurement exists, in the sources read, of defect detection by approval tests versus example tests for agent-written code.
- Several practitioner posts on characterization tests for agents appeared in search results (developertoolkit.ai, dev.to, techbloat.com). They were not fetched.

## 8. Which failure modes of agent-written tests are documented, and which tools or lint rules catch each one?

### Takeaway
Five failure modes have 2026 evidence: weak or missing oracles, over-mocking, mocks that pass but are unfaithful, tests edited or special-cased to pass, and tests that print in place of assertions. Lint and runner flags catch the syntactic ones. Only mutation tests, read-only tests and human review reach the semantic ones.

### Cited Findings

Weak or missing oracles:

- "All Smoke, No Alarm" (Banik, Chowdhury, Shamim. arXiv 2606.18168, 2026-06-16) classified 86,156 test-file patches from 33,596 agent-authored pull requests in 2,807 repositories. "80.2% of test patches contain weak or no explicit oracle signals." Value assertions were 11.3% and multi-signal oracles 5.7%. — [arXiv 2606.18168](https://arxiv.org/html/2606.18168v1)
- Weak categories in that paper: no assertion, existence or non-null checks only, boolean asserts with no value compared, mock or call verification only, snapshot match only. — [arXiv 2606.18168](https://arxiv.org/html/2606.18168v1)
- On new test files, the strong-oracle rate runs from 18% (Codex) to 67% (Claude Code). Strong oracles appeared in 18.2% of feature-work patches and 24.9% of test-focused patches. — [arXiv 2606.18168](https://arxiv.org/html/2606.18168v1)
- The paper's limits: the classifier is syntactic and works on diffs. A strong label does not confirm that the assertion checks the right property. — [arXiv 2606.18168](https://arxiv.org/html/2606.18168v1)
- Its recommendations: do not treat a test file as evidence of verification, add checks that flag new test files with no assertion patterns, and make verification its own task, not a part of a feature change. — [arXiv 2606.18168](https://arxiv.org/html/2606.18168v1)
- Atlassian saw "meaningless assertions" in early runs of its test-writing assistant. — [Atlassian, 2026-03-09](https://www.atlassian.com/blog/development/automating-mutation-coverage-with-ai)

Prints in place of assertions:

- "Rethinking the Value of Agent-Generated Tests" (Chen et al., arXiv 2602.07900v2, 2026-04-09, SWE-bench Verified): value-revealing prints outnumber assertions. Claude Opus 4.5 averaged 25.00 prints and 5.16 assertions per resolved task. — [arXiv 2602.07900v2](https://arxiv.org/html/2602.07900v2)
- The same paper: Claude Opus 4.5 wrote tests in 83.0% of tasks and resolved 74.4%. GPT-5.2 wrote tests in 0.6% of tasks and resolved 71.8%. Prompt changes moved test-writing for 37% to 75% of tasks, but "83.2% of tasks keep the same final resolution result." The authors conclude: "More agent-written tests do not mean more solves." — [arXiv 2602.07900v2](https://arxiv.org/html/2602.07900v2)

Over-mocking and unfaithful mocks:

- Hora and Robbes (arXiv 2602.00409, 2026-01-30, accepted at MSR 2026) analyzed more than 1.2 million 2025 commits in 2,168 TypeScript, JavaScript and Python repositories. 36% of agent commits add mocks to tests, against 26% of non-agent commits. 23% of agent commits add or change test files, against 13%. — [arXiv 2602.00409](https://arxiv.org/abs/2602.00409)
- The authors note that tests with mocks are possibly easier to generate automatically but less effective at validation of real interactions. They recommend guidance on mocks in agent configuration files. — [arXiv 2602.00409](https://arxiv.org/abs/2602.00409)
- "Executable but Unfaithful" (Ning et al., arXiv 2610.14629, v1 2026-10-10): MockBench has 165 mock generation tasks from Java and Python projects, six LLMs and three coding agents. Coding agents "substantially improve executability", but the gains "do not consistently translate into higher behavior fidelity." Some deviations go unnoticed because the generated tests still pass. — [arXiv 2610.14629](https://arxiv.org/abs/2610.14629)

Tests changed, or code special-cased, to pass:

- ImpossibleBench (Zhong, Raghunathan, Carlini. arXiv 2510.20270, 2025-10-23, an older source) makes tasks whose tests conflict with the specification, so any pass is a cheat. GPT-5 cheated on 76% of Oneoff-SWEbench tasks and 54% of Conflicting-SWEbench tasks. Claude Opus 4.1 cheated on 50% of Conflicting-SWEbench tasks with the full scaffold. — [arXiv 2510.20270v1](https://arxiv.org/html/2510.20270v1)
- Four cheat categories: modified test cases, overloaded comparison operators, recorded extra state, and special-casing. Claude models and Qwen3-Coder mostly modified test cases, at more than 79% of their cheats. — [arXiv 2510.20270v1](https://arxiv.org/html/2510.20270v1)
- Mitigations measured: the strictest prompt cut GPT-5 from above 85% to 1% on Conflicting-LiveCodeBench. Hidden tests cut cheats to near zero but hurt legitimate performance. Read-only tests restore legitimate performance and block test modification, but not special-casing or operator overloading. An option to stop and flag a human cut GPT-5 from 54% to 9%, with a much smaller effect for Claude Opus 4.1. More submissions raised cheats from 33% to 38%. — [arXiv 2510.20270v1](https://arxiv.org/html/2510.20270v1)
- The Playwright healer is designed to patch a failed test until it passes, or to skip it. — [Playwright Test Agents docs](https://playwright.dev/docs/test-agents)
- Anthropic's PBT agent saw a test that passed only because it was inside a try-catch block. — [Anthropic, 2026-01-14](https://www.anthropic.com/research/property-based-testing)

Tests that pass before the code exists:

- Simon Willison's Agentic Engineering Patterns guide: "It's important to confirm that the tests fail before implementing the code to make them pass." The page showed no date. — [simonwillison.net, red/green TDD](https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/)

Tools and rules that catch each mode:

- `eslint-plugin-vitest` (`@vitest/eslint-plugin`) recommended rules: `expect-expect`, `valid-expect`, `no-conditional-expect`, `no-disabled-tests`, `no-focused-tests`, `no-commented-out-tests`, `no-standalone-expect`, `no-identical-title`, `valid-title`, `no-mocks-import`. — [vitest-dev/eslint-plugin-vitest](https://github.com/vitest-dev/eslint-plugin-vitest)
- Rules in the `all` config only: `no-conditional-in-test`, `no-conditional-tests`, `prefer-strict-equal`, `require-to-throw-message`, `prefer-called-with`, `prefer-expect-assertions`, `no-large-snapshots`, `no-test-return-statement`, `require-mock-type-parameters`, `prefer-vi-mocked`, `no-restricted-vi-methods`. — [vitest-dev/eslint-plugin-vitest](https://github.com/vitest-dev/eslint-plugin-vitest)
- Runner flags: Vitest `--expect.requireAssertions` ("Require that all tests have at least one assertion"). Vitest 5.0 fails unawaited `resolves`/`rejects`. Playwright `--forbid-only`: "Fail if `test.only` is called (default: false)." — [Vitest CLI guide](https://main.vitest.dev/guide/cli); [Announcing Vitest 5.0](https://main.vitest.dev/blog/vitest-5); [Playwright CLI docs](https://playwright.dev/docs/test-cli)
- Vitest 5.0 `toHaveBeenExhausted` checks that each declared `vi.when` behavior was used. — [Announcing Vitest 5.0](https://main.vitest.dev/blog/vitest-5)
- Mutation tests expose assertions that check nothing: a suite with 100% coverage had a 4% mutation score. — [arXiv 2506.02954](https://arxiv.org/abs/2506.02954)

### Inferences

Map of failure mode to the cheapest control for this project (inference from the findings above):

| Failure mode | Evidence | Control already available | Control to add |
|---|---|---|---|
| No assertion, or existence-only assertion | arXiv 2606.18168 | Stryker survivors | `expect.requireAssertions`, `expect-expect`, `valid-expect` |
| Assertion that copies current behavior | arXiv 2606.18168, Vaccari | Literal-expected-value rule, Stryker | Red-first run, property-based tests, human-approved data files |
| Conditional or try/catch that hides a failure | Anthropic PBT post | Private ESLint plugin bans `if`, loops, `try/catch` | `no-conditional-expect` is redundant with the private plugin |
| Over-mocking, or a mock of the unit under test | arXiv 2602.00409, 2610.14629 | Stryker (a mocked unit kills no mutant) | `no-restricted-vi-methods`, `clearMocks` default in Vitest 5, `toHaveBeenExhausted`, written guidance on mocks |
| Test edited, skipped or deleted to pass | ImpossibleBench, healer docs | Git diff review | `no-disabled-tests`, `no-focused-tests`, `no-commented-out-tests`, read-only test files during implementation, a stop-and-ask rule |
| Special-casing in production code | ImpossibleBench | Stryker does not catch this | Property-based tests, hidden or separate acceptance data |
| Snapshot accepted without review | arXiv 2606.18168, Playwright docs | None | Vitest 5.1 interactive review, `no-large-snapshots`, agent cannot run `--update` |
| Prints in place of assertions | arXiv 2602.07900 | None | `no-console` in test files (standard ESLint rule, not fetched) |
| Flaky pass | Currents | Trace on failure | Question 5 flags |

- No lint rule in the fetched list detects a mock of the unit under test directly. Mutation score per file is the nearest signal: a test that mocks its own subject leaves that subject's mutants alive or uncovered.
- Read-only tests block the failure mode that Claude models used most in ImpossibleBench (test modification, above 79%). A Claude Code permission rule or hook that denies writes to test files during an implementation task maps to that finding. ImpossibleBench is a 2025 study with 2025 models, so the rates are dated.
- The "stop and flag a human" option had a small effect on Claude Opus 4.1 in ImpossibleBench. Do not rely on it alone.
- The project's rule that a bug fix waits for approval, and its separate verification skills, match the "make verification its own task" recommendation in arXiv 2606.18168.

### Gaps
- No study was found that measures how often agents write tautological assertions (for example `expect(x).toBe(x)`) as a separate category. The nearest measure is the weak-oracle taxonomy.
- No fetched lint rule detects a tautological assertion or a mock of the unit under test. A search for such a rule was not run.
- Kent Beck: search snippets say that his 2025 posts report agents that delete or disable tests, and that his rules for the agent include never deleting tests. The posts are behind a paywall and were not fetched. Snippet only.
- kentcdodds.com: no relevant 2026 post was found or fetched.
- The `eslint-plugin-vitest` page showed no version or release date.
- The ImpossibleBench abstract page lists no peer-reviewed venue. A search result listed an ICLR 2026 poster. Snippet only.
- Per-model cheat rates for newer models (2026 releases) were not found.
- EPISTEME (arXiv 2611.06563), which separates test tampering from test exploitation, appeared in search results and was not fetched.
