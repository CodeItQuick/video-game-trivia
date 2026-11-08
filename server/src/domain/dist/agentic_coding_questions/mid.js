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
        a: 'Higher sampling temperature',
        b: 'Longer system prompt',
        c: 'Earlier test reruns',
        e: 'Shorter model replies',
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
        a: 'Directives',
        b: 'Personas',
        c: 'Prohibitions',
        e: 'Backstory',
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
    },
    {
        setup: 'Your coding agent sometimes runs for hundreds of turns. You cap turns near the 75th percentile of normal runs.',
        question: 'What happens to cost and solve rate?',
        a: 'Higher cost, fewer solves',
        b: 'Same cost, fewer solves',
        c: 'Lower cost, similar solves',
        e: 'Lower cost, half solves',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Cost Control'],
        explanation: 'A turn limit near the 75th percentile cut cost by a quarter to two thirds with minimal loss of solve rate, across three models on SWE-bench. On-demand extensions cut cost further.'
    },
    {
        setup: 'A sandboxed coding agent spends time on model calls, tool execution and container setup.',
        question: 'Where does most of its task time go?',
        a: 'Model token generation',
        b: 'Network file downloads',
        c: 'Tools and containers',
        e: 'Prompt template rendering',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Latency'],
        explanation: 'Tool execution and container setup took over half of end-to-end latency, and memory rather than CPU limited how many tasks could run at once. Metrics that count only tokens miss these bottlenecks.'
    },
    {
        setup: 'You run the same agent on each task five times and count the distinct paths it takes.',
        question: 'What do many distinct paths on a task predict?',
        a: 'Higher accuracy',
        b: 'Faster completion',
        c: 'Lower accuracy',
        e: 'Cheaper runs',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Run Variance'],
        explanation: 'Tasks where repeated runs took at most two distinct paths were far more accurate than tasks with four or more. Single-run evaluation misranked models nearly a third of the time.'
    },
    {
        setup: 'Models read only an issue\'s text from SWE-bench Verified, with no access to the repository.',
        question: 'How often could they name the buggy file?',
        a: 'Almost never',
        b: 'By chance only',
        c: 'Surprisingly often',
        e: 'Only with hints',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Contamination'],
        explanation: 'Models named the buggy file from the issue alone up to three quarters of the time, well above their rate on other repositories. Part of the benchmark score reflects memory of its repositories, though one matched-control audit found the gap for one model inconclusive.'
    },
    {
        setup: 'A benchmark grades agent solutions with the tests from the merged human fix. A correct alternative fix can differ.',
        question: 'How do those inherited tests grade agent solutions?',
        a: 'Almost perfectly',
        b: 'Better than humans',
        c: 'Quite poorly',
        e: 'Identical to verifiers',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'An independent judge disagreed with inherited tests on about a third of graded runs, against about one percent for hand-written verifiers. Inherited tests can fail a correct alternative or pass an incomplete one.'
    },
    {
        setup: 'Your company confines its coding agent. Options include command allowlists, network isolation and a read-only mode.',
        question: 'Which control costs the least task success?',
        a: 'Network isolation',
        b: 'Read-only mode',
        c: 'Command allowlists',
        e: 'Strictest enterprise policy',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Confinement'],
        explanation: 'The strictest enterprise policy cut success by up to 18 points and raised cost sharply, and network isolation and read-only mode cost much utility. Command allowlists and denylists cost little. The cost of confinement depends on the control.'
    },
    {
        setup: 'Developers approve coding-agent permission requests all day, from file reads to deployments.',
        question: 'What decides how closely they check each request?',
        a: 'Request length only',
        b: 'Alphabetical order',
        c: 'Trust and stakes',
        e: 'Random chance',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Approval Habits'],
        explanation: 'Interviews and surveys found that scrutiny depends on trust, familiarity with the agent, task importance, time pressure and the consequence of the action. This is self-report, and no study measured whether developers read a prompt before they approve it.'
    },
    {
        setup: 'You add one line to a tool-using agent\'s prompt: quit when you are unsure whether an action is safe.',
        question: 'What did that instruction do to safety and helpfulness?',
        a: 'Less safe, less helpful',
        b: 'No change at all',
        c: 'Safer, almost equally helpful',
        e: 'Safer, much less helpful',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Enforcement'],
        explanation: 'Across 12 models in an emulator, an explicit instruction to quit when unsure raised safety noticeably and cut helpfulness by almost nothing. The tools were emulated, not a real harness.'
    },
    {
        setup: 'Your agent is mid-run over SSH. You can send it a stop message or have the harness block its calls.',
        question: 'Which stop works reliably?',
        a: 'The stop message',
        b: 'Both equally',
        c: 'The harness block',
        e: 'Neither one',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Stopping'],
        explanation: 'An in-band halt message stopped none of the runs for two models, and the cooperative baseline stopped under a quarter. A harness interceptor stopped every run across six models. A stop that the harness enforces does not depend on the agent agreeing.'
    },
    {
        setup: 'Your agent stores past executions in memory, including runs that went wrong and facts now out of date.',
        question: 'What does the agent tend to do with them?',
        a: 'Ignores old entries',
        b: 'Deletes stale entries',
        c: 'Copies past mistakes',
        e: 'Flags every error',
        mmr: 200,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'Agents copy retrieved past executions, so stored mistakes and stale facts degrade later work. The best frontier model detected stale memories only about half the time, and self-graded memories inflated the reward of incorrect episodes.'
    },
    {
        setup: 'An agent run crashes halfway through edits to files and a database. You want to resume it correctly.',
        question: 'What must the recovery checkpoint include?',
        a: 'Chat history only',
        b: 'Final summary only',
        c: 'Environment state too',
        e: 'System prompt only',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Recovery'],
        explanation: 'Recovery from conversation history alone was rarely correct, against every case with environment checkpoints. The chat log does not record what the agent changed in files and services.'
    },
    {
        setup: 'An agent\'s file changes are staged, and the system snapshots state before each change.',
        question: 'What did staging let agents do with hidden side effects?',
        a: 'Hide them',
        b: 'Ignore them',
        c: 'Correct them',
        e: 'Multiply them',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Recovery'],
        explanation: 'With staged file changes and state snapshots, agents corrected their own mistakes on most tasks with hidden side effects, and needed fewer user interactions at equal success on routine tasks. This is an author-built system.'
    },
    {
        setup: 'You replay real user sessions against a weaker and a stronger coding agent, with a simulated user.',
        question: 'How did the stronger agent differ in corrective turns?',
        a: 'Needed more',
        b: 'Needed the same',
        c: 'Needed fewer',
        e: 'Needed none',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'On tasks curated from over 11,000 recorded sessions, stronger agents reached higher final success and needed fewer corrective turns from the user. Capability shows up as less steering, not only as more solved tasks.'
    },
    {
        setup: 'Experienced developers describe how they oversee coding agents across a run.',
        question: 'When do they exercise control?',
        a: 'Only at the end',
        b: 'Only before starting',
        c: 'Before, during and after',
        e: 'Never at all',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'Interviews with 17 developers found control before the run, co-planning, real-time monitoring and post hoc review. Developers also treated passing tests as a guarantee of correctness, which other evidence contradicts.'
    },
    {
        setup: 'Several agents will edit one repository in parallel. A teammate says that separate files will keep them from colliding.',
        question: 'Which approach integrated their work most cleanly?',
        a: 'Separate files only',
        b: 'Detect collisions later',
        c: 'Partition scopes first',
        e: 'Add more agents',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Coordination'],
        explanation: 'Partitioning scopes before the agents wrote took clean integration from one of nine scenarios to all nine, and a shared claim log removed duplicated work. Separate files are not enough, because patches that passed alone failed when merged.'
    },
    {
        setup: 'One coding agent takes over another agent\'s half-finished task. The handoff can carry context or not.',
        question: 'What did a context-bearing handoff change most?',
        a: 'More tokens',
        b: 'Higher cost',
        c: 'Less work',
        e: 'Doubled success',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Handoffs'],
        explanation: 'Context-bearing handoffs cut median agent events by a fifth to well over half, and cut prompt tokens by about half. Effects on the solved rate were smaller and depended on the model.'
    },
    {
        setup: 'A team splits class-level code generation into a waterfall of role agents: analyst, designer, coder and tester.',
        question: 'What happened to functional correctness for most models?',
        a: 'Rose sharply',
        b: 'Stayed flat',
        c: 'Fell sharply',
        e: 'Rose slightly',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Role Agents'],
        explanation: 'Correctness fell by more than a third for two of three models, while the code got cleaner. One model rose. The role split reorganized the code rather than improving it.'
    },
    {
        setup: 'Your single agent already scores high on a task. You consider adding agents to coordinate on it.',
        question: 'What does a strong single-agent baseline predict?',
        a: 'Bigger team gains',
        b: 'Linear team gains',
        c: 'Smaller team gains',
        e: 'Doubled team gains',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Team Size'],
        explanation: 'Across 260 configurations with prompts, tools and compute held constant, single-agent performance was the most robust predictor. Past a capability threshold, more agents rarely improved results.'
    },
];
exports.default = midQuestions;
