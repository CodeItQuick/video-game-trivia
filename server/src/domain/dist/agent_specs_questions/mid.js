"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midQuestions = [
    {
        setup: 'You can describe a medium-sized project to a model in plain prose, or as structured pseudocode.',
        question: 'Which form gave more stable, higher-quality code?',
        a: 'Plain prose',
        b: 'User stories',
        c: 'Fine pseudocode',
        e: 'Equal results',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Form'],
        explanation: 'A 2026 study with GPT-5, DeepSeek-V3.1 and Qwen-3.7 on five projects found that fine-grained, ' +
            'structured pseudocode specifications made generation more stable and higher in quality than natural ' +
            'language. Ambiguity in prose leaves the model room to drift.'
    },
    {
        setup: 'You split a specification into pieces for a model: per line, per function, per module or for the whole project.',
        question: 'Which level gave the best overall balance?',
        a: 'Per line',
        b: 'Per function',
        c: 'Per module',
        e: 'Whole project',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Granularity'],
        explanation: 'In the same 2026 study, coarser specifications generally gave higher code quality, and the module ' +
            'level gave the best balance of quality, stability and token use. It was also the easiest for human ' +
            'developers to work with.'
    },
    {
        setup: 'You keep every word of an issue the same but flatten its lists and remove its section headers.',
        question: 'What happened to agent solve rates?',
        a: 'They rose',
        b: 'Held steady',
        c: 'They fell',
        e: 'Only cost rose',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Layout'],
        explanation: 'Controlled ablations on SWE-bench Pro in 2026 found that structural changes alone reduced solve ' +
            'rates, with no content removed. How a hand-off is laid out is part of what the agent receives.'
    },
    {
        setup: 'A team writes agent bug reports the way it writes them for people: clear prose and numbered reproduction steps.',
        question: 'How much did those qualities help the agents?',
        a: 'The most',
        b: 'Long reports only',
        c: 'Little or nothing',
        e: 'New bugs only',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Content'],
        explanation: 'Across 87 agents in 2026, natural-language steps to reproduce and readable descriptions ' +
            'contributed little to success, and some correlated with lower success. Executable and well-localized ' +
            'information helped most, and longer reports went with lower odds.'
    },
    {
        setup: 'Before an agent starts, a tool rewrites a vague issue into a structured problem statement with expected behavior and reproduction steps.',
        question: 'What does this do to issues resolved?',
        a: 'It falls',
        b: 'It holds',
        c: 'It rises',
        e: 'Only cost rises',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Rewriting'],
        explanation: 'Four independent studies from 2025 and 2026 found gains from turning an underspecified request ' +
            'into a structured statement before the run, from about 4 points to about 20 percent. Each used its own ' +
            'tool against a default baseline, so the size varies, but the direction is consistent.'
    },
    {
        setup: 'You tell your agent it is free to ask questions whenever it is unsure.',
        question: 'What did researchers see with this kind of instruction?',
        a: 'Asks when needed',
        b: 'Never asks anything',
        c: 'Over-asks clear tasks',
        e: 'Stops guessing entirely',
        mmr: 200,
        tags: ['Gaps & Clarification', 'Asking'],
        explanation: 'Agents cannot reliably judge when to ask. In 2026 studies, permissive prompts produced ' +
            'over-asking on clear tasks, and conservative prompts produced silent defaults on ambiguous ones. The ' +
            'instruction moves the error rather than removing it.'
    },
    {
        setup: 'You can split a task into fixed subtasks up front, or split a step only when the agent fails it.',
        question: 'Which approach did better in the studies?',
        a: 'Fixed upfront list',
        b: 'Single big task',
        c: 'Breakdown on failure',
        e: 'Agent per subtask',
        mmr: 200,
        tags: ['Plans & Decomposition', 'As-Needed Splitting'],
        explanation: 'As-needed decomposition beat plan-and-execute by up to 33 points in 2023, and generating first ' +
            'and planning only for failures beat a fixed multi-agent planner across 12 open models in 2025. A fixed ' +
            'up-front breakdown is not always more reliable.'
    },
    {
        setup: 'An agent proposes fixes for a reported bug, and you need a check to accept or reject each fix.',
        question: 'Which check proved effective in a 2024 study?',
        a: 'Agent\'s own summary',
        b: 'Line count limit',
        c: 'Reproduction test',
        e: 'Style linter',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Executable Tests'],
        explanation: 'Code agents turned real GitHub issues into reproduction tests, and using those tests as a filter ' +
            'doubled the precision of SWE-Agent\'s fixes. A failing test that captures the issue is an acceptance ' +
            'criterion the agent can check.'
    },
    {
        setup: 'You hand an agent your existing tests as the specification for a repository-level feature.',
        question: 'What worked best with Claude Sonnet 4?',
        a: 'Entire test suite',
        b: 'Prose only',
        c: 'Small varied subset',
        e: 'Failing tests only',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Executable Tests'],
        explanation: 'A 2025 framework that selected a concise subset of developer-written tests covering diverse ' +
            'usage scenarios beat the strongest baselines, reaching 69.08 percent on RepoCod. Which tests the agent ' +
            'sees matters, not only how many.'
    },
    {
        setup: 'Before an agent writes tests, you make it write down the pre-conditions, post-conditions and undefined behavior of the code.',
        question: 'What happened to bug detection on production bugs?',
        a: 'It fell',
        b: 'It held',
        c: 'It rose',
        e: 'Only coverage fell',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Contracts'],
        explanation: 'On production bugs at Google in 2026, the spec-first agent detected 9.8 points more bugs and ' +
            'raised branch coverage by 2.5 points over a standard test-generation agent. Writing the contract first ' +
            'acted as a scaffold for the tests.'
    }
];
exports.default = midQuestions;
