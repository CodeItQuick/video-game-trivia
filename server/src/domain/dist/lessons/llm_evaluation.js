"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz752Lessons = exports.quiz751Lessons = exports.quiz750Lessons = exports.quiz749Lessons = exports.quiz748Lessons = exports.quiz747Lessons = exports.quiz746Lessons = exports.aJudgeAgainstHumanLabels = exports.aJudgeOrAnOverlapMetric = exports.fixesForJudgeBias = exports.quiz745Lessons = void 0;
// The lessons of Evaluating LLM Output, in eight batches (E52). The plan is
// docs/notes/2026-11-13-llm-evaluation-lesson-plan.md.
// ---- QUIZ-745: lessons 1 to 3, Judge Bias & Mitigation. ----
exports.quiz745Lessons = [];
// ---- End of QUIZ-745. ----
// ---- QUIZ-746: lessons 4 to 6, Judge Bias & Mitigation and Judge Validation. ----
exports.fixesForJudgeBias = {
    id: 'fixes-for-judge-bias',
    area: 'llm_evaluation',
    title: 'Fixes for judge bias',
    claimIds: ['llm_evaluation-19', 'llm_evaluation-68', 'llm_evaluation-13', 'llm_evaluation-14', 'llm_evaluation-69', 'llm_evaluation-47'],
    headings: {
        idea: 'Everyone has a favorite fix',
        show: 'What each fix did',
        apply: 'Choosing a fix',
        close: 'Boss Fight',
    },
    idea: 'Suppose that your LLM judge grades answers, and a spot check shows that it gets some of them wrong. Everyone on the team has a favorite fix: turn the temperature down, ask again, add more judges, or train the judge. Which of them work, and what does each one buy? This lesson walks through the fixes, from a setting you can change in a minute to a judge that you fine-tune. The research runs from 2024 judge models to 2026 studies of judges such as Gemini 2.5 Flash, Claude Sonnet 4 and gpt-5-nano.',
    show: {
        illustrative: false,
        alt: 'Lower judge temperature bought consistency rather than accuracy, on 2025 open models and in a 2026 study. Averaging a judge\'s scores over repeated identical queries improved agreement with expert scores for Gemma 3, Llama 4 Scout, Qwen3 and DeepSeek R1 in 2025, and majority voting over 20 runs improved but did not remove underscoring in 2026. A strict three-judge ensemble across Qwen, Llama and Gemma still accepted 55 percent of hacked answers in 2026. In one 2026 study, debiased Gemini 2.5 Flash reached 71.0 percent agreement against 69.5 percent for Claude Sonnet 4, at about one fifteenth of the cost. Fine-tuning on preference data built to offset six known bias types made 2024 judge models more robust to those biases.',
        graphic: {
            kind: 'table',
            columns: ['Fix', 'Result', 'Models and year'],
            // The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A lower judge temperature', 'Consistency rather than accuracy: sampled judging aligned better with humans than greedy judging', '2025 open models, and a 2026 study'],
                ['Averaging repeated identical queries', 'Better agreement with expert scores, and 20-run voting improved but did not remove underscoring', 'Gemma 3, Llama 4 Scout, Qwen3 and DeepSeek R1, 2025, and three judges, 2026'],
                ['Several judges voting', 'Shared bias stayed: a strict three-judge ensemble still accepted 55 percent of hacked answers', 'Qwen, Llama and Gemma, 2026, and 14 judges, 2025'],
                ['The right debiasing on a mid-tier judge', '71.0 percent agreement against 69.5 for Claude Sonnet 4, at about one fifteenth of the cost', 'Gemini 2.5 Flash, one 2026 study'],
                ['Fine-tuning on preference data that offsets known biases', 'More robust to those biases', 'Six bias types, 2024 judge models'],
            ],
            claimIds: ['llm_evaluation-19', 'llm_evaluation-68', 'llm_evaluation-13', 'llm_evaluation-14', 'llm_evaluation-69'],
        },
    },
    // One page for each finding, from a setting you change in a minute to a judge that you train.
    findings: [
        {
            heading: 'What a lower temperature buys',
            text: 'Can you turn the temperature down and call it fixed? Lower judge temperature buys consistency rather than accuracy. Sampled judging aligned better with humans than greedy judging, and higher temperature exposed uncertainty that greedy decoding hid. The finding rests on 2025 open models on BIGGENBench and EvalBiasBench, and on a 2026 study across judge models, prompting strategies and evaluation paradigms.',
            claimId: 'llm_evaluation-19',
            check: { statement: 'Greedy judging aligned better with humans than sampled judging.', verdict: 'False' },
            badge: 'Judge temperature',
        },
        {
            heading: 'Asking the same judge again',
            text: 'What if you ask the same judge the same question several times? Averaging a judge\'s scores over repeated identical queries improves its agreement with expert scores. That held for Gemma 3, Llama 4 Scout, Qwen3 and DeepSeek R1 on 2,780 papers in 2025. In 2026, majority voting over 20 runs improved but did not remove underscoring, with gpt-4.1-nano, gpt-5-nano and gpt-oss-20b.',
            claimId: 'llm_evaluation-68',
            check: { statement: 'Majority voting over 20 runs of one judge removed its underscoring.', verdict: 'False' },
            badge: 'Repeated identical queries',
        },
        {
            heading: 'More judges, the same bias',
            text: 'Then why not ask several judges? An ensemble of judges does not remove shared judge bias. In 2026, a strict three-judge ensemble across Qwen, Llama and Gemma still accepted 55 percent of hacked answers. In 2025, majority voting over 14 judges did not fix leniency. And a jury of 2026 frontier judges matched clinicians on one more criterion of 11.',
            claimId: 'llm_evaluation-13',
            check: { statement: 'Majority voting over 14 judges fixed their leniency.', verdict: 'False' },
            badge: 'Ensembles and juries',
            withMyth: true,
        },
        {
            heading: 'A cheaper judge, debiased',
            text: 'Do you need the most expensive judge? A cheaper mid-tier judge with the right debiasing can match a frontier judge. Debiased Gemini 2.5 Flash reached 71.0 percent agreement against 69.5 percent for Claude Sonnet 4, at about one fifteenth of the cost. That comes from one 2026 study of nine debiasing strategies, five judges and three benchmarks.',
            claimId: 'llm_evaluation-14',
            check: { statement: 'A debiased mid-tier judge can match a frontier judge at a fraction of the cost.', verdict: 'True' },
            badge: 'Debiased Gemini 2.5 Flash',
        },
        {
            heading: 'Training the bias out',
            text: 'What about training the judge itself? Fine-tuning a judge on preference data built to offset known biases makes it more robust to those biases. That was measured on six bias types with 2024 judge models. Note the limit: the data targets known biases, and the finding covers those biases only.',
            claimId: 'llm_evaluation-69',
            check: { statement: 'Fine-tuning on data built to offset known biases made judges more robust to them.', verdict: 'True' },
            badge: 'Fine-tuning against known biases',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-47',
        heading: 'The myth of the voting panel',
        text: 'The belief goes like this: several judges voting cancel out the bias of each judge. Ask three, take the majority, and the quirks wash out. We searched the research for this belief and found it contradicted. Majority voting and juries were proposed as mitigations, and they measured short in three independent studies.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your LLM judge grades support answers, and a spot check shows that it disagrees with your reviewers too often. The team wants a fix this week. What do you do?',
        // The scenario opens the lesson, and each wrong call points back to the finding that refutes it.
        hook: true,
        options: [
            {
                text: 'Set the judge temperature to zero, so that it grades more accurately.', claimId: 'llm_evaluation-19',
                feedback: 'The finding "What a lower temperature buys" rules this out.',
            },
            {
                text: 'Run the judge once per answer. Asking again only adds cost.', claimId: 'llm_evaluation-68',
                feedback: 'The finding "Asking the same judge again" rules this out.',
            },
            {
                text: 'Add two more judges and take the majority. Their biases cancel out.', claimId: 'llm_evaluation-13',
                feedback: 'The finding "More judges, the same bias" rules this out.',
            },
            {
                text: 'Buy the most expensive frontier judge. A cheaper judge cannot match it.', claimId: 'llm_evaluation-14',
                feedback: 'The finding "A cheaper judge, debiased" rules this out.',
            },
            {
                text: 'Leave the judge as it is. No training makes a judge more robust to a known bias.', claimId: 'llm_evaluation-69',
                feedback: 'The finding "Training the bias out" rules this out.',
            },
            {
                text: 'Try a fix, then check the judge again against a sample of your reviewers\' labels.',
                feedback: 'The fixes were measured on other judges and tasks, so your own labels show which one helps yours.',
            },
        ],
    },
    // The gap guesser stands in for the roulette of the plan, because -14 gives one pair of values, not three rounds.
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'What percent agreement did a debiased Gemini 2.5 Flash judge reach?',
                min: 0, max: 100, low: 71, high: 71, unit: '%', claimId: 'llm_evaluation-14',
                reveal: '71.0 percent, in one 2026 study.',
            },
            {
                question: 'In the same study, what percent agreement did Claude Sonnet 4, a frontier judge, reach?',
                min: 0, max: 100, low: 69.5, high: 69.5, unit: '%', claimId: 'llm_evaluation-14',
                reveal: '69.5 percent, so the cheaper debiased judge matched it.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to check a judge against human labels.',
        seeLessonId: 'a-judge-against-human-labels',
    },
    // The guess comes before any page that shows 71.0 or 69.5, each finding has its own page, and the
    // ship-it page answers the scenario that the idea page poses.
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aJudgeOrAnOverlapMetric = {
    id: 'a-judge-or-an-overlap-metric',
    area: 'llm_evaluation',
    title: 'A judge or an overlap metric',
    claimIds: ['llm_evaluation-106', 'llm_evaluation-107', 'llm_evaluation-15', 'llm_evaluation-108', 'llm_evaluation-110'],
    headings: {
        idea: 'The number went up',
        show: 'Overlap metrics against judges',
        apply: 'Choosing a grader',
        close: 'Boss Fight',
    },
    idea: 'BLEU and ROUGE are cheap and fast, and they give you a number for every output. So why pay a model to grade text instead? This lesson asks when an LLM judge beats an overlap metric, and when it does not. The studies run from 2020 to 2026, on summaries, dialogue, clinical notes and code.',
    show: {
        illustrative: false,
        alt: 'Lexical overlap metrics such as BLEU and ROUGE correlated poorly with human judgment on open-ended generation, from 2020 to 2025, though ROUGE-L tracked humans well on short English answers in 2024. In 2025 work, lexical metrics penalized paraphrases that kept the meaning and gave high scores to answers with critical factual errors. On code translation, judges that output a score directly reached a Pearson correlation of 81.32 with human scores against 34.23 for ChrF++, on three 2024 datasets. Strong proprietary judges tracked human ratings of summaries better than ROUGE and BERTScore, and open-weight judges could fall below criteria-specific metrics, in 2024 and 2025.',
        graphic: {
            kind: 'table',
            columns: ['Comparison', 'Result', 'Setup and year'],
            // The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['BLEU and ROUGE against people on open-ended text', 'Poor correlation, though ROUGE-L held up on short English answers', 'G-Eval on GPT-4, 2023, BLEURT, 2020, 37 clinical-note studies, 2025'],
                ['Lexical metrics on paraphrases and facts', 'Paraphrases that keep the meaning lose points, and critical factual errors can still score high', 'Clinical cases and botanical answers, 2025'],
                ['Direct-score judges against ChrF++ on code translation', 'Pearson 81.32 against 34.23', 'Seven judge methods on three 2024 datasets'],
                ['Proprietary and open-weight judges on summaries', 'Proprietary judges beat ROUGE and BERTScore, and open-weight judges can fall below criteria-specific metrics', 'Five 2025 LLMs, and patent summaries, 2024'],
            ],
            claimIds: ['llm_evaluation-106', 'llm_evaluation-107', 'llm_evaluation-15', 'llm_evaluation-108'],
        },
    },
    // One page for each finding, from the metric you use now to the limits of a judge.
    findings: [
        {
            heading: 'Does overlap track people?',
            text: 'Do BLEU and ROUGE agree with what people think of a text? Lexical overlap metrics such as BLEU and ROUGE correlate poorly with human judgment on open-ended generation. The comparisons include GPT-4-based G-Eval against BLEU and ROUGE on summarization and dialogue in 2023, BLEURT on WMT in 2020, and 37 clinical-note studies in 2025. There is a limit: in 2024, ROUGE-L tracked humans well on short English answers, and failed on free-form and cross-lingual tasks.',
            claimId: 'llm_evaluation-106',
            check: { statement: 'BLEU and ROUGE correlate well with human judgment on open-ended generation.', verdict: 'False' },
            badge: 'BLEU and ROUGE against people',
        },
        {
            heading: 'What an overlap score misses',
            text: 'What does an overlap score miss? Lexical metrics penalize paraphrases that keep the meaning. And an answer that scores high on them can still carry critical factual errors. Both results come from 2025 work: synthetic clinical cases with targeted perturbations, and botanical question answering against expert ratings.',
            claimId: 'llm_evaluation-107',
            check: { statement: 'An answer with a high lexical score can still carry critical factual errors.', verdict: 'True' },
            badge: 'Paraphrases and factual errors',
            withMyth: true,
        },
        {
            heading: 'Judges on code',
            text: 'Does the same hold for code? For code translation and generation, judges that output a score directly correlate with human scores far better than lexical metrics. On code translation, the Pearson correlation was 81.32 for those judges against 34.23 for ChrF++. That covers seven judge methods on three 2024 software engineering datasets, and in 2026 lexical answer matching correlated poorly with humans across 36 models and 15 tasks.',
            claimId: 'llm_evaluation-15',
            check: { statement: 'On code translation, ChrF++ tracked human scores better than a direct-score judge.', verdict: 'False' },
            badge: 'Judges against ChrF++ on code',
        },
        {
            heading: 'Does any judge do better?',
            text: 'So does any model judge beat the metrics? Strong proprietary LLM judges track human ratings of summaries better than ROUGE and BERTScore. But open-weight judges can fall below criteria-specific metrics. The evidence is a multilingual summary meta-evaluation with five 2025 LLMs, and patent summaries scored with eight automatic metrics in 2024.',
            claimId: 'llm_evaluation-108',
            check: { statement: 'Every LLM judge tracks human ratings of summaries better than the metrics.', verdict: 'False' },
            badge: 'Proprietary and open-weight judges',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-110',
        heading: 'The myth of the higher score',
        text: 'The belief goes like this: a higher BLEU or ROUGE score means a better generated answer. The number went up, so ship it. We searched the research for this belief and found it contradicted. These metrics are documented as the dominant quality indicators in NLG and clinical-note studies, and they penalize good paraphrases while missing factual errors.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team compares two models that translate old Java code to Kotlin and summarize each change. The dashboard scores the code with ChrF++ and the summaries with ROUGE, and a teammate wants to pick the model with the higher scores. What do you do?',
        // The scenario opens the lesson, and each wrong call points back to the finding that refutes it.
        hook: true,
        options: [
            {
                text: 'Pick the higher scores. Overlap metrics track what people think of a text.', claimId: 'llm_evaluation-106',
                feedback: 'The finding "Does overlap track people?" rules this out.',
            },
            {
                text: 'Pick them. A summary with a high ROUGE score has its facts right.', claimId: 'llm_evaluation-107',
                feedback: 'The finding "What an overlap score misses" rules this out.',
            },
            {
                text: 'Keep ChrF++ for the code. A judge does no better than overlap on code.', claimId: 'llm_evaluation-15',
                feedback: 'The finding "Judges on code" rules this out.',
            },
            {
                text: 'Grade the summaries with any open-weight judge. Every judge beats the metrics.', claimId: 'llm_evaluation-108',
                feedback: 'The finding "Does any judge do better?" rules this out.',
            },
            {
                text: 'Grade a sample with a strong judge, and compare it with a few human ratings before you trust either number.',
                feedback: 'The findings favor a strong judge over overlap, and only your own ratings show that it holds for your outputs.',
            },
        ],
    },
    // The gap guesser stands in for the roulette of the plan, because -15 gives one pair of values, not three rounds.
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On code translation, what Pearson correlation with human scores did judges that output a score directly reach?',
                min: 0, max: 100, low: 81.32, high: 81.32, unit: '', claimId: 'llm_evaluation-15',
                reveal: '81.32, on three 2024 software engineering datasets.',
            },
            {
                question: 'On the same task, what Pearson correlation did ChrF++, a lexical metric, reach?',
                min: 0, max: 100, low: 34.23, high: 34.23, unit: '', claimId: 'llm_evaluation-15',
                reveal: '34.23, far below the judges that output a score.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to check a judge against human labels.',
        seeLessonId: 'a-judge-against-human-labels',
    },
    // The guess comes before any page that shows 81.32 or 34.23, each finding has its own page, and the
    // ship-it page answers the scenario that the idea page poses.
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aJudgeAgainstHumanLabels = {
    id: 'a-judge-against-human-labels',
    area: 'llm_evaluation',
    title: 'A judge against human labels',
    claimIds: ['llm_evaluation-02', 'llm_evaluation-03', 'llm_evaluation-125', 'llm_evaluation-17', 'llm_evaluation-16', 'llm_evaluation-43'],
    headings: {
        idea: 'Most of the time',
        show: 'What an agreement figure hides',
        apply: 'Validating a judge',
        close: 'Boss Fight',
    },
    idea: 'You built an LLM judge, and it agrees with your human labels most of the time. Can you now let it make decisions? "Most of the time" sounds like a pass, until you ask how the time was counted. This lesson asks what an agreement figure tells you, and what it hides. The studies run from 13 judges in 2024 to 21 judges from nine providers through April 2026, including GPT-5.2, Claude Opus 4.5 and Gemini 3 Pro.',
    show: {
        illustrative: false,
        alt: 'How well an LLM judge agreed with humans varied sharply with the task, the property judged and the rater expertise, across 11 models in 2024, and 2026 frontier models held rank agreement above 0.6 on physics questions and near zero on essays. On MT-Bench, chance-corrected Cohen\'s kappa ran 33 to 41 points below exact-match agreement, for 21 judges through April 2026. In three published 2026 evaluations, the way agreement was computed moved reported accuracy from 0.55 to 0.90 with no verdict changed. Statistics on raw judge scores inflated false positives, most at near-perfect agreement, and a small human-labeled calibration set corrected it. Routing only items with low agreement across 20 judge runs to people cut manual grading by 40 to 90 percent in 2026.',
        graphic: {
            kind: 'table',
            columns: ['Check', 'Result', 'Models and year'],
            // The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['One judge across tasks', 'Agreement varies with the task, the property and the raters: rank agreement above 0.6 on physics questions, near zero on essays', '11 models, 2024, and GPT-5.2, Claude Opus 4.5 and Gemini 3 Pro, 2026'],
                ['Percent agreement against Cohen\'s kappa', 'Kappa ran 33 to 41 points below exact match on MT-Bench', '21 judges from nine providers through April 2026, and 13 judges, 2024'],
                ['How agreement is computed', 'Reported accuracy moved from 0.55 to 0.90 with no verdict changed', 'Three published 2026 evaluations'],
                ['Statistics on raw judge scores', 'More false positives, most at near-perfect agreement, and a small calibration set corrects it', 'A simulation and a real judge, 2026, and a 2025 correction'],
                ['Disagreement across repeated runs', 'Routing only low-agreement items to people kept human-level accuracy, with 40 to 90 percent less manual grading', 'gpt-4.1-nano, gpt-5-nano and gpt-oss-20b, 2026'],
            ],
            claimIds: ['llm_evaluation-02', 'llm_evaluation-03', 'llm_evaluation-125', 'llm_evaluation-17', 'llm_evaluation-16'],
        },
    },
    // One page for each finding, from the judge you borrow to the people who check its grades.
    findings: [
        {
            heading: 'A judge validated somewhere else',
            text: 'Can you borrow a judge that someone validated on another task? How well an LLM judge agrees with humans varies sharply with the task, the property judged and the expertise of the human raters. So a judge validated on one task says little about another, as 11 open and proprietary 2024 models over 20 datasets showed. In 2026, GPT-5.2, Claude Opus 4.5 and Gemini 3 Pro held rank agreement above 0.6 on structured physics questions and near zero on essays.',
            claimId: 'llm_evaluation-02',
            aside: { heading: 'Rankings move too', text: 'Judge rankings shifted by up to 14 positions across benchmarks through April 2026.' },
            check: { statement: 'A judge validated on one task says little about how it does on another.', verdict: 'True' },
            badge: 'Task, property and rater expertise',
        },
        {
            heading: 'What percent agreement hides',
            text: 'Say that your judge matches your labels 92 percent of the time. Is that good? Percent agreement overstates a judge. On MT-Bench, chance-corrected Cohen\'s kappa ran 33 to 41 points below exact-match agreement, and judges with high percent agreement still assigned very different scores. That covers 21 judges from nine providers through the April 2026 frontier, and 13 judges in 2024.',
            claimId: 'llm_evaluation-03',
            check: { statement: 'Judges with high percent agreement assigned nearly the same scores.', verdict: 'False' },
            badge: 'Kappa against exact match',
            withMyth: true,
        },
        {
            heading: 'How the arithmetic moves it',
            text: 'Does the way you compute agreement matter, if every verdict stays the same? How agreement is computed, such as which cases are excluded and how verdicts are pooled, can move a judge\'s reported accuracy from 0.55 to 0.90 without changing a single verdict. That comes from a reanalysis of three published 2026 LLM-judge evaluations. So two reports on one judge can disagree on its accuracy while its verdicts are identical.',
            claimId: 'llm_evaluation-125',
            check: { statement: 'Excluding cases or pooling verdicts can change a judge\'s reported accuracy.', verdict: 'True' },
            badge: 'How agreement is computed',
        },
        {
            heading: 'Statistics on judge scores',
            text: 'What happens when you run statistics on raw judge scores? Statistics run on raw judge scores inflate false positives. The risk peaks when human-judge agreement looks almost perfect, and a small human-labeled calibration set corrects the bias. That rests on a 2026 Monte Carlo simulation plus a real judge, and on a 2025 plug-in correction from judge sensitivity and specificity.',
            claimId: 'llm_evaluation-17',
            check: { statement: 'The false-positive risk is lowest when judge agreement with humans looks almost perfect.', verdict: 'False' },
            badge: 'Raw scores and calibration',
        },
        {
            heading: 'Where the people look',
            text: 'Do people have to regrade everything, then? Disagreement across repeated judge runs flags wrong grades. So routing only low-agreement items to humans keeps human-level accuracy with far less human work. In 2026, 20 runs per answer with gpt-4.1-nano, gpt-5-nano and gpt-oss-20b cut manual grading by 40 to 90 percent.',
            claimId: 'llm_evaluation-16',
            aside: {
                heading: 'Confidence works too',
                text: 'In 2024, selective evaluation with confidence escalation guaranteed over 80 percent human agreement using Mistral-7B. Also in 2024, a judge that stated low confidence reached above 80 percent agreement on its high-certainty items.',
            },
            check: { statement: 'Routing only low-agreement items to people kept human-level accuracy.', verdict: 'True' },
            badge: 'Repeated runs route items to people',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-43',
        heading: 'The myth of the high agreement',
        text: 'The belief goes like this: high percent agreement with human labels validates a judge for decisions. Get past 90 percent, and the judge can take over. We searched the research for this belief and found it contradicted. A 2026 audit documents exact-match agreement as the common validation practice and measures its deflation, and false-positive risk peaks at almost perfect agreement.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team built an LLM judge for support replies. On 200 replies that your team labeled, it matched the human label 92 percent of the time, and the plan is to let it pick which prompt ships. What do you do?',
        // The scenario opens the lesson, and each wrong call points back to the finding that refutes it.
        hook: true,
        options: [
            {
                text: 'Reuse the judge for the help-center essays too, with no new labels.', claimId: 'llm_evaluation-02',
                feedback: 'The finding "A judge validated somewhere else" rules this out.',
            },
            {
                text: 'Trust the 92 percent. Percent agreement says how good the judge is.', claimId: 'llm_evaluation-03',
                feedback: 'The finding "What percent agreement hides" rules this out.',
            },
            {
                text: 'Report the 92 percent alone. How you computed it barely matters.', claimId: 'llm_evaluation-125',
                feedback: 'The finding "How the arithmetic moves it" rules this out.',
            },
            {
                text: 'Run significance tests on the raw judge scores. At 92 percent agreement, the error is too small to matter.', claimId: 'llm_evaluation-17',
                feedback: 'The finding "Statistics on judge scores" rules this out.',
            },
            {
                text: 'Have people regrade every reply, because you cannot tell which grades are wrong.', claimId: 'llm_evaluation-16',
                feedback: 'The finding "Where the people look" rules this out.',
            },
            {
                text: 'Report chance-corrected agreement on your own labels, and keep a small human-labeled set to calibrate the judge.',
                feedback: 'Your labels on your task are the test, and a chance-corrected figure shows what percent agreement leaves out.',
            },
        ],
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On MT-Bench, how many points below exact-match agreement did chance-corrected Cohen\'s kappa run?',
                min: 0, max: 100, low: 33, high: 41, unit: ' points', claimId: 'llm_evaluation-03',
                reveal: '33 to 41 points below exact-match agreement.',
            },
            {
                question: 'With no verdict changed, how far could the way of computing agreement move a judge\'s reported accuracy?',
                min: 0, max: 1, low: 0.55, high: 0.9, unit: '', claimId: 'llm_evaluation-125',
                reveal: 'From 0.55 to 0.90, without changing a single verdict.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a judge can grade the correctness of an answer.',
    },
    // The guess comes before any page that shows 33 to 41 or 0.55 to 0.90, each finding has its own page,
    // and the ship-it page answers the scenario that the idea page poses.
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz746Lessons = [exports.fixesForJudgeBias, exports.aJudgeOrAnOverlapMetric, exports.aJudgeAgainstHumanLabels];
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
exports.quiz750Lessons = [];
// ---- End of QUIZ-750. ----
// ---- QUIZ-751: lessons 19 to 21, Benchmark Validity and Building Eval Sets. ----
exports.quiz751Lessons = [];
// ---- End of QUIZ-751. ----
// ---- QUIZ-752: lessons 22 to 24, Building Eval Sets. ----
exports.quiz752Lessons = [];
// ---- End of QUIZ-752. ----
