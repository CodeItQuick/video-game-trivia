"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz752Lessons = exports.quiz751Lessons = exports.quiz750Lessons = exports.quiz749Lessons = exports.quiz748Lessons = exports.modelChangesUnderItsName = exports.howToRankCloseModels = exports.whatPassRateCounts = exports.quiz747Lessons = exports.quiz746Lessons = exports.quiz745Lessons = void 0;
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
exports.whatPassRateCounts = {
    id: 'what-a-pass-rate-counts',
    area: 'llm_evaluation',
    title: 'What a pass rate counts',
    claimIds: ['llm_evaluation-24', 'llm_evaluation-25', 'llm_evaluation-52', 'llm_evaluation-114', 'llm_evaluation-115', 'llm_evaluation-48'],
    headings: {
        idea: 'It passed once',
        show: 'What each count missed',
        apply: 'Counting more than one run',
        close: 'Boss fight',
    },
    idea: 'You run a new model over your test set once, and it passes most of the tasks. Is that a result, or a coin that landed heads? This lesson looks at what a pass rate counts, and what it leaves out, when the same model runs more than once. The research runs from 2024 to 2026, on GPT-4.1-mini, open models from 8B to 675B, and 2025 reasoning models.',
    show: {
        illustrative: false,
        alt: 'A single-run pass rate overstated retry-free success by up to 17.8 points and could reverse close rankings. Stable accuracy could hide collapsing run-to-run agreement. Some items repeated the same wrong answer on every run. Pass@k at a large k rewarded lucky guesses on a small answer space. With few samples per item, pass@k gave unstable rankings, while average accuracy with an uncertainty interval converged faster.',
        graphic: {
            kind: 'table',
            columns: ['What you count', 'What the research found', 'Models and year'],
            // QUIZ-748. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['One run of the test set', 'Overstates retry-free success by up to 17.8 points, and can reverse close rankings', '16 models from five providers, 2026, and 11 LLMs, 2025'],
                ['Stable accuracy across runs', 'Run-to-run agreement can still collapse, and repeatability does not correlate with accuracy', 'GPT-4.1-mini, 2026, and medical reasoning, 2025'],
                ['The same answer on every run', 'Some items repeat the same incorrect answer', '11 LLMs, 2025, and eight open models, 2026'],
                ['Pass@k at a large k', 'Rewards lucky guesses on a small answer space, and a share-correct rule changes the ranking of methods', '2025 reasoning models'],
                ['Pass@k with few samples per item', 'Unstable rankings, while average accuracy with an uncertainty interval converges faster', '2025 reasoning models on AIME, HMMT and BrUMO'],
            ],
            claimIds: ['llm_evaluation-24', 'llm_evaluation-25', 'llm_evaluation-52', 'llm_evaluation-114', 'llm_evaluation-115'],
        },
    },
    // QUIZ-748. One page for each finding, from one run of your own test set to the limits of pass@k.
    findings: [
        {
            heading: 'One run of your test set',
            text: 'What does one run of your test set tell you? A single-run pass rate overstates how often a model succeeds without retries, by up to 17.8 points. The gap can also reverse the ranking of two close models. The finding rests on 16 models from five providers, run five times each on 100 LeetCode-style problems in 2026, and on 11 LLMs in 2025 whose single-trial accuracy masked volatility.',
            claimId: 'llm_evaluation-24',
            check: { statement: 'A single-run pass rate can overstate how often a model succeeds without retries.', verdict: 'True' },
            badge: 'Single runs, up to 17.8 points',
            withMyth: true,
        },
        {
            heading: 'Steady accuracy, shifting answers',
            text: 'Say the score holds steady from run to run. Does that mean the answers repeat? Accuracy and consistency come apart: a model can hold stable accuracy while run-to-run agreement collapses, and repeatability does not correlate with accuracy. That was measured on GPT-4.1-mini over 18,000 runs across nine temperatures in 2026, and on medical reasoning over standardized and real cases in 2025.',
            claimId: 'llm_evaluation-25',
            check: { statement: 'A model with stable accuracy also gives the same answers from run to run.', verdict: 'False' },
            badge: 'Accuracy and consistency come apart',
        },
        {
            heading: 'Stable and wrong',
            text: 'So is a model that repeats itself at least right? A model can be stable and wrong. Repeated runs reproduce the same incorrect answer on some items, so run-to-run consistency cannot be read as accuracy. The finding comes from 11 LLMs on 100 Turkish anatomy items over three runs in 2025, and from eight open models from 8B to 675B in 2026, where reproducibility did not track accuracy against annotations.',
            claimId: 'llm_evaluation-52',
            check: { statement: 'A model that gives the same answer on every run gives the right answer.', verdict: 'False' },
            badge: 'The same wrong answer, every run',
        },
        {
            heading: 'Counting any correct sample',
            text: 'What if you draw many samples, and count a task as solved when any one of them is right? That is pass@k, and at a large k on tasks with a small answer space, it rewards lucky guesses. Requiring a share of the samples to be correct changes the ranking of methods. That was found on 2025 reasoning models trained with verifiable rewards.',
            claimId: 'llm_evaluation-114',
            aside: {
                heading: 'Beyond the samples you drew',
                text: 'Work published in 2026 adds a limit: pass@k beyond the number of samples drawn is not identified by the data.',
            },
            check: { statement: 'At a large k, pass@k can reward lucky guesses on tasks with a small answer space.', verdict: 'True' },
            badge: 'Pass@k at a large k',
        },
        {
            heading: 'Few samples per item',
            text: 'And what if you draw only a few samples per item? Then pass@k gives unstable model rankings, while average accuracy with an uncertainty interval converges faster. That was measured on AIME, HMMT and BrUMO with 2025 reasoning models. In 2024, a stability-aware pass@k variant exposed instability that single scores hid.',
            claimId: 'llm_evaluation-115',
            check: { statement: 'With few samples per item, pass@k ranks models more stably than average accuracy.', verdict: 'False' },
            badge: 'Pass@k with few samples',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-48',
        heading: 'The myth of the passing run',
        text: 'The belief goes like this: one passing run shows that the model handles the task. Run it, watch it pass, and move on. We searched the research for this belief and found it contradicted. A single accurate run does not guarantee a reproducible one, and single-run pass rates overstate retry-free success.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team compared a new model with the current one on 100 tasks, each with a short, fixed answer. On a single run, the new model passed more tasks, and a teammate wants to switch today. What do you do?',
        hook: true,
        options: [
            {
                text: 'Switch. One passing run shows that the model handles the task.',
                claimId: 'llm_evaluation-24',
                feedback: 'The finding "One run of your test set" rules this out.',
            },
            {
                text: 'Switch. Its accuracy held steady over two runs, so its answers repeat too.',
                claimId: 'llm_evaluation-25',
                feedback: 'The finding "Steady accuracy, shifting answers" rules this out.',
            },
            {
                text: 'Run it again, and switch if it gives the same answers both times.',
                claimId: 'llm_evaluation-52',
                feedback: 'The finding "Stable and wrong" rules this out.',
            },
            {
                text: 'Sample each task many times, and count a task as passed if any sample is right.',
                claimId: 'llm_evaluation-114',
                feedback: 'The finding "Counting any correct sample" rules this out.',
            },
            {
                text: 'Draw two samples per task, and rank the two models by pass@k.',
                claimId: 'llm_evaluation-115',
                feedback: 'The finding "Few samples per item" rules this out.',
            },
            {
                text: 'Run both models several times on every task, score each run against the answer, and compare the averages with their uncertainty intervals.',
                feedback: 'Repeated runs, each scored for correctness, count what one run hides.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'By up to how many points did a single-run pass rate overstate how often a model succeeds without retries?',
                min: 0,
                max: 50,
                low: 17.8,
                high: 17.8,
                unit: ' points',
                claimId: 'llm_evaluation-24',
                reveal: 'Up to 17.8 points.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to rank two close models from repeated runs.',
        seeLessonId: 'how-to-rank-close-models',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howToRankCloseModels = {
    id: 'how-to-rank-close-models',
    area: 'llm_evaluation',
    title: 'How to rank close models',
    claimIds: ['llm_evaluation-49', 'llm_evaluation-53', 'llm_evaluation-51', 'llm_evaluation-113', 'llm_evaluation-96'],
    headings: {
        idea: 'One point apart',
        show: 'What a ranking rests on',
        apply: 'Ranking with repeated runs',
        close: 'Boss fight',
    },
    idea: 'Two models sit one point apart on a leaderboard. Which one is better? Run the benchmark again tomorrow, and would the order hold? This lesson looks at how to rank close models when each run of a model gives a different score, on open and frontier models from 2024 and 2025.',
    show: {
        illustrative: false,
        alt: 'Single-run leaderboards were brittle: 10 of 12 benchmark slices inverted at least one pairwise rank, and a second run removed about 83 percent of those inversions. Seed variance made small differences between training choices not meaningful. Several generations per item estimated a score more accurately than one. Common LLM testing frameworks treated each run as an isolated pass or fail.',
        graphic: {
            kind: 'table',
            columns: ['What you rank from', 'What the research found', 'Models and year'],
            // QUIZ-748. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A leaderboard from one run', '10 of 12 slices inverted at least one rank, and a second run removed about 83 percent of the inversions', 'Eight 2025 frontier models on AI4Math'],
                ['A small gap between training choices', 'Not meaningful under seed variance, and item response theory did little to reduce it', 'Llama-2-era open models, 2024'],
                ['Several generations per item', 'A more accurate score, with lower variance, than one generation per item', '2025 open models'],
                ['A common LLM testing framework', 'Treats each run as an isolated pass or fail, and does not aggregate repeated runs', 'Six frameworks, 2025'],
            ],
            claimIds: ['llm_evaluation-49', 'llm_evaluation-53', 'llm_evaluation-51', 'llm_evaluation-113'],
        },
    },
    // QUIZ-748. One page for each finding, from the leaderboard you read to the tools that would fix it.
    findings: [
        {
            heading: 'A leaderboard from one run',
            text: 'How far can you trust a leaderboard built from one run? Single-run leaderboards are brittle. Against the majority of three runs, 10 of 12 benchmark slices inverted at least one pairwise rank, and a second run removed about 83 percent of those inversions. The finding rests on eight 2025 frontier models on AI4Math, run three times each.',
            claimId: 'llm_evaluation-49',
            aside: {
                heading: 'Reasoning strategies too',
                text: 'Under greedy decoding, the best of ten reasoning strategies beat its nearest rival in only 77 percent of 30 runs, across 12 models in 2025.',
            },
            check: { statement: 'A second run removed most of the rank inversions that one run produced.', verdict: 'True' },
            badge: 'Rank inversions in single runs',
            withMyth: true,
        },
        {
            heading: 'How small a gap means nothing',
            text: 'So how small a gap is too small to trust? Seed variance in benchmark scores is large enough that small differences between training choices are not meaningful. Item response theory did little to reduce that variance. That was measured on Llama-2-era open models and models pretrained from scratch in 2024, where repeated runs also widened the prediction interval of a benchmark score. The finding compares training choices, not finished models from different providers.',
            claimId: 'llm_evaluation-53',
            check: { statement: 'Item response theory removed most of the seed variance in benchmark scores.', verdict: 'False' },
            badge: 'Seed variance in Llama-2-era models',
        },
        {
            heading: 'Several generations per item',
            text: 'What does a better measure look like? Scoring each item from several generations estimates a benchmark score more accurately, and with lower variance, than one generation per item. A hierarchical model over 2025 open models showed this. On 2025 classification tasks, instance-level intervals reached full coverage with three runs, where standard intervals reached at most 63 percent with eight.',
            claimId: 'llm_evaluation-51',
            check: { statement: 'One generation per item estimates a benchmark score as well as several generations do.', verdict: 'False' },
            badge: 'Several generations per item',
        },
        {
            heading: 'What your test framework counts',
            text: 'Does your testing framework do this for you? The correctness of an LLM feature is a distribution over runs. Yet common LLM testing frameworks treat each run as an isolated pass or fail, and do not aggregate repeated runs. That was found in 2025, in six open-source LLM testing frameworks and an agent sensitivity study. The finding names no model, so this lesson gives its year.',
            claimId: 'llm_evaluation-113',
            aside: {
                heading: 'What teams report',
                text: 'In 99 project reports from 2025, teams building LLM applications named unpredictable output as a main testing problem.',
            },
            check: { statement: 'Common LLM testing frameworks aggregate repeated runs of each test.', verdict: 'False' },
            badge: 'Six testing frameworks, 2025',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-96',
        heading: 'The myth of the single-run leaderboard',
        text: 'The belief goes like this: a single-run leaderboard score is reliable enough to rank close models. Read the top of the table, and pick the winner. We searched the research for this belief and found it contradicted. Leaderboards are documented as relying on single stochastic runs, and single runs inverted ranks in 10 of 12 slices and misranked reasoning strategies.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Two models sit one point apart on your team\'s leaderboard, from one run each. Your manager wants to pick the top one today. What do you do?',
        hook: true,
        options: [
            {
                text: 'Pick the top one. A single run ranks close models reliably.',
                claimId: 'llm_evaluation-49',
                feedback: 'The finding "A leaderboard from one run" rules this out.',
            },
            {
                text: 'Pick the top one. Any gap in a benchmark score is a real difference.',
                claimId: 'llm_evaluation-53',
                feedback: 'The finding "How small a gap means nothing" rules this out.',
            },
            {
                text: 'Keep one generation per item. It estimates the score as well as several.',
                claimId: 'llm_evaluation-51',
                feedback: 'The finding "Several generations per item" rules this out.',
            },
            {
                text: 'Leave it to your testing framework, which already aggregates repeated runs.',
                claimId: 'llm_evaluation-113',
                feedback: 'The finding "What your test framework counts" rules this out.',
            },
            {
                text: 'Score each item from several runs of both models, and pick a winner only if the gap holds across the runs.',
                feedback: 'Repeated runs show whether the gap is larger than the noise from run to run.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In how many of 12 benchmark slices did a single run invert at least one pairwise rank against the three-run majority?',
                min: 0,
                max: 12,
                low: 10,
                high: 10,
                unit: ' slices',
                claimId: 'llm_evaluation-49',
                reveal: '10 of 12 slices.',
            },
            {
                question: 'What share of those inversions did a second run remove?',
                min: 0,
                max: 100,
                low: 83,
                high: 83,
                unit: '%',
                claimId: 'llm_evaluation-49',
                reveal: 'About 83 percent.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover sampling several reasoning chains to answer one question.',
        seeLessonId: 'sampling-many-chains',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.modelChangesUnderItsName = {
    id: 'the-model-changes-under-its-name',
    area: 'llm_evaluation',
    title: 'The model changes under its name',
    claimIds: ['llm_evaluation-54', 'llm_evaluation-99', 'llm_evaluation-100'],
    headings: {
        idea: 'Same name, new model',
        show: 'What the name hides',
        apply: 'Keeping a score current',
        close: 'Boss fight',
    },
    // QUIZ-748. The plan names no guess game for this lesson, so the hook is the only question before the findings.
    idea: 'Your provider still serves the model under the name that you tested. So is it still the same model? This lesson looks at hosted models that change while the name stays put, from GPT-4 in 2023 to model families tracked week by week in 2026. It also looks at how cheaply you can tell that a change happened.',
    show: {
        illustrative: false,
        alt: 'Hosted models changed behavior over weeks without a public changelog, so a score measured once went stale. A provider can serve a changed model under the same name, and a cheap statistical test on a few outputs detected even a small change in 2025.',
        graphic: {
            kind: 'table',
            columns: ['What happened', 'What the research found', 'Models and year'],
            // QUIZ-748. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A hosted model over weeks', 'Behavior changed without a public changelog, so a score measured once went stale', 'Three model families, ten weekly waves, 2026'],
                ['A changed model under the same name', 'A cheap statistical test on a few outputs detected even a small change', '2025 APIs'],
            ],
            claimIds: ['llm_evaluation-54', 'llm_evaluation-99'],
        },
    },
    findings: [
        {
            heading: 'A score that goes stale',
            text: 'You measured your hosted model last month. Is that score still true? Hosted models change behavior over weeks without a public changelog, so a score measured once goes stale. Over ten weekly waves in 2026, one of three model families stayed stable, one improved and one degraded. In 2024, essay scores from PaLM 2, Claude 2, GPT-3.5 and GPT-4 fluctuated over time.',
            claimId: 'llm_evaluation-54',
            aside: {
                heading: 'The judge and the oldest case',
                text: 'In 2026, all five version contrasts that were studied shifted the severity of a judge. Between March and June 2023, GPT-4 fell from 84 to 51 percent on one task.',
            },
            check: { statement: 'A score measured once on a hosted model stays true while the model name stays the same.', verdict: 'False' },
            badge: 'Ten weekly waves, three families',
            withMyth: true,
        },
        {
            heading: 'Catching a silent change',
            text: 'Can you tell when the model under the name changed? A provider can serve a changed model under the same name, and a cheap statistical test on a few outputs can detect even a small change. In 2025, log-probability tracking on APIs detected one step of fine-tuning, at about a thousandth of the cost of earlier audits. A rank-based test from the same year caught quantized, fine-tuned and substituted models.',
            claimId: 'llm_evaluation-99',
            check: { statement: 'Detecting a small change to a served model takes a costly audit.', verdict: 'False' },
            badge: 'Cheap tests on a few outputs',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-100',
        heading: 'The myth of the fixed name',
        text: 'The belief goes like this: a model served under the same name and version behaves the same over time. Pin the name, and the model stays put. We searched the research for this belief and found it contradicted. Users are documented as expecting a consistent served model, and the March and June 2023 versions of GPT-4 differed by 33 points on one task.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your support bot passed its eval at 92 percent in March. Nobody touched it, and in May the same eval scores 78 percent. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The prompt history', text: 'Nobody edited the prompt, and the repository shows no change to it.' },
            { label: 'The eval set', text: 'The eval ran on the same items as in March.' },
            { label: 'The grader', text: 'The grader is an exact-match script, and it did not change.' },
            { label: 'The API call', text: 'The code still calls the same model name and version.' },
            {
                label: 'The drift study',
                claimId: 'llm_evaluation-54',
                text: 'Hosted models change behavior over weeks without a public changelog, so a score measured once goes stale.',
            },
        ],
        suspects: ['An edit to the prompt', 'Different eval items', 'A changed grader', 'A new model name in the code', 'The hosted model changed under its name'],
        culprit: 4,
        solution: 'The hosted model. The prompt, the items, the grader and the model name did not change, and hosted models change behavior over weeks without a public changelog.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team scored its hosted model on your eval set at launch, six months ago. The provider still serves the same model name, so your manager wants to reuse that score in this quarter\'s report. What do you do?',
        hook: true,
        options: [
            {
                text: 'Reuse it. A model served under the same name behaves the same over time.',
                claimId: 'llm_evaluation-54',
                feedback: 'The finding "A score that goes stale" rules this out.',
            },
            {
                text: 'Reuse it, and rerun the eval only when the provider\'s changelog lists a change.',
                claimId: 'llm_evaluation-54',
                feedback: 'The finding "A score that goes stale" rules this out.',
            },
            {
                text: 'Reuse it. Checking whether the served model changed takes a costly audit.',
                claimId: 'llm_evaluation-99',
                feedback: 'The finding "Catching a silent change" rules this out.',
            },
            {
                text: 'Rerun your eval set on the model that runs now, and report the date of the run with the score.',
                feedback: 'A score holds for the model that you measured, so measure the model that runs now.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a prompt that gets worse after an upgrade that you chose.',
        seeLessonId: 'a-model-upgrade-breaks-prompts',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz748Lessons = [exports.whatPassRateCounts, exports.howToRankCloseModels, exports.modelChangesUnderItsName];
// ---- End of QUIZ-748. ----
// ---- QUIZ-749: lessons 13 to 15, Benchmark Contamination. ----
exports.quiz749Lessons = [];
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
