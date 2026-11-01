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
        a: 'Zero risk',
        b: 'Stays nominal',
        c: 'Can be inflated',
        e: 'Halves exactly',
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
        a: 'Equal repeatability',
        b: 'Higher repeatability',
        c: 'Nothing reliable',
        e: 'Lower repeatability',
        mmr: 400,
        tags: ['Repeatability', 'Consistency'],
        explanation: 'In a medical reasoning study, repeatability and reproducibility did not correlate with diagnostic ' +
            'accuracy, so a correct answer was not the same as a consistent one. An annotation study found accuracy flat ' +
            'while consistency fell. Measure both, because one does not predict the other.'
    }
];
exports.default = staffQuestions;
