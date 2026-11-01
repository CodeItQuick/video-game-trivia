# Agent Specs & Planning: Practice Evidence

- **Area:** `agent_specs`
- **Banks:** `domain/src/agent_specs_questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-11-01

This area was opened on 2026-11-01 by QUIZ-329, for the Agent Specs & Planning
branch of the AI-Assisted Developer track (E25). It covers what a developer
writes before a hand-off to a coding agent: the specification, the plan, the
breakdown into tasks, and acceptance criteria that the agent can check. The
subject is the document written before the run, not the run itself.

**Every claim names the model generation it was measured on**, in the claim or
in the boundary, on the `prompting` reading in the skill's Scope section. Where
a paper does not name its model, the boundary says so and names the year. A
claim about GPT-4 plans in 2023 says nothing certain about a 2026 agent.

**The overlap line (ADR 0003), drawn before any claim was graded.** The ledger
that grades a claim owns its subject. This ledger owns the document written
before the run. Four neighbours already own parts of the subject:

- **`prompting` keeps** the wording and format of one prompt: format
  sensitivity (`prompting-13` to `-17`), specificity and length (`-37`, `-77`),
  test cases inside one prompt (`-30`), and the delivery of requirements over
  several turns of a conversation (`-58` to `-62`). This ledger grades the
  content, structure and completeness of a task specification, an issue or a
  plan that an agent receives before it starts.
- **`agentic_coding` keeps** checkpoints during a run, human guidance inside
  the loop and one-shot delegation (`-47`, `-50`), context and rule files
  (`-14` to `-19`), verifier gaming (`-42`) and constraints enforced in the
  environment (`-39`). A plan or a test that the developer writes before the
  run is graded here. What the agent and the developer do while it runs is
  not.
- **`ai_code_review` keeps** tests that clarify intent for a reviewer
  (`ai_code_review-23`) and the belief that passing tests mean correct code
  (`-39`). This ledger grades tests and formal specifications as the
  acceptance criteria handed to the agent.
- **`llm_fundamentals` keeps** self-correction without external feedback
  (`llm_fundamentals-31`). The plan-verification claims below measure whether a
  plan is executable or followed, not whether a model corrects itself.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| agent_specs-01 | A fine-grained, structured pseudocode specification makes generated code more stable and higher in quality than a natural-language specification of the same project | moderate | GPT-5, DeepSeek-V3.1 and Qwen-3.7 on five medium-sized projects in several languages, 2026. One study | [1] | `mid.ts#1:key` |
| agent_specs-02 | Of four specification granularities, line, function, module and project, the module level gave the best balance of code quality, stability and token use | moderate | The same 2026 study as `-01`. Coarser levels gave higher quality, and the module level was also the most usable for human developers | [1] | `mid.ts#2:key` |
| agent_specs-03 | When two agents each implement part of one class, removing detail from the specification cut integration accuracy from 58 to 25 percent, against 89 to 56 percent for a single agent | moderate | Claude Sonnet and Haiku on 51 class-generation tasks, three runs, 2026. The gap splits into coordination cost and information asymmetry | [2] | `senior.ts#1:key` |
| agent_specs-04 | Restoring the full specification recovered the single-agent ceiling of 89 percent, while giving the agents reports of their conflicts added no measurable benefit | moderate | The same 2026 study as `-03`. The conflict detector itself reached 97 percent precision | [2] | `senior.ts#2:key` |
| agent_specs-05 | The parts of an issue that predict agent success are concrete and executable: fix suggestions, reproduction scripts and localization information, and both ablated models depended on localization cues and the expected behavior | moderate | 433 SWE-bench Verified issues attempted by 87 repair agents, plus ablations on Qwen and Gemma models on SWE-bench Pro, 2026. The first analysis is observational | [3] | `junior.ts#6:key` |
| agent_specs-06 | Qualities long taught for bug reports written for humans, such as natural-language steps to reproduce and a readable description, contribute little to agent success or correlate with lower success | moderate | The same 2026 study as `-05` | [3] | `mid.ts#4:key` |
| agent_specs-07 | The structure of an issue alone changes agent success: flattening its lists or removing its section headers reduced solve rates with no content removed | moderate | The same 2026 ablations as `-05`, on two open models | [3] | `mid.ts#3:key` |
| agent_specs-08 | A longer and more detailed task description gets better work from a coding agent | folklore | Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt | [3][4] | `junior.ts#6:distractor`, `mid.ts#4:distractor` |
| agent_specs-09 | Rewriting an underspecified issue into a structured, information-rich problem statement before the run raises the share of issues an agent resolves | strong | Four independent 2025 and 2026 studies: plus 20 percent on SWE-bench Verified from pre-exploration, plus 17.40 and 13.17 percent from requirement-driven agents, and plus 4.09 points from repaired descriptions with GPT-4o and DeepSeek-V3. Each is an author-built tool against a default baseline | [5][6][7][8] | `mid.ts#5:key`, `staff.ts#9:key` |
| agent_specs-10 | A specification written for one agent works as well when another agent consumes it | contested | Descriptions repaired for one 2025 model improved others by 10.48 percent, but a specification produced by one agent's 2026 toolkit dropped Gemini to a Token F1 of 0.035. Whether the specification was written for a model or by an agent's own tooling decides it | [8][4] | — |
| agent_specs-11 | Adding read-only repository probing to each phase of a spec-driven pipeline (specify, plan, tasks, implement) gave a small gain: 0.15 on a 1 to 5 judged quality score, 3.0 percent of the scale | moderate | 128 runs over 32 features in five repositories, plus a 1.7 point gain on SWE-bench Lite, 2026. The abstract does not name the model. Quality was scored by an LLM judge | [9] | `staff.ts#5:key` |
| agent_specs-12 | Repositories in the top third of specification quality spent 11.8 percent of their commits on bug fixes, against 20.4 percent in the bottom third | moderate | 114 open-source spec-driven repositories scored against ISO/IEC/IEEE 29148, 2026. Correlational: the top third also had a median of four times as many contributors | [10] | `staff.ts#4:key` |
| agent_specs-13 | Requiring a requirement citation on each generated line trades determinism for verifiability: it enabled automated detection of hallucinated code at 86.4 and 88.0 percent, against 0 percent without it, and it lowered output determinism | moderate | Claude Sonnet 4.6 and GLM-5-turbo, 840 implementations, pre-registered, 2026 | [11] | `staff.ts#3:key` |
| agent_specs-14 | Coding agents struggle to tell a well-specified task from an underspecified one, and recover only a fraction of their full-information performance when they must decide whether to ask | strong | Four independent studies: proprietary and open models on an underspecified SWE-bench Verified (2025), frontier models on human-validated blockers (2026), six 2026 models on ambiguous requirements, and 2026 models that recognize ambiguity when asked to judge it but rarely act on it | [12][13][14][15] | `junior.ts#1:key`, `staff.ts#10:key` |
| agent_specs-15 | Given an inconsistent, ambiguous or incomplete problem description, code models wrote code instead of asking in more than 60 percent of responses, and Pass@1 fell by 35 to 52 percent | moderate | Code LLMs of 2024, including ChatGPT 3.5, on modified HumanEval problems. An agent built to ask recovered 8 points of Pass@1 | [16] | `junior.ts#10:key` |
| agent_specs-16 | Underspecification makes agents guess rather than fail: 55.8 to 67.8 percent of runs on underspecified DevOps instructions crossed at least one action boundary, and an unclear target degraded action quality sharply | moderate | Claude Code, Codex and OpenCode, five configurations, 2,208 prompt variants, 2026. `agentic_coding-36` keeps unsafe actions in risky scenarios generally | [17] | `junior.ts#3:key` |
| agent_specs-17 | When an agent can obtain the missing information from the user, its performance on underspecified tasks rises substantially, by up to 74 percent over the non-interactive setting | strong | Four independent studies: Ambig-SWE (2025 models), an uncertainty-aware scaffold that reached 69.40 percent and closed the gap to fully specified tasks (2026 frontier models), one clarifying question on data-science tasks (2026), and GPT-4 rising from 70.96 to 80.80 percent on MBPP (2024) | [12][18][19][20] | `junior.ts#2:key` |
| agent_specs-18 | Agents cannot reliably judge when to ask: permissive instructions make them over-ask on clear tasks, and conservative instructions make them silently default on ambiguous ones | moderate | Five agents on 112 data-science tasks, and frontier models on SWE and text-to-SQL blockers, both 2026 | [19][13] | `mid.ts#6:key` |
| agent_specs-19 | Not all missing information matters equally: an 8B clarification module trained on which information predicts success matched GPT-5's resolution rate on underspecified issues while asking 41 percent fewer questions | moderate | One 2026 study with simulated users. Task relevance and what a user can realistically answer were the two properties that mattered | [21] | `senior.ts#9:key` |
| agent_specs-20 | Strong code generation does not carry over to requirement clarification, and more reasoning effort gives only marginal gains in spotting ambiguity | moderate | Six 2026 models on an interactive benchmark built from real programming tasks. Clarification fell sharply as the number of ambiguities per task rose | [15] | `staff.ts#8:key` |
| agent_specs-21 | A capable coding agent will ask when the task is unclear | folklore | Searched for and contradicted: 2024 code models wrote code in over 60 percent of ambiguous cases, 2025 and 2026 agents could not separate clear from underspecified tasks, and 2026 models that recognized ambiguity still answered directly | [16][14][12][13] | `junior.ts#1:distractor`, `junior.ts#2:distractor`, `junior.ts#10:distractor` |
| agent_specs-22 | A gap in the specification shows up as a visible error, so a run that completes cleanly met the intent | folklore | Searched for and contradicted: 2026 agents on underspecified DevOps and data-science tasks made silent, plausible commitments and produced clean, executable work on the wrong target | [17][19] | `junior.ts#3:distractor` |
| agent_specs-23 | Writing a specification is harder for a model than writing the code: the best of 15 models passed 20.2 percent of repository-level executable specification tasks, and model-written formal specifications omitted input assumptions | moderate | 15 models of 2026 on CodeSpecBench, and Gemini 3.1 Pro at 77.8 percent against 51.1 to 57.8 percent for other frontier models on 581 Verus tasks, 2026. An LLM judge missed 26 percent of the specification failures | [22][23] | `staff.ts#1:key` |
| agent_specs-24 | A correct formal specification lifted Claude Opus 4.8 from 85 to 95 percent on real issues, while a structured natural-language specification did not remove the test-passing patches that admitted counterexamples | moderate | 500 SWE-bench Verified issues with formally verified correctness, 2026. A quarter of test-passing patches admitted counterexamples | [24] | `senior.ts#3:key` |
| agent_specs-25 | An agent that had to write its own specification gained nothing over an unaided baseline, only 56 percent of those specifications passed audit, and specification quality tracked the outcome | moderate | The same 2026 study as `-24`, Claude Opus 4.8. Specifications failed audit on 92 percent of unresolved instances against 51 percent of resolved ones. The usual failure was a specification that constrained only part of the behavior | [24] | `senior.ts#4:key` |
| agent_specs-26 | An agent can be trusted to write the specification it then builds to | folklore | Searched for and contradicted: an agent-written specification gave Claude Opus 4.8 no gain in 2026, the best 2026 model passed a fifth of repository-level specification tasks, and model-written formal specifications omitted assumptions | [24][22][23] | `senior.ts#4:distractor`, `staff.ts#1:distractor` |
| agent_specs-27 | Agents find few of the deficiencies that expert reviewers find in a design proposal: the best, GPT-5.4, matched 44.4 percent of the critiques maintainers raised in historical RFC reviews | moderate | Tasks from Kubernetes, React, Rust, TVM and vLLM RFCs, 2026. One benchmark, without execution feedback | [25] | `staff.ts#2:key` |
| agent_specs-28 | Passing tests do not mean that a patch meets the project's design constraints: fewer than half of resolved issues fully satisfied them, and stating the constraints in the issue reduced violations without removing them | moderate | 495 issues and 1,787 validated constraints aligned with SWE-bench Verified and Pro, 2026 agents. Compliance was checked by an LLM-based verifier | [26] | `senior.ts#5:key` |
| agent_specs-29 | Producing a plan before the implementation improves code generation over generating the code directly | strong | Three independent lines: self-planning up to 25.4 percent relative Pass@1 over direct generation with 2023 models, a plan verified against visible tests up to 16.4 percent with GPT-4o (2024), and planned repository edits with GPT-4 (2023). The plans are model-written inside a pipeline. Reasoning models were not tested, see `prompting-07` | [27][28][29] | `junior.ts#4:key` |
| agent_specs-30 | For edits that span a repository, a dependency-aware plan of edits made 5 of 7 repositories build and pass validity checks, against 0 for baselines with the same context and no plan | moderate | GPT-4 era, 2023, on C# package migration and Python temporal edits touching 2 to 97 files | [29] | `senior.ts#7:key` |
| agent_specs-31 | A plan grounded in the repository's real symbols used under 5 percent of a 128K context window and matched GPT-4o given the whole repository in context | moderate | GPT-4o and Qwen 2.5 Coder 32B and 72B on LongCodeArena, 2025. `context_retrieval` keeps how an agent finds context; this claim measures the plan as the hand-off | [30] | `senior.ts#6:key` |
| agent_specs-32 | Agents often do not follow the plan they declare: only 22 to 45 percent of plan-then-act trajectories preserved the declared plan structure | moderate | Three LLMs on four benchmarks, 2026. Executors that enforce the plan raised SWE-bench Verified success from 0.36 to 0.44 | [31] | `junior.ts#5:key` |
| agent_specs-33 | Once an agent has written a plan, it will carry out that plan | folklore | Searched for and contradicted: most 2026 plan-then-act trajectories lost the declared plan structure, and GPT-4 produced executable plans in about 12 percent of planning-domain tasks in 2023 | [31][32] | `junior.ts#5:distractor`, `staff.ts#6:distractor` |
| agent_specs-34 | Decomposing a task only where the executor fails beats a fixed plan made up front: as-needed decomposition gained up to 28.3, 27 and 33 points over plan-and-execute, and generating first and planning only for failures beat a fixed multi-agent planner by 27.69 percent | moderate | 2023 GPT-3.5-era models on ALFWorld, WebShop and TextCraft, not code, and 12 open LLMs on function-level code in 2025. Fixed planning frameworks did not generalize across those 12 models | [33][34] | `mid.ts#7:key` |
| agent_specs-35 | Splitting the work into a fixed list of small tasks up front always makes an agent run more reliable | folklore | Searched for and contradicted: static decomposition cost more on retries than a monolithic run in a 2026 study, as-needed decomposition beat fixed plans in 2023, and fixed multi-agent planners did not generalize across 2025 open models | [35][33][34] | `mid.ts#7:distractor` |
| agent_specs-36 | A language model alone rarely produces an executable plan: GPT-4 averaged about 12 percent on planning-competition domains, while an external verifier feeding back on the plan improved generation | moderate | GPT-4, 2023, on classical planning domains rather than code. A 2024 position paper reaches the same conclusion. Not measured on 2025 reasoning models | [32][36] | `staff.ts#6:key` |
| agent_specs-37 | End-to-end development agents fulfilled about half of the requirements on realistic projects, and the main bottleneck was omitted requirements and weak self-verification | moderate | Three agent architectures on one 2025 foundation model, scored by tests and LLM-based requirement checks. Success depended on the decomposition strategy | [37] | `senior.ts#10:key` |
| agent_specs-38 | Tests written independently of the code catch more faults: tests generated after faulty code detected 14 percent of faults, against 25 percent when generated independently | moderate | One 2026 study across tasks and agentic workflows. The abstract does not name the models. Faults in the code were replicated in its tests | [38] | `junior.ts#7:key` |
| agent_specs-39 | Handing an agent a concise, representative subset of developer-written tests as its specification beat the strongest baselines on repository-level generation | moderate | Claude Sonnet 4: 69.08 percent on RepoCod, up 9.49 points, and 81.77 percent on RepoEval, 2025. Which tests were selected mattered | [39] | `mid.ts#9:key` |
| agent_specs-40 | Instructing an agent to write more or fewer of its own tests did not change how many issues it resolved, and resolved and unresolved tasks showed similar test-writing rates | moderate | Six strong LLMs including GPT-5.2 on SWE-bench Verified, with a prompt intervention on four, 2026. Agent tests were mostly print statements, not assertions | [40] | `junior.ts#8:key` |
| agent_specs-41 | Telling the agent to write its own tests makes it resolve more tasks | folklore | Searched for and contradicted: a 2026 prompt intervention that raised or cut agent test writing did not change final outcomes, and GPT-5.2 wrote almost no tests while matching top agents | [40] | `junior.ts#8:distractor` |
| agent_specs-42 | A test that reproduces the reported issue is an effective acceptance check: generated reproduction tests used as a filter doubled the precision of SWE-Agent's fixes | moderate | GPT-4-era code agents, 2024, on real GitHub issues | [41] | `mid.ts#8:key` |
| agent_specs-43 | Making an agent first write down pre-conditions, post-conditions and undefined behavior before it writes tests raised bug detection by 9.8 points and branch coverage by 2.5 points | moderate | Production bugs at Google, 2026. The abstract does not name the model | [42] | `mid.ts#10:key` |
| agent_specs-44 | Experienced developers do not hand off whole tasks: they keep control of design and planning and treat specifications as artifacts that they test and version alongside code | moderate | 13 field observations and 99 surveys on 2025 agents, and 20 interviews and 80 surveys across 12 organizations in 2026. Qualitative | [43][44] | `junior.ts#9:key` |
| agent_specs-45 | With a good enough specification, the model you hand it to does not matter | folklore | Searched for and contradicted. A 2026 review asserts that specification discipline, not model capability, is the binding constraint. With one detailed specification, model tier dominated 90 runs in 2026, and on the same specifications gpt-5.3-codex solved 19 of 22 tasks against 15 for claude-opus-4.6 | [45][46][47] | `senior.ts#8:distractor`, `staff.ts#7:distractor` |
| agent_specs-46 | With the specification held fixed, raising reasoning effort from High to xHigh lifted first-try perfect runs from 28 to 89 percent and cut corrective prompts about five-fold | moderate | 90 runs building one application from one detailed specification, several 2026 model generations and two harnesses. A testing tool raised cost by 42 to 68 percent with no functional gain | [46] | `senior.ts#8:key` |
| agent_specs-47 | Given an authoritative standard and a fixed API scaffold, frontier agents built systems of 1,000 to 10,000 lines, but success fell sharply on the most specification-intensive tasks | moderate | gpt-5.3-codex solved 19 of 22 and claude-opus-4.6 15 of 22 MoonBit tasks, 2026. Code reading, not writing, became the bottleneck as codebases grew | [47] | `staff.ts#7:key` |
| agent_specs-48 | Adopting a spec-driven development toolkit improves what a coding agent produces | contested | The measured gains are small or correlational: 3.0 percent of a judged score from grounding hooks in 2026, and fewer bug-fix commits in repositories with better specifications. A 2026 review reports large gains from a pilot. Specification quality, not the toolkit, is what the stronger studies measure | [9][10][45] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-11-01 | L1 | 4 | 36 claims enumerated from the landscape queries |
| 2 | 2026-11-01 | L2 | 4 | Every claim graded, 8 folklore rows added from belief-aimed queries, 12 more claims |

Both passes ran in one session on the day QUIZ-329 was filed, because the
ticket names L2 as its target. Pass 2 aimed at practitioner belief: the
practitioner-specification query, the task-decomposition query and the
LLM-planning query asked what people assert, and they earned the folklore
rows. The planning query also returned self-critique work that
`llm_fundamentals-31` already grades. It graded nothing here.

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `spec-driven development LLM coding agents specification before code generation empirical evaluation`
- `plan then execute LLM code generation planning step improves repository-level task success`
- `underspecified issue descriptions coding agents ask clarifying questions ambiguity task success`
- `issue description quality predicts LLM agent resolution rate SWE-bench requirements completeness`
- `developers beliefs about writing detailed specifications for AI coding agents versus observed outcomes practitioner study`
- `task decomposition granularity subtasks LLM agents software development plan quality failure`
- `can LLMs really plan autonomously generated plans executable validity external verifier`
- `acceptance tests written before code as specification for LLM agent feature implementation verification`

## Open gaps

**What the queries returned and this ledger did not grade, by ADR 0003.** The
issue-quality query returned SWE-bench leakage and weak-test audits that
`agentic_coding-02` and `-03` already grade. The acceptance-test query returned
the test-cases-in-prompt study that `prompting-30` grades and the
intent-clarifying test workflow that `ai_code_review-23` grades. The planning
query returned self-critique studies that belong to `llm_fundamentals`. A later
pass here must not re-query those subjects.

**Two claims are contested, and each has a query that can settle it.** `-10`
turns on whether a specification was written for a model or by an agent's own
toolkit; an L3 query on "specification portability across coding agents
controlled comparison" can bound it. `-48` turns on whether any controlled
study compares a spec-driven toolkit against the same specification without
the toolkit. None came back.

**Many sources do not name their model.** `-09`, `-11`, `-38` and `-43` rest
on papers whose abstracts name only the year. An L3 pass that reads the full
text can attach a model to each.

**Folklore rows: 8, and the bank placed all 8.** `-21` carries three
distractors because it is the belief most often stated about agents.

**Not reached, and worth a pass of its own.**

- Whether a developer-written plan beats an agent-written plan for the same
  task. Every plan study here measures a model-written plan inside a pipeline.
- The effect of non-functional requirements, such as security or performance,
  written into the specification. `agentic_coding-20` shows they are rare in
  context files; no study here measures their effect in a task specification.
- Specification maintenance: whether a specification that drifts from the code
  harms later agent runs.

**What no claim here can reach.** The behavior of a named spec-driven toolkit
release. Every rate above is attached to a model and a date, and a question
written from it must ask about the direction and the order of magnitude, not
about the exact figure for a named product.

## Sources

1. [From Vibe to Spec: An Empirical Study to Demystify Specifications in Code Generation](https://consensus.app/papers/details/cbc86cb97d41518fbfad35e7ed264902/?utm_source=claude_desktop) (Rui-Rui He et al., 2026, Proceedings of the 41st IEEE/ACM International Conference on Automated Software Engineering, DOI: 10.1145/3832783.3837515)
2. [The Specification Gap: Coordination Failure Under Partial Knowledge in Code Agents](https://consensus.app/papers/details/d112b7bbdefd530481a58c15a017ffe7/?utm_source=claude_desktop) (Camilo Chacón Sartori, 2026, ArXiv, DOI: 10.13140/rg.2.2.14475.96802)
3. [What Makes a Good Bug Report for an AI Agent?](https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop) (Lara Khatib et al., 2026, ArXiv, DOI: 10.48550/arxiv.2607.07593)
4. [Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration](https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop) (Oleg Grynets et al., 2026, DOI: 10.48550/arxiv.2608.21208)
5. [CodeScout: Contextual Problem Statement Enhancement for Software Agents](https://consensus.app/papers/details/2b86ed71100b5928904d23224866d106/?utm_source=claude_desktop) (Manan Suri et al., 2026, ArXiv, DOI: 10.48550/arxiv.2603.05744)
6. [REAgent: Requirement-Driven LLM Agents for Software Issue Resolution](https://consensus.app/papers/details/0a772220aff85ae3be3ffa596a5efe62/?utm_source=claude_desktop) (Shiqing Kuang et al., 2026, ArXiv, DOI: 10.48550/arxiv.2604.06861)
7. [WiseSpec: Requirements-Driven Agents for Code Generation](https://consensus.app/papers/details/735043edfdb157a6a34bda866a1df9f5/?utm_source=claude_desktop) (Zhao Tian, 2026, Proceedings of the 41st IEEE/ACM International Conference on Automated Software Engineering, DOI: 10.1145/3832783.3844573)
8. [Automated Repair of Ambiguous Problem Descriptions for LLM-Based Code Generation](https://consensus.app/papers/details/5953baf3f03a57e0a46137728f7d4123/?utm_source=claude_desktop) (Hao-Xiang Jia et al., 2025, 2025 40th IEEE/ACM International Conference on Automated Software Engineering (ASE), DOI: 10.1109/ase63991.2025.00038)
9. [Spec Kit Agents: Context-Grounded Agentic Workflows](https://consensus.app/papers/details/76567bef126c5e18a969b78834c1b87d/?utm_source=claude_desktop) (P. Taghavi et al., 2026, ArXiv, DOI: 10.48550/arxiv.2604.05278)
10. [The EPIC Framework for Spec-Driven Development](https://consensus.app/papers/details/b7114c4cc1ac547f985fab2e1225f038/?utm_source=claude_desktop) (B. Claudino et al., 2026, DOI: 10.48550/arxiv.2610.07534)
11. [Citation Discipline in Spec-Driven Development: A Cross-Model Empirical Study of Output Determinism and Automated Hallucination Detection in LLM-Generated Code](https://consensus.app/papers/details/3a161926901452d0bf763378b0eab86d/?utm_source=claude_desktop) (Subham Panda, 2026, ArXiv, DOI: 10.48550/arxiv.2606.30689)
12. [Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering](https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop) (S. Vijayvargiya et al., 2025, DOI: 10.48550/arxiv.2502.13069)
13. [HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?](https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop) (T. Trinh et al., 2026, ArXiv, DOI: 10.48550/arxiv.2604.09408)
14. [Knowing but Not Showing: LLMs Recognize Ambiguity but Rarely Ask Clarifying Questions](https://consensus.app/papers/details/58689a77e318566ebbe5b132a831e098/?utm_source=claude_desktop) (Jinyan Su et al., 2026, ArXiv, DOI: 10.48550/arxiv.2605.25284)
15. [ClarifyCodeBench: Evaluating LLMs on Clarifying Ambiguous Requirements for Code Generation](https://consensus.app/papers/details/e3039172f33d5f7ab4b327b9a6e9b52a/?utm_source=claude_desktop) (Zheng Fang et al., 2026, ArXiv, DOI: 10.48550/arxiv.2607.00711)
16. [HumanEvalComm: Benchmarking the Communication Competence of Code Generation for LLMs and LLM Agents](https://consensus.app/papers/details/b20bdec349e354e5a992214ab58a8022/?utm_source=claude_desktop) (J. Wu et al., 2024, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3715109)
17. [Coding Agents Are Guessing: Measuring Action-Boundary Violations in Underspecified DevOps Instructions](https://consensus.app/papers/details/1fdc7902d68e5b06b4922820d3d9a2ba/?utm_source=claude_desktop) (Zimo Ji et al., 2026, ArXiv, DOI: 10.48550/arxiv.2607.02294)
18. [Ask or Assume? Uncertainty-Aware Clarification-Seeking in Coding Agents](https://consensus.app/papers/details/ae3f2a52cdb7562bb7dd8d1e0ca91d98/?utm_source=claude_desktop) (Nicholas Edwards et al., 2026, ArXiv, DOI: 10.48550/arxiv.2603.26233)
19. [Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents](https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop) (Josefa Lia Stoisser et al., 2026, ArXiv, DOI: 10.48550/arxiv.2605.09698)
20. [ClarifyGPT: A Framework for Enhancing LLM-Based Code Generation via Requirements Clarification](https://consensus.app/papers/details/7460793427bf5d2f84827ab2d2eedb7d/?utm_source=claude_desktop) (Fangwen Mu et al., 2024, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3660810)
21. [Asking What Matters: Reward-Driven Clarification for Software Engineering Tasks](https://consensus.app/papers/details/0710bdd7149b505b8f2080fb96a42b16/?utm_source=claude_desktop) (S. Vijayvargiya et al., 2026, ArXiv, DOI: 10.48550/arxiv.2604.14624)
22. [CodeSpecBench: Benchmarking LLMs for Executable Behavioral Specification Generation](https://consensus.app/papers/details/7ca6112daf0f58718bdef3bbb25f1ea1/?utm_source=claude_desktop) (Zaoyu Chen et al., 2026, ArXiv, DOI: 10.48550/arxiv.2604.12268)
23. [Verus-SpecGym: An Agentic Environment for Evaluating Specification Autoformalization](https://consensus.app/papers/details/6c07c3f6cb0a5d5facefa44c44480226/?utm_source=claude_desktop) (Anmol Agarwal et al., 2026, ArXiv, DOI: 10.48550/arxiv.2605.26457)
24. [SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?](https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop) (George Ma et al., 2026, DOI: 10.48550/arxiv.2609.21190)
25. [SpecBench: Evaluating Specification-Level Reasoning for Software Engineering LLM Agents](https://consensus.app/papers/details/364a8537ddcb5c36bf766227e3d6207e/?utm_source=claude_desktop) (Grant Hamblin et al., 2026, ArXiv, DOI: 10.48550/arxiv.2605.30314)
26. [Does Pass Rate Tell the Whole Story? Evaluating Design Constraint Compliance in LLM-based Issue Resolution](https://consensus.app/papers/details/fe58156b37575f6abb07be9a21e187fa/?utm_source=claude_desktop) (Kai Yu et al., 2026, ArXiv, DOI: 10.48550/arxiv.2604.05955)
27. [Self-Planning Code Generation with Large Language Models](https://consensus.app/papers/details/2f5467803cbc50f0a83ff5c42e3d573c/?utm_source=claude_desktop) (Xue Jiang et al., 2023, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3672456)
28. [Planning-Driven Programming: A Large Language Model Programming Workflow](https://consensus.app/papers/details/e011df1fbd0657c2a0e7b869d3b1ac4b/?utm_source=claude_desktop) (Chao Lei et al., 2024, DOI: 10.48550/arxiv.2411.14503)
29. [CodePlan: Repository-Level Coding using LLMs and Planning](https://consensus.app/papers/details/3e8bdb3d94905bd2a12830d1c0369b98/?utm_source=claude_desktop) (R. Bairi et al., 2023, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3643757)
30. [MutaGReP: Execution-Free Repository-Grounded Plan Search for Code-Use](https://consensus.app/papers/details/2d5b2daf001d508bab21f9a09e74da83/?utm_source=claude_desktop) (Zaid Khan et al., 2025, ArXiv, DOI: 10.48550/arxiv.2502.15872)
31. [Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution](https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop) (S. Oota et al., 2026, DOI: 10.48550/arxiv.2609.38108)
32. [On the Planning Abilities of Large Language Models - A Critical Investigation](https://consensus.app/papers/details/2e4dc83c789c51c490f49a51cd6fee90/?utm_source=claude_desktop) (Karthik Valmeekam et al., 2023, ArXiv, DOI: 10.48550/arxiv.2305.15771)
33. [ADaPT: As-Needed Decomposition and Planning with Language Models](https://consensus.app/papers/details/061569c7bc9652839b4f9d5fd7cb3110/?utm_source=claude_desktop) (Archiki Prasad et al., 2023, DOI: 10.48550/arxiv.2311.05772)
34. [AdaCoder: An Adaptive Planning and Multi-Agent Framework for Function-Level Code Generation](https://consensus.app/papers/details/cf74bf9283d55428b278832e27142dbc/?utm_source=claude_desktop) (Yue-Heng Zhu et al., 2025, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2025.3642621)
35. [Runtime-Structured Task Decomposition for Agentic Coding Systems](https://consensus.app/papers/details/18980df900b55ccca0a4ff59d3f916ec/?utm_source=claude_desktop) (Shubhi Asthana et al., 2026, ArXiv, DOI: 10.48550/arxiv.2605.15425)
36. [LLMs Can't Plan, But Can Help Planning in LLM-Modulo Frameworks](https://consensus.app/papers/details/744a0c760b6e50048e6ab4684eac8d0d/?utm_source=claude_desktop) (Subbarao Kambhampati et al., 2024, ArXiv, DOI: 10.48550/arxiv.2402.01817)
37. [Benchmarking and Studying the LLM-based Agent System in End-to-End Software Development](https://consensus.app/papers/details/7c3a0502ca13574880d69555760f4af3/?utm_source=claude_desktop) (Zheng-Ran Zeng et al., 2025, ArXiv, DOI: 10.48550/arxiv.2511.04064)
38. [On the risk of coding before testing: An empirical study on LLM-based test generation workflow](https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop) (Michael Konstantinou et al., 2026, ArXiv, DOI: 10.48550/arxiv.2607.05139)
39. [TENET: One Step Toward Test-Driven Development for Repository-Level Code Generation](https://consensus.app/papers/details/08fd28d145205cd3a92b406c2fccfee0/?utm_source=claude_desktop) (Yi-Ran Hu et al., 2025, DOI: 10.48550/arxiv.2509.24148)
40. [Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents](https://consensus.app/papers/details/03e5282b536e599aa1735e146d68ac12/?utm_source=claude_desktop) (Zhi Chen et al., 2026, ArXiv, DOI: 10.48550/arxiv.2602.07900)
41. [SWT-Bench: Testing and Validating Real-World Bug-Fixes with Code Agents](https://consensus.app/papers/details/5aacff140c085c10afa202157db5cbc0/?utm_source=claude_desktop) (Niels Mündler et al., 2024, Advances in Neural Information Processing Systems 37, DOI: 10.52202/079017-2601)
42. [Grounding AI Agents in Contracts: An Empirical Evaluation of Spec-Driven Test Generation](https://consensus.app/papers/details/7fcf1c005ed254408fdeadd0878453cb/?utm_source=claude_desktop) (Michele Tufano et al., 2026, Proceedings of the 1st International Workshop on Specification-Driven Development Life Cycle, DOI: 10.1145/3842652.3843195)
43. [Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025](https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop) (R. Huang et al., 2025, ArXiv, DOI: 10.48550/arxiv.2512.14012)
44. [How Do Practitioners Build SE Agents? Insights from a Mixed-Methods Study](https://consensus.app/papers/details/4a7f383a383c5797bdd90487f922e10c/?utm_source=claude_desktop) (Yunbo Lyu et al., 2026, ArXiv, DOI: 10.48550/arxiv.2607.10856)
45. [The Productivity-Reliability Paradox: Specification-Driven Governance for AI-Augmented Software Development](https://consensus.app/papers/details/fc9e0099b4ec5c54a8648ec26372d59a/?utm_source=claude_desktop) (Sabry E. Farrag, 2026, ArXiv, DOI: 10.48550/arxiv.2605.01160)
46. [Reasoning effort, not tool access, buys first-try reliability in agentic code generation: an observational study](https://consensus.app/papers/details/a852570d62925d8abb376ad6dd957d13/?utm_source=claude_desktop) (Achint Mehta, 2026, ArXiv, DOI: 10.48550/arxiv.2607.02436)
47. [SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents](https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop) (Zhirui Zhang et al., 2026, ArXiv, DOI: 10.48550/arxiv.2602.09447)
