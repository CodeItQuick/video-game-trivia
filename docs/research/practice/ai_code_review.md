# Reviewing AI-Generated Code: Practice Evidence

- **Area:** `ai_code_review`
- **Banks:** `domain/src/ai_code_review_questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-10-31

This area was opened on 2026-10-31 by QUIZ-317, for the Reviewing AI-Generated
Code branch of the AI-Assisted Developer track (E24). It covers what goes wrong
in generated code, what review of it catches and misses, how far a developer's
trust in a suggestion tracks its quality, and what AI reviewers add to review.

**Every claim names the model generation it was measured on**, in the claim or
in the boundary, on the `prompting` reading in the skill's Scope section. A
claim about Codex in 2022 says nothing certain about a 2026 agent.

**The overlap line (ADR 0003), drawn before any claim was graded.** The ledger
that grades a claim owns its subject, and three neighbours already grade claims
on AI-generated code:

- **`security` keeps every claim whose measured outcome is a vulnerability.**
  That is `security-40` (LLM vulnerability detection against static analysers),
  `-48` (AI review assistants miss injection and XSS), `-68` and `-69` (trust in
  an insecure AI suggestion after a warning), `-75` (security thinking shifts
  from writing to reviewing) and `-135` (static security tools against a human
  ground truth on generated code). This follows the seam that
  `security-categories.ts` already draws for Secure Code Review: the outcome
  variable decides. None of them is re-graded here. A claim below that mentions
  security issues does so only inside a mixed count, and its outcome is the
  defect or the review, not the vulnerability.
- **`code_quality` keeps the quality and defect-density impact of AI-assisted
  coding:** `code_quality-29` (defect density and complexity against manual
  work), `-84` (lines of code as an impact measure) and `-104` (LLM
  refactoring). This ledger grades *what kind* of defect generated code carries
  and *whether review finds it*, not how many defects a team ships per line.
- **`prompting` keeps** `prompting-26` to `-28` (repository quality costs of
  agents, later evolvability, comprehension of one's own AI-assisted code) and
  `-30` (test cases in the prompt).

Definitional facts stay out: what a pull request, a hallucination or a code
review agent is. The ledger holds what happens when a developer or a team
reviews generated code.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| ai_code_review-01 | Bugs in LLM-generated code fall into recurring patterns that differ from human bugs: misreading the prompt, missing corner cases, hallucinated objects, wrong attributes and incomplete generation | strong | Codex, CodeGen and PanGu-Coder (2022-era) in [1], three closed and six open 2023-24 models in [2], six 2023-24 models on HumanEval in [4]. The categories recur across generations. Their frequencies do not | [1][2][4] | `junior.ts#1:key` |
| ai_code_review-02 | LLMs hallucinate in code: they invent objects, APIs and facts that conflict with the project or the real library, and this is an error class of its own beside logic errors | strong | A thematic taxonomy across several 2023-24 models in [3], 6,701 annotated API misuses on StarCoder-7B, Qwen2.5-Coder-7B and Copilot (2024-25) in [5], and the hallucinated-object pattern in [1] | [1][3][5] | `junior.ts#2:key` |
| ai_code_review-03 | Incorrect LLM code is usually a non-trivial error spread across several lines and locations, not a one-token slip, which makes it hard to locate | moderate | Six 2023-24 models on HumanEval in [4]. [2] adds that generated code is shorter yet more complex than canonical solutions. Benchmark tasks, not repositories | [2][4] | `mid.ts#1:key` |
| ai_code_review-04 | Codex produced known single-statement bugs verbatim about twice as often as the known correct statement | moderate | Codex and similar 2022 models on the ManySStuBs4J corpus of Java one-line bugs. It shows that a model can reproduce a familiar wrong line, not a rate for current tools | [6] | `junior.ts#3:key` |
| ai_code_review-05 | LLM-generated code has a different defect profile from human code: simpler and more repetitive, with more unused constructs and hardcoded debugging, where human code concentrates maintainability issues | moderate | Over 500,000 samples in [7] and 787,562 function pairs in [8], ChatGPT, DeepSeek-Coder and Qwen-Coder, 2024-26. The two studies share authors, so they are not fully independent | [7][8] | `mid.ts#2:key` |
| ai_code_review-06 | More than 15 percent of commits from every studied AI coding assistant introduced at least one static-analysis issue, mostly code smells, and 22.7 percent of the introduced issues survived to the latest revision | moderate | 302,600 verified AI-authored commits from 6,299 repositories and five assistants, 2024-26. The issues are analyser findings, not confirmed failures | [9] | `senior.ts#1:key` |
| ai_code_review-07 | Agent-authored pull requests miss reuse opportunities and carry more redundancy than human ones, while reviewers react to them with more neutral or positive sentiment | moderate | One mining study on the AIDev dataset of 2025 agents. The sentiment gap is the finding a reviewer can act on | [10] | `senior.ts#2:key` |
| ai_code_review-08 | Benchmark tests overstate the correctness of LLM code: 80 times more tests cut pass rates by up to 28.9 percent and reordered the model ranking | strong | 26 models including GPT-4 in 2023 in [11]. [12] finds low branch coverage and mutation scores in the same benchmarks, and [13] finds property tests failing 18 to 23 percent of solutions on StarCoder and CodeLlama | [11][12][13] | `junior.ts#4:key` |
| ai_code_review-09 | Tests that an LLM writes for faulty code inherit the fault, so the code and its tests agree on the wrong behavior | strong | Fault detection fell from 25 to 14 percent when tests followed faulty code in agentic workflows in [15]. Real-world bug detection fell 47 percent across 11 models in [16]. Five techniques and Claude Code produced incorrect or incomplete suites in [14], 2025-26 | [14][15][16] | `junior.ts#5:key`, `staff.ts#9:key` |
| ai_code_review-10 | Prompted self-correction without external feedback does not reliably improve LLM output, while self-repair driven by reliable external feedback such as test results does | strong | A critical survey in [18], GPT-3.5 and GPT-4 on APPS in 2023 in [19], and seven 2025 models (Llama 3 and 4, Qwen3, Gemini 2.5) gaining 4.9 to 30 points from execution errors in [21] | [18][19][21] | `junior.ts#6:key`, `staff.ts#8:key` |
| ai_code_review-11 | Self-repair is limited by the quality of its feedback: feedback from a stronger model or an expert human unlocked gains that the model's own feedback did not, and self-generated tests bias the repair | moderate | GPT-3.5 and GPT-4 in 2023 in [19]. [17] finds that self-generated tests introduce bias on self-contained Python tasks, 2025 | [17][19] | `senior.ts#3:key` |
| ai_code_review-12 | Logic errors are the hardest class for a model to self-repair: about 45 percent of assertion failures were repaired, against much higher rates for syntax and name errors | moderate | Seven 2025 models on HumanEval and MBPP, one preprint | [21] | `senior.ts#4:key` |
| ai_code_review-13 | LLMs asked whether code meets a natural-language requirement often misclassify correct code as defective, and prompts that require an explanation and a fix raise the misjudgment rate | moderate | Widely used benchmarks and several 2025 models, one study | [22] | `mid.ts#3:key` |
| ai_code_review-14 | Open LLMs performed very poorly at finding errors in the C code they had just generated, yet fixed much of it once given failing tests or analyzer reports | moderate | General-purpose open models in 2024. Consistent with `-10`. The detection result is the one that bears on self-review | [20] | `mid.ts#4:key` |
| ai_code_review-15 | Starting from an LLM review anchors human reviewers on the flagged locations: they found more low-severity issues, no more high-severity ones, saved no time and gained no confidence | moderate | A controlled experiment with 29 professional developers and over 50 hours of recorded reviews, with an LLM reviewer of 2024 | [24] | `mid.ts#5:key`, `staff.ts#7:key` |
| ai_code_review-16 | Programmers give model-generated code less visual attention than human code, and about half of inline suggestions are never looked at | moderate | Eye tracking on Copilot with 21 participants in 2022 in [25], and on a 2025 suggestion tool with 33 participants in [26]. Two designs, one direction | [25][26] | `junior.ts#7:key` |
| ai_code_review-17 | Higher code complexity raises the rate at which reviewers accept incorrect suggested revisions | moderate | A between-subjects experiment with 385 participants in 2026 in [27]. A systematic review of 40 studies in [28] ties automation bias to verification complexity outside software | [27][28] | `mid.ts#6:key`, `staff.ts#10:key` |
| ai_code_review-18 | Labelling a suggested revision as AI-generated rather than human-written did not change how often reviewers accepted it | moderate | The same 385-participant experiment as `-17`. The label was varied with correctness held fixed | [27] | `mid.ts#7:key` |
| ai_code_review-19 | Programmers judge incorrect LLM-generated assertions far worse than correct ones, 49 against 74 percent accuracy, with the same confidence in both | moderate | A controlled experiment with 86 Python programmers and a think-aloud follow-up, 2026 | [29] | `junior.ts#8:key` |
| ai_code_review-20 | A natural-language explanation does not make AI output easier to judge: it gave no overall accuracy benefit, and a poor explanation raised confidence while it lowered accuracy | moderate | Assertions in [29], 2026. In [30], 34 participants trusted fully explained AI reviews most without agreeing with them most. [31] reviews 35 studies on explanations and automation bias | [29][30][31] | `mid.ts#8:key` |
| ai_code_review-21 | Acceptance of an AI suggestion is a poor measure of its quality or of trust: when acceptance was used as the reward for showing suggestions, suggestion quality fell | moderate | Copilot telemetry from 535 programmers in 2023 in [33], a critical review of trust research in [32], and 645 ChatGPT snippets whose integration followed contextual fit rather than correctness in [34] | [32][33][34] | `staff.ts#1:key` |
| ai_code_review-22 | Developers revise trust decisions after accepting a suggestion and keep about half, and their acceptance depends on the suggestion, their own expertise in the language and the file they are in | moderate | Survey and observation with 29 and 10 developers in [35], and mixed methods on 2023 code completion in [36] | [35][36] | `mid.ts#9:key` |
| ai_code_review-23 | Making AI code cheaper to validate by execution, through live runtime values or tests that clarify intent, reduces over- and under-reliance and improves correct evaluation | moderate | 17 participants with a 2023 assistant in [38], and 15 programmers plus four 2023 models in [37] | [37][38] | `mid.ts#10:key` |
| ai_code_review-24 | AI assistance shifts developer time from writing code toward reviewing and verifying it | moderate | Copilot telemetry in 2022 in [40], and a matched longitudinal cohort of 95 engineers in 2025-26 in [41] | [40][41] | `junior.ts#9:key` |
| ai_code_review-25 | Most inline AI suggestions go unused: over 75 percent of the suggestions a developer looks at are discarded | moderate | Eye tracking on 33 developers in [26], 2025-26. A survey of 410 developers in [39] reports that initial suggestions are not accepted at a high rate | [26][39] | `junior.ts#10:key` |
| ai_code_review-26 | Whether an AI review comment leads to a code change depends on its form: concise comments carrying an inline code suggestion are acted on, and long, complex ones are not | moderate | 22,000 comments from 16 review actions in [42], and 54,791 comments from five 2025 agents in [43] | [42][43] | `senior.ts#5:key` |
| ai_code_review-27 | In one industrial deployment, 73.8 percent of LLM review comments were resolved, yet the average pull request closure time rose from 5 hours 52 minutes to 8 hours 20 minutes | moderate | 4,335 pull requests in three projects at one company, a 2024 tool built on Qodo PR Agent. The trend varied by project | [44] | `senior.ts#6:key` |
| ai_code_review-28 | Adding an AI reviewer shortens code review | contested | Longer closure times in an industrial deployment in [44] and no time saved in a controlled experiment in [24]. Faster review decisions after AI-agent adoption across 1.02 million pull requests in [45]. Setting and era decide | [24][44][45] | — |
| ai_code_review-29 | Suggestions from AI reviewers are adopted at a significantly lower rate than human reviewers' suggestions, over half of the unadopted ones are incorrect or fixed another way, and adopted ones add more complexity and size | moderate | 278,790 review conversations across 300 projects in [46]. Incorrect suggestions are also the leading reason that agent comments stay unresolved in [43], 2025 agents | [43][46] | `senior.ts#7:key` |
| ai_code_review-30 | Human reviewers give feedback that AI reviewers do not, on understanding, testing and knowledge transfer, and exchange 11.8 percent more rounds when reviewing AI-generated code | moderate | [46] across 300 projects, and the review themes of 19,450 comments on agent pull requests in [47], 2025 agents | [46][47] | `senior.ts#8:key` |
| ai_code_review-31 | Pull requests reviewed only by code review agents merged at 45.2 percent against 68.37 percent for human-only review, and 12 of 13 agents had an average signal ratio below 60 percent | moderate | 3,109 AIDev pull requests from 2025 agents. Selection into agent-only review is not random | [48] | `senior.ts#9:key` |
| ai_code_review-32 | Most AI-generated pull requests receive no human review, and the reviews they do receive are dominated by AI agents | moderate | Three analyses in [49], [50] and [51], all on the AIDev dataset of 2024-25 agents, so not independent samples. [50] finds 75.8 percent without a recorded human review | [49][50][51] | `senior.ts#10:key` |
| ai_code_review-33 | Agent-authored pull requests merge less often than human ones in the same repositories, worst on bug-fix and performance tasks and best on documentation and CI | moderate | Codex, Copilot, Cursor, Claude Code and Devin, 2025, in [52], [53] and [54]. All three use AIDev | [52][53][54] | `staff.ts#2:key` |
| ai_code_review-34 | A merge outcome does not measure whether agent code is correct: only 35.7 percent of rejections were clear agent failures, repository popularity moved the merge rate from 91.58 to 60.05 percent, and merged fixes often did not deliver | moderate | 9,799 human-reviewed PRs in [55], 2.7 million PRs in [50], and re-executed performance fixes in [56], 2025 agents | [50][55][56] | `staff.ts#3:key` |
| ai_code_review-35 | Rejected agent pull requests fail in repetitive, predictable ways: mostly incomplete implementation, specification mismatch and inadequate tests | moderate | 1,779 rejected PRs in [57], 306 rejected fixes in [58] and 12,433 agent PRs in [51], 2025 agents | [51][57][58] | `staff.ts#4:key` |
| ai_code_review-36 | Small agent pull requests with engaged, quick reviewers are more likely to integrate, and large change sizes lower the odds of a merge | moderate | Logistic regression in [59], association rules in [60] and 33,000 PRs in [53], 2025 agents on AIDev | [53][59][60] | `staff.ts#5:key` |
| ai_code_review-37 | Knowing that advice comes from an AI increases deference to it | contested | An incentivized non-code experiment finds overreliance on the label alone in [61]. Experts deferred to an AI label only when its error was harsh in [62]. A code review experiment found no label effect in [27]. The domain and the direction of the error decide | [27][61][62] | — |
| ai_code_review-38 | Reviewers who are skeptical of AI catch its errors more reliably, and requiring a correction for each flagged error made people accept more incorrect suggestions | moderate | 2,784 participants on an annotation task, not code, 2025. It speaks to who reviews and how the review is set up | [63] | `staff.ts#6:key` |
| ai_code_review-39 | If AI-generated code passes its tests, it is correct | folklore | Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault | [11][13][14][15] | `junior.ts#4:distractor`, `junior.ts#5:distractor` |
| ai_code_review-40 | Asking the same model to review its own code catches its mistakes | folklore | Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell | [18][20][23] | `junior.ts#6:distractor`, `mid.ts#4:distractor`, `senior.ts#3:distractor`, `staff.ts#8:distractor` |
| ai_code_review-41 | Developers read AI-generated code carefully before accepting it | folklore | Searched for and contradicted by eye tracking in two generations of tools: less attention to model code, and half of the suggestions never looked at | [25][26] | `junior.ts#7:distractor` |
| ai_code_review-42 | Reviewers scrutinize code harder once they know that it is AI-generated | folklore | Searched for and contradicted. The provenance label had no effect on acceptance, reviewers were more positive toward agent pull requests, and model code drew less visual attention | [10][25][27] | `mid.ts#7:distractor`, `senior.ts#2:distractor`, `staff.ts#10:distractor` |
| ai_code_review-43 | An AI explanation of generated code helps a reviewer judge whether it is correct | folklore | Searched for and contradicted. Explanations gave no accuracy benefit, poor ones raised confidence, and full explanations raised trust without raising agreement | [29][30][31] | `mid.ts#8:distractor` |
| ai_code_review-44 | A high acceptance rate shows that AI suggestions are good | folklore | Searched for and contradicted. Acceptance is not a trust or quality measure, and optimizing for it lowered quality | [32][33][34] | `staff.ts#1:distractor` |
| ai_code_review-45 | An AI code reviewer raises review quality | folklore | Searched for and contradicted. Reviewers found no more high-severity issues, faster agent-era reviews did not improve quality, and agent-only review carried mostly low-signal comments | [24][45][48] | `mid.ts#5:distractor` |
| ai_code_review-46 | Code review agents can handle most pull requests without human involvement | folklore | An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones | [46][48] | `senior.ts#7:distractor`, `senior.ts#9:distractor` |
| ai_code_review-47 | A merged AI-generated pull request shows that its code is correct | folklore | Searched for and contradicted. Merge tracks the repository's history with the agent, not the content of the fix, and integration follows contextual fit and maintainer trust | [34][55][56] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-10-31 | L1 | 3 | 27 claims, landscape: defects, review dynamics, trust |
| 2 | 2026-10-31 | L2 | 6 | 20 claims, every claim graded, 9 folklore rows from belief-aimed queries |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `reviewing AI-generated code developers code review empirical study`
- `bugs and defects in LLM-generated code taxonomy empirical analysis`
- `developer trust in AI code suggestions overreliance acceptance`
- `automation bias reviewers miss errors in AI-generated code controlled experiment`
- `LLM-generated code passes tests but incorrect test adequacy overestimate correctness`
- `LLM self-review of its own generated code self-correction fails to detect own bugs`
- `developer perceptions of AI-generated code quality do not match measured quality misconceptions`
- `agent-authored pull requests acceptance rate merged rejected reasons GitHub`
- `developers verifying AI code suggestions time spent reviewing cognitive load programming`

## Open gaps

**L3 must bound the claims.** Every boundary above names a model generation and
a sample. None yet says where the claim stops holding. The cheapest targets:

- whether `-15` (anchoring on an LLM review) survives agent-era reviewers that
  read the whole repository
- whether `-17` (complexity raises over-compliance) depends on reviewer
  experience, which [28] suggests outside software
- whether `-31` to `-36` hold outside AIDev. Nearly all agent pull request
  evidence comes from that one dataset, and [50] shows that its enriched subset
  is an unusually demanding slice of GitHub

**`-28` and `-37` are contested on two or three studies each**, the minimum that
grade can rest on. A query aimed at review time with and without an AI reviewer,
in a controlled design, is what would settle `-28`.

**Not graded, and why.** "Locally valid patches that are globally incoherent
evade type checks, tests and SAST" came back from one preprint with no
citations and two frontier models. It is a plausible and important claim and it
waits for a second source. "Trust does not predict compliance" came from one
27-person study. Neither is in the ledger.

**What the folklore rows still miss.** Nine folklore rows landed, all from the
belief-aimed queries of pass 2. Beliefs worth a pass of their own:

- that a second model from a different family catches what the first one missed
- that an AI-generated pull request needs less review because it is small and
  tidy
- that declaring a change as AI-generated changes how it is reviewed

**What no claim here can reach.** Anything about a specific current model or
review product. Keep the ledger on effects that survive a generation, and treat
a finding about one tool as evidence about that tool only.

## Sources

1. [Bugs in large language models generated code: an empirical study](https://consensus.app/papers/details/24b7261ba90a5e2db5576a1d1b601fb7/?utm_source=claude_desktop) (Florian Tambon et al., 2024, 148 citations, Empirical Software Engineering, DOI: 10.1007/s10664-025-10614-4)
2. [What is wrong with your code generated by large language models? An extensive study](https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop) (Shi-Han Dou et al., 2024, 104 citations, Science China Information Sciences, DOI: 10.1007/s11432-025-4632-8)
3. [Beyond Functional Correctness: Exploring Hallucinations in LLM-Generated Code](https://consensus.app/papers/details/8aee4e1a3b9858628b43b096418e7e3b/?utm_source=claude_desktop) (Fang Liu et al., 2024, 239 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3657432)
4. [Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models](https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop) (Zhijie Wang et al., 2024, 47 citations, ICSE 2025, DOI: 10.1109/icse55347.2025.00180)
5. [Identifying and Mitigating API Misuse in Large Language Models](https://consensus.app/papers/details/3dab90de093d55ee8cc1b78fa355406f/?utm_source=claude_desktop) (Terry Yue Zhuo et al., 2025, 6 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3651566)
6. [Large Language Models and Simple, Stupid Bugs](https://consensus.app/papers/details/0da32abfd7d458fa86022b7c5d54790d/?utm_source=claude_desktop) (Kevin Jesse et al., 2023, 115 citations, MSR 2023, DOI: 10.1109/msr59073.2023.00082)
7. [Human-Written vs. AI-Generated Code: A Large-Scale Study of Defects, Vulnerabilities, and Complexity](https://consensus.app/papers/details/aec2cec9c2125e6298f72e6d58a61148/?utm_source=claude_desktop) (D. Cotroneo et al., 2025, 48 citations, ISSRE 2025, DOI: 10.1109/issre66568.2025.00035)
8. [What is the Difference Between Me and You? Benchmarking the Quality Gap Between Human-Written and AI-Generated Code](https://consensus.app/papers/details/1a1442b14a885350a565b0ace6de368f/?utm_source=claude_desktop) (Cristina Improta et al., 2026, 0 citations, DOI: 10.48550/arxiv.2609.12708)
9. [Debt Behind the AI Boom: A Large-Scale Empirical Study of AI-Generated Code in the Wild](https://consensus.app/papers/details/24c4f851daf157afa7c6cc0d689d94bf/?utm_source=claude_desktop) (Yue Liu et al., 2026, 22 citations, ArXiv, DOI: 10.48550/arxiv.2603.28592)
10. [More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests](https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop) (Hao Huang et al., 2026, 8 citations, MSR 2026, DOI: 10.1145/3793302.3793622)
11. [Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation](https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop) (Jiawei Liu et al., 2023, 2451 citations, ArXiv, DOI: 10.52202/075280-0943)
12. [Evaluating the Test Adequacy of Benchmarks for LLMs on Code Generation](https://consensus.app/papers/details/e2231bf014fa55259f22adcb5eac6b2c/?utm_source=claude_desktop) (Xiangyue Liu et al., 2025, 9 citations, Journal of Software: Evolution and Process, DOI: 10.1002/smr.70034)
13. [From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing](https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop) (Dibyendu Brinto Bose, 2025, 9 citations, FSE 2025 Companion, DOI: 10.1145/3696630.3728702)
14. [Correct According to Whom? Auditing What LLM-Generated Tests Actually Check](https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop) (Sarah Dagger, 2026, 0 citations, ASE 2026, DOI: 10.1145/3832783.3844564)
15. [On the risk of coding before testing: An empirical study on LLM-based test generation workflow](https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop) (Michael Konstantinou et al., 2026, 6 citations, ArXiv, DOI: 10.48550/arxiv.2607.05139)
16. [Measuring the Influence of Incorrect Code on Test Generation](https://consensus.app/papers/details/b9177535ccdc500689b6f55c05cb2ca8/?utm_source=claude_desktop) (Dong Huang et al., 2024, 15 citations, ICSE 2026, DOI: 10.1145/3744916.3764532)
17. [Revisit Self-Debugging with Self-Generated Tests for Code Generation](https://consensus.app/papers/details/ea06ff86225e55d68f507cc348fbdde0/?utm_source=claude_desktop) (Xiancai Chen et al., 2025, 36 citations, ArXiv, DOI: 10.48550/arxiv.2501.12793)
18. [When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs](https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop) (Ryo Kamoi et al., 2024, 405 citations, Transactions of the Association for Computational Linguistics, DOI: 10.1162/tacl_a_00713)
19. [Demystifying GPT Self-Repair for Code Generation](https://consensus.app/papers/details/14e0a4deba8351b18a2da6b1ae70dc79/?utm_source=claude_desktop) (Theo X. Olausson et al., 2023, 83 citations, ArXiv, DOI: 10.48550/arxiv.2306.09896)
20. [Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis](https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop) (Greta Dolcetti et al., 2024, 28 citations, ArXiv, DOI: 10.1007/s44163-026-01009-5)
21. [How Many Tries Does It Take? Iterative Self-Repair in LLM Code Generation Across Model Scales and Benchmarks](https://consensus.app/papers/details/d6ac6a8419005cef8321d69e1cede137/?utm_source=claude_desktop) (Johin Johny Arimbur, 2026, 7 citations, ArXiv, DOI: 10.48550/arxiv.2604.10508)
22. [Are LLMs reliable code reviewers? systematic overcorrection in requirement conformance judgement](https://consensus.app/papers/details/6579a711dddd547cb2961d22f08acd5b/?utm_source=claude_desktop) (Haolin Jin et al., 2026, 9 citations, Automated Software Engineering, DOI: 10.1007/s10515-026-00638-5)
23. [When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs](https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop) (Xin-Yuan Song et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2606.28438)
24. [Deep Learning-based Code Reviews: A Paradigm Shift or a Double-Edged Sword?](https://consensus.app/papers/details/b561c8db574750a5a722f6e5a728eba8/?utm_source=claude_desktop) (Rosalia Tufano et al., 2024, 12 citations, ICSE 2025, DOI: 10.1109/icse55347.2025.00060)
25. [How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot](https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop) (Naser S. Al Madi, 2022, 76 citations, ASE 2022, DOI: 10.1145/3551349.3560438)
26. [An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions](https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop) (Tarek Alakmeh et al., 2026, 1 citations, ICSE 2026, DOI: 10.1145/3744916.3773132)
27. [The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment](https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop) (Neha Singh et al., 2026, 1 citations, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3808165)
28. [Automation bias and verification complexity: a systematic review](https://consensus.app/papers/details/b0aec7525d9b564d8dbbd0a9dd206fd9/?utm_source=claude_desktop) (D. Lyell et al., 2017, 398 citations, Journal of the American Medical Informatics Association, DOI: 10.1093/jamia/ocw105)
29. [Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions](https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop) (Zhanna Kaufman et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2607.08885)
30. [Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review](https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop) (Zhen-Han Gao et al., 2026, 0 citations, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3832184)
31. [Exploring automation bias in human–AI collaboration: a review and implications for explainable AI](https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop) (Giuseppe Romeo et al., 2025, 209 citations, AI & SOCIETY, DOI: 10.1007/s00146-025-02422-7)
32. [On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review](https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop) (Sebastian Baltes et al., 2025, 8 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3659804)
33. [When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming](https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop) (Hussein Mozannar et al., 2023, 50 citations, DOI: 10.48550/arxiv.2306.04930)
34. [PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes](https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop) (Daniel Ogenrwot et al., 2026, 14 citations, Empirical Software Engineering, DOI: 10.1007/s10664-026-10869-5)
35. [Trust Dynamics in AI-Assisted Development: Definitions, Factors, and Implications](https://consensus.app/papers/details/ded8d4328fcc52ac8660f129e5fbf6e6/?utm_source=claude_desktop) (Sadra Sabouri et al., 2025, 17 citations, ICSE 2025, DOI: 10.1109/icse55347.2025.00199)
36. [Identifying the Factors That Influence Trust in AI Code Completion](https://consensus.app/papers/details/59c30b6a1dec52849090860774e52eba/?utm_source=claude_desktop) (Adam Brown et al., 2024, 37 citations, AIware 2024, DOI: 10.1145/3664646.3664757)
37. [LLM-Based Test-Driven Interactive Code Generation: User Study and Empirical Evaluation](https://consensus.app/papers/details/991b1050bb035e3eab62b3bb4413177d/?utm_source=claude_desktop) (Sarah Fakhoury et al., 2024, 175 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2024.3428972)
38. [Validating AI-Generated Code with Live Programming](https://consensus.app/papers/details/247f0711a63250f9a29f597872ce015c/?utm_source=claude_desktop) (Kasra Ferdowsi et al., 2023, 44 citations, CHI 2024, DOI: 10.1145/3613904.3642495)
39. [A Large-Scale Survey on the Usability of AI Programming Assistants: Successes and Challenges](https://consensus.app/papers/details/64fb4f3a5e665074b57a5567e0867304/?utm_source=claude_desktop) (Jenny T Liang et al., 2023, 309 citations, ICSE 2024, DOI: 10.1145/3597503.3608128)
40. [Taking Flight with Copilot](https://consensus.app/papers/details/69d20df55c0258ed8572a311fca47185/?utm_source=claude_desktop) (Christian Bird et al., 2022, 141 citations, Queue, DOI: 10.1145/3582083)
41. [The Impact of AI Coding Assistants on Software Engineering: A Longitudinal Study](https://consensus.app/papers/details/bbf4a1d27e2c54f9b296dec6401ce09e/?utm_source=claude_desktop) (Annie Vella et al., 2026, 4 citations, ArXiv, DOI: 10.48550/arxiv.2605.23135)
42. [Does AI Code Review Lead to Code Changes? A Case Study of GitHub Actions](https://consensus.app/papers/details/3f3a523ce65e51ee9239f124a740e40d/?utm_source=claude_desktop) (Kexin Sun et al., 2025, 17 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3688237)
43. ["Go Home Copilot, You're Drunk": Understanding Developer Responses to Agent-Generated Code Review Comments](https://consensus.app/papers/details/72a6dedc3c345f2cbf86171257a5460a/?utm_source=claude_desktop) (Shamse Tasnim Cynthia et al., 2026, 0 citations, ArXiv, DOI: 10.48550/arxiv.2607.21997)
44. [Automated Code Review in Practice](https://consensus.app/papers/details/8002ff6cc16d5147b5be4c140c43edb0/?utm_source=claude_desktop) (Umut Cihan et al., 2025, 60 citations, ICSE-SEIP 2025, DOI: 10.1109/icse-seip66354.2025.00043)
45. [From Human-Centric to Agentic Code Review: The Impact of Different Generations of Generative AI Technology on Review Quality](https://consensus.app/papers/details/0c5713cf5098570090acf403fd262bc3/?utm_source=claude_desktop) (Su-Zhen Zhong et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2607.13196)
46. [Human-AI Synergy in Agentic Code Review](https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop) (Su-Zhen Zhong et al., 2026, 13 citations, ArXiv, DOI: 10.48550/arxiv.2603.15911)
47. [Understanding Dominant Themes in Reviewing Agentic AI-authored Code](https://consensus.app/papers/details/d138654ed306551da90033c76e87bdbf/?utm_source=claude_desktop) (Md. Asif Haider et al., 2026, 9 citations, MSR 2026, DOI: 10.1145/3793302.3793566)
48. [From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests](https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop) (Kowshik Chowdhury et al., 2026, 3 citations, MSR 2026, DOI: 10.1145/3793302.3793614)
49. [These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests](https://consensus.app/papers/details/49dceaa4b73b5cbd85c0c8f4478cfb23/?utm_source=claude_desktop) (Kacper Duma et al., 2026, 6 citations, ArXiv, DOI: 10.48550/arxiv.2605.02273)
50. [AI Coding Agents on GitHub: Repository Popularity as a Hidden Confounder in the Acceptance of 2.4 Million Agent-Authored Pull Requests](https://consensus.app/papers/details/ffed8d03dcb153088b542c02483da239/?utm_source=claude_desktop) (Perseus Bhavnagri, 2026, 1 citations, International Journal for Research in Applied Science and Engineering Technology, DOI: 10.22214/ijraset.2026.84804)
51. [Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests](https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop) (M. Hindi et al., 2026, 5 citations, IEEE Access, DOI: 10.1109/access.2026.3696573)
52. [Bug-Fixing in the Age of AI: Human vs. Agentic Pull Requests](https://consensus.app/papers/details/bf7478c478f651f0bccabc0519af4b85/?utm_source=claude_desktop) (R. Domingues et al., 2026, 0 citations, MSR 2026, DOI: 10.1145/3793302.3793570)
53. [Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub](https://consensus.app/papers/details/53381ddba9175a3bbd994695892e0535/?utm_source=claude_desktop) (Ramtin Ehsani et al., 2026, 23 citations, MSR 2026, DOI: 10.1145/3793302.3793579)
54. [When Code Authors Are Agents: A Large-Scale Study of Human–Agent Collaboration in Pull Requests](https://consensus.app/papers/details/be085b70b769565abf699a14428b62d1/?utm_source=claude_desktop) (A. Njoku et al., 2026, 2 citations, AIware 2026, DOI: 10.1145/3805760.3814909)
55. [Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study](https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop) (Sien Reeve Ordonez Peralta et al., 2026, 8 citations, MSR 2026, DOI: 10.1145/3793302.3793575)
56. [Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents](https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop) (Zhen-Yu Qi et al., 2026, 0 citations, DOI: 10.48550/arxiv.2609.37985)
57. [Do AI-Generated Pull Requests Get Rejected More? (Yes but Why?)](https://consensus.app/papers/details/c5edc6f944385b359f482f10e95bf44d/?utm_source=claude_desktop) (Yi-Ru Wang et al., 2026, 1 citations, MSR 2026, DOI: 10.1145/3793302.3793568)
58. [Understanding the Rejection of Fixes Generated by Agentic Pull Requests - Insights from the AIDev Dataset](https://consensus.app/papers/details/494e2eabc0d95b3e9412dbf6e9d8ace2/?utm_source=claude_desktop) (Mahmoud Abujadallah et al., 2026, 3 citations, MSR 2026, DOI: 10.1145/3793302.3793592)
59. [When AI Teammates Meet Code Review: Collaboration Signals Shaping the Integration of Agent-Authored Pull Requests](https://consensus.app/papers/details/00e7fbfb4a6452e083d487713c91383a/?utm_source=claude_desktop) (Costain Nachuma et al., 2026, 4 citations, MSR 2026, DOI: 10.1145/3793302.3793561)
60. [Why and When Agentic Pull Requests are (not) Accepted: An Exploratory Study](https://consensus.app/papers/details/70a810418c705862939a22a582514cb5/?utm_source=claude_desktop) (M. Strauß et al., 2026, 2 citations, MSR 2026, DOI: 10.1145/3793302.3793571)
61. [Trust and reliance on AI - An experimental study on the extent and costs of overreliance on AI](https://consensus.app/papers/details/5ef5f61d268d52799dc5a8e348f8b5fa/?utm_source=claude_desktop) (A. Klingbeil et al., 2024, 461 citations, Computers in Human Behavior, DOI: 10.1016/j.chb.2024.108352)
62. [Why do experts miss AI’s errors? Evidence from a randomized labeling experiment](https://consensus.app/papers/details/dd08d0895565523e9af6057a55f0d3e0/?utm_source=claude_desktop) (Sofoklis Goulas et al., 2026, 1 citations, PNAS Nexus, DOI: 10.1093/pnasnexus/pgag146)
63. [Bias in the Loop: How Humans Evaluate AI-Generated Suggestions](https://consensus.app/papers/details/30ea9cdb30c05a549f230f5b3b8cd97b/?utm_source=claude_desktop) (Jacob Beck et al., 2025, 12 citations, ArXiv, DOI: 10.48550/arxiv.2509.08514)
