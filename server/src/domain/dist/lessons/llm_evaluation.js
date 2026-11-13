"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz752Lessons = exports.quiz751Lessons = exports.quiz750Lessons = exports.quiz749Lessons = exports.howToDetectLeak = exports.whatContaminationDoesToScore = exports.howTestItemsLeak = exports.quiz748Lessons = exports.quiz747Lessons = exports.quiz746Lessons = exports.quiz745Lessons = void 0;
// The lessons of Evaluating LLM Output, in eight batches (E52). The plan is
// docs/notes/2026-11-13-llm-evaluation-lesson-plan.md.
// ---- QUIZ-745: lessons 1 to 3, Judge Bias & Mitigation. ----
exports.quiz745Lessons = [];
// ---- End of QUIZ-745. ----
// ---- QUIZ-746: lessons 4 to 6, Judge Bias & Mitigation and Judge Validation. ----
exports.quiz746Lessons = [];
// ---- End of QUIZ-746. ----
// ---- QUIZ-747: lessons 7 to 9, Judge Validation and Repeatability. ----
exports.quiz747Lessons = [];
// ---- End of QUIZ-747. ----
// ---- QUIZ-748: lessons 10 to 12, Repeatability. ----
exports.quiz748Lessons = [];
// ---- End of QUIZ-748. ----
// ---- QUIZ-749: lessons 13 to 15, Benchmark Contamination. ----
exports.howTestItemsLeak = {
    id: 'how-test-items-leak-into-training',
    area: 'llm_evaluation',
    title: 'How test items leak into training',
    claimIds: ['llm_evaluation-26', 'llm_evaluation-93', 'llm_evaluation-119', 'llm_evaluation-29', 'llm_evaluation-116', 'llm_evaluation-44'],
    headings: {
        idea: 'Did it see the test?',
        show: 'The routes a leak takes',
        apply: 'Checking a benchmark score',
        close: 'Boss fight',
    },
    idea: 'A model posts a great score on a public benchmark, and a small voice asks whether it saw the test before it took it. That is benchmark contamination: test items that end up in the training data. How do they get there, and does the usual check catch them? This lesson follows the routes that research found in models from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Benchmark contamination is widespread in popular models and grows over time, with 1 to 45 percent across six QA benchmarks for over 15 models in 2023. Models scored significantly higher on code items whose solutions appear in open training corpora, on 2024 models. Semantic duplicates covered 78 percent of CodeForces problems in the Olmo3 corpus in 2026, and training on them lifted held-out items too. String-matching decontamination missed paraphrased and translated items in 2023 and 2024. Benchmark data also leaked through prompts to closed APIs, synthetic data and model selection, with GPT-3.5 and GPT-4 exposed to about 4.7 million samples in 2024.',
        graphic: {
            kind: 'table',
            columns: ['Route or check', 'Result', 'Models and year'],
            // The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Contamination in popular models', 'Widespread, and grows over time: 1 to 45 percent across six QA benchmarks', 'Over 15 models, 2023, and Mistral, Llama and Yi, 2024'],
                ['Code solutions in open training corpora', 'Significantly higher scores on those items', '2024 models, and GPT models, 2023'],
                ['Semantic duplicates in a real corpus', '78 percent of CodeForces problems, and scores rose on held-out items too', 'The Olmo3 corpus, 2026'],
                ['String-matching decontamination', 'Missed paraphrased and translated test items', 'MMLU, GSM8K and HumanEval, 2023 and 2024'],
                ['Prompts to closed APIs, synthetic data, model selection', 'Benchmark data leaked without entering the corpus', 'GPT-3.5 and GPT-4, 2024'],
            ],
            claimIds: ['llm_evaluation-26', 'llm_evaluation-93', 'llm_evaluation-119', 'llm_evaluation-29', 'llm_evaluation-116'],
        },
    },
    // One page for each finding, from the reader's own model to the leaks that no corpus check can see.
    findings: [
        {
            heading: 'How common is a leak?',
            text: 'Is the model that you picked likely to be clean? Benchmark contamination is widespread in popular models, and it grows over time. A 2023 study found 1 to 45 percent contamination across six question-answering benchmarks for over 15 models. In 2024, studies found high contamination in Mistral, Llama, Yi and the top three models of the Open LLM Leaderboard, and test-set misuse across 31 LLMs on math benchmarks.',
            claimId: 'llm_evaluation-26',
            check: { statement: 'Benchmark contamination is rare in popular models.', verdict: 'False' },
            badge: 'Contamination in popular models',
        },
        {
            heading: 'Solutions in public code',
            text: 'What if the solutions to a benchmark sit in public code? Models score significantly higher on code benchmark items whose solutions appear in open training corpora. That was measured by matching popular code benchmarks to open pretraining data, on 2024 models. In 2023, the pass rates of GPT models tracked how popular a problem was on GitHub.',
            claimId: 'llm_evaluation-93',
            check: { statement: 'Models scored higher on code items whose solutions sat in open training corpora.', verdict: 'True' },
            badge: 'Solutions in open corpora',
        },
        {
            heading: 'Copies that are not word for word',
            text: 'Does a leak have to be an exact copy? Soft contamination by semantic duplicates is widespread in real training corpora. A 2026 study found semantic duplicates for 78 percent of CodeForces problems in the Olmo3 corpus. Training on those duplicates lifted scores even on held-out items from the same benchmark.',
            claimId: 'llm_evaluation-119',
            aside: {
                heading: 'HumanEval in open data',
                text: 'The same finding cites a 2023 study that found 8 to 18 percent of HumanEval in RedPajama and StarCoder data.',
            },
            check: { statement: 'Training on semantic duplicates of test items lifted the scores of those items only.', verdict: 'False' },
            badge: 'Semantic duplicates in a real corpus',
        },
        {
            heading: 'Does a string match catch it?',
            text: 'So can you search the training data for the test items? String-matching decontamination misses paraphrased and translated test items. In 2023, n-gram decontamination failed on MMLU, GSM8K and HumanEval, and in 2024, translated test sets evaded overlap detection. A 13B model trained on rephrased test data matched GPT-4. GPT-2 models pre-trained from scratch in 2024 showed that n-gram definitions of contamination are inadequate.',
            claimId: 'llm_evaluation-29',
            check: { statement: 'A string-matching check catches paraphrased and translated test items.', verdict: 'False' },
            badge: 'String-matching decontamination',
            withMyth: true,
        },
        {
            heading: 'Leaks that skip the corpus',
            text: 'What if nobody put the test set in the training data? Benchmark data also leaks indirectly: through prompts sent to closed APIs, through synthetic training data, and through model selection on the test set. A 2024 study counted 255 papers that exposed GPT-3.5 and GPT-4 to about 4.7 million samples from 263 benchmarks in their first year. Another 2024 study named three leakage routes for code generation test sets.',
            claimId: 'llm_evaluation-116',
            check: { statement: 'A benchmark can leak through prompts sent to a closed API.', verdict: 'True' },
            badge: 'Indirect leaks',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-44',
        heading: 'The myth of the n-gram check',
        text: 'The belief goes like this: run an n-gram overlap check between the benchmark and the training data, remove what it finds, and the benchmark is clean. We searched the research for this belief and found it contradicted. The n-gram check is documented as the usual decontamination method. But paraphrase and translation both evade it.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A model aces a public coding benchmark, but it fails tasks of the same kind from your own backlog. The vendor says that an n-gram check found no overlap between its training data and the benchmark. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The task sheet', text: 'Your backlog tasks match the benchmark tasks in language, length and difficulty.' },
            { label: 'The grader', text: 'The same unit-test harness grades the benchmark and your backlog tasks.' },
            { label: 'The vendor report', text: 'The n-gram check found no exact overlap with the benchmark items.' },
            {
                label: 'The decontamination study', claimId: 'llm_evaluation-29',
                text: 'String-matching decontamination misses paraphrased and translated test items.',
            },
            {
                label: 'The corpus study', claimId: 'llm_evaluation-119',
                text: 'Semantic duplicates are widespread in real training corpora, and training on them lifted scores even on held-out items.',
            },
        ],
        suspects: ['Your tasks are harder', 'A different grader', 'Exact copies of the benchmark in training', 'Paraphrased copies of the benchmark in training'],
        culprit: 3,
        solution: 'Paraphrased copies. Your tasks match the benchmark, one grader scores both, and the n-gram check rules out exact copies. A string match misses paraphrases and semantic duplicates.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team picks a model for a code assistant by its score on a public code benchmark. The vendor says that it ran an n-gram decontamination check. What do you do?',
        // The scenario opens the lesson, and each wrong call points back to the finding that refutes it.
        hook: true,
        options: [
            {
                text: 'Trust the score. Contamination is rare in popular models.', claimId: 'llm_evaluation-26',
                feedback: 'The finding "How common is a leak?" rules this out.',
            },
            {
                text: 'Trust the score. Solutions in public code do not change a score.', claimId: 'llm_evaluation-93',
                feedback: 'The finding "Solutions in public code" rules this out.',
            },
            {
                text: 'Trust the score. Only an exact copy of a test item counts as a leak.', claimId: 'llm_evaluation-119',
                feedback: 'The finding "Copies that are not word for word" rules this out.',
            },
            {
                text: 'Trust the score. The n-gram check removed every leaked item.', claimId: 'llm_evaluation-29',
                feedback: 'The finding "Does a string match catch it?" rules this out.',
            },
            {
                text: 'Trust the score. The test set was never in the training corpus, so it cannot have leaked.', claimId: 'llm_evaluation-116',
                feedback: 'The finding "Leaks that skip the corpus" rules this out.',
            },
            {
                text: 'Compare the candidates on tasks of your own that were never published.',
                feedback: 'Tasks that were never published take none of the routes in this lesson.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how coding agents remember the repositories of a benchmark.',
        seeLessonId: 'what-a-benchmark-score-hides',
    },
    // No guess game, so no predict page: no claim of this lesson gives a number that the plan picks to guess.
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatContaminationDoesToScore = {
    id: 'what-contamination-does-to-a-score',
    area: 'llm_evaluation',
    title: 'What contamination does to a score',
    claimIds: ['llm_evaluation-27', 'llm_evaluation-28', 'llm_evaluation-92'],
    headings: {
        idea: 'One leak, many sizes',
        show: 'How far a leak moved the score',
        apply: 'Measuring a leak',
        close: 'Boss fight',
    },
    idea: 'Say that some of your test items leaked into the training data of a model. How much does that move its score? It is tempting to add one fixed bonus to every benchmark and every model, and be done. This lesson shows that one figure does not fit, with studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'In a 2023 study of 15 models, contamination raised accuracy up to 14 percent on C-Eval and barely moved MMLU. In machine translation in 2025, inflation was 2.5 times larger for an 8B model than for a 1B model, up to 30 BLEU points. On Qwen2.5 and Gemma3 checkpoints in 2026, inflation faded with continued pretraining, and fine-tuning and RL brought it back.',
        graphic: {
            kind: 'table',
            columns: ['Comparison', 'Result', 'Models and year'],
            // The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Contaminated C-Eval against contaminated MMLU', 'Up to 14 percent on C-Eval, and MMLU barely moved', '15 models, 2023'],
                ['An 8B model against a 1B model', 'Inflation 2.5 times larger for 8B, up to 30 BLEU points', 'Machine translation, 2025'],
                ['Continued pretraining, then fine-tuning and RL', 'Inflation faded, then came back', 'Qwen2.5 and Gemma3 checkpoints, 2026'],
            ],
            claimIds: ['llm_evaluation-27', 'llm_evaluation-28', 'llm_evaluation-92'],
        },
    },
    // One page for each finding, from the reader's own benchmark to the moment an audit can see the leak.
    findings: [
        {
            heading: 'Your benchmark, not every benchmark',
            text: 'Does a leak inflate every benchmark by the same amount? Contamination does not inflate every benchmark equally. In a 2023 study of 15 models, accuracy rose up to 14 percent on contaminated C-Eval and barely moved on contaminated MMLU. In 2024, on a fresh GSM8K-style set, several model families dropped up to 8 percent while frontier models showed minimal overfitting.',
            claimId: 'llm_evaluation-27',
            aside: {
                heading: 'Memorized but not used',
                text: 'A 2022 result belongs to the same finding. BERT models memorized some contaminated data without exploiting it.',
            },
            check: { statement: 'Contamination raised accuracy on C-Eval and MMLU by about the same amount.', verdict: 'False' },
            badge: 'C-Eval against MMLU',
        },
        {
            heading: 'Does model size matter?',
            text: 'Does a bigger model gain more or less from a leak? Larger models gain more from contamination. In a controlled contamination study of machine translation in 2025, inflation was 2.5 times larger for an 8B model than for a 1B model, up to 30 BLEU points. Larger models also gained more on contaminated sets in a 2023 study.',
            claimId: 'llm_evaluation-28',
            check: { statement: 'A 1B model gained more from contamination than an 8B model.', verdict: 'False' },
            badge: 'An 8B model against a 1B model',
        },
        {
            heading: 'When the inflation shows',
            text: 'Does a leak in pretraining stay in the score? Contamination inflation fades with continued pretraining, and fine-tuning and RL afterwards bring it back. A 2026 study injected GSM8K and MBPP items into Qwen2.5 and Gemma3 checkpoints under control. So a contamination audit belongs after post-training.',
            claimId: 'llm_evaluation-92',
            aside: { heading: 'Clean items too', text: 'In the same study, RL also inflated uncontaminated counterparts.' },
            check: { statement: 'Inflation that faded in continued pretraining stayed gone after fine-tuning.', verdict: 'False' },
            badge: 'Inflation across training stages',
        },
    ],
    game: {
        heading: 'Leak roulette',
        question: 'Both sides met leaked test items. Which score rose more?',
        unit: '%',
        illustrative: true,
        claimId: 'llm_evaluation-27',
        rounds: [
            {
                task: 'One study of 15 models, 2023',
                options: [
                    { text: 'Contaminated C-Eval', value: 14 },
                    { text: 'Contaminated MMLU', value: 1 },
                ],
            },
            {
                task: 'GSM8K against a fresh set like it, 2024',
                options: [
                    { text: 'Frontier models', value: 1 },
                    { text: 'Several other model families', value: 8 },
                ],
            },
            {
                task: 'Two benchmarks of your own, both leaked into one training run',
                options: [
                    { text: 'A support-ticket set', value: 3 },
                    { text: 'A code-review set', value: 11 },
                ],
            },
        ],
        finding: 'Contamination does not inflate every benchmark equally. In a 2023 study of 15 models, accuracy rose up to 14 percent on contaminated C-Eval and barely moved on contaminated MMLU.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'How many times larger was the contamination gain for an 8B model than for a 1B model?',
                min: 0, max: 10, low: 2.5, high: 2.5, unit: ' times', claimId: 'llm_evaluation-28',
                reveal: '2.5 times larger, in machine translation.',
            },
            {
                question: 'Up to how many BLEU points did contamination add in that study?',
                min: 0, max: 100, low: 30, high: 30, unit: ' BLEU points', claimId: 'llm_evaluation-28',
                reveal: 'Up to 30 BLEU points.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Some of your test items leaked into the pretraining data of a model that you will fine-tune and ship. You must report how much the leak inflates its score. What do you do?',
        // The scenario opens the lesson, and each wrong call points back to the finding that refutes it.
        hook: true,
        options: [
            {
                text: 'Report one inflation figure from a paper, since a leak inflates every benchmark about the same.', claimId: 'llm_evaluation-27',
                feedback: 'The finding "Your benchmark, not every benchmark" rules this out.',
            },
            {
                text: 'Measure the leak on a small model, since a larger model gains no more from it.', claimId: 'llm_evaluation-28',
                feedback: 'The finding "Does model size matter?" rules this out.',
            },
            {
                text: 'Audit the base checkpoint now, since the inflation fades with more pretraining.', claimId: 'llm_evaluation-92',
                feedback: 'The finding "When the inflation shows" rules this out.',
            },
            {
                text: 'Audit the model that you ship, after post-training, on each benchmark that you report.',
                feedback: 'The inflation differed by benchmark and by model size, and post-training brought it back, so measure what you ship.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to detect a leak in a trained model.',
        seeLessonId: 'how-to-detect-a-leak-in-a-trained-model',
    },
    // The roulette and the guess come before any page that shows 2.5 or 30, each finding has its own page,
    // and the ship-it page answers the scenario that the idea page poses.
    order: ['idea', 'game', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howToDetectLeak = {
    id: 'how-to-detect-a-leak-in-a-trained-model',
    area: 'llm_evaluation',
    title: 'How to detect a leak in a trained model',
    claimIds: ['llm_evaluation-30', 'llm_evaluation-86', 'llm_evaluation-87', 'llm_evaluation-118', 'llm_evaluation-117', 'llm_evaluation-88'],
    headings: {
        idea: 'Only the model in hand',
        show: 'What each check found',
        apply: 'Checking a model for a leak',
        close: 'Boss fight',
    },
    idea: 'Suppose that you have the trained model and not its training data. Can you tell whether a benchmark leaked into it? Many teams reach for a membership inference test, which asks whether a given text was in the training data. This lesson looks at how well such checks worked in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'GPT-4 guessed a hidden wrong option on MMLU with 57 percent exact match in 2023. Black-box membership inference barely beat random guessing, with state-of-the-art 2026 LLMs at an AUC of about 0.5. Reported successes mostly came from a distribution shift between the member and non-member sets in 2024. Under simulated leakage in 2025, n-gram accuracy on a model\'s own continuations detected leaked items better than the other methods tested. In 2024, contamination detectors disagreed, missed contamination added during instruction tuning, and could be evaded on purpose.',
        graphic: {
            kind: 'table',
            columns: ['Check', 'Result', 'Models and year'],
            // The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Ask the model to fill a masked option', 'GPT-4 guessed a hidden wrong option with 57 percent exact match', 'ChatGPT and GPT-4, 2023'],
                ['Black-box membership inference', 'Barely beat random guessing, an AUC of about 0.5', 'Pythia-style models, 2024, and 2026 LLMs'],
                ['Reported membership inference successes', 'Mostly a distribution shift, not memorization', 'Six post-hoc datasets, 2024'],
                ['N-gram accuracy on the model\'s own continuations', 'Detected leaked items better than the other methods tested', 'Simulated leakage, 2025'],
                ['Contamination detectors side by side', 'Disagreed, missed instruction-tuning contamination, and could be evaded', 'Four state-of-the-art LLMs, 2024'],
            ],
            claimIds: ['llm_evaluation-30', 'llm_evaluation-86', 'llm_evaluation-87', 'llm_evaluation-118', 'llm_evaluation-117'],
        },
    },
    // One page for each finding, from what the model itself shows to the limits of every detector.
    findings: [
        {
            heading: 'Ask the model to fill a gap',
            text: 'Can the model show you what it saw? Commercial models can reconstruct masked benchmark content. In 2023, GPT-4 guessed a hidden wrong option on MMLU with 57 percent exact match, and ChatGPT did so with 52 percent. A 2024 study reports the same for ChatGPT on HumanEval.',
            claimId: 'llm_evaluation-30',
            check: { statement: 'GPT-4 could not reproduce hidden options of MMLU.', verdict: 'False' },
            badge: 'Masked options on MMLU',
        },
        {
            heading: 'Membership inference',
            text: 'What about a test that asks whether a text was in the training data? Black-box membership inference barely beats random guessing at telling whether a text was in an LLM\'s pretraining data. A 2024 study tested Pythia-style models from 160M to 12B parameters on the Pile. The evidence also includes a 2024 review of 50 detection papers with three case studies. On state-of-the-art 2026 LLMs, the AUC was about 0.5.',
            claimId: 'llm_evaluation-86',
            aside: { heading: 'An AUC of 0.5', text: 'An AUC of 0.5 is the score of a coin flip.' },
            check: { statement: 'On 2026 LLMs, black-box membership inference scored far above a coin flip.', verdict: 'False' },
            badge: 'Membership inference on LLMs',
            withMyth: true,
        },
        {
            heading: 'Why some papers report success',
            text: 'But some papers report that membership inference works, so where does that success come from? Reported successes of membership inference on LLMs mostly come from a distribution shift between the member and non-member sets, not from memorization. In 2024, a classifier that used no model at all separated six post-hoc datasets, and temporal splits gave apparent success. Shifts between the seen and the unseen sets broke detection in another 2024 study.',
            claimId: 'llm_evaluation-87',
            check: { statement: 'Reported membership inference successes on LLMs mostly reflect memorization.', verdict: 'False' },
            badge: 'Distribution shift, not memorization',
        },
        {
            heading: 'The method that did best',
            text: 'Is any detection method better than the rest? Under simulated leakage, n-gram accuracy on a model\'s own continuations detects leaked benchmark items better than the other detection methods tested. That was a 2025 study with continual pretraining, and the finding names its year, not its models. A 2024 study used perplexity and n-gram accuracy across 31 LLMs and found test-set misuse on math benchmarks. Repeated exposure is the boundary of this result.',
            claimId: 'llm_evaluation-118',
            check: { statement: 'Under simulated leakage, n-gram accuracy on continuations beat the other methods tested.', verdict: 'True' },
            badge: 'N-gram accuracy on continuations',
        },
        {
            heading: 'One detector is not enough',
            text: 'So can you run one detector and trust its answer? Contamination detectors disagree with each other, miss contamination added during instruction tuning, and can be evaded on purpose while scores stay inflated. A 2024 study compared five detection approaches against four state-of-the-art LLMs on eight datasets, and the finding gives the count of models, not their names. Another 2024 study found a simple deliberate contamination method that evaded every current detector.',
            claimId: 'llm_evaluation-117',
            check: { statement: 'Contamination detectors agreed with each other on four LLMs.', verdict: 'False' },
            badge: 'Five detectors, four LLMs',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-88',
        heading: 'The myth of the reliable membership test',
        text: 'The belief goes like this: membership inference reliably detects whether a benchmark leaked into the training data of a model. It is the standard instance-level contamination check. We searched the research for this belief and found it contradicted. Three independent evaluations put it near chance once the distribution shift is removed.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'With what exact-match rate did GPT-4 guess a hidden wrong option on MMLU?',
                min: 0, max: 100, low: 57, high: 57, unit: '%', claimId: 'llm_evaluation-30',
                reveal: '57 percent exact match.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Before you publish a benchmark result, your lead asks you to show that the model never saw the test set. You have the model, not its training data. What do you do?',
        // The scenario opens the lesson, and each wrong call points back to the finding that refutes it.
        hook: true,
        options: [
            {
                text: 'Skip the check. A model cannot reproduce test content that was hidden from it.', claimId: 'llm_evaluation-30',
                feedback: 'The finding "Ask the model to fill a gap" rules this out.',
            },
            {
                text: 'Run a black-box membership inference test on the test items.', claimId: 'llm_evaluation-86',
                feedback: 'The finding "Membership inference" rules this out.',
            },
            {
                text: 'Cite a paper in which membership inference worked on an LLM.', claimId: 'llm_evaluation-87',
                feedback: 'The finding "Why some papers report success" rules this out.',
            },
            {
                text: 'Use the quickest detection method, since they all work about as well.', claimId: 'llm_evaluation-118',
                feedback: 'The finding "The method that did best" rules this out.',
            },
            {
                text: 'Run one detector, and call the model clean if it finds nothing.', claimId: 'llm_evaluation-117',
                feedback: 'The finding "One detector is not enough" rules this out.',
            },
            {
                text: 'Run more than one check, and report what each one found as evidence, not as proof.',
                feedback: 'No check in this lesson proves that a model is clean, so say what you ran and what it found.',
            },
        ],
    },
    bossFight: { notCovered: 'This lesson does not cover how to build fresh or rewritten test items.' },
    // The guess comes before the finding page that shows 57, and the ship-it page answers the idea page.
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz749Lessons = [exports.howTestItemsLeak, exports.whatContaminationDoesToScore, exports.howToDetectLeak];
// ---- End of QUIZ-749. ----
// ---- QUIZ-750: lessons 16 to 18, Benchmark Contamination and Benchmark Validity. ----
exports.quiz750Lessons = [];
// ---- End of QUIZ-750. ----
// ---- QUIZ-751: lessons 19 to 21, Benchmark Validity and Building Eval Sets. ----
exports.quiz751Lessons = [];
// ---- End of QUIZ-751. ----
// ---- QUIZ-752: lessons 22 to 24, Building Eval Sets. ----
exports.quiz752Lessons = [];
// ---- End of QUIZ-752. ----
