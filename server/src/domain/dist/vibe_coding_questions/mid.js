"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midQuestions = [
    {
        setup: 'A 2026 benchmark asked 16 frontier models to build web apps from specifications, then tested each app in a browser.',
        question: 'What share of held-out workflows did the best model pass?',
        a: 'About 95 percent',
        b: 'About 80 percent',
        c: 'About 60 percent',
        e: 'About 10 percent',
        mmr: 200,
        tags: ['Whole-App Generation', 'End-to-End Success'],
        explanation: 'The best model reached 61.8 percent on the held-out test split. Other 2026 benchmarks agree: ' +
            'the leading model built a fully correct app first time in under half of tasks, and project-level ' +
            'acceptance ran from about 27 to 55 percent. Building a whole working app from a description is still ' +
            'unreliable.'
    },
    {
        setup: 'A benchmark had models keep extending web apps that the same model had generated earlier.',
        question: 'What happened to most models?',
        a: 'Most improved',
        b: 'No change',
        c: 'Most degraded',
        e: 'All failed',
        mmr: 200,
        tags: ['Whole-App Generation', 'Compounding Errors'],
        explanation: 'Seven of nine models got worse when they extended their own code, and complete failures rose ' +
            'sharply. Extending a stable reference codebase was easier than building from zero. A vibe-coded app ' +
            'that grows by prompt after prompt is building on the weakest foundation the benchmark tested.'
    },
    {
        setup: 'A benchmark recorded what 16 frontier models did while generating whole web apps.',
        question: 'Which behavior best predicted a working app?',
        a: 'Longer prompts',
        b: 'More files',
        c: 'Self-run tests',
        e: 'Bigger context',
        mmr: 200,
        tags: ['Whole-App Generation', 'Self-Testing'],
        explanation: 'Whether the model tested its own work during generation correlated with end-to-end accuracy at ' +
            'r = 0.72. The link is correlational, but a separate benchmark also points to self-verification through ' +
            'generated tests as the key direction. A builder who cannot read code still controls whether testing ' +
            'happens.'
    },
    {
        setup: '355 students solved programming tasks by mixing prompts to an AI with editing the code by hand.',
        question: 'How did their manual editing change as tasks got harder?',
        a: 'Became rarer',
        b: 'Full rewrites',
        c: 'Frequent, small',
        e: 'Stayed the same',
        mmr: 200,
        tags: ['Iteration & Repair', 'Manual Editing'],
        explanation: 'Students prompted for a first solution, then edited more often as complexity rose. Most edits ' +
            'were short last-mile repairs, many touching a single line. Deciding when to switch from prompting to ' +
            'editing is itself part of the skill.'
    },
    {
        setup: 'Marketing and sales staff checked AI-generated data analyses, were told the AI often errs, and were asked to find mistakes.',
        question: 'How well did they find the mistakes?',
        a: 'Found nearly all',
        b: 'Only subtle ones',
        c: 'Missed critical flaws',
        e: 'Flagged everything',
        mmr: 200,
        tags: ['Checking Unread Code', 'Non-Programmers'],
        explanation: 'They often missed flaws serious enough to change a decision, many of which needed no technical ' +
            'knowledge to spot. Beginners judging generated code show the same gap. A warning that the AI makes ' +
            'mistakes does not give someone the means to find them.'
    },
    {
        setup: 'An evaluation of six AI app builder platforms asked each to build multi-role business apps.',
        question: 'What did the polished user interfaces often hide?',
        a: 'Production-ready code',
        b: 'Excess test code',
        c: 'Broken backends',
        e: 'Unused features',
        mmr: 200,
        tags: ['Prototype to Production', 'App Builders'],
        explanation: 'Visually polished front ends often sat on absent or broken backend infrastructure, no platform ' +
            'scored above 60 percent on engineering quality, and concurrency handling fell as low as 6 percent. A ' +
            'demo that looks finished is a poor guide to whether it is ready to ship.'
    },
    {
        setup: 'Across 20 experiments with 737 participants, groups vibe coded with either humans or AI giving the instructions.',
        question: 'Which arrangement performed best?',
        a: 'AI-led instructions',
        b: 'Humans do everything',
        c: 'Human-led hybrid',
        e: 'AI does everything',
        mmr: 200,
        tags: ['Builders & Skills', 'Human Guidance'],
        explanation: 'People gave uniquely effective high-level instructions, while AI-provided instructions often led ' +
            'to performance collapse. Hybrid groups did best when humans led with the instructions and the AI ' +
            'handled evaluation. Direction is the part of vibe coding that the human is best placed to keep.'
    },
    {
        setup: 'Novices fixed buggy programs using either the compiler error message or a plain-language explanation from GPT-4.',
        question: 'How did the GPT-4 explanations affect fix times?',
        a: 'Always faster',
        b: 'Always slower',
        c: 'Rarely faster',
        e: 'Twice as fast',
        mmr: 200,
        tags: ['Iteration & Repair', 'Error Explanations'],
        explanation: 'GPT-4 explanations beat the plain compiler message in only 1 of 6 tasks, measured by time to fix. ' +
            'A later study found rewritten messages rated clearer and less demanding without any significant gain ' +
            'in objective debugging. An explanation that feels better does not make the reader a faster fixer.'
    },
    {
        setup: 'A survey compared non-coders, novices and professional developers who all vibe code.',
        question: 'What differed most between the groups?',
        a: 'Views on quality',
        b: 'Tools they chose',
        c: 'Ability to verify',
        e: 'Nothing at all',
        mmr: 200,
        tags: ['Builders & Skills', 'Experience'],
        explanation: 'All three groups saw both the strengths and the limits of vibe-coded software in much the same ' +
            'way. What differed was the capacity to evaluate, debug and verify it, which tracked experience. The ' +
            'authors call it a perception-action gap: awareness of risk is shared, the means to act on it is not.'
    },
    {
        setup: 'A review of 47 peer-reviewed and practitioner sources described how vibe coding actually proceeds.',
        question: 'What shape does the work take?',
        a: 'One-shot prompt',
        b: 'Fixed pipeline',
        c: 'Iterative loop',
        e: 'Pair programming',
        mmr: 200,
        tags: ['Iteration & Repair', 'Workflow'],
        explanation: 'Vibe coding is often framed as a single prompt that produces an app. The evidence describes a ' +
            'loop of generation, evaluation and revision instead, and recorded sessions show builders cycling ' +
            'between prompting, running the app and repairing it.'
    }
];
exports.default = midQuestions;
