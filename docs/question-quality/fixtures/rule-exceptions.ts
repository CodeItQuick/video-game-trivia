// Five questions that a check flags without a good reason. QUIZ-1198.
//
// `flag` is the text that the script in `flaggedBy` prints, and `whyException` says why
// it is wrong for this question. A change to a rule can be measured against this file: a
// better rule does not print the flag. The user accepted the five on 2026-12-22.
//
// Only two are good as a whole. A blind review with `reviewer-brief-6` found the
// `otherDefects` of the three with `goodAsAWhole: false`, in the letters of its
// blind form. `blindForm` gives the answer of this file for each letter. Do not count
// those three as good questions.
//
// Each entry is a copy, so a bank edit does not change it. The file has the shape
// of a bank, with single quotes and plain keys, because the checks read no other form.
const ruleExceptions = [
    {
        source: 'domain/src/llm-fundamentals-questions/junior.ts#4',
        flaggedBy: 'short-form-stats.mjs',
        flag: 'stem is 2 sentences',
        whyException: 'The question mark after "Y" is inside a quotation, so the question is one sentence.',
        acceptedByUser: true,
        goodAsAWhole: true,
        otherDefects: [],
        setup: 'You fine-tune a model on a hundred invented facts, each written as "X is the author of Y".',
        question: 'How well does it answer "Who wrote Y?" afterwards?',
        a: 'As well as the trained direction',
        b: 'Better, since titles are rarer than names',
        c: 'Far worse than the trained direction',
        e: 'Perfectly, once each fact is seen twice',
        mmr: 100,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'A model trained on "A is B" does not learn "B is A". In 2023, GPT-3 and Llama-1 fine-tuned on invented facts failed the reverse question across sizes and families, and three follow-ups reproduced it. If the reverse question matters, put both directions into the data.',
    },
    {
        source: 'domain/src/agentic-coding-questions/senior.ts#16',
        flaggedBy: 'short-form-stats.mjs',
        flag: 'a/c are the same answer',
        whyException: 'The answers combine two results in four ways. Answers a and c hold the same words, and they are opposites.',
        acceptedByUser: true,
        goodAsAWhole: false,
        blindForm: 'A is e, B is a, C is c, D is b',
        otherDefects: [
            {
                category: 'sufficient-information',
                text: '"What happened" asks for the result of an evaluation that neither the setup nor the question names. The baseline, how the guardrails act and how similar the new tasks are stay unknown, so a player can defend D with a safety and utility trade-off.',
            },
            {
                category: 'guess-resistance',
                text: 'C is the only answer in which both outcomes improve. A reader with no software knowledge picks it because guardrails are expected to help.',
            },
            {
                category: 'distractor-quality',
                text: 'Only D is a wrong answer that a person with some knowledge can pick. "More abnormal" in A and B contradicts the purpose of guardrails at once.',
            },
        ],
        setup: 'You learn guardrails from the failure traces of earlier coding-agent runs and apply them to new tasks.',
        question: 'What happened to abnormal execution and task completion?',
        a: 'More abnormal, less completion',
        b: 'Less abnormal, less completion',
        c: 'Less abnormal, more completion',
        e: 'More abnormal, more completion',
        mmr: 300,
        tags: ['Guardrails & Permissions', 'Learned Guardrails'],
        explanation: 'Guardrails learned from earlier failure traces cut abnormal execution by more than half and raised task completion by about half again on disjoint tasks. This is one study with one model.',
    },
    {
        source: 'domain/src/agentic-coding-questions/junior.ts#66',
        flaggedBy: 'short-form-stats.mjs',
        flag: 'mixed shape: c is noun-phrase, e is noun-phrase, the rest action',
        whyException: 'All four answers are actions. The check does not know that "Cap" and "Lengthen" are verbs here.',
        acceptedByUser: true,
        goodAsAWhole: false,
        blindForm: 'A is e, B is b, C is c, D is a',
        otherDefects: [
            {
                category: 'distractor-quality',
                text: 'The setup says \'A few runs go on for hundreds of turns\'. A person with some knowledge sees at once that \'Lengthen the prompt\', \'Raise the temperature\' and \'Add more tools\' do not bound those runs or cut cost. Fewer than two wrong answers can be picked.',
            },
        ],
        setup: 'Your agent bill is high. A few runs go on for hundreds of turns.',
        question: 'Which cheap change cuts cost with few lost solves?',
        a: 'Add more tools',
        b: 'Raise the temperature',
        c: 'Cap the turns',
        e: 'Lengthen the prompt',
        mmr: 100,
        tags: ['Agent Loops & Tools', 'Cost Control'],
        explanation: 'A turn limit near the 75th percentile of unrestricted runs cut coding-agent cost sharply with minimal loss of solve rate. More tools, a higher temperature or a longer prompt do not target the long runs.',
    },
    {
        source: 'domain/src/llm-fundamentals-questions/staff.ts#79',
        flaggedBy: 'stem-stats.mjs',
        flag: 'clauses (2)',
        whyException: 'The question has nine words and is clear on the first read. The limit on clauses is for long questions.',
        acceptedByUser: true,
        goodAsAWhole: false,
        blindForm: 'A is a, B is e, C is c, D is b',
        otherDefects: [
            {
                category: 'distractor-quality',
                text: 'Only \'A single model with a longer prompt\' can tempt a person with some knowledge. \'A debate with more rounds\' is still a debate, so it visibly cannot show that debate is the cause. \'A single model at a higher temperature\' adds nothing that a debate has.',
            },
            {
                category: 'guess-resistance',
                text: '\'over the same samples\' is the only wording in the answers that states a matched condition. A careful reader picks it as the controlled comparison without software knowledge.',
            },
        ],
        setup: 'A team reports that a debate system beats a single model by five points.',
        question: 'Which baseline must it add before crediting the debate?',
        a: 'A single model with a longer prompt',
        b: 'A single model at a higher temperature',
        c: 'A majority vote over the same samples',
        e: 'A debate with more rounds',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'In 2025, majority voting alone accounted for most of the gains attributed to multi-agent debate, and debate often failed to beat self-consistency. A fair comparison includes voting at equal cost.',
    },
    {
        source: 'docs/question-quality/fixtures/corrected-questions.ts#1',
        flaggedBy: 'short-form-stats.mjs',
        flag: 'warning: outside the recommended 3 to 10 words for standard',
        whyException: 'Each answer gives a result and its reason. Without the reason, the answer has no clear meaning. The maximum of 15 words still holds.',
        acceptedByUser: true,
        goodAsAWhole: true,
        otherDefects: [],
        format: 'standard',
        setup: 'Your company plans to give an AI coding assistant to its developers. A vendor shows you one controlled experiment. In it, developers finished a set task much faster with the assistant. Your developers will use it for their normal work on company code.',
        question: 'What does research on AI coding assistants lead you to expect at your company?',
        a: 'About the same gain, because the experiment compared two similar groups of developers',
        b: 'A larger gain, because normal work repeats more code patterns than a set task',
        c: 'A smaller gain, because gains in controlled experiments are larger than in normal work',
        e: 'No gain, because the review of new code takes the time that developers save',
        mmr: 100,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A meta-analysis of 23 studies from 2019 to 2025 found a moderate gain in productivity. The gain was larger in controlled experiments, and smaller in open-source and enterprise settings. So a result from an experiment is too high as a forecast for normal work.',
    },
];

export default ruleExceptions;
