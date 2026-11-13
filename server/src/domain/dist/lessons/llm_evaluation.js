"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz752Lessons = exports.quiz751Lessons = exports.quiz750Lessons = exports.quiz749Lessons = exports.quiz748Lessons = exports.quiz747Lessons = exports.quiz746Lessons = exports.quiz745Lessons = exports.whatAJudgeKnowsAboutTheAuthor = exports.surfaceOverSubstance = exports.orderTemplateAndBaseline = void 0;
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
exports.quiz750Lessons = [];
// ---- End of QUIZ-750. ----
// ---- QUIZ-751: lessons 19 to 21, Benchmark Validity and Building Eval Sets. ----
exports.quiz751Lessons = [];
// ---- End of QUIZ-751. ----
// ---- QUIZ-752: lessons 22 to 24, Building Eval Sets. ----
exports.quiz752Lessons = [];
// ---- End of QUIZ-752. ----
