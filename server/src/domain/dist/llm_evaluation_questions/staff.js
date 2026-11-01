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
];
exports.default = staffQuestions;
