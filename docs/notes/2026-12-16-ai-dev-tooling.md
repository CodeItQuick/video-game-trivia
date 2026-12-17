# AI development tools to add

A web survey from 2026-12-16. It answers one question: which tools can this repository add so that agent-written code gets a better check? It covers linters, TypeScript, tests, and the Claude Code harness.

Five research agents read primary sources, and a sixth wrote a cited report. The full report is `reports/AI development tooling survey.md`. That file and `research_notes/` are work files and are not in git.

## What the survey found

The repository is strong on controls that a model reads and weak on controls that a machine enforces. About 40 skills and two sensors guide the agent. The lint config leaves `any` open, and no hook holds a turn on a red check.

The studies agree on where agents fail. Agents add `any` about nine times as often as humans, 2.16 against 0.24 for each pull request ([Lee et al., MSR 2026](https://consensus.app/papers/details/w:d103f548-efc4-4916-a340-3794dd55c668/?utm_source=claude_desktop)). In one preprint, 80.2% of 86,156 agent test patches held a weak oracle or none ([arXiv 2606.18168](https://arxiv.org/html/2606.18168v1)). Anthropic states that a written rule in `CLAUDE.md` "works most of the time, not every time" ([best practices](https://code.claude.com/docs/en/best-practices.md)).

No study tests a lint rule, a compiler flag, a hook or Stryker on agent work in TypeScript. Each row below is therefore a trial, not a decision.

## Candidates in rank order

The rank uses the evidence grade first, then the size of the open gap, then the cost of the trial. The rank is my inference. No source ranks these tools against each other.

The grades are **peer-reviewed**, **practitioner report** and **vendor claim**. A preprint alone does not earn the peer-reviewed grade.

| # | Candidate | Gap that it closes | Primary source | Grade | Trial of one hour or less |
|---|---|---|---|---|---|
| 1 | Typed lint in the installed ESLint 10: `recommendedTypeChecked`, `projectService: true`, and `no-explicit-any` at error | No config has type information, and `no-explicit-any` is `off` in `domain/` | [typescript-eslint typed lint](https://typescript-eslint.io/getting-started/typed-linting/) | Peer-reviewed | Add the two settings to `domain/eslint.config.js`. Run `npm run lint`. Count the new errors for each rule. Fix nothing. |
| 2 | Stryker incremental mode and the TypeScript checker. The `verifying-tests` skill already reads survivors and writes the missing tests | The survivor step repeats all the work on each run, so it runs on demand only | [Stryker incremental mode](https://stryker-mutator.io/docs/stryker-js/incremental/) | Peer-reviewed | Run `npm run mutate` twice on one `domain/` file with incremental mode on. Record both run times. |
| 3 | A `command` hook on `Stop` that runs the type check and exits with code 2 | A turn can end on a red check | [Claude Code best practices](https://code.claude.com/docs/en/best-practices.md) | Vendor claim | Add the hook to `.claude/settings.local.json` for `domain/` only. Break one type on purpose. Confirm that the turn does not end. |
| 4 | Unused Playwright flags: `--repeat-each`, `--only-changed`, `--fail-on-flaky-tests`, `--forbid-only` | A flaky test is found late, as in QUIZ-796 | [Playwright CLI](https://playwright.dev/docs/test-cli) | Peer-reviewed | Run the QUIZ-796 spec with `--repeat-each 10`. Then run `npx playwright test --only-changed --repeat-each 3` after the next e2e edit. |
| 5 | Selected rules from `@vitest/eslint-plugin` and `eslint-plugin-playwright` | A skipped, focused or empty test passes lint | [Vitest plugin](https://github.com/vitest-dev/eslint-plugin-vitest), [Playwright plugin](https://github.com/mskelton/eslint-plugin-playwright) | Practitioner report | Confirm ESLint 10 support first. Add four rules to `frontend/eslint.config.mjs`. Compare each hit with the rules of `eslint-plugin-ai-feedback`. |
| 6 | Read-only test files while the agent writes production code | The agent can edit a test to make it pass | [ImpossibleBench](https://arxiv.org/html/2510.20270v1), [Tests as data](https://martinfowler.com/articles/tests-as-data.html) | Practitioner report | Add a deny rule for edits to `domain/tests/` for one feature task. Record each time that the agent asks for a test edit. |
| 7 | Vitest 5.1 with Stryker 10.1.1 | An unawaited `resolves` or `rejects` passes today | [Vitest 5.0](https://main.vitest.dev/blog/vitest-5), [Vitest 5.1](https://main.vitest.dev/blog/vitest-5-1) | Vendor claim | Confirm Node 22.12 or later. In a worktree, upgrade `domain/` only. Run the suite. Count the tests that now fail. |
| 8 | `eslint-plugin-vue` 10 | The frontend parses `.vue` files and applies no Vue rule | [eslint-plugin-vue releases](https://github.com/vuejs/eslint-plugin-vue/releases) | Vendor claim | Add the recommended config to `frontend/eslint.config.mjs`. Run `npm run lint`. Count the errors for each rule. |
| 9 | `allowJs`, `checkJs` and `noEmit` on the server | `server/` is plain JavaScript with no type check | [TSConfig reference](https://www.typescriptlang.org/tsconfig/) | Vendor claim | Run `tsc --allowJs --checkJs --noEmit` on `server/src`, without `src/domain/dist`. Count the errors. |
| 10 | `/skill-doctor`, then `REVIEW.md` with `/eval-builder` | No measure shows which skill never fires | [Week 36 digest](https://code.claude.com/docs/en/whats-new/2026-w36.md), [eval-builder](https://code.claude.com/docs/en/eval-builder.md) | Vendor claim | Run `/skill-doctor`. Compare its result with the log from `.claude/hooks/log-skill.mjs`. List the skills that never fire. |

### The evidence for each grade

**Row 1.** The `any` result is from a peer-reviewed study of 545 agent and 269 human pull requests. A study of 604 repositories found that less `any` correlates with better quality metrics, but not with fewer bugs ([Bogner and Merkel, MSR 2022](https://consensus.app/papers/details/w:ff4d24ed-5810-4b63-bf1c-7a88d7458774/?utm_source=claude_desktop)). A study of 633 TypeScript bugs names asynchronous error handling as a main fault class, which the typed promise rules target ([Tang et al., MSR 2026](https://consensus.app/papers/details/w:a5770342-f71a-4682-9cf9-85725224345f/?utm_source=claude_desktop)). The ledger row `agentic_coding-54` adds that detailed type errors beat test failures alone as agent feedback.

**Row 2.** The ledger row `ai_code_review-72` holds this claim at moderate grade. Surviving mutants in the prompt let the model detect up to 28% more faulty snippets ([Dakhel et al., 2024](https://consensus.app/papers/details/w:c14e2208-efbb-4730-8ba8-366583caaee3/?utm_source=claude_desktop)). `software_testing-86` supports mutation of changed code only. The limit is `ai_code_review-73`: when the code under test is already wrong, the mutation score stops as a signal ([Zhao et al., 2026](https://consensus.app/papers/details/w:08249a35-3fe2-414b-93f1-60af91ae68f1/?utm_source=claude_desktop)). All of this evidence is from Python and Java.

**Row 3.** Anthropic documents the gate, and HumanLayer and Böckeler report its use. No source measures it. The ledger row `agentic_coding-53` gives the caution: test feedback helps an agent only when the tests are right.

**Row 4.** The flags are vendor text. The class has a ledger row, `software_testing-16`: most flaky tests are flaky from the start, and a detector on new and changed tests catches about 85%.

**Rows 5 and 6.** The support is one preprint on 2025 models, where test edits were more than 79% of the cheats by Claude models, plus practitioner reports.

**Rows 7 to 10.** The support is release notes and documentation.

### Traps that the sources name

- **Row 1.** typescript-eslint supports TypeScript below 6.1 only, so it works on 5.9 and not on 7. An agent answers a strict rule with `!` or an inline disable, so add `no-non-null-assertion` and `reportUnusedDisableDirectives` in the same change.
- **Row 3.** Claude Code overrides the gate after eight blocks in a row. The hook must exit early when `stop_hook_active` is true. On Windows, `npm` and `npx` are `.cmd` shims and need the shell form. Keep Playwright out of the hook, because the hook has a time limit.
- **Row 3.** The repository already has one `Stop` hook, for AI-DLC. The new hook is a second entry, not a change to that one.
- **Row 5.** ESLint 10 support is not confirmed for either plugin.
- **Row 7.** Stryker 10.0 does not list Vitest 5 support. Upgrade both in one change.
- **Row 10.** `claude plugin eval` does not run shell cases on native Windows, and plain project skills are not a valid target for it.

## Not on the list, and the reason

- **TypeScript 7, Oxlint type-aware lint and Biome.** `vue-tsc` and typescript-eslint do not run on TypeScript 7. Oxlint has no template lint for Vue. Look again when `vue-tsc` supports TypeScript 7.1.
- **Compiler flags past `strict`.** The one study is mixed. Stricter options correlate with fewer bugs in general, but `noUncheckedIndexedAccess` correlated with more ([Zandonotto et al., 2026](https://consensus.app/papers/details/w:f0773fa1-721c-47d3-845e-1c44499f1f64/?utm_source=claude_desktop)). Do row 1 first.
- **`fast-check` property-based tests.** All measured evidence is Python. A small peer-reviewed study found that property tests plus example tests caught 81% of bugs, against 69% for each alone ([Tanaka et al., 2025](https://consensus.app/papers/details/w:8c4a2df0-8b66-4706-b0bd-1f5ed83e1f4f/?utm_source=claude_desktop)). A person must choose the properties.
- **Knip, `type-coverage`, `dependency-cruiser`, a formatter.** Each has vendor or practitioner support only, and a smaller gap than the ten rows.
- **A new Playwright MCP server.** Playwright 1.62 already has the MCP server and the agent CLI: `npx playwright mcp` and `npx playwright cli`.
- **The Playwright healer agent and more public skill packs.** The sources report wrong fixes from the healer, and no measured gain from large skill bundles.

## Found on the way

- The root `package.json` pins TypeScript 5.8.3. The three packages use 5.9.3.
- `@typescript-eslint/no-explicit-any` is `off` in `domain/eslint.config.js`.

QUIZ-934 holds the first, and QUIZ-924 holds the second. The ten candidates are QUIZ-924 to QUIZ-933 in E67 of `docs/backlog/`, in the row order of the table.

## Sources to read again

Repeat this survey with the `anthropic-skills:deep-research` skill. Give the research agents the installed tools as an exclusion list.

Vendor and tool sources:

- [Claude Code changelog](https://code.claude.com/docs/en/changelog.md) and [best practices](https://code.claude.com/docs/en/best-practices.md).
- [Anthropic engineering blog](https://www.anthropic.com/engineering).
- [TypeScript blog](https://devblogs.microsoft.com/typescript/), for the 7.1 release and `vue-tsc` support.
- [Vitest blog](https://main.vitest.dev/blog), [Playwright release notes](https://playwright.dev/docs/release-notes), [Stryker releases](https://github.com/stryker-mutator/stryker-js/releases).
- [typescript-eslint blog](https://typescript-eslint.io/blog/). It had two posts in 2026.

People who still publish on this subject:

- [Simon Willison](https://simonwillison.net/tags/coding-agents/). The widest filter.
- [Birgitta Böckeler](https://martinfowler.com/articles/harness-engineering.html). Guides and sensors for agents.
- [Geoffrey Huntley](https://ghuntley.com/). Deterministic checks as back pressure.
- [Armin Ronacher](https://lucumr.pocoo.org/). Design that removes the bad case.
- [Matt Pocock](https://www.aihero.dev/essential-ai-coding-feedback-loops-for-type-script-projects). Type check and tests in a pre-commit hook.
- [Addy Osmani](https://addyosmani.com/blog/agentic-code-quality/). Checks through the loop, and audits of agent files.
- [Jesse Vincent](https://blog.fsck.com/). Superpowers.
- [Gergely Orosz](https://newsletter.pragmaticengineer.com/). Reports from named engineers.

Sources that the survey added:

- [Steve Kinney](https://stevekinney.com/courses/agentic-engineering-playbook/lint-rules-for-agent-edited-code). The most concrete lint rule list for this stack.
- [Thoughtworks Technology Radar](https://www.thoughtworks.com/radar/techniques). The only source that ranks these practices.
- [Mitchell Hashimoto](https://mitchellh.com/writing/my-ai-adoption-journey) and the [OpenAI harness post](https://openai.com/index/harness-engineering/).
- [Matteo Vaccari, "Tests as data"](https://martinfowler.com/articles/tests-as-data.html).

Changes to the first list:

- Josh Goldberg stepped back from open source on 2026-08-10.
- Kent Beck moved to `newsletter.kentbeck.com`. His latest post has no advice on tests or lint.
- HumanLayer joined Factory on 2026-11-04.
- Hamel Husain writes on evals for AI products, not on checks for agent code.
- No primary page by Boris Cherny or Thariq Shihipar was read in this run.

The writers disagree most on tests first inside the agent loop. Willison is for it. Böckeler measured no clear gain at 3 to 8 times the tokens. Both results favor expected values that do not come from the agent that wrote the code.

## Limits of this note

- I confirmed four pages by a second fetch: the Claude Code best practices, the typescript-eslint typed lint page, the Vitest 5.0 post and the Playwright CLI page. I did not fetch the other links a second time.
- The report lists about 40 claims that come from a search summary only. This note uses none of them as a fact.
- Peer-reviewed papers are 6 to 18 months behind practice. The newest vendor features have no study.
- No source gives a speed number for typed lint or Stryker on Windows.
