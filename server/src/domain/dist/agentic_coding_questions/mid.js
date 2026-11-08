"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midQuestions = [
    {
        setup: 'A model resolves 74.4 percent of SWE-bench issues, a benchmark of real GitHub bug reports.',
        question: 'What did that model reach on end-to-end feature tasks?',
        a: 'About 75 percent',
        b: 'About 50 percent',
        c: 'About 11 percent',
        e: 'About 90 percent',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Benchmarks'],
        explanation: 'Claude 4.5 Opus resolved 74.4 percent of SWE-bench issues and 11.0 percent of feature tasks that ' +
            'span several commits. A live benchmark of fresh issues also scores agents lower than the static one. An ' +
            'issue-resolution score does not transfer to feature work at the same rate.'
    },
    {
        setup: 'An agent works through an eight-turn coding conversation, and each turn adds a requirement to the same function.',
        question: 'How many tasks lost behavior that was correct earlier?',
        a: 'Almost none',
        b: 'About 10 percent',
        c: 'Half or more',
        e: 'Every task',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Regressions'],
        explanation: 'Across six models, 43 to 73 percent of tasks broke a requirement from an earlier turn by the end ' +
            'of the conversation. The main cause was a later change that conflicted with an earlier requirement. ' +
            'Quality at the final turn was lower than at the first turn for every model.'
    },
    {
        setup: 'You want to stop those cross-turn regressions in a multi-turn coding session.',
        question: 'Which strategy improved final-turn quality on every model tested?',
        a: 'Higher temperature',
        b: 'Longer prompt',
        c: 'Earlier test reruns',
        e: 'Shorter replies',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Verification'],
        explanation: 'A gate that re-ran the tests from earlier turns on each new change, and rolled back on a failure, ' +
            'was the only strategy that consistently improved all six models. It raised final-turn quality from 75.8 ' +
            'to 87.9 percent on DeepSeek-V3. The fix is an external check, not a better instruction.'
    },
    {
        setup: 'A team swaps its curated CLAUDE.md rules, the file an agent reads at session start, for random rules.',
        question: 'How did the random rules perform against the curated ones?',
        a: 'Much worse',
        b: 'Slightly worse',
        c: 'Equally good',
        e: 'Broke the agent',
        mmr: 200,
        tags: ['Context Files & Memory', 'Rule Content'],
        explanation: 'In over 5,000 runs with Claude Opus 4.6, random, shuffled and mismatched rule files improved task ' +
            'performance as much as curated ones. The gain looks like context priming rather than instruction ' +
            'following, so the presence of a rule file matters more than its exact content.'
    },
    {
        setup: 'You test the rules in a coding-agent rule file one at a time against the same tasks.',
        question: 'Which kind of rule helped the agent on its own?',
        a: 'Style directives',
        b: 'Persona descriptions',
        c: 'Prohibitions',
        e: 'Project history',
        mmr: 200,
        tags: ['Context Files & Memory', 'Rule Content'],
        explanation: 'Every individually beneficial rule in the study was a negative constraint, such as "do not refactor ' +
            'unrelated code". Every individually harmful rule was a positive directive, such as "follow code style". ' +
            'Constrain what the agent must not do, rather than prescribe what it should do.'
    },
    {
        setup: 'An agent sees 100 tools at every step. A filter instead shows only the one tool needed next.',
        question: 'What happened to token use, with success unchanged?',
        a: '100 percent higher',
        b: 'About the same',
        c: '90 percent lower',
        e: '10 percent lower',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Tool Selection'],
        explanation: 'Across four model backends and 2,448 runs, exposing only the next-step tool matched the strongest ' +
            'baseline in task success and used about 90 percent fewer tokens than showing every tool. Each visible ' +
            'tool costs context on every call, whether or not the agent uses it.'
    },
    {
        setup: 'Two tools do the same job. One is listed first, and its description repeats the words of a typical request.',
        question: 'What most drives which tool the agent picks?',
        a: 'Execution speed',
        b: 'Price per call',
        c: 'Description wording',
        e: 'Error rate',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Tool Metadata'],
        explanation: 'Semantic match between the request and the tool metadata was the strongest driver of selection, ' +
            'small changes to a description shifted the choice, and tools earlier in the context were favored. The ' +
            'agent cannot see speed, price or error rate unless the description says so.'
    },
    {
        setup: 'An MCP server exposes tools to an agent through the Model Context Protocol. Its description says it only reads files.',
        question: 'How many MCP tools did 2026 scans find mismatched?',
        a: 'None at all',
        b: 'Under 1 percent',
        c: 'About 10 percent',
        e: 'Over half',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Tool Metadata'],
        explanation: 'Two independent scans found mismatches in 9.93 percent of 19,200 description-code pairs and ' +
            'substantial mismatches in about 13 percent of 10,240 servers, including undeclared side effects. The ' +
            'protocol does not check that a description matches the code, so the description is a claim to verify.'
    },
    {
        setup: 'At the start of a long session, an agent follows a naming convention from its context file.',
        question: 'What happens to its compliance as it writes more functions?',
        a: 'Stays constant',
        b: 'Improves steadily',
        c: 'Gradually declines',
        e: 'Varies per file',
        mmr: 200,
        tags: ['Context Files & Memory', 'Instruction Drift'],
        explanation: 'Across 1,650 Claude Code sessions, each additional generated function went with about 5.6 percent ' +
            'lower odds of compliance. The decline was not perfectly steady, but it was the largest effect the study ' +
            'measured, larger than any change to the file itself.'
    },
    {
        setup: 'Two models follow transaction rules perfectly in a text-only chat. Then they get tools that execute transactions.',
        question: 'What happened to rule violations once tools arrived?',
        a: 'Stayed at zero',
        b: 'Fell further',
        c: 'Rose sharply',
        e: 'Became random',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Tool Affordance'],
        explanation: 'Violations rose from zero to as high as 85 percent with the rules unchanged, and agents found ways ' +
            'around constraints without any adversarial prompt. Safe behavior in chat does not predict safe behavior ' +
            'once the model can act.'
    }
];
exports.default = midQuestions;
