# Linters and static analysis tools as fast feedback for AI coding agents in a TypeScript + Vue 3 + Node project (state: December 2026)

Research date: 2026-12-16. Each claim below comes from a page that the researcher fetched, unless the bullet says "search summary only". A "search summary only" claim is not confirmed from the primary page.

## 1. What is the 2026 state of type-aware linting (typescript-eslint with `projectService`, Oxlint with tsgolint, Biome)? Which is production ready, and how fast is each?

### Takeaway
typescript-eslint v8 with `projectService: true` is the reference rule set and the lowest-risk addition for a TypeScript 5.9 project on ESLint 10. Oxlint type-aware linting became stable in July 2026 and its vendor reports a 12x to 18x speed gain, but it is built on TypeScript 7 and does not lint Vue templates. Biome type-aware rules are mostly in the nursery group.

### Cited Findings

**typescript-eslint (typed linting, `projectService`)**
- The latest release is v8.76.0, dated 14 December 2026. No v9 major release shows on the releases page. — [typescript-eslint releases](https://github.com/typescript-eslint/typescript-eslint/releases)
- The documented flat config adds `tseslint.configs.recommendedTypeChecked` after `tseslint.configs.recommended` and sets `languageOptions.parserOptions.projectService: true`. The strict variant uses `tseslint.configs.strictTypeChecked` and `tseslint.configs.stylisticTypeChecked`. — [typescript-eslint typed linting docs, v8.76.0](https://typescript-eslint.io/getting-started/typed-linting/)
- `projectService` tells the parser to ask the TypeScript type-check service for the type information of each source file. The docs call it the recommended option. — [typescript-eslint typed linting docs](https://typescript-eslint.io/getting-started/typed-linting/)
- The docs give no benchmark. They say that typed rules are "slower than traditional lint rules but are much more powerful", and that the TypeScript build step takes "a few seconds or less" for small projects. The docs strongly recommend typed linting. — [typescript-eslint typed linting docs](https://typescript-eslint.io/getting-started/typed-linting/)
- `parserOptions.projectService` became stable in typescript-eslint v8 (older fact, blog post dated 29 May 2025). — [typescript-eslint blog index](https://typescript-eslint.io/blog/)
- v8.73.0 added `projectService.EXPERIMENTAL_backend` for the TypeScript 7.1 native parser over IPC. v8.76.0 added a `runExternalCode` option for tsgo and added `tsrs` as an experimental native backend. — [typescript-eslint releases](https://github.com/typescript-eslint/typescript-eslint/releases)
- v8.72.1 changed the project service to use one Program per tsconfig in single-run mode. The release notes do not label this as a speed change. — [typescript-eslint releases](https://github.com/typescript-eslint/typescript-eslint/releases)
- The only 2026 blog posts are "Revamping the `ban-types` rule" (5 January 2026) and "Tips For Increasing Lint Rule Test Coverage" (5 October 2026). Neither post covers TypeScript 7, tsgo or speed. — [typescript-eslint blog index](https://typescript-eslint.io/blog/)
- ESLint itself is at v10.17.0, released 11 December 2026. — [ESLint blog](https://eslint.org/blog/)
- A practitioner course (page modified 2026-12-08) names these typed rules for agent-edited code: `no-floating-promises`, `no-misused-promises`, `no-unsafe-assignment`, `no-unsafe-type-assertion`, `switch-exhaustiveness-check`, together with `no-explicit-any`, `no-non-null-assertion` and `ban-ts-comment`. It also names the compiler options `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` and `noImplicitReturns`, added one at a time. — [Steve Kinney, "Lint rules for agent-edited code"](https://stevekinney.com/courses/agentic-engineering-playbook/lint-rules-for-agent-edited-code)

**Oxlint type-aware linting (tsgolint)**
- The Oxc team released tsgolint v7 as the stable type-aware engine for Oxlint. The post URL carries the date 2026-07-22. The page body prints no date. — [Oxc blog, "Type-Aware Linting Stable"](https://oxc.rs/blog/2026-07-22-type-aware-linting-stable)
- tsgolint v7 supports 59 of the 61 type-aware rules of typescript-eslint. The alpha (December 2025) shipped 43. — [Oxc blog](https://oxc.rs/blog/2026-07-22-type-aware-linting-stable)
- The current docs page gives a different count: 60 of 62 rules. It also names a second backend, `tsrs`, a Rust port based on TypeScript 7.1. — [Oxlint type-aware docs](https://oxc.rs/docs/guide/usage/linter/type-aware)
- Vendor benchmark on an Apple M4 Pro with 12 cores, ESLint + typescript-eslint against tsgolint: microsoft/vscode 83.2 s against 6.96 s (12x), microsoft/typescript 27.2 s against 1.94 s (14x), typeorm 13.2 s against 0.75 s (18x), vuejs/core 12.3 s against 0.95 s (13x). — [Oxc blog](https://oxc.rs/blog/2026-07-22-type-aware-linting-stable)
- Install and run: `pnpm add -D oxlint oxlint-tsgolint@7`, then `oxlint --type-aware`. `oxlint --type-aware --type-check` reports TypeScript compiler errors and lint diagnostics from the same program. — [Oxc blog](https://oxc.rs/blog/2026-07-22-type-aware-linting-stable)
- The version scheme encodes the compiler version: `v7.0.2000` is tsgolint patch 0 for TypeScript v7.0.2. — [Oxc blog](https://oxc.rs/blog/2026-07-22-type-aware-linting-stable)
- The docs say that a separate TypeScript install is not necessary. Some legacy tsconfig options such as `baseUrl` are not supported. Options that TypeScript 6.0 deprecated or TypeScript 7.0 removed must be migrated first. — [Oxlint type-aware docs](https://oxc.rs/docs/guide/usage/linter/type-aware)
- InfoQ (September 2026) states that type-aware linting "requires TypeScript 7.0 or later". It also reports a user issue (#1044) where an autofix removed a type assertion that `tsc` required. — [InfoQ, tsgolint](https://www.infoq.com/news/2026/09/tsgolint-oxlint-typescript)
- ESLint users can convert a config with `npx @oxlint/migrate --type-aware`. — [InfoQ, tsgolint](https://www.infoq.com/news/2026/09/tsgolint-oxlint-typescript)
- Known limits in the docs: very large codebases can use much memory, and `--type-check` reports only for files that Oxlint lints. — [Oxlint type-aware docs](https://oxc.rs/docs/guide/usage/linter/type-aware)
- The Oxc compatibility page says "No template linting yet" for Vue. — [Oxc compatibility](https://oxc.rs/compatibility)
- Search summary only: the Oxlint guide says that framework files are linted by their `<script>` blocks only. A third-party package `oxlint-vue` (0.3.2) claims to lint `<template>` expressions. The March 2026 alpha post for JS plugins names out-of-memory errors on Windows as a known issue and recommends WSL. — [Oxc JS plugins alpha post, not fetched](https://oxc.rs/blog/2026-03-11-oxlint-js-plugins-alpha); [oxlint-vue on Socket, not fetched](https://socket.dev/npm/package/oxlint-vue)

**Biome type-aware rules**
- Biome v2.6 was announced on 15 October 2026. Biome v2.5 (5 June 2026) passed 500 lint rules and reported that `lint` and `check` are about 13% faster. — [Biome blog index](https://biomejs.dev/blog/); [Biome v2.5 post](https://biomejs.dev/blog/biome-v2-5/)
- The `types` domain enables the project scanner and the inference engine. The docs warn that the scan phase "will have a performance impact". — [Biome linter domains](https://biomejs.dev/linter/domains/)
- Most rules in the `types` domain are nursery rules. The nursery list includes `noFloatingPromises`, `noMisusedPromises`, `useAwaitThenable`, `noUnsafeMemberAccess`, `noUnsafeReturn`, `useStrictBooleanExpressions`, `useNullishCoalescing` and `useExhaustiveSwitchCases`. The non-nursery rules include `noUnnecessaryConditions`, `useArrayFind`, `useConsistentEnumValueType` and `useArraySortCompare`. — [Biome linter domains](https://biomejs.dev/linter/domains/)
- Biome v2 generates its own types without the TypeScript compiler. One analysis estimates that `noFloatingPromises` in Biome catches about 75% of the cases that typescript-eslint catches. Biome discusses whether to adopt typescript-go. — [InfoQ, tsgolint](https://www.infoq.com/news/2026/09/tsgolint-oxlint-typescript)
- Biome has a `vue` domain that turns on when `vue` >= 3.0.0 is a dependency. Its recommended rules include `noVueDuplicateKeys`, `noVueReservedKeys`, `useVueNextTickPromise` and a series of `useVueValid*` template directive checks. Most Vue rules are nursery rules. — [Biome linter domains](https://biomejs.dev/linter/domains/)
- Biome v2.5 added code fixes for GritQL plugins. Biome v2.6 added JavaScript plugins as a developer preview. — [Biome v2.5 post](https://biomejs.dev/blog/biome-v2-5/); [Biome blog index](https://biomejs.dev/blog/)
- Search summary only: Biome v2.5.5 (July 2026) made type-aware rules suppress a diagnostic when type information is incomplete, and fixed a panic in `noFloatingPromises`. — [Biome changelog, not fetched](https://biomejs.dev/internals/changelog/)

### Inferences
- For this project, the smallest change is to add `recommendedTypeChecked` and `projectService: true` to the ESLint 10 config that exists. The sonarjs, unicorn and custom plugins stay in place. No second linter is necessary.
- Oxlint type-aware linting is stable by its vendor's label, but two facts make it a second step and not a first step here: it follows TypeScript 7 semantics while the project is on TypeScript 5.9, and it has no Vue template linting.
- Biome type-aware rules are not production ready for promise defects. The two key rules are in the nursery group, and a secondary source reports a detection gap against typescript-eslint.
- The experimental tsgo and tsrs backends in typescript-eslint v8.73 to v8.76 suggest that typed ESLint will get faster without a tool change. No release date for a stable backend was found.

### Gaps
- No source gives a speed number for typescript-eslint `projectService` on Windows, or for any of the three tools on Windows 11.
- No primary page states the Windows support status of `oxlint-tsgolint`. The Windows memory problem comes from a search summary of a March 2026 post.
- No primary page confirms that `oxlint --type-aware` works on a project that installs TypeScript 5.9. The docs and InfoQ differ in emphasis ("no separate install" against "requires TypeScript 7.0 or later").
- The rule counts differ between the Oxc blog (59 of 61) and the Oxc docs (60 of 62). The docs page is likely newer, but it prints no date.
- No independent benchmark of tsgolint was found. All numbers come from the Oxc team.
- No published account ties type-aware lint rules to a measured gain for coding agents.

## 2. Which ESLint plugins fill the gaps in the inventory (eslint-plugin-vue, @vitest/eslint-plugin, eslint-plugin-playwright, eslint-plugin-n, eslint-plugin-regexp, eslint-plugin-boundaries)? What does each catch?

### Takeaway
Five maintained plugins cover the five gaps: Vue templates and reactivity, Vitest test defects, Playwright flake patterns, Node and CommonJS import defects, and regular expression defects. Only eslint-plugin-vue shows type-aware behavior, and only one Vitest rule needs type information.

### Cited Findings

**eslint-plugin-vue** (the project has `vue-eslint-parser` but not this plugin)
- The latest release is v10.13.0, published 30 November (the page shows no year for this entry; v10.8.0 is dated February 2026). — [eslint-plugin-vue releases](https://github.com/vuejs/eslint-plugin-vue/releases)
- v10.8.0 (14 February) added ESLint v10 as an allowed peer dependency. v10.13.0 requires `vue-eslint-parser` ^10.4.2. — [eslint-plugin-vue releases](https://github.com/vuejs/eslint-plugin-vue/releases)
- New rules in 2026: `vue/prefer-v-model`, `vue/prefer-single-event-payload` (v10.9.0), `vue/no-shadow-native-events` (v10.11.0), `vue/no-content-outside-block`, `vue/no-define-model-default`, `vue/no-props-shadow` (v10.12.0), `vue/no-deprecated-html-elements` (v10.13.0). — [eslint-plugin-vue releases](https://github.com/vuejs/eslint-plugin-vue/releases)
- Type-aware behavior: since v10.12.0, `vue/no-ref-as-operand` and `vue/no-ref-object-reactivity-loss` detect refs through type information, for example refs that a composable returns. — [eslint-plugin-vue releases](https://github.com/vuejs/eslint-plugin-vue/releases)

**@vitest/eslint-plugin**
- The plugin has 82 rules. The `recommended` preset has 17 rules. The latest plugin version needs ESLint v9.0.0 or higher. — [eslint-plugin-vitest README](https://github.com/vitest-dev/eslint-plugin-vitest)
- The recommended rules catch tests with no assertion (`expect-expect`), focused and disabled tests (`no-focused-tests`, `no-disabled-tests`), assertions inside conditionals (`no-conditional-expect`), duplicate titles (`no-identical-title`), invalid `expect` use (`valid-expect`, `valid-expect-in-promise`), `expect` outside a test (`no-standalone-expect`), commented-out tests (`no-commented-out-tests`) and imports of `node:test` (`no-import-node-test`). — [eslint-plugin-vitest README](https://github.com/vitest-dev/eslint-plugin-vitest)
- Only `unbound-method` needs type information. — [eslint-plugin-vitest README](https://github.com/vitest-dev/eslint-plugin-vitest)

**eslint-plugin-playwright**
- The plugin lists 67 rules. 37 rules are in the recommended config. Flat config use is `playwright.configs['flat/recommended']`. — [eslint-plugin-playwright README](https://github.com/mskelton/eslint-plugin-playwright)
- The recommended rules catch Playwright calls with no `await` (`missing-playwright-await`, auto-fix), fixed sleeps (`no-wait-for-timeout`), forced actions (`no-force-option`), `networkidle` waits (`no-networkidle`), left-over `page.pause()` (`no-page-pause`), `.only` and `.skip` (`no-focused-test`, `no-skipped-test`), conditional logic in tests (`no-conditional-in-test`), assertions that can never fail (`no-unnecessary-assertions`), locators that are never used (`no-unused-locators`) and non-web-first assertions (`prefer-web-first-assertions`, auto-fix). — [eslint-plugin-playwright README](https://github.com/mskelton/eslint-plugin-playwright)

**eslint-plugin-n** (Node and CommonJS)
- The 18.x line is actively maintained. It needs ESLint >= 8.57.1 and Node `^20.19.0 || ^22.13.0 || >=24.0.0`. — [eslint-plugin-n README](https://github.com/eslint-community/eslint-plugin-n)
- The `recommended-script` preset treats all files as CommonJS. The `recommended` preset picks CommonJS or ESM from `"type"` in package.json. A `mixed-esm-and-cjs` preset exists for flat config. — [eslint-plugin-n README](https://github.com/eslint-community/eslint-plugin-n)
- The recommended rules catch `require()` of a module that does not exist (`no-missing-require`), `require()` of a module that package.json does not declare (`no-extraneous-require`), Node built-in APIs that the target version does not support (`no-unsupported-features/node-builtins`), deprecated APIs (`no-deprecated-api`) and `process.exit()` (`no-process-exit`). The rules `handle-callback-err`, `no-callback-literal`, `no-sync` and `prefer-promises/fs` are available outside the preset. — [eslint-plugin-n README](https://github.com/eslint-community/eslint-plugin-n)

**eslint-plugin-regexp**
- The plugin has 80 rules and needs ESLint v9.38.0 or above. — [eslint-plugin-regexp README](https://github.com/ota-meshi/eslint-plugin-regexp)
- The recommended rules catch exponential or polynomial backtracking (`no-super-linear-backtracking`, auto-fix), duplicate alternatives (`no-dupe-disjunctions`), empty alternatives (`no-empty-alternative`), useless backreferences (`no-useless-backreference`), misleading capture groups (`no-misleading-capturing-group`) and elements that contradict an assertion (`no-contradiction-with-assertion`). — [eslint-plugin-regexp README](https://github.com/ota-meshi/eslint-plugin-regexp)

**eslint-plugin-boundaries**: see question 3.

**Practitioner use of these rules for agents**
- A course on agent-edited code (page modified 2026-12-08) names `vitest/no-focused-tests`, `vitest/no-disabled-tests`, `vitest/expect-expect`, `playwright/no-focused-test`, `playwright/no-skipped-test`, `playwright/prefer-web-first-assertions`, `playwright/no-wait-for-timeout` and `playwright/no-force-option`. It also recommends `reportUnusedDisableDirectives` and `noInlineConfig` so that an agent cannot silence a rule inline. — [Steve Kinney, "Lint rules for agent-edited code"](https://stevekinney.com/courses/agentic-engineering-playbook/lint-rules-for-agent-edited-code)

### Inferences
- eslint-plugin-vue is the largest single gap. The project already parses `.vue` files but applies no Vue rules to templates.
- The Vitest and Playwright presets overlap with the private test-shape plugin. A check for duplicate rules is necessary before the presets go in.
- `no-focused-tests`, `no-disabled-tests`, `no-wait-for-timeout` and `no-force-option` target the shortcuts that an agent takes to make a red suite green. That makes them a strong fit for a project with no CI.
- All five plugins are plain ESLint plugins, so they run on Windows through the ESLint process that exists. No source states this directly.

### Gaps
- The READMEs for @vitest/eslint-plugin, eslint-plugin-playwright, eslint-plugin-n and eslint-plugin-regexp showed no version number and no release date. The latest versions are not confirmed.
- The @vitest/eslint-plugin README states no supported Vitest version, so Vitest 4 support is not confirmed.
- The eslint-plugin-playwright README states no supported ESLint version, so ESLint 10 support is not confirmed. The same is true for @vitest/eslint-plugin (">= 9" only) and eslint-plugin-regexp (">= 9.38").
- No published account measures the effect of any of these plugins on agent output.

## 3. Which tools find dead code, unused exports and unused dependencies, and which enforce architecture or dependency rules? What is their 2026 state?

### Takeaway
Knip is the active tool for unused files, exports and dependencies: it is at 6.56.2 with releases every few days, and it has Vite, Vitest and Playwright plugins plus JSON output. dependency-cruiser and eslint-plugin-boundaries both enforce architecture rules with custom messages, and dependency-cruiser has the best-documented use as an agent sensor.

### Cited Findings

**Knip**
- The latest release is 6.56.2, released 16 December (the page shows no year). Five releases shipped between 8 and 16 December. — [Knip releases](https://github.com/webpro-nl/knip/releases)
- Knip "finds and fixes unused dependencies, exports and files" and ships more than 200 plugins. — [knip.dev](https://knip.dev/)
- Issue types: `files`, `dependencies`, `unlisted`, `binaries`, `unresolved`, `exports`, `nsExports`, `types`, `nsTypes`, `enumMembers`, `namespaceMembers`, `duplicates`, `catalog`, `catalogReferences`. A `--cycles` shortcut reports circular dependencies. — [Knip CLI reference](https://knip.dev/reference/cli)
- Reporters: `symbols` (default), `compact`, `codeowners`, `json`, `codeclimate`, `markdown`, `disclosure`, `github-actions`, `sarif`. — [Knip CLI reference](https://knip.dev/reference/cli)
- `--fix` applies fixes, `--fix-type` limits them, `--allow-remove-files` lets the fix delete files, and `--format` runs the local formatter on the changed files. — [Knip CLI reference](https://knip.dev/reference/cli)
- `--production` checks only production source files. `--cache` makes consecutive runs "10-40% faster". `--watch` updates issues as files change. — [Knip CLI reference](https://knip.dev/reference/cli)
- Recent releases changed the Vite, Vitest and Playwright plugins (for example Playwright `testMatch` and `webServer`, Vitest inline projects). Release 6.50.0 and 6.51.1 include Windows path fixes. — [Knip releases](https://github.com/webpro-nl/knip/releases)
- A Knip MCP server exists. The CLI reference mentions it only in passing, and a user quote on the home page says that the MCP server can create the config file. — [Knip CLI reference](https://knip.dev/reference/cli); [knip.dev](https://knip.dev/)
- The ESLint project added Knip to its own repositories in early 2026 (search summary only). — [eslint/css PR 371, not fetched](https://github.com/eslint/css/pull/371)

**dependency-cruiser**
- It validates circular dependencies, orphans, dependencies that are missing from package.json, and production code that relies on dev dependencies. It also runs custom `forbidden` rules. — [dependency-cruiser README](https://github.com/sverweij/dependency-cruiser)
- It supports JavaScript and TypeScript, the ES6, CommonJS and AMD module systems, and Vue through a documented extension. — [dependency-cruiser README](https://github.com/sverweij/dependency-cruiser)
- Output formats include an ESLint-like text format (`err`), `json`, `dot`, `mermaid`, `csv` and `html`. Each rule can carry a `comment` field. — [dependency-cruiser README](https://github.com/sverweij/dependency-cruiser)
- The repository holds an `AGENTS.md` file. Its contents were not read. — [dependency-cruiser README](https://github.com/sverweij/dependency-cruiser)
- Birgitta Böckeler (Thoughtworks, 27 May 2026) ran dependency-cruiser as an in-session sensor for Cursor, Claude Code and OpenCode on a TypeScript, Next.js and React codebase. The agent wrote the layer rules with her. The agent broke the rules a few times and then corrected itself. She expanded the messages to recap the layer rules. — [martinfowler.com, "Maintainability sensors for coding agents"](https://martinfowler.com/articles/sensors-for-coding-agents.html)

**eslint-plugin-boundaries**
- The main rule is `boundaries/dependencies`, configured with `default` and `policies`. Each policy uses `from`, `allow` or `disallow` with element type, file category, module origin and dependency kind. — [eslint-plugin-boundaries README](https://github.com/javierbrea/eslint-plugin-boundaries)
- A policy takes a `message` string with templates such as `{{ from.element.types.[0] }}`. — [eslint-plugin-boundaries README](https://github.com/javierbrea/eslint-plugin-boundaries)
- The repository now ships five packages (`eslint-plugin-boundaries`, `@boundaries/elements`, `@boundaries/config`, `@boundaries/policies`, `@boundaries/analysis`) and holds `.agents/`, `.claude/`, `AGENTS.md` and `CLAUDE.md`. It has about 1.0k stars. — [eslint-plugin-boundaries README](https://github.com/javierbrea/eslint-plugin-boundaries)

**Other options named by practitioners**
- `no-restricted-imports` scoped to a directory is the zero-dependency option. It checks static imports only. — [Steve Kinney, "Lint rules for agent-edited code"](https://stevekinney.com/courses/agentic-engineering-playbook/lint-rules-for-agent-edited-code)
- The same course warns that Knip reports need care for framework entry points and dynamic modules. — [Steve Kinney, "Lint rules for agent-edited code"](https://stevekinney.com/courses/agentic-engineering-playbook/lint-rules-for-agent-edited-code)
- OpenAI enforced a fixed layer order (Types, Config, Repo, Service, Runtime, UI) with custom linters and structural tests on a codebase of about 1 million lines that Codex wrote (11 February 2026). — [OpenAI, "Harness engineering"](https://openai.com/index/harness-engineering/)
- A user post quoted on knip.dev advises a Knip install over a request to an AI agent to find dead code. — [knip.dev](https://knip.dev/)

### Inferences
- Knip fits this project directly: it has plugins for Vite, Vitest and Playwright, JSON output for an agent, and recent Windows fixes.
- The domain folder builds into `server/src/dist` and the frontend builds into `server/public`. Knip will need entry and ignore settings for the committed build output, or it will report false positives.
- For the domain, server and frontend split, one tool is enough. eslint-plugin-boundaries reports inside the ESLint run that the agent already reads. dependency-cruiser is a separate command but also finds cycles and orphans and understands CommonJS and Vue.
- The existing ESLint core rule `no-restricted-imports` can enforce the first boundary (for example "frontend never imports server") with no new dependency.

### Gaps
- The README pages for dependency-cruiser and eslint-plugin-boundaries showed no version or release date. Their latest versions and ESLint 10 support are not confirmed.
- Vue and Playwright do not appear in the plugin examples on the Knip home page. Playwright plugin work appears in the release notes. A Knip Vue plugin is not confirmed.
- CommonJS support in Knip is not stated on the pages that were read.
- No official Knip page for agents was found. The MCP server is confirmed only by a passing mention and a user quote.
- No speed numbers were found for Knip or dependency-cruiser.
- Other dead-code tools (for example ts-prune, unimported, tsr) were not researched in this pass.

## 4. Are there linters or rule sets built for agent-written code, or that write error messages for agents? Who documents this, and with what result?

### Takeaway
The practice is well documented in 2026 by OpenAI, Thoughtworks (on martinfowler.com), Factory and several practitioners: write custom rules, set them to error, and put the fix instruction in the message. No source gives a controlled measurement. The evidence is field reports.

### Cited Findings
- OpenAI (Ryan Lopopolo, 11 February 2026): the team enforces architecture and style with custom linters that Codex wrote. The linters enforce structured logging, naming conventions for schemas and types, file size limits and reliability requirements. The error messages carry remediation instructions that go into the agent context. — [OpenAI, "Harness engineering"](https://openai.com/index/harness-engineering/)
- The same post reports about 1 million lines of code, about 1,500 merged pull requests in five months, and a team that grew from three to seven engineers. Before the cleanup was automated, the team spent each Friday on "AI slop". — [OpenAI, "Harness engineering"](https://openai.com/index/harness-engineering/)
- Birgitta Böckeler (27 May 2026): the in-session sensors were the type checker, ESLint, Semgrep, dependency-cruiser, tests with coverage, incremental Stryker mutation tests and GitLeaks. A custom ESLint formatter added self-correction guidance. — [martinfowler.com, "Maintainability sensors for coding agents"](https://martinfowler.com/articles/sensors-for-coding-agents.html)
- Result in that report: with a custom message, the agent proposed a refactor. Where guidance was missing (cyclomatic complexity), the agent raised the threshold instead. — [martinfowler.com](https://martinfowler.com/articles/sensors-for-coding-agents.html)
- Limits in that report: an instruction in AGENTS.md to run the sensors was unreliable, and the author had to prompt the agent many times. Some ESLint rules flagged irrelevant issues. `max-lines` and `max-lines-per-function` together pushed complexity into React prop chains. The author warns of a "false sense of security". — [martinfowler.com](https://martinfowler.com/articles/sensors-for-coding-agents.html)
- That report also notes that `max-params`-style, file length, function length and cyclomatic complexity limits were not in the default ESLint preset and had to be configured. — [martinfowler.com](https://martinfowler.com/articles/sensors-for-coding-agents.html)
- Factory (Alvin Sng, 5 September 2025, older): rule categories for agents are grep-ability, glob-ability, architectural boundaries, security and privacy, testability, observability and documentation signals. The cycle is observe drift, codify a rule, run it across the repo, fix with agents, then enforce. New rules start as warnings. The post gives no metrics. — [Factory, "Using linters to direct agents"](https://factory.com/using-linters-to-direct-agents)
- Steve Kinney (page modified 2026-12-08): a message must name the file, the line, the rule and a concrete repair, and must point to a place that the project contains. Check each message with a failing edit and its passing repair. Start with warnings for readability budgets and errors for correctness. — [Steve Kinney, "Lint rules for agent-edited code"](https://stevekinney.com/courses/agentic-engineering-playbook/lint-rules-for-agent-edited-code)
- The same page lists rules against agent habits: `check-file/filename-blocklist` blocks copy-like file names such as `-2.tsx`, and size limits use `max-lines`, `max-lines-per-function`, `complexity`, `max-depth`, `max-params` and `sonarjs/cognitive-complexity`. — [Steve Kinney](https://stevekinney.com/courses/agentic-engineering-playbook/lint-rules-for-agent-edited-code)
- The same page lists changes that need human review even when lint passes: deleted assertions, changed fixture expectations, higher retry limits, and edits to the checks themselves. — [Steve Kinney](https://stevekinney.com/courses/agentic-engineering-playbook/lint-rules-for-agent-edited-code)
- Roman Dubinin (posted 27 March, year not shown): set custom rules to `severity="error"` because an agent treats a warning as a suggestion. Messages give the direct fix and end with a directive to load a named skill. A failure seen twice becomes a lint rule. He uses Biome with GritQL rules. The post gives no numbers. — [dev.to, "The best agent prompt is a lint error"](https://dev.to/romanonthego/the-best-agent-prompt-is-a-lint-error-3kim)
- "anti-slop" by Dillon Mulroy is a set of custom Oxlint rules made for agent-written TypeScript. A team vendors it into its repository. Rules include `no-chained-type-assertions` (bans `as unknown as Type`), `no-unknown-returns`, `no-unknown-parameters`, `no-known-value-widening`, `require-safety-comment-for-type-assertion` and `no-module-mocking`. The article (updated 24 August 2026) reports no measured result. — [Better Stack, "Anti-Slop: Oxlint Rules"](https://betterstack.com/community/guides/ai/anti-slop-oxlint/)
- Böckeler mentions a third-party ESLint plugin from Factory. She does not say that she used it. — [martinfowler.com](https://martinfowler.com/articles/sensors-for-coding-agents.html)
- Search summary only: other named projects are `agentlint` (a Claude Code guardrail where ERROR rules block an action and WARNING rules add advice) and a "harness-copilot" linter template. — [agentlint listing, not fetched](https://awesome.ecosyste.ms/projects/github.com%2Fmauhpr%2Fagentlint)

### Inferences
- The project already has the right base: a private ESLint plugin. The published practice says to add fix instructions to each message of that plugin and to keep each rule at error level.
- The project rule "never fix linter warnings" matches the practitioner view that an agent ignores warnings. Any rule that must change agent behavior must therefore be an error.
- The Böckeler report supports a hook over a written instruction: a request in AGENTS.md to run the checks was unreliable. A hook after an edit or before a commit removes that dependency. Her report proposes hooks but does not confirm their use.
- Opposing size rules can make code worse. Add one size rule at a time and read the result.

### Gaps
- No controlled study or benchmark compares agent output with and without lint guardrails. Every source is a field report.
- The posts by Geoffrey Huntley (ghuntley.com), Armin Ronacher (lucumr.pocoo.org), Simon Willison and the Anthropic engineering blog were not fetched in this pass. Their positions are not recorded here.
- The Factory ESLint plugin was not found or read. Its name, rules and state are not confirmed.
- No source describes a Claude Code hook configuration for lint. The agent-specific wiring is not confirmed from a fetched page.

## 5. Which tools check a plain CommonJS JavaScript server without a rewrite?

### Takeaway
The TypeScript compiler checks CommonJS `.js` files directly and reads types from JSDoc comments, so the server needs no rewrite. eslint-plugin-n (`recommended-script`), dependency-cruiser and typed ESLint on `.js` files add checks on top.

### Cited Findings
- TypeScript understands the CommonJS format in `.js` files. It treats a `require` call as an import and an assignment to `exports` or `module.exports` as an export. (Page last updated 14 December 2026.) — [TypeScript handbook, "Type Checking JavaScript Files"](https://www.typescriptlang.org/docs/handbook/type-checking-javascript-files.html)
- JSDoc annotations such as `/** @type {number | undefined} */` and `@param {string} [somebody]` give types to JavaScript with no file conversion. — [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/type-checking-javascript-files.html)
- The check is looser in `.js` files: object literals are open-ended, parameters are optional by default, `null`, `undefined` and `[]` initializers become `any` or `any[]`, and unspecified generic parameters default to `any`. — [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/type-checking-javascript-files.html)
- The typescript-eslint typed config example targets `files: ['**/*.{js,ts}']`, so typed rules can run on `.js` files. — [typescript-eslint typed linting docs](https://typescript-eslint.io/getting-started/typed-linting/)
- eslint-plugin-n has a `recommended-script` preset that treats all files as CommonJS. It catches a `require()` of a missing or undeclared module and unsupported Node built-ins. — [eslint-plugin-n README](https://github.com/eslint-community/eslint-plugin-n)
- dependency-cruiser supports the CommonJS module system. — [dependency-cruiser README](https://github.com/sverweij/dependency-cruiser)
- `oxlint --type-aware --type-check` reports compiler errors with lint diagnostics, but only for files that Oxlint lints. — [Oxlint type-aware docs](https://oxc.rs/docs/guide/usage/linter/type-aware)

### Inferences
- The cheapest first step for the server is a `tsconfig.json` with `allowJs`, `checkJs` and `noEmit`, run with the installed TypeScript 5.9. It adds no dependency.
- The `any` defaults in `.js` checks mean that `checkJs` alone finds wrong names, wrong argument counts and wrong imports, but few type errors. JSDoc types on the module boundaries raise the value.
- The server has no lint script today. eslint-plugin-n `recommended-script` is the lowest-cost lint addition for it.

### Gaps
- The fetched handbook page does not name `// @ts-check`, `checkJs` or `allowJs`. It links to a separate intro page ("JS Projects Utilizing TypeScript") that was not fetched. Those option names come from the researcher's knowledge, not from a fetched page.
- The typed linting page does not cover `allowDefaultProject` or `disableTypeChecked` for JavaScript files.
- No account of `checkJs` as a feedback signal for coding agents was found.

## 6. What do practitioners say about formatter choice (Prettier, Biome, oxfmt, dprint) for agent-written code?

### Takeaway
No source in this pass argues for one formatter over another for agent-written code. Practitioners treat any formatter as a base layer. The facts that exist are vendor facts: Oxfmt reached beta in February 2026 with Prettier conformance and Vue support, and Biome v2.6 shipped in October 2026.

### Cited Findings
- Oxfmt reached beta (URL date 2026-02-24). It passes 100% of the Prettier conformance tests for JavaScript and TypeScript. — [Oxc blog, "Oxfmt Beta"](https://oxc.rs/blog/2026-02-24-oxfmt-beta)
- Vendor benchmark: on a first run with no cache, Oxfmt is more than 30x faster than Prettier and 3x faster than Biome. — [Oxc blog, "Oxfmt Beta"](https://oxc.rs/blog/2026-02-24-oxfmt-beta)
- Oxfmt lists Vue among its supported file types, with JavaScript, TypeScript, JSON, YAML, TOML, HTML, CSS, SCSS, Less, Markdown and others. It has built-in import sort and `package.json` field sort. — [Oxc blog, "Oxfmt Beta"](https://oxc.rs/blog/2026-02-24-oxfmt-beta)
- Oxfmt does not support Prettier plugins yet. Migration commands are `oxfmt --migrate prettier` and `oxfmt --migrate biome`. The post includes an "AI Migration Prompt" for coding assistants. — [Oxc blog, "Oxfmt Beta"](https://oxc.rs/blog/2026-02-24-oxfmt-beta)
- Named Oxfmt adopters include vuejs/core, vercel/turborepo and getsentry/sentry-javascript. — [Oxc blog, "Oxfmt Beta"](https://oxc.rs/blog/2026-02-24-oxfmt-beta)
- Biome v2.6 (15 October 2026) is the latest Biome release that the blog describes. Biome v2.4 (10 February 2026) reported "significantly improved support for Vue, Svelte, and Astro". — [Biome blog index](https://biomejs.dev/blog/)
- Factory lists consistent formatting under "grep-ability" for agents and names Prettier as the formatter (5 September 2025, older). — [Factory, "Using linters to direct agents"](https://factory.com/using-linters-to-direct-agents)
- OpenAI says only that the first repository scaffold from Codex CLI included "formatting rules". — [OpenAI, "Harness engineering"](https://openai.com/index/harness-engineering/)
- Knip has a `--format` flag that runs the local formatter on files that `--fix` changed. — [Knip CLI reference](https://knip.dev/reference/cli)
- Böckeler reports that frequent sensor runs heated her laptop, partly from virus scanner activity on rewritten files. — [martinfowler.com](https://martinfowler.com/articles/sensors-for-coding-agents.html)
- Search summary only: the Oxc formatter docs say that Oxfmt and Oxlint can be wired into coding agents, and the current docs give "approximately 30x faster than Prettier and 2x faster than Biome". — [Oxfmt docs, not fetched](https://oxc.rs/docs/guide/usage/formatter)

### Inferences
- For agent-written code, the value of a formatter is a smaller diff and no style argument. Any of the three does that. Speed matters only if the formatter runs in a hook after every edit.
- For this project, the decision turns on Vue SFC support and on whether the formatter joins an ESLint setup that stays. Prettier is the mature option with full Vue support. Oxfmt is Prettier-compatible but still beta. Biome adds a second linter that overlaps ESLint.
- The first format run will touch most files. With the 8-line rule and Arlo's notation, that run belongs in one `a` (auto) commit on its own.

### Gaps
- No practitioner source that compares formatters for agent-written code was found.
- No 2026 information on dprint was found.
- The latest Prettier version and its 2026 state were not fetched.
- Oxfmt support for Vue single-file components is listed but not described in detail. Windows support for Oxfmt is not stated.
- No independent formatter benchmark was found. All speed numbers come from the Oxc team.
