"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorPromptingQuestions = [
    {
        setup: 'You ask a 2025 reasoning model, one that reasons before it answers, to "think step by step".',
        question: 'What does the extra instruction usually buy?',
        a: 'Large accuracy gain',
        b: 'Fewer hallucinations',
        c: 'Extra tokens only',
        e: 'Shorter answers',
        mmr: 100,
        tags: ['Chain of Thought', 'Reasoning Models'],
        explanation: 'Two independent 2025 studies found that asking a built-in reasoning model for chain of thought gave ' +
            'marginal or no accuracy gain while it significantly increased time and tokens. These models already reason ' +
            'whether or not they are asked. The advice was true enough for 2022 models to survive after it stopped being true.'
    },
    {
        setup: 'A colleague opens every prompt with "You are a world-class expert". A study tested this on nine 2025 models and 27 tasks.',
        question: 'What did the persona study find?',
        a: 'Large consistent gain',
        b: 'Gains in maths',
        c: 'Marginal gain',
        e: 'Losses everywhere',
        mmr: 100,
        tags: ['Personas', 'Prompt Wording'],
        explanation: 'Expert personas usually produced a positive or a non-significant change in performance, not a ' +
            'reliable gain. A separate 2026 study of 38 expert roles found only small aggregate differences. The persona ' +
            'changes how the answer reads more than how often it is right.'
    },
    {
        setup: 'A teammate adds "please" to every prompt for GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout.',
        question: 'What did a mixed-domain tone test find?',
        a: 'Polite clearly wins',
        b: 'Rude clearly wins',
        c: 'Mostly no difference',
        e: 'Errors drop sharply',
        mmr: 100,
        tags: ['Prompt Tone', 'Prompt Wording'],
        explanation: 'Tone effects reached significance only in a subset of humanities tasks, and they lost significance ' +
            'when results were aggregated across tasks. A 2026 study across six domains found that emotional framing also ' +
            'changed accuracy only slightly. Recent models are broadly robust to tone in typical use.'
    },
    {
        setup: 'You give the model retrieved company documents to answer from, a technique called retrieval augmentation.',
        question: 'What happens to hallucination?',
        a: 'Eliminated entirely',
        b: 'Left unchanged',
        c: 'Reduced, not removed',
        e: 'It roughly doubles',
        mmr: 100,
        tags: ['Retrieval Augmentation', 'Hallucination'],
        explanation: 'Retrieval reduces hallucination and does not remove it. A corpus of nearly 18,000 annotated ' +
            'responses showed models still making claims unsupported by, or contradicting, accurate retrieved content. ' +
            'In 2024 tests, larger models were not reliably more faithful to the context than smaller ones.'
    },
    {
        setup: 'You ask a model why it chose its answer, and it gives a clear, plausible reason.',
        question: 'How far can you trust that reason?',
        a: 'Fully, every time',
        b: 'Only for maths',
        c: 'Not very far',
        e: 'Only when short',
        mmr: 100,
        tags: ['Explanations', 'Faithfulness'],
        explanation: 'In 2023 experiments on GPT-3.5 and Claude 1.0, a hidden bias in the prompt steered the answer and ' +
            'the explanation never mentioned it, which cost up to 36 percent accuracy. Later work found the same on open ' +
            'models in 2024 and on reasoning models in 2026. A plausible explanation is not evidence of the real cause.'
    },
    {
        setup: 'Three field trials at large firms gave 4,867 developers access to an AI coding assistant.',
        question: 'How did the number of completed tasks change?',
        a: 'Roughly doubled',
        b: 'No real change',
        c: 'About 26% more',
        e: 'About 10% fewer',
        mmr: 100,
        tags: ['Developer Productivity', 'AI Assistants'],
        explanation: 'Pooled across the three randomized trials, completed tasks rose by 26.08 percent, with a standard ' +
            'error of 10.3 points and real variation between the trials. Single-task trials report larger numbers, such ' +
            'as 55.8 percent on one greenfield task, which is why the pooled figure is the one to quote.'
    },
    {
        setup: 'Experienced developers felt about 20% faster after a week with early-2025 AI tools on code they knew well.',
        question: 'What speed did the trial measure?',
        a: 'About 20% faster',
        b: 'About 40% faster',
        c: 'About 19% slower',
        e: 'About 5% faster',
        mmr: 100,
        tags: ['Developer Productivity', 'Self-Assessment'],
        explanation: 'The same developers forecast 24 percent faster, reported 20 percent faster afterwards, and were ' +
            'measured 19 percent slower. The sample was small, so the robust finding is the size of the estimation ' +
            'error rather than its direction. Feeling faster is not a measurement.'
    },
    {
        setup: 'A prompt tuned carefully on one model moves, unchanged, to a different model.',
        question: 'What does the evidence predict for its advantage?',
        a: 'It carries over',
        b: 'It gets larger',
        c: 'Often lost',
        e: 'Always kept',
        mmr: 100,
        tags: ['Prompt Portability', 'Prompt Sensitivity'],
        explanation: 'How well a prompt format performs correlates only weakly between models, so the tuning done on one ' +
            'model does not carry its advantage to another. Re-test a prompt on every model it will run on, instead of ' +
            'inheriting the result.'
    },
    {
        setup: 'In your chat feature, users reveal what they want over several messages, not in one full request.',
        question: 'Against one fully specified prompt, what happens to performance?',
        a: 'Same performance',
        b: 'Slight improvement',
        c: 'Substantial drop',
        e: 'Large improvement',
        mmr: 100,
        tags: ['Multi-Turn Conversation', 'Reliability'],
        explanation: 'Every top open and closed model tested in 2025 performed significantly worse when the same task ' +
            'arrived over several turns, with an average drop of 39 percent across six generation tasks. Most of the loss ' +
            'was a rise in unreliability, not a loss of ability. Two other benchmarks found the same degradation.'
    },
    {
        setup: 'Your few-shot prompt for an open model gets new separators and spacing, with the meaning unchanged.',
        question: 'How much can accuracy move?',
        a: 'Under one point',
        b: 'About two points',
        c: 'Over 50 points',
        e: 'About five points',
        mmr: 100,
        tags: ['Prompt Sensitivity', 'Prompt Format'],
        explanation: 'Meaning-preserving format changes moved accuracy by up to 76 points on LLaMA-2-13B in a few-shot ' +
            'setting. That figure is near the worst case, but three independent lines of work find large format ' +
            'sensitivity. Formatting that looks cosmetic is part of the prompt.'
    }
];
exports.default = juniorPromptingQuestions;
