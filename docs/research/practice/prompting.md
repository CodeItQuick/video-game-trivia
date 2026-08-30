# Prompting: Practice Evidence

- **Area:** `prompting`
- **Banks:** `domain/src/prompting_questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L1
- **Passes:** 1
- **Last researched:** 2026-08-30

This area was opened on 2026-08-30 by QUIZ-084. **No bank exists yet.** The
`Banks:` line names where one will go, so a later pass has a target, and no
claim below carries a question reference.

**Why this area, and what bounds it.** A language model learns from what
practitioners wrote. Practitioners write assertion in far greater volume than
researchers publish measurement, and the model reproduces both in the same
confident register. That is the widest folklore-to-evidence gap this repo can
point the machine at.

The bound is that the object of study moves. A finding about GPT-3.5 in 2023 can
be false about a reasoning model in 2026, and several claims below say exactly
that. **Every claim in this ledger must name the model generation it was
measured on**, in the claim or in the boundary. A claim that does not is
unusable, because the reader cannot tell whether it still holds.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| prompting-01 | Chain-of-thought prompting, supplying worked intermediate steps as exemplars, improves arithmetic, commonsense and symbolic reasoning in sufficiently large models | strong | The original result is 2022-era models at 540B parameters. The effect is real and replicated. The size of it does not transfer to later models, see `-07` | [1][2] | — |
| prompting-02 | The benefit of chain of thought concentrates on mathematics and logic, with much smaller gains on other task types | strong | Meta-analysis over 100 papers plus 20 datasets across 14 models. This is the best-supported qualifier on `-01` | [2] | — |
| prompting-03 | On MMLU, answering directly is almost exactly as accurate as chain of thought unless the question or the response contains an equals sign | moderate | One benchmark within [2]. The equals sign is a proxy for symbolic execution, not a rule about prompting | [2] | — |
| prompting-04 | Chain of thought reduces accuracy on tasks where deliberation makes humans worse, by up to 36.3 points absolute on one model | moderate | Six tasks drawn from cognitive psychology. Three showed a clear drop and the rest were mixed, so the effect is task-shaped rather than general | [3] | — |
| prompting-05 | Chain of thought still works with invalid reasoning steps, retaining 80 to 90 percent of the benefit. Relevance to the query and correct ordering matter more than whether the steps are correct | moderate | One study across several benchmarks. It undercuts the intuition that the exemplars teach a procedure | [4] | — |
| prompting-06 | Gains from chain of thought in planning appear only when the prompt is highly specific to the problem class, and they decay as the query grows past the size shown in the examples | moderate | Blocksworld plus scalable variants of three commonly studied domains, on two frontier models of the time | [5] | — |
| prompting-07 | For models with explicit built-in reasoning, asking for chain of thought produces marginal or no accuracy gain while significantly increasing time and tokens | moderate | Two independent studies, both on 2025-era reasoning models. Many recent models perform the reasoning whether or not it is requested | [6][7] | — |
| prompting-08 | Sampling several reasoning paths and taking the most consistent answer improves accuracy over greedy chain of thought by a large margin on arithmetic and commonsense benchmarks | moderate | Reported gains of 3.9 to 17.9 points across six benchmarks, on 2022-era models. The cost is one model call per sampled path | [8] | — |
| prompting-09 | Prompting techniques developed for earlier models can give reduced or negative benefit when applied to advanced models, and simple zero-shot prompting is sometimes better | moderate | Five software engineering tasks. Techniques that supply execution feedback or precise task guidance did keep their benefit | [7] | — |
| prompting-10 | No prompting technique is best across tasks and models: the effective choice varies with the dataset, the model and the task type | strong | Three independent evaluations covering 14 techniques, 10 software engineering tasks, 5 clinical tasks and 6 general benchmarks | [9][10][11] | — |
| prompting-11 | Prompting a frontier model does not reliably beat fine-tuning a smaller model: for code generation the best fine-tuned model beat the best-prompted GPT-4 by 16.6 to 28.3 BLEU points | moderate | Three software engineering tasks against 18 fine-tuned models. For comment generation the result reversed, so the direction is task-dependent | [12] | — |
| prompting-12 | A language model can generate and select its own instructions, matching or beating human-written ones on 19 of 24 tasks | moderate | 2022 models and classic NLP tasks. It says the handcrafting is automatable, not that the prompt stops mattering | [13] | — |
| prompting-13 | Model output is highly sensitive to meaning-preserving changes in prompt format, with differences of up to 76 accuracy points across plausible formats on one open model | strong | Three independent lines of work reach this. The 76-point figure is LLaMA-2-13B in a few-shot setting, which is near the worst case rather than typical | [14][15][16] | — |
| prompting-14 | Format sensitivity does not go away with a larger model, with more few-shot examples, or with instruction tuning | moderate | Measured on open models. Larger models are somewhat more robust, see `-16`, but the effect does not vanish | [14][16] | — |
| prompting-15 | Format performance correlates only weakly between models, so a prompt tuned on one model does not carry its advantage to another | moderate | This is what makes single-format model comparisons methodologically unsound, which is the argument the source makes | [14] | — |
| prompting-16 | Semantics-preserving perturbations change the relative ranking of models in 63 percent of cases and account for up to half of the performance variance of a given model | moderate | One evaluation pipeline across frontier open-weight and commercial models. Degradation reached 12 percent | [17] | — |
| prompting-17 | Adding even one few-shot exemplar almost always reduces prompt sensitivity substantially | moderate | Measured across open models with a log-likelihood sensitivity index. It reduces sensitivity, and does not remove it | [16] | — |
| prompting-18 | The reported size of prompt sensitivity is partly an artifact of how the evaluation is scored and of underspecified prompts, rather than a property of the model | contested | Two studies find that judge-based scoring and fully specified instructions cut the measured variance sharply. Three others measure large variance directly. The evaluation method is the boundary, and it decides the answer | [18][19] | — |
| prompting-19 | Models trained on clinical data were more brittle to natural variation in instruction phrasing than their general-purpose counterparts | moderate | Seven models, with prompts collected from practising doctors. Domain tuning is not robustness tuning | [20] | — |
| prompting-20 | Access to an AI coding assistant increases completed development tasks, by 26.08 percent pooled across three randomized controlled trials with 4,867 developers | strong | Three field experiments at large firms, plus two further randomized trials reporting 55.8 percent on a single greenfield task and about 21 percent on an enterprise task. The standard error is 10.3 points and results vary across the three | [21][22][23] | — |
| prompting-21 | Meta-analysis puts the productivity effect at moderate, g = 0.33, with substantial heterogeneity: gains are larger in controlled experiments and smaller in open-source and enterprise settings | strong | 23 studies, 27 effect sizes, risk of bias assessed. This is the number to quote, not any single trial | [24] | — |
| prompting-22 | Experienced open-source developers working on repositories they knew well were 19 percent slower with early-2025 AI tools | moderate | 16 developers, 246 tasks, randomized. Small sample, and the setting is the opposite of the greenfield tasks in `-20`: mature code, high quality standards, deep prior familiarity | [25] | — |
| prompting-23 | Self-estimated AI speed-up does not track the measured one: the same developers forecast 24 percent faster, reported 20 percent faster afterwards, and were measured 19 percent slower | moderate | One trial, and the size of the estimation error is the robust part rather than the direction. Experts in economics and machine learning predicted about 38 percent faster and were also wrong | [25][26] | — |
| prompting-24 | Task-level gains attenuate sharply along the production chain: a 180 percent increase in commits becomes 50 percent more projects and 30 percent more releases | moderate | Over 100,000 developers with usage telemetry, matched event study. Consistent with human review being the binding constraint | [27] | — |
| prompting-25 | AI assistance shows no significant effect on learning outcomes, g = 0.14 with a confidence interval crossing zero | moderate | The same meta-analysis as `-21`. Educational settings and exam performance, so it does not speak directly to skill growth on the job | [24] | — |
| prompting-26 | Repositories that adopt coding agents show persistent quality costs, with static-analysis warnings up about 18 percent and cognitive complexity up about 39 percent | moderate | Open-source repositories, difference-in-differences with matched controls. Velocity gains faded while the quality effects did not | [28] | — |
| prompting-27 | AI-assisted code is harder for another developer to evolve later | contested | A preregistered two-phase experiment with 151 participants, 95 percent professionals, found no significant difference in later evolution time or quality. Repository-level work finds rising complexity. The two designs differ in horizon and in what they measure, and that is the boundary | [28][29] | — |
| prompting-28 | Developers who used an assistant were 12.5 percent less able to answer questions about the code they had just produced | moderate | 69 participants, mixed students and professionals, two tasks. Task completeness more than doubled in the same experiment, so this is a cost beside a benefit | [30] | — |
| prompting-29 | The prompting literature frequently lacks a baseline: 61 percent of prompt-design studies in a review of 114 papers report no comparison against a non-prompt approach | moderate | Medical domain scoping review, 2022 to 2024. It is a statement about the evidence base, which is why a ledger is the right place to grade it | [31] | — |
| prompting-30 | Including test cases in the prompt improved code-generation accuracy in all 16 model and dataset combinations tested, by 6.09 percent on average | moderate | Eight models, three Python benchmarks. Python only, and the mechanism proposed is specification clarification rather than the tests themselves | [32] | — |
| prompting-31 | A developer can tell how much an AI assistant sped them up | folklore | Searched for and contradicted. The one trial that measured both the estimate and the outcome found developers wrong about the sign, not merely the size. A longitudinal cohort held steady at 84 percent reporting improvement while the proportion reporting a worse development experience nearly doubled | [25][26] | — |
| prompting-32 | A prompt that performs well on one model performs well on another | folklore | Searched for and contradicted. Format performance correlates only weakly between models, and a single semantics-preserving perturbation reorders model rankings in 63 percent of cases. This is also why a single-format model comparison does not settle which model is better | [14][17] | — |
| prompting-33 | Asking a model to think step by step improves the answer on any task | folklore | Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true | [2][3][6][7] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-30 | L1 | 4 | 33 claims, graded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `prompt engineering techniques large language models empirical evaluation effectiveness`
- `chain of thought prompting reasoning performance when does it help`
- `AI coding assistant developer productivity empirical study measured effect`
- `prompt sensitivity brittleness format wording large language model output variance`

## Open gaps

**Three folklore rows landed, and that is the ceiling of a findings-aimed pass.**
Rows `-31`, `-32` and `-33` exist only because the productivity and sensitivity
queries happened to return the belief alongside its correction. The L2 pass must
aim at practitioner belief directly, the query shape that earned the folklore
rows in `security` and `system_design`: ask what people assert about prompting,
not what has been measured about it. Candidates worth aiming at, each widely
believed and none yet searched:

- that a longer or more detailed prompt produces a better answer
- that assigning the model a role or a persona improves accuracy
- that politeness, threats or offered payment change output quality
- that a model can reliably report why it produced an answer
- that retrieval augmentation removes hallucination rather than reducing it
- that a prompt library transfers between teams and tasks

**What no claim here can reach.** Anything about a specific current model. The
subject moves faster than the literature, so a claim keyed to one release is
stale before a question written from it ships. Keep the ledger on effects that
survive a model generation, and treat a finding attached to one version as
evidence about that version only.

**Also unreached, and worth a pass of its own:** multi-turn and agentic
interaction. Every claim above concerns a single prompt or a single completed
task. What was not searched is how a conversation degrades over many turns, or
what happens when the model runs a tool loop with nobody reading each step.

**Before any question is authored**, this area needs L2. At L1 the grades here
rest on one query each, and `-18` and `-27` are graded `contested` on two studies
apiece, which is the minimum that grade can honestly rest on.

## Sources

1. [Chain of Thought Prompting Elicits Reasoning in Large Language Models](https://consensus.app/papers/details/5537f874605a58abbbe3a1019b3d9f90/?utm_source=claude_desktop) (Jason Wei et al., 2022, 21268 citations, ArXiv, DOI: 10.52202/068431-1800)
2. [To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning](https://consensus.app/papers/details/88d9a6d5af175c35984bae4fc831c2a4/?utm_source=claude_desktop) (Zayne Sprague et al., 2024, 354 citations, ArXiv, DOI: 10.48550/arxiv.2409.12183)
3. [Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse](https://consensus.app/papers/details/8bce5175f5be5763a9ff0a4d75540940/?utm_source=claude_desktop) (R. Liu et al., 2024, 141 citations, ArXiv, DOI: 10.48550/arxiv.2410.21333)
4. [Towards Understanding Chain-of-Thought Prompting: An Empirical Study of What Matters](https://consensus.app/papers/details/cb0b66857a2d5ba4b04132b2e5f3ce7d/?utm_source=claude_desktop) (Boshi Wang et al., 2022, 407 citations, DOI: 10.48550/arxiv.2212.10001)
5. [Chain of Thoughtlessness? An Analysis of CoT in Planning](https://consensus.app/papers/details/652c302680135fa9b812217541c74794/?utm_source=claude_desktop) (Kaya Stechly et al., 2024, 148 citations, Advances in Neural Information Processing Systems 37, DOI: 10.52202/079017-0917)
6. [Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting](https://consensus.app/papers/details/a19511e4391b5640b95562b69ca82825/?utm_source=claude_desktop) (Lennart Meincke et al., 2025, 21 citations, ArXiv, DOI: 10.48550/arxiv.2506.07142)
7. [Do Advanced Language Models Eliminate the Need for Prompt Engineering in Software Engineering?](https://consensus.app/papers/details/0affc369af035bfd83443523f20aac06/?utm_source=claude_desktop) (Guoqing Wang et al., 2024, 42 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3771933)
8. [Self-Consistency Improves Chain of Thought Reasoning in Language Models](https://consensus.app/papers/details/cf1184e5ec2855d6944f818df7bf6d62/?utm_source=claude_desktop) (Xuezhi Wang et al., 2022, 7502 citations, ArXiv, DOI: 10.48550/arxiv.2203.11171)
9. [An Empirical Evaluation of Prompting Strategies for Large Language Models in Zero-Shot Clinical Natural Language Processing](https://consensus.app/papers/details/554ba0e87c3354d2bbc5dc0624ffe23c/?utm_source=claude_desktop) (Sonish Sivarajkumar et al., 2024, 188 citations, JMIR Medical Informatics, DOI: 10.2196/55318)
10. [Which Prompting Technique Should I Use? An Empirical Investigation of Prompting Techniques for Software Engineering Tasks](https://consensus.app/papers/details/0963971c33695efcbe99d5fb6d8f1189/?utm_source=claude_desktop) (Enio Garcia et al., 2025, 14 citations, ArXiv, DOI: 10.48550/arxiv.2506.05614)
11. [Optimizing Large Language Models: A Deep Dive into Effective Prompt Engineering Techniques](https://consensus.app/papers/details/05fb2e16b2585d08bb7ca721cce583f1/?utm_source=claude_desktop) (Minjun Son et al., 2025, 29 citations, Applied Sciences, DOI: 10.3390/app15031430)
12. [Prompt Engineering or Fine Tuning: An Empirical Assessment of Large Language Models in Automated Software Engineering Tasks](https://consensus.app/papers/details/b65be845800450e0ab36d3eafcd383b4/?utm_source=claude_desktop) (Jiho Shin et al., 2023, 82 citations, ArXiv, DOI: 10.48550/arxiv.2310.10508)
13. [Large Language Models Are Human-Level Prompt Engineers](https://consensus.app/papers/details/42fbed8187885fccb76fa6386f3a9fb7/?utm_source=claude_desktop) (Yongchao Zhou et al., 2022, 1539 citations, ArXiv, DOI: 10.48550/arxiv.2211.01910)
14. [Quantifying Language Models Sensitivity to Spurious Features in Prompt Design](https://consensus.app/papers/details/d6a4ea713d255c7cb16efe9aec033fa0/?utm_source=claude_desktop) (Melanie Sclar et al., 2023, 911 citations, ArXiv, DOI: 10.48550/arxiv.2310.11324)
15. [The Butterfly Effect of Altering Prompts: How Small Changes and Jailbreaks Affect Large Language Model Performance](https://consensus.app/papers/details/f276068303475c999b2343bdb9a48d52/?utm_source=claude_desktop) (A. Salinas et al., 2024, 134 citations, DOI: 10.48550/arxiv.2401.03729)
16. [POSIX: A Prompt Sensitivity Index For Large Language Models](https://consensus.app/papers/details/5d09fb1f8ece531195227300368bfffb/?utm_source=claude_desktop) (Anwoy Chatterjee et al., 2024, 78 citations, DOI: 10.18653/v1/2024.findings-emnlp.852)
17. [Brittlebench: Quantifying LLM robustness via prompt sensitivity](https://consensus.app/papers/details/f6af043180e559948d520f49c0349bc0/?utm_source=claude_desktop) (Angelika Romanou et al., 2026, 16 citations, ArXiv, DOI: 10.48550/arxiv.2603.13285)
18. [Flaw or Artifact? Rethinking Prompt Sensitivity in Evaluating LLMs](https://consensus.app/papers/details/91862e02fcec53e89d55cb45986e8fa8/?utm_source=claude_desktop) (Andong Hua et al., 2025, 21 citations, ArXiv, DOI: 10.48550/arxiv.2509.01790)
19. [Revisiting Prompt Sensitivity in Large Language Models for Text Classification: The Role of Prompt Underspecification](https://consensus.app/papers/details/2687f57ab7cc53eeb0138328c3886182/?utm_source=claude_desktop) (Branislav Pecher et al., 2026, 4 citations, ArXiv, DOI: 10.48550/arxiv.2602.04297)
20. [Open (Clinical) LLMs are Sensitive to Instruction Phrasings](https://consensus.app/papers/details/63a234108ef653e3a8979fc14cb2dcde/?utm_source=claude_desktop) (Alberto Mario Ceballos Arroyo et al., 2024, 30 citations, DOI: 10.48550/arxiv.2407.09429)
21. [The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers](https://consensus.app/papers/details/ace1b73bbf0157bc8c3e59da5c6e1c94/?utm_source=claude_desktop) (Kevin Cui et al., 2026, 154 citations, Management Science, DOI: 10.1287/mnsc.2025.00535)
22. [The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://consensus.app/papers/details/1a2cf1bd0d855faf97982172d00c9c34/?utm_source=claude_desktop) (Sida Peng et al., 2023, 766 citations, ArXiv, DOI: 10.48550/arxiv.2302.06590)
23. [How Much Does AI Impact Development Speed? an Enterprise-Based Randomized Controlled Trial](https://consensus.app/papers/details/25a598dc315f5626b65b6fd6b493a1c5/?utm_source=claude_desktop) (Elise Paradis et al., 2024, 34 citations, ICSE-SEIP 2025, DOI: 10.1109/icse-seip66354.2025.00060)
24. [A meta-analysis of the effect of generative AI on productivity and learning in programming](https://consensus.app/papers/details/785021dc98955b2e9e58a841308ec237/?utm_source=claude_desktop) (Sebastian Maier et al., 2026, 1 citations, ArXiv, DOI: 10.48550/arxiv.2605.04779)
25. [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://consensus.app/papers/details/6e82f3dc55fe5400bd40621b1f0b34df/?utm_source=claude_desktop) (Joel Becker et al., 2025, 180 citations, ArXiv, DOI: 10.48550/arxiv.2507.09089)
26. [The Impact of AI Coding Assistants on Software Engineering: A Longitudinal Study](https://consensus.app/papers/details/bbf4a1d27e2c54f9b296dec6401ce09e/?utm_source=claude_desktop) (Annie Vella et al., 2026, 1 citations, ArXiv, DOI: 10.48550/arxiv.2605.23135)
27. [Writing Code vs. Shipping Code: Productivity Effects Across Generations of AI Coding Tools](https://consensus.app/papers/details/896bfa4a9e9d546199be0a888f9189d2/?utm_source=claude_desktop) (Mert Demirer et al., 2026, 4 citations, SSRN Electronic Journal, DOI: 10.3386/w35275)
28. [AI IDEs or Autonomous Agents? Measuring the Impact of Coding Agents on Software Development](https://consensus.app/papers/details/7eb14decaee75d12bffd4e4c45e71bd9/?utm_source=claude_desktop) (Shyam Agarwal et al., 2026, 12 citations, MSR 2026, DOI: 10.1145/3793302.3793589)
29. [Echoes of AI: Investigating the downstream effects of AI assistants on software maintainability](https://consensus.app/papers/details/f80e8e7b84c65216851d8d89da3ea21f/?utm_source=claude_desktop) (Markus Borg et al., 2026, 12 citations, Empirical Software Engineering, DOI: 10.1007/s10664-026-10889-1)
30. [More Code, Less Understanding? On the Impact of AI Assistants on Developers Productivity and Code Ownership](https://consensus.app/papers/details/a33237af818254beaaf3e90a3e5459f8/?utm_source=claude_desktop) (Alberto Martin-Lopez et al., 2026, 2 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3679627)
31. [Prompt Engineering Paradigms for Medical Applications: Scoping Review](https://consensus.app/papers/details/4596c4df590b52198dcf29a37255348b/?utm_source=claude_desktop) (Jamil Zaghir et al., 2024, 121 citations, Journal of Medical Internet Research, DOI: 10.2196/60501)
32. [Model-Agnostic Empirical Evaluation of Test-Driven Prompt Engineering on Improving Accuracy and Efficiency in Large Language Models Python Code Generation](https://consensus.app/papers/details/ac6e9f599ada5fbbb10c72e072a1a56d/?utm_source=claude_desktop) (Muhammad Rizqullah et al., 2026, 1 citations, IEEE Access, DOI: 10.1109/access.2026.3662817)
