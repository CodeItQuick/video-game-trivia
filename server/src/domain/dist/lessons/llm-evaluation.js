"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz752Lessons = exports.howManyItemsAndHowSure = exports.whereTheItemsComeFrom = exports.criteriaAndReferenceLabels = exports.quiz751Lessons = exports.howTeamsEvaluateToday = exports.arenaLeaderboards = exports.errorsInTheAnswerKey = exports.quiz750Lessons = exports.whatAReportedGapSays = exports.whatABenchmarkMeasures = exports.freshAndRewrittenTestItems = exports.quiz749Lessons = exports.howToDetectLeak = exports.whatContaminationDoesToScore = exports.howTestItemsLeak = exports.quiz748Lessons = exports.modelChangesUnderItsName = exports.howToRankCloseModels = exports.whatPassRateCounts = exports.quiz747Lessons = exports.sameInputDifferentResult = exports.whenJudgesAgree = exports.judgeGradesCorrectness = exports.quiz746Lessons = exports.aJudgeAgainstHumanLabels = exports.aJudgeOrAnOverlapMetric = exports.fixesForJudgeBias = exports.quiz745Lessons = exports.whatAJudgeKnowsAboutTheAuthor = exports.surfaceOverSubstance = exports.orderTemplateAndBaseline = void 0;
// The lessons of Evaluating LLM Output, in eight batches (E52). The plan is
// docs/notes/2026-11-13-llm-evaluation-lesson-plan.md.
// ---- QUIZ-745: lessons 1 to 3, Judge Bias & Mitigation. ----
exports.orderTemplateAndBaseline = {
    id: 'order-template-and-baseline',
    area: 'llm_evaluation',
    title: 'Order, template and baseline',
    claimIds: ['llm_evaluation-04', 'llm_evaluation-85', 'llm_evaluation-65', 'llm_evaluation-64'],
    headings: {
        idea: 'The judge sees more than two answers',
        show: 'What moved the verdict',
        apply: 'Setting up a fair comparison',
        close: 'Boss fight',
    },
    idea: 'Suppose that you ask a model to pick the better of two answers, and you build a release decision on its picks. A model makes a cheap judge, and it never asks for a coffee break. But a pairwise judge sees more than the two answers: it sees which one comes first, the wording of its own prompt, and the baseline that you chose. This lesson looks at how far each of those moves the verdict, in judges from GPT-4 in 2023 to production judges in 2026.',
    show: {
        illustrative: false,
        alt: 'Position bias in LLM judges is systematic and grows as the two answers get closer in quality, across 15 judges in 2024 and two production judges in 2026. Equivalent judge templates changed the majority outcome in 25 percent of tested cases on GPT-4o-mini and GPT-4.1-mini in 2026. Averaging verdicts over both answer orders removed much of the position bias for ChatGPT and GPT-4 judges in 2023. Round-robin comparison with a Bradley-Terry model repaired much of the baseline problem on AlpacaEval with 2025 judges, from 95.0 to 96.4 percent correlation with Chatbot Arena.',
        graphic: {
            kind: 'table',
            columns: ['What changed', 'Result', 'Judges and year'],
            // QUIZ-729. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The order of the two answers', 'A systematic bias that grows as the answers get closer in quality', '15 judges, 2024, and two production judges, 2026'],
                ['An equivalent wording of the judge template', 'The majority outcome changed in 25 percent of tested cases', 'GPT-4o-mini and GPT-4.1-mini, 2026'],
                ['Verdicts averaged over both orders', 'Much of the position bias went away', 'ChatGPT and GPT-4, 2023'],
                ['Round robin in place of one baseline', 'Correlation with Chatbot Arena rose from 95.0 to 96.4 percent', 'AlpacaEval with 2025 judges'],
            ],
            claimIds: ['llm_evaluation-04', 'llm_evaluation-85', 'llm_evaluation-65', 'llm_evaluation-64'],
        },
    },
    // QUIZ-745. From the reader's own case (the order), to a small change (the template), to the fix, to the limits of one baseline.
    findings: [
        {
            heading: 'Which answer comes first',
            text: 'Does it matter which answer the judge reads first? Position bias in LLM judges is systematic rather than random, and it grows as the two candidates get closer in quality. In 2024, it was measured across 15 judges and over 150,000 instances, and it was first reported for GPT-4 in 2023. In 2026, two production judges kept position bias above 0.10, with test-retest reliability above 0.95.',
            claimId: 'llm_evaluation-04',
            check: { statement: 'Position bias in LLM judges is random rather than systematic.', verdict: 'False' },
            badge: 'Position bias, 15 judges, 2024',
        },
        {
            heading: 'The wording of the judge prompt',
            text: 'What about the prompt that you give the judge? The template of the judge\'s prompt changes its verdicts. On GPT-4o-mini and GPT-4.1-mini in 2026, semantically equivalent templates changed the majority outcome in 25 percent of tested cases. In 2024, template choice significantly changed judge reliability on summarization and helpfulness data.',
            claimId: 'llm_evaluation-85',
            check: { statement: 'Two templates that mean the same thing give a judge the same verdicts.', verdict: 'False' },
            badge: 'Equivalent templates, 2026',
        },
        {
            heading: 'Judging both orders',
            text: 'Can you cancel out the order? Averaging a judge\'s verdicts across both answer orders removes much of its position bias. In 2023, with ChatGPT and GPT-4 as judges, the order alone let Vicuna-13B beat ChatGPT on 66 of 80 queries. Balanced position calibration, which averages over both orders, brought the verdicts closer to human labels.',
            claimId: 'llm_evaluation-65',
            check: { statement: 'Averaging verdicts over both answer orders removes much of a judge\'s position bias.', verdict: 'True' },
            badge: 'Both orders, ChatGPT and GPT-4, 2023',
        },
        {
            heading: 'The baseline you compare against',
            text: 'What if you rank many models against one baseline model? Judge preferences are not transitive, so a ranking against a single baseline depends on which baseline you choose. Round-robin comparison with a Bradley-Terry model repairs much of it. On AlpacaEval with 2025 judges, the Spearman correlation with Chatbot Arena rose from 95.0 to 96.4 percent.',
            claimId: 'llm_evaluation-64',
            check: { statement: 'A ranking against one baseline model stays the same whichever baseline you pick.', verdict: 'False' },
            badge: 'Baselines and round robin, 2025',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In what share of tested cases did equivalent judge templates change the majority outcome?',
                min: 0, max: 100, low: 25, high: 25, unit: '%', claimId: 'llm_evaluation-85',
                reveal: '25 percent of tested cases, on GPT-4o-mini and GPT-4.1-mini in 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You use a model as a judge to choose among three versions of a prompt. Each pair goes to the judge once, with the newer answer first, under one judge template, and each version is compared only against the old prompt. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the setup. A swap of the order would only add random noise.',
                claimId: 'llm_evaluation-04',
                feedback: 'The finding "Which answer comes first" rules this out.',
            },
            {
                text: 'Keep the setup. Another wording of the same template would give the same verdicts.',
                claimId: 'llm_evaluation-85',
                feedback: 'The finding "The wording of the judge prompt" rules this out.',
            },
            {
                text: 'Drop the judge. Nothing removes position bias.',
                claimId: 'llm_evaluation-65',
                feedback: 'The finding "Judging both orders" rules this out.',
            },
            {
                text: 'Keep the setup. The old prompt is as good a baseline as any other.',
                claimId: 'llm_evaluation-64',
                feedback: 'The finding "The baseline you compare against" rules this out.',
            },
            {
                text: 'Judge each pair in both orders, compare the versions round robin, and rerun with a second equivalent template.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a judge that favors longer or better-formatted answers.',
        seeLessonId: 'surface-over-substance',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.surfaceOverSubstance = {
    id: 'surface-over-substance',
    area: 'llm_evaluation',
    title: 'Surface over substance',
    claimIds: ['llm_evaluation-06', 'llm_evaluation-07', 'llm_evaluation-08', 'llm_evaluation-84', 'llm_evaluation-82', 'llm_evaluation-83'],
    headings: {
        idea: 'Dressed for the judge',
        show: 'Which way each judge leans',
        apply: 'Holding the surface equal',
        close: 'Boss fight',
    },
    idea: 'Suppose that your judge gives a long answer full of bullet points a 9, and a short plain answer a 6. Is the long answer better, or is it only better dressed? We have all seen a pull request that looks great and does nothing. This lesson asks how much the surface of an answer moves a judge: its length, its format, cues that have nothing to do with quality, and the wording of the rubric. The research runs from GPT-4-era judges in 2023 to judges from 2026.',
    show: {
        illustrative: false,
        alt: 'Sort five judge families of 2025 and 2026 by the answer length that they preferred. Gemini 2.5 Pro, Gemini 2.5 Flash and Llama preferred longer answers, Claude preferred concise answers, and GPT-4o was neutral.',
        // QUIZ-745. The plan names a lineup on -07, so the show page sorts the families of that one finding and is not a recap of all five.
        graphic: {
            kind: 'lineup',
            prompt: 'Sort each judge family of 2025 and 2026. Which length of answer did it prefer?',
            bins: ['Longer answers', 'Concise answers', 'Neither'],
            cards: [
                { label: 'Gemini 2.5 Pro', bin: 0, result: 'It preferred longer answers.' },
                { label: 'Gemini 2.5 Flash', bin: 0, result: 'It preferred longer answers.' },
                { label: 'Llama', bin: 0, result: 'It preferred longer answers.' },
                { label: 'Claude', bin: 1, result: 'It preferred concise answers.' },
                { label: 'GPT-4o', bin: 2, result: 'It was neutral.' },
            ],
        },
    },
    // QUIZ-745. From the reader's own case (length), to the judge of today, to format, to cues, to the rubric itself.
    findings: [
        {
            heading: 'Does a longer answer win?',
            text: 'Does a longer answer win? GPT-4-era judges, from 2023 to 2024, preferred longer answers at comparable quality. Controlling for length raised AlpacaEval\'s Spearman correlation with Chatbot Arena from 0.94 to 0.98. Later judges differ, and the next finding shows how.',
            claimId: 'llm_evaluation-06',
            check: { statement: 'GPT-4-era judges preferred longer answers at comparable quality.', verdict: 'True' },
            badge: 'Length, GPT-4-era judges',
        },
        {
            heading: 'Is your judge the same?',
            text: 'Does your judge share that taste for length? In 2025 and 2026 judges, verbosity bias is model-specific. Some families prefer longer answers, one family prefers concise ones, and a 21-judge audit measured the bias as small under a single pairwise rubric. This bounds the earlier result rather than contradicting it.',
            claimId: 'llm_evaluation-07',
            check: { statement: 'Every judge family of 2025 and 2026 prefers longer answers.', verdict: 'False' },
            badge: 'Verbosity by model family, 2025 and 2026',
        },
        {
            heading: 'Markdown and other style',
            text: 'What about format, such as Markdown over plain prose? In 2025 and 2026 judges, style bias is larger than position bias. Across five judges in 2026, style bias ran from 0.10 to 0.76, against a position bias of at most 0.04. A small amount of biased data can also teach a reward model a format preference, and 2024 work found it for lists, bold text and emojis in GPT-4 and RewardBench models.',
            claimId: 'llm_evaluation-08',
            check: { statement: 'In 2026 judges, position bias was larger than style bias.', verdict: 'False' },
            badge: 'Style bias, five judges, 2026',
        },
        {
            heading: 'Cues that are not quality',
            text: 'What about cues that have nothing to do with quality? Judges are swayed by such cues, for example fake references and authority markers, and so are human judges. Thousands of evaluations in 2024 tested human and LLM judges on authority, beauty, gender and misinformation perturbations. In 2024, 12 bias types persisted in advanced judges on specific tasks.',
            claimId: 'llm_evaluation-84',
            check: { statement: 'Human judges are not swayed by fake references and authority markers.', verdict: 'False' },
            badge: 'Irrelevant cues, 2024',
        },
        {
            heading: 'What the score rests on',
            text: 'Does a judge read the substance at all? Judges anchor on surface features and rubric wording rather than on the substance of the answer. In 2026, judge scores were partly predictable from the rubric text alone, and judges often failed to update when the answer was reversed. In 2026 work, sharing a rubric structure restored 62 percent of judge agreement, and in 2025, six LLMs confused linguistic form with reliability.',
            claimId: 'llm_evaluation-82',
            check: { statement: 'Judge scores were partly predictable from the rubric text alone.', verdict: 'True' },
            badge: 'Surface and rubric anchoring, 2025 and 2026',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'llm_evaluation-83',
        heading: 'The myth of the telling critique',
        text: 'The belief goes like this: a judge\'s written critique shows that its score rests on the substance of the answer. Read the critique, and you know why the score is what it is. We searched the research for this belief and found it contradicted. It is documented as the assumption of rubric-based judging, and 2026 judges wrote sophisticated critiques while their scores followed surface heuristics.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Before length control, what was AlpacaEval\'s Spearman correlation with Chatbot Arena?',
                min: 0.5, max: 1, low: 0.94, high: 0.94, unit: '', claimId: 'llm_evaluation-06',
                reveal: '0.94, with GPT-4-era judges.',
            },
            {
                question: 'And after controlling for length?',
                min: 0.5, max: 1, low: 0.98, high: 0.98, unit: '', claimId: 'llm_evaluation-06',
                reveal: '0.98, closer to the Chatbot Arena ranking.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your judge scores the answers of your support bot from 1 to 10. After a change, the answers got longer, gained Markdown lists and began to cite sources, and the scores rose. A teammate wants to ship. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ship. The longer answers scored higher because they say more.',
                claimId: 'llm_evaluation-06',
                feedback: 'The finding "Does a longer answer win?" rules this out.',
            },
            {
                text: 'Ship. Every judge prefers longer answers, so any other judge would agree.',
                claimId: 'llm_evaluation-07',
                feedback: 'The finding "Is your judge the same?" rules this out.',
            },
            {
                text: 'Ship. Format is a small effect next to the order of the answers.',
                claimId: 'llm_evaluation-08',
                feedback: 'The finding "Markdown and other style" rules this out.',
            },
            {
                text: 'Ship. Citations are a sign of quality, so the judge rightly rewards them.',
                claimId: 'llm_evaluation-84',
                feedback: 'The finding "Cues that are not quality" rules this out.',
            },
            {
                text: 'Ship. The judge\'s critiques explain each higher score.',
                claimId: 'llm_evaluation-82',
                feedback: 'The finding "What the score rests on" rules this out.',
            },
            {
                text: 'Rescore a sample with length, format and citations held equal, and read those pairs yourself.',
                feedback: 'This takes the surface out of the comparison. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a judge that favors its own outputs or reacts to facts about the author.',
        seeLessonId: 'what-a-judge-knows-about-the-author',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatAJudgeKnowsAboutTheAuthor = {
    id: 'what-a-judge-knows-about-the-author',
    area: 'llm_evaluation',
    title: 'What a judge knows about the author',
    claimIds: ['llm_evaluation-05', 'llm_evaluation-66', 'llm_evaluation-67'],
    headings: {
        idea: 'A judge with a stake',
        show: 'What the judge knew',
        apply: 'Choosing a judge',
        close: 'Boss fight',
    },
    // QUIZ-745. No claim text gives a number, so the lesson has no guess game, and the hook is the only question before the findings.
    idea: 'Suppose that you fine-tuned a model, and you ask the same model to judge it against a rival. It is fast, it is free, and it has no stake in the result. Or does it? This lesson looks at what a judge knows about the author of an answer, from its own style to the facts and history in its context. The research covers GPT-4 and Llama 2 in 2024, GPT-4o and Claude 3.5 Sonnet in 2025, and open-weight models in 2026.',
    show: {
        illustrative: false,
        alt: 'LLM judges scored their own outputs and their own model family higher than an independent judge did, across nine judges with GPT-4o and Claude 3.5 Sonnet in 2025. In GPT-4 and Llama 2 in 2024, self-recognition tracked self-preference. Student-history framing shifted 16 percent of 39,997 paired grades across eight open-weight models in 2026.',
        graphic: {
            kind: 'table',
            columns: ['What the judge knew', 'Result', 'Models and year'],
            rows: [
                ['Its own outputs, or its model family', 'Scored them higher than an independent judge did', 'Nine judges with GPT-4o and Claude 3.5 Sonnet, 2025'],
                ['Which outputs are its own', 'Self-recognition tracked self-preference', 'GPT-4 and Llama 2, 2024'],
                ['Earlier grades, or facts about the author', '16 percent of 39,997 paired grades shifted', 'Eight open-weight models, 2026'],
            ],
            claimIds: ['llm_evaluation-05', 'llm_evaluation-66', 'llm_evaluation-67'],
        },
    },
    findings: [
        {
            heading: 'Grading its own work',
            text: 'Does a judge go easy on its own work? LLM judges score their own outputs, and the outputs of their own model family, higher than an independent judge does. In 2025, nine judges, among them GPT-4o and Claude 3.5 Sonnet, showed this on over 5,000 pairs with expert labels. In 2023, 15 models showed egocentric bias.',
            claimId: 'llm_evaluation-05',
            check: { statement: 'LLM judges score outputs of their own model family higher than an independent judge does.', verdict: 'True' },
            badge: 'Self-preference, nine judges, 2025',
        },
        {
            heading: 'Knowing its own work',
            text: 'Can a judge tell which answer is its own? Judges can recognize their own outputs, and the strength of that self-recognition tracks the strength of their self-preference. That was measured on GPT-4 and Llama 2 in 2024, both out of the box and after fine-tuning. The finding links the two strengths, and it does not say that one causes the other.',
            claimId: 'llm_evaluation-66',
            check: { statement: 'A judge that recognizes its own outputs more strongly also prefers them more strongly.', verdict: 'True' },
            badge: 'Self-recognition, GPT-4 and Llama 2, 2024',
        },
        {
            heading: 'What else sits in the context',
            text: 'What about facts that the judge should ignore? Context such as earlier grades in the session or facts about the author shifts a judge\'s scores. In 2026, a student-history framing shifted 16 percent of 39,997 paired grades across eight open-weight models. In other 2026 work, continuous interaction history drifted the grading standards of Grok and GPT away from expert scores.',
            claimId: 'llm_evaluation-67',
            check: { statement: 'Earlier grades in the same session leave a judge\'s scores unchanged.', verdict: 'False' },
            badge: 'Context about the author, 2026',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your team grades two chatbots with GPT-4o as the judge. Your bot runs on GPT-4o, and the rival bot runs on another model family. The judge favors your bot by a wide margin, but your support staff rate the two about even. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The order log', text: 'Each pair was judged in both orders, and the two verdicts were averaged.' },
            { label: 'The answer sizes', text: 'The answers of both bots have about the same length and the same format.' },
            { label: 'The judge prompt', text: 'The prompt does not say which bot wrote each answer, and each pair gets a fresh session.' },
            {
                label: 'The self-preference study', claimId: 'llm_evaluation-05',
                text: 'Judges score outputs of their own model family higher than an independent judge does.',
            },
            {
                label: 'The self-recognition study', claimId: 'llm_evaluation-66',
                text: 'Judges can recognize their own outputs, and stronger recognition goes with stronger self-preference.',
            },
        ],
        suspects: ['Position bias', 'A taste for longer answers', 'Facts about the author in the prompt', 'The judge shares a family with your bot'],
        culprit: 3,
        solution: 'The judge shares a model family with your bot. The clues rule out the order, the length and the prompt, and judges score their own family higher than an independent judge does.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You fine-tuned a model and want to compare it with a rival\'s model. The plan: your own model judges the pairs, all in one long session, and the prompt says which team wrote each answer. What do you do?',
        hook: true,
        options: [
            {
                text: 'Run it. A judge grades answers of its own family like any other answers.',
                claimId: 'llm_evaluation-05',
                feedback: 'The finding "Grading its own work" rules this out.',
            },
            {
                text: 'Run it with the team names removed, so the judge cannot know its own answers.',
                claimId: 'llm_evaluation-66',
                feedback: 'The finding "Knowing its own work" rules this out.',
            },
            {
                text: 'Run it. A judge ignores the session history and the facts about each team.',
                claimId: 'llm_evaluation-67',
                feedback: 'The finding "What else sits in the context" rules this out.',
            },
            {
                text: 'Use a judge from another model family, give each pair a fresh session, and leave out who wrote each answer.',
                feedback: 'This removes each cue that the findings name. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the fixes for judge bias, which a later lesson takes in turn.',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz745Lessons = [exports.orderTemplateAndBaseline, exports.surfaceOverSubstance, exports.whatAJudgeKnowsAboutTheAuthor];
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
exports.judgeGradesCorrectness = {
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
    title: 'When a grader repeats itself',
    claimIds: ['llm_evaluation-70', 'llm_evaluation-78', 'llm_evaluation-126', 'llm_evaluation-81', 'llm_evaluation-63', 'llm_evaluation-79'],
    bet: { saidIn: 'Said about an AI grader', belief: 'It gave the same grade ten times. It must be right.' },
    play: {
        toy: 'find-the-target',
        study: 'In 2026, the steadiest of six AI judges gave the same verdict every time. It was right 51% of the time.',
        claimId: 'llm_evaluation-81',
        note: 'These ten grades are made up. The study is real.',
    },
    decide: {
        who: 'Mia',
        ask: 'Our AI grader read this week\'s 200 replies twice and gave the same grades both times. Can I stop checking them by hand?',
        job: {
            title: 'Ten replies it graded',
            unit: 'graded right',
            before: { label: 'Taking its word', good: 5 },
            after: { label: 'After you checked it', good: 9 },
        },
        options: [
            {
                text: 'Yes. It agrees with itself every time.',
                reply: 'A customer just complained about a reply that got full marks. I ran it again, and it got full marks again.',
            },
            {
                text: 'Run it ten times and take the most common grade.',
                reply: 'All ten runs came out the same. So the most common grade is the same wrong one.',
            },
            {
                text: 'Grade 20 of them yourself first, then compare.',
                reply: 'It matched me on 10 of the 20. It gives every polite reply full marks, even the wrong ones. I\'ve fixed its instructions.',
                right: true,
            },
        ],
        walkedIn: 'The same grade every time means it\'s right.',
        leaving: 'The same grade every time means it\'s steady. Check it against a person.',
    },
    prove: ['llm_evaluation-81'],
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
    order: ['bet', 'play', 'decide', 'close', 'sources'],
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
exports.quiz747Lessons = [exports.judgeGradesCorrectness, exports.whenJudgesAgree, exports.sameInputDifferentResult];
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
exports.errorsInTheAnswerKey = {
    id: 'errors-in-the-answer-key',
    area: 'llm_evaluation',
    title: 'Errors in the answer key',
    claimIds: ['llm_evaluation-101', 'llm_evaluation-102', 'llm_evaluation-104', 'llm_evaluation-103'],
    headings: {
        idea: 'Who grades the grader?',
        show: 'What each audit of the key found',
        apply: 'Checking the key before the gap',
        close: 'Boss fight',
    },
    idea: 'A benchmark score counts how often a model matches the answer key. So what happens when the key itself is wrong? Nobody likes to grade a test and then find a typo in the answers. This lesson looks at errors in the ground-truth labels of popular benchmarks, and at what fixing them does to a score. The research runs from a 2021 audit of common test sets to 2026 audits of models such as Gemma 4 and Qwen3.',
    show: {
        illustrative: false,
        alt: 'An estimated 6.49 percent of MMLU questions are wrong, and 57 percent of its Virology subset, with audits from 2021 to 2026 in agreement. Corrected FOLIO labels raised Gemma 4, Qwen3 and GPT-4o-mini by 11 to 23 points in 2026, and a 2026 code benchmark audit doubled the best-to-worst spread. Label noise moved ChatGPT\'s estimated commonsense performance by more than 4 percent in 2024, and consensus-only labels overstated Gemma 3 and Qwen 2.5 VL on high-disagreement items in 2025. Platinum revisions of 15 popular benchmarks showed 2025 frontier models still failing simple tasks.',
        graphic: {
            kind: 'table',
            columns: ['Audit of the key', 'Result', 'Models and year'],
            rows: [
                ['Wrong ground-truth labels in popular benchmarks', 'An estimated 6.49 percent of MMLU, and 57 percent of its Virology subset', 'MMLU-Redux, 2024, and audits from 2021 to 2026'],
                ['Corrected labels', 'Scores and the gaps between models changed', 'Gemma 4, Qwen3 and GPT-4o-mini on FOLIO, 2026, and frontier models on MedCalc-Bench, 2025'],
                ['Noisy labels, and labels where people disagree', 'Estimates moved, and consensus-only labels overstated the models', 'ChatGPT, 2024, and Gemma 3 and Qwen 2.5 VL, 2025'],
                ['A cleaned version of a saturated benchmark', 'Models still failed simple tasks', 'Platinum revisions of 15 benchmarks, 2025 frontier models'],
            ],
            claimIds: ['llm_evaluation-101', 'llm_evaluation-102', 'llm_evaluation-104', 'llm_evaluation-103'],
        },
    },
    findings: [
        {
            heading: 'How wrong a popular key can be',
            text: 'How many errors can a popular benchmark carry? Popular benchmarks carry many ground-truth errors: an estimated 6.49 percent of MMLU questions are wrong, and 57 percent of its Virology subset. The evidence includes MMLU-Redux, in 2024. Other audits agree, with at least 3.3 percent across 10 common test sets in 2021, and about 37 percent of BIRD and 27 percent of Spider in 2026.',
            claimId: 'llm_evaluation-101',
            aside: {
                heading: 'Many models, one audit',
                text: 'An item response theory audit of seven benchmarks with 114 models, in 2026, is also part of this evidence.',
            },
            check: { statement: 'The answer keys of popular benchmarks have almost no errors.', verdict: 'False' },
            badge: 'Wrong labels in popular benchmarks',
        },
        {
            heading: 'What a fix does to the score',
            text: 'Does fixing the key change anything? Correcting a benchmark\'s label errors changes the measured scores and the gaps between models. In 2026, corrected FOLIO labels raised Gemma 4, Qwen3 and GPT-4o-mini by 11 to 23 points. In 2025, the original MedCalc-Bench labels understated frontier accuracy by 16 to 23 points. A 2026 audit of a code benchmark changed 9 percent of its labels and doubled the best-to-worst spread.',
            claimId: 'llm_evaluation-102',
            aside: { heading: 'Mistakes that were not mistakes', text: 'In 2024, many apparent LLM mistakes on TRUE and SummEval were label errors.' },
            check: { statement: 'Fixing the label errors of a benchmark can change the gap between two models.', verdict: 'True' },
            badge: 'Corrected labels, new scores',
        },
        {
            heading: 'When the people disagree',
            text: 'What about items where the human raters disagree? Noise and disagreement in human labels move benchmark estimates, and consensus-only labels overstate models where people disagree. In 2024, label noise moved ChatGPT\'s estimated commonsense performance by more than 4 percent. In 2025, the overstatement showed for Gemma 3 and Qwen 2.5 VL on content moderation items with high disagreement.',
            claimId: 'llm_evaluation-104',
            check: { statement: 'Labels that keep only the consensus give a fair estimate where people disagree.', verdict: 'False' },
            badge: 'Label noise and disagreement',
        },
        {
            heading: 'A benchmark that looks solved',
            text: 'And what about a benchmark that the top models nearly ace? A benchmark that looks saturated can hide unreliable behavior that a cleaned version exposes. Platinum revisions of 15 popular benchmarks showed 2025 frontier models still failing simple tasks, such as elementary math word problems.',
            claimId: 'llm_evaluation-103',
            check: { statement: 'A benchmark that top models nearly ace has nothing left to show.', verdict: 'False' },
            badge: 'Cleaned versions of saturated benchmarks',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'What share of MMLU questions is estimated to be wrong?',
                min: 0,
                max: 20,
                low: 6.49,
                high: 6.49,
                unit: '%',
                claimId: 'llm_evaluation-101',
                reveal: 'An estimated 6.49 percent.',
            },
            {
                question: 'And what share of the MMLU Virology subset?',
                min: 0,
                max: 100,
                low: 57,
                high: 57,
                unit: '%',
                claimId: 'llm_evaluation-101',
                reveal: 'An estimated 57 percent.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team must pick one of two models, and one of them leads by 2 points on a popular public benchmark. What do you do?',
        hook: true,
        options: [
            {
                text: 'Take the leader. The answer key of a popular benchmark is right.',
                claimId: 'llm_evaluation-101',
                feedback: 'The finding "How wrong a popular key can be" rules this out.',
            },
            {
                text: 'Take the leader. A fix to a few wrong labels cannot change the gap.',
                claimId: 'llm_evaluation-102',
                feedback: 'The finding "What a fix does to the score" rules this out.',
            },
            {
                text: 'Score only the items where all raters agreed, so that the noise goes away.',
                claimId: 'llm_evaluation-104',
                feedback: 'The finding "When the people disagree" rules this out.',
            },
            {
                text: 'Take either one. Both score near the top, so both are reliable on this kind of task.',
                claimId: 'llm_evaluation-103',
                feedback: 'The finding "A benchmark that looks solved" rules this out.',
            },
            {
                text: 'Check a sample of the answer key on the items that your task needs, and then compare the two models.',
                feedback: 'Errors in the key can move both scores and the gap, so the key comes first.',
            },
        ],
    },
    bossFight: { notCovered: 'This lesson does not cover test items that leaked into the training data of a model.' },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.arenaLeaderboards = {
    id: 'arena-leaderboards',
    area: 'llm_evaluation',
    title: 'Arena leaderboards',
    claimIds: ['llm_evaluation-61', 'llm_evaluation-59', 'llm_evaluation-58', 'llm_evaluation-60', 'llm_evaluation-62', 'llm_evaluation-94'],
    headings: {
        idea: 'The crowd picks a winner',
        show: 'What each arena study found',
        apply: 'Reading an arena rank',
        close: 'Boss fight',
    },
    idea: 'An arena leaderboard ranks models by votes: two answers side by side, and a person picks the better one. A big pile of votes sounds like a solid result, and the top spot makes a fine headline. So how much can you read into it? This lesson looks at whether crowd votes agree with experts, how easily the ranking moves, and what one averaged rank hides. The research covers Chatbot Arena and similar leaderboards from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Crowdsourced arena votes agreed well with expert raters, over 240,000 votes on 2024 models. Dropping 0.003 percent of human preferences changed the top model on Chatbot Arena in 2025. 10 percent of poor-quality votes moved a model up to 5 places on Chatbot Arena-style data in 2024. Undisclosed private testing and selective disclosure biased Chatbot Arena scores toward a few providers in a 2025 audit. Rankings changed across prompt slices in 2025 and 2026.',
        graphic: {
            kind: 'table',
            columns: ['Question', 'Result', 'Data and year'],
            rows: [
                ['Do crowd votes agree with experts?', 'They agree well on the same comparisons', 'Over 240,000 votes on 2024 models'],
                ['How much data changes the winner?', 'Dropping 0.003 percent of preferences changed the top model', 'Chatbot Arena, 2025'],
                ['Can bad votes move a model?', '10 percent of poor-quality votes moved a model up to 5 places', 'Chatbot Arena-style data, 2024'],
                ['Do all providers enter on the same terms?', 'Private testing and selective disclosure biased the scores toward a few providers', 'One large audit, 2025'],
                ['Is the top model best for every prompt?', 'Rankings changed across prompt slices', 'Chatbot Arena data, 2025, and LMArena slices, 2026'],
            ],
            claimIds: ['llm_evaluation-61', 'llm_evaluation-59', 'llm_evaluation-58', 'llm_evaluation-60', 'llm_evaluation-62'],
        },
    },
    findings: [
        {
            heading: 'Do the crowd and the experts agree?',
            text: 'Can a crowd of strangers judge models at all? Crowdsourced arena votes agree well with expert raters on the same comparisons. The evidence includes over 240,000 votes on 2024 models. On 2023 models, crowd and expert preferences agreed at the level of inter-human agreement.',
            claimId: 'llm_evaluation-61',
            check: { statement: 'Crowdsourced arena votes agree well with expert raters on the same comparisons.', verdict: 'True' },
            badge: 'Crowd votes against expert raters',
        },
        {
            heading: 'How little it takes to change the winner',
            text: 'How much data does it take to change the winner? Arena-style Bradley-Terry rankings are fragile at the top. On Chatbot Arena and its derivatives in 2025, dropping 0.003 percent of human preferences changed the top model. In 2026, perturbations of under 1 percent changed the top model across seven pairwise datasets. Expert-labeled MT-bench rankings were more robust.',
            claimId: 'llm_evaluation-59',
            check: { statement: 'An arena ranking keeps its top model when a tiny share of the votes is dropped.', verdict: 'False' },
            badge: 'Fragile at the top',
        },
        {
            heading: 'What bad votes can do',
            text: 'What if some of the voters are careless, or rigged? A small share of bad votes can move an open preference leaderboard. On Chatbot Arena-style data in 2024, 10 percent of poor-quality votes moved a model up to 5 places. In 2025, about a thousand targeted votes changed rankings in an offline Arena, and hundreds of rigged votes among 1.7 million historical votes raised a target model.',
            claimId: 'llm_evaluation-58',
            check: { statement: 'A small share of bad votes can move a model on an open leaderboard.', verdict: 'True' },
            badge: 'Bad and rigged votes',
            withMyth: true,
        },
        {
            heading: 'Who tests before the scores go public',
            text: 'Does every provider enter the arena on the same terms? Undisclosed private testing and selective disclosure biased Chatbot Arena scores toward a few providers. One large 2025 audit found that one provider tested 27 private variants before the Llama 4 release. In the same audit, extra arena data gave up to 112 percent relative gains on the arena distribution.',
            claimId: 'llm_evaluation-60',
            check: { statement: 'Every provider on Chatbot Arena entered on the same terms.', verdict: 'False' },
            badge: 'Private testing and selective disclosure',
        },
        {
            heading: 'The best model for your prompts',
            text: 'So is the top model the best model for you? Model rankings change across prompt slices, so one averaged leaderboard hides which model is best for a kind of prompt. Prompt-level leaderboards from Chatbot Arena data showed this in 2025, and LMArena slices showed it in 2026.',
            claimId: 'llm_evaluation-62',
            check: { statement: 'The top model on an averaged leaderboard is the best model for every kind of prompt.', verdict: 'False' },
            badge: 'Rankings across prompt slices',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-94',
        heading: 'The myth of the fair crowd',
        text: 'The belief goes like this: a crowdsourced arena leaderboard is a fair measure, and bad votes cannot move it. We searched the research for this belief and found it contradicted. Three 2025 papers describe Chatbot Arena as widely trusted as fair and accurate. Then each one moves the rankings with small shares of bad or rigged votes.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'What share of human preferences, dropped from Chatbot Arena, changed the top model?',
                min: 0,
                max: 1,
                low: 0.003,
                high: 0.003,
                unit: '%',
                claimId: 'llm_evaluation-59',
                reveal: 'Only 0.003 percent, on Chatbot Arena in 2025.',
            },
            {
                question: 'With 10 percent of poor-quality votes, how many places could a model move on an arena-style leaderboard?',
                min: 0,
                max: 20,
                low: 5,
                high: 5,
                unit: ' places',
                claimId: 'llm_evaluation-58',
                reveal: 'Up to 5 places, on Chatbot Arena-style data in 2024.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team must pick a chat model for a support bot, and a teammate wants the model at the top of a public arena leaderboard. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ignore the arena. Votes from a crowd say nothing that experts would agree with.',
                claimId: 'llm_evaluation-61',
                feedback: 'The finding "Do the crowd and the experts agree?" rules this out.',
            },
            {
                text: 'Take the top model. A ranking built on that many votes cannot flip on a tiny share of them.',
                claimId: 'llm_evaluation-59',
                feedback: 'The finding "How little it takes to change the winner" rules this out.',
            },
            {
                text: 'Take the top model. Bad or rigged votes cannot move an open leaderboard.',
                claimId: 'llm_evaluation-58',
                feedback: 'The finding "What bad votes can do" rules this out.',
            },
            {
                text: 'Take the top model. Every provider enters the arena on the same terms.',
                claimId: 'llm_evaluation-60',
                feedback: 'The finding "Who tests before the scores go public" rules this out.',
            },
            {
                text: 'Take the top model. The best model overall is the best for support prompts too.',
                claimId: 'llm_evaluation-62',
                feedback: 'The finding "The best model for your prompts" rules this out.',
            },
            {
                text: 'Use the leaderboard as a shortlist, and compare the top few models on your own support prompts.',
                feedback: 'The top spot can move on small changes, and an averaged rank hides the best model for your prompts.',
            },
        ],
    },
    bossFight: { notCovered: 'This lesson does not cover a leaderboard where an LLM judge votes in place of people.' },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howTeamsEvaluateToday = {
    id: 'how-teams-evaluate-today',
    area: 'llm_evaluation',
    title: 'How teams evaluate today',
    claimIds: ['llm_evaluation-38', 'llm_evaluation-39', 'llm_evaluation-123', 'llm_evaluation-109', 'llm_evaluation-40'],
    headings: {
        idea: 'What teams actually do',
        show: 'What each audit of practice found',
        apply: 'Measuring your own process',
        close: 'Boss fight',
    },
    idea: 'Most advice on evaluation describes what a team ought to do. This lesson asks a plainer question: what do teams and researchers actually do? If your process looks like everyone else\'s, is that good news? The research here audits practice, from interviews with the people who build LLM products to reviews of published studies. It runs from 2020 to 2026.',
    show: {
        illustrative: false,
        alt: 'Teams that build LLM products evaluate largely by informal reading of outputs, from interviews in 2023 and 2026. Tests in open-source LLM agent applications are mostly narrow unit tests with heavy mocking, from a 2026 study. Locking the test set was not reported for 99.8 percent of 440 tasks in 2026. Fewer than 8 percent of NLG papers that used an LLM judge checked it against human judgment, 2020 to 2025. 5 percent of 519 health care LLM evaluations used real patient data, 2022 to 2024.',
        graphic: {
            kind: 'table',
            columns: ['Practice', 'What the audit found', 'Source and year'],
            rows: [
                ['Evaluating a product', 'Largely informal reading of outputs, and results that are hard to turn into changes', 'Practitioner interviews, 2023 and 2026'],
                ['Testing an agent application', 'Mostly narrow unit tests with heavy mocking and shallow assertions', '2,572 test methods and 10 interviews, 2026'],
                ['Locking the test set before tuning', 'Not reported for 99.8 percent of 440 tasks', '229 studies, 2026, and 159 medical studies, 2025'],
                ['Validating an LLM judge', 'Fewer than 8 percent of papers checked it against human judgment', '3,334 NLG papers, 2020 to 2025'],
                ['Using real deployment data', '5 percent used real patient data, and 95.4 percent measured accuracy alone', '519 health care evaluations, 2022 to 2024'],
            ],
            claimIds: ['llm_evaluation-38', 'llm_evaluation-39', 'llm_evaluation-123', 'llm_evaluation-109', 'llm_evaluation-40'],
        },
    },
    findings: [
        {
            heading: 'Reading the outputs by hand',
            text: 'How does a team that ships an LLM product check its output? Teams that build LLM products evaluate largely by informal reading of outputs, and they struggle to turn evaluation results into concrete changes. That comes from 19 practitioner interviews in 2026. Formative interviews in 2023 found developers spending large effort on reading outputs by hand.',
            claimId: 'llm_evaluation-38',
            check: { statement: 'Most teams that build LLM products evaluate with a structured, automated process.', verdict: 'False' },
            badge: 'Reading outputs by hand',
        },
        {
            heading: 'What the tests check',
            text: 'What about the automated tests? Tests in open-source LLM agent applications are mostly narrow unit tests with heavy mocking and shallow assertions. A 2026 study examined 2,572 test methods from 240 modules, and it added 10 practitioner interviews.',
            claimId: 'llm_evaluation-39',
            check: { statement: 'Tests in open-source LLM agent applications rely on heavy mocking.', verdict: 'True' },
            badge: 'Tests in agent applications',
        },
        {
            heading: 'Locking the test set',
            text: 'Is the test set kept apart from the prompt tuning? Teams rarely lock the test set before they tune prompts, which lets the test data leak into the setup. In a 2026 review of 229 studies, locking was not reported for 99.8 percent of 440 tasks. A 2025 review of 159 medical studies found that test-data independence was reported in 13.2 percent.',
            claimId: 'llm_evaluation-123',
            check: { statement: 'Most studies report that they locked the test set before they tuned prompts.', verdict: 'False' },
            badge: 'Locking the test set',
        },
        {
            heading: 'Checking the judge',
            text: 'When a model grades the output, does anyone check the grader? Published work rarely validates its LLM judges. Across 3,334 NLG papers from four major NLP conferences, from 2020 to 2025, fewer than 8 percent of papers that used an LLM judge checked it against human judgment. BLEU and ROUGE stayed the primary indicators.',
            claimId: 'llm_evaluation-109',
            check: { statement: 'Most papers that use an LLM judge check it against human judgment.', verdict: 'False' },
            badge: 'Validating the judge',
        },
        {
            heading: 'Real deployment data',
            text: 'Do the test items look like real use? Evaluations rarely use real deployment data. Of 519 health care LLM evaluations, 5 percent used real patient data, and 95.4 percent measured accuracy alone. Those studies were from 2022 to 2024, in the GPT-3.5 and GPT-4 era, and they cover one domain, so the figures speak for health care only.',
            claimId: 'llm_evaluation-40',
            check: { statement: 'Most of the health care LLM evaluations in the review measured accuracy alone.', verdict: 'True' },
            badge: 'Real deployment data',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Of 519 health care LLM evaluations, what percent used real patient data?',
                min: 0,
                max: 100,
                low: 5,
                high: 5,
                unit: '%',
                claimId: 'llm_evaluation-40',
                reveal: '5 percent.',
            },
            {
                question: 'And what percent of them measured accuracy alone?',
                min: 0,
                max: 100,
                low: 95.4,
                high: 95.4,
                unit: '%',
                claimId: 'llm_evaluation-40',
                reveal: '95.4 percent.',
            },
            {
                question: 'Of the NLG papers that used an LLM judge, what percent checked it against human judgment?',
                min: 0,
                max: 100,
                low: 8,
                high: 8,
                unit: '%',
                claimId: 'llm_evaluation-109',
                reveal: 'Fewer than 8 percent, in papers from 2020 to 2025.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You join a team that ships an LLM feature, and its lead says that the team evaluates the way most teams do, so the process is fine. What do you do?',
        hook: true,
        options: [
            {
                text: 'Agree. Most teams run a structured evaluation and turn its results into changes.',
                claimId: 'llm_evaluation-38',
                feedback: 'The finding "Reading the outputs by hand" rules this out.',
            },
            {
                text: 'Agree. Most LLM applications have tests that check the model in depth.',
                claimId: 'llm_evaluation-39',
                feedback: 'The finding "What the tests check" rules this out.',
            },
            {
                text: 'Agree. Teams usually lock the test set before they tune the prompts.',
                claimId: 'llm_evaluation-123',
                feedback: 'The finding "Locking the test set" rules this out.',
            },
            {
                text: 'Agree. A team that grades with an LLM judge usually checks it against people first.',
                claimId: 'llm_evaluation-109',
                feedback: 'The finding "Checking the judge" rules this out.',
            },
            {
                text: 'Agree. Evaluations usually run on real deployment data.',
                claimId: 'llm_evaluation-40',
                feedback: 'The finding "Real deployment data" rules this out.',
            },
            {
                text: 'Ask what the evaluation uses: a locked test set, real user data, and a judge checked against people.',
                feedback: 'Common practice often skips these steps, so a typical process is no evidence of a sound one.',
            },
        ],
    },
    bossFight: { notCovered: 'This lesson does not cover how to choose the criteria and the items of your own eval set.' },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz751Lessons = [exports.errorsInTheAnswerKey, exports.arenaLeaderboards, exports.howTeamsEvaluateToday];
// ---- End of QUIZ-751. ----
// ---- QUIZ-752: lessons 22 to 24, Building Eval Sets. ----
exports.criteriaAndReferenceLabels = {
    id: 'criteria-and-reference-labels',
    area: 'llm_evaluation',
    title: 'Criteria and reference labels',
    claimIds: ['llm_evaluation-74', 'llm_evaluation-111', 'llm_evaluation-124', 'llm_evaluation-127', 'llm_evaluation-128', 'llm_evaluation-97'],
    headings: {
        idea: 'What counts as a good answer?',
        show: 'What each finding said about criteria and labels',
        apply: 'Writing the criteria and the labels',
        close: 'Boss Fight',
    },
    idea: 'Every eval needs two things before it can score anything: criteria for a good output, and labels that say which outputs meet them. It is tempting to write the criteria once, hand the labeling to someone else, and treat the labels as ground truth. So how fixed are the criteria, and how right are the labels? The research in this lesson runs from 2024 studies of people who grade outputs to 2026 studies of LLM annotators.',
    show: {
        illustrative: false,
        alt: 'Evaluation criteria shifted while people graded outputs, in two 2024 studies. An aggregate score hid error types such as omitted details and misread questions across 35 datasets and 83 models in 2026. Most disagreement between people labeling LLM outputs came from an underspecified task or from response style, in 2024 and 2025 studies. The lowest-agreement 6.5 percent of annotations held about 80 percent of the errors, with four local 2026 LLMs on clinical annotations. LLM annotators reproduced majority labels but not the spread of human disagreement, in 2025 and 2026 studies.',
        graphic: {
            kind: 'table',
            columns: ['Question', 'Finding', 'Studies and year'],
            rows: [
                ['When do the criteria get written?', 'They shift while people grade outputs', 'EvalGen users and a study of experts, lay users and LLMs, 2024'],
                ['What does one score leave out?', 'Error types such as omitted details and misread questions', '35 datasets and 83 models, 2026'],
                ['Why do labelers disagree?', 'Mostly an underspecified task or response style, not random noise', 'Two studies of human labelers, 2024 and 2025'],
                ['How do you find wrong labels?', 'The lowest-agreement 6.5 percent of annotations held about 80 percent of the errors', 'Four local LLMs on 4,550 clinical annotations, 2026'],
                ['Can an LLM replace the labelers?', 'It reproduces majority labels, not the spread of disagreement', 'LLMs on NLI, GoEmotions and EmoBank, 2025 and 2026'],
            ],
            claimIds: ['llm_evaluation-74', 'llm_evaluation-111', 'llm_evaluation-124', 'llm_evaluation-127', 'llm_evaluation-128'],
        },
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Rank annotations by how far several models agree with the human label. What share of the errors sat in the lowest-agreement 6.5 percent?',
                min: 0,
                max: 100,
                low: 80,
                high: 80,
                unit: '%',
                claimId: 'llm_evaluation-127',
                reveal: 'About 80 percent of the errors.',
            },
        ],
    },
    findings: [
        {
            heading: 'When the criteria get written',
            text: 'When do you actually know what your criteria are? Evaluation criteria shift while people grade outputs, because grading outputs is how people work out the criteria. That was seen in users of EvalGen in 2024, and in another 2024 study where criteria drifted between the a priori and a posteriori stages for experts, lay users and LLMs. Our review names no model generation for either study.',
            claimId: 'llm_evaluation-74',
            check: { statement: 'Evaluation criteria stay fixed once people start to grade outputs.', verdict: 'False' },
            badge: 'Criteria drift while people grade',
            withMyth: true,
        },
        {
            heading: 'What one score leaves out',
            text: 'Do your criteria end in one number? An aggregate score hides why a model fails. Charting failure sources across 35 datasets and 83 models, in the 2026 work ErrorMap and ErrorAtlas, found error types such as omitted details and misread questions that task scores do not show. A 2026 code-error taxonomy, on models with and without thinking modes, showed failure severity shifting where pass@k stayed level.',
            claimId: 'llm_evaluation-111',
            check: { statement: 'A task score shows which types of error a model makes.', verdict: 'False' },
            badge: 'Error types behind one score',
        },
        {
            heading: 'Why people disagree on a label',
            text: 'What about the labels themselves? When people who label LLM outputs disagree, most of that disagreement comes from an underspecified task or from response style, not from random noise. A 2024 study sorted diverging preferences into a taxonomy of ten categories. A 2025 study repeated RLHF annotation under different task formats and annotators. Both studies looked at the people who label, and our review names no model generation for them.',
            claimId: 'llm_evaluation-124',
            check: { statement: 'Most disagreement between people who label LLM outputs is random noise.', verdict: 'False' },
            badge: 'Where labeler disagreement comes from',
        },
        {
            heading: 'Finding the wrong labels',
            text: 'So how do you find the labels that are wrong? Disagreement among several models with a human label is a cheap way to find annotation errors. The lowest-agreement 6.5 percent of annotations held about 80 percent of the errors. The evidence comes from four local 2026 LLMs on 4,550 clinical annotations, and from other 2026 work in which adjudicators often sided with GPT-5 Mini and Gemini 2.5 Flash over the original benchmark labels.',
            claimId: 'llm_evaluation-127',
            check: { statement: 'Where models disagree with a human label, annotation errors cluster.', verdict: 'True' },
            badge: 'Model disagreement flags label errors',
        },
        {
            heading: 'An LLM in place of the labelers',
            text: 'Can an LLM annotator take the place of a panel of people? LLM annotators reproduce majority labels but not the spread of human disagreement. That held for pooled 2026 LLMs on natural language inference, and for four zero-shot LLMs over 640,000 responses on GoEmotions and EmoBank, also in 2026. The claim also rests on a 2025 study of reasoning settings across 60 setups.',
            claimId: 'llm_evaluation-128',
            check: { statement: 'An LLM annotator reproduces how much people disagree on a label.', verdict: 'False' },
            badge: 'Majority labels, not the spread',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-97',
        heading: 'The myth of the finished rubric',
        text: 'The belief goes like this: you can fix the evaluation criteria completely before you read any model output. Write the rubric first, and the grading only applies it. We searched the research for this belief and found it contradicted. Evaluation tooling is documented as assuming criteria that do not depend on the outputs observed, yet users and experts revised their criteria as they graded.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team will evaluate a support bot. The plan is to lock a rubric this week, have an LLM label 500 outputs against it, and report one score. What do you do?',
        hook: true,
        options: [
            {
                text: 'Lock the rubric before anyone reads an output.',
                claimId: 'llm_evaluation-74',
                feedback: 'The finding "When the criteria get written" rules this out.',
            },
            {
                text: 'Report the one score. It shows why the bot fails.',
                claimId: 'llm_evaluation-111',
                feedback: 'The finding "What one score leaves out" rules this out.',
            },
            {
                text: 'Average away any disagreement between labelers as random noise.',
                claimId: 'llm_evaluation-124',
                feedback: 'The finding "Why people disagree on a label" rules this out.',
            },
            {
                text: 'Take the reference labels as correct, and check none of them.',
                claimId: 'llm_evaluation-127',
                feedback: 'The finding "Finding the wrong labels" rules this out.',
            },
            {
                text: 'Let the LLM labels stand in for the spread of human views.',
                claimId: 'llm_evaluation-128',
                feedback: 'The finding "An LLM in place of the labelers" rules this out.',
            },
            {
                text: 'Grade a sample of outputs before you lock the rubric, and check the labels that models disagree with.',
                feedback: 'Criteria form while people grade, and model disagreement points to the labels most likely to be wrong.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover where the items of an eval set come from.',
        seeLessonId: 'where-the-items-come-from',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whereTheItemsComeFrom = {
    id: 'where-the-items-come-from',
    area: 'llm_evaluation',
    title: 'Where the items come from',
    claimIds: ['llm_evaluation-75', 'llm_evaluation-76', 'llm_evaluation-77', 'llm_evaluation-73', 'llm_evaluation-41', 'llm_evaluation-95'],
    headings: {
        idea: 'Filling the test set',
        show: 'What each source of items did',
        apply: 'Choosing where items come from',
        close: 'Boss Fight',
    },
    idea: 'An eval set is only as good as its items, and items take work to collect. You can pull them from real user prompts, take a public prompt set, ask an LLM to write them, or cut a big benchmark down to a subset. Some of those routes cost far less work than others, so which ones can you trust? The research in this lesson runs from 2024 leaderboard models to 2026 studies of benchmark subsets.',
    show: {
        illustrative: false,
        alt: 'An eval set curated from real user prompts and stratified across domains separated models better and tracked human rankings more closely than generic prompt sets in 2024. A benchmark generated by an LLM favored the model that generated it in 2024 and 2025 studies. LLM-generated items were usually valid but easier than human-written ones in 2024 and 2025. About a hundred well-chosen items estimated a large benchmark score for models like those used to choose them, from 2024 to 2026. A random subset plus a regression beat most careful selection methods in 2025, and every method failed on a new, stronger model.',
        graphic: {
            kind: 'table',
            columns: ['Source of items', 'Result', 'Studies and year'],
            rows: [
                ['Real user prompts, stratified across domains', 'Separated models better and tracked human rankings more closely than generic sets', 'Arena-Hard-Auto and a 1,573-item set, 2024'],
                ['A benchmark that an LLM generated', 'Favors the model that generated it', 'Translation, Chatbot Arena and self-generated sets, 2024 and 2025'],
                ['LLM-generated items against human-written ones', 'Usually valid but easier, and better at ranking on simple tasks', 'CondaQA, DROP, intent and entity tasks, 2024 and 2025'],
                ['About a hundred well-chosen items', 'Estimate a large benchmark score for models like those that chose them', 'MMLU subsets, 2024 and 2026'],
                ['A random subset plus a regression', 'Beat most careful selection methods, and every method failed on a stronger new model', '11 methods on 19 benchmarks, 2025'],
            ],
            claimIds: ['llm_evaluation-75', 'llm_evaluation-76', 'llm_evaluation-77', 'llm_evaluation-73', 'llm_evaluation-41'],
        },
    },
    findings: [
        {
            heading: 'Real prompts or a generic set',
            text: 'Where should the items come from first? An eval set curated from real user prompts and stratified across domains separates models better, and tracks human rankings more closely, than generic prompt sets. In 2024, Arena-Hard-Auto reached 98.6 percent correlation with human rankings and three times the separation of MT-Bench. In other 2024 work, a stratified set of 1,573 items beat Arena-Hard by 9 points of agreement. Our review gives the year of these results and names no model generation.',
            claimId: 'llm_evaluation-75',
            check: { statement: 'A generic prompt set separates models as well as a set built from real user prompts.', verdict: 'False' },
            badge: 'Real user prompts, stratified by domain',
        },
        {
            heading: 'A set written by a model',
            text: 'Can a model write the items for you? A benchmark generated by an LLM favors the model that generated it. In a 2025 study, self-bias made each model rank itself first on translation and Chatbot Arena tasks. Other 2025 work found that self-generated benchmarks inflated scores through domain, style and wrong labels. In 2024, smaller LLMs favored their own data and larger ones did not.',
            claimId: 'llm_evaluation-76',
            check: { statement: 'An LLM-generated benchmark favors the model that wrote it.', verdict: 'True' },
            badge: 'The generator ranks itself first',
            withMyth: true,
        },
        {
            heading: 'How hard generated items are',
            text: 'Set the self-bias aside for a moment. Are generated items as good as human-written ones? LLM-generated eval items are usually valid but easier than human-written ones, as variants of CondaQA and DROP showed in 2025. They track method rankings on simple tasks better than on complex ones: in 2024, intent classification held and named entity recognition did not. In 2025, synthetic test collections for retrieval biased absolute scores more than relative comparisons.',
            claimId: 'llm_evaluation-77',
            check: { statement: 'LLM-generated eval items run easier than human-written ones.', verdict: 'True' },
            badge: 'Valid, but easier',
        },
        {
            heading: 'How few items can stand in',
            text: 'Do you need the whole benchmark at all? About a hundred well-chosen items can estimate a large benchmark\'s score for models like those used to choose them. 100 curated MMLU items reproduced the results of 14,000 items for 2024 leaderboard models. A 2026 study cut MMLU by 89 percent with a random subset, with at most 2.62 points of drift.',
            claimId: 'llm_evaluation-73',
            aside: {
                heading: 'Models like the ones that chose them',
                text: 'The limit sits in the claim itself. In other work, 100 reference instances worked for models up to GPT-4 of January 2024 and failed out of distribution. The next finding says what that means for a new model.',
            },
            check: { statement: 'A hundred well-chosen items can estimate any model\'s score on a large benchmark.', verdict: 'False' },
            badge: 'A hundred items for a benchmark',
        },
        {
            heading: 'Random or careful selection',
            text: 'So how do you pick the subset? Predicting a full benchmark score from a random subset plus a regression beats most careful subset-selection methods, across 11 methods and 19 benchmarks in 2025. For OpenAI models up to January 2024, random reference instances did as well as advanced selection. Every method also fails on a new model that is stronger than the models it has seen.',
            claimId: 'llm_evaluation-41',
            check: { statement: 'A careful subset-selection method keeps working on a new, stronger model.', verdict: 'False' },
            badge: 'A random subset plus a regression',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-95',
        heading: 'The myth of the neutral generated set',
        text: 'The belief goes like this: a benchmark generated by an LLM is a neutral substitute for a human-curated one. It costs less, and nothing else changes. We searched the research for this belief and found it contradicted. LLM-generated benchmarks are documented as a cheap and growing alternative, and they favor their generator and run easier than human-written sets.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your team swapped its human-written eval set for 2,000 items that Model A generated. Model A jumped from third place to first, and every model scored higher than before. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The old results', text: 'On the human-written set, Model A placed third of four models.' },
            { label: 'The judge', text: 'The same judge, at the same version, graded both sets.' },
            { label: 'The models', text: 'No model under test changed its version between the two runs.' },
            { label: 'The self-bias study', claimId: 'llm_evaluation-76', text: 'A benchmark generated by an LLM favors the model that generated it.' },
            { label: 'The difficulty study', claimId: 'llm_evaluation-77', text: 'LLM-generated eval items are usually valid but easier than human-written ones.' },
        ],
        suspects: ['A new version of Model A', 'A change in the judge', 'The items that Model A wrote'],
        culprit: 2,
        solution: 'The items that Model A wrote. The models and the judge did not change, and a generated set favors its generator and runs easier than a human-written one.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You need an eval set for a new assistant by Friday, and the team proposes a few shortcuts. What do you do?',
        hook: true,
        options: [
            {
                text: 'Have the model under test write the items. A generated set is neutral.',
                claimId: 'llm_evaluation-76',
                feedback: 'The finding "A set written by a model" rules this out.',
            },
            {
                text: 'Have another model write the items, and compare absolute scores with the old human-written set.',
                claimId: 'llm_evaluation-77',
                feedback: 'The finding "How hard generated items are" rules this out.',
            },
            {
                text: 'Use a generic public prompt set in place of your users\' prompts.',
                claimId: 'llm_evaluation-75',
                feedback: 'The finding "Real prompts or a generic set" rules this out.',
            },
            {
                text: 'Run the full benchmark every time, since no small subset can stand in for it.',
                claimId: 'llm_evaluation-73',
                feedback: 'The finding "How few items can stand in" rules this out.',
            },
            {
                text: 'Pick a subset with a careful selection method, and trust it on next year\'s stronger model.',
                claimId: 'llm_evaluation-41',
                feedback: 'The finding "Random or careful selection" rules this out.',
            },
            {
                text: 'Build the set from real user prompts, stratified across your domains, and keep model-written items out of any comparison that includes their author.',
                feedback: 'Real prompts separated models best, and a generated set favored the model that wrote it.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how many items a set needs, or how sure a score on them is.',
        seeLessonId: 'how-many-items-and-how-sure',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.howManyItemsAndHowSure = {
    id: 'how-many-items-and-how-sure',
    area: 'llm_evaluation',
    title: 'How many items, and how sure',
    claimIds: ['llm_evaluation-112', 'llm_evaluation-33', 'llm_evaluation-55', 'llm_evaluation-72'],
    headings: {
        idea: 'Small set, big conclusions',
        show: 'What each finding said about a small eval',
        apply: 'Sizing the eval set',
        close: 'Boss Fight',
    },
    idea: 'You changed a prompt, ran it on a few dozen test items, and it won. Or you ran a handful of models on a small prompt set and got a neat ranked table. How much of that result would survive a bigger set? This lesson looks at what a small eval can and cannot tell you, with studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'A prompt change that won on a small validation sample lost at full scale in two 2026 studies. Error bars from the central limit theorem were usually too narrow on evals of fewer than a few hundred items, in 2025 and 2026 studies. Under a cluster bootstrap of an eight-model table of open models in 2026, only the bottom held, and the top two kept their rank in 68 percent of replicates. A judge with modest human correlation ranked models with high confidence on a large enough set, in a 2024 simulation.',
        graphic: {
            kind: 'table',
            columns: ['Question', 'Finding', 'Studies and year'],
            rows: [
                ['Does a win on a small sample hold?', 'It can lose at full scale, so test every prompt edit on the whole suite', 'A few-shot revision and Qwen 2.5 7B, 2026'],
                ['Is a CLT error bar on a small eval right?', 'Usually too narrow under a few hundred items', 'A position paper, 2025, and a Monte Carlo study, 2026'],
                ['Does a ranked table from a small set hold?', 'Only the bottom held, and the top two kept their rank in 68 percent of replicates', 'Eight open models, 2026'],
                ['Can more items make up for a weaker judge?', 'Yes, on a large enough set', 'A simulation validated on RoSE, 2024'],
            ],
            claimIds: ['llm_evaluation-112', 'llm_evaluation-33', 'llm_evaluation-55', 'llm_evaluation-72'],
        },
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Under a cluster bootstrap of an eight-model table, in what share of replicates did the top two models keep their rank?',
                min: 0,
                max: 100,
                low: 68,
                high: 68,
                unit: '%',
                claimId: 'llm_evaluation-55',
                reveal: 'In 68 percent of the replicates.',
            },
        ],
    },
    findings: [
        {
            heading: 'A win on a small sample',
            text: 'What does a win on a small sample tell you? A prompt change that wins on a small validation sample can lose at full scale, so every prompt edit is a regression risk to test against the whole task suite. In 2026, a few-shot revision that looked better on a small sample cut full-scale F1 from 0.948 to 0.914. In another 2026 study, generic prompt additions dropped Qwen 2.5 7B from 26 to 9 of 30 cases on a retrieval task.',
            claimId: 'llm_evaluation-112',
            check: { statement: 'A prompt edit that wins on a small sample also wins on the full suite.', verdict: 'False' },
            badge: 'Small-sample wins that lose at scale',
        },
        {
            heading: 'Error bars on a small eval',
            text: 'Can an error bar rescue a small sample? Error bars from the central limit theorem, on an eval of fewer than a few hundred items, are usually too narrow. A 2025 position paper showed this with simulations. A 2026 Monte Carlo study of evals under 100 items found the same, and it also warns against bootstrap intervals. Our review names no model generation for either study.',
            claimId: 'llm_evaluation-33',
            check: { statement: 'On an eval of 50 items, a CLT error bar is usually too narrow.', verdict: 'True' },
            badge: 'CLT error bars run too narrow',
        },
        {
            heading: 'How firm a ranked table is',
            text: 'What about a ranked table of models? A ranked table from a small prompt set is less certain than it looks. Under a cluster bootstrap of an eight-model table of open models in 2026, only the bottom of the table held, and the top two kept their rank in 68 percent of replicates. In a 2025 study, nominal differences among the top anatomy models did not survive multiplicity control.',
            claimId: 'llm_evaluation-55',
            check: { statement: 'On a small prompt set, the top of a ranked table is the part that holds.', verdict: 'False' },
            badge: 'Only the bottom of the table held',
        },
        {
            heading: 'Buying confidence with items',
            text: 'So does a bigger set help? A judge with only modest human correlation can still rank models with high confidence on a large enough eval set, so lost correlation can be bought back with more items. That comes from a Monte Carlo simulation, validated on RoSE summarization with GPT-era evaluators from 2024. The eval sets in that work held hundreds of items.',
            claimId: 'llm_evaluation-72',
            check: { statement: 'A judge with modest human correlation can never rank models with confidence.', verdict: 'False' },
            badge: 'More items for a weaker judge',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your new prompt beat the old one on a small test sample, and a small prompt set ranks your three candidate models. Your manager wants to ship the prompt and announce the top model today. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ship the prompt. It won on the sample.',
                claimId: 'llm_evaluation-112',
                feedback: 'The finding "A win on a small sample" rules this out.',
            },
            {
                text: 'Put a CLT error bar on the small eval and call the result settled.',
                claimId: 'llm_evaluation-33',
                feedback: 'The finding "Error bars on a small eval" rules this out.',
            },
            {
                text: 'Announce the top model. The order at the top of the table is clear.',
                claimId: 'llm_evaluation-55',
                feedback: 'The finding "How firm a ranked table is" rules this out.',
            },
            {
                text: 'Give up on the model judge, because a modest human correlation can never rank models with confidence.',
                claimId: 'llm_evaluation-72',
                feedback: 'The finding "Buying confidence with items" rules this out.',
            },
            {
                text: 'Run the new prompt against the whole task suite, and grow the eval set before you announce a ranking.',
                feedback: 'A small sample hid a regression and overstated a ranking, and more items bought back confidence.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson closes Building Eval Sets and does not cover where the items come from.',
        seeLessonId: 'where-the-items-come-from',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz752Lessons = [exports.criteriaAndReferenceLabels, exports.whereTheItemsComeFrom, exports.howManyItemsAndHowSure];
// ---- End of QUIZ-752. ----
