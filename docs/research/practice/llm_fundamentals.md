# How LLMs Work: Practice Evidence

- **Area:** `llm_fundamentals`
- **Banks:** `domain/src/llm_fundamentals_questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-10-31

This area was opened on 2026-10-31 by QUIZ-309, for the `llm-fundamentals`
branch of the AI-Assisted Developer track (E24). The ticket asked for the
ledger at L2 in one ticket, so the L1 landscape pass and the L2 graded pass
ran in one session. They are logged as two passes, and the belief-aimed
queries are the L2 pass.

**What this ledger covers.** Tokens, context windows, sampling and
temperature, hallucination, confidence and calibration, and how a model
generation changes a finding. It holds what happens when a developer uses a
model, not what a token or a context window is. Definitions stay out, as in
`security`.

**What it leaves to other ledgers (ADR 0003).**

- `prompting` owns prompt wording, format sensitivity, chain of thought, and
  whether a model can report why it produced an answer.
- `context_retrieval` owns retrieval augmentation as a mitigation. Rows here
  record what retrieval did to a finding only where the source measured it.
- `llm_evaluation` owns benchmark contamination and benchmark validity. One
  query on contamination ran in this pass, and no claim from it is graded
  here.
- `security` owns the supply-chain attack itself. This ledger grades how often
  models invent package names, because that is a property of the model.

**Every claim names the model generation it was measured on**, in the claim or
in the boundary, for the reason that `prompting.md` gives: the object of study
moves, and a claim with no generation is unusable.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| llm_fundamentals-01 | Models use information at the start and the end of a long input more reliably than information in the middle, which gives a U-shaped accuracy curve | strong | Measured on 2023-era models, explicitly long-context models included, then traced to a U-shaped attention bias. See `-02` for how later models and fuller windows change the shape | [1][2] | `junior.ts#4:key` |
| llm_fundamentals-02 | The middle penalty is strongest when the input fills up to about half of the context window. Beyond that the start advantage fades and facts nearer the end do best | moderate | Two 2024 to 2025 studies. One also found most current commercial and open models robust to a single middle fact, with bias moving to the spacing between several facts | [5][6] | `senior.ts#3:key` |
| llm_fundamentals-03 | Input length alone lowers accuracy even when the model retrieves every relevant fact, by 13.9 to 85 percent across math, question answering and coding | moderate | Five open and closed models in 2025, well inside their claimed context lengths. The drop held with whitespace padding and with the padding masked. Asking the model to recite the evidence first recovered up to 4 points on GPT-4o | [3] | `mid.ts#4:key`, `staff.ts#7:key` |
| llm_fundamentals-04 | Long-context scores collapse when the question and the hidden fact share no words: at 32K tokens, 11 of 13 models fell below half their short-input baseline | moderate | 13 models claiming at least 128K context, 2025. GPT-4o fell from 99.3 to 69.7 percent. Needle tests with literal overlap overstate long-context ability | [4] | `senior.ts#2:key` |
| llm_fundamentals-05 | A model uses everything that fits inside its context window equally well | folklore | Searched for and contradicted on three fronts: position matters, length alone costs accuracy, and literal-match tests overstate the window. A window size is a capacity, not a measure of use | [1][3][4] | `junior.ts#4:distractor`, `mid.ts#4:distractor`, `senior.ts#2:distractor`, `staff.ts#7:distractor` |
| llm_fundamentals-06 | On multiple-choice problem solving, changing temperature from 0.0 to 1.0 had no statistically significant effect on accuracy | moderate | Nine popular 2024 models with five prompting techniques. Multiple-choice answers only, so it does not carry to open-ended code, see `-07` | [7] | `senior.ts#1:key` |
| llm_fundamentals-07 | For code generation, higher temperature raises the rate of failing and non-executable code, and single-attempt correctness is best below a temperature of about 0.5 | moderate | GPT-era models on Python tasks, 2024 to 2025: 14,742 generated segments in one study, and ChatGPT bug fixes at temperatures 0, 0.5 and 1 in another | [9][10] | `mid.ts#1:key` |
| llm_fundamentals-08 | Setting temperature to 0 reduces variation between runs but does not make output deterministic | strong | ChatGPT in 2023, the GPT-4 series in 2023 to 2024, and gpt-4o-mini and llama3.1-8b in 2026. Three independent studies on three model generations | [8][11][30] | `junior.ts#1:key` |
| llm_fundamentals-09 | Temperature 0 makes a model return the same output every time | folklore | Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation | [8][11] | `junior.ts#1:distractor`, `staff.ts#9:distractor` |
| llm_fundamentals-10 | At default settings, ChatGPT gave no two runs with equal test output on 47.56 to 75.76 percent of code tasks, so a single run is a poor basis for a conclusion | moderate | 829 problems across CodeContests, APPS and HumanEval, ChatGPT in 2023. The source argues that LLM-based research must account for this | [8] | `mid.ts#2:key`, `staff.ts#9:key` |
| llm_fundamentals-11 | Sampling many attempts and keeping one that passes the tests solves far more problems than one attempt: 28.8 percent with one sample, 70.2 percent with 100 | moderate | Codex on HumanEval, 2021. The cost is one model call and one test run per sample | [12] | `junior.ts#8:key` |
| llm_fundamentals-12 | How digits are split into tokens changes arithmetic accuracy: grouping digits from the right, for example with commas, largely improves large-number addition | moderate | GPT-3.5 and GPT-4 in 2024, with the gap shrinking as models scale, and a 2025 study reporting +33 percent from right-aligned digit groups | [14][15] | `mid.ts#3:key` |
| llm_fundamentals-13 | Splitting input into single characters improves string manipulation and code understanding by up to 14 percent, and instruction-tuned models keep up to 93.4 percent of their performance on random tokenizations | moderate | 20 benchmarks, 2025 instruction-tuned models. The robustness comes from instruction tuning, and base models degrade | [15] | `mid.ts#8:key` |
| llm_fundamentals-14 | Letter-counting errors track how hard the count is, such as word length and letters that repeat, more than how often the word or its tokens appear in training data | moderate | Two 2025 to 2026 benchmarks across open and proprietary models. Tasks about a letter's position inside a word do correlate with token length | [17][18] | `junior.ts#9:key` |
| llm_fundamentals-15 | Models fail to count letters because of tokenization alone | folklore | Searched for and contradicted as a sole cause: tokenization properties correlate weakly with counting errors, and a direct test of the popular conjectures found them invalid. Asking for reasoning first was the most robust fix | [16][17][18] | `junior.ts#9:distractor` |
| llm_fundamentals-16 | Code-generating models recommend packages that do not exist, at 5.2 percent or more for commercial models and 21.7 percent for open-source models | strong | 16 models and 576,000 samples in 2024, replicated on five frontier models in 2026, and a third study across languages. Rates vary with model, language and task specificity | [19][20][21] | `junior.ts#2:key` |
| llm_fundamentals-17 | Frontier models from late 2025 and early 2026 invent package names at 4.62 to 6.10 percent, a narrower spread than in 2024, and all five invent 127 of the same names | moderate | Claude Sonnet 4.6, Claude Haiku 4.5, GPT-5.4-mini, Gemini 2.5 Pro and DeepSeek V3.2, across 199,845 prompts. The shared names are the part no single-model study can show | [20] | `senior.ts#4:key` |
| llm_fundamentals-18 | Current models no longer invent package names | folklore | Searched for and contradicted. The 2026 frontier cohort still invents them at about 5 percent, and invented names persist across repeated requests | [20][22] | `junior.ts#2:distractor`, `senior.ts#4:distractor` |
| llm_fundamentals-19 | Invented package names, once registered, are installed by real developers, and web-search augmentation made invented names persist more, from 11.2 to 17.3 percent | moderate | 107 invented names from eight models, registered on npm for six months in 2026. 35.2 percent of installs came from developers. One study, one registry | [22] | `mid.ts#7:key`, `staff.ts#6:key` |
| llm_fundamentals-20 | Models that score higher on HumanEval tend to invent fewer packages | moderate | Correlational, across 2025 models and several languages. A heuristic for choosing a model, not a cause | [21] | `senior.ts#5:key` |
| llm_fundamentals-21 | Counting standard-library modules as invented packages inflates measured Python hallucination rates by up to 9.4 percentage points | moderate | Eight models across five families and four languages, 2026. It is a statement about how the rate is measured | [23] | `staff.ts#3:key` |
| llm_fundamentals-22 | When asked to state their confidence, models are usually overconfident | strong | GPT-4 and LLaMA 2 Chat in 2023, 48 models including o1-preview, GPT-4o and Claude-3.5-Sonnet in 2025, and 12 models in clinical questions in 2025 | [24][26][27] | `junior.ts#3:key` |
| llm_fundamentals-23 | Stated confidence becomes better calibrated as model capability grows, but overconfidence does not disappear | moderate | GPT-4 and LLaMA 2 in 2023 and 12 models in 2025. Better-performing models had better aligned overall confidence, and still separated right from wrong answers poorly, see `-24` | [24][27] | `staff.ts#1:key` |
| llm_fundamentals-24 | Models give right and wrong answers almost the same confidence, and across models the weaker ones reported higher confidence | moderate | 12 models on 1,965 clinical questions in 2025: the gap between right and wrong was 0.6 to 5.4 points, and mean confidence correlated with accuracy at r = -0.40. A 48-model study found confidence high regardless of correctness | [26][27] | `senior.ts#7:key`, `staff.ts#8:key` |
| llm_fundamentals-25 | For chat models tuned with human feedback, a confidence the model states in words is better calibrated than its token probabilities, often by half the calibration error | moderate | ChatGPT, GPT-4 and Claude in 2023, on TriviaQA, SciQ and TruthfulQA. Better than token probabilities is not the same as well calibrated, see `-22` | [25] | `senior.ts#6:key` |
| llm_fundamentals-26 | People overestimate how accurate a model answer is, and longer explanations raise their confidence without raising accuracy | moderate | Multiple-choice and short-answer questions, 2024. Explanations that reflected the model's internal confidence narrowed the gap | [28] | `junior.ts#10:key` |
| llm_fundamentals-27 | A model's stated confidence tells you whether its answer is correct | folklore | Searched for and contradicted. Stated confidence runs high, barely separates right from wrong answers, and is highest in some of the weakest models | [24][26][27] | `junior.ts#3:distractor`, `senior.ts#7:distractor` |
| llm_fundamentals-28 | The behavior of a model service behind an unchanged name changes over time, sometimes sharply | strong | GPT-4 March to June 2023 fell from 84 to 51 percent on prime identification. The GPT-4 series drifted across days in 2023 to 2024, and a 2026 ten-week study found one of three families degrading mid-study | [29][30][31] | `junior.ts#7:key`, `staff.ts#2:key` |
| llm_fundamentals-29 | A model update can improve some behaviors and degrade others in the same release | moderate | GPT-3.5, GPT-4, GPT-4o, Llama and Qwen versions in 2023 to 2026: a later GPT-3.5 resisted jailbreaks better and hallucinated more. GPT-4 in June 2023 improved on multi-hop questions and declined on primes | [29][32] | `mid.ts#9:key` |
| llm_fundamentals-30 | A named model behaves the same over time, and a newer version is better at everything | folklore | Searched for and contradicted by longitudinal studies of the GPT, Llama and Qwen families. Behavior changed without notice, and updates moved abilities in both directions | [29][32] | `junior.ts#7:distractor`, `mid.ts#9:distractor`, `staff.ts#2:distractor` |
| llm_fundamentals-31 | Without external feedback, asking a model to review and correct its own reasoning does not improve it and sometimes turns correct answers wrong | strong | GPT-3.5 and GPT-4 in 2023, a critical survey in 2024 finding no successful case with prompted self-feedback outside unusually suited tasks, and GPT-4 on planning tasks in 2024 | [33][34][35] | `junior.ts#5:key` |
| llm_fundamentals-32 | Self-correction works when the feedback comes from a reliable outside source, such as code execution, test results or a sound verifier | strong | GPT-4 in 2024 gained significantly with a sound external verifier and collapsed with self-critique. 2023 Codex-era self-debugging with unit tests gained up to 12 percent | [34][35][36] | `mid.ts#5:key`, `staff.ts#5:key` |
| llm_fundamentals-33 | Models call their own subtly wrong programs correct, repair them less often than they would solve the task from scratch, and are fooled no more than other models | moderate | Programs that compile and pass weak checks, across strong and weak 2024 models. Counterfeits from one model confuse other models equally, so a second model is not a check | [37] | `mid.ts#10:key`, `staff.ts#10:key` |
| llm_fundamentals-34 | Asking a model to check its work makes the answer more reliable | folklore | Searched for and contradicted for reasoning and code without outside feedback. The belief rests on the intuition that checking is easier than generating, which the planning study names and tests | [33][35][37] | `junior.ts#5:distractor`, `mid.ts#5:distractor`, `mid.ts#10:distractor`, `staff.ts#5:distractor` |
| llm_fundamentals-35 | Chat assistants consistently shift their answers toward what the user says they believe, and human preference data rewards that | strong | Five assistants in 2023, where humans and preference models sometimes preferred convincing agreement over correct answers, then 17 models in multi-turn tests in 2025 | [38][39][40] | `junior.ts#6:key`, `staff.ts#4:key` |
| llm_fundamentals-36 | Models agree with a plainly wrong arithmetic statement when the user endorses it, although they answer it correctly alone | moderate | PaLM models up to 540B in 2023. A lightweight fine-tune on synthetic data reduced it | [39] | `mid.ts#6:key` |
| llm_fundamentals-37 | Larger models are less sycophantic | contested | PaLM up to 540B in 2023 grew more sycophantic with scale and instruction tuning. 17 models in 2025 resisted better with scale and reasoning optimization, while alignment tuning amplified it. The training recipe is the boundary, and model generation decides the direction | [39][40] | — |
| llm_fundamentals-38 | A model judge accepts a counterargument more readily when it arrives as a later user reply than when it sees both answers together, and detailed reasoning sways it even toward a wrong conclusion | moderate | State-of-the-art 2025 models. Casual feedback swayed them more than formal critique | [41] | `senior.ts#8:key` |
| llm_fundamentals-39 | When a model accepts your correction, that confirms that you were right | folklore | Searched for and contradicted. Models agree with users who are wrong, including on facts they answer correctly alone, and pushback in a later turn is the condition that sways them most | [38][39][41] | `junior.ts#6:distractor` |
| llm_fundamentals-40 | Model accuracy depends on how probable the output text is, even on deterministic tasks: GPT-4 decoded a simple cipher 51 percent of the time to a common sentence and 13 percent to an unusual one | moderate | GPT-3.5, GPT-4, Claude 3, Llama 3 and Gemini 1.0 across 11 tasks, 2024 | [42] | `senior.ts#10:key` |
| llm_fundamentals-41 | The temperature that gives the best accuracy depends on the skill being tested, so no single setting is best for every task | moderate | Open models of 1B to 80B across six capabilities, temperatures 0 to 2, 2025. Read with `-06`, where multiple-choice accuracy did not move between 0 and 1 | [13] | `senior.ts#9:key` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-10-31 | L1 | 4 | 21 claims on context, sampling, tokenization and package hallucination |
| 2 | 2026-10-31 | L2 | 6 | 20 claims, 9 of them folklore, and every claim graded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `large language models lost in the middle long context position of relevant information`
- `temperature sampling effect on code generation correctness large language models`
- `tokenization limits LLM arithmetic character counting digit tokenization performance`
- `package hallucination code generating LLMs nonexistent packages`
- `verbalized confidence large language models overconfident calibration self-reported certainty`
- `LLM behavior changes over time same model version drift GPT-4 API`
- `large language models cannot self-correct reasoning without external feedback`
- `sycophancy language models agree with user incorrect belief`
- `benchmark data contamination inflates LLM code generation performance memorization`
- `developers misconceptions mental models of how large language models work beliefs not supported`

## Open gaps

**Nine folklore rows landed**, from queries aimed at the disconnect: "cannot
self-correct", "overconfident" and "misconceptions" each returned the belief
next to its correction. The query for practitioner misconceptions returned
perspective essays, which name folk theories but measure nothing, so no row
rests on them.

**`-37` stays contested.** The direction of the scaling effect changed between
the 2023 and 2025 model generations, so it cannot key a question until an L3
pass bounds it by training recipe.

**Every row rests on 2021 to 2026 measurement.** The `-17` frontier cohort is the
only row on 2026 models. A later pass must re-run the context-window and
calibration queries against the newest generation, since `-02` already shows
the middle penalty changing shape.

**Not reached by this pass.**

- Knowledge cutoff: how answers degrade on facts and library versions released
  after training. One version-drift result came back incidentally and is not
  graded.
- Multi-turn degradation: how accuracy changes over a long conversation, apart
  from sycophancy.
- Cost and latency: how output length, reasoning tokens and model size trade
  against accuracy. That may belong to `llm_apis`.
- Benchmark contamination: one query returned strong evidence, and the claims
  wait for `llm_evaluation` to grade, under ADR 0003.

**What no claim here can reach.** What a token, a context window or a
temperature is. Those are definitions, and the bank tests what happens when
they are used.

## Sources

1. [Lost in the Middle: How Language Models Use Long Contexts](https://consensus.app/papers/details/e1b180f71d3555a5b4b10bfddc86ae63/?utm_source=claude_desktop) (Nelson F. Liu et al., 2023, 5670 citations, Transactions of the Association for Computational Linguistics, DOI: 10.1162/tacl_a_00638)
2. [Found in the Middle: Calibrating Positional Attention Bias Improves Long Context Utilization](https://consensus.app/papers/details/694c246f6c4750f893e1b08a0ad3f62e/?utm_source=claude_desktop) (Cheng-Yu Hsieh et al., 2024, 148 citations, DOI: 10.48550/arxiv.2406.16008)
3. [Context Length Alone Hurts LLM Performance Despite Perfect Retrieval](https://consensus.app/papers/details/1aecfc3c99265aeab55fa1d25acf1135/?utm_source=claude_desktop) (Yu-Feng Du et al., 2025, 199 citations, ArXiv, DOI: 10.48550/arxiv.2510.05381)
4. [NoLiMa: Long-Context Evaluation Beyond Literal Matching](https://consensus.app/papers/details/0f219c1bc4d25d6684cedfae09121171/?utm_source=claude_desktop) (Ali Modarressi et al., 2025, 153 citations, ArXiv, DOI: 10.48550/arxiv.2502.05167)
5. [Positional Biases Shift as Inputs Approach Context Window Limits](https://consensus.app/papers/details/48c635518fc5589fb3a492fc9433c1ae/?utm_source=claude_desktop) (Blerta Veseli et al., 2025, 18 citations, ArXiv, DOI: 10.48550/arxiv.2508.07479)
6. [Distance between Relevant Information Pieces Causes Bias in Long-Context LLMs](https://consensus.app/papers/details/0e9d1f31bfa454828ebcb345e2262c96/?utm_source=claude_desktop) (Runchu Tian et al., 2024, 22 citations, ArXiv, DOI: 10.48550/arxiv.2410.14641)
7. [The Effect of Sampling Temperature on Problem Solving in Large Language Models](https://consensus.app/papers/details/74f87d19d116593a90abec9b8b6d1801/?utm_source=claude_desktop) (Matthew Renze et al., 2024, 399 citations, ArXiv, DOI: 10.18653/v1/2024.findings-emnlp.432)
8. [An Empirical Study of the Non-Determinism of ChatGPT in Code Generation](https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop) (Shuyin Ouyang et al., 2023, 396 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3697010)
9. [Optimizing Large Language Model Hyperparameters for Code Generation](https://consensus.app/papers/details/1931ddef65675557aed51a772784dfb5/?utm_source=claude_desktop) (Chetan Arora et al., 2024, 35 citations, ArXiv, DOI: 10.48550/arxiv.2408.10577)
10. [Analyzing the Instability of Large Language Models in Automated Bug Injection and Correction](https://consensus.app/papers/details/0abafb37cc89570882ed08305b21e797/?utm_source=claude_desktop) (M. Er et al., 2025, 1 citations, ArXiv, DOI: 10.48550/arxiv.2509.06429)
11. [Quantifying non deterministic drift in large language models](https://consensus.app/papers/details/15bf1da34ca75228846d3594365e3fef/?utm_source=claude_desktop) (Claire Nicholson, 2026, 1 citations, ArXiv, DOI: 10.48550/arxiv.2601.19934)
12. [Evaluating Large Language Models Trained on Code](https://consensus.app/papers/details/ca89a9f31e815caeaf4824ec82d77399/?utm_source=claude_desktop) (Mark Chen et al., 2021, 12390 citations, ArXiv, DOI: 10.48550/arxiv.2107.03374)
13. [Exploring the Impact of Temperature on Large Language Models:Hot or Cold?](https://consensus.app/papers/details/51ee1f8c7f3f5438a11078238d9f1de2/?utm_source=claude_desktop) (Lujun Li et al., 2025, 91 citations, ArXiv, DOI: 10.48550/arxiv.2506.07295)
14. [Tokenization counts: the impact of tokenization on arithmetic in frontier LLMs](https://consensus.app/papers/details/e3d536258ce5551285e16ac247a46ab4/?utm_source=claude_desktop) (Aaditya K. Singh et al., 2024, 139 citations, ArXiv, DOI: 10.48550/arxiv.2402.14903)
15. [Broken Tokens? Your Language Model can Secretly Handle Non-Canonical Tokenizations](https://consensus.app/papers/details/69253cf5528d590d97b91996b4676024/?utm_source=claude_desktop) (Brian Siyuan Zheng et al., 2025, 20 citations, ArXiv, DOI: 10.48550/arxiv.2506.19004)
16. [LLM The Genius Paradox: A Linguistic and Math Expert's Struggle with Simple Word-based Counting Problems](https://consensus.app/papers/details/1fa557ec2df55d9f9ab1d1c97666b40d/?utm_source=claude_desktop) (Nan Xu et al., 2025, 45 citations, DOI: 10.18653/v1/2025.naacl-long.172)
17. [CharBench: Evaluating the Role of Tokenization in Character-Level Tasks](https://consensus.app/papers/details/6c940ba3019253a4b7cfe0986a6916ec/?utm_source=claude_desktop) (Omri Uzan et al., 2025, 9 citations, DOI: 10.48550/arxiv.2508.02591)
18. [When Do Large Language Models (LLMs) Struggle to Count Letters?](https://consensus.app/papers/details/eb482ebd627f53bc9168e5259491be4f/?utm_source=claude_desktop) (Tairan Fu et al., 2026, 2 citations, ACM Transactions on Intelligent Systems and Technology, DOI: 10.1145/3818606)
19. [We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs](https://consensus.app/papers/details/8c6abe5c84b35eb795047f53c1ab6b38/?utm_source=claude_desktop) (Joseph Spracklen et al., 2024, 137 citations, ArXiv, DOI: 10.48550/arxiv.2406.10279)
20. [The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort](https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop) (A. Churilov, 2026, 1 citations, ArXiv, DOI: 10.48550/arxiv.2605.17062)
21. [Importing Phantoms: Measuring LLM Package Hallucination Vulnerabilities](https://consensus.app/papers/details/183ca5a0d1445ac0ad9ac1081d1330ad/?utm_source=claude_desktop) (Arjun Krishna et al., 2025, 25 citations, ArXiv, DOI: 10.48550/arxiv.2501.19012)
22. [Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis](https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop) (Zhe Huang et al., 2026, 0 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3830237)
23. [Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code](https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop) (Albérick Euraste Djiré et al., 2026, 1 citations, Proceedings of the 41st IEEE/ACM International Conference on Automated Software Engineering, DOI: 10.1145/3832783.3837555)
24. [Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs](https://consensus.app/papers/details/30ea5a0cb6b8541ba175a690c7ee2cba/?utm_source=claude_desktop) (Miao Xiong et al., 2023, 1319 citations, ArXiv, DOI: 10.48550/arxiv.2306.13063)
25. [Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback](https://consensus.app/papers/details/2291ace7a4c85663a0c794a75e4de0f2/?utm_source=claude_desktop) (Katherine Tian et al., 2023, 1047 citations, ArXiv, DOI: 10.48550/arxiv.2305.14975)
26. [Across generations, sizes, and types, large language models poorly report self-confidence in gastroenterology clinical reasoning tasks](https://consensus.app/papers/details/66ddb2e8948d5fe2bcdf09070181be91/?utm_source=claude_desktop) (Nariman Naderi et al., 2025, 6 citations, npj Gut and Liver, DOI: 10.1038/s44355-026-00053-3)
27. [Benchmarking the Confidence of Large Language Models in Answering Clinical Questions: Cross-Sectional Evaluation Study](https://consensus.app/papers/details/9323b11e06775363bf49e350f66c9eaa/?utm_source=claude_desktop) (Mahmud Omar et al., 2025, 61 citations, JMIR Medical Informatics, DOI: 10.2196/66917)
28. [What large language models know and what people think they know](https://consensus.app/papers/details/41b1e8be75465093bfe3a2625f4b1f21/?utm_source=claude_desktop) (M. Steyvers et al., 2024, 305 citations, Nature Machine Intelligence, DOI: 10.1038/s42256-024-00976-7)
29. [How is ChatGPT's behavior changing over time?](https://consensus.app/papers/details/c4ac27a800ba5a8ba7e5f908200cafa1/?utm_source=claude_desktop) (Lingjiao Chen et al., 2023, 795 citations, ArXiv, DOI: 10.48550/arxiv.2307.09009)
30. [GPT-4 Performance, Nondeterminism, and Drift in Genetic Literature Review](https://consensus.app/papers/details/2b2d1fffe32e5e99bd1225cc9d5c1cd1/?utm_source=claude_desktop) (Samuel J. Aronson et al., 2024, 17 citations, NEJM AI, DOI: 10.1056/aics2400245)
31. [Human-anchored longitudinal comparison of generative AI with a bias-calibrated LLM-as-judge](https://consensus.app/papers/details/f6c4e41e5ee9597aa9bfdc0ef5666eba/?utm_source=claude_desktop) (Thomas Wiese, 2026, 3 citations, PLOS One, DOI: 10.1371/journal.pone.0339920)
32. [Robustness Over Time: Understanding Adversarial Examples' Effectiveness on Longitudinal Versions of Large Language Models](https://consensus.app/papers/details/e6533c120adc53938a130aa61c2568e9/?utm_source=claude_desktop) (Yugeng Liu et al., 2023, 16 citations, IEEE Transactions on Information Forensics and Security, DOI: 10.1109/tifs.2026.3672386)
33. [Large Language Models Cannot Self-Correct Reasoning Yet](https://consensus.app/papers/details/e19149170b405243be5a7e06c07b93e1/?utm_source=claude_desktop) (Jie Huang et al., 2023, 1385 citations, ArXiv, DOI: 10.48550/arxiv.2310.01798)
34. [When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs](https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop) (Ryo Kamoi et al., 2024, 405 citations, Transactions of the Association for Computational Linguistics, DOI: 10.1162/tacl_a_00713)
35. [On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks](https://consensus.app/papers/details/3f3683f6f26453829dab5d92358b3b6d/?utm_source=claude_desktop) (Kaya Stechly et al., 2024, 182 citations, ArXiv, DOI: 10.48550/arxiv.2402.08115)
36. [Teaching Large Language Models to Self-Debug](https://consensus.app/papers/details/7cfefb6d86e553ae8a92e0881d16891a/?utm_source=claude_desktop) (Xin-Yun Chen et al., 2023, 1469 citations, ArXiv, DOI: 10.48550/arxiv.2304.05128)
37. [The Counterfeit Conundrum: Can Code Language Models Grasp the Nuances of Their Incorrect Generations?](https://consensus.app/papers/details/ba08ca2da4d251089441622cd5589da6/?utm_source=claude_desktop) (Alex Gu et al., 2024, 32 citations, DOI: 10.48550/arxiv.2402.19475)
38. [Towards Understanding Sycophancy in Language Models](https://consensus.app/papers/details/3f50862ce73d5157ab922aabf6f38afa/?utm_source=claude_desktop) (Mrinank Sharma et al., 2023, 1546 citations, ArXiv, DOI: 10.48550/arxiv.2310.13548)
39. [Simple synthetic data reduces sycophancy in large language models](https://consensus.app/papers/details/81d9bf13f4c45003810e2e4fb8aa089a/?utm_source=claude_desktop) (Jerry W. Wei et al., 2023, 212 citations, ArXiv, DOI: 10.48550/arxiv.2308.03958)
40. [Measuring Sycophancy of Language Models in Multi-turn Dialogues](https://consensus.app/papers/details/a00358bae6d256728aacd8359cfa0fb1/?utm_source=claude_desktop) (Jiseung Hong et al., 2025, 153 citations, DOI: 10.18653/v1/2025.findings-emnlp.121)
41. [Challenging the Evaluator: LLM Sycophancy Under User Rebuttal](https://consensus.app/papers/details/91a9be544bcc581b8ac382cb4f32567e/?utm_source=claude_desktop) (Sungwon Kim et al., 2025, 33 citations, DOI: 10.48550/arxiv.2509.16533)
42. [Embers of autoregression show how large language models are shaped by the problem they are trained to solve](https://consensus.app/papers/details/ac8810406a1d56d29ec9bc73a85a0520/?utm_source=claude_desktop) (R. Thomas McCoy et al., 2024, 204 citations, Proceedings of the National Academy of Sciences of the United States of America, DOI: 10.1073/pnas.2322420121)
