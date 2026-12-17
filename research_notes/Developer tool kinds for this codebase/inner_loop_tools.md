# Inner-loop developer tool kinds (code on the developer machine), December 2026

How to read these notes:

- A link after an item is the source that names the item. The researcher read each linked page in this session.
- **[K]** marks an item that comes from the knowledge of the researcher. No page in this session confirmed it. The report writer must present a [K] item as background knowledge, not as a cited fact.
- Short names for the lists: SA = [analysis-tools-dev/static-analysis](https://github.com/analysis-tools-dev/static-analysis). AT = [TheJambo/awesome-testing](https://github.com/TheJambo/awesome-testing). AN = [sindresorhus/awesome-nodejs](https://github.com/sindresorhus/awesome-nodejs). AV = [vuejs/awesome-vue](https://github.com/vuejs/awesome-vue). AVi = [vitejs/awesome-vite](https://github.com/vitejs/awesome-vite). ATS = [dzharii/awesome-typescript](https://github.com/dzharii/awesome-typescript). AE = [dustinspecker/awesome-eslint](https://github.com/dustinspecker/awesome-eslint). AP = [mxschmitt/awesome-playwright](https://github.com/mxschmitt/awesome-playwright). AVt = [porada/awesome-vitest](https://github.com/porada/awesome-vitest). AG = [dictcp/awesome-git](https://github.com/dictcp/awesome-git). AM = [theofidry/awesome-mutation-testing](https://github.com/theofidry/awesome-mutation-testing). ACC = [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code). AMCP = [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers). SoJS = State of JS 2025 ([testing](https://2025.stateofjs.com/en-US/libraries/testing/), [build tools](https://2025.stateofjs.com/en-US/libraries/build-tools/), [other tools](https://2025.stateofjs.com/en-US/other-tools/)).

## Which awesome lists are the primary sources for each kind?

### Takeaway

No one awesome list covers the inner loop. Thirteen lists together name about 90 kinds of tool in ten groups, and the newest lists (awesome-vitest, awesome-playwright, static-analysis) now carry kinds that did not exist two years ago: checkers for AI-generated code, agent skills, MCP servers and reporters that write for coding agents. Three kinds in the brief have no home in any list that the researcher read: ADR tools, diff and merge tools, and commit-message linters.

### Cited Findings

#### Source map: which list is primary for which group

- Linters, formatters, static analysis, complexity, duplication, dead code: SA is primary. It organizes tools by language, then "Multiple Languages", then "Other" (CSS, Markdown, Vue.js, Security/SAST and more). It calls itself a list of "static analysis (SAST) tools and linters" and includes formatters. It marks tools with no update for one year as deprecated. — [SA](https://github.com/analysis-tools-dev/static-analysis)
- ESLint rules by purpose (code quality, practices, security, test tools, frameworks): AE is primary. Plugin sub-sections are Code Quality, Compatibility, CSS in JS, Deprecation, Embedded, Frameworks, Internationalization, Languages and Environments, Libraries, Misc, Practices and Specific ES Features, Performance, Security, Style, Testing Tools. — [AE](https://github.com/dustinspecker/awesome-eslint)
- Test tool kinds across languages: AT is primary. Its software sections are API Testing, Security Testing, AI & LLM Testing, Service Virtualization, Visual Testing, UI & End-to-End Testing, Test Execution Infrastructure, Test Report Diagnostics, Test Management, Test Data Management, Browser Extensions & Utilities, Accessibility & Usability Testing, Performance & Load Testing, Web3 & Blockchain Testing, Test Automation Frameworks, Screen Recording & Session Replays, Mind Mapping & Documentation, Documentation Testing, A/B Testing, Static Analysis. — [AT](https://github.com/TheJambo/awesome-testing)
- AT has no section for mutation testing, property-based testing, contract testing or flaky tests. Contract tools sit under API Testing. One flaky tool (flaky-quarantine) sits under Test Report Diagnostics. — [AT](https://github.com/TheJambo/awesome-testing)
- Test tool kinds for a Vitest project: AVt is primary and is the most detailed test taxonomy found. An awesome-vitest list does exist (porada/awesome-vitest). Its sections are Linting, Mocking, Reporters, Snapshot Testing, Visual Regression Testing, Accessibility Testing, Coverage, Benchmarking, Environments, Language Support, Framework and Library Support, Database Testing, Developer Tool Testing, Test Utilities, Test Documentation, Test Design, Test Execution, Test Selection, Test Analysis, Agent Skills. — [AVt](https://github.com/porada/awesome-vitest)
- Browser test tools: AP is primary. Its sections are Integrations, Language Support, Utils, Scraping & Automation, AI & Agents, Reporters, Showcases, Guides. — [AP](https://github.com/mxschmitt/awesome-playwright)
- Mutation testing: AM is primary. It defines mutation testing as a way to evaluate a test suite by the introduction of small changes, called mutants, into a program. Then it checks if the tests detect them. — [AM](https://github.com/theofidry/awesome-mutation-testing)
- Node.js runtime tools (test, debug, profile, build, version managers, process managers, AST, documentation): AN is primary. Relevant sections are Debugging / Profiling, Build tools, Documentation, Testing, Benchmarking, Minifiers, Node.js management, Process management, AST, Command-line apps, and a top-level Package Manager section. — [AN](https://github.com/sindresorhus/awesome-nodejs)
- Vue tools: AV is primary. Relevant sections are Dev Tools (Inspect, Docs, Test, Source Code Editing), Scaffold, Utilities > Typescript, Utilities > Code Style. — [AV](https://github.com/vuejs/awesome-vue)
- Vite plugins: AVi is primary. Framework-agnostic sub-sections are Integrations, Loaders, Bundling, Transformers, Helpers, Testing, Security. Vue sub-sections are Integrations, Routing, Loaders, SSG, Ecosystem, Transformers, Helpers. — [AVi](https://github.com/vitejs/awesome-vite)
- TypeScript tools: ATS is primary. Relevant sections are CLI and REPL, IDE, Build Systems, Module Bundlers, Tools, Types, Runtime, Validation, Libraries. — [ATS](https://github.com/dzharii/awesome-typescript)
- Git tools: AG is primary. Sections are Client, Repository Hosting, Self-Hosted Repository, Workflow, Hook management, Tools, Extensions. — [AG](https://github.com/dictcp/awesome-git)
- AI coding tools: ACC is primary for agent harness tools. Sections are Start Here, From Anthropic, Documentation Knowledge & Learning (Obsidian, Data Visualization), Open Source Contribution & Maintenance, Research & Scientific Inquiry, Providers Runtime & Integration Infrastructure, Remote Control Notifications & Voice I/O, Alternative Clients, Status Lines, Mods, Design & UI/UX, Writing & Prose Quality, Creative Media, Infrastructure & DevOps, Security, Agent Orchestration (Ralph Wiggum, Dynamic Workflows, SDLC), Skills, Memory & Context Persistence, Observability & Monitoring (Session Monitors, Usage & Cost, Observability), Configuration, Testing, Linting, Multi-Purpose, Lists & Collections. — [ACC](https://raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/README.md)
- MCP servers: AMCP is primary. It defines MCP as "an open protocol that enables AI models to securely interact with local and remote resources". Categories that touch the inner loop are Browser Automation, Code Execution, Coding Agents, Command Line, Databases, Developer Tools, File Systems, Knowledge & Memory, Search & Data Extraction, Version Control, Architecture & Design. — [AMCP](https://raw.githubusercontent.com/punkpeye/awesome-mcp-servers/main/README.md)
- Popularity data: SoJS 2025 is the primary source for what is in use. It has pages for build tools, test tools, and "other tools" (utilities, runtimes, monorepo tools, AI tools, editors). — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/)

#### Catalog of kinds

Each entry gives: the definition, the problem, general examples, examples for a TypeScript / Node.js / Vue 3 / Vite / Vitest / Playwright / ESLint application, and the source.

##### Group A. Write the code

1. **Editors and IDEs.** A program in which the developer writes, navigates and refactors code. Problem: plain text has no navigation, no completion and no safe rename. General: VS Code, Cursor, WebStorm, Vim, Zed (SoJS ranks by respondents: VS Code 9,186, Cursor 2,797, WebStorm 2,238, Vim 2,195, Zed 1,387). — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/). TS/Vue: Visual Studio Code, WebStorm. — [ATS](https://github.com/dzharii/awesome-typescript)
2. **Editor extensions.** A plug-in that adds language or tool support to an editor. Problem: the editor does not know a framework or a test runner. TS/Vue: Vue Language Tools (Volar) for VS Code, Vue.js support for WebStorm, Vue VSCode Snippets. — [AV](https://github.com/vuejs/awesome-vue). Playwright Test for VSCode (official). — [AP](https://github.com/mxschmitt/awesome-playwright). Vitest IDE Integrations page. — [AVt](https://github.com/porada/awesome-vitest). SonarQube for IDE gives analysis in the editor. — [SA](https://github.com/analysis-tools-dev/static-analysis)
3. **Language servers.** A process that gives completion, diagnostics and rename to any editor through one protocol. Problem: each editor needed its own language plug-in. Examples: tern ("deep, cross-editor language support"). — [SA](https://github.com/analysis-tools-dev/static-analysis). coc.nvim and nvim-typescript. — [ATS](https://github.com/dzharii/awesome-typescript). The Vue list links the vuejs/language-tools repository as "IDE Language Support". — [AV](https://github.com/vuejs/awesome-vue). [K] The Language Server Protocol comes from Microsoft. The TypeScript language service and the Vue language server (Volar) are the two servers for this stack.
4. **Playgrounds and REPLs.** A place to run a small piece of code with no project. Problem: a full project is slow for one experiment. Examples: ts-node REPL, TypeScript playground. — [ATS](https://github.com/dzharii/awesome-typescript). RunKit, RunJS, CodeSandbox. — [AN](https://github.com/sindresorhus/awesome-nodejs). Try Playwright. — [AP](https://github.com/mxschmitt/awesome-playwright). VuePlay. — [AV](https://github.com/vuejs/awesome-vue)

##### Group B. Run and install

5. **Language runtimes.** The program that executes the code. General: Node.js (10,062 respondents), Bun (2,321), Deno (1,244). — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/). ATS lists bun as "runtime, package manager, bundler, and test runner" and deno as a secure runtime. — [ATS](https://github.com/dzharii/awesome-typescript)
6. **Runtime version managers.** A tool that installs and selects a runtime version for each project. Problem: two projects need two Node.js versions. Examples: n, nvm for Windows, nodenv, fnm. — [AN](https://github.com/sindresorhus/awesome-nodejs). Usage: nvm 6,218, n 535, fnm 319, Volta 117, mise 77. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/)
7. **Package managers.** A tool that installs dependencies and locks their versions. AN has a top-level "Package Manager" section. — [AN](https://github.com/sindresorhus/awesome-nodejs). pnpm leads the SoJS monorepo category with 3,940 respondents. `bun install` has 1,123. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/). [K] npm, pnpm, Yarn and Bun are the four package managers. [K] Corepack pins the package manager version.
8. **Dependency maintenance tools (local).** A tool that reports outdated, unused, heavy or badly licensed dependencies. Examples: Taze (keeps dependencies up to date), typesync (installs missing `@types`). — [ATS](https://github.com/dzharii/awesome-typescript). David (outdated dependencies), cost-of-modules, license-checker, npkill. — [AN](https://github.com/sindresorhus/awesome-nodejs). eslint-plugin-depend detects dependency bloat and redundant polyfills. — [AE](https://github.com/dustinspecker/awesome-eslint)
9. **Monorepo and workspace tools.** A tool that links several packages in one repository and runs tasks across them. Problem: several packages share code and must build in order. Usage: pnpm 3,940, npm Workspaces 2,129, Turborepo 1,718, Nx 1,682, Yarn Workspaces 1,341, Lerna 794, Rush 74, Moon 23. Bazel does not appear. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/). Nx is "build system for monorepos". — [ATS](https://github.com/dzharii/awesome-typescript). @nx/vitest runs workspace tests with CI splitting. — [AVt](https://github.com/porada/awesome-vitest)
10. **Process managers and file watchers.** A tool that restarts the application when a file changes. Examples: nodemon, PM2, supervisor. — [AN](https://github.com/sindresorhus/awesome-nodejs). [K] `node --watch` and `tsx watch` now cover the watch case with no extra package.
11. **Local servers and tunnels.** A tool that serves files or exposes localhost. Examples: http-server, Live Server, localtunnel. — [AN](https://github.com/sindresorhus/awesome-nodejs)

##### Group C. Build

12. **Bundlers and dev servers.** A tool that turns source modules into files that a browser loads, and serves them with hot reload. General: webpack, Vite, Rollup, Parcel. — [AN](https://github.com/sindresorhus/awesome-nodejs). Farm, Rspack, Vite, Webpack. — [ATS](https://github.com/dzharii/awesome-typescript). SoJS tracks webpack, Parcel, Rollup, tsc CLI, SWC, esbuild, Vite, Turbopack, tsup, Rspack, Rolldown, Bun. — [SoJS build tools](https://2025.stateofjs.com/en-US/libraries/build-tools/). Vue stack: Vite. Vite 8 went stable on March 12, 2026 with the Rolldown bundler. — [Vite 8 announcement](https://vite.dev/blog/announcing-vite8)
13. **Transpilers and compilers.** A tool that converts TypeScript or new syntax to JavaScript that the runtime accepts. Examples: tsc CLI, SWC, esbuild. — [SoJS build tools](https://2025.stateofjs.com/en-US/libraries/build-tools/). Babel (3,535 respondents). — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/). ts-node, OXC. — [ATS](https://github.com/dzharii/awesome-typescript). [K] tsx runs TypeScript files directly in Node.js.
14. **Library bundlers.** A bundler preset for a package, not an application. Examples: tsup (in the SoJS chart), tsdown (43 write-in mentions). — [SoJS build tools](https://2025.stateofjs.com/en-US/libraries/build-tools/)
15. **Minifiers.** A tool that shrinks output files. Examples: UglifyJS2, clean-css, imagemin. — [AN](https://github.com/sindresorhus/awesome-nodejs). [K] In a Vite project the bundler does this step.
16. **Build plug-ins.** A plug-in that adds a step to the bundler. Examples for Vite: vite-plugin-checker (runs TypeScript and vue-tsc in worker threads), vite-plugin-eslint2, vite-plugin-oxlint, vite-plugin-biome, vite-plugin-stylelint, vite-plugin-inspect. — [AVi](https://github.com/vitejs/awesome-vite)
17. **Task runners.** A tool that runs named commands. Problem: the team must remember long commands. Examples: gulp ("streaming build system"), Broccoli, Brunch. — [AN](https://github.com/sindresorhus/awesome-nodejs). Grunt. — [ATS](https://github.com/dzharii/awesome-typescript). [K] `package.json` scripts are the default task runner in a Node.js project.
18. **Task orchestrators with a cache (Turborepo, Nx).** A tool that runs the tasks of many packages in the correct order, in parallel, and skips a task when the inputs did not change. Turborepo says that monorepos are hard to scale because each workspace has its own tests, lint and builds. It stores task results in a Remote Cache. It also says that it makes workflows faster in single-package workspaces. — [Turborepo docs](https://turborepo.dev/docs). Nx describes itself as a build system for JavaScript and TypeScript monorepos. It adds affected commands, module boundary rules, generators through plug-ins, and distributed CI through Nx Cloud. — [Nx docs](https://nx.dev/docs/getting-started/intro)
19. **Hermetic build systems (Bazel).** Bazel is "an open-source build and test tool similar to Make, Maven, and Gradle". It runs builds and tests in a sandbox, caches all previous work, tracks changes to file content, and supports several languages and platforms. It says it supports "large codebases across multiple repositories", builds "with 100k+ source files" and large user bases. — [Bazel intro](https://bazel.build/about/intro). [K] Buck2 and Pants are in the same kind.

Where Bazel, Nx and Turborepo fit: all three sit above the bundler and the test runner. They do not replace Vite or Vitest. They decide which Vite and Vitest tasks to run, in what order, and which results to take from a cache. — [Turborepo docs](https://turborepo.dev/docs), [Nx docs](https://nx.dev/docs/getting-started/intro), [Bazel intro](https://bazel.build/about/intro)

##### Group D. Check the code without a run

20. **Type checkers.** A tool that proves type rules before the code runs. Examples: flow ("static type checker for JavaScript"). — [SA](https://github.com/analysis-tools-dev/static-analysis). tsc CLI. — [SoJS build tools](https://2025.stateofjs.com/en-US/libraries/build-tools/). Vue stack: vue-tsc, which vite-plugin-checker runs. — [AVi](https://github.com/vitejs/awesome-vite). TypeScript 7.0, the native Go port, became stable on July 8, 2026. — [TypeScript 7.0 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)
21. **Linters.** A tool that flags patterns that are legal but wrong or risky. General: ESLint, Biome, oxc, xo. — [SA](https://github.com/analysis-tools-dev/static-analysis). Usage: ESLint 9,697, Biome 1,762, oxlint 123 write-in. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/). TS/Vue: TypeScript ESLint. — [SA](https://github.com/analysis-tools-dev/static-analysis). eslint-plugin-vue. — [AV](https://github.com/vuejs/awesome-vue). Unicorn, SonarJS, Promise, RegExp, import-x. — [AE](https://github.com/dustinspecker/awesome-eslint)
22. **Formatters.** A tool that rewrites layout so that style is not a review topic. General: Prettier ("opinionated code formatter"), Biome. — [SA](https://github.com/analysis-tools-dev/static-analysis). Prettier has 9,295 respondents. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/). Terminology trap: the "Formatters" section of AE lists ESLint result formatters, not code formatters. — [AE](https://github.com/dustinspecker/awesome-eslint)
23. **Style sheet linters.** Examples: Stylelint, PostCSS, Project Wallace CSS Analyzer. — [SA](https://github.com/analysis-tools-dev/static-analysis). VueJS Scoped CSS plug-in for ESLint. — [AE](https://github.com/dustinspecker/awesome-eslint)
24. **Markdown and prose linters.** Examples: markdownlint, remark-lint, textlint, mdsf. — [SA](https://github.com/analysis-tools-dev/static-analysis). eslint-plugin-write-good-comments. — [AE](https://github.com/dustinspecker/awesome-eslint). ACC has a "Writing & Prose Quality" section. — [ACC](https://raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/README.md)
25. **Deep static analysis (semantic and dataflow).** A tool that follows data through the program, not only one file. Examples: Semgrep, CodeQL, SonarQube, DeepScan. — [SA](https://github.com/analysis-tools-dev/static-analysis). Security use belongs to the other researcher.
26. **Code-quality and complexity metrics.** A tool that measures size, complexity and smells. Examples: lizard (cyclomatic complexity), fta (Rust-based static analysis for TypeScript), CodeScene, Code Climate. — [SA](https://github.com/analysis-tools-dev/static-analysis). SonarJS, eslint-plugin-code-complete. — [AE](https://github.com/dustinspecker/awesome-eslint). Vue Mess Detector flags code smells in Vue projects. — [AV](https://github.com/vuejs/awesome-vue). typescript-crap ranks functions by complexity and coverage. — [AVt](https://github.com/porada/awesome-vitest)
27. **Duplication detectors.** Examples: jscpd, Similarity Tester. — [SA](https://github.com/analysis-tools-dev/static-analysis). vitest-dedup finds duplicate tests. — [AVt](https://github.com/porada/awesome-vitest)
28. **Dead-code and unused-dependency tools.** A tool that finds files, exports and packages that nothing uses. Examples: Knip finds unused packages, unused exports and unused files, and lists plug-ins for Vite, Vitest and ESLint. — [Knip](https://knip.dev/). Fallow and Rev-dep. — [SA](https://github.com/analysis-tools-dev/static-analysis). vite-plugin-deadfile. — [AVi](https://github.com/vitejs/awesome-vite)
29. **Dependency-graph tools.** A tool that draws or queries the import graph and finds cycles. Examples: dep-tree (renders and validates file dependency trees), Rev-dep (traces imports, finds circular dependencies). — [ATS](https://github.com/dzharii/awesome-typescript). [K] dependency-cruiser and madge are the usual names. No list that the researcher read names them.
30. **Architecture-rule tools.** A tool that fails the check when a module imports across a forbidden boundary. Examples: eslint-plugin-boundaries, import-boundary, eslint-plugin-hexagonal-architecture. — [AE](https://github.com/dustinspecker/awesome-eslint). Nx module boundary rules. — [Nx docs](https://nx.dev/docs/getting-started/intro). [K] dependency-cruiser rules do the same outside ESLint.
31. **Schema and runtime validation.** A library that checks data at a boundary and derives the static type. Examples: zod, valibot, typia, io-ts. — [ATS](https://github.com/dzharii/awesome-typescript). SA lists zod under TypeScript. — [SA](https://github.com/analysis-tools-dev/static-analysis). Zod is rank 1 in SoJS libraries with 5,241 respondents. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/)
32. **Checkers for AI-generated code.** A linter tuned to the defects that coding agents produce. SA has an "AI-generated code" category: AI Guard, Skylos, thailint. — [SA](https://github.com/analysis-tools-dev/static-analysis). Deslint and eslint-plugin-ai-guard. — [AE](https://github.com/dustinspecker/awesome-eslint)
33. **Linter runners and adoption tools.** A tool that runs many linters or helps adopt one rule at a time. Examples: Mega-Linter, Trunk. — [SA](https://github.com/analysis-tools-dev/static-analysis). eslint-interactive, eslint-nibble, eslint-plugin-rule-adoption, eslint-find-rules. — [AE](https://github.com/dustinspecker/awesome-eslint)

##### Group E. Test

34. **Unit test runners.** A tool that finds tests, runs them and reports. General: Jest, Mocha, AVA, tap. — [AN](https://github.com/sindresorhus/awesome-nodejs). TS/Vue: Vitest ("a Vite-native test framework"). — [AVi](https://github.com/vitejs/awesome-vite). SoJS also names the runners built into Node.js, Deno and Bun. — [SoJS testing](https://2025.stateofjs.com/en-US/libraries/testing/)
35. **Component tests.** A test that mounts one UI component. Examples: Vue Testing Library (built on Vue Test Utils), Storybook, Poveste (a fork of histoire). — [AV](https://github.com/vuejs/awesome-vue). Vitest Browser Mode and @storybook/addon-vitest. — [AVt](https://github.com/porada/awesome-vitest)
36. **End-to-end and browser tests.** A test that drives a real browser against the running application. General: Playwright, Puppeteer, WebdriverIO, Nightwatch, TestCafe, CodeceptJS. — [AN](https://github.com/sindresorhus/awesome-nodejs). Stack: Playwright. — [AP](https://github.com/mxschmitt/awesome-playwright)
37. **API tests.** A test that calls an HTTP interface. Examples: Bruno, Keploy. — [AT](https://github.com/TheJambo/awesome-testing). playwright-graphql. — [AP](https://github.com/mxschmitt/awesome-playwright). openapi-matchers, slicetest. — [AVt](https://github.com/porada/awesome-vitest). [K] supertest and the Playwright request fixture are the usual tools in a Node.js project.
38. **Coverage.** A tool that reports which lines and branches the tests ran. Examples: nyc (built on istanbul). — [AN](https://github.com/sindresorhus/awesome-nodejs). vitest-monocart-coverage, nextcov, supercov. — [AVt](https://github.com/porada/awesome-vitest). playwright-test-coverage, @bgotink/playwright-coverage. — [AP](https://github.com/mxschmitt/awesome-playwright). [K] Vitest ships V8 and Istanbul coverage providers.
39. **Mutation testing.** A tool that changes the code and checks that a test fails. Problem: coverage shows that a line ran, not that a test checks it. Examples: StrykerJS, oxmutate, Mootant, testtruth. — [AM](https://github.com/theofidry/awesome-mutation-testing). @stryker-mutator/vitest-runner, mootant (also mutates Vue templates), @mizchi/mutator (filters by Git diff). — [AVt](https://github.com/porada/awesome-vitest)
40. **Property-based and fuzz testing.** A tool that generates many inputs and shrinks a failure to a small case. Examples: fast-check. — [ATS](https://github.com/dzharii/awesome-typescript). @fast-check/vitest, vitiate (fuzz). — [AVt](https://github.com/porada/awesome-vitest)
41. **Snapshot tests.** A test that compares output to a stored copy. Examples: vue3-snapshot-serializer, vitest-snapshot-tools, tsnapi (guards exported APIs). — [AVt](https://github.com/porada/awesome-vitest)
42. **Visual regression.** A test that compares screenshots. Examples: Happo. — [AT](https://github.com/TheJambo/awesome-testing). @argos-ci/vitest, @chromatic-com/vitest, vitest-image-snapshot. — [AVt](https://github.com/porada/awesome-vitest). pixelpact. — [AP](https://github.com/mxschmitt/awesome-playwright). [K] Playwright has a built-in screenshot assertion.
43. **Contract tests.** A test that checks that a client and a server agree on an interface. Examples: API Spector, OpenAPI Breaking Change Checker. — [AT](https://github.com/TheJambo/awesome-testing). @contract-case/contract-case-vitest. — [AVt](https://github.com/porada/awesome-vitest). [K] Pact is the best-known tool.
44. **Load and performance tests, benchmarks.** Examples: k6. — [AT](https://github.com/TheJambo/awesome-testing). loadtest, Benchmark.js. — [AN](https://github.com/sindresorhus/awesome-nodejs). artillery-engine-playwright, Playwright-performance, playwright-soak-test. — [AP](https://github.com/mxschmitt/awesome-playwright). @codspeed/vitest-plugin. — [AVt](https://github.com/porada/awesome-vitest)
45. **Accessibility tests.** Examples: axe-core. — [AN](https://github.com/sindresorhus/awesome-nodejs). @axe-core/playwright (official), @guidepup/playwright (drives screen readers). — [AP](https://github.com/mxschmitt/awesome-playwright). vi-axe, @accesslint/vitest. — [AVt](https://github.com/porada/awesome-vitest). WAVE. — [AT](https://github.com/TheJambo/awesome-testing)
46. **Mocks, service virtualization and test data.** A tool that replaces a dependency or produces data. Examples: Sinon.JS, Nock, testcontainers-node. — [AN](https://github.com/sindresorhus/awesome-nodejs). WireMock, MockServer, Synth. — [AT](https://github.com/TheJambo/awesome-testing). vitest-mock-extended, vitest-fetch-mock, vitest-plugin-random-seed. — [AVt](https://github.com/porada/awesome-vitest). vite-plugin-mock-dev-server. — [AVi](https://github.com/vitejs/awesome-vite). PocketMocker. — [AV](https://github.com/vuejs/awesome-vue). [K] MSW and Faker are the usual names. Mocking is the top pain point in SoJS with 286 mentions. — [SoJS testing](https://2025.stateofjs.com/en-US/libraries/testing/)
47. **Test environments.** A simulated DOM, runtime or database for a test. Examples: vitest-environment-happy-dom-extended, vitest-environment-rsdom, neon-testing, vitest-prisma. — [AVt](https://github.com/porada/awesome-vitest). [K] jsdom and happy-dom are the two default DOM simulators.
48. **Flaky-test tools.** A tool that finds or quarantines a test with an unstable result. Examples: flaky-quarantine. — [AT](https://github.com/TheJambo/awesome-testing). vitest-flaky (varies timers and test order), @mergifyio/vitest. — [AVt](https://github.com/porada/awesome-vitest). kinora, Piwi, TestDino reporters with flaky tracking. — [AP](https://github.com/mxschmitt/awesome-playwright). Flakiness has 112 pain-point mentions. — [SoJS testing](https://2025.stateofjs.com/en-US/libraries/testing/)
49. **Test linters and test-suite analysis.** A tool that checks the tests themselves. Examples: ESLint plug-ins for Vitest, Playwright and Testing Library. — [AE](https://github.com/dustinspecker/awesome-eslint). @vitest/eslint-plugin, oxlint Vitest rules, saidvsdid (flags deleted, skipped or weakened tests), test-inventory. — [AVt](https://github.com/porada/awesome-vitest). dead-tests, stale-skips. — [AT](https://github.com/TheJambo/awesome-testing)
50. **Test selection and execution.** A tool that runs only the affected tests or splits the suite. Examples: vitest-affected, barringer, @goodfoot/vitest-cache, @knapsack-pro/vitest, testlanes. — [AVt](https://github.com/porada/awesome-vitest)
51. **Test reporters.** Examples: allure-playwright, monocart-reporter. — [AP](https://github.com/mxschmitt/awesome-playwright). vitest-llm-reporter and vitest-md-reporter write for coding agents. — [AVt](https://github.com/porada/awesome-vitest)
52. **Behavior-driven test design.** Examples: playwright-bdd, cucumber-playwright. — [AP](https://github.com/mxschmitt/awesome-playwright). @amiceli/vitest-cucumber. — [AVt](https://github.com/porada/awesome-vitest)
53. **Documentation tests.** A tool that runs the code samples in documents. Examples: vite-plugin-doctest. — [AVi](https://github.com/vitejs/awesome-vite). @effect/doctest. — [AVt](https://github.com/porada/awesome-vitest)

##### Group F. Debug and measure

54. **Debuggers.** Examples: debug, locus (a REPL at runtime), NiM (manages the DevTools workflow), why-is-node-running, llnode (post-mortem). — [AN](https://github.com/sindresorhus/awesome-nodejs). [K] The Node.js inspector with Chrome DevTools or the IDE debugger is the default.
55. **Profilers.** Examples: 0x (flamegraphs), thetool (CPU and memory profiles in Chrome DevTools format), leakage (memory leak tests). — [AN](https://github.com/sindresorhus/awesome-nodejs)
56. **Browser devtools and browser helpers.** Examples: Requestly, Bug Magnet. — [AT](https://github.com/TheJambo/awesome-testing). [K] Chrome DevTools and Firefox DevTools are the base tools. No list names them as an entry.
57. **Framework devtools.** Examples: Vue DevTools ("browser devtools extension for debugging Vue.js applications"), vue-why-render, vue-flow-vis. — [AV](https://github.com/vuejs/awesome-vue). vite-plugin-vue-devtools, vite-plugin-vue-inspector. — [AVi](https://github.com/vitejs/awesome-vite). @vitejs/devtools-vitest runs tests from Vite DevTools. — [AVt](https://github.com/porada/awesome-vitest)
58. **Bundle analyzers and build inspectors.** Examples: vite-bundle-analyzer (treemap), vite-plugin-inspect (intermediate state of plug-ins). — [AVi](https://github.com/vitejs/awesome-vite)
59. **Page audit tools (Lighthouse kind).** Examples: quick-gate-js combines ESLint, TypeScript, build and Lighthouse. — [AE](https://github.com/dustinspecker/awesome-eslint). Yslow. — [AT](https://github.com/TheJambo/awesome-testing). squirrelscan runs 260+ audit rules for coding agents. — [SA](https://github.com/analysis-tools-dev/static-analysis). [K] Lighthouse itself has no entry in the lists that the researcher read.
60. **Test trace and record tools.** Examples: Playwright CRX (codegen as a Chrome extension), playwright-recorder-plus. — [AP](https://github.com/mxschmitt/awesome-playwright). rrweb. — [AT](https://github.com/TheJambo/awesome-testing). [K] Playwright Trace Viewer and UI mode ship with Playwright.

##### Group G. Version control

61. **Git clients.** Examples: lazygit, GitKraken, Fork, GitHub Desktop, Magit, tig. — [AG](https://github.com/dictcp/awesome-git)
62. **Hook managers.** A tool that runs checks at commit or push time. Examples: pre-commit, husky, lefthook, Overcommit. — [AG](https://github.com/dictcp/awesome-git). SA also lists pre-commit. — [SA](https://github.com/analysis-tools-dev/static-analysis). [K] lint-staged limits the checks to staged files.
63. **Commit-message conventions and changelog tools.** Examples: conventional-changelog, release-it. — [AG](https://github.com/dictcp/awesome-git). [K] commitlint and commitizen check or build the message. AG does not list them.
64. **History tools.** Examples: git-absorb (automatic fixup), BFG Repo-Cleaner, git-extras, git-follow. — [AG](https://github.com/dictcp/awesome-git)
65. **Diff and merge tools.** Example: diff2html-cli. — [AN](https://github.com/sindresorhus/awesome-nodejs). [K] delta, difftastic and the three-way merge view of the IDE are the usual tools.
66. **Large-file and multi-repository tools.** Examples: Git LFS, myrepos, multi-gitter. — [AG](https://github.com/dictcp/awesome-git)

##### Group H. Generate and transform

67. **Scaffolding.** A tool that creates a new project or file from a template. Examples: Create Vue, Vite, vue-starters-directory. — [AV](https://github.com/vuejs/awesome-vue). generator-eslint (Yeoman). — [AE](https://github.com/dustinspecker/awesome-eslint). Nx generators. — [Nx docs](https://nx.dev/docs/getting-started/intro)
68. **Code generation from a schema.** Examples: sqlx-ts, schemats. — [ATS](https://github.com/dzharii/awesome-typescript). playwright-graphql. — [AP](https://github.com/mxschmitt/awesome-playwright)
69. **Parsers and AST libraries.** Examples: Acorn, babel-parser. — [AN](https://github.com/sindresorhus/awesome-nodejs). OXC. — [ATS](https://github.com/dzharii/awesome-typescript)
70. **Codemods and structural search.** A tool that rewrites code by syntax tree, not by text. Example: ast-grep ("searches, lints, and rewrites code based on its syntax tree"). — [SA](https://github.com/analysis-tools-dev/static-analysis). [K] jscodeshift and ts-morph are the usual TypeScript names. ATS does not list ts-morph.

##### Group I. Document

71. **API documentation generators.** Examples: JSDoc, documentation.js. — [AN](https://github.com/sindresorhus/awesome-nodejs). TypeDoc. — [ATS](https://github.com/dzharii/awesome-typescript)
72. **Documentation sites.** Examples: Docusaurus, docsify. — [AN](https://github.com/sindresorhus/awesome-nodejs). [K] VitePress is the Vue-native choice.
73. **Component catalogs and style guides.** Examples: Storybook, vue-styleguidist, Heroshot (automates screenshots). — [AV](https://github.com/vuejs/awesome-vue)
74. **Documents from tests.** Examples: executable-stories-vitest, storyspec, skillunit. — [AVt](https://github.com/porada/awesome-vitest)
75. **Diagram-as-code.** ACC has a "Data Visualization" sub-section (Archify). — [ACC](https://raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/README.md). AMCP has an "Architecture & Design" category. — [AMCP](https://raw.githubusercontent.com/punkpeye/awesome-mcp-servers/main/README.md). [K] Mermaid, PlantUML and D2 are the usual tools.
76. **ADR tools.** [K] adr-tools, Log4brains and the MADR template. No list that the researcher read names this kind.

##### Group J. AI coding tools

77. **AI assistants.** Usage: ChatGPT 6,519, GitHub Copilot 5,584, Claude 4,845, Google Gemini 3,074, Cursor 2,829, JetBrains AI 788. 991 respondents use none. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/)
78. **Agent harnesses and coding agents.** A program that lets a model read, edit and run code in the repository. ACC is a full list for one harness. — [ACC](https://raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/README.md). AMCP has a "Coding Agents" category. — [AMCP](https://raw.githubusercontent.com/punkpeye/awesome-mcp-servers/main/README.md). Playwright Agent CLI is an official CLI for coding agents. — [AP](https://github.com/mxschmitt/awesome-playwright)
79. **Harness extensions.** ACC names these kinds: Skills, Status Lines, Mods, Memory & Context Persistence, Configuration, Alternative Clients, Agent Orchestration, Session Monitors, Usage & Cost. — [ACC](https://raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/README.md). Examples for this stack: antfu/skills@vitest. — [AVt](https://github.com/porada/awesome-vitest). playwright-skill, playwright-best-practices-skill, agentic-playwright. — [AP](https://github.com/mxschmitt/awesome-playwright)
80. **MCP servers.** A server that gives a model a tool or a data source through one protocol. Examples: Playwright MCP (official). — [AP](https://github.com/mxschmitt/awesome-playwright). @djankies/vitest-mcp, mcp-vitest (tests MCP servers). — [AVt](https://github.com/porada/awesome-vitest). Roundtable. — [AV](https://github.com/vuejs/awesome-vue)
81. **AI code review.** Examples: Claude Code Security Review and Claude Code GitHub Action. — [ACC](https://raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/README.md). Skylos checks agent changes before merge. — [SA](https://github.com/analysis-tools-dev/static-analysis)
82. **Prompt and LLM evaluation tools.** AT has an "AI & LLM Testing" section: promptfoo, Evaliphy, aiexpect. — [AT](https://github.com/TheJambo/awesome-testing). vitest-evals, @botpress/vai, tomiko (records and replays LLM calls). — [AVt](https://github.com/porada/awesome-vitest). @poyro/vitest. — [AVi](https://github.com/vitejs/awesome-vite)
83. **Tool output for agents.** A reporter or CLI that formats output for a model. Examples: vitest-llm-reporter, vitest-md-reporter. — [AVt](https://github.com/porada/awesome-vitest). Libretto. — [AP](https://github.com/mxschmitt/awesome-playwright). Turborepo now calls itself "the build system for coding agents". — [Turborepo docs](https://turborepo.dev/docs)

### Inferences

- The kinds that the brief did not name, and that the lists do name, are: checkers for AI-generated code (32), test selection (50), test linters and suite analysis (49), documentation tests (53), documents from tests (74), harness extensions (79), tool output for agents (83), schema validation (31), and linter adoption tools (33).
- The lists disagree on where a tool belongs. zod is "static analysis" in SA and "Validation" in ATS. Contract tests are "API Testing" in AT and "Test Design" in AVt. The report writer must pick one taxonomy. The ten groups above follow the developer activity, which avoids that conflict.
- The older general lists (AN, AG, ATS) lag the ecosystem. AN still lists PhantomJS-based tools, and ATS lists Atom and Visual Studio 2015. The tool-specific lists (AVt, AP, AVi, AE) are current and carry 2026 entries. Use the tool-specific lists for "what is current" and the general lists for "what kinds exist".
- Agent support is now a cross-cutting feature, not only a separate group. Vitest, Playwright, Turborepo and the static-analysis list all carry agent-specific entries.

### Gaps

- The researcher read only the first 100,000 characters of ACC and AMCP. The entries under the ACC sections Skills, Agent Orchestration, Memory, Testing and Linting, and all AMCP example servers, are not in these notes.
- The SA sections for Vue.js and for formatters were not in the text that the fetch returned. The researcher does not know if SA lists knip, dependency-cruiser, lefthook, dprint or Qodana.
- No list that the researcher read names madge, dependency-cruiser, ts-morph, jscodeshift, commitlint, commitizen, delta, difftastic, jujutsu, MSW, Faker, Pact, Lighthouse, VitePress, Mermaid or any ADR tool. All are [K] items.
- The researcher did not read an awesome-git-hooks list. AG "Hook management" covers that kind.
- Type tests (for example `expectTypeOf` in Vitest) have no section in AVt. The kind is [K] only.

## For each kind, which tools are the current default in the TypeScript / Vue / Node ecosystem in 2026, and which older tools did they replace?

### Takeaway

The 2026 shift is a move to native-code tools from one vendor line: TypeScript 7 (Go), Vite 8 on Rolldown, Oxlint and Oxfmt (Rust), with Vitest set to pass Jest. The incumbents ESLint, Prettier, nvm and webpack still have the largest user counts in the State of JS 2025 data, so "current default" and "most used" are different answers.

### Cited Findings

- Type checker: TypeScript 7.0, a native Go port, became stable on July 8, 2026. Microsoft reports speedups of 8x to 12x on full builds. The beta came in April 2026 and the release candidate on June 18, 2026. — [TypeScript 7.0 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/), [InfoQ](https://infoq.com/news/2026/08/typescript-7-released/)
- TypeScript 7.0 has no full programmatic API. Microsoft says that the full API comes with TypeScript 7.1. Tools that use the old compiler API, such as webpack loaders, are affected. — [TypeScript 7.0 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)
- Bundler: Vite 8 went stable on March 12, 2026 with Rolldown integrated. Rolldown had release candidate status at that launch, and its minifier was in alpha. — [Vite 8 announcement](https://vite.dev/blog/announcing-vite8), [The Register](https://theregister.com/2026/03/16/vite_8_rolldown)
- Vite did not pass webpack as the most-used build tool in State of JS 2025. Rolldown ranks first in interest. Turbopack usage grows but its satisfaction ratio is "quite worrying". — [SoJS build tools](https://2025.stateofjs.com/en-US/libraries/build-tools/)
- Reported usage: webpack 86.4 percent, Vite 84.4 percent. — [heise](https://heise.de/-11171168); InfoQ says that Vite effectively passed webpack, with no numbers. — [InfoQ](https://www.infoq.com/news/2026/03/state-of-js-survey-2025). The official page supports heise.
- Linter: ESLint has 9,697 respondents, Biome 1,762, oxlint 123 (write-in). The survey comment is that every JavaScript developer seems to use ESLint and Prettier. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/)
- Oxlint type-aware lint became stable by July 2026. Its engine, tsgolint, depends on native TypeScript 7 and implements 59 of the 61 typescript-eslint rules. — [VoidZero, July 2026](https://voidzero.dev/posts/whats-new-jul-2026)
- Formatter: Prettier has 9,295 respondents. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/). Oxfmt reached beta in February 2026. — [VoidZero, February 2026](https://voidzero.dev/posts/whats-new-feb-2026)
- Unified toolchain: Vite+ combines Vite, Vitest, Oxlint, Oxfmt, Rolldown and tsdown in one CLI. It moved to the MIT license with its alpha release in March 2026. — [Builder.io on Vite 8 and Vite+](https://www.builder.io/blog/vite-8-vite-plus-void)
- Awesome-vite lists both vite-plugin-biome and vite-plugin-oxlint next to vite-plugin-eslint2. — [AVi](https://github.com/vitejs/awesome-vite). Awesome-vitest lists oxlint next to @vitest/eslint-plugin. — [AVt](https://github.com/porada/awesome-vitest)
- Unit tests: Jest is still the most-used test tool and its satisfaction goes down. Vitest climbs fast enough to pass Jest in the next year. — [SoJS testing](https://2025.stateofjs.com/en-US/libraries/testing/)
- A secondary blog reports Playwright satisfaction of 91 percent against 72 percent for Cypress. The official page text does not confirm these numbers. — [qaskills.sh](https://qaskills.sh/blog/state-of-js-2025-testing-frameworks-results)
- Runtime-native runners: the survey names the test runners built into Node.js, Deno and Bun as a trend. — [SoJS testing](https://2025.stateofjs.com/en-US/libraries/testing/)
- Version manager: nvm has 6,218 respondents. fnm has 319, Volta 117 and mise 77, all write-in. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/)
- Workspace tool: pnpm is "the clear leader in the monorepo category" with 3,940 respondents. Lerna has 794. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/)
- Runtime: Node.js 10,062, Bun 2,321, Deno 1,244. The survey calls the third place of Bun "a nice sign of the project's growth". — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/)
- Editor: VS Code 9,186, Cursor 2,797, WebStorm 2,238, Zed 1,387. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/)
- Replaced tools that SA marks: tslint is deprecated and SA recommends typescript-eslint. JSLint is not recommended for new projects. — [SA](https://github.com/analysis-tools-dev/static-analysis)
- ESLint import rules: AE lists import-x as a lightweight fork of eslint-plugin-import and import-next as a replacement with a new cycle detector. — [AE](https://github.com/dustinspecker/awesome-eslint)
- Vue editor support: AV lists Vue Language Tools (Volar) as the VS Code entry. — [AV](https://github.com/vuejs/awesome-vue)
- Vue component playground: AV lists Poveste as a fork of histoire with Vue 3 and Nuxt support, next to Storybook. — [AV](https://github.com/vuejs/awesome-vue)
- Mutation testing: StrykerJS is the established tool. AM and AVt now list tools on the oxc parser that run in the Vitest setup of the project (oxmutate, Mootant). — [AM](https://github.com/theofidry/awesome-mutation-testing), [AVt](https://github.com/porada/awesome-vitest)
- Library bundler: tsdown had 43 write-in mentions in the build-tools survey and is part of Vite+. tsup is in the main chart. — [SoJS build tools](https://2025.stateofjs.com/en-US/libraries/build-tools/)

Summary of defaults for this stack. The "replaced" column is [K] where no link follows.

| Kind | 2026 default for TS / Vue / Node | Challenger | Older tool it replaced |
|---|---|---|---|
| Type checker | tsc from TypeScript 7 (native), vue-tsc for `.vue` files | none | tsc from TypeScript 5 and 6 (JavaScript) |
| Bundler and dev server | Vite 8 on Rolldown | Rspack, Turbopack, Bun | webpack, Vue CLI [K], esbuild plus Rollup inside Vite [K] |
| Linter | ESLint with typescript-eslint and eslint-plugin-vue | Oxlint, Biome | tslint ([SA](https://github.com/analysis-tools-dev/static-analysis)), JSLint |
| Formatter | Prettier | Oxfmt (beta), Biome | hand style rules in ESLint [K] |
| Unit tests | Vitest | node:test, Bun test | Jest, Mocha |
| Component tests | Vue Test Utils, Vue Testing Library, Vitest Browser Mode | Storybook tests | Karma and jsdom-only tests [K] |
| Browser tests | Playwright | none | Cypress, Selenium, Puppeteer, PhantomJS [K] |
| Coverage | V8 provider in Vitest [K] | Istanbul provider | nyc |
| Mutation tests | StrykerJS with the Vitest runner | oxmutate, Mootant | none |
| Package and workspace | pnpm workspaces or npm workspaces | Bun | Lerna, Yarn 1 [K] |
| Version manager | nvm | fnm, Volta, mise | n |
| Git hooks | husky or lefthook | pre-commit | hand-written `.git/hooks` scripts [K] |
| Vue editor support | Vue Language Tools (Volar) | none | Vetur [K] |
| Scaffolding | create-vue | Nuxt starters | Vue CLI [K] |

### Inferences

- "Default" has two meanings in the 2026 data. By installed base, the defaults are ESLint, Prettier, Jest, webpack and nvm. By direction of new projects and by vendor investment, the defaults are Vite 8, Vitest, TypeScript 7 and the Oxc tools. The report must say which meaning it uses.
- Oxlint and Biome are challengers, not replacements, for a Vue project today. The cited sources show type-aware Oxlint as stable and Oxfmt as beta. The researcher found no source that confirms full support for Vue single-file component templates in Oxlint or Biome, so ESLint with eslint-plugin-vue stays the safe default.
- The missing programmatic API in TypeScript 7.0 probably affects tools that embed the compiler, such as vue-tsc, typescript-eslint and ts-morph. The Microsoft post names webpack loaders only. The other tools are an inference of the researcher.
- The appearance of a histoire fork in the Vue list suggests that histoire maintenance slowed. Storybook is the lower-risk component catalog.
- The State of JS 2025 survey collected data in late 2025. Vite 8, TypeScript 7 and stable type-aware Oxlint all shipped after it. The 2026 survey results were not available, so real December 2026 usage is probably further toward the new tools than the numbers show.

### Gaps

- State of JS 2025 does not expose percentage values for individual test and build tools in the page text. Only the heise figures for webpack and Vite are numeric.
- The researcher found no State of JS 2026 results.
- The current major versions of Vitest, ESLint, Biome, Playwright and pnpm in December 2026 were not confirmed.
- The status of Oxfmt after February 2026 and of Rolldown after the Vite 8 launch was not confirmed.
- The Oxfmt beta date, the Vite+ facts and the Oxlint rule count come from a search summary of the linked pages. The researcher did not open those three pages directly.
- The level of Vue single-file component support in Oxlint and Biome was not confirmed.
- No source in this session compares husky and lefthook by usage.

## Which kinds only pay off at a large scale and which pay off in a small repo with one developer?

### Takeaway

Tools whose value is coordination (hermetic build systems, task orchestrators with a remote cache, test selection, test sharding, flaky-test dashboards, multi-linter runners) pay only when the build or the suite is slow or the team is large. Tools that find defects in one file or one module (type checker, linter, formatter, unit and browser tests, coverage, dead-code detection, git hooks, an AI assistant) pay from the first day in a one-developer repository.

### Cited Findings

- Bazel states its target as large codebases across multiple repositories, builds with 100k+ source files, and user bases in the tens of thousands. Its features are sandboxed hermetic builds, a cache of all previous work, and support for several languages. — [Bazel intro](https://bazel.build/about/intro)
- Bazel does not appear in the State of JS 2025 monorepo tools. Rush has 74 respondents and Moon has 23, against 3,940 for pnpm. — [SoJS other tools](https://2025.stateofjs.com/en-US/other-tools/)
- Turborepo states its problem as scale: each workspace has its own tests, lint and builds, which can add up to thousands of tasks. It also says that it speeds up single-package workspaces. — [Turborepo docs](https://turborepo.dev/docs)
- Nx describes itself as a build system for monorepos. Remote cache, distributed task execution and task splitting are in Nx Cloud CI. — [Nx docs](https://nx.dev/docs/getting-started/intro)
- "Monorepos" has 19 pain-point mentions in the build-tools survey. Configuration has 329 and cognitive overload has 224. — [SoJS build tools](https://2025.stateofjs.com/en-US/libraries/build-tools/)
- Respondents use a median of 4 build tools and a mean of 4.4 test tools. — [SoJS build tools](https://2025.stateofjs.com/en-US/libraries/build-tools/), [SoJS testing](https://2025.stateofjs.com/en-US/libraries/testing/)
- Mutation testing has a known cost problem. AM lists "Practical Mutation Testing at Scale: A view from Google" (2021) and a systematic review of techniques that reduce the cost of mutation testing (2019). — [AM](https://github.com/theofidry/awesome-mutation-testing)
- Newer mutation tools limit the work to a change: @mizchi/mutator filters by Git diff, testtruth compares results before and after a Git diff, and RedMachine mutates only the lines of one git change. — [AVt](https://github.com/porada/awesome-vitest), [AM](https://github.com/theofidry/awesome-mutation-testing)
- Test selection and sharding tools state CI and suite time as their purpose: @knapsack-pro/vitest distributes tests across CI nodes, and testlanes balances shards by timing history. — [AVt](https://github.com/porada/awesome-vitest)
- "Long time to run" has 124 pain-point mentions and flakiness has 112 in the test survey. — [SoJS testing](https://2025.stateofjs.com/en-US/libraries/testing/)
- Flaky-test tools in the lists are mostly dashboards and quarantine services for CI runs (Mergify, Flakiness.io, kinora, Piwi, TestDino). vitest-flaky is the local exception. It varies timers and test order. — [AVt](https://github.com/porada/awesome-vitest), [AP](https://github.com/mxschmitt/awesome-playwright)
- Multi-linter runners target many languages and many repositories: Mega-Linter bundles 70+ linters, and Trunk runs linters "across repos". — [SA](https://github.com/analysis-tools-dev/static-analysis)
- Knip targets any JavaScript or TypeScript project and has plug-ins for Vite, Vitest and ESLint. — [Knip](https://knip.dev/)
- vite-plugin-checker runs TypeScript and vue-tsc in worker threads in the dev server, which gives type errors in the edit loop of one developer. — [AVi](https://github.com/vitejs/awesome-vite)

### Inferences

Classification by the researcher. It rests on the cited target statements above and on [K] judgment.

| Pays in a small repo, one developer | Pays from a few packages or a slow suite | Pays only at large scale |
|---|---|---|
| Editor with language server | Task orchestrator with local cache (Turborepo, Nx) | Hermetic build system (Bazel, Buck2, Pants) |
| Type checker, linter, formatter | Architecture-rule tools | Remote cache and distributed task execution |
| Unit, component and browser tests | Dependency-graph tools | Test sharding and test-impact selection |
| Coverage | Contract tests (two or more deployable units) | Flaky-test quarantine services and dashboards |
| Dead-code detection (Knip) | Visual regression services | Multi-linter runners across repositories |
| Git hooks and commit-message checks | Mutation testing on a full codebase | Code-quality platforms with trend views (CodeScene, SonarQube Server) |
| Property-based tests for pure logic | Load tests | Multi-repository tools |
| Accessibility checks (axe) in existing tests | Component catalog (Storybook) | |
| Mutation testing limited to a diff or one module | Codemods (when one change repeats in many files) | |
| Framework devtools, bundle analyzer, Lighthouse | Complexity metrics | |
| AI assistant, agent harness, MCP servers, agent skills | Prompt and LLM eval tools (when the product calls a model) | |

- The rule behind the table: a tool pays at small scale when its cost is one config file and its output is a defect in the code. A tool pays only at large scale when its output is saved machine time or saved coordination between people, because a small repository has little of both to save.
- Bazel is a poor fit for a pure JavaScript web application of small size. Its stated strengths are several languages and 100k+ source files, and the JavaScript survey does not list it at all.
- Turborepo and Nx are the middle step. A repository with three or four workspace packages (for example domain, server, frontend, e2e) gets ordered tasks and a local cache from them, but npm or pnpm workspaces plus `package.json` scripts already cover the order when a full run takes only minutes.
- With one developer and no CI, the hook manager is the only automatic gate. This raises the value of git hooks, of a fast linter and of diff-scoped tests on the developer machine above their value in a team that has CI.
- AI tools invert the usual scale rule. An agent harness gives the largest relative gain to one developer, and agent-facing reporters, skills and checkers for AI-generated code become inner-loop tools for that developer.

### Gaps

- The researcher found no source that gives a size threshold (packages, files, build minutes or developers) at which Turborepo, Nx or Bazel starts to pay. The table is judgment.
- The researcher did not read the Google mutation-testing paper itself. The notes cite only its presence in AM.
- No source in this session measures the cost of mutation testing with StrykerJS on a Vitest project.
- No source in this session compares the cost and benefit of Storybook or visual regression for a one-developer project.
