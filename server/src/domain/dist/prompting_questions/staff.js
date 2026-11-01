"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffPromptingQuestions = [
    {
        setup: 'Leadership wants one productivity number for AI coding tools, drawn from 23 studies.',
        question: 'What did the meta-analysis report?',
        a: 'Large and uniform',
        b: 'Zero overall',
        c: 'Moderate, highly variable',
        e: 'Negative overall',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Evidence Quality'],
        explanation: 'The meta-analysis put the effect at moderate, g = 0.33, with substantial heterogeneity: larger in ' +
            'controlled experiments and smaller in open-source and enterprise settings. The same analysis found no ' +
            'significant effect on learning outcomes. Quote the range and the setting, not a headline number.'
    },
    {
        setup: 'A proposal mandates one prompting technique, from a shared prompt library, for every team and task.',
        question: 'What do evaluations covering 14 techniques say?',
        a: 'Few-shot always wins',
        b: 'Reasoning always wins',
        c: 'Task-dependent choice',
        e: 'Zero-shot always wins',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Prompt Portability'],
        explanation: 'Three independent evaluations across software engineering, clinical and general tasks found that ' +
            'the effective technique varies with the dataset, the model and the task type. The best template does not ' +
            'even transfer between models of the same family. A shared library is a starting point to test.'
    },
    {
        setup: 'For code generation, your team weighs prompting GPT-4 against fine-tuning a smaller model.',
        question: 'What did a comparison against 18 fine-tuned models find?',
        a: 'Prompting won',
        b: 'Exact tie',
        c: 'Fine-tuning won',
        e: 'Neither worked',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Fine-Tuning'],
        explanation: 'For code generation, the best fine-tuned model beat the best-prompted GPT-4 by 16.6 to 28.3 BLEU ' +
            'points. For comment generation the result reversed, so the direction depends on the task. A frontier model ' +
            'is not automatically the cheaper path to quality.'
    },
    {
        setup: 'You plan around velocity in repositories that adopt coding agents, using a matched-control study.',
        question: 'What persisted after the velocity gains faded?',
        a: 'Velocity gains',
        b: 'Lower complexity',
        c: 'Quality costs',
        e: 'Lasting speedup',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Code Quality'],
        explanation: 'Repositories that adopted coding agents showed static-analysis warnings up about 18 percent and ' +
            'cognitive complexity up about 39 percent, with matched controls. The velocity gains faded while the quality ' +
            'effects did not. Budget for the second effect, not only the first.'
    },
    {
        setup: 'Developers using an assistant completed far more of the task in one controlled experiment.',
        question: 'What happened to their grasp of the code they produced?',
        a: 'It improved',
        b: 'It held steady',
        c: 'It fell',
        e: 'It doubled',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'AI Assistants'],
        explanation: 'Developers who used the assistant were 12.5 percent less able to answer questions about the code ' +
            'they had just produced, while task completeness more than doubled. It is a cost beside a benefit, measured ' +
            'on 69 students and professionals over two tasks.'
    },
    {
        setup: 'A vendor recommends prompting techniques that won on earlier models for your rollout of an advanced model.',
        question: 'What did studies on advanced models report?',
        a: 'Larger benefit',
        b: 'Identical benefit',
        c: 'Smaller, sometimes negative',
        e: 'Always negative',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Model Generations'],
        explanation: 'Across five software engineering tasks, techniques built for earlier models gave reduced or negative ' +
            'benefit on advanced models, and simple zero-shot prompting was sometimes better. Techniques that supplied ' +
            'execution feedback or precise task guidance kept their benefit.'
    },
    {
        setup: 'Agent runs on airline and retail booking benchmarks keep failing, and you read the traces.',
        question: 'Which deviations most predicted failure?',
        a: 'In read-only lookups',
        b: 'In final summaries',
        c: 'In state-changing actions',
        e: 'In planning notes',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Failure Analysis'],
        explanation: 'Each extra deviation in an action that changes the environment cut the odds of success by up to ' +
            '92 percent on Airline and 96 percent on Retail, for 2025 state-of-the-art models. Deviations in read-only ' +
            'steps had little or no effect. Put verification before the steps that mutate state.'
    },
    {
        setup: 'A leaderboard reports one score per model, each measured with a single prompt template.',
        question: 'What did a 6.5-million-instance study of 20 models find?',
        a: 'Templates change nothing',
        b: 'Small models only',
        c: 'Templates change rankings',
        e: 'Only scores shift',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Benchmarks'],
        explanation: 'Different instruction templates led to very different absolute and relative performance across 39 ' +
            'tasks. A 2025 evaluation found the same substantial sensitivity in GPT-4o and Claude 3.7 Sonnet. A ' +
            'single-prompt score is one sample from a distribution, not a measurement of the model.'
    },
    {
        setup: 'Frontier models score near perfect on existing multi-turn conversation benchmarks.',
        question: 'How did they score on a more realistic multi-turn benchmark?',
        a: 'Near perfect',
        b: 'Mostly passing',
        c: 'Below half',
        e: 'Above humans',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Benchmarks'],
        explanation: 'Every frontier model scored below 50 percent, and the best, Claude 3.5 Sonnet of June 2024, ' +
            'reached 41.4 percent. A saturated benchmark says the benchmark is easy, not that the capability is solved.'
    },
    {
        setup: 'Midway through a run, an agent\'s tool calls leave the usual path. A study tracked this in 22 frontier models.',
        question: 'What did one off-path call do to the next?',
        a: 'Triggered self-correction',
        b: 'Had no effect',
        c: 'Made another likelier',
        e: 'Ended the run',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Reliability'],
        explanation: 'Each off-path tool call raised the probability that the next call was also off the path by 22.7 ' +
            'percentage points, more than double the baseline. The drift is self-reinforcing, so a monitor that ' +
            'restarted the worst third of runs mid-trajectory lifted their success by 8.8 points.'
    }
];
exports.default = staffPromptingQuestions;
