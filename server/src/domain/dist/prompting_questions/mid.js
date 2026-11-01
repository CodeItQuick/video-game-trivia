"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midPromptingQuestions = [
    {
        setup: 'You keep adding rules to a system prompt, from 10 up to 160, across five 2026 models.',
        question: 'What happened to fully compliant responses by 80 rules?',
        a: 'Stayed near perfect',
        b: 'Rose steadily',
        c: 'Fell to zero',
        e: 'Dipped slightly',
        mmr: 200,
        tags: ['Instructions & Examples', 'Instruction Following'],
        explanation: 'The rate of responses that obeyed every rule collapsed to zero by 80 rules, for every model, every ' +
            'format and every placement tested. Where the rules went mattered at least as much as how they were ' +
            'formatted. A longer list of instructions is not a more controlled model.'
    },
    {
        setup: 'You write every system prompt in markdown, believing models follow markdown best.',
        question: 'What did a five-model 2026 comparison of formats find?',
        a: 'Markdown clearly best',
        b: 'Prose clearly best',
        c: 'Varies by model',
        e: 'Tables clearly best',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'System Prompts'],
        explanation: 'No model showed a reliable markdown advantage, and one 35B model preferred plain text. Markdown ' +
            'also cost 22 to 37 percent more tokens than plain text. Format choice is an empirical question for each ' +
            'model, not a rule.'
    },
    {
        setup: 'A reasoning question is padded with irrelevant text, still far below the context limit, on 2024 models.',
        question: 'What happens to accuracy?',
        a: 'It stays unaffected',
        b: 'It improves slightly',
        c: 'It degrades noticeably',
        e: 'Only near limit',
        mmr: 200,
        tags: ['Instructions & Examples', 'Prompt Length'],
        explanation: 'A controlled study padded the same samples to several lengths and found reasoning degraded at ' +
            'input lengths much shorter than the technical maximum, in every version of the dataset. The advertised ' +
            'context window is a capacity, not a quality guarantee.'
    },
    {
        setup: 'You add one worked example to a zero-shot prompt for an open model.',
        question: 'What happens to its sensitivity to wording?',
        a: 'It rises sharply',
        b: 'It stays unchanged',
        c: 'It drops substantially',
        e: 'It vanishes entirely',
        mmr: 200,
        tags: ['Instructions & Examples', 'Few-Shot Prompting'],
        explanation: 'Across open models, adding even one few-shot example almost always reduced prompt sensitivity ' +
            'substantially. It reduced the sensitivity and did not remove it. Larger models and instruction tuning did ' +
            'not reliably have the same effect.'
    },
    {
        setup: 'You add test cases for the target function to a Python code-generation prompt, across eight models.',
        question: 'What happened to code accuracy?',
        a: 'It fell consistently',
        b: 'It stayed flat',
        c: 'It rose consistently',
        e: 'Results were mixed',
        mmr: 200,
        tags: ['Instructions & Examples', 'Specification'],
        explanation: 'Including test cases improved accuracy in all 16 model and dataset combinations, by 6.09 percent ' +
            'on average. The proposed mechanism is that the tests clarify the specification. The study covered Python ' +
            'benchmarks only.'
    },
    {
        setup: 'On a 2022-era model, you sample several reasoning paths and keep the most common final answer.',
        question: 'Against one greedy chain of thought, what happens?',
        a: 'Accuracy falls',
        b: 'Identical accuracy',
        c: 'Accuracy rises markedly',
        e: 'Only cost changes',
        mmr: 200,
        tags: ['Chain of Thought & Faithfulness', 'Self-Consistency'],
        explanation: 'This technique, called self-consistency, gained 3.9 to 17.9 points across six arithmetic and ' +
            'commonsense benchmarks. The cost is one model call for each sampled path, so the gain is bought, not free.'
    },
    {
        setup: 'An agent runs a tool loop of 16 dependent steps, and each step usually succeeds on its own.',
        question: 'What did a nine-model 2026 study find for whole-task success?',
        a: 'Stayed near perfect',
        b: 'Fell to half',
        c: 'Fell near zero',
        e: 'Rose with steps',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Long-Horizon Tasks'],
        explanation: 'Success followed a geometric law set by per-step reliability, and every model tested fell from ' +
            'near-perfect success to near zero within sixteen steps on the agentic task. Per-step reliability rose with ' +
            'scale but stayed well below 1, so a long enough task eventually collapses.'
    },
    {
        setup: 'Your agent drifts on long runs, so you cap its context window shorter to keep it focused.',
        question: 'What did a nine-model 2026 study find about bounding context?',
        a: 'Decay stopped',
        b: 'Decay eased',
        c: 'Decay got steeper',
        e: 'Unchanged decay',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Context Length'],
        explanation: 'Bounding the context window made the decay steeper, not shallower, because the degradation follows ' +
            'the number of steps rather than context length. The study names this as a common production shortcut that ' +
            'the data contradicts.'
    },
    {
        setup: 'In turn two of a long chat, a top 2025 model makes a wrong assumption about what you want.',
        question: 'What usually happens afterwards?',
        a: 'It self-corrects',
        b: 'It asks back',
        c: 'It rarely recovers',
        e: 'It restarts cleanly',
        mmr: 200,
        tags: ['Multi-Turn & Long Runs', 'Reliability'],
        explanation: 'Across more than 200,000 simulated conversations, models made assumptions in early turns, tried ' +
            'to give final solutions too soon, and then relied on them. When a model took a wrong turn, it got lost and ' +
            'did not recover. Starting a fresh conversation with the full request is often cheaper than steering.'
    },
    {
        setup: 'A prompt scores very differently under small formatting changes, such as separators and casing.',
        question: 'Which change made the sensitivity go away?',
        a: 'A larger model',
        b: 'More examples',
        c: 'None of these',
        e: 'Instruction tuning',
        mmr: 200,
        tags: ['Prompt Format & Wording', 'Prompt Sensitivity'],
        explanation: 'Format sensitivity did not go away with a larger model, with more few-shot examples or with instruction ' +
            'tuning, in studies on open models. Larger models were somewhat more robust, but the effect stayed. Test ' +
            'a prompt across several formats before you trust one score.'
    }
];
exports.default = midPromptingQuestions;
