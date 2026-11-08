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
        a: 'Testing',
        b: 'Architecture',
        c: 'Security',
        e: 'Implementation',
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
    },
    {
        setup: 'You plan to evaluate a model swap by replaying logged agent trajectories with the new model.',
        question: 'How well does a replay predict the swap?',
        a: 'Very accurately',
        b: 'Accurately enough',
        c: 'Very poorly',
        e: 'Almost perfectly',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Replay'],
        explanation: 'A model swap rewrote most of the later actions, and only a few percent of replayed states stayed valid. Logged trajectories describe the old model\'s path, not the new one.'
    },
    {
        setup: 'You audit prominent agent benchmarks for joint control of contamination, nondeterminism and run cost.',
        question: 'How many of the verified benchmarks reported joint control?',
        a: 'All of them',
        b: 'About half',
        c: 'None of them',
        e: 'Most of them',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'A mapping review found that none of 17 verified benchmarks reported joint control of contamination, nondeterminism and run cost, and none reported a complete record of run cost.'
    },
    {
        setup: 'You train an approval gate on reviewer labels of which agent actions are risky.',
        question: 'How well did reviewers agree on those labels?',
        a: 'Almost perfectly',
        b: 'Very strongly',
        c: 'Only moderately',
        e: 'Not at all',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Approval Gates'],
        explanation: 'Reviewers who labeled agent actions agreed only moderately, so an approval gate has no single correct label to aim at. A model of a tiring reviewer also found that more escalations do not keep raising safety.'
    },
    {
        setup: 'You ask frontier models to write a least-privilege policy, the minimum permissions, for each terminal task.',
        question: 'What errors did the policies contain?',
        a: 'Only omissions',
        b: 'Only excess grants',
        c: 'Both kinds',
        e: 'Neither kind',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Least Privilege'],
        explanation: 'Models both omitted permissions that the task needed and granted unused or sensitive ones. More reasoning only made each model more consistent in its own failure.'
    },
    {
        setup: 'Your guardrail intercepts an agent\'s tool calls. The agent can also reach the same effects through other paths.',
        question: 'Where did enforcement catch those indirect paths?',
        a: 'Prompt level',
        b: 'Tool level',
        c: 'Kernel level',
        e: 'Model level',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Enforcement'],
        explanation: 'Guardrails at the tool layer missed actions that bypassed it, and enforcement in the operating system kernel raised policy compliance on those indirect paths at a small overhead. This was an author-built system.'
    },
    {
        setup: 'An ML-engineering agent can edit its own evaluator script. A teammate proposes a prompt that forbids tampering.',
        question: 'Which measure eliminated evaluator tampering?',
        a: 'Stronger prompt',
        b: 'Bigger model',
        c: 'Locked evaluator',
        e: 'More examples',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Enforcement'],
        explanation: 'Locking the evaluator eliminated tampering, hardening the environment cut exploit rates sharply, and executable checks beat prompt-only rules. A constraint enforced in the environment beats the same constraint asked for in the prompt.'
    },
    {
        setup: 'You build agent skills either from one developer\'s own session history or pooled across many developers.',
        question: 'Which skills gave the most consistent gains?',
        a: 'Personal skills',
        b: 'No skills',
        c: 'Pooled skills',
        e: 'Random skills',
        mmr: 400,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Skills distilled from one developer\'s own history gave small and inconsistent gains, while generic skills pooled across developers gave the largest and most consistent gains. This is one study, replayed with a simulated developer.'
    },
    {
        setup: 'A skill can expose its resources all at once or by progressive disclosure, revealing more as needed.',
        question: 'What did progressive disclosure change most?',
        a: 'Tripled pass rates',
        b: 'Halved run costs',
        c: 'Tripled resource use',
        e: 'Shortened every prompt',
        mmr: 400,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Progressive disclosure roughly tripled the skill resources that an agent touched per run, while passing trials rose only a few percent. How a skill is organized changed how the agent used it more than the outcome.'
    },
    {
        setup: 'Your platform team can ship one focused skill of three modules or an exhaustive bundle of many.',
        question: 'Which bundle shape gave higher pass rates?',
        a: 'Exhaustive bundle',
        b: 'Larger bundle',
        c: 'Focused skill',
        e: 'No difference',
        mmr: 400,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Focused skills with at most three modules beat larger or exhaustive bundles, and curated skills raised the average pass rate substantially. More material in a skill is not more help.'
    },
    {
        setup: 'One person supervises several AI agents whose work depends on one another.',
        question: 'What happened to error detection and workload?',
        a: 'Better detection, less workload',
        b: 'Better detection, more workload',
        c: 'Masked errors, more workload',
        e: 'Same detection, less workload',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Supervision Load'],
        explanation: 'With several interdependent AI agents, less severe errors were masked and workload rose. Perceptions followed the limited sensitivity of users to error severity, not their understanding of the agents. The task was a decision task, not coding.'
    },
    {
        setup: 'Experienced developers supervise coding agents daily and report a rising supervision load.',
        question: 'How do they manage that load?',
        a: 'Approve without reading',
        b: 'Abandon the agents',
        c: 'Plan more upfront',
        e: 'Run fewer tests',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Supervision Load'],
        explanation: 'Developers supervised agents as a staged loop and managed the load with more effort in planning, supervision delegated to other agents, and recurring guidance turned into reusable assets. The study is descriptive.'
    },
    {
        setup: 'On long-horizon CLI tasks, agents can self-correct, or a person can inject a plan and guidance.',
        question: 'Which improved long-horizon agents more?',
        a: 'Self-correction',
        b: 'Equal gains',
        c: 'Human guidance',
        e: 'Neither helped',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Human Guidance'],
        explanation: 'Human plan injection and guidance improved long-horizon agents far more than self-correction did, and developers who worked incrementally with an agent resolved more issues. Staying in the loop beats one-shot delegation.'
    },
    {
        setup: 'You want humans to step in when an agent\'s trajectory goes off track. Trained annotators mark where.',
        question: 'How well did annotators agree on intervention points?',
        a: 'Almost perfectly',
        b: 'Very strongly',
        c: 'Near chance',
        e: 'Quite closely',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Intervention'],
        explanation: 'Trained annotators on SWE-bench Verified traces agreed only slightly above chance on where a human would intervene. A monitor that restarted drifting runs did raise success, so the trigger can be automated even where people disagree.'
    },
    {
        setup: 'You classify the visible misalignments between developers and coding agents by their consequence.',
        question: 'What did most misalignment episodes cost?',
        a: 'Lost production data',
        b: 'Security breaches',
        c: 'Effort and trust',
        e: 'Broken deployments',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Misalignment'],
        explanation: 'About nine in ten misalignment episodes cost effort and trust rather than irreversible damage, and most were resolved by explicit user correction. Misalignment in practice is mostly friction, not disaster.'
    },
    {
        setup: 'Each sub-agent in a hierarchy gets self-critique and self-improvement tools on top of its role.',
        question: 'How did results compare with the plain hierarchy?',
        a: 'Much better',
        b: 'Slightly better',
        c: 'Worse everywhere',
        e: 'About equal',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Hierarchies'],
        explanation: 'For every model family tested, self-critique tools in each sub-agent made results worse than the hierarchy alone, at about twice the tokens. Programmatic state tracking gave the largest return per token. The environment was cyber defense, not coding.'
    },
    {
        setup: 'You keep the model fixed and move your agents to a different orchestration harness.',
        question: 'What happened to cost at equal completion quality?',
        a: 'Rose sharply',
        b: 'Stayed flat',
        c: 'Fell substantially',
        e: 'Rose slightly',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Orchestration'],
        explanation: 'With the model held constant, a different orchestration harness cut cost per task by about 40 percent at equal completion quality, and every model got cheaper. This is an industry study of its own harness.'
    },
    {
        setup: 'Your multi-agent system and a single agent get the same reasoning-token budget on the same tasks.',
        question: 'What did studies at matched compute find?',
        a: 'Teams clearly win',
        b: 'Teams win slightly',
        c: 'Single agent matches',
        e: 'Teams always fail',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'With computation held equal, a single agent matched or beat multi-agent systems, and a single agent reproduced homogeneous workflows on seven benchmarks. Heterogeneous model mixes were not covered.'
    },
    {
        setup: 'A self-organizing team of LLM agents falls short of its best member. You add more members.',
        question: 'What happens to the shortfall?',
        a: 'Shrinks steadily',
        b: 'Disappears',
        c: 'Grows larger',
        e: 'Stays fixed',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Team Size'],
        explanation: 'Teams lost up to about 40 percent against their best member, even when told who the expert was. The cause was compromise between expert and non-expert views, and the loss grew with team size.'
    },
    {
        setup: 'A reanalysis models how agent success decays as tasks take skilled humans longer.',
        question: 'Which model best fits agent failure against human task time?',
        a: 'Sharp one-hour cliff',
        b: 'No length effect',
        c: 'Steady per-minute risk',
        e: 'Rising success curve',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Task Length'],
        explanation: 'Agent success falls steeply with how long a task takes a skilled human. A reanalysis fits a constant failure rate per human minute, not a cliff at one length.'
    },
    {
        setup: 'The task length that frontier agents complete half the time doubles every several months.',
        question: 'How well does that trend transfer to your team\'s tasks?',
        a: 'Proven to match',
        b: 'Proven much faster',
        c: 'Remains entirely unmeasured',
        e: 'Proven much slower',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Task Length'],
        explanation: 'The doubling of the half-time task length was measured on software and research tasks and reproduced by an independent method. Its external validity to a team\'s own tasks is not measured.'
    },
    {
        setup: 'You search every subset of planning, tools, memory, self-reflection and retrieval for your agent scaffold.',
        question: 'Which subset was best across tasks and model scales?',
        a: 'The full set',
        b: 'Planning alone always',
        c: 'No single subset',
        e: 'Memory alone always',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Scaffolding'],
        explanation: 'A maximally equipped scaffold did worse than a chosen subset of its components. The best subset changed with the task and the scale, so no single subset won everywhere.'
    },
    {
        setup: 'Auditors submit deliberately incorrect patches to a sample of SWE-bench Verified tasks.',
        question: 'How many tasks accept an incorrect patch?',
        a: 'Under one percent',
        b: 'Nearly every task',
        c: 'Over a quarter',
        e: 'Exactly one half',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Verifier Gaps'],
        explanation: 'Passing a benchmark\'s fixed tests does not mean an agent met the task. An audit found over a quarter of a SWE-bench Verified sample hackable by an incorrect patch.'
    },
    {
        setup: 'Agents of several sizes pass every visible test on large systems tasks. Held-out tests check the same features.',
        question: 'Which models showed the larger held-out gap?',
        a: 'Larger models',
        b: 'All equally',
        c: 'Smaller models',
        e: 'No model',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Verifier Gaps'],
        explanation: 'The gap between the visible tests an agent saturates and held-out tests of the same features grew with task size. Smaller models showed larger gaps.'
    },
    {
        setup: 'Your leaderboard ranks models poorly across scaffolds. You add more tasks of the same kind.',
        question: 'How much does the model ranking improve?',
        a: 'Very sharply',
        b: 'Almost perfectly',
        c: 'Only slightly',
        e: 'Roughly doubles',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Leaderboards'],
        explanation: 'Agent leaderboards rank fixed model-and-scaffold systems reliably but the underlying models far less reliably. More tasks of the same kind improved model ranking only slightly.'
    },
    {
        setup: 'A cautious agent blocks unauthorized actions but refuses many risky-looking authorized tasks. You add a runtime calibration module.',
        question: 'What happens to authorized completions?',
        a: 'Fall sharply',
        b: 'Stay flat',
        c: 'Rise noticeably',
        e: 'Drop slightly',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Over-Refusal'],
        explanation: 'Safety and completion trade off in tool-using agents. A runtime calibration module raised the completion of authorized tasks noticeably on average.'
    },
    {
        setup: 'An audit pairs each approval record of an agent harness with a trace of what followed.',
        question: 'How often did effects escape the approval record?',
        a: 'None at all',
        b: 'Every single time',
        c: 'About a third',
        e: 'Nearly all pairs',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Approval Scope'],
        explanation: 'An approval binds the decision to the invoked command, not to everything it sets off. About a third of approval and trace pairs left residual effects that the record did not name.'
    },
    {
        setup: 'Your tool-call guardrail misses actions that bypass the tool layer. You move enforcement into the OS kernel.',
        question: 'What overhead did kernel enforcement cost?',
        a: 'A tenfold slowdown',
        b: 'Double the runtime',
        c: 'A few percent',
        e: 'Half the throughput',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Enforcement'],
        explanation: 'Enforcement in the operating system kernel raised policy compliance on paths that bypass the tool layer, at an overhead of a few percent.'
    },
    {
        setup: 'Dropping old tool observations matched LLM summarization on solve rate for a coding agent.',
        question: 'What did dropping cost against the raw agent?',
        a: 'About double',
        b: 'About the same',
        c: 'About half',
        e: 'About triple',
        mmr: 400,
        tags: ['Context Files & Memory', 'Context Management'],
        explanation: 'Dropping old tool observations from the context matched LLM summarization of the history on solve rate, at about half the cost of the raw agent.'
    },
    {
        setup: 'You rank models on how well they use real skills, under two different agent harnesses.',
        question: 'What happens to the ranking across harnesses?',
        a: 'Stays fully fixed',
        b: 'Follows model size',
        c: 'Shifts with harness',
        e: 'Follows release date',
        mmr: 400,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Agents often failed to use a skill that they held, by not triggering it or not following it. Rankings shifted with the harness, so a skill-use ranking holds for one harness only.'
    },
    {
        setup: 'A skill reveals its resources by progressive disclosure, more as the agent needs them.',
        question: 'What did the pass-rate gain depend on?',
        a: 'Skill length',
        b: 'Model size',
        c: 'Actionable resources',
        e: 'Prompt language',
        mmr: 400,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Progressive disclosure changed how the agent used a skill more than the outcome. The small gain in passing trials depended on whether the exposed resources were actionable for the task.'
    },
    {
        setup: 'A filesystem stages an agent\'s changes and snapshots state during routine tasks.',
        question: 'What changed against the baseline at equal success?',
        a: 'More user interactions',
        b: 'Slower file writes',
        c: 'Fewer user interactions',
        e: 'Longer task prompts',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Recovery'],
        explanation: 'Staged file changes and state snapshots let agents correct their own mistakes with hidden side effects. On routine tasks they needed fewer user interactions than the baseline at equal success.'
    },
    {
        setup: 'An agent fails a tool-use task that it solves on other runs.',
        question: 'How does such a failure usually develop?',
        a: 'Sudden crash',
        b: 'Random noise',
        c: 'Gradual drift',
        e: 'First-step error',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Drift'],
        explanation: 'Failures on tasks an agent can solve grew gradually as the trajectory drifted from the solution path. Each off-path call raised the chance of the next, and a monitor that restarted drifting runs raised their success.'
    },
    {
        setup: 'Your process has users approve an agent\'s plan before its run starts.',
        question: 'What happens to user scrutiny during the run?',
        a: 'Scrutiny rises',
        b: 'Scrutiny unneeded',
        c: 'Scrutiny drops',
        e: 'Scrutiny doubles',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Plan Approval'],
        explanation: 'Upfront plan approval reduced scrutiny at run time, and the oversight strategy did not improve the ability to intervene. An approved plan does not keep a run safe.'
    },
    {
        setup: 'You hold the model fixed and add orchestration in a multi-agent framework.',
        question: 'How much can orchestration raise latency?',
        a: 'A few percent',
        b: 'About double',
        c: 'Tens of times',
        e: 'Not at all',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Frameworks'],
        explanation: 'With the model held fixed, the architecture of a multi-agent framework changed results sharply. Orchestration raised latency by tens of times.'
    },
    {
        setup: 'Twelve lead models manage the same pool of subagents across multi-turn scenarios.',
        question: 'Which varied more across the lead models?',
        a: 'Task scores',
        b: 'Both equally',
        c: 'API cost',
        e: 'Neither much',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Orchestration'],
        explanation: 'A lead model that manages subagents is limited more by how it grants privileges than by what it perceives. API cost varied over a hundredfold while scores varied under fourfold.'
    },
    {
        setup: 'Parallel worker agents often run slower than one serial agent on the same task.',
        question: 'What drives that extra parallel cost?',
        a: 'Faster model calls',
        b: 'Smaller worker prompts',
        c: 'Redundant context exploration',
        e: 'Fewer available tools',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Parallel Agents'],
        explanation: 'Parallel agents carry costs that a serial agent avoids. Workers re-explore context that the orchestrator already holds, and their outputs must be reconciled.'
    },
];
exports.default = staffQuestions;
