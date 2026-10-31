# Evaluating LLM Output: Practice Evidence

- **Area:** `llm_evaluation`
- **Banks:** `domain/src/llm_evaluation_questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-10-31

This area was opened on 2026-10-31 by QUIZ-313, for the Evaluating LLM Output
branch of the AI-Assisted Developer track (E24). It covers four subjects: eval
sets, a model used as a judge, testing nondeterministic output, and benchmark
contamination.

**What this ledger leaves to other ledgers (ADR 0003).**

- `prompting` owns how prompt wording and format change model output
  (`prompting-13` to `-18`). This ledger grades what happens to an evaluation,
  not to a prompt. `-35` is about answer-choice order and scoring method, which
  `prompting` does not grade.
- `software_testing` owns flaky tests, their root causes and test oracles in
  conventional code. Claims here are about the output of a model, and about an
  evaluation built on that output.

**Definitional facts stay out.** What temperature is, or what pass@k counts, is
not an empirical claim. The ledger holds what happens when a team measures a
model.

**Every claim names the model generation it was measured on**, in the claim or
in the boundary. The subject moves: a judge bias measured on GPT-4 in 2023 is
not the same bias in a 2026 judge, and `-06` and `-07` say exactly that.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| llm_evaluation-01 | A strong LLM judge matches human-to-human agreement on open-ended chat preference | contested | GPT-4 in 2023 reached over 80 percent agreement, equal to inter-human agreement, on MT-Bench and Chatbot Arena. In a cleaner 2024 setup with 13 judges, even the best stayed well behind inter-human agreement and differed by up to 5 points. In 2026, the best of Claude-4.1-Opus, Gemini-2.5-Pro and GPT-5 matched clinicians on 4 of 11 criteria. The task and the criterion decide | [1][2][18] | — |
| llm_evaluation-02 | How well an LLM judge agrees with humans varies sharply with the task, the property judged and the expertise of the human raters, so a judge validated on one task says little about another | strong | 11 open and proprietary 2024 models over 20 datasets. 2026 frontier models (GPT-5.2, Claude Opus 4.5, Gemini 3 Pro) held rank agreement above 0.6 on structured physics questions and near zero on essays. Judge rankings shifted by up to 14 positions across benchmarks through April 2026 | [3][28][5] | `senior.ts#2:key` |
| llm_evaluation-03 | Percent agreement overstates a judge: chance-corrected Cohen's kappa ran 33 to 41 points below exact-match agreement on MT-Bench, and judges with high percent agreement still assigned very different scores | moderate | 21 judges from nine providers through the April 2026 frontier, and 13 judges in 2024 | [5][2] | `senior.ts#1:key` |
| llm_evaluation-04 | Position bias in LLM judges is systematic rather than random, and it grows as the two candidates get closer in quality | strong | 15 judges, over 150,000 instances, 2024. First reported for GPT-4 in 2023. Two production judges in 2026 kept position bias above 0.10 with test-retest reliability above 0.95 | [1][4][5] | `junior.ts#5:key` |
| llm_evaluation-05 | LLM judges score their own outputs, and outputs of their own model family, higher than an independent judge does | moderate | GPT-4o and Claude 3.5 Sonnet among nine judges, over 5,000 pairs with expert labels, 2025. 15 models in 2023 showed egocentric bias | [6][7] | `junior.ts#4:key` |
| llm_evaluation-06 | LLM judges prefer longer answers at comparable quality, and controlling for length raised AlpacaEval's Spearman correlation with Chatbot Arena from 0.94 to 0.98 | moderate | GPT-4-era judges, 2023 to 2024. Later judges differ, see `-07` | [8][9] | `junior.ts#3:key` |
| llm_evaluation-07 | Verbosity bias is model-specific in 2025 and 2026 judges: some families prefer longer answers, one prefers concise ones, and a 21-judge audit measured it as small under a single pairwise rubric | moderate | Gemini 2.5 Pro, Gemini 2.5 Flash and Llama preferred longer answers, Claude preferred concise ones and GPT-4o was neutral. It bounds `-06` rather than contradicting it | [10][5] | `mid.ts#8:key` |
| llm_evaluation-08 | Style bias, for example a preference for markdown over plain prose, is larger than position bias in 2025 and 2026 judges, and a small amount of biased data can teach a reward model a format preference | moderate | Style bias 0.10 to 0.76 against position bias of at most 0.04 across five judges, 2026. Lists, bold text and emojis in GPT-4 and RewardBench models, 2024 | [10][11] | `mid.ts#9:key` |
| llm_evaluation-09 | Without a reference answer, a judge agrees with experts mainly on questions it can answer itself, and supplying an expert reference largely closes the gap | moderate | Finance questions with 1,200 expert-graded responses, 2025 models. Adding a reference flipped up to 85 percent of correct or incorrect verdicts in three languages, 2026 | [12][13] | `junior.ts#8:key` |
| llm_evaluation-10 | LLM judges are lenient: they accept valid outputs at a high rate and reject invalid ones poorly, with a 96 percent true positive rate against a true negative rate under 25 percent on code feedback | strong | 14 judges on 366 Python programs, 2025. Over-crediting without a reference, 2026. Leniency across 13 judges, 2024 | [16][13][2] | `junior.ts#6:key` |
| llm_evaluation-11 | On hard response pairs where correctness rather than preference decides, strong 2024 judges such as GPT-4o score only slightly above random | moderate | Knowledge, reasoning, math and coding pairs. The best code judge, GPT-4-turbo, still often misjudged whether Java and Python methods were correct | [14][15] | `senior.ts#3:key` |
| llm_evaluation-12 | A model optimized against a reference-free judge raises the judge's pass rate without raising accuracy, and a judge that solves the problem before it reads the candidate almost stops accepting wrong answers | moderate | Qwen3 policies on GSM8K moved the pass rate from 0.72 to 0.94 while true accuracy stayed at 0.20. Committing an answer first cut the false-positive rate from 0.719 to 0.012, 2026. Models also exploit judge format biases on AlpacaEval and Chatbot Arena, 2024 | [17][11] | `senior.ts#4:key`, `staff.ts#9:key` |
| llm_evaluation-13 | An ensemble of judges does not remove shared judge bias | moderate | A strict three-judge ensemble across Qwen, Llama and Gemma still accepted 55 percent of hacked answers, 2026. Majority voting over 14 judges did not fix leniency, 2025. A jury of 2026 frontier judges matched clinicians on one more criterion of 11 | [17][16][18] | `mid.ts#7:key` |
| llm_evaluation-14 | A cheaper mid-tier judge with the right debiasing can match a frontier judge: debiased Gemini 2.5 Flash reached 71.0 percent agreement against 69.5 percent for Claude Sonnet 4, at about one fifteenth of the cost | moderate | One 2026 study of nine debiasing strategies, five judges and three benchmarks | [10] | `staff.ts#3:key` |
| llm_evaluation-15 | For code translation and generation, judges that output a score directly correlate with human scores far better than lexical metrics: Pearson 81.32 against 34.23 for ChrF++ on code translation | moderate | Seven judge methods on three 2024 software engineering datasets. Lexical answer matching correlated poorly with humans across 36 models and 15 tasks, 2026 | [19][20] | `mid.ts#5:key` |
| llm_evaluation-16 | Disagreement across repeated judge runs flags wrong grades, so routing only low-agreement items to humans keeps human-level accuracy with far less human work | moderate | 20 runs per answer with gpt-4.1-nano, gpt-5-nano and gpt-oss-20b cut manual grading by 40 to 90 percent, 2026. Selective evaluation with confidence escalation guaranteed over 80 percent human agreement using Mistral-7B, 2024 | [21][22] | `senior.ts#5:key` |
| llm_evaluation-17 | Statistics run on raw judge scores inflate false positives, the risk peaks when human-judge agreement looks almost perfect, and a small human-labeled calibration set corrects the bias | moderate | Monte Carlo simulation plus a real judge, 2026. A plug-in correction from judge sensitivity and specificity, 2025 | [23][24] | `staff.ts#2:key` |
| llm_evaluation-18 | Clear evaluation criteria matter more to judge reliability than chain-of-thought reasoning in the judge | contested | With clear criteria, chain of thought added minimal reliability on BIGGENBench in 2025 open models. Chain of thought was the best approach for grading hard math edge cases, at 97 percent, in 2025. Whether the criteria are clear is the boundary | [25][27] | — |
| llm_evaluation-19 | Lower judge temperature buys consistency rather than accuracy: sampled judging aligned better with humans than greedy judging, and higher temperature exposed uncertainty that greedy decoding hid | moderate | 2025 open models on BIGGENBench and EvalBiasBench. A 2026 study across judge models, prompting strategies and evaluation paradigms | [25][26] | `senior.ts#10:key` |
| llm_evaluation-20 | Setting temperature to zero does not make LLM output deterministic | strong | ChatGPT on 829 code problems, 2023. Five models across eight tasks, 2024. GPT-4o, Claude 3.5 Sonnet and Llama 3.2 on code review, 2025. Four frontier judges on one cloud platform, 2026 | [29][30][38][34] | `junior.ts#1:key` |
| llm_evaluation-21 | Under settings configured to be deterministic, accuracy varied by up to 15 percent across ten runs, with a gap of up to 70 percent between the best and worst possible runs | moderate | Five 2024 models, eight tasks, zero-shot and few-shot | [30] | `mid.ts#2:key` |
| llm_evaluation-22 | Part of the variation comes from the serving stack rather than the sampler: GPU count, GPU type and batch size moved a reasoning model's accuracy by up to 9 percent under greedy decoding | moderate | DeepSeek-R1-Distill-Qwen-7B in bfloat16, 2025. Reasoning models are hit hardest, because an early rounding difference cascades through a long chain of thought. Silent model updates and expert routing add sources on proprietary APIs, 2026 | [31][32] | `senior.ts#6:key` |
| llm_evaluation-23 | A temperature-zero judge pinned to one model version still flips verdicts, on about 5 percent of items on average and about 40 percent of close-call items | moderate | Four frontier judges on Arena-Hard, AlpacaEval 2 and MT-Bench, 2026. One or two of 7 borderline safety items stayed non-reproducible under forced greedy decoding, and Claude Opus 4.7 and 4.8 no longer accept a temperature setting | [34][33] | `mid.ts#1:key` |
| llm_evaluation-24 | A single-run pass rate overstates how often a model succeeds without retries, by up to 17.8 points, and the gap can reverse rankings between close models | moderate | 16 models from five providers, 100 LeetCode-style problems, five runs each, 2026 | [35] | `junior.ts#2:key` |
| llm_evaluation-25 | Accuracy and consistency come apart: a model can hold stable accuracy while run-to-run agreement collapses, and repeatability does not correlate with accuracy | moderate | GPT-4.1-mini over 18,000 runs across nine temperatures, 2026. Medical reasoning on standardized and real cases, 2025 | [36][37] | `junior.ts#9:key`, `staff.ts#10:key` |
| llm_evaluation-26 | Benchmark contamination is widespread in popular models and grows over time | strong | 1 to 45 percent contamination across six QA benchmarks for over 15 models, 2023. High contamination in Mistral, Llama, Yi and the top three Open LLM Leaderboard models, 2024. 8 to 18 percent of HumanEval found in RedPajama and StarCoder data | [40][46][42] | `junior.ts#7:key` |
| llm_evaluation-27 | Contamination does not inflate every benchmark equally: accuracy rose up to 14 percent on contaminated C-Eval and barely moved on contaminated MMLU | moderate | 15 models, 2023. On a fresh GSM8K-style set, several families dropped up to 8 percent while frontier models showed minimal overfitting, 2024 | [40][41] | `mid.ts#4:key` |
| llm_evaluation-28 | Larger models gain more from contamination: inflation was 2.5 times larger for an 8B model than for a 1B model, up to 30 BLEU points | moderate | Controlled contamination in machine translation, 2025. Larger models also gained more on contaminated sets in 2023 | [45][40] | `staff.ts#4:key` |
| llm_evaluation-29 | String-matching decontamination misses paraphrased and translated test items, and a 13B model trained on rephrased test data matched GPT-4 | strong | n-gram decontamination failed on MMLU, GSM8K and HumanEval, 2023. Translated test sets evaded overlap detection, 2024. GPT-2 models pre-trained from scratch showed n-gram definitions are inadequate, 2024 | [42][47][48] | `mid.ts#3:key` |
| llm_evaluation-30 | Commercial models can reconstruct masked benchmark content: GPT-4 guessed a hidden wrong option on MMLU with 57 percent exact match | moderate | ChatGPT 52 and GPT-4 57 percent, 2023. ChatGPT on HumanEval, 2024 | [39][49] | `senior.ts#7:key` |
| llm_evaluation-31 | Evolving a coding benchmark into new problems cut 51 models' scores by 39.4 percent on average and reordered their rankings | moderate | HumanEval-derived problems, 2024 models. It mixes contamination with overfitting to the problem style, so it does not isolate memorization | [44] | `senior.ts#8:key` |
| llm_evaluation-32 | Contamination inflates absolute scores but rarely reorders a leaderboard | contested | Across 47 public models and four benchmarks, the rank correlation between standard and paraphrase-controlled leaderboards was 0.997, with 3 of 188 cases of differential contamination, 2026. Evolved benchmarks do reorder rankings, 2024. Uniform against differential contamination is the boundary | [43][44] | — |
| llm_evaluation-33 | CLT-based error bars on an eval of fewer than a few hundred items are usually too narrow | moderate | Position paper with simulations, 2025. Monte Carlo study of evals under 100 items, which also warns against bootstrap intervals, 2026 | [50][23] | `senior.ts#9:key` |
| llm_evaluation-34 | Many reported gaps between adjacent models are noise: 3 of 8 adjacent MMLU gaps were not significant after correction, and one fifth to three quarters of adjacent judge-leaderboard positions were indistinguishable | moderate | Nine models on MMLU, 2026. Four frontier judges, 2026 | [51][34] | `staff.ts#1:key` |
| llm_evaluation-35 | Small benchmark perturbations, such as a change of answer-choice order or answer-selection method, move a model up to 8 places on an MMLU leaderboard | moderate | 2024 open models. Prompt wording sensitivity is owned by `prompting`, see the header | [52] | `mid.ts#6:key` |
| llm_evaluation-36 | Benchmark items are not a random sample of any one use case: correlations among items change model rankings, and arena prompts skew toward some topics | moderate | Major benchmarks, 2024. LMArena data, 2026 | [53][60] | `staff.ts#5:key` |
| llm_evaluation-37 | General benchmark scores predict downstream performance only for a narrow set of tasks | moderate | 23 models from six families, four commonsense benchmarks and eight downstream tasks, with leave-one-family-out validation, 2026 | [54] | `junior.ts#10:key` |
| llm_evaluation-38 | Teams that build LLM products evaluate largely by informal reading of outputs, and they struggle to turn evaluation results into concrete changes | moderate | 19 practitioner interviews, 2026. Formative interviews found developers spending large effort on reading outputs by hand, 2023 | [55][56] | `staff.ts#8:key` |
| llm_evaluation-39 | Tests in open-source LLM agent applications are mostly narrow unit tests with heavy mocking and shallow assertions | moderate | 2,572 test methods from 240 modules plus 10 practitioner interviews, 2026 | [57] | `mid.ts#10:key` |
| llm_evaluation-40 | Evaluations rarely use real deployment data: 5 percent of 519 health care LLM evaluations used real patient data, and 95.4 percent measured accuracy alone | moderate | GPT-3.5 and GPT-4-era studies from 2022 to 2024. One domain, which is the boundary | [58] | `staff.ts#6:key` |
| llm_evaluation-41 | Predicting a full benchmark score from a random subset plus a regression beats most careful subset-selection methods, and every method fails on a new model stronger than those it has seen | moderate | 11 methods across 19 benchmarks, 2025 | [59] | `staff.ts#7:key` |
| llm_evaluation-42 | Setting temperature to zero makes a model's output, or a judge's verdict, reproducible | folklore | Searched for and contradicted. Two 2026 studies name it as the working assumption of evaluation harnesses and then measure flips under it. It has been measured false since 2023 | [33][34][29] | `junior.ts#1:distractor`, `mid.ts#1:distractor` |
| llm_evaluation-43 | High percent agreement with human labels validates a judge for decisions | folklore | Searched for and contradicted. A 2026 audit documents exact-match agreement as the common validation practice and measures its deflation. False-positive risk peaks at almost perfect agreement | [5][23] | `senior.ts#1:distractor`, `staff.ts#2:distractor` |
| llm_evaluation-44 | An n-gram overlap check is enough to decontaminate a benchmark | folklore | Searched for and contradicted. It is documented as the usual decontamination method, and paraphrase and translation both evade it | [42][47] | `mid.ts#3:distractor` |
| llm_evaluation-45 | A higher leaderboard rank means a better model for your task | folklore | Searched for and contradicted. Rankings are documented as taken at face value, and they move with answer-choice order and predict downstream work for few tasks | [52][54] | `junior.ts#10:distractor` |
| llm_evaluation-46 | A judge can grade correctness reliably without a reference answer | folklore | Searched for and contradicted. It is the premise of reference-free and self-rewarding pipelines, and judges without a reference are reliable mainly where they could answer the question themselves | [17][12][13] | `junior.ts#8:distractor`, `senior.ts#4:distractor` |
| llm_evaluation-47 | Several judges voting cancel out the bias of each judge | folklore | Searched for and contradicted. Majority voting and juries were proposed as mitigations and measured short in three independent studies | [16][17][18] | `mid.ts#7:distractor`, `staff.ts#9:distractor` |
| llm_evaluation-48 | One passing run shows that the model handles the task | folklore | Searched for and contradicted. A single accurate run does not guarantee a reproducible one, and single-run pass rates overstate retry-free success | [35][36] | `junior.ts#2:distractor` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-10-31 | L1 | 4 | QUIZ-313 landscape: 41 claims across judges, nondeterminism, contamination and eval practice |
| 2 | 2026-10-31 | L2 | 4 | QUIZ-313 graded pass aimed at practitioner belief: every claim graded, 7 folklore rows, 6 strong, 32 moderate, 3 contested |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `LLM-as-a-judge agreement with human evaluation biases empirical study`
- `benchmark data contamination large language models evaluation inflated performance`
- `nondeterminism of LLM output temperature zero repeated runs variance evaluation reproducibility`
- `evaluating LLM applications in practice eval sets practitioners challenges interview study`
- `LLM judge verbosity bias longer answers rated higher length-controlled evaluation`
- `statistical significance LLM evaluation small sample confidence intervals benchmark differences not significant`
- `practitioner belief benchmark leaderboard scores predict real-world LLM application performance not supported`
- `LLM judge accuracy on hard questions it cannot solve itself reference answer grading correctness`

## Open gaps

**Both passes ran on one day, in one session.** Pass 1 enumerated and pass 2
graded, each logged as its own row. The grades rest on two queries per subject,
so an L3 pass must look for boundaries before the bank grows.

**Eval-set construction is the thinnest subject.** The claims here describe how
teams evaluate (`-38`, `-39`) and what goes wrong with a benchmark (`-35` to
`-41`). Nothing graded says how large a task-specific eval set must be, how to
sample it from production traffic, or whether error analysis on a few dozen
items beats a larger automated set. Query those directly.

**Three claims are contested and none is keyed.** `-01`, `-18` and `-32` each
rest on two or three studies that disagree, and the boundary that decides them
is named in the row. An L3 pass that settles a boundary can split each row into
two keyable claims.

**Single-study claims.** `-14`, `-21`, `-24`, `-31`, `-35`, `-37`, `-39`, `-40`
and `-41` each rest on one study. They are graded `moderate` on sample size, and
each wants a second source.

**What no claim here can reach.** Anything about one current model release. A
judge bias measured on one model version is evidence about that version only.
The ledger keeps claims that recur across generations, and names the generation
on every row so a reader can see when a claim is stale.

**Unreached:** agent evaluation over long trajectories, safety and red-team
evaluation, and evaluation of retrieval quality. `context_retrieval` and
`ai_security` are the likely owners of the last two, so check those ledgers
before a pass here grades them.

## Sources

1. [Judging LLM-as-a-judge with MT-Bench and Chatbot Arena](https://consensus.app/papers/details/ed80596b4bf35f5a96257cc63c9825b2/?utm_source=claude_desktop) (Lian-Min Zheng et al., 2023, 12528 citations, ArXiv, DOI: 10.52202/075280-2020)
2. [Judging the Judges: Evaluating Alignment and Vulnerabilities in LLMs-as-Judges](https://consensus.app/papers/details/7533163f559958748e0ad6829022e50f/?utm_source=claude_desktop) (Aman Singh Thakur et al., 2024, 297 citations, ArXiv, DOI: 10.48550/arxiv.2406.12624)
3. [LLMs instead of Human Judges? A Large Scale Empirical Study across 20 NLP Evaluation Tasks](https://consensus.app/papers/details/3503cb8f2909577d9f185a864dec42d2/?utm_source=claude_desktop) (Anna Bavaresco et al., 2024, 382 citations, DOI: 10.48550/arxiv.2406.18403)
4. [Judging the Judges: A Systematic Study of Position Bias in LLM-as-a-Judge](https://consensus.app/papers/details/3be88f1fe8ba5fceb95543b3f72debc1/?utm_source=claude_desktop) (Lin Shi et al., 2024, 356 citations, DOI: 10.18653/v1/2025.ijcnlp-long.18)
5. [Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias](https://consensus.app/papers/details/c1e804dd3c1d5f39bab35205905f683f/?utm_source=claude_desktop) (Justin D. Norman et al., 2026, 36 citations, ArXiv, DOI: 10.48550/arxiv.2606.19544)
6. [Play Favorites: A Statistical Method to Measure Self-Bias in LLM-as-a-Judge](https://consensus.app/papers/details/3588300a76bb5000ba36f65a1c3b32ab/?utm_source=claude_desktop) (Evangelia Spiliopoulou et al., 2025, 50 citations, ArXiv, DOI: 10.48550/arxiv.2508.06709)
7. [Benchmarking Cognitive Biases in Large Language Models as Evaluators](https://consensus.app/papers/details/711ff7858d945f6cbc365e33c2148cc0/?utm_source=claude_desktop) (Ryan Koo et al., 2023, 220 citations, ArXiv, DOI: 10.48550/arxiv.2309.17012)
8. [Length-Controlled AlpacaEval: A Simple Way to Debias Automatic Evaluators](https://consensus.app/papers/details/be94b487e70c586ea3d10ecf56665193/?utm_source=claude_desktop) (Yann Dubois et al., 2024, 1042 citations, ArXiv, DOI: 10.48550/arxiv.2404.04475)
9. [Verbosity Bias in Preference Labeling by Large Language Models](https://consensus.app/papers/details/9fb4c40195185be3ab65300d62812704/?utm_source=claude_desktop) (Keita Saito et al., 2023, 102 citations, ArXiv, DOI: 10.48550/arxiv.2310.10076)
10. [Judging the Judges: A Systematic Evaluation of Bias Mitigation Strategies in LLM-as-a-Judge Pipelines](https://consensus.app/papers/details/dc7ae679d60855b79cda07b3cb024b17/?utm_source=claude_desktop) (Sadman Kabir Soumik, 2026, 7 citations, Trans. Mach. Learn. Res., DOI: 10.48550/arxiv.2604.23178)
11. [From Lists to Emojis: How Format Bias Affects Model Alignment](https://consensus.app/papers/details/61b06e4418e759c9a695187448c2a317/?utm_source=claude_desktop) (Xuan-Chang Zhang et al., 2024, 54 citations, ArXiv, DOI: 10.48550/arxiv.2409.11704)
12. [No Free Labels: Limitations of LLM-as-a-Judge Without Human Grounding](https://consensus.app/papers/details/a3f804ea05ed5555afe12de926f94891/?utm_source=claude_desktop) (Michael Krumdick et al., 2025, 70 citations, ArXiv, DOI: 10.48550/arxiv.2503.05061)
13. [LLM Judges Can Be Too Generous When There Is No Reference Answer](https://consensus.app/papers/details/41276798883254f0a68dd9d04788dcd0/?utm_source=claude_desktop) (Chalamalasetti Kranti et al., 2026, 4 citations, ArXiv, DOI: 10.48550/arxiv.2607.12885)
14. [JudgeBench: A Benchmark for Evaluating LLM-based Judges](https://consensus.app/papers/details/f5d702656f8c59849536f9569e2d81df/?utm_source=claude_desktop) (Sijun Tan et al., 2024, 412 citations, ArXiv, DOI: 10.48550/arxiv.2410.12784)
15. [On the Effectiveness of LLM-as-a-Judge for Code Generation and Summarization](https://consensus.app/papers/details/b2354bf22eef5b10bdf0eb1f8cb35ffd/?utm_source=claude_desktop) (Giuseppe Crupi et al., 2025, 66 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2025.3586082)
16. [Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations](https://consensus.app/papers/details/d89fad3473a05c2392091f5bfde5be78/?utm_source=claude_desktop) (Suryaansh Jain et al., 2025, 22 citations, ArXiv, DOI: 10.48550/arxiv.2510.11822)
17. [More Convincing, Not More Correct: Self-Play Reward Hacking of Reference-Free LLM Judges](https://consensus.app/papers/details/88f25f942fc65f46af6ebec8a596c91a/?utm_source=claude_desktop) (Chen-Yu Zhou, 2026, 11 citations, ArXiv, DOI: 10.48550/arxiv.2607.05904)
18. [Human evaluators vs. LLM-as-a-Judge: toward scalable evaluation of GenAI in global health.](https://consensus.app/papers/details/407473c8f5a955ea87a21aa4690d157a/?utm_source=claude_desktop) (G. Williams et al., 2026, 6 citations, NPJ digital medicine, DOI: 10.1038/s41746-026-02992-w)
19. [Can LLMs Replace Human Evaluators? An Empirical Study of LLM-as-a-Judge in Software Engineering](https://consensus.app/papers/details/aff14473825a5b14a5320d5a44fbe6a8/?utm_source=claude_desktop) (Rui-Qi Wang et al., 2025, 168 citations, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3728963)
20. [BERT-as-a-Judge: A Robust Alternative to Lexical Methods for Efficient Reference-Based LLM Evaluation](https://consensus.app/papers/details/c9974471bb5358bcb3f48ffdeced4894/?utm_source=claude_desktop) (Hippolyte Gisserot-Boukhlef et al., 2026, 4 citations, ArXiv, DOI: 10.48550/arxiv.2604.09497)
21. [Towards Reliable LLM Grading Through Self-Consistency and Selective Human Review: Higher Accuracy, Less Work](https://consensus.app/papers/details/8546878d94e45428a1cedbdcb4a5e32c/?utm_source=claude_desktop) (Luke Korthals et al., 2026, 6 citations, Mach. Learn. Knowl. Extr., DOI: 10.3390/make8030074)
22. [Trust or Escalate: LLM Judges with Provable Guarantees for Human Agreement](https://consensus.app/papers/details/05cb97103b53588bb9a47fd9fe66d275/?utm_source=claude_desktop) (Jaehun Jung et al., 2024, 132 citations, ArXiv, DOI: 10.48550/arxiv.2407.18370)
23. [How to Run Statistics over LLM Judges and Trust the Results: Calibrated Inference for Small-Sample AI Evaluation with evalstats](https://consensus.app/papers/details/f02e238d31e25c01b9ede08d76cb8c17/?utm_source=claude_desktop) (Ian Arawjo, 2026, 0 citations, DOI: 10.48550/arxiv.2609.35815)
24. [How to Correctly Report LLM-as-a-Judge Evaluations](https://consensus.app/papers/details/2c683f358b3e5a22b9826c33eab6cebd/?utm_source=claude_desktop) (Chung-Pa Lee et al., 2025, 35 citations, ArXiv, DOI: 10.48550/arxiv.2511.21140)
25. [An Empirical Study of LLM-as-a-Judge: How Design Choices Impact Evaluation Reliability](https://consensus.app/papers/details/d4a91c8e14c954cd8e02c17b50c825d3/?utm_source=claude_desktop) (Yusuke Yamauchi et al., 2025, 34 citations, ArXiv, DOI: 10.48550/arxiv.2506.13639)
26. [The Necessity of Setting Temperature in LLM-as-a-Judge](https://consensus.app/papers/details/135e029ec244523a828b2e1164a07e5a/?utm_source=claude_desktop) (Lujun Li et al., 2026, 7 citations, ArXiv, DOI: 10.48550/arxiv.2603.28304)
27. [Learning to Love LLMs for Answer Interpretation: Chain-of-Thought Prompting and the AMMORE Dataset](https://consensus.app/papers/details/7a962c0a7f28527b9cc57012d95b2729/?utm_source=claude_desktop) (Owen Henkel et al., 2025, 7 citations, J. Learn. Anal., DOI: 10.18608/jla.2025.8621)
28. [LLM-as-a-judge validity is strongly task-dependent across physics assessment formats](https://consensus.app/papers/details/ee78b558f3b55f0e8fda9e165674ae96/?utm_source=claude_desktop) (Will Yeadon et al., 2026, 2 citations, DOI: 10.48550/arxiv.2603.14732)
29. [An Empirical Study of the Non-Determinism of ChatGPT in Code Generation](https://consensus.app/papers/details/d09a3238feb8585cbb09c3ae473ca930/?utm_source=claude_desktop) (Shuyin Ouyang et al., 2023, 396 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3697010)
30. [Non-Determinism of"Deterministic"LLM Settings](https://consensus.app/papers/details/7b6e3d3dd6b65968ab444fbac7331574/?utm_source=claude_desktop) (B. Atil et al., 2024, 156 citations, DOI: 10.48550/arxiv.2408.04667)
31. [Understanding and Mitigating Numerical Sources of Nondeterminism in LLM Inference](https://consensus.app/papers/details/f574dd750a5d56f28ccefb1227591748/?utm_source=claude_desktop) (Jiayi Yuan et al., 2025, 83 citations, Advances in Neural Information Processing Systems 38, DOI: 10.52202/085713-5653)
32. [Randomness in large language models: What researchers need to know (and report)](https://consensus.app/papers/details/8eee44ff193e59a5839c1da80dd2d517/?utm_source=claude_desktop) (Guillaume Coqueret et al., 2026, 2 citations, DOI: 10.48550/arxiv.2607.24372)
33. [Necessary but Not Sufficient: Temperature Control and Reproducibility in LLM-as-Judge Safety Evaluations](https://consensus.app/papers/details/31a3f6894b07585aacd5ffa8821bdd92/?utm_source=claude_desktop) (H. Tamba, 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2606.26185)
34. [Pinned and Still Unstable: Within-Judge Verdict Variance and the Noise Floor of LLM-as-Judge Leaderboards](https://consensus.app/papers/details/9a59a9acb80259159e187ecf162f4f7c/?utm_source=claude_desktop) (Krishna Chytanya Ayyagari, 2026, 1 citations, DOI: 10.48550/arxiv.2609.33044)
35. [Accuracy, Stability, and Repeated-Run Reliability of Large Language Models on Deterministic Programming Tasks](https://consensus.app/papers/details/4faacde7ef985f4da84fbe09022e5687/?utm_source=claude_desktop) (Yong-Xin Zhou et al., 2026, 5 citations, DOI: 10.48550/arxiv.2606.00920)
36. [LLM-assisted genre analysis: The effect of sampling temperature on reliability](https://consensus.app/papers/details/55eac6ce846f5f31921d287d8406e6ed/?utm_source=claude_desktop) (Larry Grullon-Polanco, 2026, 4 citations, Research Methods in Applied Linguistics, DOI: 10.1016/j.rmal.2026.100314)
37. [A statistical framework for evaluating the repeatability and reproducibility of large language models](https://consensus.app/papers/details/aeaceba995495cdb94be1f96ec1fb044/?utm_source=claude_desktop) (Cathy Shyr et al., 2025, 28 citations, medRxiv, DOI: 10.1101/2025.08.06.25333170)
38. [Measuring Determinism in Large Language Models for Software Code Review](https://consensus.app/papers/details/41e33db71cd359c58d04c8bf1b6b58fc/?utm_source=claude_desktop) (Eugene Klishevich et al., 2025, 14 citations, ArXiv, DOI: 10.48550/arxiv.2502.20747)
39. [Investigating Data Contamination in Modern Benchmarks for Large Language Models](https://consensus.app/papers/details/8f73aac1c373535191d6ae15668b2e34/?utm_source=claude_desktop) (Chunyuan Deng et al., 2023, 207 citations, DOI: 10.48550/arxiv.2311.09783)
40. [An Open-Source Data Contamination Report for Large Language Models](https://consensus.app/papers/details/6373426944d55911b3cd8f2920080f32/?utm_source=claude_desktop) (Yucheng Li et al., 2023, 64 citations, DOI: 10.18653/v1/2024.findings-emnlp.30)
41. [A Careful Examination of Large Language Model Performance on Grade School Arithmetic](https://consensus.app/papers/details/abd244de0b8c575ca6bdcd40e88cce60/?utm_source=claude_desktop) (Hugh Zhang et al., 2024, 249 citations, ArXiv, DOI: 10.48550/arxiv.2405.00332)
42. [Rethinking Benchmark and Contamination for Language Models with Rephrased Samples](https://consensus.app/papers/details/b8a929889c9f5cb5be1e3e4b088737f6/?utm_source=claude_desktop) (Shuo Yang et al., 2023, 239 citations, ArXiv, DOI: 10.48550/arxiv.2311.04850)
43. [Contamination Inflates Scores but Rarely Reorders Large Language Model Leaderboards](https://consensus.app/papers/details/8a1828d5836c5b4d84deb00b7a7c53ef/?utm_source=claude_desktop) (Xing-Yao Xiao et al., 2026, 1 citations, DOI: 10.48550/arxiv.2609.02899)
44. [Top Leaderboard Ranking = Top Coding Proficiency, Always? EvoEval: Evolving Coding Benchmarks via LLM](https://consensus.app/papers/details/0d54ad2e55df5c7298ccda2523a54f36/?utm_source=claude_desktop) (Chun Xia et al., 2024, 84 citations, ArXiv, DOI: 10.48550/arxiv.2403.19114)
45. [Overestimation in LLM Evaluation: A Controlled Large-Scale Study on Data Contamination's Impact on Machine Translation](https://consensus.app/papers/details/44ddaad399bc5a1f902d6664ba4e02cd/?utm_source=claude_desktop) (Muhammed Yusuf Kocyigit et al., 2025, 18 citations, ArXiv, DOI: 10.48550/arxiv.2501.18771)
46. [ConStat: Performance-Based Contamination Detection in Large Language Models](https://consensus.app/papers/details/715e553f959c555fb8bb3743aba66d3e/?utm_source=claude_desktop) (Jasper Dekoninck et al., 2024, 40 citations, ArXiv, DOI: 10.48550/arxiv.2405.16281)
47. [Data Contamination Can Cross Language Barriers](https://consensus.app/papers/details/120e53f4a94a5a0eab70d2a99a628c1d/?utm_source=claude_desktop) (Feng Yao et al., 2024, 37 citations, DOI: 10.48550/arxiv.2406.13236)
48. [Investigating Data Contamination for Pre-training Language Models](https://consensus.app/papers/details/d2d323ab65e851cc8096fde8c386a119/?utm_source=claude_desktop) (Minhao Jiang et al., 2024, 116 citations, ArXiv, DOI: 10.48550/arxiv.2401.06059)
49. [Generalization or Memorization: Data Contamination and Trustworthy Evaluation for Large Language Models](https://consensus.app/papers/details/e131a57d752f5589b89789503ded63d9/?utm_source=claude_desktop) (Yihong Dong et al., 2024, 184 citations, ArXiv, DOI: 10.48550/arxiv.2402.15938)
50. [Position: Don't use the CLT in LLM evals with fewer than a few hundred datapoints](https://consensus.app/papers/details/ceb10e81be365f8484dcfc74396832b3/?utm_source=claude_desktop) (Sam Bowyer et al., 2025, 30 citations, ArXiv, DOI: 10.48550/arxiv.2503.01747)
51. [evalci: A Python Library for Statistically Rigorous Comparison of Language Model Evaluations](https://consensus.app/papers/details/8317fcca74f455baa76b796b82f8cc79/?utm_source=claude_desktop) (Shreyas K. Chandrahas, 2026, 1 citations, ArXiv, DOI: 10.48550/arxiv.2607.04429)
52. [When Benchmarks are Targets: Revealing the Sensitivity of Large Language Model Leaderboards](https://consensus.app/papers/details/4f0588216ffc5aa5b198666646912534/?utm_source=claude_desktop) (Norah A. Alzahrani et al., 2024, 193 citations, DOI: 10.48550/arxiv.2402.01781)
53. [Examining the robustness of LLM evaluation to the distributional assumptions of benchmarks](https://consensus.app/papers/details/b0147689380e54ec9710315b27ea5a2f/?utm_source=claude_desktop) (Melissa Ailem et al., 2024, 58 citations, DOI: 10.48550/arxiv.2404.16966)
54. [Benchmarking the Benchmarks: Testing the Predictive Validity of Commonsense Benchmarks](https://consensus.app/papers/details/5bb98f5f0fe7581e91781731ec2e67ec/?utm_source=claude_desktop) (I. Gevers et al., 2026, 0 citations, DOI: 10.48550/arxiv.2608.03340)
55. [Results-Actionability Gap: Understanding How Practitioners Evaluate LLM Products in the Wild](https://consensus.app/papers/details/024f1d60080457bea5cd3e3eccab4449/?utm_source=claude_desktop) (Willem van der Maden et al., 2026, 3 citations, Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems, DOI: 10.1145/3772318.3791069)
56. [EvalLM: Interactive Evaluation of Large Language Model Prompts on User-Defined Criteria](https://consensus.app/papers/details/2127d74588ce5a0cbca71351b52b041f/?utm_source=claude_desktop) (Tae Soo Kim et al., 2023, 175 citations, Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems, DOI: 10.1145/3613904.3642216)
57. [Tangent: An Empirical Study of Testing Practices for LLM-Based Agent Applications](https://consensus.app/papers/details/97d16ac9c16a5a6e90a25b52d9333804/?utm_source=claude_desktop) (Rangeet Pan et al., 2026, 2 citations, Proceedings of the 41st IEEE/ACM International Conference on Automated Software Engineering, DOI: 10.1145/3832783.3837414)
58. [Testing and Evaluation of Health Care Applications of Large Language Models: A Systematic Review.](https://consensus.app/papers/details/35d184402053596686a7c133c200ffb4/?utm_source=claude_desktop) (S. Bedi et al., 2024, 666 citations, JAMA, DOI: 10.1001/jama.2024.21700)
59. [How Benchmark Prediction from Fewer Data Misses the Mark](https://consensus.app/papers/details/69ee9ed2abdf56eb97000a69b7e6b759/?utm_source=claude_desktop) (Guan-Hua Zhang et al., 2025, 30 citations, ArXiv, DOI: 10.48550/arxiv.2506.07673)
60. [Who Defines “Best”? Towards Interactive, User-Defined Evaluation of LLM Leaderboards](https://consensus.app/papers/details/d890c5d4629f50018e9397c9f832a229/?utm_source=claude_desktop) (Mi-Gyeong Jung et al., 2026, 3 citations, The 2026 ACM Conference on Fairness, Accountability, and Transparency, DOI: 10.1145/3805689.3812353)
