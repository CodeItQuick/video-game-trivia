"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midQuestions = [
    {
        setup: 'You pin a judge to one model version, set temperature to 0, and rerun it over a whole leaderboard.',
        question: 'How often do close-call verdicts flip on rerun?',
        a: 'No flips',
        b: 'About 1 percent',
        c: 'About 40 percent',
        e: 'About 95 percent',
        mmr: 200,
        tags: ['Repeatability', 'Judge Stability'],
        explanation: 'Four frontier judges, each pinned to a fixed version at temperature 0, flipped about 5 percent of ' +
            'verdicts on average and about 40 percent on the close calls that decide leaderboard margins. A separate ' +
            'safety evaluation found borderline items that stayed non-reproducible even under forced greedy decoding. ' +
            'Rerun the judge and report how often it disagrees with itself.'
    },
    {
        setup: 'Five models are configured to be deterministic, and each one runs the same eight tasks ten times.',
        question: 'What was the largest accuracy swing between ordinary runs?',
        a: 'No swing',
        b: 'One percent',
        c: '15 percent',
        e: '90 percent',
        mmr: 200,
        tags: ['Repeatability', 'Repeated Runs'],
        explanation: 'With every setting chosen to remove randomness, accuracy still varied by up to 15 percent between ' +
            'naturally occurring runs, and the gap between the best and worst possible outcome reached 70 percent. None ' +
            'of the five models gave repeatable accuracy on every task. A single run is one sample from a distribution.'
    },
    {
        setup: 'You decontaminate training data by deleting any text whose n-grams, short runs of words, overlap a benchmark.',
        question: 'What does an n-gram overlap check miss?',
        a: 'Nothing at all',
        b: 'Only exact copies',
        c: 'Paraphrased test items',
        e: 'Very short items',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Decontamination'],
        explanation: 'Paraphrased or translated test items pass an n-gram check, and a 13B model trained on rephrased ' +
            'benchmark data reached GPT-4 level scores on MMLU, GSM8K and HumanEval. Translated test sets evaded overlap ' +
            'detection in another study. Overlap checks catch copies, not the same question in other words.'
    },
    {
        setup: 'Two benchmarks were both found in the training data of the same model.',
        question: 'How did contamination change accuracy across two leaked benchmarks?',
        a: 'Same boost everywhere',
        b: 'Lowered both scores',
        c: 'Unevenly by benchmark',
        e: 'Doubled both scores',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Score Inflation'],
        explanation: 'Contaminated C-Eval produced accuracy gains of up to 14 percent, while contaminated MMLU produced ' +
            'almost none. On a fresh math set built to match GSM8K, some model families dropped up to 8 percent and ' +
            'frontier models barely moved. Contamination is a risk to check per benchmark, not a fixed discount.'
    },
    {
        setup: 'You score generated code translations and compare an LLM judge with ChrF++, a character-overlap metric.',
        question: 'Which scorer tracks human ratings of code translations more closely?',
        a: 'ChrF++ overlap scores',
        b: 'Neither scorer closely',
        c: 'Direct judge scores',
        e: 'Both scorers equally',
        mmr: 200,
        tags: ['Judge Validation', 'Lexical Metrics'],
        explanation: 'Judges that output a score directly reached a Pearson correlation of 81.32 with human scores on code ' +
            'translation, against 34.23 for ChrF++. Across 36 models and 15 tasks, lexical answer matching correlated ' +
            'poorly with human judgment. Overlap metrics reward wording, and code can be correct in many wordings.'
    },
    {
        setup: 'You shuffle the answer-choice order on a multiple-choice benchmark and rescore every model.',
        question: 'How far can one model move in rank?',
        a: '0 places',
        b: '1 place',
        c: '8 places',
        e: '50 places',
        mmr: 200,
        tags: ['Benchmark Validity', 'Leaderboard Sensitivity'],
        explanation: 'On MMLU, changing the order of the choices or the method used to select an answer moved models by up ' +
            'to eight leaderboard positions. The models did not change. The measurement did. Small rank differences on ' +
            'a single benchmark setup are weak evidence.'
    },
    {
        setup: 'Three judges from different model families vote, and the majority verdict decides each grade.',
        question: 'What happens to biases that all three judges share?',
        a: 'They cancel out',
        b: 'They multiply',
        c: 'They largely persist',
        e: 'They reverse',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Ensembles'],
        explanation: 'A strict three-judge ensemble across Qwen, Llama and Gemma still accepted 55 percent of answers that ' +
            'a trained model had learned to slip past a single judge. Majority voting did not fix leniency, and a jury ' +
            'of frontier judges matched clinicians on only one more criterion. Votes cancel independent errors, and ' +
            'shared biases are not independent.'
    },
    {
        setup: 'You worry that your 2026 judge favors long answers, as GPT-4 judges did in 2023.',
        question: 'What do recent judge audits show about verbosity bias?',
        a: 'Universal and large',
        b: 'Fully eliminated',
        c: 'Varies by model',
        e: 'Grown much larger',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Verbosity'],
        explanation: 'Measured with length held under control, some 2025 judges preferred longer answers, Claude preferred ' +
            'concise ones and GPT-4o was neutral. A 21-judge audit measured the bias as small under one pairwise rubric. ' +
            'Test the judge you use instead of assuming the bias of an older model.'
    },
    {
        setup: 'One answer uses markdown headings and bullets. The other says the same thing in plain prose.',
        question: 'How does style bias compare with position bias?',
        a: 'Much smaller',
        b: 'Equal in size',
        c: 'Much larger',
        e: 'Not measurable',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Style Bias'],
        explanation: 'Across five judges from four providers, the preference for markdown over plain prose ranged from 0.10 ' +
            'to 0.76, while position bias stayed at 0.04 or less. Format preferences can also be taught to a reward ' +
            'model with less than 1 percent of biased data. Hold formatting constant when you compare content.'
    },
    {
        setup: 'You review the tests of an open-source LLM agent, a program where a model calls tools in a loop.',
        question: 'What do most tests in open-source agent projects look like?',
        a: 'End-to-end scenario tests',
        b: 'Large load tests',
        c: 'Mocked unit tests',
        e: 'Fuzzing campaign tests',
        mmr: 200,
        tags: ['Building Eval Sets', 'Agent Testing'],
        explanation: 'A study labeled 2,572 test methods from 240 agent modules. Most were narrow unit tests with simple ' +
            'inputs, heavy mocking and shallow checks, and few covered realistic multi-step scenarios. Interviews with ' +
            'senior practitioners found the same gaps. A green suite of this kind says little about the behavior of the ' +
            'agent.'
    },
    {
        setup: 'Your judge scores research papers, and you can afford to ask it the same question several times.',
        question: 'What does averaging its repeated scores do?',
        a: 'Adds random noise',
        b: 'Changes nothing measurable',
        c: 'Improves expert agreement',
        e: 'Doubles the bias',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Score Averaging'],
        explanation: 'Across Gemma 3, Llama 4 Scout, Qwen3 and DeepSeek R1 scoring 2,780 papers in 2025, averaging the scores of repeated identical queries helped every model agree with experts. In 2026, majority voting over 20 runs improved grades but did not remove underscoring.'
    },
    {
        setup: 'You fine-tune a judge on preference pairs built to counter known biases, such as a taste for length.',
        question: 'What happens to its robustness against those biases?',
        a: 'It drops sharply',
        b: 'It stays flat',
        c: 'It clearly improves',
        e: 'It turns random',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Debiasing Data'],
        explanation: 'A 2024 study built test cases for six bias types and a debiased preference dataset. Judge models fine-tuned on that data became significantly more robust against the biases and improved in most evaluation scenarios.'
    },
    {
        setup: 'You rewrite your judge prompt into a different template that means exactly the same thing.',
        question: 'How often did majority verdicts change in one study?',
        a: 'Never at all',
        b: 'In every case',
        c: 'In about a quarter',
        e: 'Only with typos',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Prompt Templates'],
        explanation: 'With GPT-4o-mini and GPT-4.1-mini as judges in 2026, semantically equivalent prompt templates changed the majority outcome in 25 percent of tested cases. A 2024 study also found that the template choice significantly changed judge reliability.'
    },
    {
        setup: 'Ten LLM judges agree on a verdict, so a teammate calls the verdict proven.',
        question: 'Why is that agreement weaker evidence than it looks?',
        a: 'Judges never agree',
        b: 'Ten is too few',
        c: 'Their errors correlate',
        e: 'Verdicts are random',
        mmr: 200,
        tags: ['Judge Validation', 'Correlated Errors'],
        explanation: 'In 2026, judge errors correlated at 0.21 on average, so ten judges carried about as much information as 3.5 independent ones. Ignoring the shared errors made one system look significantly better in up to 28 percent of comparisons.'
    },
    {
        setup: 'Your judge returns the same verdict on every rerun of a hard benchmark.',
        question: 'What does that consistency show on its own?',
        a: 'That it is accurate',
        b: 'That it is unbiased',
        c: 'That it repeats itself',
        e: 'That it is calibrated',
        mmr: 200,
        tags: ['Judge Validation', 'Consistency Versus Accuracy'],
        explanation: 'Among six frontier judges in 2026, the most deterministic reached perfect consistency by repeating wrong verdicts and agreed with ground truth only 51 percent of the time. Two production judges in 2026 combined test-retest reliability above 0.95 with severe position bias.'
    },
    {
        setup: 'Two teams report one judge\'s accuracy against human labels, but each excludes different cases.',
        question: 'How far apart can their reported numbers be?',
        a: 'Always exactly identical',
        b: 'Within one point',
        c: 'From 0.55 to 0.90',
        e: 'Within five points',
        mmr: 200,
        tags: ['Judge Validation', 'Agreement Protocol'],
        explanation: 'A 2026 reanalysis of three published judge evaluations showed that protocol choices alone, such as excluded cases and pooled verdicts, moved reported accuracy from 0.551 to 0.899 and carried kappa across zero. Not one verdict changed.'
    },
    {
        setup: 'Your eval scores each item from a single generation, but the budget allows five per item.',
        question: 'What does scoring five generations per item buy?',
        a: 'Nothing measurable',
        b: 'Higher scores only',
        c: 'Lower-variance estimates',
        e: 'Faster runs',
        mmr: 200,
        tags: ['Repeatability', 'Multiple Generations'],
        explanation: 'A 2025 hierarchical model over open models showed that several generations per item estimate a benchmark score more accurately and with lower variance. On 2025 classification tasks, instance-level intervals reached full coverage with three runs, where standard intervals reached at most 63 percent with eight.'
    },
    {
        setup: 'Your judge picks a winner once per pair of answers, and you act on that single verdict.',
        question: 'How many trials did a stable majority verdict need?',
        a: 'Just one',
        b: 'About three',
        c: 'About eleven',
        e: 'About fifty',
        mmr: 200,
        tags: ['Repeatability', 'Judge Trials'],
        explanation: 'With GPT-4o-mini and GPT-4.1-mini in 2026, pairwise verdicts flipped on 13.6 percent of identical trials. About 11 trials were needed for a majority vote to recover the 50-trial verdict with 95 percent probability, and 15 for high-variance questions.'
    },
    {
        setup: 'Your provider upgrades the model, and its overall benchmark score stays level.',
        question: 'What can still regress after the upgrade?',
        a: 'Nothing at all',
        b: 'Only latency',
        c: 'Specific behaviors',
        e: 'Only pricing',
        mmr: 200,
        tags: ['Repeatability', 'Upgrade Regressions'],
        explanation: 'In 2026, tests organized by risk category found regressions that overall metrics missed across several model versions. GPT-4o regressed up to 50 percent on missing imports against GPT-3.5-turbo in 2025. Rerun your own eval suite on every model change.'
    },
    {
        setup: 'You build a benchmark only from articles published after the models\' training cutoff.',
        question: 'What did such benchmarks show about memorization?',
        a: 'Heavy memorization',
        b: 'Same as old sets',
        c: 'Very little',
        e: 'Total memorization',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Fresh Content'],
        explanation: 'LatestEval in 2023 found negligible memorization on reading comprehension built from recent texts, unlike older benchmarks. LiveBench, updated monthly from recent sources, kept top 2024 models below 70 percent.'
    },
    {
        setup: 'Your test set was never posted online, but colleagues pasted its items into a closed chat API.',
        question: 'How can those items still reach a model?',
        a: 'They cannot leak',
        b: 'Only through screenshots',
        c: 'Through submitted prompts',
        e: 'Only via search engines',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Indirect Leakage'],
        explanation: 'A 2024 review of 255 papers estimated that GPT-3.5 and GPT-4 saw about 4.7 million samples from 263 benchmarks in their first year, through prompts that users sent. Code test sets also leak through synthetic training data and model selection, as a 2024 study showed.'
    },
    {
        setup: 'Some code benchmark solutions appear in open training corpora, and others do not.',
        question: 'On which items do models score significantly higher?',
        a: 'On unseen problems',
        b: 'Equally on both',
        c: 'On seen solutions',
        e: 'On shorter problems',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Seen Solutions'],
        explanation: 'Matching popular code benchmarks against open pretraining data in 2024 showed models doing significantly better on items whose solutions they had seen. For GPT models in 2023, pass rates tracked how popular a problem was on GitHub.'
    },
    {
        setup: 'A benchmark claims to measure reasoning, and you check how it defines and scores its tasks.',
        question: 'What did a review of 445 benchmarks often find?',
        a: 'Strong construct validity',
        b: 'Perfect scoring rules',
        c: 'Weak construct validity',
        e: 'Human-level baselines',
        mmr: 200,
        tags: ['Benchmark Validity', 'Construct Validity'],
        explanation: 'A 29-reviewer systematic review of 445 LLM benchmarks in 2025 found that the phenomena, tasks and scoring metrics often undermined the claims made from them. A 2024 review of 23 benchmarks and a 2025 study of medical licensing-exam benchmarks found the same.'
    },
    {
        setup: 'You test how robust Chatbot Arena\'s top spot is to its human preference data.',
        question: 'What share of dropped preferences changed the top model?',
        a: 'About half',
        b: 'About ten percent',
        c: 'About 0.003 percent',
        e: 'About 25 percent',
        mmr: 200,
        tags: ['Benchmark Validity', 'Leaderboard Fragility'],
        explanation: 'In 2025, dropping 0.003 percent of human preferences changed the top model on Chatbot Arena, while expert-labeled MT-bench rankings were more robust. Sub-1-percent perturbations changed the top model across seven pairwise datasets in 2026.'
    },
    {
        setup: 'Annotators recheck a benchmark\'s labels and fix the wrong ones before you rescore the models.',
        question: 'What happens to the measured model accuracy?',
        a: 'Stays exactly the same',
        b: 'Falls for every model',
        c: 'Can rise substantially',
        e: 'Becomes pure noise',
        mmr: 200,
        tags: ['Benchmark Validity', 'Label Correction'],
        explanation: 'Corrected FOLIO labels raised Gemma 4, Qwen3 and GPT-4o-mini by 11 to 23 points in 2026. The original MedCalc-Bench labels understated frontier accuracy by 16 to 23 points in 2025. Many apparent model mistakes were label errors.'
    },
    {
        setup: 'Running all 14,000 MMLU questions on each new model is too slow for your team.',
        question: 'Roughly how many curated items can estimate the score?',
        a: 'About ten',
        b: 'About 10,000',
        c: 'About 100',
        e: 'About 5,000',
        mmr: 200,
        tags: ['Building Eval Sets', 'Small Eval Sets'],
        explanation: 'In 2024, 100 curated MMLU items reproduced the full results for leaderboard models. 100 reference instances worked for OpenAI models up to GPT-4 of January 2024, and failed out of distribution. A 2026 random subset cut MMLU by 89 percent with at most 2.62 points of drift.'
    },
    {
        setup: 'Your LLM grader correlates only modestly with human ratings of summaries.',
        question: 'What can still give confident model rankings?',
        a: 'Fewer test items',
        b: 'A higher temperature',
        c: 'A larger eval set',
        e: 'A shorter rubric',
        mmr: 200,
        tags: ['Building Eval Sets', 'Set Size'],
        explanation: 'A 2024 Monte Carlo study validated on RoSE summarization showed that evaluators with low human correlation still ranked models with high confidence given hundreds of items. Lost correlation can be bought back with a modest increase in set size.'
    },
    {
        setup: 'A few-shot prompt edit wins on your small validation sample of twenty items.',
        question: 'What happened to a similar edit at full scale?',
        a: 'It won bigger',
        b: 'It matched exactly',
        c: 'It scored worse',
        e: 'It crashed the API',
        mmr: 200,
        tags: ['Building Eval Sets', 'Small-Sample Wins'],
        explanation: 'In 2026, a few-shot revision that looked effective on a small sample cut full-scale F1 from 0.948 to 0.914 on entity matching. Generic prompt additions dropped Qwen 2.5 7B from 26 to 9 of 30 cases on a retrieval task in 2026. Test every prompt edit against the whole suite.'
    },
];
exports.default = midQuestions;
