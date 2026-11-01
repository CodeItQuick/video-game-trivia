"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'A leaderboard ranks nine models by MMLU accuracy, a multiple-choice knowledge benchmark.',
        question: 'How many adjacent rank gaps were significant?',
        a: 'All eight',
        b: 'Seven of eight',
        c: 'Five of eight',
        e: 'One of eight',
        mmr: 400,
        tags: ['Benchmark Validity', 'Rank Noise'],
        explanation: 'After correction for the 36 pairwise comparisons that a nine-model ranking implies, 3 of the 8 ' +
            'adjacent gaps were not significant. On judge-scored leaderboards, between one fifth and three quarters of ' +
            'adjacent positions could not be told apart. Report intervals with ranks, or the ranks claim more than the ' +
            'data holds.'
    },
    {
        setup: 'Your judge matches human labels with almost perfect agreement, and you run significance tests on its raw scores.',
        question: 'What happens to false-positive risk on raw judge scores?',
        a: 'Drops to zero',
        b: 'Stays at nominal',
        c: 'Rises above nominal',
        e: 'Falls by half',
        mmr: 400,
        tags: ['Judge Validation', 'Statistics'],
        explanation: 'Simulations found that tests on raw judge scores inflate false positives, and for many agreement ' +
            'metrics the risk peaks when agreement looks almost perfect. A small set of human labels used to correct the ' +
            'judge restores valid intervals. A judge validated at substantial agreement still led one analysis to a ' +
            'spurious finding.'
    },
    {
        setup: 'Your budget allows a frontier judge, or a mid-tier judge with debiasing steps applied.',
        question: 'How did a debiased mid-tier judge compare on human agreement?',
        a: 'Far worse',
        b: 'Slightly worse',
        c: 'Slightly better',
        e: 'Unusable',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Cost'],
        explanation: 'Gemini 2.5 Flash with the best debiasing strategy reached 71.0 percent agreement, against 69.5 percent ' +
            'for the best Claude Sonnet 4 setup, at about one fifteenth of the cost per evaluation. This is one study, ' +
            'so test the pair on your own labels. Debiasing can be worth more than a larger judge.'
    },
    {
        setup: 'You contaminate a 1B model and an 8B model with the same leaked test data.',
        question: 'Which leaked model shows the larger inflated score?',
        a: 'The smaller model',
        b: 'Neither model',
        c: 'The larger model',
        e: 'Both equally',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Model Size'],
        explanation: 'In a controlled machine translation study, the same contamination inflated BLEU 2.5 times more for ' +
            'the 8B model than for the 1B model, by up to 30 points. An audit of public models also found that larger ' +
            'models gained more on contaminated sets. Bigger models memorize more of what they see.'
    },
    {
        setup: 'You average a model score across every prompt in a public benchmark to predict your own use case.',
        question: 'Which assumption does a benchmark average quietly make?',
        a: 'Prompts are hard',
        b: 'Prompts are recent',
        c: 'Prompts are representative',
        e: 'Prompts are scored',
        mmr: 400,
        tags: ['Benchmark Validity', 'Sampling'],
        explanation: 'A mean over benchmark prompts treats them as a random sample of the work you care about. They are ' +
            'not: performance across prompts is correlated, and accounting for that changed model rankings on major ' +
            'benchmarks. Arena data is skewed toward some topics as well. Weight or build the set to match your traffic.'
    },
    {
        setup: 'A systematic review checked 519 health care LLM evaluations for the data that each one used.',
        question: 'What share of the reviewed evaluations used real patient data?',
        a: 'About half',
        b: 'About 30 percent',
        c: 'About 5 percent',
        e: 'About 90 percent',
        mmr: 400,
        tags: ['Building Eval Sets', 'Real Data'],
        explanation: 'Only 5 percent used real patient care data, and 95.4 percent measured accuracy as the main outcome. ' +
            'Most evaluations used exam-style questions instead of the tasks that the models would do in deployment. ' +
            'An eval set drawn from real use is the exception in published work, not the rule.'
    },
    {
        setup: 'You want to predict a full benchmark score from a small subset of its items.',
        question: 'Which subset method for score prediction is hard to beat?',
        a: 'Hardest items',
        b: 'Clustered items',
        c: 'Random sample',
        e: 'Newest items',
        mmr: 400,
        tags: ['Building Eval Sets', 'Subsampling'],
        explanation: 'Across 11 methods and 19 benchmarks, a random sample with a simple regression beat most careful ' +
            'selection methods. Every method failed when the new model was stronger than the models it learned from, ' +
            'which is the case that matters most. Prefer a random sample, and distrust any shortcut at the frontier.'
    },
    {
        setup: 'Interviews with 19 practitioners asked how product teams evaluate the LLM features that they ship.',
        question: 'Where did product teams most often get stuck on evaluation?',
        a: 'Collecting any data',
        b: 'Choosing a model',
        c: 'Acting on results',
        e: 'Hiring raters',
        mmr: 400,
        tags: ['Building Eval Sets', 'Practice'],
        explanation: 'Teams relied heavily on informal reading of outputs, and many collected evaluation data that they ' +
            'could not turn into concrete improvements. The researchers named this a results-actionability gap. An eval ' +
            'that does not point to a change is a cost without a decision.'
    },
    {
        setup: 'A judge reads a candidate answer and then decides whether that answer is correct.',
        question: 'Which judge change most cut its false positives?',
        a: 'Longer rubric',
        b: 'Higher temperature',
        c: 'Solve before reading',
        e: 'Adding more judges',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Judge Design'],
        explanation: 'A judge that reads the candidate first scores plausibility. When the judge committed to its own ' +
            'answer before it saw the candidate, its false-positive rate fell from 0.719 to 0.012. A three-judge ' +
            'ensemble that read first still accepted 55 percent of the wrong answers.'
    },
    {
        setup: 'Two candidate models score the same accuracy. One gives consistent answers across reruns and the other does not.',
        question: 'What does equal accuracy predict about repeatability?',
        a: 'Matching repeatability',
        b: 'Higher repeatability',
        c: 'Unpredictable repeatability',
        e: 'Lower repeatability',
        mmr: 400,
        tags: ['Repeatability', 'Consistency'],
        explanation: 'In a medical reasoning study, repeatability and reproducibility did not correlate with diagnostic ' +
            'accuracy, so a correct answer was not the same as a consistent one. An annotation study found accuracy flat ' +
            'while consistency fell. Measure both, because one does not predict the other.'
    },
    {
        setup: 'Your team\'s plan says that a jury of judges from different model families cancels each judge\'s bias.',
        question: 'What did three independent studies find?',
        a: 'Bias cancels fully',
        b: 'Bias doubles quickly',
        c: 'Shared bias survives',
        e: 'Bias flips sign',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Judge Juries'],
        explanation: 'A strict three-judge ensemble across Qwen, Llama and Gemma still accepted 55 percent of hacked answers in 2026. Majority voting over 14 judges did not fix leniency in 2025, and a jury of 2026 frontier judges matched clinicians on only one more criterion of 11.'
    },
    {
        setup: 'Budget forces a choice between a frontier judge and a cheaper mid-tier judge with debiasing added.',
        question: 'How did the debiased cheaper judge compare in 2026?',
        a: 'Far worse agreement',
        b: 'Worse at any cost',
        c: 'Matched at lower cost',
        e: 'Better only on code',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Judge Cost'],
        explanation: 'In one 2026 study of nine debiasing strategies, a debiased Gemini 2.5 Flash reached 71.0 percent agreement against 69.5 percent for Claude Sonnet 4, at about one fifteenth of the cost.'
    },
    {
        setup: 'You compare a greedy judge, which always takes the likeliest token, with a judge that samples.',
        question: 'Which aligned better with human preferences in 2025?',
        a: 'The greedy judge',
        b: 'Neither, they tied',
        c: 'The sampling judge',
        e: 'Whichever ran first',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Judge Decoding'],
        explanation: 'On BIGGENBench and EvalBiasBench with 2025 open models, non-deterministic sampling aligned better with human preferences than deterministic judging. A 2026 study found that higher temperature exposed uncertainty that greedy decoding hid. Low temperature buys consistency, not accuracy.'
    },
    {
        setup: 'You must score summaries with ROUGE, BERTScore or a strong proprietary LLM judge.',
        question: 'Which tracked human ratings best in recent studies?',
        a: 'ROUGE overlap scores',
        b: 'BERTScore similarity scores',
        c: 'Proprietary LLM judge',
        e: 'Small open judges',
        mmr: 400,
        tags: ['Judge Validation', 'Summary Scoring'],
        explanation: 'A 2025 multilingual meta-evaluation found proprietary LLM judges correlated best with human ratings, then criteria-specific metrics, with open-weight judges doing poorly. On 2024 patent summaries, an LLM evaluation aligned with people while ROUGE-2 and BERTScore did not.'
    },
    {
        setup: 'A vendor validates its judge by reporting 90 percent exact agreement with human labels.',
        question: 'What does chance-corrected agreement usually show instead?',
        a: 'A higher figure',
        b: 'The same figure',
        c: 'A much lower figure',
        e: 'A random figure',
        mmr: 400,
        tags: ['Judge Validation', 'Chance Correction'],
        explanation: 'Across 21 judges from nine providers through April 2026, Cohen\'s kappa ran 33 to 41 points below exact-match agreement on MT-Bench. In 2024, judges with high percent agreement still gave very different scores.'
    },
    {
        setup: 'Your reference-free judge grades finance answers to questions it could not solve itself.',
        question: 'Which change most improves its agreement with experts?',
        a: 'A longer rubric',
        b: 'A larger context',
        c: 'An expert reference',
        e: 'A higher temperature',
        mmr: 400,
        tags: ['Judge Validation', 'Expert References'],
        explanation: 'On 1,200 expert-graded finance responses in 2025, judges agreed with experts mainly on questions they could answer themselves, and an expert reference largely closed the gap. In 2026, adding a reference flipped up to 85 percent of verdicts.'
    },
    {
        setup: 'You suspect your API provider swapped in a quantized model under the same name.',
        question: 'What can detect even a small change cheaply?',
        a: 'Reading release notes',
        b: 'Asking the provider',
        c: 'Testing output statistics',
        e: 'Checking the price',
        mmr: 400,
        tags: ['Repeatability', 'Model Substitution'],
        explanation: 'In 2025, tracking token log probabilities detected a single step of fine-tuning at about a thousandth of the cost of earlier audits. A 2025 rank-based test caught quantized, fine-tuned and substituted models behind black-box APIs.'
    },
    {
        setup: 'A paper reports pass@1000 on a math task with a small set of numeric answers.',
        question: 'What can a high pass@k at that scale reward?',
        a: 'Deep reasoning only',
        b: 'Careful verification',
        c: 'Lucky guessing',
        e: 'Fast decoding',
        mmr: 400,
        tags: ['Repeatability', 'Large-k Pass Rates'],
        explanation: 'For 2025 reasoning models on tasks with discrete answers, pass@k at a large k mostly reflects the chance of a hit over many tries. Requiring a share of samples to be correct changed method rankings. In 2026, pass@k beyond the number of samples drawn was shown not to be identified.'
    },
    {
        setup: 'You rank five reasoning models by pass@k from only four samples per problem.',
        question: 'Which report gives more stable model rankings?',
        a: 'Pass@k with bigger k',
        b: 'Best single sample',
        c: 'Average accuracy with intervals',
        e: 'Majority vote only',
        mmr: 400,
        tags: ['Repeatability', 'Ranking Stability'],
        explanation: 'On AIME, HMMT and BrUMO with 2025 reasoning models, average accuracy with an uncertainty interval converged faster and ranked models more stably than pass@k at small sample counts. A 2024 stability-aware metric exposed instability that single scores hid.'
    },
    {
        setup: 'You audit contamination right after pretraining, before fine-tuning and RL run.',
        question: 'Why can that audit understate score inflation?',
        a: 'Pretraining adds more',
        b: 'Audits cost too much',
        c: 'Post-training resurfaces leaks',
        e: 'RL removes all leaks',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Audit Timing'],
        explanation: 'In 2026, test items injected into Qwen2.5 and Gemma3 pretraining lost most of their effect with continued pretraining, then fine-tuning and RL brought it back. RL even inflated uncontaminated counterparts. Audit after post-training.'
    },
    {
        setup: 'You simulate leaking benchmark items into continued pretraining and compare leak detectors.',
        question: 'Which detector found the leaked items best?',
        a: 'Answer permutation tests',
        b: 'Semi-half questions',
        c: 'N-gram accuracy',
        e: 'Embedding distance',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Leak Detectors'],
        explanation: 'Under simulated leakage in 2025, n-gram accuracy on the model\'s own continuations reached the highest F1 among the methods tested. In 2024, perplexity and n-gram accuracy across 31 LLMs found test-set misuse on math benchmarks. Repeated exposure is the boundary.'
    },
    {
        setup: 'Your benchmark has leaked, and you cannot build a new one this quarter.',
        question: 'What cut inflated accuracy on GSM8K and MMLU?',
        a: 'Raising the temperature',
        b: 'Using shorter prompts',
        c: 'Rewriting leaked items',
        e: 'Adding few-shot examples',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Item Rewriting'],
        explanation: 'Rewriting leaked samples at evaluation time without changing their difficulty cut inflated accuracy by 22.9 percent on GSM8K and 19.0 percent on MMLU in 2024. Fresh variable values per run did similar work on four benchmarks in 2024.'
    },
    {
        setup: 'You read an overall arena ranking to choose a model for legal drafting prompts.',
        question: 'What does the averaged ranking hide?',
        a: 'Nothing important',
        b: 'Only ties',
        c: 'Slice-specific rankings',
        e: 'Only latency',
        mmr: 400,
        tags: ['Benchmark Validity', 'Prompt Slices'],
        explanation: 'Prompt-level leaderboards built from Chatbot Arena data in 2025 captured differences that the averaged ranking hid. LMArena data in 2026 showed rankings changing across prompt slices and a dataset skewed toward some topics.'
    },
    {
        setup: 'Frontier models score near perfectly on a popular math word-problem benchmark.',
        question: 'What did cleaned platinum versions expose?',
        a: 'No remaining failures',
        b: 'Only labeling noise',
        c: 'Simple-task failures',
        e: 'Flawless reliability',
        mmr: 400,
        tags: ['Benchmark Validity', 'Platinum Benchmarks'],
        explanation: 'Platinum revisions of 15 popular benchmarks in 2025 removed label errors and ambiguity. Frontier models still failed simple tasks such as elementary math word problems, which the noisy originals had hidden.'
    },
    {
        setup: 'You try to reproduce a published LLM evaluation from its paper alone.',
        question: 'Which detail is most often missing?',
        a: 'The model\'s name',
        b: 'The task domain',
        c: 'The sampling settings',
        e: 'The paper\'s authors',
        mmr: 400,
        tags: ['Benchmark Validity', 'Reporting Gaps'],
        explanation: 'All 246 radiology LLM studies reviewed in 2026 named the model, but only 16.7 percent gave the temperature and 22.8 percent the number of attempts. In 2025, 15.1 percent of 159 medical studies described how they handled randomness.'
    },
    {
        setup: 'To save cost, you plan to replace human annotators with an LLM for subjective labels.',
        question: 'What do LLM annotators fail to reproduce?',
        a: 'Majority labels',
        b: 'Label formats',
        c: 'Human disagreement',
        e: 'Label vocabulary',
        mmr: 400,
        tags: ['Building Eval Sets', 'LLM Annotators'],
        explanation: 'Pooled LLMs on natural language inference in 2026, and four zero-shot LLMs on GoEmotions and EmoBank in 2026, matched majority labels but not the spread of human judgment. Reasoning settings in 2025 did not close the gap.'
    },
    {
        setup: 'Two annotators often disagree about which of two model answers is better.',
        question: 'What drove most such disagreements in 2024 data?',
        a: 'Random noise',
        b: 'Annotator fatigue',
        c: 'Task underspecification',
        e: 'Payment differences',
        mmr: 400,
        tags: ['Building Eval Sets', 'Annotator Disagreement'],
        explanation: 'A 2024 taxonomy of diverging preferences found most disagreements came from underspecified tasks or response style, not simple noise. Repeated 2025 annotation showed disagreement depending on task format and annotator choice.'
    },
    {
        setup: 'Two models have the same benchmark score, and you must pick one for production.',
        question: 'What does an error breakdown add?',
        a: 'Nothing beyond score',
        b: 'Only cost data',
        c: 'Why each model fails',
        e: 'A second score',
        mmr: 400,
        tags: ['Building Eval Sets', 'Error Analysis'],
        explanation: 'Charting failure sources across 35 datasets and 83 models in 2026 found error types, such as omitted details and misread questions, that task scores hid. A 2026 code-error taxonomy showed failure severity shifting while pass@k stayed level.'
    },
    {
        setup: 'You train a classifier that sees only the rubric text, never the answers being graded.',
        question: 'How well could it predict the judge\'s scores?',
        a: 'No better than chance',
        b: 'Perfectly every time',
        c: 'Better than chance',
        e: 'Only for long answers',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Rubric Artifacts'],
        explanation: 'In 2026, classifiers trained on rubric text alone predicted judge outputs well above chance, and judges often failed to update when the answer was reversed. Another 2026 study found that sharing a rubric structure restored 62 percent of judge agreement.'
    },
    {
        setup: 'You switch your AlpacaEval-style baseline from one reference model to another.',
        question: 'What can happen to the model ranking?',
        a: 'Nothing at all',
        b: 'Only ties shift',
        c: 'It reorders models',
        e: 'Scores just scale',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Intransitive Preferences'],
        explanation: 'LLM judges on AlpacaEval in 2025 showed non-transitive preferences, so a ranking against one baseline changed with the baseline. Round-robin comparisons scored with a Bradley-Terry model gave more reliable rankings.'
    },
    {
        setup: 'Your team plans to debias a judge by fine-tuning it on curated preference pairs.',
        question: 'What did a 2024 study find that this buys?',
        a: 'Nothing beyond prompting',
        b: 'Worse general accuracy',
        c: 'Robustness to known biases',
        e: 'Faster judging only',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Debiased Fine-Tuning'],
        explanation: 'A 2024 study identified six bias types in judge models and built a debiased preference dataset. Judges fine-tuned on it became significantly more robust against those biases and improved in most evaluation scenarios.'
    },
    {
        setup: 'You plan to average the scores of nine judges into one quality verdict.',
        question: 'How much did nine judges agree in a 2026 study?',
        a: 'Almost perfectly',
        b: 'Like trained humans',
        c: 'Barely above zero',
        e: 'Better than humans',
        mmr: 400,
        tags: ['Judge Validation', 'Judge Fingerprints'],
        explanation: 'Nine judges in 2026 reached a Krippendorff alpha of 0.042 with each other while each stayed self-consistent. In 2026, 12 judges from four providers spread over 15 to 33 percent of the score range, against about 1 percent between trained humans.'
    },
    {
        setup: 'Your summarization team swaps a criteria-specific metric for an open-weight LLM judge.',
        question: 'How did open judges fare against such metrics?',
        a: 'Far better',
        b: 'Exactly equal',
        c: 'Often worse',
        e: 'Always perfect',
        mmr: 400,
        tags: ['Judge Validation', 'Open Judges'],
        explanation: 'A 2025 multilingual summary meta-evaluation found proprietary judges correlating best with human ratings, then criteria-specific metrics, while open-weight judges did poorly. The judge, not the method, decides the gain.'
    },
    {
        setup: 'Your judge nearly matches a small human sample, and you run significance tests on raw judge scores.',
        question: 'Which fix did a 2026 simulation recommend?',
        a: 'Use more judges',
        b: 'Trust raw scores',
        c: 'Calibrate with human labels',
        e: 'Lower the threshold',
        mmr: 400,
        tags: ['Judge Validation', 'Calibrated Inference'],
        explanation: 'A 2026 Monte Carlo study found statistics on raw judge scores inflate false positives, with the risk peaking when human-judge agreement looks almost perfect. A small human-labeled calibration set corrects the bias, as a 2025 plug-in correction also showed.'
    },
    {
        setup: 'Your classification eval runs three times, and you build confidence intervals from those runs.',
        question: 'What coverage did instance-level intervals reach with three runs?',
        a: 'No coverage',
        b: 'Half coverage',
        c: 'Full coverage',
        e: 'Random coverage',
        mmr: 400,
        tags: ['Repeatability', 'Interval Coverage'],
        explanation: 'On 2025 classification tasks, intervals built from instance-level predictions reached full empirical coverage with three runs, while traditional methods reached at most 63 percent even with eight. Several generations per item also lowered variance in a 2025 hierarchical model.'
    },
    {
        setup: 'Your pairwise judge flips its verdict on some questions across identical trials.',
        question: 'How often did 2026 judges flip on average?',
        a: 'Never',
        b: 'About 1 percent',
        c: 'About 14 percent',
        e: 'About 60 percent',
        mmr: 400,
        tags: ['Repeatability', 'Pairwise Flips'],
        explanation: 'GPT-4o-mini and GPT-4.1-mini flipped pairwise preferences on 13.6 percent of identical trials in 2026, with 28 percent of questions above a 20 percent flip rate. Deterministic decoding reduced the flips without ending them.'
    },
    {
        setup: 'You plan to adopt a vendor\'s newer model because its overall score improved.',
        question: 'What did GPT-4o regress on in a 2025 study?',
        a: 'Overall correctness',
        b: 'Syntax only',
        c: 'Missing import handling',
        e: 'Nothing at all',
        mmr: 400,
        tags: ['Repeatability', 'Regression Areas'],
        explanation: 'A 2025 regression framework found GPT-4o regressing up to 50 percent on handling missing imports against GPT-3.5-turbo, and GPT-4o-mini up to 80 percent slower than GPT-4o. Targeted tests catch what overall scores hide.'
    },
    {
        setup: 'You mask a wrong option in MMLU items and ask GPT-4 to fill it in.',
        question: 'What exact match rate did GPT-4 reach in 2023?',
        a: 'Near zero',
        b: 'About 5 percent',
        c: 'About 57 percent',
        e: 'Exactly 100 percent',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Slot Guessing'],
        explanation: 'In 2023, ChatGPT guessed the masked wrong option of MMLU items with 52 percent exact match and GPT-4 with 57 percent. Reconstructing content no one could infer points to memorized test data.'
    },
    {
        setup: 'Your team adds benchmark answers, with augmented explanations, during instruction tuning.',
        question: 'How well do current detectors catch this?',
        a: 'Reliably',
        b: 'Perfectly',
        c: 'Poorly',
        e: 'Instantly',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Instruction-Tuning Leaks'],
        explanation: 'Five detection approaches tested against four state-of-the-art LLMs in 2024 had notable difficulty with contamination added during instruction fine-tuning with answer augmentation, and agreed little with each other.'
    },
    {
        setup: 'You perturb the variables in GSM8K problems so that each run sees fresh numbers.',
        question: 'What does that approach mitigate?',
        a: 'Label errors',
        b: 'Judge bias',
        c: 'Contamination effects',
        e: 'Prompt length',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Variable Perturbation'],
        explanation: 'Sampling new variable values for GSM8K, ARC, CommonsenseQA and TruthfulQA in 2024 gave a more accurate assessment and mitigated contamination. In 2025, meaning-preserving rewrites lowered every tested model\'s score.'
    },
    {
        setup: 'You audit an LLM benchmark against the psychometric idea of construct validity.',
        question: 'Which benchmark parts did a 2025 review flag?',
        a: 'Only the licenses',
        b: 'Only the authors',
        c: 'Tasks, phenomena and metrics',
        e: 'Only file formats',
        mmr: 400,
        tags: ['Benchmark Validity', 'Validity Review'],
        explanation: 'A 2025 systematic review by 29 experts of 445 LLM benchmarks found patterns in the measured phenomena, the tasks and the scoring metrics that undermine the claims made from them. A 2024 review of 23 benchmarks found similar gaps.'
    },
    {
        setup: 'Your arena lacks bot protection, and an attacker can tell which model wrote a reply.',
        question: 'Roughly how many votes did manipulation need?',
        a: 'Millions of votes',
        b: 'Exactly one vote',
        c: 'About a thousand',
        e: 'Half of all',
        mmr: 400,
        tags: ['Benchmark Validity', 'Vote Manipulation'],
        explanation: 'In a simulated offline Chatbot Arena in 2025, an attacker who identified the model behind a reply with over 95 percent accuracy could shift the leaderboard with about a thousand votes. Hundreds of rigged votes also raised a target model in 2025.'
    },
    {
        setup: 'You compare the robustness of crowd-voted Chatbot Arena and expert-labeled MT-bench rankings.',
        question: 'Which ranking was more robust to dropped data?',
        a: 'Chatbot Arena',
        b: 'Neither one',
        c: 'Expert MT-bench',
        e: 'Both equally',
        mmr: 400,
        tags: ['Benchmark Validity', 'Expert Labels'],
        explanation: 'In 2025, dropping 0.003 percent of preferences could change Chatbot Arena\'s top model, while rankings from MT-bench\'s expert annotators and curated prompts were notably more robust. Neither crowd nor judge preferences were systematically more fragile.'
    },
    {
        setup: 'Your evaluation table ranks eight models from a small prompt set.',
        question: 'Which part of the ranking held under a bootstrap?',
        a: 'Only the top',
        b: 'The whole table',
        c: 'Only the bottom',
        e: 'Only the middle',
        mmr: 400,
        tags: ['Building Eval Sets', 'Rank Certainty'],
        explanation: 'Under a joint cluster bootstrap in 2026, only the bottom of an eight-model table held firm, while the top two kept their rank in 68 percent of replicates. Nominal differences among top anatomy models in 2025 did not survive multiplicity control.'
    },
    {
        setup: 'Your evaluator correlates weakly with humans, and stakeholders still want a confident ranking.',
        question: 'What compensates for the low correlation?',
        a: 'A smaller set',
        b: 'One more prompt',
        c: 'More evaluation items',
        e: 'Higher temperature',
        mmr: 400,
        tags: ['Building Eval Sets', 'Correlation Trade-Off'],
        explanation: 'A 2024 Monte Carlo study showed a trade-off curve between evaluator correlation and eval set size: a modest increase in items makes up for lost correlation, and hundreds of items gave confident rankings.'
    },
    {
        setup: 'A systematic-review study tunes its LLM prompt on the data it later reports accuracy for.',
        question: 'Which safeguard was missing in 99.8 percent of tasks?',
        a: 'Model naming',
        b: 'Ethics approval',
        c: 'Test-set locking',
        e: 'Code release',
        mmr: 400,
        tags: ['Building Eval Sets', 'Leakage Safeguards'],
        explanation: 'A 2026 review of 229 studies and 440 tasks found that locking the test set before prompt optimization went unreported in 99.8 percent of tasks. Only 13.2 percent of 159 medical studies reported test-data independence in 2025.'
    },
    {
        setup: 'A 2026 audit of 21 judges measures verbosity bias under one pairwise rubric.',
        question: 'How large was the verbosity bias?',
        a: 'Very large',
        b: 'Larger than position',
        c: 'Quite small overall',
        e: 'Over 0.5',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Verbosity Size'],
        explanation: 'A 21-judge audit through April 2026 measured verbosity bias below 0.011 under a single pairwise rubric. Verbosity bias in 2025 and 2026 judges is model-specific: some families prefer longer answers and Claude preferred concise ones.'
    },
    {
        setup: 'A colleague proposes greedy decoding for the judge to make its grades more accurate.',
        question: 'What does greedy judging mainly improve?',
        a: 'Grading accuracy',
        b: 'Human alignment',
        c: 'Run consistency',
        e: 'Bias removal',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Greedy Judging'],
        explanation: 'In 2025 open models, sampled judging aligned better with human preferences than greedy judging. A 2026 study found that higher temperature exposed uncertainty that greedy decoding hid. Lower temperature buys consistency rather than accuracy.'
    },
    {
        setup: 'Your judge was never told which of the graded answers it wrote.',
        question: 'Can it still tell its own outputs apart?',
        a: 'Never without labels',
        b: 'Only after training',
        c: 'Yes, above chance',
        e: 'Only for code',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Spotting Own Output'],
        explanation: 'Out of the box in 2024, GPT-4 and Llama 2 distinguished their own outputs from other models and from people with non-trivial accuracy. The stronger that self-recognition, the stronger the self-preference.'
    },
    {
        setup: 'Selective evaluation escalates low-confidence judge verdicts to people, using Mistral-7B as the judge.',
        question: 'What did that approach guarantee in 2024?',
        a: 'Zero human work',
        b: 'Perfect accuracy',
        c: 'High human agreement',
        e: 'Half the cost',
        mmr: 400,
        tags: ['Judge Validation', 'Selective Evaluation'],
        explanation: 'Selective evaluation with confidence-based escalation guaranteed over 80 percent human agreement using Mistral-7B in 2024. In 2026, routing low-agreement answers to people cut manual grading by 40 to 90 percent.'
    },
    {
        setup: 'Your best code judge is GPT-4-turbo, grading whether Java and Python methods are correct.',
        question: 'How reliable were its correctness verdicts?',
        a: 'Nearly flawless',
        b: 'Better than experts',
        c: 'Often wrong',
        e: 'Always lenient',
        mmr: 400,
        tags: ['Judge Validation', 'Code Correctness'],
        explanation: 'In 2025, the best code judge, GPT-4-turbo, still often misjudged whether Java and Python methods were correct. On hard correctness pairs in 2024, GPT-4o scored only slightly above random.'
    },
    {
        setup: 'Your team still scores generated code with lexical answer matching across many models.',
        question: 'How did lexical matching correlate with humans?',
        a: 'Strongly',
        b: 'Perfectly',
        c: 'Poorly',
        e: 'Inversely',
        mmr: 400,
        tags: ['Judge Validation', 'Lexical Matching'],
        explanation: 'Lexical answer matching correlated poorly with human judgment across 36 models and 15 tasks in 2026. Judges that output a score directly beat ChrF++ by a wide margin on 2024 code tasks.'
    },
    {
        setup: 'Your team reports avg@N and pass@k from a handful of trials on AIME.',
        question: 'What does a posterior interval add?',
        a: 'Higher scores',
        b: 'Faster sampling',
        c: 'Explicit uncertainty',
        e: 'Larger k values',
        mmr: 400,
        tags: ['Repeatability', 'Posterior Intervals'],
        explanation: 'A 2025 Bayesian framework replaced pass@k with posterior estimates and credible intervals, gave more stable rankings at small sample counts and showed when an observed gap was noise.'
    },
    {
        setup: 'You compare training choices with small 7B models on MMLU in multiple-choice format.',
        question: 'What reduced seed variance for those models?',
        a: 'Item response theory',
        b: 'More answer options',
        c: 'Completion-style framing',
        e: 'Higher temperature',
        mmr: 400,
        tags: ['Repeatability', 'Variance Reduction'],
        explanation: 'A 2024 study found that framing choice tasks such as MMLU as completion tasks often reduced variance for models of about 7B, while item response theory struggled to reduce it.'
    },
    {
        setup: 'Your model repeats one answer across runs, and that answer matches no annotation.',
        question: 'What does high reproducibility show here?',
        a: 'High overall accuracy',
        b: 'Low hidden bias',
        c: 'Stable behavior only',
        e: 'Good confidence calibration',
        mmr: 400,
        tags: ['Repeatability', 'Reproducibility Limits'],
        explanation: 'Eight open models in 2026 showed that reproducibility could not be read as accuracy when checked against annotations. In 2025, eleven LLMs repeated the same wrong option on some anatomy items.'
    },
    {
        setup: 'A 13B model trains on rephrased test samples from MMLU, GSM8K and HumanEval.',
        question: 'Which model did it match?',
        a: 'Random baseline',
        b: 'Small 1B model',
        c: 'GPT-4 itself',
        e: 'No other model',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Rephrased Samples'],
        explanation: 'In 2023, a 13B model trained on rephrased test samples matched GPT-4 because n-gram decontamination missed the paraphrases. Translated test sets also evaded overlap detection in 2024.'
    },
    {
        setup: 'Your eval team selects the best checkpoint by its score on the test set itself.',
        question: 'Which leakage route does that create?',
        a: 'Direct data leakage',
        b: 'User prompt leakage',
        c: 'Overfitting through selection',
        e: 'No leakage at all',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Selection Leakage'],
        explanation: 'A 2024 study of code generation test sets named three leakage routes: direct leakage, indirect leakage through synthetic data, and overfitting to the evaluation set during model selection. It released a new uncontaminated benchmark as a result.'
    },
    {
        setup: 'You compare SFT and GRPO after contaminated pretraining of the same checkpoint.',
        question: 'Which one also inflated uncontaminated counterpart tasks?',
        a: 'Neither method',
        b: 'SFT only',
        c: 'GRPO only',
        e: 'Both equally',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Post-Training Effects'],
        explanation: 'In 2026 Qwen2.5 and Gemma3 experiments, SFT resurfaced leaked information only on the contaminated tasks, while GRPO also inflated performance on uncontaminated counterparts such as GSMPlus and HumanEval.'
    },
    {
        setup: 'Frontier models fail some elementary math word problems on a platinum benchmark.',
        question: 'Why did the original benchmark hide these failures?',
        a: 'It had no math',
        b: 'It was too hard',
        c: 'It had label errors',
        e: 'It used old models',
        mmr: 400,
        tags: ['Benchmark Validity', 'Masked Failures'],
        explanation: 'Pervasive label errors and ambiguity in 15 popular benchmarks hid unreliable behavior that platinum revisions exposed in 2025. A saturated-looking score can hide simple failures.'
    },
    {
        setup: 'A 2026 radiology review checks whether LLM studies gave the model version.',
        question: 'What share of studies specified the version?',
        a: 'All of them',
        b: 'About 90 percent',
        c: 'About 28 percent',
        e: 'None at all',
        mmr: 400,
        tags: ['Benchmark Validity', 'Version Reporting'],
        explanation: 'Of 246 radiology LLM studies reviewed in 2026, all named the model but only 27.6 percent specified the version and 35.8 percent the access date. Reporting gaps leave scores unreproducible.'
    },
    {
        setup: 'You average a benchmark score while ignoring correlations among its items.',
        question: 'What can those correlations change?',
        a: 'Nothing',
        b: 'Only the means',
        c: 'Model rankings',
        e: 'Item counts',
        mmr: 400,
        tags: ['Benchmark Validity', 'Item Correlations'],
        explanation: 'A 2024 study of major benchmarks found that items are not a random sample of one use case, and correlations among items changed model rankings. Arena prompts in 2026 also skewed toward some topics.'
    },
    {
        setup: 'Experts, lay users and an LLM each draft evaluation criteria for the same task.',
        question: 'What happened between early and late criteria?',
        a: 'They never changed',
        b: 'They grew identical',
        c: 'They drifted, then converged',
        e: 'They became vague',
        mmr: 400,
        tags: ['Building Eval Sets', 'Staged Criteria'],
        explanation: 'A 2024 study of staged evaluation found criteria drifting between the stages before and after reading outputs, with convergence in the later stage. EvalGen users in 2024 also refined criteria as they graded.'
    },
    {
        setup: 'You audit a hallucination benchmark where strong models disagree with the original labels.',
        question: 'Whom did 2026 adjudicators often side with?',
        a: 'The original labels',
        b: 'Neither side',
        c: 'The models',
        e: 'A coin flip',
        mmr: 400,
        tags: ['Building Eval Sets', 'Adjudication'],
        explanation: 'Re-adjudicating conflicted QAGS-C and SummEval samples in 2026, human adjudicators often sided with GPT-5 Mini and Gemini 2.5 Flash over the original labels when the models gave explicit reasoning. Model disagreement points to label errors.'
    },
    {
        setup: 'You use reasoning models trained with verifiable rewards to label items where annotators disagree.',
        question: 'What did that reasoning do to disagreement modeling?',
        a: 'Improved it greatly',
        b: 'Had no effect',
        c: 'Degraded it',
        e: 'Solved it fully',
        mmr: 400,
        tags: ['Building Eval Sets', 'Reasoning Annotators'],
        explanation: 'Across 60 setups in 2025, reasoning trained with verifiable rewards degraded how well LLMs modeled human disagreement, while plain chain of thought helped RLHF models. LLM labels miss the spread of human judgment.'
    },
    {
        setup: 'Two papers compare alignment methods with the same judge but different prompt templates.',
        question: 'Why can their conclusions disagree?',
        a: 'Judges are deterministic',
        b: 'Methods are identical',
        c: 'Templates shift judge reliability',
        e: 'Datasets were shared',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Cross-Paper Comparisons'],
        explanation: 'A 2024 evaluation of LLM judges on alignment tasks found that prompt templates significantly changed judge performance, which can make comparisons between alignment methods inconsistent.'
    },
    {
        setup: 'A judge\'s long explanation walks through the rubric criteria one by one.',
        question: 'What does that explanation guarantee about its score?',
        a: 'That it is substantive',
        b: 'That it is calibrated',
        c: 'Nothing about its basis',
        e: 'That it is unbiased',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Explanations'],
        explanation: 'In 2026, judges produced sophisticated critiques while anchoring their scores on surface heuristics shared across judges, and high-quality outputs got the least consistent evaluations. A rubric-shaped explanation does not show a substantive score.'
    },
    {
        setup: 'Your judging pipeline uses Claude Sonnet 4, and finance wants a cheaper option.',
        question: 'What did a debiased Gemini 2.5 Flash reach against it?',
        a: 'Far lower agreement',
        b: 'Half the agreement',
        c: 'Slightly higher agreement',
        e: 'No agreement at all',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Cheaper Judges'],
        explanation: 'In a 2026 study, debiased Gemini 2.5 Flash reached 71.0 percent agreement against 69.5 percent for Claude Sonnet 4, at about one fifteenth of the cost. Debiasing can matter more than judge size.'
    },
    {
        setup: 'After a rubric repair, your judges agree with each other more often than before.',
        question: 'What does the higher consensus show about accuracy?',
        a: 'It rose greatly',
        b: 'It rose slightly',
        c: 'Nothing on its own',
        e: 'It became perfect',
        mmr: 400,
        tags: ['Judge Validation', 'Consensus Is Not Accuracy'],
        explanation: 'In a preregistered 2026 study, selecting rubric clauses by judge disagreement raised agreement among five judges, but agreement with expert ratings showed no detectable change. Consensus among judges is not evidence of accuracy.'
    },
    {
        setup: 'Your team judges multilingual summaries with an open-source LLM to save money.',
        question: 'How did open judges compare in 2025?',
        a: 'Best of all methods',
        b: 'Equal to proprietary',
        c: 'Below criteria metrics',
        e: 'Perfect on coherence',
        mmr: 400,
        tags: ['Judge Validation', 'Multilingual Summaries'],
        explanation: 'On 2,040 multilingual summaries in 2025, proprietary judges had the highest correlation with human judgments, criteria-specific metrics came next, and open-source judges performed poorly.'
    },
    {
        setup: 'Your 2025 judge accepts a wrong code fix as valid feedback.',
        question: 'Which judge failure does that illustrate?',
        a: 'Harshness',
        b: 'Position bias',
        c: 'Leniency',
        e: 'Self-preference',
        mmr: 400,
        tags: ['Judge Validation', 'Leniency'],
        explanation: 'Judges are lenient: on 366 Python programs in 2025 they accepted valid feedback 96 percent of the time but rejected invalid feedback under 25 percent of the time. Leniency appeared across 13 judges in 2024 too.'
    },
    {
        setup: 'Some 2026 frontier models no longer accept a temperature setting at all.',
        question: 'What does that remove for judge reproducibility?',
        a: 'Nothing important here',
        b: 'Latency control only',
        c: 'A key mitigation',
        e: 'Model choice entirely',
        mmr: 400,
        tags: ['Repeatability', 'Deprecated Temperature'],
        explanation: 'Claude Opus 4.7 and 4.8 deprecated the temperature setting, so the usual step of pinning a judge at temperature zero is gone. Even pinned judges flipped about 5 percent of verdicts in 2026.'
    },
    {
        setup: 'You plan to compare five models with one deterministic run each.',
        question: 'What did ten runs show about such settings in 2024?',
        a: 'Identical outputs',
        b: 'Identical accuracy',
        c: 'Accuracy still varied',
        e: 'Only formats varied',
        mmr: 400,
        tags: ['Repeatability', 'Deterministic Myths'],
        explanation: 'Five 2024 models configured to be deterministic varied by up to 15 percent in accuracy across ten runs on eight tasks, with up to a 70 percent gap between the best and worst possible runs.'
    },
    {
        setup: 'Your test for an LLM feature passes only if 9 of 10 runs succeed.',
        question: 'What kind of test oracle is that?',
        a: 'An atomic oracle',
        b: 'A random oracle',
        c: 'An aggregated oracle',
        e: 'A manual oracle',
        mmr: 400,
        tags: ['Repeatability', 'Aggregated Oracles'],
        explanation: 'A 2025 taxonomy of LLM test design separated atomic oracles, judging one run, from aggregated oracles over many runs, and found current tools lacking explicit aggregation. Correctness is a distribution.'
    },
    {
        setup: 'A 2024 study builds a fresh grade-school math set in the style of GSM8K.',
        question: 'Which models dropped up to 8 percent on it?',
        a: 'Only frontier models',
        b: 'No model at all',
        c: 'Several model families',
        e: 'Every model equally',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Fresh Test Sets'],
        explanation: 'On a fresh GSM8K-style set in 2024, several model families dropped up to 8 percent while frontier models showed minimal overfitting. Contamination does not inflate every model or benchmark equally.'
    },
    {
        setup: 'You compare contamination gains for 1B and 8B models across languages.',
        question: 'How large did the 8B inflation reach in BLEU?',
        a: 'About 1 point',
        b: 'About 3 points',
        c: 'Up to 30 points',
        e: 'Over 90 points',
        mmr: 400,
        tags: ['Benchmark Contamination', 'BLEU Inflation'],
        explanation: 'In a controlled 2025 machine translation study, contamination inflated BLEU up to 30 points for an 8B model, 2.5 times the inflation for a 1B model. Larger models also gained more in 2023.'
    },
    {
        setup: 'You evolve HumanEval into new problems for 51 models.',
        question: 'What else changed besides the average score?',
        a: 'Nothing else',
        b: 'Only runtimes',
        c: 'The model rankings',
        e: 'The test count',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Reordered Rankings'],
        explanation: 'Evolving HumanEval in 2024 cut the 51 models\' scores by 39.4 percent on average and reordered their rankings. The result mixes contamination with overfitting to the problem style.'
    },
    {
        setup: 'An LLM rewrites LiveCodeBench problems while keeping the same source material.',
        question: 'What happened to the post-cutoff score drop?',
        a: 'It grew sharply',
        b: 'It stayed the same',
        c: 'It disappeared entirely',
        e: 'It reversed sign',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Temporal Signals'],
        explanation: 'A 2025 study showed that a simple LLM rewrite of the same LiveCodeBench problems removed the post-cutoff decay. The temporal signal depends on how the questions are built.'
    },
    {
        setup: 'Sub-1-percent perturbations are applied to seven pairwise-comparison datasets.',
        question: 'What changed in many of them?',
        a: 'Nothing at all',
        b: 'Only vote counts',
        c: 'The top-ranked model',
        e: 'The dataset size',
        mmr: 400,
        tags: ['Benchmark Validity', 'Targeted Perturbations'],
        explanation: 'A 2026 framework showed modern Bradley-Terry leaderboards non-robust: targeted perturbations under 1 percent changed the top-ranked model, degraded rank consistency and altered confidence intervals.'
    },
    {
        setup: 'Over time, two providers each received about a fifth of all arena data.',
        question: 'What did that data asymmetry encourage?',
        a: 'Better general quality',
        b: 'Fewer model tests',
        c: 'Arena-specific overfitting',
        e: 'Lower arena scores',
        mmr: 400,
        tags: ['Benchmark Validity', 'Arena Overfitting'],
        explanation: 'A 2025 audit found that access to arena data yielded relative gains of up to 112 percent on the arena distribution, driving overfitting to arena-specific dynamics rather than general model quality.'
    },
    {
        setup: 'You review a benchmark that claims to measure safety and robustness.',
        question: 'What property did a 2025 review find often missing?',
        a: 'Large size',
        b: 'Public release',
        c: 'Construct validity',
        e: 'A leaderboard',
        mmr: 400,
        tags: ['Benchmark Validity', 'Abstract Constructs'],
        explanation: 'Measuring abstract phenomena such as safety and robustness needs strong construct validity. A 2025 review of 445 benchmarks found patterns in phenomena, tasks and metrics that undermine it.'
    },
    {
        setup: 'You curate 1,573 eval prompts across 14 categories with clustering and stratified sampling.',
        question: 'How did its agreement with Chatbot Arena compare?',
        a: 'Worse than AlpacaEval',
        b: 'Equal to MT-Bench',
        c: 'Higher than Arena-Hard',
        e: 'Unmeasured',
        mmr: 400,
        tags: ['Building Eval Sets', 'Stratified Curation'],
        explanation: 'A 2024 domain-specific evaluation set of 1,573 samples reached 84 percent agreement with Chatbot Arena, 9 points better than Arena-Hard and 20 better than AlpacaEval 2.0 LC, with 84 percent separability.'
    },
    {
        setup: 'Your code models show similar pass@k with and without a thinking mode.',
        question: 'What can an error taxonomy still reveal?',
        a: 'Nothing more',
        b: 'Only latency',
        c: 'Severity shifts',
        e: 'The model size',
        mmr: 400,
        tags: ['Building Eval Sets', 'Error Severity'],
        explanation: 'A 2026 cross-benchmark error taxonomy showed thinking modes changing the composition and severity of code-generation failures in ways that pass@k alone obscured.'
    },
    {
        setup: 'Your judge pipeline scores each pair once, always with the newer model\'s answer first.',
        question: 'What does that design build into the results?',
        a: 'Fair comparisons',
        b: 'Lower costs only',
        c: 'Position advantage',
        e: 'Random noise only',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Fixed Order Design'],
        explanation: 'Order alone let Vicuna-13B beat ChatGPT on 66 of 80 queries in 2023. A fixed order hands one side the slot the judge prefers, while scoring both orders and combining them removes much of it.'
    },
    {
        setup: 'You audit why a judge rates its own family\'s answers higher than people do.',
        question: 'Which capability did a 2024 study link to that?',
        a: 'Longer context',
        b: 'Faster decoding',
        c: 'Self-recognition ability',
        e: 'Tool use',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Mechanism'],
        explanation: 'A 2024 study found a linear correlation between how well GPT-4 and Llama 2 recognized their own outputs and how strongly they preferred them, and controlled experiments resisted the simple confounders.'
    },
    {
        setup: 'Your learning platform shows the grading model each learner\'s history to personalize feedback.',
        question: 'What did a 2026 study recommend for scoring?',
        a: 'Use the history',
        b: 'Score twice daily',
        c: 'Separate scoring from history',
        e: 'Hide the rubric',
        mmr: 400,
        tags: ['Judge Bias & Mitigation', 'Score Isolation'],
        explanation: 'In 2026, student-history metadata changed the score for the same answer despite instructions to ignore it, so the authors recommended separating answer-based scoring from personalization and testing score invariance.'
    },
    {
        setup: 'Your clinical team evaluates generated notes with ROUGE alone.',
        question: 'What did a 2025 review recommend instead?',
        a: 'BLEU alone',
        b: 'Longer references',
        c: 'Layered evaluation',
        e: 'Fewer test cases',
        mmr: 400,
        tags: ['Judge Validation', 'Layered Evaluation'],
        explanation: 'A 2025 review of 37 clinical-note studies found lexical metrics insufficient on their own, penalizing paraphrases, and recommended layering semantic metrics, LLM evaluators and targeted human review.'
    },
    {
        setup: 'You report Pearson r, Spearman rho and kappa for one binary judge.',
        question: 'What really fixes what an agreement number estimates?',
        a: 'The metric name',
        b: 'The judge size',
        c: 'The measurement protocol',
        e: 'The dataset title',
        mmr: 400,
        tags: ['Judge Validation', 'Measurement Protocol'],
        explanation: 'A 2026 analysis treated judge agreement as a measurement protocol: the scale, retained cases, abstentions and pooling decide what a reported number estimates, and protocol alone moved accuracy from 0.551 to 0.899.'
    },
    {
        setup: 'You evaluate translated and cross-lingual answers with ROUGE-L.',
        question: 'How reliable was ROUGE-L there in 2024?',
        a: 'Highly reliable',
        b: 'Perfectly reliable',
        c: 'Quite unreliable',
        e: 'Fully calibrated',
        mmr: 400,
        tags: ['Judge Validation', 'Cross-Lingual Scoring'],
        explanation: 'A 2024 meta-evaluation of instruction-tuned LLMs found ROUGE-L tracking people on short English answers but unreliable on free-form and cross-lingual tasks. Overlap metrics correlate poorly with humans on open-ended generation.'
    },
    {
        setup: 'You set your pairwise judge to deterministic decoding to stop its verdicts from flipping.',
        question: 'What does deterministic decoding alone do to the flips?',
        a: 'Ends them entirely',
        b: 'Doubles them',
        c: 'Reduces them partly',
        e: 'Has no effect',
        mmr: 400,
        tags: ['Repeatability', 'Decoding Limits'],
        explanation: 'With GPT-4o-mini and GPT-4.1-mini in 2026, deterministic decoding reduced but did not eliminate inconsistency, and pairwise verdicts flipped on 13.6 percent of identical trials on average.'
    },
    {
        setup: 'A paper\'s headline result is pass@256 on a numeric-answer math benchmark.',
        question: 'What should a reader ask for alongside it?',
        a: 'Larger k values',
        b: 'Fewer samples',
        c: 'Reliability thresholds',
        e: 'Longer answers',
        mmr: 400,
        tags: ['Repeatability', 'Reading Pass Rates'],
        explanation: 'On tasks with discrete answers, pass@k at large k reflects the chance of a hit in the limit of many trials. A 2025 study proposed counting problems solved by at least a set share of samples, which changed method rankings.'
    },
    {
        setup: 'Two models differ by two points on AIME from eight samples each.',
        question: 'What does a credible interval tell you?',
        a: 'The winner for sure',
        b: 'The best prompt',
        c: 'The gap\'s significance',
        e: 'The model size',
        mmr: 400,
        tags: ['Repeatability', 'Credible Intervals'],
        explanation: 'A 2025 Bayesian evaluation framework showed when an observed gap is statistically meaningful, through non-overlapping credible intervals, and when it is noise, at far smaller sample counts than pass@k needs.'
    },
    {
        setup: 'Some contest problems are far more popular on GitHub than others.',
        question: 'How did GPT pass rates relate to that popularity?',
        a: 'Fell with popularity',
        b: 'Showed no relation',
        c: 'Rose with popularity',
        e: 'Varied at random',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Popularity Effects'],
        explanation: 'For GPT models in 2023, pass rates tracked how popular a problem was on GitHub. In 2024, models scored significantly higher on code benchmark items whose solutions appeared in open corpora.'
    },
    {
        setup: 'Researchers paste benchmark items into a closed model\'s chat during their studies.',
        question: 'How many samples did a review of 255 papers count?',
        a: 'No leaked samples',
        b: 'About 4,700 samples',
        c: 'About 4.7 million',
        e: 'Exactly 263 samples',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Research Leakage'],
        explanation: 'A 2024 analysis of 255 papers estimated that GPT-3.5 and GPT-4 were exposed to about 4.7 million samples from 263 benchmarks in their first year, through data users sent to the models.'
    },
    {
        setup: 'A provider\'s model card says detectors found no benchmark contamination.',
        question: 'Why is that weak evidence of clean training?',
        a: 'Detectors are perfect',
        b: 'Cards are audited',
        c: 'Detectors are evadable',
        e: 'Benchmarks never leak',
        mmr: 400,
        tags: ['Benchmark Contamination', 'Model Card Claims'],
        explanation: 'A 2024 study showed deliberate contamination inflating scores while evading every current detector, and another 2024 study found detectors inconsistent and blind to contamination from instruction tuning.'
    },
    {
        setup: 'Your team plans to retire a benchmark because frontier models score near 100 percent.',
        question: 'What might a cleaned version still expose?',
        a: 'Nothing new',
        b: 'Better scores',
        c: 'Remaining failures',
        e: 'Fewer items',
        mmr: 400,
        tags: ['Benchmark Validity', 'Before Retiring'],
        explanation: 'Platinum revisions of 15 popular benchmarks in 2025 removed label errors and ambiguity and still exposed frontier model failures on simple tasks, with consistent patterns of problems the models struggled on.'
    },
    {
        setup: 'Your benchmark collapses a five-annotator vote into one label per item.',
        question: 'What information does that discard?',
        a: 'The item text',
        b: 'The model output',
        c: 'The human disagreement',
        e: 'The label names',
        mmr: 400,
        tags: ['Benchmark Validity', 'Collapsed Votes'],
        explanation: 'Consensus-only labels overstated model capabilities where annotators disagreed in 2025, and label noise moved performance estimates by more than 4 percent for ChatGPT in 2024.'
    },
    {
        setup: 'You review whether LLM papers state the date they queried the model.',
        question: 'What share of papers stated an evaluation date?',
        a: 'All of them',
        b: 'About 90 percent',
        c: 'About 18 percent',
        e: 'None at all',
        mmr: 400,
        tags: ['Benchmark Validity', 'Evaluation Dates'],
        explanation: 'A 2026 bibliometric audit found an explicit evaluation date in only 18.4 percent of full-text LLM papers. Model version, randomness handling and temperature were also often missing in 2025 and 2026 reviews.'
    },
    {
        setup: 'Your team plans to evaluate HELM and AlpacaEval with tiny curated subsets.',
        question: 'What did 2024 tiny benchmarks reproduce?',
        a: 'No results',
        b: 'Only rankings of weak models',
        c: 'The original evaluation results',
        e: 'Only costs',
        mmr: 400,
        tags: ['Building Eval Sets', 'Tiny Benchmarks'],
        explanation: 'tinyBenchmarks in 2024 released small versions of the Open LLM Leaderboard, MMLU, HELM and AlpacaEval 2.0 that reliably reproduced the original evaluation results for models like those used to build them.'
    },
    {
        setup: 'You compare benchmarks by how well they separate models and match human rankings.',
        question: 'Which benchmark separated models three times better than MT-Bench?',
        a: 'AlpacaEval 2.0',
        b: 'MMLU',
        c: 'Arena-Hard-Auto',
        e: 'HumanEval',
        mmr: 400,
        tags: ['Building Eval Sets', 'Separability'],
        explanation: 'Arena-Hard-Auto, 500 prompts curated from crowdsourced data in 2024, gave three times higher separation of model performance than MT-Bench and 98.6 percent correlation with human preference rankings.'
    },
    {
        setup: 'Your reward-model evaluation assumes that annotator disagreement is simple noise.',
        question: 'What did a 2024 taxonomy show about that assumption?',
        a: 'It holds broadly',
        b: 'It is proven',
        c: 'It is mistaken',
        e: 'It is untested',
        mmr: 400,
        tags: ['Building Eval Sets', 'Noise Assumption'],
        explanation: 'A 2024 taxonomy of diverging preferences found most disagreements due to task underspecification or response style, challenging the standard assumption that annotator disagreement is noise.'
    },
];
exports.default = staffQuestions;
