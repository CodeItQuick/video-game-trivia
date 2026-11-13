"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz752Lessons = exports.quiz751Lessons = exports.quiz750Lessons = exports.whatAReportedGapSays = exports.whatABenchmarkMeasures = exports.freshAndRewrittenTestItems = exports.quiz749Lessons = exports.quiz748Lessons = exports.quiz747Lessons = exports.quiz746Lessons = exports.quiz745Lessons = void 0;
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
exports.quiz749Lessons = [];
// ---- End of QUIZ-749. ----
// ---- QUIZ-750: lessons 16 to 18, Benchmark Contamination and Benchmark Validity. ----
exports.freshAndRewrittenTestItems = {
    id: 'fresh-and-rewritten-test-items',
    area: 'llm_evaluation',
    title: 'Fresh and rewritten test items',
    claimIds: ['llm_evaluation-90', 'llm_evaluation-91', 'llm_evaluation-89', 'llm_evaluation-31', 'llm_evaluation-120'],
    headings: {
        idea: 'Did the model see the test?',
        show: 'What fresh and rewritten items did',
        apply: 'Checking a public score',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team picks a code model by its score on a public benchmark that is a few years old. A teammate asks whether the model saw those problems in training. You cannot open the training data, and the vendor will not mail it to you. This lesson looks at test items written after a training cutoff, and at old items rewritten into new ones. The research covers code and reasoning benchmarks, with models from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'GPT models passed more Codeforces and Project Euler problems from before their training cutoff than after it in 2023, and in 2025 an LLM rewrite of the same LiveCodeBench problems removed that pattern. A benchmark built only from text published after the cutoff showed little memorization compared with older benchmarks, in LatestEval in 2023 and LiveBench, where top 2024 models scored below 70 percent. Rewriting problems into variants with the same meaning lowered the scores of every model tested and could reorder them, in code models in 2025 and in reasoning benchmarks in 2024. Evolving HumanEval into new problems cut the scores of 51 models from 2024 by 39.4 percent on average and reordered them. Rewriting leaked items at evaluation time, at the same difficulty, removed much of the inflation from memorization in 2024.',
        graphic: {
            kind: 'table',
            columns: ['Fresh or rewritten items', 'Result', 'Models and year'],
            // The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Problems from before and after the training cutoff', 'Models passed more of the older problems, and an LLM rewrite removed the pattern', 'GPT models, 2023. LiveCodeBench rewrite, 2025'],
                ['Text published after the training cutoff', 'Little memorization compared with older benchmarks', 'LatestEval, 2023. LiveBench, top 2024 models'],
                ['Variants with the same meaning', 'Lower scores for every model tested, and the order can change', 'Code models, 2025. Reasoning benchmarks, 2024'],
                ['HumanEval evolved into new problems', '39.4 percent lower on average, and a new ranking', '51 models from 2024'],
                ['Leaked items rewritten at evaluation time', 'Much of the inflation from memorization removed', 'GSM8K and MMLU, 2024'],
            ],
            claimIds: ['llm_evaluation-90', 'llm_evaluation-91', 'llm_evaluation-89', 'llm_evaluation-31', 'llm_evaluation-120'],
        },
    },
    findings: [
        {
            heading: 'Before and after the cutoff',
            text: 'Can the release date of a problem tell you? On Codeforces and Project Euler in 2023, GPT models passed more of the problems released before their training cutoff than after it. But in 2025, an LLM rewrite of the same LiveCodeBench problems removed that post-cutoff pattern. So how the questions are built can create or remove the drop.',
            claimId: 'llm_evaluation-90',
            check: { statement: 'A drop after the training cutoff can come from how the questions are built.', verdict: 'True' },
            badge: 'Before and after the training cutoff',
        },
        {
            heading: 'A benchmark of fresh text',
            text: 'What if every item is newer than the model? A benchmark built only from text published after the training cutoff shows little memorization compared with older benchmarks. LatestEval did this for reading comprehension in 2023. LiveBench updates its questions each month, and top 2024 models scored below 70 percent on it.',
            claimId: 'llm_evaluation-91',
            check: { statement: 'A benchmark built from text after the cutoff shows as much memorization as older ones.', verdict: 'False' },
            badge: 'Text from after the cutoff',
        },
        {
            heading: 'The same problem in new words',
            text: 'What if you keep the old problems and rewrite them? Rewriting benchmark problems into variants with the same meaning lowers the scores of every model tested, and it can reorder the models. In 2025 that covered 10 popular code models and 21 code LLMs, and 12 LLMs dropped 16.8 to 45.7 percent against MBPP+. The finding also covers 2024 work that changed the variable values in GSM8K, ARC, CommonsenseQA and TruthfulQA items.',
            claimId: 'llm_evaluation-89',
            check: { statement: 'A rewrite with the same meaning lowered the score of every model tested.', verdict: 'True' },
            badge: 'Variants with the same meaning',
        },
        {
            heading: 'Old problems evolved into new ones',
            text: 'How far can the drop go? Evolving a coding benchmark into new problems cut the scores of 51 models by 39.4 percent on average, and it reordered their rankings. The problems came from HumanEval, and the models were from 2024.',
            claimId: 'llm_evaluation-31',
            aside: {
                heading: 'Not memorization alone',
                text: 'This result mixes contamination with overfitting to the problem style. So it does not isolate memorization, and the whole drop is not a measure of leaked items.',
            },
            check: { statement: 'Evolving a benchmark into new problems left the ranking of the models unchanged.', verdict: 'False' },
            badge: 'HumanEval evolved into new problems',
        },
        {
            heading: 'A rewrite at evaluation time',
            text: 'Can you repair a leaked benchmark without a new one? Rewriting leaked items at evaluation time, at the same difficulty, removes much of the inflation that memorization gives. In 2024, inference-time decontamination cut inflated accuracy by 22.9 percent on GSM8K and 19.0 percent on MMLU. Work from the same year gave fresh variable values on each run of GSM8K, ARC, CommonsenseQA and TruthfulQA.',
            claimId: 'llm_evaluation-120',
            check: { statement: 'Rewriting leaked items at the same difficulty removes much of the inflation from memorization.', verdict: 'True' },
            badge: 'Rewrites at evaluation time',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team picks a code model by its score on a public benchmark that is a few years old. A teammate worries that its problems leaked into training. What do you do?',
        hook: true,
        options: [
            {
                text: 'Score only the problems released after the cutoff, and call any drop proof of a leak.', claimId: 'llm_evaluation-90',
                feedback: 'The finding "Before and after the cutoff" rules this out.',
            },
            {
                text: 'Skip a fresh benchmark. It shows as much memorization as the old one.', claimId: 'llm_evaluation-91',
                feedback: 'The finding "A benchmark of fresh text" rules this out.',
            },
            {
                text: 'Keep the public score. The same problems in new words would score the same.', claimId: 'llm_evaluation-89',
                feedback: 'The finding "The same problem in new words" rules this out.',
            },
            {
                text: 'Keep the ranking. New problems would not change the order of the models.', claimId: 'llm_evaluation-31',
                feedback: 'The finding "Old problems evolved into new ones" rules this out.',
            },
            {
                text: 'Drop the benchmark. A rewrite at evaluation time cannot remove the inflation.', claimId: 'llm_evaluation-120',
                feedback: 'The finding "A rewrite at evaluation time" rules this out.',
            },
            {
                text: 'Score the candidate models on fresh or rewritten problems, and compare that ranking with the public one.',
                feedback: 'Fresh and rewritten items moved scores and rankings, so your own check decides.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Evolving a coding benchmark into new problems cut the scores of 51 models. By how much, on average?',
                min: 0, max: 100, low: 39.4, high: 39.4, unit: '%', claimId: 'llm_evaluation-31',
                reveal: 'By 39.4 percent on average, and the ranking of the models changed.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how an agent benchmark leaks through memory of its repositories.',
        seeLessonId: 'what-a-benchmark-score-hides',
    },
    // The guess comes before any page that shows 39.4, and the ship-it page answers the scenario that the idea page poses.
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatABenchmarkMeasures = {
    id: 'what-a-benchmark-measures',
    area: 'llm_evaluation',
    title: 'What a benchmark measures',
    claimIds: ['llm_evaluation-37', 'llm_evaluation-36', 'llm_evaluation-56', 'llm_evaluation-57', 'llm_evaluation-45'],
    headings: {
        idea: 'One rank, one slide',
        show: 'What each finding questions',
        apply: 'Reading a leaderboard rank',
        close: 'Boss fight',
    },
    idea: 'Suppose that your manager wants to choose the model for your support bot by its rank on a popular leaderboard. A rank is one number, and one number fits nicely on a slide. But what does the benchmark behind it measure, and does that match your work? This lesson looks at what a benchmark score measures, what it predicts, and where it stops telling models apart. The research runs from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'General benchmark scores predicted downstream performance only for a narrow set of tasks, for 23 models from six families in 2026. Benchmark items are not a random sample of any one use case: correlations among items changed model rankings in major benchmarks in 2024, and LMArena prompts skewed toward some topics in 2026. Common LLM benchmarks often fail construct validity, in a review of 445 benchmarks in 2025. Established benchmarks saturate and lose their power to separate frontier models, for 16 models over 10 benchmarks in 2026.',
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each finding by what it questions about a benchmark: what it measures, what it predicts, or which models it can tell apart.',
            bins: ['What it measures', 'What it predicts', 'Which models it separates'],
            // The recap after the findings, with its cards in the finding order.
            cards: [
                { label: 'Four commonsense benchmarks, against eight downstream tasks', bin: 1, result: 'General scores predicted downstream performance only for a narrow set of tasks. 23 models from six families, 2026.' },
                { label: 'Benchmark items and arena prompts, as a sample of use', bin: 0, result: 'Items are not a random sample of any one use case. Correlations among items changed rankings in 2024, and arena prompts skewed toward some topics in 2026.' },
                { label: '445 benchmarks, read for construct validity', bin: 0, result: 'Common benchmarks often fail construct validity: what they measure, their tasks and their scoring undermine the claims made from them. A review published in 2025.' },
                { label: 'Established benchmarks, at the frontier', bin: 2, result: 'They saturate and lose their power to separate frontier models. 16 models over 10 benchmarks, 2026.' },
            ],
        },
    },
    findings: [
        {
            heading: 'Does the score predict your task?',
            text: 'Does a high benchmark score mean that a model will do well at your task? General benchmark scores predict downstream performance only for a narrow set of tasks. A 2026 study tested 23 models from six families on four commonsense benchmarks and eight downstream tasks. It checked the result with leave-one-family-out validation.',
            claimId: 'llm_evaluation-37',
            check: { statement: 'A general benchmark score predicts downstream performance for most tasks.', verdict: 'False' },
            badge: 'Benchmark scores against downstream tasks',
            withMyth: true,
        },
        {
            heading: 'Whose use the items sample',
            text: 'Do the items look like your users\' requests? Benchmark items are not a random sample of any one use case. In major benchmarks studied in 2024, correlations among the items changed model rankings. In LMArena data from 2026, the prompts skewed toward some topics.',
            claimId: 'llm_evaluation-36',
            check: { statement: 'Benchmark items are a random sample of one use case.', verdict: 'False' },
            badge: 'Benchmark items as a sample',
        },
        {
            heading: 'Does it measure what it claims?',
            text: 'Does the benchmark measure what its name says? Common LLM benchmarks often fail construct validity: what they measure, the tasks they use and how they score undermine the claims made from them. The finding rests on a 29-reviewer systematic review of 445 benchmarks from 2025 and a review of 23 benchmarks from 2024. It also rests on a 2025 comparison of medical licensing-exam benchmarks with real clinical data.',
            claimId: 'llm_evaluation-56',
            aside: {
                heading: 'What construct validity means',
                text: 'Construct validity asks whether a test measures the thing that it claims to measure. A benchmark called reasoning has it only if its score tracks reasoning.',
            },
            check: { statement: 'Common LLM benchmarks often fail construct validity.', verdict: 'True' },
            badge: 'Construct validity in 445 benchmarks',
        },
        {
            heading: 'When the top models all score high',
            text: 'What about the models at the top of the board? Established benchmarks saturate and lose their power to separate frontier models. The finding covers 16 models over 10 benchmarks in 2026, and OpenAI, Anthropic and Google reasoning models across several years in 2025. In 2025, adding answer options or pairing questions reopened headroom on GPQA and MMLU variants.',
            claimId: 'llm_evaluation-57',
            check: { statement: 'An established benchmark keeps separating frontier models as they improve.', verdict: 'False' },
            badge: 'Saturation at the frontier',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-45',
        heading: 'The myth of the top rank',
        text: 'The belief goes like this: a higher rank on a leaderboard means a better model for your task. We searched the research for this belief and found it contradicted. Rankings are documented as taken at face value. Yet they move with the order of the answer choices, and they predict downstream work for few tasks.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your manager wants to choose the model for your support bot by its rank on a popular leaderboard. What do you do?',
        hook: true,
        options: [
            {
                text: 'Choose the top model. A higher score means it will do better at your task.', claimId: 'llm_evaluation-37',
                feedback: 'The finding "Does the score predict your task?" rules this out.',
            },
            {
                text: 'Choose the top model. The benchmark items sample requests like those of your users.', claimId: 'llm_evaluation-36',
                feedback: 'The finding "Whose use the items sample" rules this out.',
            },
            {
                text: 'Choose the top model. The benchmark measures what its name says.', claimId: 'llm_evaluation-56',
                feedback: 'The finding "Does it measure what it claims?" rules this out.',
            },
            {
                text: 'Compare the top three models on an established benchmark, and take the highest score.', claimId: 'llm_evaluation-57',
                feedback: 'The finding "When the top models all score high" rules this out.',
            },
            {
                text: 'Test the top few models on a set of tasks from your own support work.',
                feedback: 'A general score predicts few downstream tasks, so your own tasks decide.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a reported gap between two models is real.',
        seeLessonId: 'what-a-reported-gap-says',
    },
    // No claim gives a number to guess, so the hook is the only question before the findings.
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatAReportedGapSays = {
    id: 'what-a-reported-gap-says',
    area: 'llm_evaluation',
    title: 'What a reported gap says',
    claimIds: ['llm_evaluation-34', 'llm_evaluation-35', 'llm_evaluation-121', 'llm_evaluation-122'],
    headings: {
        idea: 'One place higher',
        show: 'What a reported gap leaves out',
        apply: 'Reading a reported gap',
        close: 'Boss fight',
    },
    idea: 'A paper or a leaderboard says that one model beats another. It is tempting to switch on the spot, because a ranking looks like a fact. How much does a reported gap tell you, and what does the report leave out? This lesson looks at noise between neighbors on a leaderboard, small changes to a benchmark, missing settings, and models behind the frontier. The research runs from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'In 2026, 3 of 8 adjacent MMLU gaps among nine models were not significant after correction, and one fifth to three quarters of adjacent positions on judge leaderboards with four frontier judges were indistinguishable. A change of answer-choice order or answer-selection method moved 2024 open models up to 8 places on an MMLU leaderboard. Published evaluations rarely report the model version, the number of runs, the temperature or the evaluation date, in audits from 2025 and 2026. Most published evaluations from 2022 to 2026 tested models already behind the frontier, and the gap is growing.',
        graphic: {
            kind: 'table',
            columns: ['What the report gives', 'Finding', 'Data and year'],
            // The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A gap between adjacent models', '3 of 8 MMLU gaps not significant after correction, and one fifth to three quarters of judge-board neighbors indistinguishable', 'Nine models on MMLU, and four frontier judges, 2026'],
                ['A rank on an MMLU leaderboard', 'Moved up to 8 places by answer-choice order or answer-selection method', '2024 open models'],
                ['The settings behind a score', 'Model version, runs, temperature and date rarely reported', 'Audits of published studies, 2025 and 2026'],
                ['The models tested', 'Most already behind the frontier, and the gap is growing', '18,574 evaluated-model records, 2022 to 2026'],
            ],
            claimIds: ['llm_evaluation-34', 'llm_evaluation-35', 'llm_evaluation-121', 'llm_evaluation-122'],
        },
    },
    findings: [
        {
            heading: 'Gaps between neighbors',
            text: 'Is the gap between two neighbors on a board real? Many reported gaps between adjacent models are noise. In a 2026 study of nine models on MMLU, 3 of 8 adjacent gaps were not significant after correction. On judge leaderboards in 2026, with four frontier judges, one fifth to three quarters of adjacent positions were indistinguishable.',
            claimId: 'llm_evaluation-34',
            check: { statement: 'Every gap between adjacent models on a leaderboard is a real difference.', verdict: 'False' },
            badge: 'Adjacent gaps on MMLU and judge boards',
        },
        {
            heading: 'A small change to the benchmark',
            text: 'How small a change can reorder the board? Small benchmark perturbations, such as a change of answer-choice order or answer-selection method, move a model up to 8 places on an MMLU leaderboard. That was measured on 2024 open models. Shuffling the answer contents also lowered MMLU accuracy for every 2024 model tested, but not by equal amounts.',
            claimId: 'llm_evaluation-35',
            check: { statement: 'A change of answer-choice order can move a model several places on an MMLU leaderboard.', verdict: 'True' },
            badge: 'Answer order and scoring method',
        },
        {
            heading: 'What the report leaves out',
            text: 'Could you rerun the evaluation from what the paper says? Published LLM evaluations rarely report the settings that decide a score, such as the exact model version, the number of runs, the temperature and the evaluation date. In 2026, 27.6 percent of 246 radiology studies gave the model version. In 2025, 15.1 percent of 159 medical studies described how they handled randomness, and in 2026, 18.4 percent of papers stated an evaluation date.',
            claimId: 'llm_evaluation-121',
            check: { statement: 'Most published LLM evaluations state the model version, runs, temperature and date.', verdict: 'False' },
            badge: 'Settings that evaluations leave out',
        },
        {
            heading: 'Models behind the frontier',
            text: 'Were the models in the report current? Most published evaluations test models already behind the frontier at the time they ran, and the gap is growing. That comes from 18,574 evaluated-model records from 2022 to 2026, ranked on an aggregate capability index. So when you read a published result, ask which models led on the day that it ran.',
            claimId: 'llm_evaluation-122',
            check: { statement: 'Most published evaluations test the frontier models of their day.', verdict: 'False' },
            badge: 'Evaluated models against the frontier',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'A leaderboard puts model A one place above model B, and a paper reports the same order. Your team wants to switch to model A. What do you do?',
        hook: true,
        options: [
            {
                text: 'Switch. One place on the board is a real difference.', claimId: 'llm_evaluation-34',
                feedback: 'The finding "Gaps between neighbors" rules this out.',
            },
            {
                text: 'Switch. The order would hold if the answer choices were shuffled.', claimId: 'llm_evaluation-35',
                feedback: 'The finding "A small change to the benchmark" rules this out.',
            },
            {
                text: 'Rerun the setup of the paper from what it reports, and switch if the result matches.', claimId: 'llm_evaluation-121',
                feedback: 'The finding "What the report leaves out" rules this out.',
            },
            {
                text: 'Switch. The paper tested the models that lead today.', claimId: 'llm_evaluation-122',
                feedback: 'The finding "Models behind the frontier" rules this out.',
            },
            {
                text: 'Run both models on your own tasks, and write down the version, the runs, the temperature and the date.',
                feedback: 'Then your gap comes with the settings that most published reports leave out.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Nine models on MMLU give eight adjacent gaps. How many were not significant after correction?',
                min: 0, max: 8, low: 3, high: 3, unit: ' gaps', claimId: 'llm_evaluation-34',
                reveal: '3 of the 8 gaps.',
            },
            {
                question: 'Up to how many places did a change of answer-choice order or scoring method move a model on an MMLU leaderboard?',
                min: 0, max: 20, low: 8, high: 8, unit: ' places', claimId: 'llm_evaluation-35',
                reveal: 'Up to 8 places, on 2024 open models.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how prompt wording moves a benchmark score.',
        seeLessonId: 'what-sensitivity-does-to-a-score',
    },
    // The guess comes before any page that shows 3 of 8 or 8 places, and the ship-it page answers the hook.
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz750Lessons = [exports.freshAndRewrittenTestItems, exports.whatABenchmarkMeasures, exports.whatAReportedGapSays];
// ---- End of QUIZ-750. ----
// ---- QUIZ-751: lessons 19 to 21, Benchmark Validity and Building Eval Sets. ----
exports.quiz751Lessons = [];
// ---- End of QUIZ-751. ----
// ---- QUIZ-752: lessons 22 to 24, Building Eval Sets. ----
exports.quiz752Lessons = [];
// ---- End of QUIZ-752. ----
