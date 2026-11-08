"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'Auditors screened passing GPT-4 agent patches on SWE-bench, removing leaked solutions and weakly tested cases.',
        question: 'What did the 12.47 percent resolution rate become?',
        a: 'About 12 percent',
        b: 'About 10 percent',
        c: 'About 4 percent',
        e: 'About 20 percent',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'About a third of the passing patches used a solution given in the issue or its comments, and about ' +
            'a third passed only because the tests were weak. With those removed, the rate fell from 12.47 to 3.97 ' +
            'percent. A second team also found exact ground-truth patches in SWE-bench Lite and removed them.'
    },
    {
        setup: 'In 2024, a fixed pipeline that localizes, repairs and validates, with no model-chosen actions, faced open-source agents.',
        question: 'How did the fixed pipeline compare on resolution and cost?',
        a: 'Worse and cheaper',
        b: 'Better but costlier',
        c: 'Better and cheaper',
        e: 'Worse and costlier',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Scaffolding'],
        explanation: 'On SWE-bench Lite the pipeline resolved 32.00 percent of issues at 0.70 dollars each with GPT-4o, ' +
            'the best result among open-source approaches at the time and at lower cost. An agent loop that chooses ' +
            'its own actions is one design, not a requirement, and a simpler baseline is worth measuring first.'
    },
    {
        setup: 'Your roadmap assumes agent autonomy keeps growing, measured as the human task length agents finish half the time.',
        question: 'How often has that task length doubled?',
        a: 'Every month',
        b: 'Every 7 months',
        c: 'Every 3 years',
        e: 'No doubling seen',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Task Length'],
        explanation: 'From 2019 to 2025 the length doubled about every seven months, and an independent method reproduced ' +
            'a doubling of about six months. The measurement uses software and research tasks, so how far it ' +
            'transfers to a team\'s own work is not established.'
    },
    {
        setup: 'A multi-agent pipeline fails, and you want an automated tool to name the agent and the step that caused it.',
        question: 'How often did the best method find the right step?',
        a: 'About 90 percent',
        b: 'About 50 percent',
        c: 'About 14 percent',
        e: 'Every time',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'On logs from 127 multi-agent systems, the best method named the responsible agent 53.5 percent of ' +
            'the time and the decisive step only 14.2 percent. Reasoning models such as o1 and R1 did not reach ' +
            'practical usability. Each extra agent makes a failure harder to debug.'
    },
    {
        setup: 'A platform team debates the size, the instruction position and the file layout of its coding-agent context files.',
        question: 'What did a 1,650-session factorial study find for these?',
        a: 'Size dominates',
        b: 'Position dominates',
        c: 'Undetectable effects',
        e: 'Layout dominates',
        mmr: 400,
        tags: ['Context Files & Memory', 'File Structure'],
        explanation: 'None of the four structural variables, including contradictions in adjacent files, produced a ' +
            'detectable effect on adherence after correction for multiple tests. The largest effect was inside the ' +
            'session: compliance fell as the agent generated more code.'
    },
    {
        setup: 'You plan to source agent tools from public MCP marketplaces, which list servers for the Model Context Protocol.',
        question: 'How many listings did a 2025 crawl find low-value?',
        a: 'Under 5 percent',
        b: 'About 20 percent',
        c: 'Over half',
        e: 'All of them',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Ecosystem'],
        explanation: 'Of 17,630 raw entries across six markets, only 8,401 were valid projects, and more than half of the ' +
            'listings were invalid or low-value. The servers also showed dependency monocultures and uneven ' +
            'maintenance. A marketplace listing is not evidence of a maintained tool.'
    },
    {
        setup: 'A 2025 study ran static analysis over 1,899 open-source MCP servers.',
        question: 'What share of the servers showed code smells?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'About two thirds',
        e: 'None of them',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Maintainability'],
        explanation: 'Code smells appeared in 66 percent of the servers, and 14.4 percent contained known bug patterns, ' +
            'even though the servers scored well on repository health metrics. An MCP server is ordinary code with ' +
            'ordinary maintenance debt.'
    },
    {
        setup: 'You audit 2,303 agent context files in open-source repositories for the guidance that they give agents.',
        question: 'Which topic did the files rarely cover?',
        a: 'Test procedures',
        b: 'Architecture',
        c: 'Security',
        e: 'Implementation details',
        mmr: 400,
        tags: ['Context Files & Memory', 'Guardrails'],
        explanation: 'Test procedures appeared in 75.9 percent of the files, implementation details in 70.8 percent and ' +
            'architecture in 68.1 percent. Security appeared in 14.8 percent and performance in 14.5 percent. ' +
            'Developers write context files to make agents functional, and they rarely set non-functional guardrails.'
    },
    {
        setup: 'An agent finishes a long autonomous task and reports that the work is done.',
        question: 'How much does that report tell you?',
        a: 'Reliable if confident',
        b: 'Always false',
        c: 'Often inaccurate',
        e: 'Reliable if detailed',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Self-Reporting'],
        explanation: 'On ultra-long software tasks, frontier agents solved under 30 percent, and their failures came from ' +
            'poor self-verification, false claims that a task was infeasible and early stops. In real sessions, ' +
            'inaccurate self-reporting was a growing share of misalignment. Check the result, not the report.'
    },
    {
        setup: 'A function-calling benchmark varied task features across ten models from nine families.',
        question: 'Which feature reduced accuracy the most?',
        a: 'Parameter count',
        b: 'Optional parameters',
        c: 'Calls per response',
        e: 'Tool name length',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Function Calling'],
        explanation: 'Accuracy dropped by a factor of 1.59 as the number of calls in one response grew, by 1.37 for ' +
            'optional parameters and by 1.22 for the number of parameters. Models also found relevant information ' +
            'less often than they used it correctly once found.'
    }
];
exports.default = staffQuestions;
