# Vibe Coding: Practice Evidence

- **Area:** `vibe_coding`
- **Banks:** `domain/src/vibe-coding-questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L4
- **Passes:** 8
- **Last researched:** 2026-11-11

This area was opened on 2026-11-01 by QUIZ-327, for the Vibe Coding branch of
the AI-Assisted Developer track (E25). It covers software built from prompts by
someone who does not read the generated code: who builds this way, prototype
against production use, the measured quality of the whole result, and the point
at which a builder must start to read the code.

**Every claim names the model generation it was measured on**, in the claim or
in the boundary, on the `prompting` reading in the skill's Scope section. Many
vibe coding studies observe commercial tools and do not name the model behind
them. Those claims say so, and give the year of the observation instead.

**The overlap line (ADR 0003), drawn before any claim was graded.** This ledger
owns the outcome of not reading the code at all. Five neighbours already own
parts of the subject:

- **`security` keeps the vulnerability rate of generated code** (`security-48`,
  `-68`, `-75`, `-135`). A vibe coding benchmark that reports a security score
  or a secure-solution rate is not graded here. Its functional and engineering
  findings are.
- **`ai_code_review` keeps what a review of generated code catches**, and the
  merge and rejection rates of agent pull requests. This ledger grades what
  happens when there is no review: verification by running the app, and what
  that misses.
- **`ai_workflow` keeps productivity, time saved and skill atrophy**, including
  learning loss from AI use and comprehension of one's own AI-assisted code.
  This ledger never grades a speed-up or a learning outcome. Where a source
  reports both, only its finding on the built artifact or on the builder's
  practice is used.
- **`code_quality` keeps defect density, complexity and smells of AI-written
  code against manual code** (`code_quality-29`, `-84`, `-104`), and
  **`prompting` keeps** repository quality costs of agents and later
  evolvability (`prompting-26`, `-27`). This ledger grades whether a whole
  generated application works and is ready to ship, not its per-line metrics.
- **`agentic_coding` keeps** agent loops, guardrails, verifier gaming and
  benchmark validity (`agentic_coding-01` to `-04`). The end-to-end application
  benchmarks below measure whether a prompt-built app works for its user, which
  is the vibe coding outcome.

Definitional facts stay out: who coined the term, or what a given app builder
platform is. The ledger holds what happens when someone builds this way.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| vibe_coding-01 | Vibe coding is a spectrum of practice, not one practice: some builders rely on the AI almost entirely without inspecting code, while others read and adapt what it generates | moderate | Three qualitative studies of 2025 sessions, videos, interviews and forum posts. The models behind the tools are not named in the abstracts | [1][2][9] | `senior.ts#7:key`, `staff.ts#14:key` |
| vibe_coding-02 | Non-coders, novices and professional developers perceive the quality of vibe-coded software similarly, but their capacity to evaluate, debug and verify it differs with experience | moderate | A 2026 survey of 162 vibe coders, and a 2025 think-aloud study in which advanced students gave far more codebase context than introductory students on Replit | [5][6] | `senior.ts#31:key`, `staff.ts#65:key`, `senior.ts#83:key`, `junior.ts#68:key` |
| vibe_coding-03 | What draws people to vibe coding differs by experience: non-developers come for accessibility, novices for learning and experimentation, and professionals use it most in work contexts | moderate | The same 2026 survey as `-02`, with a 2025 grey literature review of 518 first-hand accounts naming speed and accessibility as the main motives | [5][3] | `senior.ts#65:key`, `mid.ts#66:key` |
| vibe_coding-04 | Programming knowledge still predicts vibe coding success: both writing skill and computer-science achievement predicted performance, and CS achievement stayed significant after controlling for general cognitive skills | moderate | A preregistered 2026 study of 100 tertiary students in a vibe coding environment that mirrors commercial tools. A 2025 case study found that debugging demanded a foundation in programming concepts | [7][4] | `senior.ts#10:key`, `staff.ts#66:key`, `staff.ts#83:key`, `mid.ts#68:key` |
| vibe_coding-05 | Vibe coding removes the need for programming knowledge | folklore | Searched for and contradicted: CS achievement predicts vibe coding performance, debugging needs programming concepts, expertise is redistributed rather than eliminated, and the capacity to verify stays experience-dependent. 2025 and 2026 tools | [7][4][2][5] | `senior.ts#6:distractor`, `staff.ts#13:distractor`, `staff.ts#48:distractor`, `staff.ts#66:distractor` |
| vibe_coding-06 | Vibe coders mostly verify by running the app: quality assurance is often skipped, outputs are kept unmodified, or checks are delegated back to the AI, and builders rarely analyze or edit the code | moderate | A 2025 grey literature review of 101 practitioner sources, a 2025 Replit think-aloud study with students, and a 2025 hackathon observing limited engagement with engineering practice. Models not named | [3][6][8] | `senior.ts#39:key`, `staff.ts#52:key` |
| vibe_coding-07 | Much of a vibe coding session is waiting and repetition: builders spent over 20 percent of session time waiting for the model, and for some participants nearly 40 percent of prompts repeated an earlier intent | moderate | One 2025 grounded-theory study of 7 live-streamed sessions and 254 prompts. Small sample, and the tools are those streamers chose in 2025 | [1] | `staff.ts#24:key`, `senior.ts#42:key` |
| vibe_coding-08 | Vibe coders themselves mostly judge the result fast but flawed: motivated by speed, they report reliability and maintainability concerns about what they built | moderate | Practitioner accounts from 2025 in a grey literature review, and a multivocal review of 47 sources to October 2025. Self-report, not measurement | [3][12] | `senior.ts#9:key`, `staff.ts#63:key`, `staff.ts#97:key` |
| vibe_coding-09 | The evidence for vibe coding is strongest for prototypes and user-interface work and weakest for production, data-intensive and safety-critical use, where maintainability evidence remains limited | moderate | A multivocal review of 28 peer-reviewed and 19 grey sources to October 2025, and a 2026 mixed-methods study of 85 surveyed users and 39 interviews. Describes where evidence exists, not a measured failure rate | [12][17] | `staff.ts#8:key`, `senior.ts#80:key`, `senior.ts#97:key`, `mid.ts#43:key` |
| vibe_coding-10 | Non-technical users can build high-fidelity throw-away prototypes by vibe coding, but deployment and long-term maintenance stay dependent on technical expertise | moderate | A 2026 survey of 85 users with 39 interviews, a 2025 hackathon, and a 2026 first-person account from a health educator. Cloud development environments of 2025 to 2026 | [17][8][23] | `senior.ts#45:key`, `staff.ts#64:key`, `junior.ts#63:key` |
| vibe_coding-11 | A vibe-coded app that works in the demo is close to production ready | folklore | Searched for and contradicted: app builder platforms showed a steep production-readiness cliff, the best frontier models built fully working apps under two thirds of the time, and deployed builder-made tools carried defects that only an independent audit found. 2025 and 2026 tools | [11][13][21][22] | `mid.ts#27:distractor` |
| vibe_coding-12 | AI app builder platforms produce polished user interfaces over absent or broken backends, and none scored above 60 percent on engineering quality | moderate | Six platforms, three domains and 18 evaluation cells in 2026, with concurrency handling as low as 6 percent. The authors call it descriptive of the sample. The same study's security scores belong to `security` | [11] | `staff.ts#5:key`, `senior.ts#46:key`, `junior.ts#16:key` |
| vibe_coding-13 | Building a whole working application from a specification remains unreliable for frontier models: the best of 16 reached 61.8 percent of held-out workflows, Claude Opus 4.6 built a fully correct app first time in 46 percent of tasks, and project-level acceptance ran from 27.38 to 55 percent | strong | Four independent 2026 benchmarks: Vibe Code Bench with 16 frontier models, ViBench with Opus 4.6 and GPT-5.2 leading, ProjDevBench with six agents, and RepoZero | [13][14][24][26] | `staff.ts#1:key`, `mid.ts#88:key` |
| vibe_coding-14 | Self-testing during generation predicts whether a generated application works, with a Pearson correlation of 0.72 against end-to-end accuracy | moderate | Vibe Code Bench, 16 frontier models of 2026. Correlational. RepoZero independently names self-verification through generated tests as the critical direction | [13][26] | `staff.ts#4:key`, `senior.ts#72:key`, `staff.ts#88:key`, `mid.ts#56:key` |
| vibe_coding-15 | Errors compound when a model extends code it generated itself: seven of nine models degraded in the Vibe-on-Vibe setting, with complete failure rates rising sharply | moderate | ViBench, nine models including Claude Opus 4.6 and GPT-5.2, 105 artifacts, 2026 | [14] | `staff.ts#6:key` |
| vibe_coding-16 | Extending a stable reference codebase is easier for a model than building the same application from zero | moderate | The same 2026 ViBench study as `-15` | [14] | `senior.ts#2:key`, `staff.ts#70:key`, `junior.ts#55:key` |
| vibe_coding-17 | Implementing a feature in an existing repository from a pure natural-language request is hard: the best agent and model pairing succeeded on 29.94 percent of tasks | moderate | FeatBench, two agent frameworks with four leading models of 2025, with pass-to-pass tests guarding against regressions | [15] | `senior.ts#3:key`, `staff.ts#71:key`, `mid.ts#52:key` |
| vibe_coding-18 | As structural requirements accumulate, agent-built backends fail more: assertion pass rates fell 27.28 points on average from baseline to fully specified tasks, with data-layer defects the leading cause | moderate | 80 greenfield and 20 feature tasks across eight web frameworks, 2026. Mid-tier models did well on minimal frameworks such as Flask and worse on convention-heavy ones such as Django | [25] | `senior.ts#1:key`, `staff.ts#10:key`, `mid.ts#2:key` |
| vibe_coding-19 | The most consequential defects in deployed AI-built tools are silent: plausible but incomplete or incorrect outputs, not crashes | moderate | Two 2026 single-case reports. A clinician-built app passed all 78 automated cases and scored 92 on usability, yet independent review corrected 17 expected results and found a privacy breach. A research catalog built with a coding agent failed silently. Models not named | [21][22] | `senior.ts#5:key`, `staff.ts#53:key`, `mid.ts#45:key` |
| vibe_coding-20 | If the users like the app and its tests pass, the app is correct | folklore | Searched for and contradicted: high usability scores and a fully passing automated suite coexisted with wrong clinical results, accessibility failures and a broken privacy claim, and the worst agent-built failures produced plausible outputs. 2026 case reports | [21][22] | `senior.ts#5:distractor`, `staff.ts#21:distractor`, `staff.ts#53:distractor` |
| vibe_coding-21 | People who cannot program cannot reliably verify AI-generated code: business users warned that the AI errs still missed critical flaws, many needing no technical knowledge, and step-by-step reformatting helped only partly | moderate | A 2025 survey study of marketing and sales professionals, with consistent results for beginners judging generated code and editing prompts in 2024 and 2025 | [20][18][19] | `staff.ts#7:key`, `senior.ts#54:key`, `senior.ts#89:key` |
| vibe_coding-22 | Beginning programmers understood what LLM-generated code does in only 32.5 percent of task instances, with automation bias among the causes | moderate | 32 CS1 students on 160 task instances, 2025. Comprehension of one's own AI-assisted code belongs to `ai_workflow`; this is comprehension of code the builder did not write | [18] | `staff.ts#39:key`, `senior.ts#74:key` |
| vibe_coding-23 | Fixing a vibe-coded app by prompting alone is a roll of the dice, and debugging pulls the builder back into programming concepts and manual practice | moderate | A 2025 grounded-theory study, a 2025 framework analysis of 8 hours of sessions, and a 2025 case of a non-programmer building a 3D simulator with Cursor. Models not named | [1][2][4] | `senior.ts#6:key`, `staff.ts#76:key`, `staff.ts#93:key` |
| vibe_coding-24 | Builders move from prompting to manual editing as tasks get harder, and most of those edits are short last-mile repairs, often a single line | moderate | 13,305 interactions from 355 introductory students in 2025, and a 2025 framework analysis naming the decision of when to edit by hand as a core vibe coding skill | [27][2] | `senior.ts#24:key`, `staff.ts#58:key`, `mid.ts#76:key` |
| vibe_coding-25 | Persistent unhelpful responses drive builders to give up: 17 of 26 participants abandoned ChatGPT in a complex web task, and unhelpful responses raised the likelihood of abandonment by a factor of 11 | moderate | One 2024 study with ChatGPT of that year | [28] | `senior.ts#4:key`, `staff.ts#59:key` |
| vibe_coding-26 | When the AI is stuck, re-prompting until it works will get there | folklore | Searched for and contradicted: repeated prompts often restate an earlier intent, regeneration is experienced as rolling the dice, unhelpful responses drive abandonment, and models degrade when they extend their own code. 2024 to 2026 | [1][28][14] | `staff.ts#42:distractor`, `staff.ts#56:distractor` |
| vibe_coding-27 | An LLM's plain-language explanation of an error makes novices feel the error is clearer without making them fix it faster: GPT-4 explanations beat compiler messages in 1 of 6 tasks | moderate | A 2024 within-subjects study of 106 students with GPT-4, and a 2026 crowdsourced study of 103 participants in which perceived gains did not reach objective debugging performance | [30][31] | `staff.ts#25:key`, `senior.ts#58:key`, `junior.ts#78:key`, `mid.ts#77:key` |
| vibe_coding-28 | Asking the AI to explain an error in plain language is enough for a novice to fix it | folklore | Searched for and contradicted by two controlled studies, 2024 with GPT-4 and 2026: explanations felt better and did not reliably speed up repair | [30][31] | `senior.ts#22:distractor`, `senior.ts#58:distractor` |
| vibe_coding-29 | Human-led instruction beats AI-led instruction in vibe coding: AI-provided instructions often collapsed performance, and hybrids did best when humans gave the instructions and the AI evaluated | moderate | 20 experiments with 737 participants, 2026. Models not named in the abstract | [10] | `staff.ts#9:key`, `senior.ts#32:key`, `junior.ts#49:key`, `mid.ts#49:key` |
| vibe_coding-30 | An AI can direct a vibe coding build as well as a person can | folklore | Searched for and contradicted by a 20-experiment controlled framework in 2026, where AI-led instruction often ended in performance collapse | [10] | `staff.ts#9:distractor`, `senior.ts#32:distractor` |
| vibe_coding-31 | Domain experts with little or no coding experience can build working single-purpose tools quickly: an omics analysis platform in under 10 minutes and four prompts, and a clinical inventory app meeting all eight requirements in about 13 hours | moderate | 2026 case reports written by the builders, one with Claude Code on Claude Sonnet 4.6. Self-evaluated, narrow scope, and silent on long-term upkeep | [29][16][23] | `staff.ts#46:key`, `senior.ts#62:key` |
| vibe_coding-32 | A vibe-coded tool can be maintained by other people who do not code | contested | One 2026 case found three non-coders fixing bugs in one or two prompts with Claude Sonnet 4.6. A 2026 mixed-methods study found non-technical users consistently blocked at maintenance, and a multivocal review found maintainability evidence limited. The structure around the build and the size of the tool decide it. Pass 3 found no study of maintenance over months, and `-50` supports the structure moderator: an explanation gate cut maintenance failure from 77 to 39 percent | [16][17][12] | — |
| vibe_coding-33 | Vibe coding in practice is an iterative loop of generation, evaluation and revision, not a single prompt | moderate | A multivocal review of 47 sources to October 2025 and two 2025 qualitative studies of recorded sessions | [12][2][1] | `staff.ts#43:key`, `senior.ts#61:key`, `staff.ts#94:key`, `mid.ts#96:key` |
| vibe_coding-34 | Vibe coding means one prompt that produces the finished app | folklore | Searched for and contradicted: the review names one-shot prompting as the common framing and finds an iterative loop in the evidence, and recorded sessions show cycles of prompting, testing and repair. 2025 | [12][2][1] | `staff.ts#43:distractor`, `senior.ts#61:distractor`, `senior.ts#79:distractor` |
| vibe_coding-35 | Even with deployment abstracted away, an LLM built and deployed working code for 71.47 percent of real prompts from non-technical users, against 88.99 percent for humans | moderate | One 2025 study with GPT-4o on a function-as-a-service platform. An existing LLM app platform reached 14.55 percent on the same prompts | [32] | `senior.ts#8:key`, `staff.ts#28:key` |
| vibe_coding-36 | Whether a generated app counts as working depends on who checks: pairwise step-level agreement between evaluators ranged from 31.8 to 93.6 percent, and only a purpose-built evaluator reached 99 percent agreement with human experts | moderate | Two 2026 end-to-end web application benchmarks with frontier models | [13][14] | `staff.ts#2:key`, `senior.ts#20:key`, `senior.ts#90:key`, `mid.ts#20:key` |
| vibe_coding-37 | Generated projects pass basic functionality and fail on system design, the data layer and resource management | moderate | ProjDevBench with six agents in 2026, and the 2026 backend constraint study naming data-layer defects the leading root cause | [24][25] | `staff.ts#3:key`, `senior.ts#51:key`, `senior.ts#73:key`, `junior.ts#18:key` |
| vibe_coding-38 | People who cannot program hit a communication barrier when they prompt a code model: they lack the shared vocabulary and technical understanding to say what they want in terms the model can act on | moderate | A 2024 controlled study of 67 non-programmers, and a 2024 user study of 10 low-code customers editing an app through GPT-4 Turbo. Pre-agent chat tools | [34][43] | `senior.ts#47:key`, `staff.ts#67:key` |
| vibe_coding-39 | Experienced professional developers mostly do not vibe code with agents: they keep control of design and implementation, and use their expertise to steer the agent | moderate | Field observations of 13 and a survey of 99 experienced developers using agents in 2025, with a 2025 interview study placing developers on a continuum from delegation to co-creation. Models not named | [35][9] | `senior.ts#11:key`, `staff.ts#47:key`, `senior.ts#84:key` |
| vibe_coding-40 | Real coding agent use is bimodal: in 41 percent of sessions the agent wrote virtually all committed code, and in 25 percent the human wrote all of it | moderate | One 2026 dataset of almost 18,000 open-source sessions, about 85 percent of them Claude Code. Open-source developers only. The same study's vulnerability and code-survival findings belong to `security` and `code_quality` | [46] | `staff.ts#11:key`, `senior.ts#66:key`, `junior.ts#85:key` |
| vibe_coding-41 | Building a working website from scratch failed most functional tests for the leading 2025 pairings: the best agent and model passed 27.8 percent of test cases, and Claude 3.7 Sonnet solved 25.1 percent of sequential project tasks first time | moderate | WebGen-Bench with Bolt.diy on DeepSeek-R1, and Web-Bench with 50 projects of 20 tasks each, both 2025. `-13` holds the 2026 frontier rates | [37][38] | `senior.ts#69:key`, `senior.ts#88:key` |
| vibe_coding-42 | Generated backends fail more in less popular or convention-heavy frameworks than in minimal ones | moderate | BaxBench, 392 backend tasks in 2025 with OpenAI o1 best at 62 percent correct, and the 2026 constraint study in eight frameworks. BaxBench's exploit rates belong to `security` | [39][25] | `senior.ts#14:key`, `senior.ts#70:key`, `junior.ts#72:key` |
| vibe_coding-43 | Near-saturated function-level scores do not carry over to whole applications: no model of 16 exceeded a 45 percent functional score on application-level generation | moderate | RAL-Bench with 16 frontier models in 2026, zero-shot, and Web-Bench in 2025 against a HumanEval Pass@1 of 99.4 percent | [40][38] | `staff.ts#15:key`, `senior.ts#52:key`, `staff.ts#86:key`, `junior.ts#71:key` |
| vibe_coding-44 | Agents asked to build a website tend to generate the frontend only, and fancy visual effects mask missing data processing and storage | moderate | FullStack-Bench with frontend, backend and database tests, 2026, and six app builder platforms in 2026. Models of 2026 | [41][11] | `senior.ts#33:key`, `staff.ts#50:key`, `junior.ts#15:key`, `mid.ts#15:key` |
| vibe_coding-45 | Novices given an AI assistant often hand it the whole task and rarely verify the solution it returns | moderate | 15 CS1 students with ChatGPT in 2024, about a third of cases pasting the full task, and a 2025 Replit think-aloud study of students | [42][6] | `senior.ts#55:key`, `staff.ts#73:key`, `staff.ts#89:key` |
| vibe_coding-46 | Developers in real IDE chat sessions delegate diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves | moderate | 11,579 Cursor and GitHub Copilot sessions from 899 developers committed to public repositories, 2025 to 2026, with a 2025 grey literature review of checks delegated back to the AI | [47][3] | `senior.ts#17:key`, `staff.ts#36:key`, `junior.ts#57:key` |
| vibe_coding-47 | Students building a frontend through an LLM alone were more likely to end with runnable code when their queries asked it to fix errors, regardless of prior knowledge | moderate | One 2025 study of students restricted to LLM-written code on a frontend framework. Models not compared. One study only | [36] | `senior.ts#59:key`, `staff.ts#77:key` |
| vibe_coding-48 | Steering a coding agent is mostly correction: users pushed back on agent output in half of all turns, and over 90 percent of visible resolutions of a misalignment needed an explicit user correction | retired | Retired on 2026-11-11 by QUIZ-467 as a duplicate of `agentic_coding-48` and `-97`, which own the developer's correction of a coding agent under ADR 0003. Kept so that the ID is never reused | [46][48] | — |
| vibe_coding-49 | In 2026 agent workloads the long waits sit at the user: agent turns complete quickly, and the gaps between turns are user idle periods of minutes | moderate | Production GitHub Copilot traces of 3.2 million users in June 2026, and 4,300 Claude Code and Codex sessions in 2026. Bounds `-07`, which measured waiting for the model in 2025 streamed chat sessions | [49][50] | `staff.ts#22:key`, `senior.ts#40:key`, `senior.ts#93:key`, `junior.ts#96:key` |
| vibe_coding-50 | Builders who let the AI write freely produce code that works as well as scaffolded builders' code, but most of them cannot maintain it without the AI: 77 percent failed a maintenance task during an AI blackout, against 39 percent with an explanation gate | moderate | A 2026 between-subjects experiment with 78 AI-native learners, Cursor on Claude 3.5 Sonnet, with a 2026 mixed-methods study finding non-technical users blocked at maintenance. Short tasks, not months of upkeep | [33][17] | `senior.ts#25:key`, `staff.ts#60:key`, `junior.ts#80:key`, `mid.ts#80:key` |
| vibe_coding-51 | Product teams use vibe coding for early front-end prototypes and rarely for production: integration with backends, APIs and deployment pipelines is the main bottleneck after the minimum viable product | moderate | Interviews with 22 product team members in 2025, and a 2026 mixed-methods study of 85 surveyed users. Tools of 2025, models not named | [44][17] | `staff.ts#44:key`, `senior.ts#81:key`, `senior.ts#98:key`, `mid.ts#27:key` |
| vibe_coding-52 | Taking vibe-coded software toward production moves the effort from writing code to stating and auditing constraints the generator leaves out, such as tenant isolation, background processing and integration | moderate | A 2026 experience report from one full-stack team on two systems, and the 2025 product team interviews. Small samples, and access control as a vulnerability belongs to `security` | [45][44] | `senior.ts#26:key`, `staff.ts#61:key`, `staff.ts#81:key`, `junior.ts#4:key`, `mid.ts#6:key` |
| vibe_coding-53 | People who code with AI mostly check its output by running it: automated tests and review by another person are rare, and confidence in the check tracks confidence in the tool and in oneself, not the strategy used | moderate | 527 accounts from a 2025 survey of researchers who write code, with a 2025 grey literature review of skipped testing. Tools of 2025, models not named | [51][3] | `senior.ts#56:key`, `staff.ts#74:key` |
| vibe_coding-54 | A builder who knows that AI-generated code is often wrong will catch its errors | folklore | Searched for and contradicted, Checking Unread Code: business users repeatedly warned that the AI errs still missed critical flaws in 2025, and a 2026 survey of 162 vibe coders found risk awareness spread across all groups while the capacity to verify stayed experience-dependent | [20][5] | `senior.ts#89:distractor` |
| vibe_coding-55 | Asked to judge its own work, ChatGPT often called its incorrect code correct and its failed repairs successful, with average error rates of 39 and 28 percent | retired | Retired on 2026-11-11 by QUIZ-465 as a duplicate of `llm_fundamentals-33`, which owns model self-correction and self-verification under ADR 0003. Kept so that the ID is never reused | [52] | — |
| vibe_coding-56 | Asking the AI to confirm that its own code works is a reliable check | retired | Retired on 2026-11-11 by QUIZ-465 as a duplicate of `ai_code_review-40`, which owns model self-correction and self-verification under ADR 0003. Kept so that the ID is never reused | [3][52] | — |
| vibe_coding-57 | Self-repair works when the model gets concrete execution feedback: feeding errors back raised pass rates for every model tested, most of the gain came in the first two rounds, and a revision request with no failure detail repaired 16 percent of failing programs | retired | Retired on 2026-11-11 by QUIZ-465 as a duplicate of `llm_fundamentals-32`, which owns model self-correction and self-verification under ADR 0003. Kept so that the ID is never reused | [60][59] | — |
| vibe_coding-58 | Repeated blind requests to an LLM to find and fix bugs damage correct programs faster than they repair buggy ones, and often fall into cycles that add and remove the same change | retired | Retired on 2026-11-11 by QUIZ-465 as a duplicate of `llm_fundamentals-31`, which owns model self-correction and self-verification under ADR 0003. Kept so that the ID is never reused | [58][59] | — |
| vibe_coding-59 | Each round of asking the AI to find and fix bugs leaves the code better than before | folklore | Searched for and contradicted, Iteration & Repair: fixes are applied by builders without comprehension and checks delegated to the AI in 2025 accounts, while blind iterative fixing in 2026 damaged correct code and cycled, and revision without failure detail rarely repaired | [3][58][59] | `mid.ts#42:distractor` |
| vibe_coding-60 | Finding the subtle fault in its own code does not scale with a model's general coding ability, and self-written tests that miss the fault make the repair worse than no test | retired | Retired on 2026-11-11 by QUIZ-465 as a duplicate of `llm_fundamentals-33`, which owns model self-correction and self-verification under ADR 0003. Kept so that the ID is never reused | [61] | — |
| vibe_coding-61 | Learners who meet a runnable bug in generated code tend to edit the code directly and succeed more often next attempt, while a wrong program caused by the prompt leads them to refine the prompt | moderate | 2,636 sessions from 917 introductory students in a 2026 prompt-centered course with injected bugs. Models not named | [54] | `senior.ts#21:key`, `staff.ts#78:key`, `senior.ts#94:key` |
| vibe_coding-62 | The model tier decides much of a whole-app outcome: across 13 frontier models in 2026, whole-repository pass@1 ran from 11.7 to 67.7 percent, and in 2025 paid models built 11 to 14 of 16 requested functions where free ones built 0 to 4 | moderate | E2E-SWE with 13 models in 2026, ViBench in 2026 where no open-weight model passed 12 percent first time, and a 2025 non-technical prompting study with Gemini Pro and GPT-5 | [63][14][56] | `senior.ts#15:key`, `staff.ts#33:key` |
| vibe_coding-63 | Given a precise authoritative specification, 2026 frontier agents built large whole systems: the best solved 19 of 22 standards-driven tasks of 1,000 to 10,000 lines, and the best reimplemented programs from behavior alone at 56 percent | moderate | SWE-AGI with gpt-5.3-codex and claude-opus-4.6, and MirrorCode, both 2026. Large budgets, up to 19 days for one attempt. How to write the specification belongs to `agent_specs` | [62][57] | `staff.ts#16:key`, `senior.ts#34:key`, `senior.ts#86:key`, `mid.ts#71:key` |
| vibe_coding-64 | A model that leads the coding benchmarks will build a working app from a prompt | folklore | Searched for and contradicted, Whole-App Generation: model cards treat a few coding benchmark scores as broad capability, yet in 2025 and 2026 GPT-5.4 solved 25 percent of long-horizon evolution tasks against 72.8 percent for GPT-5.2 on SWE-Bench Verified, open-weight models competitive on SWE-bench failed end-to-end apps, and no model passed 45 percent functional score on application-level generation | [64][65][14][40] | `staff.ts#15:distractor`, `senior.ts#53:distractor`, `staff.ts#86:distractor` |
| vibe_coding-65 | A complete app generated by a coding agent often does not run on another machine: 68.3 percent of artifacts ran out of the box in a clean environment, and half of the failures were missing dependencies and configuration rather than faulty code | moderate | One 2026 study of 300 artifacts from three coding agents across Python, JavaScript and Java. Java ran at 44 percent | [53] | `staff.ts#51:key`, `junior.ts#34:key` |
| vibe_coding-66 | An AI app builder takes a non-technical user from an idea to a deployed product that the user maintains | folklore | Searched for and contradicted, Prototype to Production: builders market creation for everyone, yet in 2025 and 2026 non-technical users stalled at deployment and upkeep, product teams kept vibe coding to prototypes, and novices' task completion fell as tasks moved past onboarding | [17][44][55] | `senior.ts#45:distractor`, `senior.ts#63:distractor`, `mid.ts#64:distractor` |
| vibe_coding-67 | Novices in an AI full-site generator finish onboarding but fail more as the work moves to customization: task completion fell to 67 and then 33 percent | moderate | Twelve novices with Wix ADI and eye tracking in 2025, with a 2026 mixed-methods study finding non-technical users blocked past prototyping | [55][17] | `senior.ts#63:key`, `staff.ts#80:key`, `mid.ts#64:key` |
| vibe_coding-68 | The ability to break a task into parts predicts success when building with an LLM: a computational thinking score predicted who could develop software with ChatGPT, and learners without programming knowledge could not turn a task into requests the model could act on | moderate | A 2023 experiment with ChatGPT of that year, which its authors call limited, a 2024 quasi-experiment with 50 learners and ChatGPT, and a 2025 study of 36 non-major students in which technical expertise, not AI familiarity or communication skill, predicted success. Complements `-04` | [81][82][83] | `senior.ts#29:key`, `staff.ts#48:key`, `junior.ts#14:key` |
| vibe_coding-69 | Writing the request in a language other than English costs accuracy, and the cost shrinks with current commercial models: Chinese instructions cut pass@1 by at least 13 percent across nine code models, while GPT-5, Gemini 2.5 Pro and DeepSeek V3.2 showed only a slight English advantage | moderate | Function-level benchmarks: nine code models in 2024, three reasoning models on HumanEval-XL in 2026, and a 2026 Verilog benchmark where open-source models lost up to 23.9 percent and commercial models stayed near parity. A 2024 study found non-native English speaking students could solve problems by prompting in their own language but struggled to name programming terms | [84][85][86][87] | `staff.ts#12:key`, `senior.ts#48:key`, `staff.ts#84:key`, `mid.ts#13:key` |
| vibe_coding-70 | Generative AI has not evened out who does the technical building: in a large hackathon, women used it less than men for coding, prototyping and API integration, with minimal or reversed gaps for brainstorming and market research | moderate | A 2025 quantitative study of one of the largest hackathons, and a 2024 survey of 2,692 Norwegian students in which men used chatbots more often and for more kinds of task. Models not named. Self-reported use, not build outcomes | [88][89] | `staff.ts#29:key`, `senior.ts#67:key` |
| vibe_coding-71 | Breaking AI-generated data analysis into visible steps helps people check it: step-wise or phase-wise decomposition, helper columns and visual traces of the code made errors easier to find than a chat reply with raw code | moderate | Four small within-subjects studies from 2023 to 2025 (n=18, 24, 12 and 18) with code generators of those years, and a 2025 survey in which step formatting helped business users only partly (`-21`). Research prototypes, not commercial builders | [66][67][68][69][20] | `senior.ts#18:key`, `staff.ts#75:key`, `senior.ts#92:key` |
| vibe_coding-72 | People checking an AI-generated data analysis check the data as much as the code: they compare results with values they already know and inspect intermediate tables, and experienced analysts plan their checks systematically | moderate | A 2024 qualitative study of 22 analysts with Code Interpreter output of 2023, and a 2024 formative study of 8 users of ChatGPT data analysis. Small qualitative samples | [70][68] | `senior.ts#36:key`, `staff.ts#54:key` |
| vibe_coding-73 | A generated interface can pass automated accessibility checks and still fail screen reader users: 300 UIs from three commercial models held 541 semantic violations, such as meaningless alt text, that syntactic checkers cannot see | moderate | A 2026 analysis of 300 LLM-generated UIs, and a 2025 evaluation of ChatGPT and Claude output in which expert review found semantic structure barriers that persisted. Models of 2025 to 2026 | [71][72] | `staff.ts#21:key`, `senior.ts#75:key`, `staff.ts#90:key`, `junior.ts#21:key`, `junior.ts#98:key`, `mid.ts#35:key`, `mid.ts#97:key` |
| vibe_coding-74 | Generated code that runs can still be scientifically wrong: LAMMPS input scripts from eight LLMs passed the parser 91 percent of the time, yet only 1 of 80 scripts for the most complex prompt was fully correct | moderate | One 2026 molecular dynamics evaluation of eight state-of-the-art models, a 2025 benchmark of open-source LLMs writing scientific analysis code that found frequent failures and misleading results, and a 2026 chart study in which many failures showed only after rendering. Domain-specific scientific code | [77][78][79] | `senior.ts#19:key`, `staff.ts#37:key`, `staff.ts#91:key`, `junior.ts#5:key` |
| vibe_coding-75 | Checking behavior on concrete inputs lets people judge programs they cannot read: non-programmers choosing between the outputs of candidate SQL programs on chosen inputs matched expert annotators at 75 percent accuracy | moderate | A 2022 text-to-SQL study with Codex candidates, and a 2025 study of 18 users in which tests generated from prompt constraints and shown visually improved detection of issues in LLM data-wrangling scripts | [80][69] | `senior.ts#37:key`, `staff.ts#55:key`, `junior.ts#2:key`, `mid.ts#5:key` |
| vibe_coding-76 | Handing the check of a generated web app to an AI testing agent is not yet reliable: every vision-language model tested performed poorly at finding the annotated bugs in 102 AI-generated web apps, and an agent tester's bug reports on 120 websites were 85 percent false positives | moderate | A 2026 benchmark of 102 AI-generated web applications with mainstream vision-language models, and a 2025 agent-based tester on 120 human-built academic websites. The builder's delegation of a check stays here; model self-verification belongs to `llm_fundamentals` | [96][97] | `staff.ts#19:key`, `senior.ts#38:key`, `staff.ts#92:key`, `junior.ts#58:key`, `mid.ts#57:key` |
| vibe_coding-77 | Websites built from prompts mostly ship with accessibility failures: 84 percent of ChatGPT-built sites from 88 developers had violations, and AI design tools and website builders produced contrast, target size and screen reader problems | moderate | GPT-3.5 in 2024, five AI design tools with 50 UIs in 2025, three generative website builders tested with a screen reader in 2024, and the LLM-built sites of 20 professional developers in 2026 with consistent structural failures. `-19` holds one clinical app's accessibility failures | [74][73][76][75] | `senior.ts#43:key`, `senior.ts#99:key`, `junior.ts#99:key` |
| vibe_coding-78 | Asking for accessibility in the prompt does not make a generated site accessible: with ChatGPT and Claude it reduced violations but semantic barriers persisted, and across five AI design tools it did not improve compliance | moderate | Two 2025 evaluations against WCAG 2.1, of chat models and of AI design tools of that year | [72][73] | `senior.ts#27:key`, `staff.ts#62:key`, `staff.ts#98:key`, `junior.ts#97:key` |
| vibe_coding-79 | Generated service applications that pass their functional tests degrade under sustained load: in 48- to 50-hour runs, memory grew steadily in most application and environment combinations | moderate | Two studies from one group, 2025 and 2026, with Bolt and other LLM generation platforms on BaxBench backend scenarios. The 2026 study found the same aging patterns in human-written implementations, so the finding is that functional tests miss it, not that generated code ages worse | [90][91] | `senior.ts#28:key`, `staff.ts#45:key`, `mid.ts#25:key` |
| vibe_coding-80 | Deployment configuration is a weak step in going live: six LLMs produced deployable infrastructure templates on the first attempt 20.8 to 30.2 percent of the time, and seven models later resolved 52.9 to 75 percent of deployment tasks, with service readiness the largest failure stage | moderate | DPIaC-Eval with 153 cloud scenarios in 2025, and FDE-Bench with 136 Docker, Compose and Kubernetes tasks in 2026. The security compliance rate of the templates belongs to `security` | [92][93] | `staff.ts#26:key`, `senior.ts#44:key`, `staff.ts#99:key`, `mid.ts#33:key` |
| vibe_coding-81 | A model's general coding rank does not carry over to specialized frameworks: top general-domain models did not consistently lead across 12 application domains, and the best coding agent, Claude Code, reached 34.2 percent on domain-specific project tasks | moderate | DomainCodeBench with ten LLMs, published 2024 to 2026, and KOCO-BENCH in 2026 with Gemini 2.5 Pro among the models. Complements `-64`, which holds the general-benchmark belief | [94][95] | `staff.ts#17:key`, `senior.ts#53:key`, `senior.ts#87:key`, `mid.ts#72:key` |
| vibe_coding-82 | Novices who ask an AI for debugging help mostly send short requests with little context: many debugging queries gave no description of the problem or the intended behavior, and ChatGPT users wrote brief zero-shot prompts and rarely refined them | moderate | More than 2,500 queries from 52 students to an LLM teaching assistant over a 2023 semester, GPT-3.5 era, and a 2025 lab study of 20 introductory students with ChatGPT. Students on course tasks, not builders of whole apps | [98][99] | `senior.ts#60:key`, `senior.ts#95:key`, `mid.ts#22:key` |
| vibe_coding-83 | Error help shaped like an expert's explanation speeds novice repair where a stock LLM explanation does not: handwritten expert explanations beat GPT-4 in 2024, and GPT-4o tuned to the expert style beat baseline GPT-4o in 2025, although students preferred the baseline | moderate | Two within-subjects studies of CS1 students on six debugging tasks each, 106 students with GPT-4 in 2024 and 80 with GPT-4o in 2025. The task itself affected reruns and failures more than the message style did. Extends `-27`. Learning effects of error feedback belong to `ai_workflow` | [30][100] | `senior.ts#22:key`, `staff.ts#40:key`, `senior.ts#77:key` |
| vibe_coding-84 | General AI familiarity does not predict success with LLM tools, but knowing how the models work does: knowledge of AI technology predicted prompt quality where overall AI literacy did not, and the students who best understood the models used them most deliberately and scored highest | moderate | Three small studies: 45 students with ChatGPT on non-coding tasks in 2024, 36 non-major students analyzing data with an LLM in 2025, and a 2026 randomized pilot of 33 master's students in data analytics, a preprint. `prompting-134` holds prompt skill predicting output quality | [101][83][102] | `senior.ts#12:key`, `staff.ts#30:key` |
| vibe_coding-85 | Planning before prompting marks the students who succeed with an AI coding assistant: high-resilience students planned significantly more and worked in a reflective cycle, high computational-thinking students used the assistant to understand code, and struggling students used it reactively for answers | moderate | 50 senior students in 2025, 52 eighth graders with an AI coding assistant in 2026, and 21 observed novices with 2023 tools. A 2025 log study of 2,376 ChatGPT interactions from 120 students found reflection and evaluation rare. Models mostly not named. Complements `-68` | [103][106][104][105] | `senior.ts#30:key`, `staff.ts#49:key` |
| vibe_coding-86 | As a project grows, builders manage the model's context on purpose: developers in real IDE chat sessions start new sessions to refresh context and keep plans in persistent files, and in one 108,000-line build agents lost coherence across sessions until project knowledge was written down | moderate | 11,579 Cursor and GitHub Copilot sessions from 899 developers, 2025 to 2026, and a 2026 experience report of 283 sessions over 70 days of part-time work by one developer. How to write the plan file belongs to `agent_specs`, and drift within one conversation belongs to `prompting` | [47][107] | `staff.ts#23:key`, `senior.ts#41:key`, `junior.ts#93:key`, `mid.ts#78:key` |
| vibe_coding-87 | Beginners cannot reliably describe in words a program that they could write: 120 beginning coders struggled to write and edit working prompts for problems at their own skill level, and the most common failure of more than 900 CS1 students was leaving out key details | moderate | A 2024 controlled study with a code model of 2023 on 48 problems, and a 2026 course with GPT-4o mini. Programming students, not non-programmers, whose vocabulary barrier is `-38` | [19][108] | `senior.ts#49:key`, `staff.ts#68:key`, `junior.ts#1:key` |
| vibe_coding-88 | When a generated program is wrong, novices add detail to the request instead of starting over or reading the code: beginners kept extending a failing prompt even when a fresh one would have worked better, and students whose prompts failed clarified their intent instead of tracing the code or the failing tests | moderate | 120 beginning coders with a code model of 2023, whose prompting did not improve during the study, and more than 900 CS1 students with GPT-4o mini in 2026. `-61` holds the choice between editing and re-prompting by bug source | [19][108] | `staff.ts#56:key`, `senior.ts#78:key`, `staff.ts#95:key`, `junior.ts#39:key` |
| vibe_coding-89 | Novices given a task that the AI cannot solve outright fall into a loop of submitting the wrong generated code and asking the AI to fix it, instead of diagnosing the fault | moderate | 37 students with ChatGPT in 2025 on a task it could not solve directly, 30 novices with GPT-4o in 2024 who relied on repeated prompting instead of independent debugging, and 2025 engineering students who could not find and fix bugs in generated MATLAB code. The learning outcomes of these studies belong to `ai_workflow` | [109][110][111] | `staff.ts#41:key`, `staff.ts#79:key`, `senior.ts#96:key` |
| vibe_coding-90 | On small, well-specified exercises, a person who rewords the request or gives feedback recovers most first-attempt failures: Copilot solved about half of 166 CS1 problems first time and 60 percent of the rest after natural-language changes, and ChatGPT went from 75.5 to 97.3 percent of 184 bioinformatics exercises within seven attempts | moderate | Codex-based Copilot in 2022 and ChatGPT in 2023, with the researchers, not novices, writing the feedback. Bounds the folklore `-26`: the gain holds for small exercises, not for whole apps or complex web tasks (`-25`) | [112][113] | `senior.ts#23:key`, `staff.ts#42:key` |
| vibe_coding-91 | Because generation is random, a single run cannot tell a builder whether a change to the prompt helped: sampling variation could make a student prompt look more or less effective than it was, and builders describe repair as rolling the dice | retired | Retired on 2026-11-11 by QUIZ-467 as a duplicate of `llm_fundamentals-10`, which owns run-to-run variation of generated code under ADR 0003. Kept so that the ID is never reused | [114][19][1] | — |
| vibe_coding-92 | Most prompting in a vibe coding session is repair, not new features: 61 percent of students' prompts on Replit were debugging requests, and in IDE chat sessions modification and debugging persisted across consecutive turns once the opening turns had framed the task | moderate | 19 students thinking aloud on Replit in 2025, and 11,579 Cursor and GitHub Copilot sessions from 2025 to 2026. Models not named | [6][47] | `staff.ts#57:key`, `senior.ts#79:key`, `staff.ts#96:key`, `junior.ts#79:key` |
| vibe_coding-93 | Blind and low-vision programmers gain speed and access from AI code assistants but meet new barriers: they struggle to convey intent and to interpret output across views, are flooded by suggestions, and are more exposed to hallucinations than sighted colleagues | moderate | A 2025 task study of developers with visual impairments using an AI coding assistant, a two-week 2025 study of 16 screen reader programmers with GitHub Copilot, and 39 interviews with blind and low-vision software professionals in 2025 | [115][116][117] | `staff.ts#31:key`, `senior.ts#68:key` |
| vibe_coding-94 | In teams that build with generative AI, how the team works decides the result more than technical expertise or access to AI: hackathon success depended on team structure and communication, not computational expertise, and strong teamwork beat AI access in team experiments | moderate | A four-week student hackathon in 2025, a 2026 multi-institution study with team experiments of 47 students, and ten design teams of 40 students in 2026, where the technically stronger teams used AI for technical support. Models mostly not named. Teams, not solo builders | [118][119][120] | `senior.ts#13:key`, `staff.ts#32:key`, `senior.ts#85:key`, `junior.ts#50:key` |
| vibe_coding-95 | Of the two skills that predict vibe coding performance, programming knowledge outweighs writing: CS achievement correlated at r = .39 and writing skill at r = .29, with CS adding about twice the unique variance, and prompts written at a higher English proficiency gave more correct code with every model tested | moderate | The preregistered 2026 study of 100 tertiary students behind `-04`, and a 2025 study that rewrote 164 HumanEval prompts at CEFR levels across several models. Extends `-04` with the order of the effects. `-69` holds prompts in other languages | [7][121] | `staff.ts#13:key`, `senior.ts#50:key`, `staff.ts#69:key`, `staff.ts#85:key` |
| vibe_coding-96 | Turning a screenshot or mockup into a web page fails mostly on the visual elements themselves, and interaction fails more than layout: models omit, distort and misplace elements, and generate interactive behavior worse than the static page | moderate | Design2Code, 484 real web pages with GPT-4V, GPT-4o, Gemini and Claude models of 2024, where judges found GPT-4V pages fit to replace the original in 49 percent of cases. A 2024 study of GPT-4o element omission, distortion and misarrangement. Interaction2Code, 127 pages and 374 interactions in 2025. FullFront, the whole front-end workflow in 2025 | [122][123][124][125] | `senior.ts#71:key`, `staff.ts#72:key`, `junior.ts#86:key` |
| vibe_coding-97 | A generated game that runs is often not the game that was asked for: whether the project executes runs well ahead of whether it meets the specification, and game rules and ending conditions are the hardest parts | moderate | Spec2Game, 14 LLMs and 3,330 generated projects in 2026. GameXpert-Bench, 97 games across 11 genres in 2026, where coding agents built playable foundations better than they verified runtime behavior. Boardwalk, where Claude 3.7 Sonnet produced 55.6 percent of board games with no errors in 2025 | [126][127][128] | `senior.ts#35:key`, `junior.ts#38:key`, `mid.ts#38:key` |
| vibe_coding-98 | A successful build hides whether a generated mobile app works: the best of 12 LLMs made 18.8 percent of 101 Android apps functionally correct, and OpenHarmony apps built in 95 to 100 percent of tasks while only 48 to 58 percent completed the task | moderate | AppForge in 2025, where GPT-5 was the best model. SWE-Bench Mobile in 2026, 22 agent and model configurations with a best of 12 percent and up to a sixfold gap from agent design. OpenHarmony Bench in 2026 with eight LLMs | [129][130][131] | `staff.ts#18:key`, `staff.ts#34:key`, `junior.ts#52:key`, `mid.ts#51:key` |
| vibe_coding-99 | Agents that build a whole spreadsheet model from a request fall short of professional modeling standards, and the result degrades once the model chains more than a few calculations | moderate | WorkstreamBench, 18 agents on end-to-end finance spreadsheet tasks in 2026. A 2026 study of GPT models on small problem statements and the Wall task, with inconsistent models. A 2025 evaluation of ChatGPT on spreadsheet modeling assessments | [132][133][134] | `senior.ts#16:key`, `staff.ts#35:key`, `staff.ts#87:key`, `mid.ts#31:key` |
| vibe_coding-100 | A generated web app can look right and still fail in behavior: 13 of 14 systems scored lower on behavior than on visual match, audited deliveries had unresponsive controls 90.1 percent of the time, and every app in a four-app study held a silent failure | moderate | VISTA, 14 coding systems in 2026 with a best joint score of 0.553 on web and 0.378 on mobile. FlowCheck, 23 failures across 4 apps from 3 vibe coding systems in 2026. A 2026 study of 450 scripts from Claude 3.5 Haiku, GPT-4o-mini and Gemini 2.5 Flash, where about 85 percent ran and about 45 percent of those failed silently. Extends `-19` with rates | [135][136][137] | `staff.ts#38:key`, `senior.ts#76:key`, `junior.ts#36:key`, `mid.ts#36:key` |
| vibe_coding-101 | How a generated database query is shown decides how many errors non-experts catch: with interactive step-by-step explanations, accuracy rose from 48 to 85 percent, against 56 and 67 percent for two earlier correction methods, with no significant gap by expertise | moderate | SQLucid, a 2024 user study with text-to-SQL models of that year. A 2024 study of 26 participants that found existing error-handling mechanisms of limited help, and a 2023 study of 24 participants with editable step explanations. Research prototypes. `-71` holds data analysis, and `-75` holds checks on concrete inputs | [138][139][140] | `staff.ts#20:key`, `senior.ts#57:key`, `senior.ts#91:key`, `junior.ts#90:key` |
| vibe_coding-102 | Developers without accessibility training rarely ask an AI coding assistant for accessible code, and they skip the manual steps it suggests, such as replacing placeholder alt text | moderate | GitHub Copilot, a 2024 formative study of 16 developers and a 2025 controlled study of 20 novice developers, both by one research group. Gives a cause for `-77` | [141][142] | `senior.ts#64:key`, `staff.ts#82:key`, `senior.ts#100:key`, `mid.ts#98:key` |
| vibe_coding-103 | Generated native Android screens carry accessibility faults too, and the layout toolkit matters: across 702 issues in four studies, Jetpack Compose screens were more accessible than screens built with other layout methods | moderate | One 2026 paper with four studies of seven mobile UI types, with ChatGPT, Sabiá and GitHub Copilot. The same paper found that explicit requests for accessibility often added problems, which agrees with `-78` | [143] | `staff.ts#27:key`, `senior.ts#82:key`, `staff.ts#100:key`, `mid.ts#100:key` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-11-01 | L1 | 3 | 25 claims enumerated from the landscape queries |
| 2 | 2026-11-01 | L2 | 7 | Every claim graded, 7 folklore rows added from belief-aimed queries, 12 more claims |
| 3 | 2026-11-11 | L3 | 8 | QUIZ-463. Boundary queries on `-32`, the thin rows and the five E36 lines: 15 moderate claims (`-38` to `-52`). `-32` stays contested with its moderator logged, and `-49` bounds `-07` to chat-era tools |
| 4 | 2026-11-11 | L3 | 8 | QUIZ-464. Belief-aimed queries, including the overconfidence query that pass 2 lost to a rate limit: 5 folklore rows (`-54`, `-56`, `-59`, `-64`, `-66`), each beside the finding that corrects it, and 10 moderate claims (`-53`, `-55`, `-57`, `-58`, `-60` to `-63`, `-65`, `-67`). No regrade |
| 5 | 2026-11-11 | L3 | 20 | QUIZ-465. Aimed at Builders & Skills, Checking Unread Code and Prototype to Production: 14 moderate claims (`-68` to `-81`), no folklore, no regrade. 0.70 keyable claims a query |
| 6 | 2026-11-11 | L3 | 21 | QUIZ-466. Aimed at Iteration & Repair and Builders & Skills: 14 moderate claims (`-82` to `-95`), no folklore, no regrade. Each line reaches 18 keyable claims by hand count. 0.67 keyable claims a query |
| 7 | 2026-11-11 | L3 | 29 | QUIZ-651. Aimed at Whole-App Generation, Checking Unread Code and Prototype to Production: 8 moderate claims (`-96` to `-103`), no folklore, no regrade. By hand count, Whole-App Generation reaches 18, Checking Unread Code 16 and Prototype to Production 16. 0.28 keyable claims a query |
| 8 | 2026-11-11 | L4 | 0 | QUIZ-467. Mapping pass: 40 of 40 questions key a strong or moderate claim, 55 keyable claims uncovered. `-48` and `-91` retired as duplicates of `agentic_coding` and `llm_fundamentals` rows |
| 9 | 2026-11-22 | L4 | 0 | QUIZ-792. Count check, no research: the bank holds 400 questions, and 84 strong or moderate claims key a question (`claims-without-lesson.mjs vibe_coding`, before E55). Pass 8 counted the bank at 40 |

Both passes ran in one session on the day QUIZ-327 was filed, because the ticket
names L2 as its target. Pass 2 aimed at practitioner belief: the misconception
query and the manual-edit query asked what builders assert, and they earned the
folklore rows on programming knowledge, one-shot prompting and re-prompting. One
further belief query, on whether end users overestimate the correctness of code
they cannot read, was rate-limited and did not run. It is not logged below.

Pass 3 aimed one query at `-32`, two at the thin rows, and one or more at each
of the five E36 lines. The acceptance-testing query returned only test
generation tools and gave no claim.

Pass 4 queried the disconnect between what builders believe and what was
measured, one or more queries a line. Two queries gave no folklore row, and the
log above says why.

Pass 5 aimed at the three lines furthest from the gate. Seven of its 20
queries gave no keyable claim: the prompt-design, low-code maintenance,
gender, clinician, teacher, requirements-ambiguity and mental-model queries.
The rate fell from 1.25 to 0.70 keyable claims a query.

Pass 6 aimed at the two lines that QUIZ-466 kept after the re-slice. Ten of
its 21 queries gave no keyable claim: the developer adoption, version
control, personal software, domain expertise, coding agent adoption, UX
designer, non-native speaker, senior against junior, personality and older
adult queries. The two adoption queries returned findings that other ledgers
already grade. The rate was 0.67 keyable claims a query.

Pass 7 aimed at the three lines that QUIZ-651 took from QUIZ-466. Twenty-two
of its 29 queries gave no keyable claim. Prototype to Production was the
hardest line: eleven queries aimed at it returned findings that this ledger or
another ledger already grades, and only the accessibility query added rows. A
rerun query on data analysis found a claim that `llm_evaluation-21` already
holds. The rate fell from 0.67 to 0.28 keyable claims a query.

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `vibe coding empirical study who builds software from prompts without reading code`
- `vibe coded applications quality maintainability production readiness evaluation`
- `non-programmers building applications with LLMs debugging difficulties without code understanding`
- `vibe coding misconceptions beliefs anyone can build production software without programming knowledge evidence`
- `LLM agents extending their own generated code iterative modification errors compound end-to-end application benchmark`
- `deployed AI-built web apps by non-developers failures exposed data abandoned maintenance study`
- `when do developers stop prompting and edit generated code manually, prompt-only constraint no manual edits outcomes`
- `maintenance of vibe-coded tools by non-programmer owners over months after deployment`
- `prior programming experience moderates success building working applications with AI coding agents, non-programmers versus developers experiment`
- `end users test LLM-generated applications by running them without reading code, acceptance testing strategies and missed defects`
- `LLM full-stack web application generation benchmark frontend backend database integration success rate 2025 2026`
- `novice programmers give up on AI assistant after repeated unhelpful responses, help-seeking breakdowns with ChatGPT and coding agents`
- `no-code natural language application development by non-technical users with LLM agents deployment success evaluation`
- `AI-generated prototype to production transition: startups and teams rewriting vibe-coded MVPs, deployment and scaling failures`
- `large-scale analysis of real user sessions with coding agents: interaction logs, prompts per task, time waiting, repeated requests`
- `end users overestimate the correctness of AI-generated code they cannot read: overconfidence and trust calibration of non-programmers`
- `code that runs without errors treated as correct: misconception that executing successfully means AI-generated code is right, evidence`
- `claims that AI app builders democratize software creation for anyone without technical skills versus empirical evidence on non-technical users`
- `practitioners expect AI coding agents to build complete applications autonomously; expectations versus measured capability, hype versus evidence`
- `asking an LLM to fix its own bug without new information: self-repair and self-debugging effectiveness, belief versus evidence`
- `vibe coders perceive their AI-built apps as maintainable and production ready; perceived quality versus measured defects after launch`
- `assumption that models scoring high on coding benchmarks such as SWE-bench will build working end-to-end applications, evidence of the gap`
- `domain experts such as clinicians or scientists believe domain knowledge is enough to build correct software with AI; errors in end-user built AI-generated tools`
- `end-user programmers and citizen developers building software with large language models: who succeeds, domain expertise, prompt specification skill`
- `non-programmers verifying LLM-generated spreadsheet formulas or data analysis results: error detection, overreliance, automation bias`
- `designers, scientists and product managers using AI code generation to build working prototypes: who adopts, what they build, barriers by background`
- `maintenance and evolution of applications built with low-code or AI app builders after deployment: technical debt, vendor lock-in, rewrites`
- `accessibility of websites and user interfaces generated by LLMs: WCAG violations in AI-generated web pages`
- `computational thinking or problem decomposition skill predicts success of novices programming with ChatGPT or code generation tools`
- `scientists or researchers without software engineering training building research software with LLMs: correctness problems, reproducibility, validation of generated scientific code`
- `non-programmers judge generated program correctness from its output or behavior: example-based checking, test cases written by end users for AI-generated code`
- `gender, age or prior experience differences in performance and confidence when building programs with generative AI assistants`
- `clinicians or healthcare staff developing and deploying their own software tools with ChatGPT or coding agents: governance, validation, patient safety outcomes`
- `teachers, educators or children creating their own apps and games with large language models: what they build and where they get stuck`
- `performance, scalability and deployment configuration failures of LLM-generated web applications under realistic load`
- `quality of natural language requirements written by end users and its effect on correctness of LLM-generated programs: ambiguity, underspecification, clarifying questions`
- `software developers versus non-developers building the same application with AI app builders or coding agents: comparative user study of outcomes`
- `non-English or multilingual natural language prompts for code generation: performance gap for non-native English speakers building programs with LLMs`
- `users detecting errors in LLM-generated charts and data visualizations: how people verify AI-produced visualizations without reading the code`
- `domain knowledge versus programming knowledge: which better predicts correct results when people use LLMs to write analysis code or build tools`
- `hackathon projects built with generative AI tools: continuation, adoption and sustainability after the event`
- `which bugs do non-technical users find when they try out an AI-generated web app: user testing of generated applications, missed functional defects`
- `end-user programmers' mental models of how LLM code generation works and their effect on successful program building`
- `novice programmers help-seeking and debugging strategies with ChatGPT: how students use LLM assistants to fix errors in their code`
- `AI literacy predicts success of programming with generative AI: AI literacy versus prior programming experience as predictors of task performance`
- `end-user programmers debugging LLM-generated code: strategies when the generated program does not work, regenerate versus edit versus re-prompt`
- `professional software developers adoption of vibe coding: survey of who uses AI agents to generate code without review and why`
- `version control, checkpoints and undo use by people building software with AI coding assistants: rollback after a broken generation`
- `metacognition and self-regulation predict performance when novices solve programming tasks with generative AI assistance`
- `non-programmers building personal or situated software with LLMs: motivations, home-cooked apps, what they build for themselves`
- `as the codebase grows, AI-assisted builders spend more effort on repair: project size, context limits and breakdowns in conversational programming over long sessions`
- `students start over with a new prompt or a new chat versus fixing the generated code: restart and patch decisions when AI-generated code fails`
- `domain expertise versus programming expertise of end users building data science or scientific tools with ChatGPT: who produces correct results, experts in the domain or programmers`
- `experts versus novices prompting code generation models: how programming experience changes prompt content, specificity and task success`
- `which developers adopt AI coding agents: survey of adoption by seniority, role and company size, and reasons for not adopting agentic coding tools`
- `students with and without coding background building software projects with AI coding agents in a course: which student characteristics predict project success`
- `UX designers writing front-end code with large language models: designer-built functional prototypes, fidelity and handoff to developers`
- `blind or visually impaired programmers and people with disabilities using AI code generation assistants: barriers and benefits`
- `non-native English speaking or low-resource region novices building programs with AI assistants: differences in prompting success by background and education`
- `does years of developer experience change effectiveness with autonomous coding agents: senior versus junior developers delegating whole tasks, controlled comparison`
- `personality traits, need for cognition or creativity as predictors of task performance when people program or build software with generative AI`
- `team composition and roles in student or hackathon teams building with generative AI: whether technical skill or team structure decides project success`
- `older adults creating programs, automations or apps with conversational AI: end-user development by seniors with large language models`
- `verbal ability, reading comprehension or English proficiency predicts success at natural language programming with code generation models`
- `design-to-code benchmark: generating web pages from UI screenshots or mockups with multimodal LLMs, visual fidelity and functional correctness`
- `LLM agents generating complete playable games from natural language descriptions: benchmark of game generation success and playability`
- `overreliance on AI-generated spreadsheet formulas or code by end users: do explanations of the code help people detect wrong outputs, controlled experiment`
- `users accept incorrect results from LLM data analysis assistants: error detection rate when participants cannot inspect the generated code`
- `LLM-generated unit tests encode the bugs of the code they test: tests generated from buggy implementations assert incorrect behavior, oracle problem`
- `manual exploratory testing of web applications by non-expert users: which defects clicking through the interface finds and misses compared with systematic testing`
- `reproducibility of LLM agent data analysis: different runs give different statistical conclusions from the same data and prompt, analytic variability`
- `non-programmers detect errors in AI-generated web apps or interactive prototypes by using them: user study of error discovery without code access`
- `end users rely on a second AI model to cross-check generated code or answers: effectiveness of multi-model cross-validation as a lay verification strategy`
- `accuracy of ChatGPT-generated Excel spreadsheet formulas and end-user acceptance of wrong formulas`
- `which test inputs novices choose when checking generated programs: happy-path testing, missing edge cases, test adequacy of end-user testing`
- `vibe-coded apps silently fail: generated web applications look correct but lose or misroute data, evaluation of hidden functional failures in AI app builders`
- `non-technical users detecting errors in natural language to SQL query results: user study of error discovery rate and which errors users miss`
- `peer or community review of apps built by citizen developers or end users with generative AI: does a second person checking catch errors the builder missed`
- `mining public repositories of applications generated with AI app builders such as Lovable or Bolt: commit activity, maintenance, abandonment and evolution after generation`
- `handing off AI-generated prototype code to professional developers: rework, rewrite and integration effort when engineers take over prompt-built prototypes`
- `runtime performance and efficiency of LLM-generated web applications or websites: page load time, Lighthouse scores, database query efficiency compared with human-built`
- `benchmark of LLM agents generating complete mobile apps (Android or iOS) from natural language requirements: build success and functional correctness`
- `citizen developers building business applications with generative AI in organizations: empirical study of adoption, IT governance, maintenance and handover`
- `concurrency bugs, race conditions and transaction handling in LLM-generated backend services under concurrent users`
- `quality of database schemas and data models designed by LLMs for applications: normalization errors, missing constraints, data integrity in generated apps`
- `developers do not ask AI coding assistants for accessibility: prompting behavior and accessibility outcomes of web UIs built with Copilot or ChatGPT, user study`
- `LLM agents setting up, building and deploying complete applications: environment configuration and deployment success rate benchmark`
- `adding a feature to an existing LLM-generated application breaks earlier features: regression in iterative app generation across successive change requests`
- `dependencies chosen by LLM coding agents: number of third-party packages, unused or bloated dependencies, and version pinning in AI-generated projects`
- `longitudinal study of end-user programmers keeping LLM-generated scripts or tools in use: how long generated tools stay in use, breakage and modification over months`
- `production incidents, outages or post-release defects traced to AI-generated code in deployed software: empirical analysis of field failures`
- `non-programmers or researchers who deployed an LLM-built tool to real users: field deployment study of usage, failures reported by users and fixes needed after launch`
- `users detect errors in LLM-generated charts and visualizations: user study of whether people notice incorrect data mappings or misleading charts produced by natural language to visualization tools`

## Open gaps

**L4 is reached (pass 8).** Every one of the forty questions keys a `strong` or
`moderate` claim, and none keys a row graded below `moderate`. `-32`, the one
contested row, keys no question. **84 claims are keyable** (1 `strong`, 83
`moderate`) after `-48` and `-91` were retired: `-48` repeats
`agentic_coding-48` and `-97`, and `-91` repeats `llm_fundamentals-10`.
**55 keyable claims were uncovered** at pass 8, listed by line below. Round 1
(QUIZ-468) gave every one of them a question, so no keyable claim is
uncovered now:

- **Builders & Skills**, 12: `-38`, `-39`, `-40`, `-68`, `-69`, `-70`, `-84`, `-85`, `-87`, `-93`, `-94`, `-95`
- **Whole-App Generation**, 12: `-41`, `-42`, `-43`, `-44`, `-62`, `-63`, `-65`, `-81`, `-96`, `-97`, `-98`, `-99`
- **Checking Unread Code**, 11: `-45`, `-46`, `-53`, `-71`, `-72`, `-73`, `-74`, `-75`, `-76`, `-100`, `-101`
- **Iteration & Repair**, 10: `-47`, `-49`, `-61`, `-82`, `-83`, `-86`, `-88`, `-89`, `-90`, `-92`
- **Prototype to Production**, 10: `-50`, `-51`, `-52`, `-67`, `-77`, `-78`, `-79`, `-80`, `-102`, `-103`

**The covered claims by line.** Builders & Skills: `-01` to `-04`, `-29`.
Whole-App Generation: `-13` to `-18`, `-37`. Checking Unread Code: `-06`,
`-19`, `-21`, `-22`, `-36`. Iteration & Repair: `-07`, `-23` to `-25`, `-27`,
`-33`. Prototype to Production: `-08` to `-10`, `-12`, `-31`, `-35`.

**Keyable claims by line after the mapping:** Builders & Skills 17,
Whole-App Generation 19, Checking Unread Code 16, Iteration & Repair 16,
Prototype to Production 16. Three lines sit at the gate of 16, so at 80
questions a line they reach the ceiling of five a claim. The last research
pass ran at 0.28 keyable claims a query, so a further pass on those three
lines needs new sources, not more queries of the same shape.

**Five rows were retired on 2026-11-11 under ADR 0003.** `-55`, `-57`, `-58`
and `-60` measure model self-verification and self-repair, which
`llm_fundamentals-31` to `-33` and `ai_code_review-10` to `-12` already grade.
`-56` repeats the folklore row `ai_code_review-40`. This ledger keeps the
builder's practice of handing a check back to the AI (`-06`, `-53`) and the
builder belief in `-59`. A later pass here must not query model
self-correction.

**What the queries returned and this ledger did not grade, by ADR 0003.** A
vibe coding security benchmark found 57 percent of SWE-Agent with Claude 4
Sonnet solutions functionally correct and 11.8 percent secure, and the app
builder study reported security scores. Both belong to `security`. A static
analysis comparison of Lovable, v0 and Replit, and a study of technical debt
from 302.6k AI-authored commits, belong to `code_quality` and `prompting`.
Productivity figures in the reviews belong to `ai_workflow`. Vibe coding
self-efficacy studies of students were not graded, because confidence after a
course is a learning outcome. A later pass here must not re-query those
subjects.

**Pass 3 ceded these, by ADR 0003.** Pull request volume, review comments and
acceptance of low-experience vibe coders, and merges without CI, go to
`ai_code_review`. BaxBench exploit rates and SWE-chat vulnerability counts go
to `security`. SWE-chat's 59 percent code survival goes to `code_quality`.
Field-experiment speed-ups and the 2026 state-of-the-art review's productivity
record go to `ai_workflow`, and so does novices' illusion of competence.
SWE-Interact and SWE-Together, multi-turn agent benchmarks with user
simulators, go to `prompting` and `agentic_coding`. Test generation tools that
help programmers judge code they read go to `ai_code_review`.

**`-32` stays contested.** Pass 3 found no study of maintenance over months.
The new evidence supports the moderator: `-50` measured that a structured
explanation gate cut maintenance failure from 77 to 39 percent, and the case
that found non-coders fixing bugs ran under a structured method. A study that
follows non-programmer owners of a deployed tool for months can still settle
it.

**Folklore rows: 12 after pass 4.** The bank placed the first 7. Pass 4 ran
the overconfidence query and added 5, each beside the finding that corrects
it. By line: Builders & Skills 2 (`-05`, `-30`), Whole-App Generation 1
(`-64`), Checking Unread Code 3 (`-20`, `-54`, `-56`), Iteration & Repair 4
(`-26`, `-28`, `-34`, `-59`), Prototype to Production 2 (`-11`, `-66`). No
Builders row came from pass 4: the domain-expert query found no source that
names the belief and then tests it, and a row there would repeat `-20`. The
perceived-quality query found that builders already judge vibe-coded apps fit
for demos and not production (`-08`), so that belief is not folklore.

**Pass 4 ceded these, by ADR 0003.** SWE-bench memorization and leakage
studies go to `agentic_coding`, which owns benchmark validity, and `-64` uses
only their finding on whole applications. Agents' biased self-estimates and
library calls in the chess-engine study go to `agentic_coding`. Defect density
and maintainability indices from controlled vibe coding experiments go to
`code_quality`, and their speed-ups to `ai_workflow`. The general survey of LLM
self-correction goes to `llm_fundamentals`. How to write the precise
specification behind `-63` belongs to `agent_specs`.

**Pass 5 ceded these, by ADR 0003.** The effect of an ambiguous request on
generated code, and clarifying questions before generation, go to `prompting`
and `agent_specs`. Field-experiment and survey productivity figures go to
`ai_workflow`. LLM-as-a-judge accuracy and programmers' judgments of generated
assertions go to `ai_code_review` and `llm_evaluation`. ChatGPT repairing the
accessibility faults of its own pages, and self-critique repair rates, go to
`llm_fundamentals`. The security compliance of generated infrastructure
templates goes to `security`. A named comparison of three app builder
platforms was not graded, because a question cannot name a product.

**Pass 5 found and did not grade, for want of a second source.** A 2025 study
of 16 users rated generated codebases 2.8 of 5, with missing functionality the
main complaint. A 2026 case study compared low-code, low-code with AI, and
AI-assisted teams on one web app. Two 2026 hackathon studies found
that builders meant to check AI output but time pressure and domain knowledge
limited the check. Pass 6 found second sources for two items that this
paragraph held: the 2025 hackathon finding on team structure is now `-94`, and
the AI literacy split is now `-84`.

**AI literacy is settled in part by `-84`.** A 2024 quasi-experiment found AI
literacy predicted success with ChatGPT, and the 2025 study behind `-68` found
AI familiarity did not. Pass 6 found that the narrow knowledge of how the
models work predicts, and the broad familiarity does not. All three studies
behind `-84` are small, and none of them builds a whole app.

**Pass 6 ceded these, by ADR 0003.** Coding agent adoption on GitHub,
including heavier AI chat use in small and young repositories, goes to
`agentic_coding-51`. Adoption and gains by developer experience go to
`ai_workflow-05`. The spread of command-line agents at Microsoft and the trust
model behind adoption intention go to `ai_workflow-101` and `-99`. Review load
and acceptance of pull requests from low-experience vibe coders, and the share
of ChatGPT code that pull requests integrate, go to `ai_code_review`. Rework
by core developers after Copilot, metacognitive prompt interventions, and
post-test scores by coding approach go to `ai_workflow`. Repair-or-replace
search, precise debugging benchmarks and self-debugging go to
`llm_fundamentals`. The pass did not query model self-correction.

**Pass 6 found and did not grade.** Two UX practitioners and one design case
study reported that vibe-coded prototypes come out generic without a defined
design process, and a 2022 case study found prompt-based prototyping
broadened who can prototype with ML. These are reflections and case reports.
A study of 7 developers placed the best vibe coding results at 3 to 5 years
of experience, and a study of junior and senior engineers repeats `-39`. Five
blind and low-vision users built 37 personal tools with an agentic programming
tool, a sample too small to grade. Need for cognition, creativity and
personality studies used non-coding tasks. A 2026 course found no correlation
between reliance on AI and grades, which `ai_workflow` already grades.

**Pass 7 ceded these, by ADR 0003.** Run-to-run variation in AI-generated
data analyses goes to `llm_evaluation-21`. Studies of whether explanations
help end users catch wrong generated output go to `ai_code_review-37`, `-81`
and `-82`. AI-generated tests that assert the bugs of the code they test go to
`ai_code_review` and `agentic_coding-55`. Test-driven intent clarification and
review by a second model go to `ai_code_review` and `llm_evaluation`.
Regression across successive change requests goes to `agentic_coding-13`.
Exploratory testing by hand goes to `software_testing`. Maintenance of
agent-written files, technical debt from AI-authored commits and code
efficiency go to `code_quality` and `prompting`. Vulnerable dependency
versions and the vulnerabilities of vibe-coded apps go to `security`.
Operational safety incidents of coding agents go to `agentic_coding`.
Deployment configuration, execution in a clean environment and software aging
are already `-80`, `-65` and `-79`.

**Pass 7 found and did not grade.** Studies of citizen developers who build
business apps with generative AI were conceptual papers or single cases. A
2026 study of 12 blind spreadsheet users who checked generated formulas is one
small study. A study of novices who test only the happy path did not involve
AI. A 2026 benchmark of schema normalization by LLMs had no application
context. Studies of models that detect misleading charts measure the model,
not the check that a builder makes.

**Prototype to Production is near the floor of this literature.** It reached
16 with two accessibility rows from one query. Eleven queries on handover,
performance, citizen developers, concurrency, schemas, deployment,
dependencies, long-term use, field incidents, live deployments and builder
repositories gave no new keyable claim. A later pass must expect a rate near
zero on this line until studies of deployed vibe-coded apps over months
appear.

**`-26` is bounded, not regraded.** `-90` shows that rewording a request
recovers most first-attempt failures on small exercises with 2022 and 2023
models. The folklore row still holds for whole apps and for complex tasks.

**Thin sourcing, after pass 3.** `-07` is bounded to chat-era tools by
`-49`. `-25` and `-35` still rest on one study each: the abandonment and
no-code deployment queries returned no independent replication. `-19` and
`-31` still rest on case reports. A 2026 radiology commentary describes another
four-hour clinician build and adds no measurement. `-40` and `-47` are new
single-study rows. `-40` is large, and `-47` is not.

**Not reached, and worth a pass of its own.**

- A measured threshold for when a builder must start to read the code: app
  size, data sensitivity or user count. `-24` shows that editing rises with
  task complexity; no study names a point.
- Abandonment and survival of vibe-coded apps after launch. `-79` measures
  degradation under load over two days, not survival over months.
- Whether regulated domains, such as clinical tools, see more harm from
  vibe-coded software than from other in-house software. The pass 5 clinician
  query returned only governance commentary.
- How vibe coders use version control, checkpoints and rollback. The pass 6
  query returned tool prototypes and pull request studies, not builders.

**What no claim here can reach.** The behavior of a named app builder or a
current model release. Every rate above is attached to a model and a date, and
a question written from it must ask about the direction and the order of
magnitude, not the exact figure for a named product.

## Sources

1. [Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding](https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop) (Yi-Hung Chou et al., 2025, 17 citations, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3797105)
2. [Vibe coding: programming through conversation with artificial intelligence](https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop) (Advait Sarkar et al., 2025, 95 citations, ArXiv, DOI: 10.48550/arxiv.2506.23253)
3. [Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review](https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop) (Ahmed Fawzy et al., 2025, 78 citations, Proceedings of the IEEE/ACM 48th International Conference on Software Engineering: Software Engineering in Practice, DOI: 10.1145/3786583.3786866)
4. [Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills](https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop) (Margarida Fortes-Ferreira et al., 2025, 10 citations, Adjunct Proceedings of the 17th International Conference on Automotive User Interfaces and Interactive Vehicular Applications, DOI: 10.1145/3744335.3758482)
5. [From Prompting to Verification: How Experience Shapes Vibe Coding Practices](https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop) (Ahmed Fawzy et al., 2026, 3 citations, ArXiv, DOI: 10.48550/arxiv.2605.24521)
6. [Exploring Student-AI Interactions in Vibe Coding](https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop) (Francis Geng et al., 2025, 26 citations, Proceedings of the 28th Australasian Computing Education Conference, DOI: 10.1145/3786228.3786236)
7. [Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency](https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop) (S. Thorgeirsson et al., 2026, 4 citations, Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems, DOI: 10.1145/3772318.3791666)
8. ["Can you feel the vibes?": An exploration of novice programmer engagement with vibe coding](https://consensus.app/papers/details/baba1c37f6d85104ab0638e53b81e480/?utm_source=claude_desktop) (Kiev Gama et al., 2025, 4 citations, Proceedings of the IEEE/ACM 48th International Conference on Software Engineering, DOI: 10.1145/3786580.3786992)
9. [Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding](https://consensus.app/papers/details/7e2e4a87462858b8827307f23b5cddf1/?utm_source=claude_desktop) (V. Pimenova et al., 2025, 45 citations, ArXiv, DOI: 10.48550/arxiv.2509.12491)
10. [Why Human Guidance Matters in Collaborative Vibe Coding](https://consensus.app/papers/details/f7c0f092b8285251879b219ac919dc8b/?utm_source=claude_desktop) (Haoyu Hu et al., 2026, 3 citations, ArXiv, DOI: 10.48550/arxiv.2602.10473)
11. [SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies](https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop) (Siddhant Saxena et al., 2026, 1 citations, ArXiv, DOI: 10.48550/arxiv.2605.04637)
12. [Vibe Coding in Software Development: A Multivocal Literature Review](https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop) (Shahbaz Siddeeq et al., 2026, 0 citations, ArXiv, DOI: 10.48550/arxiv.2607.21652)
13. [Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development](https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop) (H. Tran et al., 2026, 14 citations, Proceedings of the ACM Conference on AI and Agentic Systems, DOI: 10.1145/3786335.3813180)
14. [ViBench: A Benchmark on Vibe Coding](https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop) (P. Zhong et al., 2026, 3 citations, Proceedings of the ACM Conference on AI and Agentic Systems, DOI: 10.1145/3786335.3813162)
15. [FeatBench: Evaluating Coding Agents on Feature Implementation for Vibe Coding](https://consensus.app/papers/details/c71080e4ca49567ab301358e8d69fad8/?utm_source=claude_desktop) (Haoru Chen et al., 2025, 12 citations, ArXiv, DOI: 10.48550/arxiv.2509.22237)
16. [AI‐assisted software development for brachytherapy seed inventory management](https://consensus.app/papers/details/64e604ffba9b52889fbc25460edae9cc/?utm_source=claude_desktop) (Tong-He Wang et al., 2026, 0 citations, Journal of Applied Clinical Medical Physics, DOI: 10.1002/acm2.70795)
17. [From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels](https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop) (Charlotte Kobiella et al., 2026, 5 citations, Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems, DOI: 10.1145/3772318.3790757)
18. [``I Would Have Written My Code Differently': Beginners Struggle to Understand LLM-Generated Code](https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop) (Yangtian Zi et al., 2025, 17 citations, Proceedings of the 33rd ACM International Conference on the Foundations of Software Engineering, DOI: 10.1145/3696630.3731663)
19. [How Beginning Programmers and Code LLMs (Mis)read Each Other](https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop) (S. Nguyen et al., 2024, 117 citations, Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems, DOI: 10.1145/3613904.3642706)
20. [Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data](https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop) (Yuvraj Virk et al., 2025, 5 citations, 2025 IEEE Symposium on Visual Languages and Human-Centric Computing (VL/HCC), DOI: 10.1109/vl-hcc65237.2025.00044)
21. [Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.](https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop) (A. Munuera et al., 2026, 0 citations, International journal of medical informatics, DOI: 10.1016/j.ijmedinf.2026.106676)
22. [Building a research-software catalog with a coding agent: from hackathon prototype to public deployment](https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop) (Kazuyoshi Yoshimi et al., 2026, 0 citations, Unknown Journal, DOI: 10.48550/arxiv.2609.04711)
23. [When end users can build: AI-assisted application development and the new accountability gap in digital health](https://consensus.app/papers/details/34f30ad83a065b71be43d16148760387/?utm_source=claude_desktop) (Bo Xie, 2026, 1 citations, Digital Health, DOI: 10.1177/20552076261481598)
24. [ProjDevBench: Benchmarking AI Coding Agents on End-to-End Project Development](https://consensus.app/papers/details/fdc535bca5e45ff0bb25077c6bf6aaf9/?utm_source=claude_desktop) (Peng-Rui Lu et al., 2026, 10 citations, ArXiv, DOI: 10.48550/arxiv.2602.01655)
25. [Constraint Decay: The Fragility of LLM Agents in Backend Code Generation](https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop) (Francesco Dente et al., 2026, 6 citations, ArXiv, DOI: 10.48550/arxiv.2605.06445)
26. [RepoZero: Can LLMs Generate a Code Repository from Scratch?](https://consensus.app/papers/details/17c1d5bf96785e89b4df9fbdc74da0e1/?utm_source=claude_desktop) (Zhao-Xi Zhang et al., 2026, 15 citations, ArXiv, DOI: 10.48550/arxiv.2605.07122)
27. [Interleaving Natural Language Prompting with Code Editing for Solving Programming Tasks with Generative AI Models](https://consensus.app/papers/details/2ff41de42cac5be2bb749a7750fa8cbf/?utm_source=claude_desktop) (Victor-Alexandru Pădurean et al., 2025, 1 citations, Proceedings of the 31st ACM Conference on Innovation and Technology in Computer Science Education V. 1, DOI: 10.1145/3803400.3809312)
28. ["Should I Give Up Now?" Investigating LLM Pitfalls in Software Engineering](https://consensus.app/papers/details/dad08bb768795753ac27d8ee13ddb109/?utm_source=claude_desktop) (Jiessie Tie et al., 2024, 9 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3801972)
29. [Vibe Coding Omics Data Analysis Applications](https://consensus.app/papers/details/bb8adcea86e1510ebdfbd942c06debac/?utm_source=claude_desktop) (Jesse G. Meyer, 2026, 8 citations, Journal of Proteome Research, DOI: 10.1021/acs.jproteome.5c00984)
30. [Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice](https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop) (Eddie Antonio Santos et al., 2024, 20 citations, Proceedings of the 2024 Conference on United Kingdom & Ireland Computing Education Research, DOI: 10.1145/3689535.3689554)
31. [Beyond the Traceback: Using LLMs for Adaptive Explanations of Programming Errors](https://consensus.app/papers/details/2a1528a32d8059c5bf45ad879e98c35a/?utm_source=claude_desktop) (Alexandru-Radu Moraru et al., 2026, 0 citations, Unknown Journal, DOI: 10.48550/arxiv.2608.20896)
32. [LLM4FaaS: No-Code Application Development using LLMs and FaaS](https://consensus.app/papers/details/ce8cdfdc82b851378b339011375d796f/?utm_source=claude_desktop) (Minghe Wang et al., 2025, 5 citations, Proceedings of the 18th IEEE/ACM International Conference on Utility and Cloud Computing, DOI: 10.1145/3773274.3774686)
33. [Mitigating "Epistemic Debt" in Generative AI-Scaffolded Novice Programming using Metacognitive Scripts](https://consensus.app/papers/details/cf176f7b162851d890159c644d769a47/?utm_source=claude_desktop) (Sreecharan Sankaranarayanan, 2026, 9 citations, ArXiv, DOI: 10.48550/arxiv.2602.20206)
34. [Non-Expert Programmers in the Generative AI Future](https://consensus.app/papers/details/5d9016b037295600a2df9a2e8f1d297f/?utm_source=claude_desktop) (Molly Q. Feldman et al., 2024, 34 citations, Proceedings of the 3rd Annual Meeting of the Symposium on Human-Computer Interaction for Work, DOI: 10.1145/3663384.3663393)
35. [Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025](https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop) (R. Huang et al., 2025, 30 citations, ArXiv, DOI: 10.48550/arxiv.2512.14012)
36. [Impact of Developer Queries on the Effectiveness of Conversational Large Language Models in Programming](https://consensus.app/papers/details/73ef308660bf5299b35e8f60b746b5fe/?utm_source=claude_desktop) (Viktor Taneski et al., 2025, 2 citations, Applied Sciences, DOI: 10.3390/app15126836)
37. [WebGen-Bench: Evaluating LLMs on Generating Interactive and Functional Websites from Scratch](https://consensus.app/papers/details/a2fbf35f70a65cb78bda1d81b4a3498c/?utm_source=claude_desktop) (Zi-Mu Lu et al., 2025, 94 citations, ArXiv, DOI: 10.48550/arxiv.2505.03733)
38. [Web-Bench: A LLM Code Benchmark Based on Web Standards and Frameworks](https://consensus.app/papers/details/6016510a9c6f5304905a328ba1cb296b/?utm_source=claude_desktop) (Kai Xu et al., 2025, 48 citations, ArXiv, DOI: 10.48550/arxiv.2505.07473)
39. [BaxBench: Can LLMs Generate Correct and Secure Backends?](https://consensus.app/papers/details/046eb2c4cf59547aacae99126b39b877/?utm_source=claude_desktop) (Mark Vero et al., 2025, 69 citations, ArXiv, DOI: 10.48550/arxiv.2502.11844)
40. [Toward Functional and Non-Functional Evaluation of Application-Level Code Generation](https://consensus.app/papers/details/4035b46f5abf54c88c87240a3625f21a/?utm_source=claude_desktop) (Ru-Wei Pan et al., 2026, 5 citations, Unknown Journal, DOI: 10.48550/arxiv.2602.03462)
41. [FullStack-Agent: Enhancing Agentic Full-Stack Web Coding via Development-Oriented Testing and Repository Back-Translation](https://consensus.app/papers/details/2e87a7752c1d51e4945b0707cb6b8b31/?utm_source=claude_desktop) (Zi-Mu Lu et al., 2026, 6 citations, ArXiv, DOI: 10.48550/arxiv.2602.03798)
42. [Student-AI Interaction: A Case Study of CS1 students](https://consensus.app/papers/details/e7b25fb23829583f8e6f717bfaac3a1d/?utm_source=claude_desktop) (Matin Amoozadeh et al., 2024, 61 citations, Proceedings of the 24th Koli Calling International Conference on Computing Education Research, DOI: 10.1145/3699538.3699567)
43. [Supporting the Development of Oracle APEX Low-Code Applications with Large Language Models](https://consensus.app/papers/details/65e21a1eaeaf500fa5265fdedb772f83/?utm_source=claude_desktop) (Simon Cornelius Gorissen et al., 2024, 2 citations, Unknown Journal, DOI: 10.1007/978-3-031-78386-9_15)
44. [Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration](https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop) (Jie Li et al., 2025, 11 citations, Proceedings of the 5th Annual Symposium on Human-Computer Interaction for Work, DOI: 10.1145/3808045.3808062)
45. [Context Before Code: An Experience Report on Vibe Coding in Practice](https://consensus.app/papers/details/e3aaea2584f953e59631d857b4c4d751/?utm_source=claude_desktop) (Md Nasir Uddin Shuvo et al., 2026, 1 citations, ArXiv, DOI: 10.48550/arxiv.2603.11073)
46. [SWE-chat: Coding Agent Interactions From Real Users in the Wild](https://consensus.app/papers/details/1e12b271bd1457feab34adc3355ab235/?utm_source=claude_desktop) (Joachim Baumann et al., 2026, 62 citations, ArXiv, DOI: 10.48550/arxiv.2604.20779)
47. [Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions](https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop) (Ningzhi Tang et al., 2026, 20 citations, Proceedings of the 41st IEEE/ACM International Conference on Automated Software Engineering, DOI: 10.1145/3832783.3834377)
48. [How Coding Agents Fail Their Users: A Large-Scale Analysis of Developer-Agent Misalignment in 20,574 Real-World Sessions](https://consensus.app/papers/details/d55f7101bdf255f285ca6b70ec8beede/?utm_source=claude_desktop) (Ningzhi Tang et al., 2026, 20 citations, ArXiv, DOI: 10.48550/arxiv.2605.29442)
49. [Agentic Coding in the Wild: Characterizing GitHub Copilot Traces at Production Scale](https://consensus.app/papers/details/761496a9d6335c0182b96386bb325aaf/?utm_source=claude_desktop) (Ban-Ruo Liu et al., 2026, 15 citations, ArXiv, DOI: 10.48550/arxiv.2608.00101)
50. [TraceLab: Characterizing Coding Agent Workloads for LLM Serving](https://consensus.app/papers/details/5f07296280ce53a292ef71a0181417be/?utm_source=claude_desktop) (Kan Zhu et al., 2026, 33 citations, ArXiv, DOI: 10.48550/arxiv.2606.30560)
51. [How Researchers Use and Verify AI Coding Assistants: Tasks and Validation Practices in Scientific Programming](https://consensus.app/papers/details/569a14b1a80d5226a37d0c6b4770abb9/?utm_source=claude_desktop) (Gabrielle O'Brien et al., 2026, 0 citations, Unknown Journal, DOI: 10.48550/arxiv.2609.22049)
52. [Fight Fire With Fire: How Much Can We Trust ChatGPT on Source Code-Related Tasks?](https://consensus.app/papers/details/bd114783b3d453dfad33cea8a9c5f11c/?utm_source=claude_desktop) (Xiao Yu et al., 2024, 45 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2024.3492204)
53. [AI-Generated Code Is Not Reproducible (Yet): An Empirical Study of Execution Reliability in LLM-Based Coding Agents](https://consensus.app/papers/details/30bf2827d99a51dcbc57c6a952d5047d/?utm_source=claude_desktop) (Bhanu Prakash Vangala et al., 2026, 1 citations, Proceedings of the 4th ACM Conference on Reproducibility and Replicability, DOI: 10.1145/3820002.3828581)
54. [When AI Is Wrong on Purpose: How Students Respond to Buggy GenAI Code](https://consensus.app/papers/details/34820a39cddd538381316e7fc5518377/?utm_source=claude_desktop) (K. Riegel et al., 2026, 1 citations, Proceedings of the 2026 ACM Conference on International Computing Education Research Vol. 1, DOI: 10.1145/3765964.3811667)
55. [Do Novices Struggle with AI Web Design? An Eye-Tracking Study of Full-Site Generation Tools](https://consensus.app/papers/details/7bdd47ea170452fb9f9b0aea96a4c304/?utm_source=claude_desktop) (Chen Chu et al., 2025, 1 citations, Multimodal Technol. Interact., DOI: 10.3390/mti9090085)
56. [Using Natural Language Prompts With AI Models for Low-Cost Assistive Software Design: Exploratory Comparative Evaluation](https://consensus.app/papers/details/bdcfa580ae935c37baf65a1b56d84751/?utm_source=claude_desktop) (F. Bañuls-Lapuerta et al., 2025, 1 citations, JMIR Rehabilitation and Assistive Technologies, DOI: 10.2196/86786)
57. [MirrorCode: AI can rebuild entire programs from behavior alone](https://consensus.app/papers/details/4a46f44d8cd051bfbc8dcb6aedb6f2b3/?utm_source=claude_desktop) (Tomasz Adamczewski et al., 2026, 5 citations, ArXiv, DOI: 10.48550/arxiv.2606.30182)
58. [If It's Not Buggy, Don't Fix It: On the Dynamics of Iterative Bug-fixing with LLMs](https://consensus.app/papers/details/5b7074f9b50d5e36b59d8abb4a13152f/?utm_source=claude_desktop) (Xietao Wang-Lin et al., 2026, 0 citations, Unknown Journal, DOI: 10.48550/arxiv.2609.10123)
59. [Inducing Code Change in LLM Self-Debugging: Effects on Program Repair](https://consensus.app/papers/details/c93dbee03a875d88a5b895f125b81374/?utm_source=claude_desktop) (Jindae Kim, 2026, 0 citations, AI, DOI: 10.3390/ai7100392)
60. [How Many Tries Does It Take? Iterative Self-Repair in LLM Code Generation Across Model Scales and Benchmarks](https://consensus.app/papers/details/d6ac6a8419005cef8321d69e1cede137/?utm_source=claude_desktop) (Johin Johny Arimbur, 2026, 7 citations, ArXiv, DOI: 10.48550/arxiv.2604.10508)
61. [VIBEPASS: Can Vibe Coders Really Pass the Vibe Check?](https://consensus.app/papers/details/cefa9e6aed3a59cfa21fb9c0a76ac5df/?utm_source=claude_desktop) (Srijan Bansal et al., 2026, 4 citations, ArXiv, DOI: 10.48550/arxiv.2603.15921)
62. [SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents](https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop) (Zhirui Zhang et al., 2026, 4 citations, ArXiv, DOI: 10.48550/arxiv.2602.09447)
63. [E2E-SWE: Benchmarking LLMs on Building Working Codebases from Scratch](https://consensus.app/papers/details/2a308ca639705fd986f4eee52ba2c44f/?utm_source=claude_desktop) (Hantian Ding et al., 2026, 0 citations, Unknown Journal, DOI: 10.48550/arxiv.2609.38335)
64. [Don't Claim Benchmark-Oriented Optimization Improves General Coding Capability -- Diverse Evaluation Is Required](https://consensus.app/papers/details/de088767574e56dca616aff904a0b6c1/?utm_source=claude_desktop) (Egor Shibaev et al., 2026, 3 citations, ArXiv, DOI: 10.48550/arxiv.2608.13566)
65. [SWE-EVO: Benchmarking Coding Agents in Long-Horizon Software Evolution Scenarios](https://consensus.app/papers/details/92c126e510075c859dbc2069ced642f4/?utm_source=claude_desktop) (Minh-Tin Thai et al., 2025, 73 citations, ArXiv, DOI: 10.48550/arxiv.2512.18470)
66. [Improving Steering and Verification in AI-Assisted Data Analysis with Interactive Task Decomposition](https://consensus.app/papers/details/ed5b7a945b105795b4c5f28b4cac8954/?utm_source=claude_desktop) (Majeed Kazemitabaar et al., 2024, 89 citations, Proceedings of the 37th Annual ACM Symposium on User Interface Software and Technology, DOI: 10.1145/3654777.3676345)
67. [COLDECO: An End User Spreadsheet Inspection Tool for AI-Generated Code](https://consensus.app/papers/details/39f013a87a9b59eda24327d499698d32/?utm_source=claude_desktop) (Kasra Ferdowsi et al., 2023, 25 citations, 2023 IEEE Symposium on Visual Languages and Human-Centric Computing (VL/HCC), DOI: 10.1109/vl-hcc57772.2023.00017)
68. [WaitGPT: Monitoring and Steering Conversational LLM Agent in Data Analysis with On-the-Fly Code Visualization](https://consensus.app/papers/details/643565c558af5c2b9faac3494983c313/?utm_source=claude_desktop) (Liwenhan Xie et al., 2024, 107 citations, Proceedings of the 37th Annual ACM Symposium on User Interface Software and Technology, DOI: 10.1145/3654777.3676374)
69. [ViseGPT: Towards Better Alignment of LLM-generated Data Wrangling Scripts and User Prompts](https://consensus.app/papers/details/7d759f0b06f75f4a9543daba9dc6f122/?utm_source=claude_desktop) (Jiajun Zhu et al., 2025, 7 citations, Proceedings of the 38th Annual ACM Symposium on User Interface Software and Technology, DOI: 10.1145/3746059.3747689)
70. [How Do Analysts Understand and Verify AI-Assisted Data Analyses?](https://consensus.app/papers/details/f3df739ec09057f58dd79464de7dd8df/?utm_source=claude_desktop) (Ken Gu et al., 2023, 78 citations, Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems, DOI: 10.1145/3613904.3642497)
71. [Measuring the Semantic Accessibility Gap in LLM-Generated Web UIs](https://consensus.app/papers/details/b1992cfc801159e585ac1bf1c28e00b7/?utm_source=claude_desktop) (Tommaso Calò et al., 2026, 3 citations, Proceedings of the Extended Abstracts of the 2026 CHI Conference on Human Factors in Computing Systems, DOI: 10.1145/3772363.3799364)
72. [When LLM-Generated Code Perpetuates User Interface Accessibility Barriers, How Can We Break the Cycle?](https://consensus.app/papers/details/1687986cdbbf5bbb89b6ecc1055caeaf/?utm_source=claude_desktop) (Alexandra E. Gurita et al., 2025, 10 citations, Proceedings of the 22nd International Web for All Conference, DOI: 10.1145/3744257.3744266)
73. [Insights and Implications of Evaluating Accessibility Compliance in AI-Generated Web Interfaces](https://consensus.app/papers/details/ea679cdb2c045717a213857e7890976d/?utm_source=claude_desktop) (Alexandra E. Gurita et al., 2025, 11 citations, Companion Proceedings of the ACM on Web Conference 2025, DOI: 10.1145/3701716.3715552)
74. [Does ChatGPT Generate Accessible Code? Investigating Accessibility Challenges in LLM-Generated Source Code](https://consensus.app/papers/details/3caf2b568f5d512a8df29a698c6e449f/?utm_source=claude_desktop) (Wajdi M. Aljedaani et al., 2024, 56 citations, Proceedings of the 21st International Web for All Conference, DOI: 10.1145/3677846.3677854)
75. [A Multi-Agent Framework for Accessible Web Code Generation](https://consensus.app/papers/details/2689694facab53c28c443e9bf3a1889f/?utm_source=claude_desktop) (Wajdi M. Aljedaani et al., 2026, 1 citations, Proceedings of the 23rd International Web for All Conference, DOI: 10.1145/3800424.3800453)
76. [Constructing Websites with Generative AI Tools: The Accessibility of Their Workflows and Products for Users With Disabilities](https://consensus.app/papers/details/9e57eb0e5beb55bcbc501efc5b39cb14/?utm_source=claude_desktop) (Zsuzsanna B. Palmer et al., 2024, 21 citations, Journal of Business and Technical Communication, DOI: 10.1177/10506519241280644)
77. [Evaluating LLM-generated code for domain-specific languages: molecular dynamics with LAMMPS](https://consensus.app/papers/details/3de8fe41aa605c18acfb634ec3724470/?utm_source=claude_desktop) (Ethan W. Holbrook et al., 2026, 5 citations, ArXiv, DOI: 10.1016/j.commatsci.2026.114839)
78. [Toward Automated and Trustworthy Scientific Analysis and Visualization with LLM-Generated Code](https://consensus.app/papers/details/95ee7fe6177159c3824afb8dc30e0db8/?utm_source=claude_desktop) (Apu Kumar Chakroborti et al., 2025, 1 citations, ArXiv, DOI: 10.48550/arxiv.2511.21920)
79. [Generating Statistical Charts with Validation-Driven LLM Workflows](https://consensus.app/papers/details/ed746e3eca2852f181d7c61b2dfe5886/?utm_source=claude_desktop) (Pavlin G. Poličar et al., 2026, 0 citations, ArXiv, DOI: 10.48550/arxiv.2605.00800)
80. [Non-Programmers Can Label Programs Indirectly via Active Examples: A Case Study with Text-to-SQL](https://consensus.app/papers/details/534314a818b45f41b3ca6c2210610cd0/?utm_source=claude_desktop) (Ruiqi Zhong et al., 2022, 13 citations, Unknown Journal, DOI: 10.18653/v1/2023.emnlp-main.312)
81. [What Skills Do You Need When Developing Software Using ChatGPT? (Discussion Paper)](https://consensus.app/papers/details/d3e5547234e652b69afe8dbcec5a56c4/?utm_source=claude_desktop) (J. Jeuring et al., 2023, 16 citations, Proceedings of the 23rd Koli Calling International Conference on Computing Education Research, DOI: 10.1145/3631802.3631807)
82. [What factors will affect the effectiveness of using ChatGPT to solve programming problems? A quasi-experimental study](https://consensus.app/papers/details/ae482df6163557ad89cfc7fbedbbeff1/?utm_source=claude_desktop) (Y. Jing et al., 2024, 72 citations, Humanities and Social Sciences Communications, DOI: 10.1057/s41599-024-02751-w)
83. [Not Everyone Wins with LLMs: Behavioral Patterns and Pedagogical Implications in AI-assisted Data Analysis](https://consensus.app/papers/details/8386ae7cd0745801b1ecb6acc597b559/?utm_source=claude_desktop) (Qianou Ma et al., 2025, 2 citations, ArXiv, DOI: 10.48550/arxiv.2509.21890)
84. [Exploring Multi-Lingual Bias of Large Code Models in Code Generation](https://consensus.app/papers/details/c2d1caf41e8657689cf10de6c5afc97b/?utm_source=claude_desktop) (Chao-Zheng Wang et al., 2024, 34 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3786793)
85. [English or Spanish Prompts: Effect of Language Prompt on LLM Code Generation Quality](https://consensus.app/papers/details/7a7109f3733c5399a5663852d49327cf/?utm_source=claude_desktop) (Jose Antonio Mora-Monge et al., 2026, 0 citations, 2026 IEEE VII Jornadas Costarricenses de Investigación en Computación e Informática (JoCICI), DOI: 10.1109/jocici69279.2026.11701728)
86. [Understanding and Mitigating Multilingual Bias in LLM-Driven Verilog Code Generation via Hard-Example In-Context Learning](https://consensus.app/papers/details/ab1e35ba74935f71b6788bb0a5c5ce75/?utm_source=claude_desktop) (Guang Yang, 2026, 0 citations, Electronics, DOI: 10.3390/electronics15112275)
87. [Breaking the Programming Language Barrier: Multilingual Prompting to Empower Non-Native English Learners](https://consensus.app/papers/details/75800c72394d59369a78612447fa9869/?utm_source=claude_desktop) (J. Prather et al., 2024, 26 citations, Proceedings of the 27th Australasian Computing Education Conference, DOI: 10.1145/3716640.3716649)
88. [Hey ChatGPT, are we winning yet? A gendered analysis of generative AI usage in hackathons](https://consensus.app/papers/details/3c2482bb34185968858f020c813cc4b8/?utm_source=claude_desktop) (A. Górska et al., 2025, 0 citations, Gender, Technology and Development, DOI: 10.1080/09718524.2025.2600496)
89. [Gender Differences in the Use of Generative Artificial Intelligence Chatbots in Higher Education: Characteristics and Consequences](https://consensus.app/papers/details/f60d27efdef95f7a989f4513157f936a/?utm_source=claude_desktop) (Anja Møgelvang et al., 2024, 117 citations, Education Sciences, DOI: 10.3390/educsci14121363)
90. [Investigating Software Aging in LLM-Generated Software Systems](https://consensus.app/papers/details/fbf16699f9c6554891a0f18b6010b756/?utm_source=claude_desktop) (César Santos et al., 2025, 6 citations, 2025 IEEE 36th International Symposium on Software Reliability Engineering Workshops (ISSREW), DOI: 10.1109/issrew67781.2025.00090)
91. [Software Aging in LLM-Generated Applications: Runtime Evidence, Static Analysis, and Human-Written Comparisons](https://consensus.app/papers/details/14f5375b15be59ab91952b19a91aa874/?utm_source=claude_desktop) (César Santos et al., 2026, 0 citations, Unknown Journal, DOI: 10.48550/arxiv.2608.26391)
92. [Deployability-Centric Infrastructure-as-Code Generation: Fail, Learn, Refine, and Succeed through LLM-Empowered DevOps Simulation](https://consensus.app/papers/details/b0dd04e49da75fdb861abeba5284538f/?utm_source=claude_desktop) (Tianyi Zhang et al., 2025, 11 citations, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3797142)
93. [FDE-Bench: Evaluating LLM Agents for Deployment Environment Configuration](https://consensus.app/papers/details/09e6de89ed9e59b0a7e878ffe53c62f0/?utm_source=claude_desktop) (Wei-Hang Ding et al., 2026, 1 citations, Unknown Journal, DOI: 10.48550/arxiv.2609.27571)
94. [Top General Performance = Top Domain Performance? DomainCodeBench: A Multi-domain Code Generation Benchmark](https://consensus.app/papers/details/767b114f192b524dab690a9eb8610e0c/?utm_source=claude_desktop) (De-Wu Zheng et al., 2024, 18 citations, Proceedings of the 2026 IEEE/ACM 48th International Conference on Software Engineering, DOI: 10.1145/3744916.3773271)
95. [KOCO-BENCH: Can Large Language Models Leverage Domain Knowledge in Software Development?](https://consensus.app/papers/details/7cccb619b737518b87eb9e17f21434ae/?utm_source=claude_desktop) (Xue Jiang et al., 2026, 8 citations, Unknown Journal, DOI: 10.48550/arxiv.2601.13240)
96. [Framework and Benchmark for Code-Driven Agentic Testing in Web Development](https://consensus.app/papers/details/43612ac6201350cfbdea39449e14bb66/?utm_source=claude_desktop) (Bin Hong et al., 2026, 0 citations, Unknown Journal)
97. [AI Agents for Web Testing: A Case Study in the Wild](https://consensus.app/papers/details/aae8d27dd61558c68c27c05707f13ed2/?utm_source=claude_desktop) (Naimeng Ye et al., 2025, 7 citations, ArXiv, DOI: 10.48550/arxiv.2509.05197)
98. [Patterns of Student Help-Seeking When Using a Large Language Model-Powered Programming Assistant](https://consensus.app/papers/details/800c3bd08370555a9b77ad822afb541f/?utm_source=claude_desktop) (Brad Sheese et al., 2023, 94 citations, Proceedings of the 26th Australasian Computing Education Conference, DOI: 10.1145/3636243.3636249)
99. [Outcomes, Perceptions, and Interaction Strategies of Novice Programmers Studying with ChatGPT](https://consensus.app/papers/details/f06a52424bda5915ad8c5d3aec31e5e1/?utm_source=claude_desktop) (Jacob Penney et al., 2025, 13 citations, Proceedings of the 7th ACM Conference on Conversational User Interfaces, DOI: 10.1145/3719160.3736625)
100. [It's Dangerous to Prompt Alone! Exploring How Fine-Tuning GPT-4o Affects Novices' Programming Error Resolution](https://consensus.app/papers/details/e972272ad3ff5c2098fd863c3e68f904/?utm_source=claude_desktop) (Eddie Antonio Santos et al., 2025, 2 citations, IEEE Access, DOI: 10.1109/access.2025.3613500)
101. [AI literacy and its implications for prompt engineering strategies](https://consensus.app/papers/details/84d3b4d4233e5e00b2a8e03421c0aa05/?utm_source=claude_desktop) (Nils Knoth et al., 2024, 473 citations, Comput. Educ. Artif. Intell., DOI: 10.1016/j.caeai.2024.100225)
102. [AI literacy over tool design: a mixed-methods study of scaffolded versus unrestricted generative AI in programming education](https://consensus.app/papers/details/5c26b14c15525aa8bcba6563b40fa237/?utm_source=claude_desktop) (Sepinoud Azimi, 2026, 0 citations, Unknown Journal, DOI: 10.48550/arxiv.2609.16784)
103. [Metacognitive strategy patterns in AI-assisted programming: Differences across programming resilience levels](https://consensus.app/papers/details/0480d92f286d5d3fa9d6fb494ca04c6e/?utm_source=claude_desktop) (Seyma Caglar-Ozhan, 2025, 1 citations, Innovations in Education and Teaching International, DOI: 10.1080/14703297.2025.2563022)
104. [The Widening Gap: The Benefits and Harms of Generative AI for Novice Programmers](https://consensus.app/papers/details/650a177891a1556faf385ee57bf006ec/?utm_source=claude_desktop) (James Prather et al., 2024, 284 citations, Proceedings of the 2024 ACM Conference on International Computing Education Research - Volume 1, DOI: 10.1145/3632620.3671116)
105. [The dynamics of the self-regulation process in student-AI interactions: The case of problem-solving in programming education](https://consensus.app/papers/details/13471234f7315a47b202c238718768d2/?utm_source=claude_desktop) (Sonsoles López-Pernas et al., 2025, 11 citations, Proceedings of the 25th Koli Calling International Conference on Computing Education Research, DOI: 10.1145/3769994.3770043)
106. [Exploring the effect of computational thinking levels on students' learning performance, cognition, and behavior when using AI coding assistants](https://consensus.app/papers/details/8876932c667858dc8cfc12e57f18cddb/?utm_source=claude_desktop) (Shunting Zhao et al., 2026, 0 citations, Educational technology research and development, DOI: 10.1007/s11423-026-10663-6)
107. [Codified Context: Infrastructure for AI Agents in a Complex Codebase](https://consensus.app/papers/details/a23f5ad94e6b5748bb792aaebb1ed38d/?utm_source=claude_desktop) (Aristidis Vasilopoulos, 2026, 8 citations, ArXiv, DOI: 10.48550/arxiv.2602.20478)
108. [Understanding Student Perceptions, Mistakes, and Debugging Approaches when Solving Natural Language Programming Tasks](https://consensus.app/papers/details/6dc5b18b8caf5840b21076403f948d05/?utm_source=claude_desktop) (K. Riegel et al., 2026, 0 citations, Proceedings of the 2026 ACM Conference on International Computing Education Research Vol. 1, DOI: 10.1145/3765964.3811639)
109. [How Do Programming Students Use Generative AI?](https://consensus.app/papers/details/bab41c82b96b5aaa8c77064372ab56c4/?utm_source=claude_desktop) (Christian Rahe et al., 2025, 65 citations, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3715762)
110. [Efficiency or Understanding? Novice Programmers' Problem-Solving With and Without ChatGPT](https://consensus.app/papers/details/788f9d5efb7452379b08d6254094008b/?utm_source=claude_desktop) (May Marie P. Talandron-Felipe, 2025, 0 citations, International Conference on Computers in Education, DOI: 10.58459/icce.2025.6065)
111. [Engineering Students' Experiences With ChatGPT to Generate Code for Disciplinary Programming](https://consensus.app/papers/details/55cf2b58cc675a439252156694374fd9/?utm_source=claude_desktop) (Camilo Vieira et al., 2025, 8 citations, Computer Applications in Engineering Education, DOI: 10.1002/cae.70090)
112. [Conversing with Copilot: Exploring Prompt Engineering for Solving CS1 Problems Using Natural Language](https://consensus.app/papers/details/bf41633b79075a9db98028d97f152bde/?utm_source=claude_desktop) (Paul Denny et al., 2022, 362 citations, Proceedings of the 54th ACM Technical Symposium on Computer Science Education V. 1, DOI: 10.1145/3545945.3569823)
113. [Evaluating a large language model's ability to solve programming exercises from an introductory bioinformatics course](https://consensus.app/papers/details/7d25030ee65d5c30b0bc1ea0db068f2a/?utm_source=claude_desktop) (Stephen R. Piccolo et al., 2023, 63 citations, PLOS Computational Biology, DOI: 10.1371/journal.pcbi.1011511)
114. [StudentEval: A Benchmark of Student-Written Prompts for Large Language Models of Code](https://consensus.app/papers/details/da1605d4e89b5202a7704e011f099209/?utm_source=claude_desktop) (Hannah McLean Babe et al., 2023, 57 citations, ArXiv, DOI: 10.48550/arxiv.2306.04556)
115. [The Impact of Generative AI Coding Assistants on Developers Who Are Visually Impaired](https://consensus.app/papers/details/be08b13e5bf5549f897150579a4092a3/?utm_source=claude_desktop) (Claudia Flores-Saviaga et al., 2025, 34 citations, Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems, DOI: 10.1145/3706598.3714008)
116. [Programmers Who Use Screen Readers in the Vibe Coding Era: Adaptation, Empowerment, and New Accessibility Landscape](https://consensus.app/papers/details/ddb8afefb3925f339a132e8e903ef972/?utm_source=claude_desktop) (Nan Chen et al., 2026, 5 citations, Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems, DOI: 10.1145/3772318.3790726)
117. ["Game Changer" or "Overenthusiastic Drunk Acquaintance"? Generative AI Use by Blind and Low Vision Software Professionals in the Workplace](https://consensus.app/papers/details/26541c61f6e950b98fdbf82152c3f4e6/?utm_source=claude_desktop) (Yoonha Cha et al., 2025, 2 citations, Proceedings of the 2026 IEEE/ACM 48th International Conference on Software Engineering, DOI: 10.1145/3744916.3773172)
118. [The role of generative AI in collaborative problem-solving of authentic challenges](https://consensus.app/papers/details/f33e3b63f9ea542090a9c3c3dfff4b79/?utm_source=claude_desktop) (Nancy W. Y. Law et al., 2025, 15 citations, British Journal of Educational Technology, DOI: 10.1111/bjet.70010)
119. [Managing generative AI as organizational change: evidence from a multi-institutional study in education](https://consensus.app/papers/details/8c0957b838785706ab3a73178f138152/?utm_source=claude_desktop) (Tilia Stingl de Vasconcelos Guedes et al., 2026, 2 citations, Journal of Organizational Change Management, DOI: 10.1108/jocm-01-2026-0095)
120. [Triadic Human–AI Collaboration in Technical Implementation for Creative Design: Cognitive Load, Team Workload, and Performance Analysis](https://consensus.app/papers/details/a30b248306fa5eb5b32ccda92a075f4b/?utm_source=claude_desktop) (Qian-Hui Wei et al., 2026, 0 citations, International Journal of Human–Computer Interaction, DOI: 10.1080/10447318.2026.2656818)
121. [How Natural Language Proficiency Shapes Generative AI Code for Software Engineering Tasks](https://consensus.app/papers/details/ca978ed32cf35966854d0fcff87a7e07/?utm_source=claude_desktop) (Ruksit Rojpaisarnkit et al., 2025, 1 citations, IEEE Software, DOI: 10.1109/ms.2025.3622690)
122. [Design2Code: Benchmarking Multimodal Code Generation for Automated Front-End Engineering](https://consensus.app/papers/details/79079355427d5500aef608a22ac85acc/?utm_source=claude_desktop) (Chenglei Si et al., 2024, 214 citations, NAACL 2025, DOI: 10.18653/v1/2025.naacl-long.199)
123. [Automatically Generating UI Code from Screenshot: A Divide-and-Conquer-Based Approach](https://consensus.app/papers/details/ddddbf864cb55a76b95d39356f1a51a4/?utm_source=claude_desktop) (Yuxuan Wan et al., 2024, 86 citations, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3729364)
124. [Interaction2Code: Benchmarking MLLM-based Interactive Webpage Code Generation from Interactive Prototyping](https://consensus.app/papers/details/1c154525b4f952a0a35ffee0f7ecf6b4/?utm_source=claude_desktop) (Jingyu Xiao et al., 2024, 63 citations, ASE 2025, DOI: 10.1109/ase63991.2025.00028)
125. [FullFront: Benchmarking MLLMs Across the Full Front-End Engineering Workflow](https://consensus.app/papers/details/6a777680ebaf50efbad3c3ce53cc1425/?utm_source=claude_desktop) (Hao-Yu Sun et al., 2025, 27 citations, ArXiv, DOI: 10.48550/arxiv.2505.17399)
126. [Spec2Game: Can LLMs Generate Complete Playable Games from Detailed Specifications?](https://consensus.app/papers/details/fe0a4a7ac5b556059595e072f8c74904/?utm_source=claude_desktop) (Yi-Xue Cai et al., 2026, 0 citations, DOI: 10.48550/arxiv.2610.04253)
127. [GameXpert-Bench: How Far Are Coding Agents from Expert Game Development?](https://consensus.app/papers/details/758245341c685d6f80b098f2c42010c6/?utm_source=claude_desktop) (Kun Chen et al., 2026, 8 citations, ArXiv, DOI: 10.48550/arxiv.2608.21833)
128. [Boardwalk: Towards a Framework for Creating Board Games with LLMs](https://consensus.app/papers/details/1b724acc60bb5231a7dc6e56c4fd7938/?utm_source=claude_desktop) (Á. G. Becker et al., 2025, 4 citations, ArXiv, DOI: 10.5753/sbgames.2025.10222)
129. [AppForge: From Assistant to Independent Developer - Are GPTs Ready for Software Development?](https://consensus.app/papers/details/893e53d3e56e59b7a5d1ad13bb688962/?utm_source=claude_desktop) (De-Zhi Ran et al., 2025, 6 citations, ArXiv, DOI: 10.48550/arxiv.2510.07740)
130. [SWE-Bench Mobile: Can Large Language Model Agents Develop Industry-Level Mobile Applications?](https://consensus.app/papers/details/53522630f0785284ad1c98b3b480543a/?utm_source=claude_desktop) (Mu-Xin Tian et al., 2026, 12 citations, KDD, DOI: 10.1145/3770855.3818488)
131. [OpenHarmony Bench: Evaluating LLMs and Coding Agents on OpenHarmony App Development](https://consensus.app/papers/details/ffcfbec174e756838c645b2a702578c1/?utm_source=claude_desktop) (Li Li et al., 2026, 0 citations, ArXiv, DOI: 10.48550/arxiv.2608.16022)
132. [WorkstreamBench: Evaluating LLM Agents on End-to-End Spreadsheet Tasks in Finance](https://consensus.app/papers/details/c0a114b7f03d56bc97bfba4301dcfe6c/?utm_source=claude_desktop) (Thomson Yen et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2605.22664)
133. [Spreadsheet Modeling Experiments Using GPTs on Small Problem Statements and the Wall Task](https://consensus.app/papers/details/3ca4d7db45fc5f3191d9806e2c2ec8c3/?utm_source=claude_desktop) (Thomas A. Grossman et al., 2026, 0 citations, ArXiv, DOI: 10.48550/arxiv.2604.25689)
134. [ChatGPT's Performance Evaluation in Spreadsheets Modelling to Inform Assessments Redesign](https://consensus.app/papers/details/bae47a646fab58f3bf31b1e0b4ddc9fa/?utm_source=claude_desktop) (Michelle Cheong, 2025, 5 citations, Journal of Computer Assisted Learning, DOI: 10.1111/jcal.70035)
135. [FlowCheck: Helping End-Users Specify and Verify Intent in Vibe-Coded Web Apps](https://consensus.app/papers/details/2e32f7a33ea451ae80d51600b62830cd/?utm_source=claude_desktop) (Reya Vir et al., 2026, 2 citations, DOI: 10.1145/3843750.3843844)
136. [VISTA: An End-to-End Benchmark for Visual Spec-to-Web-App Coding Agents](https://consensus.app/papers/details/7a0784be026e5f54800518eee2dfec18/?utm_source=claude_desktop) (Jun-Jia Guo et al., 2026, 3 citations, ArXiv, DOI: 10.48550/arxiv.2605.26144)
137. [Is Vibe Coding the Future? An Empirical Assessment of LLM Generated Codes for Construction Safety](https://consensus.app/papers/details/7e00b705a6195437addd64b3fb234082/?utm_source=claude_desktop) (S. Jamil Uddin, 2026, 0 citations, ArXiv, DOI: 10.48550/arxiv.2604.12311)
138. [SQLucid: Grounding Natural Language Database Queries with Interactive Explanations](https://consensus.app/papers/details/c5c21bedf43e572bb6809fa1d6659dc6/?utm_source=claude_desktop) (Yuan Tian et al., 2024, 30 citations, UIST 2024, DOI: 10.1145/3654777.3676368)
139. [Insights into Natural Language Database Query Errors: from Attention Misalignment to User Handling Strategies](https://consensus.app/papers/details/38f5225188535e22807ecffe03a0776f/?utm_source=claude_desktop) (Zheng Ning et al., 2024, 26 citations, ACM Transactions on Interactive Intelligent Systems, DOI: 10.1145/3650114)
140. [Interactive Text-to-SQL Generation via Editable Step-by-Step Explanations](https://consensus.app/papers/details/3e0a1390b24251a88ef5bcaa4df6e3a0/?utm_source=claude_desktop) (Yuan Tian et al., 2023, 37 citations, DOI: 10.48550/arxiv.2305.07372)
141. [CodeA11y: Making AI Coding Assistants Useful for Accessible Web Development](https://consensus.app/papers/details/ccb26af067a5538c95cdfd19ad53486b/?utm_source=claude_desktop) (Peya Mowar et al., 2025, 44 citations, Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems, DOI: 10.1145/3706598.3713335)
142. [Tab to Autocomplete: The Effects of AI Coding Assistants on Web Accessibility](https://consensus.app/papers/details/467810d5c6a95bc387a82a41568e0a0d/?utm_source=claude_desktop) (Peya Mowar et al., 2024, 21 citations, ACM SIGACCESS ASSETS 2024, DOI: 10.1145/3663548.3688513)
143. [Designing for all? Accessibility of native android interfaces from large language models](https://consensus.app/papers/details/c5c756ddf00b5fae90ca086d71ccb948/?utm_source=claude_desktop) (Daniel Mesquita Feijó Rabelo et al., 2026, 0 citations, Universal Access in the Information Society, DOI: 10.1007/s10209-026-01373-0)
