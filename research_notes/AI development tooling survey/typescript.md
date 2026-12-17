# TypeScript compiler settings, type-level tools and releases after 5.9 for agent-written code (state: 2026-12-16)

Method note. Each finding below comes from a page that was fetched on 2026-12-16, unless the finding says "search snippet only". A "search snippet only" finding is not confirmed from the primary page. Publication dates are in parentheses after each source.

## 1. Which TypeScript versions exist after 5.9, what is their status, what breaks, and how fast are they? Does `vue-tsc` work with the native compiler?

### Takeaway
TypeScript 6.0 (2026-03-23) is the last JavaScript-based release, and TypeScript 7.0 (2026-07-08) is the Go port, released under the usual `typescript` package with a `tsc` binary. TypeScript 7.1 is at RC (2026-12-04) and adds the API again. Vue projects and typescript-eslint must stay on TypeScript 6 as of December 2026, so the practical setup is 7.x for `tsc` and 6.x side by side for tools.

### Cited Findings

Release timeline
- The devblog index lists, newest first: 7.1 RC (2026-12-04), 7.1 Beta (2026-10-20), 7.0 (2026-07-08), 7.0 RC (2026-06-18), 7.0 Beta (2026-04-21), 6.0 (2026-03-23), 6.0 RC (2026-03-06), 6.0 Beta (2026-02-11). The index shows no stable 7.1 post and no 6.1 post. — [TypeScript devblog index](https://devblogs.microsoft.com/typescript/) (fetched 2026-12-16)
- The 7.1 RC post says that the team expects "the stable release in the next two weeks". The install command is `npm install -D typescript@rc`. — [Announcing TypeScript 7.1 RC](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/) (2026-12-04)

TypeScript 6.0 (2026-03-23)
- 6.0 is "the last release based on the current JavaScript codebase" and a bridge to 7.0. — [Announcing TypeScript 6.0](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) (2026-03-23)
- Changed defaults in 6.0: `strict` is `true`, `module` is `esnext`, `target` is the current-year version (`es2025`), `types` is `[]`, `rootDir` is the directory of `tsconfig.json`, `noUncheckedSideEffectImports` is `true`, `libReplacement` is `false`. — [Announcing TypeScript 6.0](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) (2026-03-23)
- With `types: []`, a project often needs `"types": ["node"]` or similar. `["*"]` restores the 5.9 behavior. — [Announcing TypeScript 6.0](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) (2026-03-23)
- Deprecated or removed in 6.0: `target: es5`, `downlevelIteration`, `moduleResolution node` (node10) and `classic`, `module` amd/umd/systemjs/none, `baseUrl`, `outFile`, `esModuleInterop: false`, `allowSyntheticDefaultImports: false`, `alwaysStrict: false`, the `module` keyword for namespaces, `asserts` on imports, and file arguments to `tsc` when a `tsconfig.json` exists (TS5112, use `--ignoreConfig`). — [Announcing TypeScript 6.0](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) (2026-03-23)
- `"ignoreDeprecations": "6.0"` silences the deprecations in 6.0. TypeScript 7.0 "will not support any of these deprecated options". — [Announcing TypeScript 6.0](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) (2026-03-23)
- `--stableTypeOrdering` matches the type order of 7.0. It can slow the type check by up to 25% in 6.0. — [Announcing TypeScript 6.0](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) (2026-03-23)

TypeScript 7.0 (2026-07-08)
- The post calls 7.0 "a 10x faster native port of TypeScript". `npm install -D typescript` installs 7.0 with a `tsc` executable. The post does not use the name `tsgo`. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- `@typescript/native-preview` was the nightly package. Nightly builds continue as `typescript@next`. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- Measured full builds, TS 6 to TS 7, default settings: vscode 125.7s to 10.6s (11.9x), sentry 139.8s to 15.7s (8.9x), bluesky 24.3s to 2.8s (8.7x), playwright 12.8s to 1.47s (8.7x), tldraw 11.2s to 1.46s (7.7x). With `--checkers 8` the range is 10.6x to 16.7x. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- Memory use fell in each sample, for example vscode 5.2GB to 4.2GB (-18%) and bluesky -26%. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- Editor: in the VS Code code base, the time to the first error in an opened file fell from about 17.5 seconds to "under 1.3 seconds". — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- Parallelism flags: `--checkers` (experimental, default 4), `--builders` (experimental, parallel project references under `--build`), `--singleThreaded`. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- `--watch` uses a new file watcher, a Go port of the Parcel watcher. The post does not discuss `--incremental`. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- What breaks: each option that 6.0 deprecated is a hard error in 7.0. `stableTypeOrdering` is on and cannot be turned off. 7.0 matches the 6.0 type check for code that compiles clean under 6.0 with `stableTypeOrdering` on and no `ignoreDeprecations`. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- JavaScript file support changed in 7.0 to match `.ts` analysis: a value cannot be used as a type (use `typeof`), `@enum` and Closure-style function types are unsupported, a standalone `?` is not a type, `@class` does not create a constructor, and `@typedef` is necessary for type names. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- 7.0 has no programmatic API. Tools that need the API, such as typescript-eslint, stay on 6.0. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- Side-by-side install: `@typescript/typescript6` gives a `tsc6` executable and re-exports the 6.0 API. The post shows npm aliases: `"@typescript/native": "npm:typescript@^7.0.2"` together with `"typescript": "npm:@typescript/typescript6@^6.0.2"`. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- The 7.0 post names agents once: a build is run by "you (and more recently, perhaps an AI agent)". — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)

TypeScript 7.1 RC (2026-12-04)
- 7.1 adds an API with the entry points `typescript/sync`, `typescript/async`, `typescript/fs`, `typescript/ast`, `typescript/ast/is`, `typescript/ast/factory` and `typescript/wasm` (experimental). — [Announcing TypeScript 7.1 RC](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/) (2026-12-04)
- 7.1 adds "content mappers" for embedded languages. A mapper is registered per file extension under `contentMappers` in `tsconfig.json` and needs the `--runExternalCode` flag. Prototype mappers exist for Astro, CSS Modules, Ember, MDX, Svelte and Vue. "Volar's core model is now a first-class citizen." — [Announcing TypeScript 7.1 RC](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/) (2026-12-04)
- 7.1 RC against 7.0 (vendor benchmark, 4 checker threads, `--noEmit`): bluesky 3.97s to 3.3s (1.2x), mui-docs 19.1s to 8.77s (2.2x), sentry 17.5s to 12.8s (1.4x), vscode 19.4s to 14.9s (1.3x). Memory fell by 26.6% to 49.2%. — [Announcing TypeScript 7.1 RC](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/) (2026-12-04)
- 7.1 is stricter in one place: distributive conditional types now reject some constraints. — [Announcing TypeScript 7.1 RC](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/) (2026-12-04)

`vue-tsc` and the native compiler
- The 7.0 post says that Vue, MDX, Astro and Svelte workflows "will likely not yet be able to leverage TypeScript 7" and tells those projects to stay on 6.0. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- `vue-tsc` ^3.3.7 with `typescript` ^7.0.2 fails: `Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: Package subpath './lib/tsc' is not defined by "exports"`. — [vuejs/language-tools discussion #6121](https://github.com/vuejs/language-tools/discussions/6121) (2026-07-10)
- A collaborator wrote: "tsgo does not currently provide customization capabilities (plugins, monkey patching) like tsc." — [vuejs/language-tools issue #5381](https://github.com/vuejs/language-tools/issues/5381) (comment dated 2025-12-04, older fact)
- The maintainer closed the issue on 2026-07-23. He said that the `typescript-native-bridge` approach is "now validated as the direction for tsgo support", and that the vue-tsc typecheck test of the repository fell from 12.8s to 4.7s. He also wrote "TS 7.1 support is still on the roadmap", and that vue-tsc will be deprecated where upstream content mappers overlap. — [vuejs/language-tools issue #5381](https://github.com/vuejs/language-tools/issues/5381) (2026-07-23)
- PR #6129 moved the build and tests of the language-tools repository to `typescript-native-bridge`. The PR gives no flag or setup step for a `vue-tsc` user. — [vuejs/language-tools PR #6129](https://github.com/vuejs/language-tools/pull/6129) (merged 2026-07-23)
- The `vue-tsc` 3.3.12 README says "Requires TypeScript 5.0.0 or higher" and does not mention TypeScript 7, `tsgo` or the bridge. — [vue-tsc 3.3.12 README](https://unpkg.com/vue-tsc@3.3.12/README.md) (version date not shown)
- Search snippet only: a third-party `vue-tsgo` package claims 10 to 50 times faster checks than `vue-tsc`. These are the benchmarks of the project itself. — [vue-tsgo](https://github.com/NikhilVerma/vue-tsgo) (page not fetched)

### Inferences
- The `domain` package (plain TypeScript, `strict` only) can run `tsc --noEmit` from TypeScript 7 today. It has no Vue files and needs no API.
- The frontend cannot use the native compiler through `vue-tsc` 3 yet. It can move to TypeScript 6.0, which `vue-tsc` supports, and wait for 7.1 content mappers.
- An upgrade from 5.9 to 6.0 will most probably need `"types": ["node"]` (and Vitest globals, if used) and an explicit `rootDir`. The frontend already sets `noUncheckedSideEffectImports`, so that default change costs nothing there.
- The package that pins 5.8.3 must move with the others. Two compiler versions make two sets of defaults after 6.0.
- The measured 8x to 12x gains come from large code bases. A small project gains less in absolute seconds, because process start is a larger part of the run.

### Gaps
- No fetched source gives timings for a small project or for Windows 11. The 7.0 post has no Windows notes.
- No fetched source says which `vue-tsc` release (if any) lets a user run on TypeScript 7 or 7.1. The `vue-tsc` 3.3.12 README is silent.
- The 7.1 Beta post (2026-10-20) was not fetched. Its content is known only from a search summary.
- The 7.0 post does not state the status of `--incremental`.
- No fetched source gives an end-of-support date for TypeScript 6.x.

## 2. Which strictness flags beyond `strict` are recommended in 2026, what does each catch, what does adoption cost, and did defaults change in 6 or 7?

### Takeaway
The flags that practitioners add on top of `strict` are `noUncheckedIndexedAccess`, `noImplicitOverride`, `exactOptionalPropertyTypes`, `noImplicitReturns` and `noPropertyAccessFromIndexSignature`, plus `verbatimModuleSyntax` for module hygiene. TypeScript 6 and 7 changed the defaults of `strict`, `types`, `module`, `target`, `rootDir` and `noUncheckedSideEffectImports`, but did not put any of the extra strictness flags into `strict`.

### Cited Findings
- `strict` turns on: `alwaysStrict`, `strictNullChecks`, `strictBindCallApply`, `strictBuiltinIteratorReturn`, `strictFunctionTypes`, `strictPropertyInitialization`, `noImplicitAny`, `noImplicitThis`, `useUnknownInCatchVariables`. The page says that later versions can add checks under `strict`. — [TSConfig reference](https://www.typescriptlang.org/tsconfig/) (fetched 2026-12-16, page version not shown)
- `noUncheckedIndexedAccess` (4.1): "will add `undefined` to any un-declared field in the type". Not part of `strict`. — [TSConfig reference](https://www.typescriptlang.org/tsconfig/)
- `exactOptionalPropertyTypes` (4.4): "TypeScript applies stricter rules around how it handles properties on `type` or `interfaces` which have a `?` prefix." The page marks it "Recommended". Not part of `strict`. — [TSConfig reference](https://www.typescriptlang.org/tsconfig/)
- `noImplicitOverride` (4.3): a method that overrides a base method without `override` is an error. — [TSConfig reference](https://www.typescriptlang.org/tsconfig/)
- `noPropertyAccessFromIndexSignature` (4.2): "Ensures consistency between accessing a field via the 'dot' syntax and 'indexed' syntax." — [TSConfig reference](https://www.typescriptlang.org/tsconfig/)
- `noImplicitReturns` (1.8): "TypeScript will check all code paths in a function to ensure they return a value." — [TSConfig reference](https://www.typescriptlang.org/tsconfig/)
- `allowUnreachableCode` and `allowUnusedLabels` have three states. `undefined` (default) gives editor suggestions only, and `false` makes compiler errors. — [TSConfig reference](https://www.typescriptlang.org/tsconfig/)
- `verbatimModuleSyntax` (5.0): "any imports or exports without a `type` modifier are left around. Anything that uses the `type` modifier is dropped entirely." `isolatedModules` defaults to `true` if `verbatimModuleSyntax` is set. — [TSConfig reference](https://www.typescriptlang.org/tsconfig/)
- `isolatedDeclarations` (5.5): "Require sufficient annotation on exports so other tools can trivially generate declaration files." — [TSConfig reference](https://www.typescriptlang.org/tsconfig/)
- `erasableSyntaxOnly`: errors "on most TypeScript-specific constructs that have runtime behavior". — [TSConfig reference](https://www.typescriptlang.org/tsconfig/)
- Matt Pocock on `noUncheckedIndexedAccess`: it forces a check that an array or object element is defined before use, and he thinks that it belongs in `strict`. — [The TSConfig Cheat Sheet](https://www.totaltypescript.com/tsconfig-cheat-sheet) (changelog entries dated 2024-04-23, older source)
- Default changes: see question 1. The 6.0 post names no new strictness flag apart from the `strict` default. — [Announcing TypeScript 6.0](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) (2026-03-23)
- In 7.0, `stableTypeOrdering` is on and cannot be turned off. — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- The Node.js docs recommend `erasableSyntaxOnly`, `verbatimModuleSyntax` and `rewriteRelativeImportExtensions` for code that Node runs with type stripping. — [Node.js TypeScript docs, v26.15.0](https://nodejs.org/api/typescript.html) (fetched 2026-12-16)

### Inferences
- For the `domain` package the candidates are `noUncheckedIndexedAccess`, `noImplicitOverride`, `noImplicitReturns`, `exactOptionalPropertyTypes`, `noPropertyAccessFromIndexSignature`, `noFallthroughCasesInSwitch`, `noUnusedLocals`, `noUnusedParameters`, `allowUnreachableCode: false` and `allowUnusedLabels: false`. The last five bring it level with the frontend and with `@tsconfig/strictest`.
- For the frontend the candidates are `noUncheckedIndexedAccess`, `noImplicitOverride`, `noImplicitReturns`, `exactOptionalPropertyTypes` and `noPropertyAccessFromIndexSignature`.
- `noUncheckedIndexedAccess` is the flag with the largest expected error count in an existing code base, because each array index and record lookup gains `| undefined`. The fix an agent reaches for is the non-null assertion `!`, so the flag needs a lint rule against `!` to keep its value (see question 4).
- `isolatedDeclarations` has low value here. Its purpose is fast declaration output by other tools, and the project is an application, not a published library.

### Gaps
- No fetched source gives a measured adoption cost (error counts or hours) for any of these flags in an existing code base.
- No fetched 2026 statement from the TypeScript team recommends a set of flags beyond `strict`. The only team-level signals found are the "Recommended" marks in the TSConfig reference and the new defaults in 6.0.
- joshuakgoldberg.com and effectivetypescript.com were not fetched. Their 2026 positions are not confirmed.
- The effect of `verbatimModuleSyntax` on the `domain` package, which emits output that a CommonJS server loads, was not verified. Pocock's page says only that with `module: NodeNext` the flag enforces the correct ESM or CJS syntax.

## 3. Which base configs exist and what do they recommend in 2026?

### Takeaway
`@tsconfig/strictest` (version 2.0.0) is the strictest shared base and turns on every flag in question 2. Matt Pocock's cheat sheet is the practitioner default, but its last visible change is from April 2024.

### Cited Findings
- `@tsconfig/strictest` `_version` 2.0.0 sets: `strict`, `allowUnusedLabels: false`, `allowUnreachableCode: false`, `exactOptionalPropertyTypes`, `noFallthroughCasesInSwitch`, `noImplicitOverride`, `noImplicitReturns`, `noPropertyAccessFromIndexSignature`, `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`, `isolatedModules`, `esModuleInterop`, `skipLibCheck`. — [tsconfig/bases strictest.json](https://github.com/tsconfig/bases/blob/main/bases/strictest.json) (fetched 2026-12-16, commit date not shown)
- Pocock base options: `esModuleInterop`, `skipLibCheck`, `target: es2022`, `allowJs`, `resolveJsonModule`, `moduleDetection: force`, `isolatedModules`, `verbatimModuleSyntax`. Strictness: `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`. — [The TSConfig Cheat Sheet](https://www.totaltypescript.com/tsconfig-cheat-sheet) (changelog 2024-04-23, older source)
- Pocock variants: `module: NodeNext` plus `outDir` if `tsc` emits, `module: preserve` plus `noEmit` if a bundler emits, `lib` with or without `dom`. The cheat sheet does not mention `exactOptionalPropertyTypes` or `isolatedDeclarations`. — [The TSConfig Cheat Sheet](https://www.totaltypescript.com/tsconfig-cheat-sheet)
- `ts-reset` is "A 'CSS reset' for TypeScript". `JSON.parse` and `.json()` on a fetch response return `unknown` and not `any`, `.filter(Boolean)` narrows, and `array.includes` is wider on readonly arrays. — [mattpocock/ts-reset](https://github.com/mattpocock/ts-reset) (fetched 2026-12-16, release date not shown)

### Inferences
- `ts-reset` removes two silent sources of `any` (`JSON.parse` and `response.json()`). That matters for agent-written code, because an `any` from those calls passes every later check.
- The frontend already matches most of `@tsconfig/strictest`. The remaining difference is the five flags listed in question 2.

### Gaps
- `@total-typescript/tsconfig` was not fetched. Its 2026 content is not confirmed.
- The fetched `ts-reset` page did not show the full rule list, the install steps, the application-only caveat or its compatibility with TypeScript 6 or 7.
- The cheat sheet does not show whether it was revised for the 6.0 defaults (`esModuleInterop` and `strict` are now defaults or fixed).

## 4. Which tools measure type coverage and ban escape hatches? Do agents add `any` or assertions to pass a check, and how do teams stop it?

### Takeaway
A peer-reviewed MSR 2026 study found that agents add `any` about nine times as often as humans in TypeScript pull requests. The enforcement set is typescript-eslint `no-explicit-any` plus the type-aware `no-unsafe-*` rules, a `type-coverage --strict --at-least` gate, and (for speed) Oxlint with `tsgolint`. typescript-eslint itself does not run on TypeScript 7.

### Cited Findings

Evidence on agents
- Dataset: AIDev, 545 agent pull requests and 269 human pull requests after filters, from Claude Code, Cursor, Devin, GitHub Copilot and OpenAI Codex. — [Lee, Hassan, Hindle, "Mining Type Constructs Using Patterns in AI-Generated Code", MSR '26](https://arxiv.org/html/2602.17955) (submitted 2026-02-20, revised 2026-04-22)
- Agents add `any` about 9 times as often as humans: mean 2.16 against 0.24 per pull request (Mann-Whitney p of about 2.33e-7, Cohen's d 0.32). — [Lee et al., MSR '26](https://arxiv.org/html/2602.17955)
- The ratio of `any` additions to removals is worst for Cursor (2.46) and OpenAI Codex (2.34). Copilot removes more `any` than it adds. — [Lee et al., MSR '26](https://arxiv.org/html/2602.17955)
- The text says that agents use non-null assertions and type assertions more often than humans, but it gives no counts. — [Lee et al., MSR '26](https://arxiv.org/html/2602.17955)
- Agent pull requests had a higher acceptance rate (45.8% against 25.3%). The authors caution that the task types can differ. — [Lee et al., MSR '26](https://arxiv.org/html/2602.17955)
- The authors argue that current agents seem to put compile success before long-term type soundness. They advise stricter type-focused review. — [Lee et al., MSR '26](https://arxiv.org/html/2602.17955)

typescript-eslint
- Shared configs: `recommended`, `recommended-type-checked`, `strict`, `strict-type-checked`, `stylistic`, `stylistic-type-checked`. `no-explicit-any` is "a rule enabled by `recommended`". The docs version is v8.76.0. — [typescript-eslint shared configs](https://typescript-eslint.io/users/configs/) (fetched 2026-12-16)
- The strict configs are not stable under semver. Their rules "may change outside of major version updates". The page recommends them only if "a nontrivial percentage of its developers are highly proficient in TypeScript". — [typescript-eslint shared configs](https://typescript-eslint.io/users/configs/)
- Typed lint needs `languageOptions.parserOptions.projectService: true`. — [typescript-eslint shared configs](https://typescript-eslint.io/users/configs/)
- `no-unsafe-type-assertion`: "Disallow type assertions that narrow a type." It needs type information and has no options. The page suggests that a project turn it off for test files that stub objects heavily. — [typescript-eslint no-unsafe-type-assertion](https://typescript-eslint.io/rules/no-unsafe-type-assertion/) (fetched 2026-12-16)
- typescript-eslint 8.63.0 declares the peer range `typescript >=4.8.4 <6.1.0`. A member wrote on 2026-07-08: "typescript-eslint isn't compatible with TS 7 at this time, because there is no TS 7 API at this time." The issue was marked blocked by #10940 on 2026-08-10. — [typescript-eslint issue #12518](https://github.com/typescript-eslint/typescript-eslint/issues/12518) (2026-07-08)

type-coverage
- Coverage is the count of identifiers whose type is not `any`, divided by the count of all identifiers. — [plantain-00/type-coverage](https://github.com/plantain-00/type-coverage) (fetched 2026-12-16, release date not shown)
- `--at-least <n>` fails the run below a threshold. `--strict` also counts type arguments with `any` (for example `Promise<any>`) and type assertions as uncovered. `--detail` lists each location. `--cache` reuses results for files that did not change. `--update` writes the current value to `package.json`. — [plantain-00/type-coverage](https://github.com/plantain-00/type-coverage)
- A `"typeCoverage"` object in `package.json` holds the same options. The comments `type-coverage:ignore-next-line` and `type-coverage:ignore-line` exclude a line. JavaScript files count if `allowJs` is on. — [plantain-00/type-coverage](https://github.com/plantain-00/type-coverage)
- The tool calls the TypeScript API, with TypeScript as a peer dependency. The README does not mention TypeScript 7 or Vue files. — [plantain-00/type-coverage](https://github.com/plantain-00/type-coverage)

Oxlint with tsgolint
- Type-aware lint in Oxlint is stable with `tsgolint` v7, which is built on TypeScript 7.0.2. It covers 59 of the 61 type-aware rules of typescript-eslint. — [Oxc blog, type-aware linting stable](https://oxc.rs/blog/2026-07-22-type-aware-linting-stable) (2026-07-22, date from the URL)
- Measured against ESLint with typescript-eslint (Apple M4 Pro, 12 cores): vscode 83.2s to 6.96s (12x), typeorm 13.2s to 0.75s (18x), vuejs/core 12.3s to 0.95s (13x). — [Oxc blog](https://oxc.rs/blog/2026-07-22-type-aware-linting-stable)
- `oxlint --type-aware --type-check` reports compiler errors and lint diagnostics from one TypeScript program. Install: `pnpm add -D oxlint oxlint-tsgolint@7`. — [Oxc blog](https://oxc.rs/blog/2026-07-22-type-aware-linting-stable)

Practitioner practice
- One team puts the ban in the agent instruction file: "No `as unknown as X`, `as any`, `as SomeType`, `@ts-ignore`, `// @ts-expect-error`", and "If it fails, fix the errors rather than working around the checks." The article gives no measurement. — [Zhang Zeyu, "Harness engineering: preparing TypeScript codebases for coding agents"](https://dev.to/zeyu2001/harness-engineering-preparing-typescript-codebases-for-coding-agents-5ad0) (posted May 3, year not shown on the page)

### Inferences
- The package where `@typescript-eslint/no-explicit-any` is off is the largest open escape hatch in this project, given the 9x finding.
- An instruction in `CLAUDE.md` is advice. A lint error or a `type-coverage --at-least` failure is a gate. The study result supports the gate.
- A ratchet works without CI: `type-coverage --strict --at-least <current value>` in the local check command, with `--update` when the value rises.
- typescript-eslint and `type-coverage` both need the JavaScript API, so both must run on TypeScript 6.x while `tsc` runs on 7.x. Oxlint with `tsgolint` is the only fetched option that runs type-aware rules on the native compiler.

### Gaps
- The Oxc post does not name the two missing rules. It does not confirm support for the `no-unsafe-*` family, for Vue single-file components or for Windows.
- No fetched page lists which typescript-eslint config holds each `no-unsafe-*` rule, `no-non-null-assertion` or `ban-ts-comment`.
- No fetched source confirms that `type-coverage` reads `.vue` files or works with TypeScript 6.0.
- No fetched source reports typescript-eslint support for the 7.1 API. Issue #10940 was not fetched.
- No study was found that measures how often agents add `@ts-ignore` or `@ts-expect-error`. The MSR paper does not discuss them.

## 5. How can a plain CommonJS JavaScript server get type checks without a rewrite?

### Takeaway
Two paths need no build step: `checkJs` with JSDoc over the existing `.js` files, or a file-by-file rename to `.cts` that Node runs directly with type stripping (stable since Node 24.12.0). In both paths `tsc --noEmit` does the check, because Node does none.

### Cited Findings
- `checkJs`: "When `checkJs` is enabled then errors are reported in JavaScript files. This is the equivalent of including `// @ts-check` at the top of all JavaScript files which are included in your project." `allowJs` defaults to `false`, "unless `checkJs` is set". — [TSConfig reference](https://www.typescriptlang.org/tsconfig/)
- TypeScript understands CommonJS in `.js` files. A `require` call is an import, and an assignment to `exports` or `module.exports` is an export. — [Type Checking JavaScript Files](https://www.typescriptlang.org/docs/handbook/type-checking-javascript-files.html) (fetched 2026-12-16, page date not shown)
- JavaScript files are looser than `.ts` files: object literals are open-ended, each parameter is optional unless JSDoc is present, a variable initialized with `null`, `undefined` or `[]` is `any` or `any[]`, and type parameters with no argument default to `any`. — [Type Checking JavaScript Files](https://www.typescriptlang.org/docs/handbook/type-checking-javascript-files.html)
- TypeScript 7.0 changed JavaScript support to match `.ts` analysis and removed some JSDoc forms (see question 1). — [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (2026-07-08)
- Node type stripping: added in v22.6.0, on by default in v23.6.0 and v22.18.0, no warning from v24.3.0 and v22.18.0, stable in v25.2.0 and v24.12.0. The status is "Stability: 2 - Stable". — [Node.js TypeScript docs, v26.15.0](https://nodejs.org/api/typescript.html)
- "Node.js will replace TypeScript syntax with whitespace, and no type checking is performed." — [Node.js TypeScript docs](https://nodejs.org/api/typescript.html)
- `.cts` is always CommonJS, `.mts` is always ESM, and `.ts` follows the `"type"` field of the nearest `package.json`. `.tsx` is unsupported. — [Node.js TypeScript docs](https://nodejs.org/api/typescript.html)
- File extensions are mandatory in `import` and `require()`. Node does not read `tsconfig.json`, so `paths` do not work. — [Node.js TypeScript docs](https://nodejs.org/api/typescript.html)
- Unsupported syntax: `enum`, a `namespace` with runtime code, parameter properties, import aliases and decorators. `--experimental-transform-types` was removed in v26.0.0. — [Node.js TypeScript docs](https://nodejs.org/api/typescript.html)
- Node does not strip types from files in `node_modules`. `--experimental-strip-private-modules` relaxes that for packages with `"private": true`, for local development only. — [Node.js TypeScript docs](https://nodejs.org/api/typescript.html)
- AgenticTyper, an agent system with iterative error correction, resolved all 633 initial type errors in two proprietary repositories (81K LOC) in 20 minutes. — [Pohle, "AgenticTyper", ICSE 2026 SRC](https://arxiv.org/abs/2602.21251) (submitted 2026-02-21)
- `type-coverage` counts JavaScript files if `allowJs` is on. — [plantain-00/type-coverage](https://github.com/plantain-00/type-coverage)

### Inferences
- The lowest-cost first step for the Fastify server is a `tsconfig.json` with `allowJs`, `checkJs`, `noEmit` and `strict`, plus `// @ts-nocheck` on files that are not ready. The check then spreads file by file.
- `checkJs` leaves many values as `any` by design. A `type-coverage` number over the server files shows how much the check really covers.
- A project that plans to run `checkJs` under TypeScript 7 must write JSDoc in the stricter 7.0 forms from the start (`@typedef` for type names, `typeof` for values).
- The built `domain` output in `server/src/domain/dist` can give types to the server through its declaration files, if the `domain` build emits them.

### Gaps
- No fetched page states that `strict` and `noImplicitAny` apply to JavaScript files. The fetched handbook page does not cover how to turn the check on or how to suppress an error.
- The Node version on the Vercel deployment target is not known, so type stripping in production is not confirmed.
- `import x = require()` is the CommonJS import form in `.cts` files. No fetched page confirms how it interacts with type stripping (the Node docs list "import aliases" as unsupported).

## 6. Does stricter typing raise agent task success? What do studies and practitioners report?

### Takeaway
One 2026 controlled study (not on TypeScript) found that type checker feedback helps agents repair code more than test failure reports alone, and that more detailed errors help more. No study was found that measures the effect of TypeScript strictness flags on agent task success. Practitioner support is opinion.

### Cited Findings
- Krishnamurthi and Flatt built programs in Shplait (an ML-style typed language) with one deliberate type error each. They measured agent repair under four conditions: detailed error context, proximate location, minimal type error, and test-suite failure only. — [Krishnamurthi and Flatt, "Type-Error Ablation and AI Coding Agents"](https://arxiv.org/abs/2606.01522) (submitted 2026-06-01, revised 2026-06-25)
- Findings from the abstract: more detailed error messages generally improved repair. The type system "appears to help more than only test suite failure reports". If an agent fixed the type error, the program usually passed all semantic tests. — [Krishnamurthi and Flatt](https://arxiv.org/abs/2606.01522)
- "Unlike humans, agents do not tire, lose attention, or find length cognitively overwhelming." — [Krishnamurthi and Flatt](https://arxiv.org/abs/2606.01522)
- The MSR '26 study shows the opposite risk: agents weaken types (9x `any`) where nothing stops them. — [Lee et al., MSR '26](https://arxiv.org/html/2602.17955) (2026-02-20)
- AgenticTyper shows a type checker as the driver of an agent repair loop at repository scale (633 errors, 20 minutes). — [Pohle, "AgenticTyper"](https://arxiv.org/abs/2602.21251) (2026-02-21)
- AI Hero: "TypeScript is essentially free feedback for your AI." and "TypeScript catches errors the AI would never find without testing in a browser." The setup is a `"typecheck": "tsc"` script, Vitest, and a Husky pre-commit hook that runs `lint-staged`, `npm run typecheck` and `npm run test`. The article gives no data and does not discuss strictness flags or `any`. — [AI Hero, "Essential AI Coding Feedback Loops For TypeScript Projects"](https://www.aihero.dev/essential-ai-coding-feedback-loops-for-type-script-projects) (updated 2026-01-16, author not shown on the page)

### Inferences
- The evidence supports two separate claims. Type errors are a better repair signal than test failures alone. Agents remove that signal with `any` if no gate stops them. The two together argue for strict flags plus lint gates, not for one of them alone.
- The Krishnamurthi and Flatt result favors full compiler output in the agent loop. A wrapper that truncates `tsc` errors removes the detail that the study found useful.
- A pre-commit hook is the practitioner substitute for CI. That fits a project with no CI.

### Gaps
- The abstract of Krishnamurthi and Flatt has no numbers. The full paper was not fetched, so repair rates are not available here.
- No 2025 or 2026 study was found that compares agent task success with and without `strict`, `noUncheckedIndexedAccess` or similar flags in TypeScript.
- No benchmark was found that compares agent success in TypeScript against JavaScript on the same tasks. The search was limited to one query, so absence here is weak evidence.
- Consensus (the paper search connector) was not queried.

## 7. Which runtime validators at trust boundaries are current, and is there a clear 2026 default for a Fastify server?

### Takeaway
Fastify 5.12 documents three official type providers (`json-schema-to-ts`, TypeBox, Zod) and recommends none of them, so no official default exists. Zod 4.5 and 4.6 (August and September 2026) closed most of the speed gap with compiled validators.

### Cited Findings
- Fastify v5.12.9 lists three official providers: `@fastify/type-provider-json-schema-to-ts`, `@fastify/type-provider-typebox` (with the `typebox` package) and `@fastify/type-provider-zod` (with `zod`). Install lines: `npm i typebox @fastify/type-provider-typebox` and `npm i zod @fastify/type-provider-zod`. — [Fastify Type Providers, v5.12.9](https://fastify.dev/docs/latest/Reference/Type-Providers/) (fetched 2026-12-16)
- The page calls type providers "a TypeScript feature". It says that community providers exist but names none. Valibot and ArkType are not on the page. It recommends no default. — [Fastify Type Providers](https://fastify.dev/docs/latest/Reference/Type-Providers/)
- Zod 4.5 (2026-08-28) added `z.compile()`, a precompiled validator that parses the same data three to nine times faster, in-process, with no codegen step. `import "zod/compile"` or `node --import zod/compile app.js` turns it on globally. — [InfoQ, Zod schema compilation](https://infoq.com/news/2026/10/zod-schema-compliation) (2026-10-16, secondary source)
- Zod 4.6 (2026-09-09) fixed a 4.5 memory regression in recursive schemas and added `.validate()` and `z.withParser()` for environments whose Content Security Policy blocks `new Function`. — [InfoQ](https://infoq.com/news/2026/10/zod-schema-compliation)
- On the Moltarbench `parseSafe` benchmark that the Zod release cites, compiled Zod reached 47.5M ops/sec, Typia 45.3M, Valibot 1.8M and ArkType 152k. This is a benchmark published with the Zod release. — [InfoQ](https://infoq.com/news/2026/10/zod-schema-compliation)
- Zod has more than 30 million weekly downloads. — [InfoQ](https://infoq.com/news/2026/10/zod-schema-compliation)
- Search snippet only: Valibot has the smallest bundle (a login form schema at 1.37KB against 17.7KB for standard Zod), ArkType claims about 20x the speed of uncompiled Zod 4 on its home page, and all three implement Standard Schema. — [PkgPulse guide](https://www.pkgpulse.com/guides/zod-v4-vs-arktype-vs-typebox-vs-valibot-2026) (page not fetched, vendor and blog numbers)
- Search snippet only: the third-party `fastify-type-provider-zod` maps its 5.x line to Zod 4. — [fastify-type-provider-zod README](https://unpkg.com/fastify-type-provider-zod@5.0.1/README.md) (page not fetched)

### Inferences
- Bundle size, the main advantage of Valibot, does not matter on a server. Among the three official Fastify providers the choice is between Zod (largest user base, familiar to coding agents) and TypeBox (JSON Schema output).
- The Fastify docs page now names `@fastify/type-provider-zod` as official. Older docs listed a third-party Zod provider. Check the package name before an install.
- A type provider gives static types only to a TypeScript-checked server. On the present plain JavaScript server, a schema still gives runtime validation at the route boundary, and the static benefit arrives with `checkJs` or a `.cts` rename (question 5).
- `ts-reset` complements a validator. It turns `JSON.parse` output into `unknown`, which then forces a schema parse before use.

### Gaps
- No fetched page states how Fastify validates by default (JSON Schema with Ajv) or how TypeBox relates to JSON Schema. Those facts are widely known but not confirmed here.
- zod.dev, valibot.dev, arktype.io and the TypeBox repository were not fetched. Current version numbers for Valibot, ArkType and TypeBox are not confirmed.
- No independent 2026 benchmark was fetched. The numbers above come from the Zod release (through InfoQ) and from vendor pages.
- No fetched source shows the Fastify team or a named practitioner picking a 2026 default.
