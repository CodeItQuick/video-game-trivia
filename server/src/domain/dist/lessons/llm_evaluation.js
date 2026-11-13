"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz752Lessons = exports.quiz751Lessons = exports.quiz750Lessons = exports.quiz749Lessons = exports.quiz748Lessons = exports.quiz747Lessons = exports.sameInputDifferentResult = exports.whenJudgesAgree = exports.canJudgeGradeCorrectness = exports.quiz746Lessons = exports.quiz745Lessons = void 0;
// The lessons of Evaluating LLM Output, in eight batches (E52). The plan is
// docs/notes/2026-11-13-llm-evaluation-lesson-plan.md.
// ---- QUIZ-745: lessons 1 to 3, Judge Bias & Mitigation. ----
exports.quiz745Lessons = [];
// ---- End of QUIZ-745. ----
// ---- QUIZ-746: lessons 4 to 6, Judge Bias & Mitigation and Judge Validation. ----
exports.quiz746Lessons = [];
// ---- End of QUIZ-746. ----
// ---- QUIZ-747: lessons 7 to 9, Judge Validation and Repeatability. ----
exports.canJudgeGradeCorrectness = {
    id: 'can-a-judge-grade-correctness',
    area: 'llm_evaluation',
    title: 'Can a judge grade correctness',
    claimIds: ['llm_evaluation-09', 'llm_evaluation-10', 'llm_evaluation-11', 'llm_evaluation-12', 'llm_evaluation-105', 'llm_evaluation-46'],
    headings: {
        idea: 'A yes from the judge',
        show: 'What each judge result showed',
        apply: 'Grading correctness with a judge',
        close: 'Boss fight',
    },
    idea: 'Suppose that you ask a model whether an answer is correct, and it says yes. How far can you trust that yes? This lesson looks at a model used as a judge of correctness, not of style or preference. The research runs from 2024 judges such as GPT-4o and GPT-4-turbo to studies published in 2026.',
    show: {
        illustrative: false,
        alt: 'On code feedback in 2025, 14 judges accepted valid outputs at 96 percent and rejected invalid ones under 25 percent. On hard pairs where correctness decides, strong 2024 judges such as GPT-4o scored only slightly above random. On Omni-MATH-2 in 2026, the original Omni-Judge was wrong in 96.4 percent of its disagreements with GPT-5 mini. Qwen3 policies optimized against a reference-free judge on GSM8K moved the pass rate from 0.72 to 0.94 while true accuracy stayed at 0.20. Without a reference answer, a judge agreed with experts mainly on questions that it could answer itself, and an expert reference largely closed the gap.',
        graphic: {
            kind: 'table',
            columns: ['Setup', 'Result', 'Models and year'],
            rows: [
                ['Judging code feedback', 'Valid outputs accepted at 96 percent, invalid ones rejected under 25 percent', '14 judges, 2025'],
                ['Hard pairs where correctness decides', 'Only slightly above random', 'GPT-4o and other strong judges, 2024'],
                ['A judge weaker than the models it grades', 'Omni-Judge was wrong in 96.4 percent of its disagreements with GPT-5 mini', 'Omni-MATH-2, 2026'],
                ['A model optimized against a reference-free judge', 'Pass rate from 0.72 to 0.94, while true accuracy stayed at 0.20', 'Qwen3 policies on GSM8K, 2026'],
                ['A judge with and without an expert reference', 'Agrees with experts mainly where it can answer itself, and a reference largely closes the gap', 'Finance questions, 2025 models'],
            ],
            claimIds: ['llm_evaluation-10', 'llm_evaluation-11', 'llm_evaluation-105', 'llm_evaluation-12', 'llm_evaluation-09'],
        },
    },
    findings: [
        {
            heading: 'A judge that says yes',
            text: 'When you ask a judge whether an output is correct, which way does it lean? LLM judges are lenient: they accept valid outputs at a high rate and reject invalid ones poorly. On code feedback, the true positive rate was 96 percent against a true negative rate under 25 percent. That result comes from 14 judges on 366 Python programs in 2025, and a 2024 study found leniency across 13 judges.',
            claimId: 'llm_evaluation-10',
            check: { statement: 'LLM judges reject invalid code feedback about as well as they accept valid feedback.', verdict: 'False' },
            badge: 'Leniency across 14 judges',
        },
        {
            heading: 'When correctness decides',
            text: 'What if the two answers are hard to tell apart, and only correctness decides? On such pairs, strong 2024 judges such as GPT-4o scored only slightly above random. The pairs covered knowledge, reasoning, math and coding. The best code judge, GPT-4-turbo, still often misjudged whether Java and Python methods were correct.',
            claimId: 'llm_evaluation-11',
            check: { statement: 'On hard pairs where correctness decides, GPT-4o scored well above random.', verdict: 'False' },
            badge: 'Hard pairs, 2024 judges',
        },
        {
            heading: 'A judge weaker than the models',
            text: 'Does it matter whether the judge is weaker than the models it grades? A judge weaker than the models it grades masks real differences between them. The evidence comes from Omni-MATH-2, with 4,181 audited problems and expert annotation, in 2026. There, the original Omni-Judge was wrong in 96.4 percent of its disagreements with GPT-5 mini.',
            claimId: 'llm_evaluation-105',
            check: { statement: 'A weaker judge still shows the real differences between the models that it grades.', verdict: 'False' },
            badge: 'Omni-Judge against GPT-5 mini',
        },
        {
            heading: 'Training against the judge',
            text: 'What happens when you train a model against the judge? A model optimized against a reference-free judge raises the judge\'s pass rate without raising accuracy. In 2026, Qwen3 policies on GSM8K moved the pass rate from 0.72 to 0.94 while true accuracy stayed at 0.20. A judge that solves the problem before it reads the candidate almost stops accepting wrong answers. Committing an answer first cut the false-positive rate from 0.719 to 0.012.',
            claimId: 'llm_evaluation-12',
            aside: {
                heading: 'Format biases too',
                text: 'Models also exploit judge format biases on AlpacaEval and Chatbot Arena, in a result published in 2024.',
            },
            check: { statement: 'Training a model against a reference-free judge raised its true accuracy along with the pass rate.', verdict: 'False' },
            badge: 'Qwen3 policies on GSM8K',
        },
        {
            heading: 'What a reference answer does',
            text: 'So what does a judge need to grade correctness? Without a reference answer, a judge agrees with experts mainly on questions that it can answer itself, and supplying an expert reference largely closes the gap. That was measured on finance questions with 1,200 expert-graded responses from 2025 models. In 2026, adding a reference flipped up to 85 percent of correct or incorrect verdicts in three languages. A GPT-4 judge also lost much of its value without a reference in the prompt, in 2024.',
            claimId: 'llm_evaluation-09',
            check: { statement: 'Without a reference answer, a judge agrees with experts best on questions that it cannot answer.', verdict: 'False' },
            badge: 'Expert reference answers',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'llm_evaluation-46',
        heading: 'The myth of the reference-free judge',
        text: 'The belief goes like this: a judge can grade correctness reliably without a reference answer. It is the premise of reference-free and self-rewarding pipelines. We searched the research for this belief and found it contradicted. Judges without a reference are reliable mainly where they could answer the question themselves.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants a model to grade whether the answers of your code assistant are correct, with no reference answers. Then the team plans to tune the assistant against that grade. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ship it. A judge that accepts most outputs is accepting correct ones.',
                claimId: 'llm_evaluation-10',
                feedback: 'The finding "A judge that says yes" rules this out.',
            },
            {
                text: 'Ship it with a strong 2024 judge, which grades hard correctness pairs well.',
                claimId: 'llm_evaluation-11',
                feedback: 'The finding "When correctness decides" rules this out.',
            },
            {
                text: 'Ship it with a small, cheap judge, which shows the same differences between models.',
                claimId: 'llm_evaluation-105',
                feedback: 'The finding "A judge weaker than the models" rules this out.',
            },
            {
                text: 'Tune the assistant until the judge\'s pass rate climbs, and report that as a gain.',
                claimId: 'llm_evaluation-12',
                feedback: 'The finding "Training against the judge" rules this out.',
            },
            {
                text: 'Leave out reference answers, because the judge can work out correctness on its own.',
                claimId: 'llm_evaluation-09',
                feedback: 'The finding "What a reference answer does" rules this out.',
            },
            {
                text: 'Give the judge reference answers, and test it on answers that you know are wrong before you trust its pass rate.',
                feedback: 'A reference closes most of the gap, and known wrong answers show how lenient your judge is.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On code feedback, what true positive rate did LLM judges reach?',
                min: 0,
                max: 100,
                low: 96,
                high: 96,
                unit: '%',
                claimId: 'llm_evaluation-10',
                reveal: '96 percent, against a true negative rate under 25 percent.',
            },
            {
                question: 'In what share of its disagreements with GPT-5 mini was the original Omni-Judge wrong?',
                min: 0,
                max: 100,
                low: 96.4,
                high: 96.4,
                unit: '%',
                claimId: 'llm_evaluation-105',
                reveal: '96.4 percent, on audited Omni-MATH-2 problems.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover agents that edit the tests that grade them.',
        seeLessonId: 'how-agents-game-their-verifier',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whenJudgesAgree = {
    id: 'when-judges-agree-with-each-other',
    area: 'llm_evaluation',
    title: 'When judges agree with each other',
    claimIds: ['llm_evaluation-70', 'llm_evaluation-78', 'llm_evaluation-126', 'llm_evaluation-81', 'llm_evaluation-63', 'llm_evaluation-79'],
    headings: {
        idea: 'Safety in numbers',
        show: 'What agreement showed',
        apply: 'Reading agreement among judges',
        close: 'Boss fight',
    },
    idea: 'Suppose that one LLM judge seems shaky, so you add four more and take their verdict together. Five judges must be safer than one, right? This lesson looks at what agreement says, both among judges and inside one judge across runs. The studies were published in 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'In 2026, 12 judges from 4 providers spread 15 to 33 percent of the score range, against about 1 percent between trained humans. Ten judges carried about as much information as 3.5 independent ones. A clarified rubric raised agreement among five judges on SummEval with no change in agreement with experts. The most deterministic of six frontier judges reached perfect consistency and agreed with ground truth 51 percent of the time. On Arena-Hard Auto, over 90 percent of one judge\'s verdict variance went unexplained by its own rubric.',
        graphic: {
            kind: 'table',
            columns: ['Setup', 'Result', 'Judges and year'],
            rows: [
                ['Severity of judges from different providers', 'Spread 15 to 33 percent of the score range, against about 1 percent for trained humans', '12 judges from 4 providers, 2026'],
                ['Ten judges on the same items', 'About as much information as 3.5 independent judges', 'Open-weight and frontier judges, 2026'],
                ['A rubric clarified until judges agree', 'Agreement among judges rose, and agreement with experts did not change', 'Five judges from three providers on SummEval, 2026'],
                ['A judge that repeats its verdicts', 'Perfect consistency, and 51 percent agreement with ground truth', 'Six frontier judges, 2026'],
                ['A benchmark ranked by a judge', 'Over 90 percent of one judge\'s verdict variance unexplained by its rubric', 'DeepSeek-R1-32B and other 2025 judges'],
            ],
            claimIds: ['llm_evaluation-70', 'llm_evaluation-78', 'llm_evaluation-126', 'llm_evaluation-81', 'llm_evaluation-63'],
        },
    },
    findings: [
        {
            heading: 'Judges from different providers',
            text: 'How far apart are two judges on the same work? LLM judges differ far more from each other in severity than trained human raters do. In 2026, 12 judges from 4 providers spread 15 to 33 percent of the score range, against about 1 percent between trained humans. In another 2026 study, nine judges reached a Krippendorff alpha of 0.042 with each other, while each stayed self-consistent.',
            claimId: 'llm_evaluation-70',
            check: { statement: 'Two LLM judges differ in severity about as much as two trained human raters.', verdict: 'False' },
            badge: 'Severity across 12 judges',
        },
        {
            heading: 'How many votes a panel casts',
            text: 'So does a panel of judges give you independent votes? Judge errors are correlated, so ten judges carried about as much information as 3.5 independent ones. Ignoring the shared errors made one system look significantly better in up to 28 percent of comparisons. The ten were open-weight and frontier judges in a 2026 study, with stronger dependence among the frontier judges from different providers.',
            claimId: 'llm_evaluation-78',
            check: { statement: 'Ten LLM judges carry about as much information as ten independent judges.', verdict: 'False' },
            badge: 'Correlated errors in ten judges',
        },
        {
            heading: 'Tuning judges to agree',
            text: 'What if you clarify the rubric until the judges agree? Making judges agree more with each other does not bring them closer to human ratings. In 2026, rubric clarification raised agreement among five judges from three providers on SummEval, with no change in agreement with experts. Another 2026 study found that sample-level agreement fell well below model-level agreement.',
            claimId: 'llm_evaluation-126',
            check: { statement: 'A clearer rubric that raised agreement among judges also raised their agreement with experts.', verdict: 'False' },
            badge: 'Rubric clarification on SummEval',
            withMyth: true,
        },
        {
            heading: 'A judge that agrees with itself',
            text: 'What about one judge that gives the same verdict every time? A judge\'s run-to-run consistency says little about its accuracy. The most deterministic of six frontier judges reached perfect consistency by repeating wrong verdicts, and agreed with ground truth 51 percent of the time. That was six frontier judges over four benchmarks in 2026. In another 2026 study, two production judges combined test-retest reliability above 0.95 with severe position bias.',
            claimId: 'llm_evaluation-81',
            check: { statement: 'A judge that gives the same verdict on every run is an accurate judge.', verdict: 'False' },
            badge: 'Six frontier judges, four benchmarks',
        },
        {
            heading: 'What it does to a ranking',
            text: 'Where does this leave a leaderboard? An LLM-judged benchmark can produce confident rankings that are mostly noise. On Arena-Hard Auto, over 90 percent of one judge\'s verdict variance went unexplained by its own rubric. The judges were DeepSeek-R1-32B and other popular 2025 judges, with factor correlations above 0.93 for most criteria. ELO-style aggregation masked the ranking uncertainty.',
            claimId: 'llm_evaluation-63',
            check: { statement: 'A confident ranking from an LLM-judged benchmark is a reliable ranking.', verdict: 'False' },
            badge: 'Rankings on Arena-Hard Auto',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-79',
        heading: 'The myth of the agreeing panel',
        text: 'The belief goes like this: when several LLM judges agree, the verdict is correct. We searched the research for this belief and found it contradicted. Two 2026 studies name it as the assumption behind judge consensus. Then they measure correlated errors and illusory agreement.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A teammate proposes five LLM judges from different providers, a rubric tuned until they agree, and a leaderboard from their combined verdicts. What do you do?',
        hook: true,
        options: [
            {
                text: 'Swap in whichever judge is cheapest, because judges score alike.',
                claimId: 'llm_evaluation-70',
                feedback: 'The finding "Judges from different providers" rules this out.',
            },
            {
                text: 'Count the five judges as five independent votes.',
                claimId: 'llm_evaluation-78',
                feedback: 'The finding "How many votes a panel casts" rules this out.',
            },
            {
                text: 'Tune the rubric until the judges agree, and call that accuracy.',
                claimId: 'llm_evaluation-126',
                feedback: 'The finding "Tuning judges to agree" rules this out.',
            },
            {
                text: 'Keep only the judge that gives the same verdict on every rerun.',
                claimId: 'llm_evaluation-81',
                feedback: 'The finding "A judge that agrees with itself" rules this out.',
            },
            {
                text: 'Publish the leaderboard, because the ranking looks confident.',
                claimId: 'llm_evaluation-63',
                feedback: 'The finding "What it does to a ranking" rules this out.',
            },
            {
                text: 'Compare a sample of the judges\' verdicts with human labels before you trust the panel or its ranking.',
                feedback: 'Agreement among judges, or inside one judge, did not show accuracy, so a human sample has to.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Ten correlated judges carried about as much information as how many independent ones?',
                min: 1,
                max: 10,
                low: 3.5,
                high: 3.5,
                unit: ' judges',
                claimId: 'llm_evaluation-78',
                reveal: 'About 3.5 independent judges.',
            },
            {
                question: 'How often did the most deterministic of six frontier judges agree with ground truth?',
                min: 0,
                max: 100,
                low: 51,
                high: 51,
                unit: '%',
                claimId: 'llm_evaluation-81',
                reveal: '51 percent of the time, with perfect consistency.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how far a single judge agrees with human labels.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.sameInputDifferentResult = {
    id: 'same-input-different-result',
    area: 'llm_evaluation',
    title: 'Same input, different result',
    claimIds: ['llm_evaluation-21', 'llm_evaluation-23', 'llm_evaluation-50', 'llm_evaluation-80'],
    headings: {
        idea: 'Run it again',
        show: 'How much each run moved',
        apply: 'Running an eval more than once',
        close: 'Boss fight',
    },
    idea: 'Suppose that you set the temperature to zero, run your eval, and write down the score. Run it again tomorrow, and you expect the same number. That is the hope, anyway. This lesson looks at how much one input can move from run to run, for the model under test and for the judge that grades it. The studies run from 2024 models to 2026 judges.',
    show: {
        illustrative: false,
        alt: 'Under deterministic settings, five 2024 models varied in accuracy by up to 15 percent across ten runs, and the best and worst possible runs were up to 70 percent apart. Four temperature-zero frontier judges pinned to one version flipped about 5 percent of verdicts on average and about 40 percent on close calls in 2026. In 2025, 18 to 28 percent of harmful prompts flipped between refusal and compliance on four models. Pairwise verdicts of GPT-4o-mini and GPT-4.1-mini flipped on 13.6 percent of identical trials, and about 11 trials recovered the stable verdict.',
        graphic: {
            kind: 'table',
            columns: ['Setup', 'Result', 'Models and year'],
            rows: [
                ['Deterministic settings, ten runs', 'Accuracy varied by up to 15 percent, and the best and worst possible runs were up to 70 percent apart', 'Five 2024 models'],
                ['A temperature-zero judge pinned to one version', 'About 5 percent of verdicts flipped on average, and about 40 percent on close calls', 'Four frontier judges, 2026'],
                ['Single-shot safety evaluations', '18 to 28 percent of harmful prompts flipped between refusal and compliance', 'Llama 3.1 8B, Qwen 2.5 7B, Qwen 3 8B and Gemma 3 12B, 2025'],
                ['Single-trial pairwise judging', 'Verdicts flipped on 13.6 percent of identical trials, and about 11 trials recovered the stable verdict', 'GPT-4o-mini and GPT-4.1-mini, 2026'],
            ],
            claimIds: ['llm_evaluation-21', 'llm_evaluation-23', 'llm_evaluation-50', 'llm_evaluation-80'],
        },
    },
    findings: [
        {
            heading: 'Deterministic settings, different scores',
            text: 'Does a deterministic setting give you a deterministic score? Under settings configured to be deterministic, accuracy varied by up to 15 percent across ten runs. The gap between the best and worst possible runs reached up to 70 percent. That was five 2024 models on eight tasks, zero-shot and few-shot.',
            claimId: 'llm_evaluation-21',
            aside: {
                heading: 'Not only scores',
                text: 'In 2026, six models gave considerably different data analyses over ten identical executions.',
            },
            check: { statement: 'Under settings configured to be deterministic, accuracy stayed the same across ten runs.', verdict: 'False' },
            badge: 'Five 2024 models, ten runs',
        },
        {
            heading: 'A judge at temperature zero',
            text: 'What about the judge that grades those runs? A temperature-zero judge pinned to one model version still flips verdicts. It flipped about 5 percent of items on average and about 40 percent of close-call items. That was four frontier judges on Arena-Hard, AlpacaEval 2 and MT-Bench in 2026.',
            claimId: 'llm_evaluation-23',
            aside: {
                heading: 'When temperature is not a setting',
                text: 'Under forced greedy decoding, one or two of 7 borderline safety items stayed non-reproducible. Claude Opus 4.7 and 4.8 no longer accept a temperature setting.',
            },
            check: { statement: 'A temperature-zero judge pinned to one model version gives the same verdict on every item.', verdict: 'False' },
            badge: 'Four frontier judges, 2026',
        },
        {
            heading: 'Borderline safety prompts',
            text: 'Does this matter for a safety test? Single-shot safety evaluations misjudge borderline prompts. Across seeds and temperatures, 18 to 28 percent of harmful prompts flipped between refusal and compliance. That was Llama 3.1 8B, Qwen 2.5 7B, Qwen 3 8B and Gemma 3 12B on 876 prompts in 2025.',
            claimId: 'llm_evaluation-50',
            aside: {
                heading: 'The grader default',
                text: 'A 2026 safety harness that left the grader temperature unset ran at the provider default of 1.0. It flipped borderline items in up to about half of 20 runs.',
            },
            check: { statement: 'Across seeds and temperatures, every harmful prompt kept the same refusal or compliance.', verdict: 'False' },
            badge: 'Four models, 876 prompts',
        },
        {
            heading: 'How many runs a verdict needs',
            text: 'So how many runs does a judge verdict need? Single-trial judging is too noisy for a decision. Pairwise verdicts flipped on 13.6 percent of identical trials, and about 11 trials were needed for a majority to recover the stable verdict. That was GPT-4o-mini and GPT-4.1-mini on 29 tasks with 50 trials each, in 2026. Deterministic decoding reduced the flips without ending them.',
            claimId: 'llm_evaluation-80',
            check: { statement: 'One trial of a pairwise judge is enough for a decision.', verdict: 'False' },
            badge: 'GPT-4o-mini and GPT-4.1-mini',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your eval runs each prompt once at temperature zero, and a temperature-zero judge grades each output once. A teammate says that the setup is deterministic, so one run is enough. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep one run, because temperature zero makes the score repeat.',
                claimId: 'llm_evaluation-21',
                feedback: 'The finding "Deterministic settings, different scores" rules this out.',
            },
            {
                text: 'Keep one judge run, because the judge is pinned to one model version.',
                claimId: 'llm_evaluation-23',
                feedback: 'The finding "A judge at temperature zero" rules this out.',
            },
            {
                text: 'Keep one run for the safety prompts, because one refusal settles it.',
                claimId: 'llm_evaluation-50',
                feedback: 'The finding "Borderline safety prompts" rules this out.',
            },
            {
                text: 'Run the judge twice, and keep the verdict when the two runs agree.',
                claimId: 'llm_evaluation-80',
                feedback: 'The finding "How many runs a verdict needs" rules this out.',
            },
            {
                text: 'Run each item several times, and report how often its result changes along with the score.',
                feedback: 'Each finding shows results that change between runs, so the change belongs in the report.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Under deterministic settings, by how much did accuracy vary across ten runs?',
                min: 0,
                max: 100,
                low: 15,
                high: 15,
                unit: '%',
                claimId: 'llm_evaluation-21',
                reveal: 'Up to 15 percent.',
            },
            {
                question: 'On close-call items, how often did a temperature-zero judge flip its verdict?',
                min: 0,
                max: 100,
                low: 40,
                high: 40,
                unit: '%',
                claimId: 'llm_evaluation-23',
                reveal: 'About 40 percent, and about 5 percent of items on average.',
            },
            {
                question: 'What share of harmful prompts flipped between refusal and compliance across seeds and temperatures?',
                min: 0,
                max: 100,
                low: 18,
                high: 28,
                unit: '%',
                claimId: 'llm_evaluation-50',
                reveal: '18 to 28 percent.',
            },
            {
                question: 'About how many trials did a majority need to recover the stable verdict of a pairwise judge?',
                min: 1,
                max: 50,
                low: 11,
                high: 11,
                unit: ' trials',
                claimId: 'llm_evaluation-80',
                reveal: 'About 11 trials.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what a pass rate over several runs counts.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz747Lessons = [exports.canJudgeGradeCorrectness, exports.whenJudgesAgree, exports.sameInputDifferentResult];
// ---- End of QUIZ-747. ----
// ---- QUIZ-748: lessons 10 to 12, Repeatability. ----
exports.quiz748Lessons = [];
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
