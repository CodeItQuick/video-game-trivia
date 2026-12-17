# Practitioners and evidence: tools that keep agent-written code correct (state on 2026-12-16)

Grade tags on each finding:

- **[S]** = peer-reviewed study or preprint. A survey gets **[S-survey]**, with the sponsor named.
- **[P]** = practitioner report.
- **[V]** = vendor claim.

"Not confirmed" means that the claim came from a search snippet or a secondary page, and no primary page was fetched.

## 1. The thirteen named people: status in the second half of 2026, and what each one recommends

### Takeaway
Eleven of the thirteen still publish on this subject in the second half of 2026. Josh Goldberg stepped back in August 2026 and wrote nothing on agents. Kent Beck moved to newsletter.kentbeck.com. HumanLayer (Dex Horthy) joined Factory in November 2026. No primary page by Boris Cherny or Thariq Shihipar was fetched.

### Cited Findings

**Simon Willison (active, newest post 13 Dec 2026)**
- [P] The tag page for coding agents shows posts on 13 Dec, 8 Dec, 29 Nov, 24 Nov and 17 Nov 2026. — [simonwillison.net/tags/coding-agents](https://simonwillison.net/tags/coding-agents/)
- [P] His guide "Agentic Engineering Patterns" has three chapters on tests: "Red/green TDD", "First run the tests" and "Agentic manual testing". The index page names no linter, type checker, hook, skill, MCP or AGENTS.md. The page shows no dates. — [guide index](https://simonwillison.net/guides/agentic-engineering-patterns/)
- [P] He recommends red/green TDD. The agent writes the tests first and confirms that they fail. "It's important to confirm that the tests fail before implementing the code to make them pass." — [Red/green TDD](https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/)
- [P] 14 Mar 2026: "I think tests are no longer even remotely optional." He starts each session with the test command and "use red-green TDD". He adds a manual check: "just because the test suite passes doesn't mean that the web server will boot." He tells the agent to start the server and use curl. He built Showboat to record the manual tests. He calls sandboxing "the most important thing". — [Pragmatic Summit notes](https://simonwillison.net/2026/Mar/14/pragmatic-summit/)
- [P] 17 Nov 2026: he describes an "external sandbox" pattern with an HTTP allow-list proxy. 16 Oct 2026: he quotes the Claude Code team post on code review with no comment of his own. — [tag page](https://simonwillison.net/tags/coding-agents/), [16 Oct 2026 quote](https://simonwillison.net/2026/Oct/16/code-review/)
- The latest fetched post that gives his own advice on tests is 14 Mar 2026. That is older than June 2026.

**Birgitta Böckeler (active in 2026, date of latest memo not confirmed)**
- [P] 2 Apr 2026, "Harness engineering for coding agent users". The harness is "everything in an AI agent except the model itself". Guides steer before the agent acts (feedforward). Sensors observe after the agent acts (feedback). Controls are computational (deterministic: tests, linters, type checkers, structural analysis) or inferential (LLM review, AGENTS.md, skills). — [martinfowler.com](https://martinfowler.com/articles/harness-engineering.html)
- [P] Tools that she names: `npx eslint`, `semgrep`, coverage runs, `dep-cruiser`, ArchUnit in a pre-commit hook or an agent hook, a `/code-review` skill, OpenRewrite code mods, language servers. She calls mutation tests and structural tests "underused in the past". — [same](https://martinfowler.com/articles/harness-engineering.html)
- [P] "TDD inside the agent loop - theater or actual value?" (page shows no date). Five batches of small greenfield tasks. She found "no clearly discernable difference" between TDD runs and non-TDD runs. Mutation scores did not differ. No run followed TDD perfectly. TDD runs used about 8.5x, 2.96x and 4.89x the tokens (small, medium, large task). She stopped the instruction to write tests first. She recommends mutation tests, static analysis and "Approved Scenarios" in its place. — [martinfowler.com](https://martinfowler.com/articles/exploring-gen-ai/tdd-in-the-agent-loop.html)

**Geoffrey Huntley (active, newest post 14 Dec 2026)**
- [P] 14 Dec 2026, "automatically verifying software via loops of agony". Example-based unit tests "only test what you specify, so edge cases slip through." He recommends property-based tests: Hegel for backend code, Bombadil for web applications, plus the Antithesis skills to build a property catalog first. "these models currently suck at writing properties", so a domain expert must choose the properties. Fault injection is for Linux (netem, clock skew). He treats formal methods with caution. — [ghuntley.com/agony](https://ghuntley.com/agony/)
- [P] 12 Nov 2026: "The best way to stop it closing on bad output is deterministic checks." "These aren't skills. This is engineering again." "You can block a git push if the software doesn't compile." He adds static analysis for domain boundaries. — [ghuntley.com/answer](https://ghuntley.com/answer/)
- [P] 9 Oct 2026: for tools that the model already knows, "They don't need any skills or an MCP to get outcomes. You can just use the CLI." For new tools, tune the `--help` text. — [ghuntley.com/tier](https://ghuntley.com/tier/)

**Armin Ronacher (active, newest post 13 Dec 2026)**
- [P] 23 Jun 2026, "The Coming Loop". Harness loops work when output is disposable or a machine can check it (ports, performance work, security scans). "The harness just needs some signal that lets it continue." For code that he cares about, loops add defensive code: "If each iteration adds another small defense, the system slowly becomes less understandable while appearing more robust." His fix is design: "make the malformed case unrepresentable." He names no linter or type checker. — [lucumr.pocoo.org](https://lucumr.pocoo.org/2026/6/23/the-coming-loop/)
- [P] 6 Oct 2026, "What is Codemode". His earlier advice was scripts and CLIs over MCP. He now adds Codemode (sandboxed JavaScript on the harness side). Pi hides MCP tools behind Codemode with progressive discovery. He says MCP fits poorly today (no structured output, inconsistent results). — [lucumr.pocoo.org](https://lucumr.pocoo.org/2026/10/6/codemode/)

**Kent Beck (active, moved)**
- [P] tidyfirst.substack.com now redirects to newsletter.kentbeck.com. The header still reads "Software Design: Tidy First?". A post on 28 Oct 2026 announces a new name. The new name was not on the fetched page. Newest post: 14 Dec 2026. — [archive](https://newsletter.kentbeck.com/archive)
- [P] 4 Dec 2026, "Human Needs >> Genie Needs". After 18 months of "augmented development" he reports: "I hated having to double check that the genie hadn't faked a call to an external service". The post gives no advice on tests, TDD or lint. — [newsletter.kentbeck.com](https://newsletter.kentbeck.com/p/human-needs-genie-needs)
- [P] 13 Oct 2026, "Decompose Run-On Tests" is his latest post on tests by title. The body was not fetched. — [archive](https://newsletter.kentbeck.com/archive)

**Matt Pocock (active)**
- [P] "Essential AI coding feedback loops for TypeScript projects" (metadata `updatedAt: 2026-01-16`, older than June 2026). TypeScript "is essentially free feedback for your AI." Scripts: `"typecheck": "tsc"`, `"test": "vitest"`. A Husky pre-commit hook runs `npx lint-staged`, then `npm run typecheck`, then `npm run test`. "If any step fails, the commit is blocked and the AI gets an error message." lint-staged runs Prettier. ESLint is optional. — [aihero.dev](https://www.aihero.dev/essential-ai-coding-feedback-loops-for-type-script-projects)
- [P] 17 Sep 2026, interview with Orosz. He is mixed on TDD with agents: "agents have longer context windows, so Matt has started to ask agents to produce proof that their code works". His "grill me" skill "instructs an agent to interview the user relentlessly". — [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/ai-skills-with-matt-pocock)
- [P] His Ralph loop has a step to "check that the tests pass (via pnpm test)". — [Pragmatic Engineer, 14 Jul 2026](https://newsletter.pragmaticengineer.com/p/what-is-loop-engineering)
- [P] Thoughtworks put mattpocock/skills in Trial (Nov 2026) and warns against adoption of a whole skill library with no review. — [Radar](https://www.thoughtworks.com/radar/tools/mattpocock-skills)

**Jesse Vincent (active, newest post 9 Dec 2026)**
- [P] Already known: the October 2025 Superpowers post. New: Superpowers 6.4 (21 Sep 2026) and 7.0 (9 Oct 2026). Version 7.0 has "a completely rebuilt brainstorming experience". Version 6.4.2 "redid our planning process to work better with the latest models." The 7.0 post says nothing on TDD, hooks or evals. — [What a year](https://blog.fsck.com/2026/10/09/what-a-year/), [blog index](https://blog.fsck.com/)
- [P] 5 Oct 2026, "Today at work": his AI colleagues merged a change to main with no proper review. The body was not fetched. — [blog index](https://blog.fsck.com/)

**Dex Horthy and HumanLayer (active until Nov 2026, then moved)**
- [P] 4 Nov 2026: "HumanLayer is joining Factory". The product goes open source. The post does not say where Dex will publish. — [humanlayer.dev](https://www.humanlayer.dev/blog/humanlayer-joins-factory)
- [P] Dex posts in 2026: "Getting Claude to Actually Read Your CLAUDE.md" (17 Mar), a "show-me" skill (12 Aug). His post "Context-Efficient Backpressure for Coding Agents" is from 9 Dec 2025, older than June 2026. — [blog index](https://www.humanlayer.dev/blog)
- [P] 12 Mar 2026, Kyle (HumanLayer), "Skill Issue: Harness Engineering for Coding Agents". A Stop hook runs the Biome formatter and the TypeScript typecheck in parallel. Success is silent. On failure the hook shows only the errors, and exit code `2` makes the agent continue. "Now we swallow the output and only surface errors." A full test suite of 5+ minutes at session end did not work, so they run a subset. Their CLAUDE.md is under 60 lines. They replaced the Linear MCP server with a small CLI wrapper. — [humanlayer.dev](https://www.humanlayer.dev/blog/skill-issue-harness-engineering-for-coding-agents)

**Hamel Husain (active, newest post 20 Oct 2026, different subject)**
- [P] His 2026 posts are on evals for AI products, not on guardrails for coding agents. "Evals Skills for Coding Agents" (2 Mar 2026, modified 31 Aug 2026) ships skills that audit an eval pipeline. "These skills are only a starting point." — [hamel.dev](https://hamel.dev/), [evals-skills](https://hamel.dev/blog/posts/evals-skills/)

**Boris Cherny and Thariq Shihipar (Claude Code team)**
- [P] Already known: Thariq's post on how the team uses skills. Pocock built "grill me" after Thariq described an agent that interviews its user. — [Pragmatic Engineer, 17 Sep 2026](https://newsletter.pragmaticengineer.com/p/ai-skills-with-matt-pocock)
- [P] Orosz quotes Cherny: "My job is to write loops." — [Pragmatic Engineer, 14 Jul 2026](https://newsletter.pragmaticengineer.com/p/what-is-loop-engineering)
- [V] 22 Jul 2026, Anthropic (Delba de Oliveira): "a verification loop is an iterative process where Claude checks and attempts to fix the work". It names a built-in `/verify` skill, the toolchain (linters, type checkers, tests) with the commands in CLAUDE.md, and chains such as `/code-review`, `/simplify`, `/verify`. It gives no measured figures. "Chained verification loops can increase token spend". — [claude.com](https://claude.com/blog/building-verification-loops-in-claude-code-with-skills)
- [V] October 2026, "How the Claude Code team does code review" (Osmani, Lunt, Wang). Review "runs continuously, more like spellcheck while you write." "Most changes have been reviewed and fixed by Claude at least once before a human is asked to look." — quoted at [simonwillison.net, 16 Oct 2026](https://simonwillison.net/2026/Oct/16/code-review/)

**Josh Goldberg (stepped back)**
- [P] 10 Aug 2026, "Stepping Back from Open Source (Mostly)". He reviews typescript-eslint pull requests "a few times a month" and calls the project "fairly sedentary". He checks Flint weekly. The post does not mention AI or agents. His last posts on linters are from March to June 2025. — [joshuakgoldberg.com](https://www.joshuakgoldberg.com/blog/stepping-back-from-open-source-mostly), [blog index](https://www.joshuakgoldberg.com/blog/)

**Gergely Orosz (active)**
- [P] 14 Jul 2026, "What is 'loop engineering?'". It collects loop reports from named engineers, for example a nightly end-to-end test agent that "keeps iterating until it passes or hits a retry cap and escalates." The text after the first sections is behind a paywall. — [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/what-is-loop-engineering)

**Addy Osmani (active, newest blog post 14 Sep 2026)**
- [P] 8 Aug 2026, "Agentic Code Quality". Use "a broader, but intentionally chosen, set of checks": type checks, unit, property and acceptance tests, mutation tests, complexity metrics, architecture rules in ESLint, security scans. Back pressure "exists throughout the loop, not as a single review at the very end of all the work." — [addyosmani.com](https://addyosmani.com/blog/agentic-code-quality/)
- [P] 27 Aug 2026, "Audit your Agent files". If a rule must always hold, "encode it in a test, hook, or permission". Delete rules that repeat the README, generic advice, and rules "added after each error and never removed". "Installing a useful skill and keeping it forever are separate decisions." Hooks add latency to each session. — [addyosmani.com](https://addyosmani.com/blog/audit-your-agent-files/)
- [P] Other 2026 posts: Loop Engineering (7 Jun), Agentic Code Review (15 Jun), Own the Outer Loop (15 Jul), Practical Loop Engineering (14 Aug), Brownfield Agentic Engineering (14 Sep). — [blog index](https://addyosmani.com/blog/)

### Inferences
- For a TypeScript, Vitest and Playwright stack, Pocock and Kyle (HumanLayer) give the two most direct recipes. Pocock gates the commit. Kyle gates the stop.
- Willison, Ronacher and Beck write about tests and design. None of the three names a linter or a type checker on the fetched pages.
- Osmani is a co-author of an Anthropic post in October 2026, and his own blog stopped on 14 Sep 2026. A move to Anthropic is possible. No fetched page confirms it.

### Gaps
- No primary page by Boris Cherny or Thariq Shihipar was fetched. The claim that verification gives "2-3x" quality appeared only in search snippets. Not confirmed.
- The date of the Böckeler TDD memo is not on the page. Her "Harness Engineering - first thoughts" (17 Feb 2026) was not fetched.
- aihero.dev/posts returned 404. The newest date on aihero.dev is not confirmed.
- Kent Beck: the new name of the newsletter is not confirmed.

## 2. Other primary sources of 2026 that the list omits (five)

### Takeaway
Two February 2026 posts started the term "harness engineering". The Thoughtworks Radar and the Anthropic blog then became the reference pages for guardrail practice.

### Cited Findings
- [P] **Mitchell Hashimoto**, 5 Feb 2026. He named the practice: "anytime you find an agent makes a mistake, you take the time to engineer a solution." "If you give an agent a way to verify its work, it more often than not fixes its own mistakes and prevents regressions." Each line of the Ghostty AGENTS.md "is based on a bad agent behavior". — [mitchellh.com](https://mitchellh.com/writing/my-ai-adoption-journey)
- [V] **Ryan Lopopolo, OpenAI**, 11 Feb 2026. Layer rules "are enforced mechanically via custom linters (Codex-generated, of course!) and structural tests." "we write the error messages to inject remediation instructions into agent context." "instead of treating AGENTS.md as the encyclopedia, we treat it as the table of contents" (about 100 lines). Claims: about one million lines, about 1,500 pull requests in five months, three to seven engineers. — [openai.com](https://openai.com/index/harness-engineering/)
- [P] **Kyle at HumanLayer**, 12 Mar 2026. The most concrete Claude Code recipe (Stop hook, silent success, CLI over MCP). He credits the term to "Viv". — [humanlayer.dev](https://www.humanlayer.dev/blog/skill-issue-harness-engineering-for-coding-agents)
- [P] **Thoughtworks Technology Radar**, Vol. 34 (15 Apr 2026) and Vol. 35 (4 Nov 2026). It is the only source that ranks these practices by ring. See section 6. — [Radar techniques](https://www.thoughtworks.com/radar/techniques)
- [V] **Anthropic blog for Claude Code** (Delba de Oliveira, 22 Jul 2026, and the code review post of October 2026). It is the vendor reference for verification skills. — [claude.com](https://claude.com/blog/building-verification-loops-in-claude-code-with-skills)

### Inferences
- Hashimoto and Osmani disagree on one point. Hashimoto adds a line for each bad behavior. Osmani lists "rules added after each error and never removed" as a thing to delete.

### Gaps
- Mario Zechner (Pi) appears in the Radar (Pi, Trial, Nov 2026) and in the Ronacher post. No page by him was fetched.
- Viv Trivedy is named as the source of the term. No page by him was fetched.

## 3. "Back pressure" and "harness engineering": which checks, in which order, at which point

### Takeaway
Back pressure is each deterministic or semantic check that stops a loop from an accept of bad output. The writers agree on the order: cheap deterministic checks first and early, LLM review later, human review last and by risk. They differ on the trigger point: the stop (HumanLayer), the commit (Pocock, Huntley), or all through the session (Osmani, Thoughtworks).

### Cited Findings
- [P] Definition: the harness is "everything in an AI agent except the model itself". Feedback alone lets the agent repeat a mistake. Feedforward alone means that no rule is checked. — [Böckeler, 2 Apr 2026](https://martinfowler.com/articles/harness-engineering.html)
- [P] Definition: "coding agent = AI model(s) + harness". Success is "strongly correlated" with the ability of the agent to verify its own work. — [Kyle, HumanLayer, 12 Mar 2026](https://www.humanlayer.dev/blog/skill-issue-harness-engineering-for-coding-agents)
- [P] Checks by point in time, Böckeler:
  - Before commit: linters, fast tests, a basic review agent, then human review.
  - After integration: the fast checks again, plus mutation tests and broader review skills.
  - Continuous: drift sensors (dead code, coverage quality, dependency scans). — [martinfowler.com](https://martinfowler.com/articles/harness-engineering.html)
- [P] At stop: formatter plus typecheck in parallel on each Stop, a coverage check in a Stop hook, a test subset. Playwright or agent-browser for the UI. — [HumanLayer](https://www.humanlayer.dev/blog/skill-issue-harness-engineering-for-coding-agents)
- [P] At commit: `lint-staged`, then `typecheck`, then `test` in a Husky pre-commit hook. — [Pocock](https://www.aihero.dev/essential-ai-coding-feedback-loops-for-type-script-projects)
- [P] At push, then deeper: compile gate, then static analysis for domain boundaries, then unit tests plus property-based tests, then system tests. This order is read from the structure of the post. The post states no order. — [Huntley, 12 Nov 2026](https://ghuntley.com/answer/)
- [P] In the session: Thoughtworks recommends deterministic checks in the session, before the commit, not only after it. "failures trigger timely self-correction". — [Radar, Feedback sensors for coding agents, Trial, Apr 2026](https://www.thoughtworks.com/radar/techniques/feedback-sensors-for-coding-agents)
- [P] Mutation tests in the loop: the agent can run them in its own loop. Target one package or the changed code, because a full run is slow. Named tools: Stryker, Pitest, cargo-mutants. — [Radar, Mutation testing, Adopt, Nov 2026](https://www.thoughtworks.com/radar/techniques/mutation-testing)
- [P] Message design: write the sensor output for the model. A lint message can carry the fix instruction. — [Böckeler](https://martinfowler.com/articles/harness-engineering.html), [OpenAI](https://openai.com/index/harness-engineering/), [Radar, Habit Hooks, Assess, Nov 2026](https://www.thoughtworks.com/radar/tools/habit-hooks)
- [P] Manual run after green tests: start the server and call it. — [Willison, 14 Mar 2026](https://simonwillison.net/2026/Mar/14/pragmatic-summit/)
- [P] Limit of back pressure: a signal that rewards "it runs" does not catch design erosion. — [Ronacher, 23 Jun 2026](https://lucumr.pocoo.org/2026/6/23/the-coming-loop/)
- [P] Open problem: "If sensors never fire, is that a sign of high quality or inadequate detection mechanisms?" — [Böckeler](https://martinfowler.com/articles/harness-engineering.html)

### Inferences
- For one developer with no CI, the "after integration" tier has no home. The local equivalents are the Stop hook, the pre-commit hook and a scheduled local run.
- A composite order that fits all the sources: (1) format and typecheck at each stop, (2) lint and a test subset at stop or commit, (3) full Vitest at commit, (4) Playwright and mutation tests (Stryker, scoped to the diff) before a merge, (5) a review agent, (6) human review by risk.
- Huntley's fault injection is for Linux. It does not fit Windows 11 with no VM. Property-based tests do fit.
- No fetched source measures per-edit hooks against Stop hooks.

### Gaps
- Dex Horthy's own back pressure post (9 Dec 2025) was not fetched. Kyle's post covers its content.
- Huntley's "pyramid of backpressure" appears only as an image caption. Its layers are not confirmed.

## 4. Where they disagree

### Takeaway
The sharpest split is on TDD inside the agent loop. On MCP, the writers converge on "CLI first, MCP behind progressive disclosure". On context files, they converge on "lean and on demand", with Hashimoto as the partial exception.

### Cited Findings

**MCP versus skills plus CLI**
- [P] Huntley: a good CLI needs no skill and no MCP. A skill pack adds friction. — [9 Oct 2026](https://ghuntley.com/tier/)
- [P] Huntley, two months later, tells readers to install the Hegel, Bombadil and Antithesis skill packs first. — [14 Dec 2026](https://ghuntley.com/agony/)
- [P] HumanLayer: use the CLI for well-known tools. "if you're not actively using a server which provides a large number of tools, turn it off." MCP tool text enters the system prompt, so it is an injection path. — [12 Mar 2026](https://www.humanlayer.dev/blog/skill-issue-harness-engineering-for-coding-agents)
- [P] Ronacher: bash can only compose programs. Codemode complements it. MCP must move to structured output. — [6 Oct 2026](https://lucumr.pocoo.org/2026/10/6/codemode/)
- [P] Thoughtworks: harnesses now defer the context cost of MCP tools until use. "Programmatic tool calling" is in Assess. — [Radar](https://www.thoughtworks.com/radar/techniques/progressive-context-disclosure), [Radar techniques](https://www.thoughtworks.com/radar/techniques)

**Test-first versus test-after**
- [P] For test-first: Willison ("the chances of you getting code that works go up so much if they're writing the test first"). — [14 Mar 2026](https://simonwillison.net/2026/Mar/14/pragmatic-summit/)
- [P] Against a TDD instruction: Böckeler (no clear difference, 3x to 8.5x tokens). — [martinfowler.com](https://martinfowler.com/articles/exploring-gen-ai/tdd-in-the-agent-loop.html)
- [P] In the middle: Pocock ships a `/tdd` skill and now asks for proof "with or without TDD". — [17 Sep 2026](https://newsletter.pragmaticengineer.com/p/ai-skills-with-matt-pocock)
- [S] The studies favor independence of the tests from the code, not a ritual. See section 5 (arXiv 2607.05139 and 2605.17242).

**Many small rules versus few**
- [P] Many: Hashimoto, one line for each bad behavior. — [5 Feb 2026](https://mitchellh.com/writing/my-ai-adoption-journey)
- [P] Few: HumanLayer ("Less (instructions) is more", under 60 lines). OpenAI (about 100 lines as a table of contents). Osmani (audit and delete). — [HumanLayer](https://www.humanlayer.dev/blog/skill-issue-harness-engineering-for-coding-agents), [OpenAI](https://openai.com/index/harness-engineering/), [Osmani](https://addyosmani.com/blog/audit-your-agent-files/)
- [P] Thoughtworks: "Agent instruction bloat" is in Caution in April and November 2026. The fix is to convert an instruction to a deterministic hook or check, and to delete instructions that a new model does not need. — [Radar](https://www.thoughtworks.com/radar/techniques/agent-instruction-bloat)

**Always-loaded context files versus on-demand skills**
- [P] Thoughtworks moved "Progressive context disclosure" from Trial (Apr 2026) to Adopt (Nov 2026). — [Radar](https://www.thoughtworks.com/radar/techniques/progressive-context-disclosure)
- [P] The counterweight: "Agent skill cognitive surrender" is in Caution (Nov 2026). Unreviewed skill text can reach the execution path, and generic skills go stale as models improve. — [Radar](https://www.thoughtworks.com/radar/techniques/agent-skill-cognitive-surrender)
- [P] Osmani: skill names and descriptions load in a budget that defaults to 1% of the context window. Test a removal with a real task. — [27 Aug 2026](https://addyosmani.com/blog/audit-your-agent-files/)

**Review by a second agent versus deterministic checks**
- [P] Deterministic first: Huntley ("These aren't skills. This is engineering again."). — [12 Nov 2026](https://ghuntley.com/answer/)
- [P] Both, by cost: Böckeler. Computational checks are cheap enough for each change. Inferential checks cost more and are not deterministic. — [2 Apr 2026](https://martinfowler.com/articles/harness-engineering.html)
- [V] Agent review as the default: OpenAI ("we've pushed almost all review effort towards being handled agent-to-agent") and Anthropic (Claude reviews before a human). — [OpenAI](https://openai.com/index/harness-engineering/), [Willison quote](https://simonwillison.net/2026/Oct/16/code-review/)
- [P] The risk: Ronacher fears that the human becomes "a messenger". Jesse Vincent reports an unreviewed merge by agents. — [Ronacher](https://lucumr.pocoo.org/2026/6/23/the-coming-loop/), [Vincent](https://blog.fsck.com/)
- [P] Thoughtworks: "Human-in-the-loop theater" is in Caution. "Risk-tiered human oversight" is in Trial. — [Radar techniques](https://www.thoughtworks.com/radar/techniques)

### Inferences
- The two vendors promote agent review. The independent writers put deterministic checks first. The one study with a head-to-head result (arXiv 2611.29162) favors a located, external checker over LLM review.
- "Lint leakage" (lint rules written as prose in a context file, 62% of files in arXiv 2606.15828) supports the move of style rules from CLAUDE.md to ESLint.

### Gaps
- No fetched source compares a Stop hook with a pre-commit hook by measurement.
- Jesse Vincent's current position on mandatory TDD in Superpowers 7.0 is not confirmed.

## 5. The non-vendor evidence, 2025 to 2026

### Takeaway
No reliable causal estimate of productivity exists for 2026 tools. The evidence that is specific to guardrails is small and mostly preprint. It supports located external feedback, type feedback over test-only feedback, tests that are independent of the code, and short context files.

### Cited Findings

**METR**
- [S] The 2025 study, as restated by METR: AI use made tasks 19% longer, CI +2% to +39%. — [METR, 24 Feb 2026](https://metr.org/blog/2026-02-24-uplift-update/)
- [S] Follow-up, 24 Feb 2026: 57 developers (10 from the first study, 47 new), 143 repositories, 800+ tasks. Change in task time: -18% for the 10 (95% CI -38% to +9%) and -4% for the 47 (CI -15% to +9%). METR calls it "an unreliable signal". 30% to 50% of developers did not submit tasks that they did not want to do with no AI. Pay fell from $150 to $50 per hour. METR treats the estimate as a likely lower bound. — [same](https://metr.org/blog/2026-02-24-uplift-update/)
- [S-survey] 11 May 2026: 349 technical workers, convenience sample, fieldwork February to April 2026. Self-reported value uplift has medians of 1.4x to 2x. Self-reported speed change has a median of 3x. "survey results are not necessarily grounded in reality." The earlier study found that developers overestimated the effect by 40 percentage points. — [METR](https://metr.org/blog/2026-05-11-ai-usage-survey/)

**DORA (sponsor: Google)**
- [S-survey] The 2025 report (23 Sep 2025): nearly 5,000 respondents. 90% use AI at work. Median two hours a day. Over 80% report a productivity gain. 59% report a positive effect on code quality. Trust: 24% "a great deal" or "a lot", 30% "a little" or "not at all". AI adoption now links to higher throughput. — [Google blog](https://blog.google/technology/developers/dora-report-2025/)
- [S-survey] Core claim: "AI's primary role is as an amplifier, magnifying an organization's existing strengths and weaknesses." — [dora.dev](https://dora.dev/research/2025/dora-report/)
- On the fetch date, dora.dev lists 2025 as its newest report. No 2026 edition is listed. — [dora.dev/research](https://dora.dev/research/)

**Stack Overflow Developer Survey 2026 (sponsor: Stack Overflow)**
- [S-survey] 30,903 respondents, 169 countries. 80% use AI at least one hour a day. 62% are favorable. Trust is conditional: 48.0% trust the output only when they can verify it with ease. 6.6% trust it for important decisions. 12.3% do not trust it for most tasks. — [survey.stackoverflow.co/2026](https://survey.stackoverflow.co/2026/)
- [S-survey] Coding agents in use: Claude Code 66%, GitHub Copilot 59%. 58.1% use AI to write or improve tests. — [AI section](https://survey.stackoverflow.co/2026/ai)

**JetBrains State of Developer Ecosystem 2026 (sponsor: JetBrains)**
- [S-survey] As reported on 24 Nov 2026: more than half use agents in more than 60% of their tasks. 58% spend more time on code review. 42% spend more time on correction or rewrite. 46% report a lower sense of code ownership. — [SD Times](https://sdtimes.com/softwaredev/state-of-developer-ecosystem-report-2026/)

**arXiv: static analysis, type and test feedback**
- [S] arXiv 2611.29162 (22 Nov 2026, one author, preprint). 25 pull requests, 31 planted defects, ten projects, three models, 5 runs each. Repair rate alone versus with located findings from an external checker: 39% to 84% (small model 26% to 69%, large 45% to 93%), p < 0.001. Agents often "fixed" a defect by deletion of the new file (large model: 44 of 125 runs). Nine free static tools found 8 of 31 defects. The checker is a commercial product and the paper has a funding note. — [arxiv.org](https://arxiv.org/abs/2611.29162)
- [S] arXiv 2606.01522 (Krishnamurthi and Flatt, 1 Jun 2026, cs.PL preprint). More detail in a type error improved repair. A type system in the loop helped more than test failures alone. The abstract gives no numbers. — [arxiv.org](https://arxiv.org/abs/2606.01522)
- [S] arXiv 2606.26979 (ISSTA 2026). Static call and inheritance facts as comments: Func@5 +2.2 points, 1.6 fewer rounds, Pass@1 +3.4 points, about half the run-to-run variance, about 10% more input tokens. — [arxiv.org](https://arxiv.org/abs/2606.26979)
- [S] arXiv 2607.05139 (6 Jul 2026, preprint). Tests that an LLM writes after faulty code detect the fault in 14% of cases, against 25% for tests written independently. — [arxiv.org](https://arxiv.org/abs/2607.05139)
- [S] arXiv 2605.17242 (ASE 2026). 20 web applications, two agents, three TDD designs. Acceptance-test-driven loops improved accuracy by 15.5 to 23.7 points with capable models. — [arxiv.org](https://arxiv.org/abs/2605.17242)

**arXiv: repository context files**
- [S] Already known: Gloaguen et al., arXiv 2602.11988.
- [S] arXiv 2601.20404 (v2 30 Mar 2026). 10 repositories, 124 pull requests. With AGENTS.md: median runtime 28.64% lower, output tokens 16.58% lower, "comparable task completion behavior". — [arxiv.org](https://arxiv.org/abs/2601.20404)
- [S] arXiv 2607.27250 (REALM 2026 workshop). Claude Code and Codex, 17 tasks, 3 repositories, 288 runs. Context files did not change correctness in a measurable way. The bound is 10 to 15 points. — [arxiv.org](https://arxiv.org/abs/2607.27250)
- [S] arXiv 2606.15828 (SCAM 2026). 100 popular repositories. Lint Leakage in 62% of files, Context Bloat in 42%, Skill Leakage in 35%. — [arxiv.org](https://arxiv.org/abs/2606.15828)
- [P] Two more preprints, read only through Osmani: prose summaries answered 4 of 45 questions on code behavior and the source answered 27 of 45 (arXiv 2607.09691). A generic skill was more useful than a personal one for 13 developers and 206 sessions (arXiv 2608.10319). — [Osmani, 27 Aug 2026](https://addyosmani.com/blog/audit-your-agent-files/)

### Inferences
- The studies and the practitioners agree on three points: feedback must name the location, a type checker in the loop pays off, and a context file changes cost and behavior more than correctness.
- arXiv 2607.05139 gives the best argument for test-first or for tests from a separate agent. A test written after the code inherits the fault.
- Böckeler's null result and the ASE 2026 gain do not conflict. Her tasks were small unit-level logic. The ASE paper used acceptance tests in a browser.
- The surveys show high use with conditional trust. That pattern supports local verification over review by reading.

### Gaps
- No 2026 DORA report was found.
- The JetBrains research blog returned HTTP 403. The figures "90% weekly, 68% daily, more than 15,000 developers" come from search snippets. Not confirmed. The SD Times page gives no sample size.
- The Stack Overflow publication date (reported as October 2026) is not on the fetched page.
- arXiv 2607.09691 and 2608.10319 were not fetched.
- The sample of the first METR study is not restated on the fetched page.
- No study was found that measures hooks (per edit against at stop) or mutation tests inside an agent loop.

## 6. Thoughtworks Technology Radar, the 2026 volumes

### Takeaway
Vol. 35 (4 Nov 2026) puts mutation tests, agent sandboxing and progressive context disclosure in Adopt. It puts instruction bloat, wholesale skill adoption and "human-in-the-loop theater" in Caution. The Radar now uses the name Caution in place of Hold.

### Cited Findings
- [P] Vol. 35, Techniques, **Adopt**: Agent sandboxing, Mutation testing, Path-to-production mapping, Post-quantum cryptography, Progressive context disclosure, Threat modeling. — [Radar techniques](https://www.thoughtworks.com/radar/techniques)
- [P] Vol. 35, Techniques, **Trial** (agent items): Agent plugin marketplace, Agent-maintained knowledge bases, Anchoring coding agents to a reference application, Coding harness for general-purpose agents, Feedback flywheel, Graph-grounded codebase reasoning, Grilling, Interactive visual plans with agents, Risk-tiered human oversight, Self-improving harness, Stateful guardrails, Subagents for better context management, Unattended overnight agentic builds. — [same](https://www.thoughtworks.com/radar/techniques)
- [P] Vol. 35, Techniques, **Assess** (agent items): Agent pipeline responsibility, Agent suggestion box, Context profiling, Enterprise harness, Harness quality evaluation, Local coding models, Production-aware coding agents, Programmatic tool calling, Tests as data over tests as code. — [same](https://www.thoughtworks.com/radar/techniques)
- [P] Vol. 35, Techniques, **Caution**: Agent instruction bloat, Agent skill cognitive surrender, AI-accelerated shadow IT, AI-driven documentation sprawl, Blanket frontier model usage, Coding throughput as a measure of productivity, Human-in-the-loop theater, Meat proxy, Naive context compression, Stacked pull requests. — [same](https://www.thoughtworks.com/radar/techniques)
- [P] Vol. 35, Tools, **Adopt**: mise, OpenAI Codex, OpenCode. **Trial** includes ast-grep, Beads, mattpocock/skills, OpenSpec, Pi, Agent Package Manager. **Assess** includes Habit Hooks, Vale, zizmor, nono.sh, Entire CLI. No tool is in Caution. — [Radar tools](https://www.thoughtworks.com/radar/tools)
- [P] Vol. 34 (15 Apr 2026) items seen through blip pages: Feedback sensors for coding agents (Trial), Curated shared instructions for software teams (Adopt), Context engineering (Adopt), Agent Skills (Trial), Mutation testing (Trial), Progressive context disclosure (Trial), Agent instruction bloat (Caution). — [Feedback sensors](https://www.thoughtworks.com/radar/techniques/feedback-sensors-for-coding-agents), [Progressive context disclosure](https://www.thoughtworks.com/radar/techniques/progressive-context-disclosure), [Mutation testing](https://www.thoughtworks.com/radar/techniques/mutation-testing), [Agent instruction bloat](https://www.thoughtworks.com/radar/techniques/agent-instruction-bloat)
- [P] Earlier rings that still stand: AGENTS.md (Trial, Nov 2025), Spec-driven development (Assess, Nov 2025). Neither is a blip in Vol. 35. — [Radar techniques](https://www.thoughtworks.com/radar/techniques)
- [P] Mutation testing moved from Trial to Adopt because AI-written code and tests make coverage "easy to inflate". The April text calls mutation tests "the most honest signal" for a suite. — [Mutation testing](https://www.thoughtworks.com/radar/techniques/mutation-testing)
- [P] Harness quality evaluation (Assess): test each deterministic guardrail with its own test suite, and evaluate skills and plugins with PluginEval. Run the evaluation on a schedule. — [Radar](https://www.thoughtworks.com/radar/techniques/harness-quality-evaluation)
- [P] Habit Hooks (Assess): it runs ESLint, Knip, jscpd, Ruff and others, and maps each violation to the code smell behind it, so the agent fixes the "actual design problem". — [Radar](https://www.thoughtworks.com/radar/tools/habit-hooks)

### Inferences
- For the reader's stack, the Adopt items that work locally are mutation tests (Stryker for TypeScript), a sandbox for the agent, and a lean CLAUDE.md with on-demand skills.
- "Feedback sensors for coding agents" is not in Vol. 35. Mutation tests in Adopt and Habit Hooks in Assess carry the same idea forward.
- The ring for Claude Code is not confirmed. It is not in the Vol. 35 tools list. A blip that does not change can drop off the current edition.

### Gaps
- The Vol. 34 PDF did not load (timeout). The full ring list for April 2026 and the theme text ("putting coding agents on a leash", seen only in a search snippet) are not confirmed.
- The ring of "Ralph loop" (on the Radar in April 2026, per a search snippet) is not confirmed.
- The Platforms and the Languages and Frameworks quadrants were not fetched.
