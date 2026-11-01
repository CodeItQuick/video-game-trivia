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
        a: 'ChrF++ metric',
        b: 'Neither one',
        c: 'Direct judge scores',
        e: 'Both equally',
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
        a: 'End-to-end scenarios',
        b: 'Load tests',
        c: 'Mocked unit tests',
        e: 'Fuzzing campaigns',
        mmr: 200,
        tags: ['Building Eval Sets', 'Agent Testing'],
        explanation: 'A study labeled 2,572 test methods from 240 agent modules. Most were narrow unit tests with simple ' +
            'inputs, heavy mocking and shallow checks, and few covered realistic multi-step scenarios. Interviews with ' +
            'senior practitioners found the same gaps. A green suite of this kind says little about the behavior of the ' +
            'agent.'
    }
];
exports.default = midQuestions;
