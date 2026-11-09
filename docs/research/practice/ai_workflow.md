# AI-Assisted Workflow: Practice Evidence

- **Area:** `ai_workflow`
- **Banks:** `domain/src/ai_workflow_questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-10-31

This area was opened on 2026-10-31 by QUIZ-319, for the AI-Assisted Workflow
branch of the AI-Assisted Developer track (E24). It covers what happens to a
developer and a team when an AI coding tool enters the daily workflow: measured
productivity, which tasks gain and which lose, onboarding, and skill atrophy.

**Every claim names the model generation it was measured on**, in the claim or
in the boundary, under the `prompting` bound in the evidence skill's Scope. A
result about 2022 Copilot completion and a result about a 2025 coding agent are
different results.

**The overlap line, drawn before any grade (ADR 0003).**

- **Code quality keeps the quality of the code that AI produces.**
  `code_quality-29` (AI generation trades time for defect density and
  complexity), `code_quality-104` (LLM refactoring quality) and
  `code_quality-84` (lines of code as a measure of AI impact) stay in
  `code_quality.md`. This ledger never grades defect density, complexity,
  smells or maintainability of AI-written code. Where a source here reports
  both, only its speed, throughput, learning or onboarding finding is used.
  `code_quality-29` names a time reduction, and this ledger grades time only as
  measured in trials, never as a trade against quality.
- **Security keeps AI-generated code security** (`security-48`, `-68`, `-75`,
  `-135`), including the finding that assistant users grow overconfident about
  the security of their code.
- **`ai_code_review` keeps the review of AI output as a review task**:
  reviewers accepting incorrect suggested revisions, and programmers judging
  generated assertions. This ledger keeps reliance while authoring.
- **This ledger owns measured productivity, learning and self-estimates.**
  QUIZ-493 settled the overlap on 2026-11-09. `prompting-20` to `-23`, `-25`,
  `-28` and `-31` are retired as duplicates of `-01`, `-02`, `-03`, `-06`,
  `-10`, `-12` and `-07` here. `prompting-24` moved here as `-32`.
  `prompting-26` and `-27` grade the quality of agent code, not productivity,
  so they are not this ledger's subject.
- **This ledger owns where developer time goes.** `ai_code_review-24` is
  retired as a duplicate of `-08`.
- **`ai_code_review` owns suggestion acceptance and pull request outcomes.**
  `-31` here is retired as a duplicate of `ai_code_review-22`, and `-22` here
  as a duplicate of `ai_code_review-33`. That ledger grades both subjects across
  a whole category line. E32 keys no question to either finding.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| ai_workflow-01 | Access to an AI code completion tool increased completed tasks by 26.08 percent, pooled across three field randomized trials with 4,867 developers | strong | Copilot-era code completion, 2022 to 2023. Standard error 10.3 points, and results varied between the three firms. Two further randomized trials agree in direction: 55.8 percent faster on one greenfield task with 2022 Copilot, and about 21 percent on an enterprise task with Google internal tools in 2024 | [1][2][4] | `junior.ts#10:key`, `staff.ts#10:key` |
| ai_workflow-02 | Across studies, the productivity effect of AI coding assistance is moderate, g = 0.33, with substantial heterogeneity: larger in controlled experiments, smaller in open-source and enterprise settings | strong | Meta-analysis of 23 studies and 27 effect sizes, 2019 to 2025, so it mixes model generations from Codex to 2025 assistants. A systematic review counts 187 distinct productivity markers, which is why single numbers do not compare | [6][7] | `senior.ts#1:key`, `staff.ts#1:key` |
| ai_workflow-03 | Experienced developers working on mature open-source projects they knew well were 19 percent slower with early-2025 AI tools | moderate | 16 developers, 246 randomized tasks, Cursor with Claude 3.5 and 3.7 Sonnet, February to June 2025. A student study with 2023-era assistants also found that experienced participants could take longer. The setting is the opposite of the greenfield tasks in `-01` and `-04` | [3][38] | `mid.ts#1:key`, `senior.ts#10:key` |
| ai_workflow-04 | Measured speed-ups are largest on bounded greenfield tasks and smaller on complex enterprise tasks | moderate | A cross-study comparison: 55.8 percent on a from-scratch HTTP server with 2022 Copilot, about 21 percent with a wide interval on an enterprise task with 2024 Google internal tools. The two designs differ in more than task type | [2][4] | `mid.ts#2:key` |
| ai_workflow-05 | Less experienced developers gain the most from AI coding tools | contested | Field trials with 2022 to 2023 Copilot found less experienced developers adopting more and gaining more. A population study of 30 million GitHub commits through 2024 found the gains going to senior developers and no significant benefit for early-career ones. Trials measure task completion under granted access, the population study measures output in the wild, and that difference is the boundary | [1][4][28] | — |
| ai_workflow-06 | Self-estimated AI speed-up does not track the measured one: developers forecast 24 percent faster, reported 20 percent faster afterwards, and were measured 19 percent slower, and experts forecast about 38 percent faster | moderate | One trial on early-2025 tools for the direction. A systematic review of AI-assistant productivity studies independently finds positive effects stronger in perceived findings than in objective ones, which supports the gap if not its size | [3][7] | `junior.ts#1:key`, `senior.ts#4:key`, `staff.ts#2:key` |
| ai_workflow-07 | A developer can tell from experience how much an AI tool speeds them up | folklore | Searched for and contradicted. The one trial that measured both the estimate and the outcome found developers wrong about the sign. A longitudinal cohort held steady at 84 percent reporting improvement while worsened developer experience nearly doubled. Holds across 2024 to 2026 assistants | [3][7][8] | `junior.ts#1:distractor`, `staff.ts#2:distractor` |
| ai_workflow-08 | With AI assistants, developer time shifts from writing code toward reviewing, verifying and correcting AI output | moderate | A 2022 Copilot study found more time reviewing than writing. A 2025 to 2026 longitudinal cohort of 95 engineers reported 82 percent spending less time writing code and a shift from creation to verification | [8][26] | `mid.ts#3:key`, `senior.ts#9:key` |
| ai_workflow-09 | AI assistance cuts task time while a verification load builds up and raises stress and fatigue across tasks | moderate | One controlled study of 60 participants with a single fixed 2025 to 2026 model: 22 percent less time, and a verification-load index partly mediating rising stress. A longitudinal survey found flow and cognitive load eroding while perceived productivity held | [8][25] | `mid.ts#4:key`, `staff.ts#7:key` |
| ai_workflow-10 | AI assistance raises task performance without raising learning: exercise scores go up while knowledge gain and comprehension do not | strong | A meta-analysis of learning outcomes, g = 0.14 with an interval crossing zero, a randomized trial with 275 students using 2024 to 2025 ChatGPT, and a within-subjects study with 2025 Copilot in an unfamiliar codebase all agree. Educational and graduate settings, so on-the-job skill growth is inferred | [6][12][14] | `junior.ts#2:key`, `senior.ts#5:key` |
| ai_workflow-11 | Developers who learned a new library with an AI assistant scored lower on conceptual understanding, code reading and debugging, with no significant average speed gain | moderate | Randomized experiments on an asynchronous Python library with a late-2025 chat assistant, model not named in the abstract. A programming-education quasi-experiment with 2023 to 2024 ChatGPT also found weaker long-term knowledge transfer under heavy reliance | [11][41] | `mid.ts#7:key`, `staff.ts#5:key` |
| ai_workflow-12 | Developers who used an assistant were less able to explain the code they had just produced, by 12.5 percent on technical questions, while task completeness more than doubled | moderate | 69 participants, students and professionals, with a 2024 to 2025 Copilot-class assistant. A second study of 21 developers on change tasks in 2025 to 2026 found the AI-steered developers fastest and least comprehending | [5][16] | `junior.ts#3:key`, `senior.ts#7:key` |
| ai_workflow-13 | Practising with AI leaves learners worse off once access is withdrawn | contested | High-school mathematics students with unguarded GPT-4 in 2023 scored 17 percent lower than never-access students after removal. Novices aged 10 to 17 with 2022 Codex showed no loss on manual code modification and slightly better retention. The domain and whether the tool hands out answers decide it | [10][13] | — |
| ai_workflow-14 | How the assistant is used, not whether it is used, decides whether learning survives | moderate | Late-2025 randomized experiments found three of six interaction patterns preserving learning through cognitive engagement. A GPT-4 tutor prompted to withhold answers largely removed the harm of plain chat. A 2026 field study and experiment found that usage style decides code quality and effort | [10][11][42] | `junior.ts#9:key`, `senior.ts#6:key` |
| ai_workflow-15 | Finishing a task faster with AI shows that the developer has learned the material | folklore | Searched for and contradicted. Speed and comprehension decoupled in a 2025 Copilot study, exercise scores rose without knowledge gain with 2024 to 2025 ChatGPT, and learning a new library with a late-2025 assistant impaired understanding | [11][12][14] | `mid.ts#7:distractor`, `staff.ts#5:distractor` |
| ai_workflow-16 | Higher trust in an AI coding assistant goes with worse discrimination between its correct and incorrect suggestions, so more wrong suggestions are accepted | moderate | 432 undergraduates with a 2025 to 2026 chatbot carrying planted errors. In a 2023 to 2024 class with a GPT-based assistant, 92 percent of students shown an incorrect answer got the question wrong. Students, not professionals | [36][37] | `junior.ts#4:key` |
| ai_workflow-17 | In an unfamiliar codebase, an AI assistant speeds up feature work without improving understanding of the code | moderate | Two small studies with 2024 to 2025 Copilot: undergraduates 34.9 percent faster on a legacy web application, and graduate students faster with no comprehension gain. Both are students, which is the onboarding population this claim is about | [14][15] | `junior.ts#5:key` |
| ai_workflow-18 | AI-generated explanations alone are a weak onboarding aid: expert-curated material produces better comprehension | moderate | One industrial study on a 30,000-line legacy system in 2025 to 2026, 83 against 57 percent on quizzes. A systematic review of 31 studies, 2022 to 2024 models, found AI code explanations often inaccurate or unclear | [18][19] | `mid.ts#8:key`, `staff.ts#9:key` |
| ai_workflow-19 | Open-source projects that adopted an AI coding agent showed no significant decline in newcomer inflow, onboarding or retention | moderate | One difference-in-differences study of 603 adopters against matched controls, agents such as Cursor and Claude Code, 2025 to 2026. Established projects only | [17] | `senior.ts#2:key`, `staff.ts#6:key` |
| ai_workflow-20 | AI coding agents crowd newcomers out of open-source projects | folklore | Searched for and contradicted by the causal study in `-19` on 2025 to 2026 agents. The source names the belief as a growing concern before testing it | [17] | `senior.ts#2:distractor`, `staff.ts#6:distractor` |
| ai_workflow-21 | Generative AI is the cause of the fall in entry-level developer hiring | contested | Job postings for high-substitution occupations fell 12 percent after November 2022, 18 to 20 percent at entry level. Norwegian registers find no robust displacement, unemployment risk rose before ChatGPT, remote work predicts the junior decline better than AI exposure, and Federal Reserve analysis of postings finds little sign of an AI-driven drop. The generation is the post-ChatGPT period, not a model | [31][32][33][34][35] | — |
| ai_workflow-22 | For AI coding agents, the task type moves pull request acceptance more than the choice of agent, with documentation accepted more often than new features | retired | Retired on 2026-11-09 by QUIZ-493 as a duplicate of `ai_code_review-33`, which owns the finding under ADR 0003. Kept so that the ID is never reused | [22][23] | — |
| ai_workflow-23 | AI assistant accuracy falls sharply as a task gets harder or depends on code outside the immediate class | moderate | Four 2023 assistants on 100 real Java methods, and 2024 Copilot on 2,033 LeetCode problems, 89.3 percent on easy and 43.4 percent on hard | [20][21] | `junior.ts#8:key`, `senior.ts#8:key` |
| ai_workflow-24 | Developers find AI assistants most valuable on monotonous, repetitive and structured tasks | moderate | A 2025 field study with Copilot, and a systematic review of 39 studies to 2024 listing automation of trivial and repetitive tasks among the most reported gains. Satisfaction and reported gains, not measured speed | [24][27] | `junior.ts#6:key` |
| ai_workflow-25 | The best interaction mode depends on task complexity: inline completion wins on simple work and chat on complex work, and mixing both in one task reduces the benefit | moderate | A controlled study with one fixed 2025 to 2026 model and 60 participants, and a 2025 Copilot field study | [24][25] | `mid.ts#5:key`, `mid.ts#6:key` |
| ai_workflow-26 | AI users produce substantially more code and also delete significantly more of it, while their self-reports show little change | moderate | Two years of IDE telemetry from 800 developers, 2023 to 2025 in-IDE assistants, with a survey of 62 | [30] | `mid.ts#10:key`, `staff.ts#4:key` |
| ai_workflow-27 | Buying AI coding licenses delivers productivity gains without changes to the workflow | folklore | Searched for. A practitioner article written from studies names it a myth, and the meta-analysis in `-02` finds enterprise gains smaller than lab gains. Weak sourcing: the article has one citation. Do not grade higher without corroboration | [6][29] | — |
| ai_workflow-28 | Code generation speeds up most of a developer's job | folklore | Searched for and contradicted: developers spend about 14 percent of their time writing code. Weak sourcing: one practitioner article. `code_quality-84` cites the same article for a different claim, lines of code as a measure, which stays there | [29] | `staff.ts#3:distractor` |
| ai_workflow-29 | Sustained use of AI coding tools raises how useful and enjoyable developers find them but does not change how trustworthy they find the generated code | moderate | One randomized trial with a three-week diary study at a large company, 2024 tools | [9] | `mid.ts#9:key`, `junior.ts#7:key` |
| ai_workflow-30 | Population-level output gains are far smaller than trial gains: AI writing about 29 percent of new US Python functions went with a 3.6 percent rise in quarterly output | moderate | One study of 30 million commits by 160,097 developers through 2024, mixed tools detected by a classifier | [28] | `senior.ts#3:key`, `staff.ts#3:key` |
| ai_workflow-31 | Developers keep only about half of the AI code suggestions they are first shown | retired | Retired on 2026-11-09 by QUIZ-493 as a duplicate of `ai_code_review-22`, which owns the finding under ADR 0003. Kept so that the ID is never reused | [39][40] | — |
| ai_workflow-32 | Task-level gains attenuate sharply along the production chain: a 180 percent increase in commits becomes 50 percent more projects and 30 percent more releases | moderate | Over 100,000 developers with usage telemetry, matched event study, across generations of AI coding tools to 2026. Consistent with human review being the binding constraint. Moved from `prompting-24` on 2026-11-09 by QUIZ-493 | [43] | `staff.ts#8:key` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-10-31 | L1 | 4 | 25 claims enumerated from productivity, learning, onboarding and task-type queries |
| 2 | 2026-10-31 | L2 | 4 | 6 claims, including 5 folklore and 3 contested rows, and every claim graded; one query aimed at practitioner belief |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `AI coding assistant developer productivity randomized controlled trial`
- `generative AI programming learners skill development over-reliance learning outcomes`
- `AI coding assistant onboarding newcomers unfamiliar codebase comprehension`
- `which software development tasks benefit from AI coding assistants task type complexity heterogeneity`
- `AI assistance skill formation learning a new programming library randomized experiment`
- `developers' beliefs about AI coding tools not matching measured outcomes myths misconceptions`
- `generative AI early-career software developer employment entry-level jobs decline`
- `programmers accept incorrect AI code suggestions overreliance verification failure experiment`

## Open gaps

**Folklore is thin and two rows rest on one article.** `-27` and `-28` cite a
practitioner article with one citation. The L3 pass must find corroboration or
leave them as distractors only. Beliefs worth aiming at next, none searched:

- that AI tools make code review faster for the team, not only for the author
- that junior developers no longer need to learn to write code by hand
- that an agent left running unattended saves the developer's time
- that pair programming with AI replaces pair programming with a person

**Skill atrophy in professionals is unreached.** Every learning claim here
measures students or developers learning something new. Nothing measures an
experienced developer losing a skill after months of assistance. Query the
longitudinal angle at L3.

**The contested rows need their boundary tested.** `-05` (who gains) splits on
trial against population, `-13` (harm on withdrawal) on domain and tool design,
and `-21` (entry-level hiring) on the counterfactual trend. Each needs an L3
query on its moderator.

**Agentic workflows are thin.** Only `-19`, `-20` and `-22` concern agents, and
`agentic_coding` is the branch that owns agent behavior. Leave agent capability
there and keep only the workflow effect here.

**What no claim here can reach.** Anything about one named current model. Every
claim is bound to the generation it measured, and a question written from a
2022 Copilot number must say so.

**Questions.** All 40 questions key a `strong` or `moderate` claim. No question
was left unkeyed. Uncovered keyable claims: none. `-04`, `-16`, `-17`, `-24`
and `-32` key one question each. QUIZ-493 rewrote `junior.ts#7`, `mid.ts#6` and
`staff.ts#8` in place to key `-29`, `-25` and `-32`.

## Sources

1. [The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers](https://consensus.app/papers/details/ace1b73bbf0157bc8c3e59da5c6e1c94/?utm_source=claude_desktop) (Kevin Cui et al., 2026, 197 citations, Management Science, DOI: 10.1287/mnsc.2025.00535)
2. [How Much Does AI Impact Development Speed? an Enterprise-Based Randomized Controlled Trial](https://consensus.app/papers/details/25a598dc315f5626b65b6fd6b493a1c5/?utm_source=claude_desktop) (Elise Paradis et al., 2024, 41 citations, ICSE-SEIP 2025, DOI: 10.1109/icse-seip66354.2025.00060)
3. [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://consensus.app/papers/details/6e82f3dc55fe5400bd40621b1f0b34df/?utm_source=claude_desktop) (Joel Becker et al., 2025, 228 citations, ArXiv, DOI: 10.48550/arxiv.2507.09089)
4. [The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://consensus.app/papers/details/1a2cf1bd0d855faf97982172d00c9c34/?utm_source=claude_desktop) (Sida Peng et al., 2023, 857 citations, ArXiv, DOI: 10.48550/arxiv.2302.06590)
5. [More Code, Less Understanding? On the Impact of AI Assistants on Developers’ Productivity and Code Ownership](https://consensus.app/papers/details/a33237af818254beaaf3e90a3e5459f8/?utm_source=claude_desktop) (Alberto Martin-Lopez et al., 2026, 6 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3679627)
6. [A meta-analysis of the effect of generative AI on productivity and learning in programming](https://consensus.app/papers/details/785021dc98955b2e9e58a841308ec237/?utm_source=claude_desktop) (Sebastian Maier et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2605.04779)
7. [Fragmented Markers, Mixed Results: A Systematic Review of AI Coding Assistants and Developer Productivity](https://consensus.app/papers/details/9d498b76f8615ae6b6993af46fd22879/?utm_source=claude_desktop) (Annemarie Wittig et al., 2026, 0 citations, ASE 2026, DOI: 10.1145/3832783.3834386)
8. [The Impact of AI Coding Assistants on Software Engineering: A Longitudinal Study](https://consensus.app/papers/details/bbf4a1d27e2c54f9b296dec6401ce09e/?utm_source=claude_desktop) (Annie Vella et al., 2026, 4 citations, ArXiv, DOI: 10.48550/arxiv.2605.23135)
9. [Dear Diary: A Randomized Controlled Trial of Generative AI Coding Tools in the Workplace](https://consensus.app/papers/details/115e86dafea05f56a6969af8018ed2e7/?utm_source=claude_desktop) (Jenna L. Butler et al., 2024, 20 citations, ICSE-SEIP 2025, DOI: 10.1109/icse-seip66354.2025.00034)
10. [Generative AI without guardrails can harm learning: Evidence from high school mathematics](https://consensus.app/papers/details/3fa1c5bedc1a5530bb7ef15044cb4b28/?utm_source=claude_desktop) (Hamsa Bastani et al., 2025, 353 citations, PNAS, DOI: 10.1073/pnas.2422633122)
11. [How AI Impacts Skill Formation](https://consensus.app/papers/details/52a2507cfdef5fda93131165d5a87939/?utm_source=claude_desktop) (J. Shen et al., 2026, 46 citations, ArXiv, DOI: 10.48550/arxiv.2601.20245)
12. [Less stress, better scores, same learning: The dissociation of performance and learning in AI-supported programming education](https://consensus.app/papers/details/4ba657dd763c5dd0b39ce09ededdebba/?utm_source=claude_desktop) (Patrick Bassner et al., 2025, 26 citations, Comput. Educ. Artif. Intell., DOI: 10.1016/j.caeai.2025.100537)
13. [Studying the effect of AI Code Generators on Supporting Novice Learners in Introductory Programming](https://consensus.app/papers/details/be061dacd5185844a7b6c53e94b27ff8/?utm_source=claude_desktop) (Majeed Kazemitabaar et al., 2023, 452 citations, CHI 2023, DOI: 10.1145/3544548.3580919)
14. [Faster but Not Wiser: GitHub Copilot Decouples Programming Performance from Code Comprehension in Brownfield Tasks](https://consensus.app/papers/details/65395e30456c5aea8de34759c3fc9af8/?utm_source=claude_desktop) (Yun-Han Qiao et al., 2025, 1 citations, Unknown Journal, DOI: 10.48550/arxiv.2511.02922)
15. [The Effects of GitHub Copilot on Computing Students' Programming Effectiveness, Efficiency, and Processes in Brownfield Coding Tasks](https://consensus.app/papers/details/ef4fe8eca7db52eb916d07bfbb0cfbb2/?utm_source=claude_desktop) (Md. Istiak Hossain Shihab et al., 2025, 55 citations, ICER 2025, DOI: 10.1145/3702652.3744219)
16. [Grasping AI Reliance in Program Comprehension and Coding through the AIRELI Persona Taxonomy](https://consensus.app/papers/details/7a80da6fa300599ea5c639742baa9eea/?utm_source=claude_desktop) (Tarek Alakmeh et al., 2026, 3 citations, ICPC 2026, DOI: 10.1145/3794763.3794804)
17. [Decoupling Code Complexity from Newcomer Participation: A Causal Study of AI Coding Agent Adoption in OSS](https://consensus.app/papers/details/ae8c76a7441356c794558c2e2952f63f/?utm_source=claude_desktop) (Wei-Wei Xu et al., 2026, 0 citations, ArXiv, DOI: 10.48550/arxiv.2607.01810)
18. [LACY: Simulating Expert Mentoring for Software Onboarding with Code Tours](https://consensus.app/papers/details/17510c889dd85b3ba2de77d73c1f69d0/?utm_source=claude_desktop) (Zeynep Begum Kara et al., 2026, 0 citations, FSE 2026, DOI: 10.1145/3803437.3805218)
19. [A Systematic Literature Review of the Use of GenAI Assistants for Code Comprehension: Implications for Computing Education Research and Practice](https://consensus.app/papers/details/190ba79d3d465f05b9c73ecd87b31002/?utm_source=claude_desktop) (Yun-Han Qiao et al., 2025, 13 citations, ACM Transactions on Computing Education, DOI: 10.1145/3785366)
20. [Generating Java Methods: An Empirical Assessment of Four AI-Based Code Assistants](https://consensus.app/papers/details/05430a428b0c5b91a299ca3ac90ec4c9/?utm_source=claude_desktop) (Vincenzo Corso et al., 2024, 37 citations, ICPC 2024, DOI: 10.1145/3643916.3644402)
21. [Assessing and Analyzing the Correctness of GitHub Copilot’s Code Suggestions](https://consensus.app/papers/details/92528dc3656c50c19468eb7f99219a4f/?utm_source=claude_desktop) (Ran Mo et al., 2025, 19 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3715108)
22. [Comparing AI Coding Agents: A Task-Stratified Analysis of Pull Request Acceptance](https://consensus.app/papers/details/96d331fab0c451d1a0545851e57756a1/?utm_source=claude_desktop) (Giovanni Pinna et al., 2026, 7 citations, MSR 2026, DOI: 10.1145/3793302.3793576)
23. [On the Use of Agentic Coding: An Empirical Study of Pull Requests on GitHub](https://consensus.app/papers/details/4e69ad3f723e50b98ad34aa0131a2a41/?utm_source=claude_desktop) (Miku Watanabe et al., 2025, 109 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3798166)
24. [Developers’ Experience with Generative AI Beyond Productivity Assessment – Insights from an Empirical Mixed-Methods Field Study](https://consensus.app/papers/details/1cc8098c325e5335aa03a1a0d0d5cc79/?utm_source=claude_desktop) (Charlotte Brandebusemeyer et al., 2026, 5 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3847122)
25. [When Help Hurts: Verification Load and Fatigue with AI Coding Assistants](https://consensus.app/papers/details/d7b9b88bffce56c49d3d11d65c0fa425/?utm_source=claude_desktop) (Guang-Rui Fan et al., 2026, 5 citations, CHI 2026, DOI: 10.1145/3772318.3791176)
26. [Taking Flight with Copilot](https://consensus.app/papers/details/69d20df55c0258ed8572a311fca47185/?utm_source=claude_desktop) (Christian Bird et al., 2022, 141 citations, Queue, DOI: 10.1145/3582083)
27. [The Impact of LLM-Assistants on Software Developer Productivity: A Systematic Review and Mapping Study](https://consensus.app/papers/details/7446bc1934b256a1a9f1b979f41ad494/?utm_source=claude_desktop) (Amr Mohamed et al., 2025, 16 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3809494)
28. [Who is using AI to code? Global diffusion and impact of generative AI](https://consensus.app/papers/details/4196d523950d541fae069de4c9cf29e2/?utm_source=claude_desktop) (Simone Daniotti et al., 2025, 60 citations, Science, DOI: 10.48550/arxiv.2506.08945)
29. [Eight Myths on Software Engineering and GenAI](https://consensus.app/papers/details/ae7114f41a3c5f1ab32ff9bc6ba4f3be/?utm_source=claude_desktop) (Jenna L. Butler et al., 2026, 1 citations, Queue, DOI: 10.1145/3807963)
30. [Evolving with AI: A Longitudinal Analysis of Developer Logs](https://consensus.app/papers/details/493273ffe4665efdb07a53645c1203f9/?utm_source=claude_desktop) (Agnia Sergeyuk et al., 2026, 4 citations, ICSE 2026, DOI: 10.1145/3744916.3787811)
31. [Labor Demand in the Age of Generative AI: Early Evidence from the U.S. Job Posting Data](https://consensus.app/papers/details/d061540f25295a3bb5c2e7f410261dad/?utm_source=claude_desktop) (Liu-Jun H. H. Yan et al., 2025, 2 citations, World Bank, DOI: 10.1596/1813-9450-11263)
32. [Labor Market Consequences of Generative AI: Early Evidence from Norway](https://consensus.app/papers/details/8300bfba66d255cb9c1068bb4ddd31ff/?utm_source=claude_desktop) (Dennis Facius et al., 2026, 0 citations, CESifo Working Papers, DOI: 10.65864/8a4auliirt)
33. [AI-exposed jobs deteriorated before ChatGPT](https://consensus.app/papers/details/9132eee69a2d5b7eabceba0df12c87f4/?utm_source=claude_desktop) (Morgan R. Frank et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2601.02554)
34. [The Broken Ladder: How Remote Work, Not AI, Is Reshaping Early-Career Opportunity](https://consensus.app/papers/details/1c0c84845db45f22b40901f307a9dab0/?utm_source=claude_desktop) (Jonathan H. Westover, 2026, 0 citations, Human Capital Leadership Review, DOI: 10.70175/hclreview.2020.38.1.1)
35. [Do Job Postings Show Early Labor‑Market Effects of AI?](https://consensus.app/papers/details/95ed4fc73755537dab25ccdfc1ca7bb8/?utm_source=claude_desktop) (Richard Audoly et al., 2026, 1 citations, Liberty Street Economics, DOI: 10.59576/lse.20260514)
36. [Trust and Reliance on AI in Education: AI Literacy and Need for Cognition as Moderators](https://consensus.app/papers/details/70193b599ce85298a60df9ce86986a77/?utm_source=claude_desktop) (Griffin Pitts et al., 2026, 7 citations, Unknown Journal, DOI: 10.48550/arxiv.2604.01114)
37. [AI chatbots in programming education: guiding success or encouraging plagiarism](https://consensus.app/papers/details/e18f2cbd51d951d19b66ded9f05f208c/?utm_source=claude_desktop) (Gökhan Akçapınar et al., 2024, 42 citations, Discover Artificial Intelligence, DOI: 10.1007/s44163-024-00203-7)
38. [How far are AI-powered programming assistants from meeting developers' needs?](https://consensus.app/papers/details/a7618aa0e4cc5a3e8f03afeadf252daa/?utm_source=claude_desktop) (Xin Tan et al., 2024, 8 citations, ArXiv, DOI: 10.48550/arxiv.2404.12000)
39. [A Large-Scale Survey on the Usability of AI Programming Assistants: Successes and Challenges](https://consensus.app/papers/details/64fb4f3a5e665074b57a5567e0867304/?utm_source=claude_desktop) (Jenny T Liang et al., 2023, 309 citations, ICSE 2024, DOI: 10.1145/3597503.3608128)
40. [Trust Dynamics in AI-Assisted Development: Definitions, Factors, and Implications](https://consensus.app/papers/details/ded8d4328fcc52ac8660f129e5fbf6e6/?utm_source=claude_desktop) (Sadra Sabouri et al., 2025, 17 citations, ICSE 2025, DOI: 10.1109/icse55347.2025.00199)
41. [Generative artificial intelligence-supported programming education: Effects on learning performance, self-efficacy and processes](https://consensus.app/papers/details/58de0096d2da58cfab4a6611f8734050/?utm_source=claude_desktop) (Siran Li et al., 2025, 50 citations, Australasian Journal of Educational Technology, DOI: 10.14742/ajet.9932)
42. [Mind and the Machine: How Does Generative Artificial Intelligence Usage Affect the Coding Performance of Developers?](https://consensus.app/papers/details/412cc2f09a715e30ab3c47ba08a5cea5/?utm_source=claude_desktop) (Guohou Shan et al., 2026, 1 citations, Journal of Management Information Systems, DOI: 10.1080/07421222.2026.2692282)
43. [Writing Code vs. Shipping Code: Productivity Effects Across Generations of AI Coding Tools](https://consensus.app/papers/details/896bfa4a9e9d546199be0a888f9189d2/?utm_source=claude_desktop) (Mert Demirer et al., 2026, 4 citations, SSRN Electronic Journal, DOI: 10.3386/w35275)
