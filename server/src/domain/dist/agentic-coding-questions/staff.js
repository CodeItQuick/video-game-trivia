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
        c: 'Matched and cheaper',
        e: 'Worse and costlier',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Scaffolding'],
        explanation: 'On SWE-bench Lite the pipeline resolved 32.00 percent of issues at 0.70 dollars each with GPT-4o, ' +
            'which matched or beat the open-source agents of the time at lower cost. An agent loop that chooses ' +
            'its own actions is one design, not a requirement, and a simpler baseline is worth measuring first.'
    },
    {
        setup: 'Your roadmap assumes agent autonomy keeps growing, measured as the human task length agents finish half the time.',
        question: 'How often has that task length doubled?',
        a: 'Every month',
        b: 'Every 3 years',
        c: 'Every 7 months',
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
        explanation: 'Reviewers who labeled agent actions agreed only moderately, so an approval gate has no single correct label to aim at.'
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
        explanation: 'Trained annotators on SWE-bench Verified traces agreed only slightly above chance on where a human would intervene. A monitor that restarted drifting runs at mid-trajectory still raised their success.'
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
    {
        setup: 'MCP servers expose tools to agents. You size that ecosystem by counting marketplace listings.',
        question: 'What does a raw listing count do?',
        a: 'Understates it',
        b: 'Matches it',
        c: 'Overstates it',
        e: 'Halves it',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Ecosystem'],
        explanation: 'More than half of the projects listed in MCP marketplaces were invalid or low-value. A raw count of listings overstates the usable ecosystem.'
    },
    {
        setup: 'You compare successful and failed agent trajectories with task difficulty controlled. Early context gathering went with success.',
        question: 'Which other habit went with success?',
        a: 'Fewer tool calls',
        b: 'Larger first edits',
        c: 'Investing in validation',
        e: 'Skipping the tests',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Trajectories'],
        explanation: 'Agents that gather context before their first edit and invest in validation succeed more often. These strategies belong to the agent rather than adapting to the task.'
    },
    {
        format: 'standard',
        setup: 'In a 2025 trial, a coding agent completed 75 percent of your tickets. Each ticket takes a skilled developer less than one hour. Next, you want the agent to build a feature that takes a skilled developer eight hours. The feature needs many different changes. The agent works alone in one run, with no time limit.',
        question: 'What chance of success do you plan for?',
        a: 'About the same chance, because the agent and the code are the same',
        b: 'About the same chance, because the run has no time limit',
        c: 'A much lower chance, because the work takes a person much longer',
        e: 'A slightly lower chance, because an agent works faster than a person',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Task Length'],
        explanation: 'The success of an agent falls steeply with the time that a task takes a skilled person. In a test on 189 ' +
            'timed tasks, 2025 agents completed 70 to 80 percent of the tasks under one hour, and under 20 percent of ' +
            'the tasks over four hours. Your trial has only short tickets, so its 75 percent does not hold for eight ' +
            'hours of work. The same agent and the same code do not change that, because the length of the task is ' +
            'the difference. The study measured other tasks than yours, and newer agents can do longer work. So the ' +
            'low chance for this feature is our conclusion and not a measured result. Before you trust a success ' +
            'rate, compare the length of the tested tasks with the length of the next task.',
        intent: {
            learningObjective: 'Predict that an agent that completes most short tasks fails on most tasks that take a skilled person many hours.',
            assessmentType: 'prediction',
            intendedAudience: 'a staff engineer',
            requiredKnowledge: ['what a coding agent is'],
            essentialContext: ['the agent completed 75 percent of the short tickets', 'the feature takes a skilled developer eight hours and needs many different changes', 'the agent works alone in one run with no time limit'],
            misconceptionTested: 'a success rate on short tasks also holds for a long task',
            evidenceClaimIds: ['agentic_coding-10'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'The success rate of an agent belongs to the agent and the code, and not to the task.',
                    whyPlausible: 'The trial used the real code of the team, so it looks like the best forecast.',
                    whyIncorrect: 'The trial had only tasks under one hour, and success falls steeply when the task takes a person longer.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'An agent fails on long work only because its time ends.',
                    whyPlausible: 'A run that stops at a limit does leave the work incomplete.',
                    whyIncorrect: 'The limit is not the difference. The agents completed under 20 percent of the tasks over four hours.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'Work that is long for a person is short for a fast agent, so its success falls only a little.',
                    whyPlausible: 'An agent does write code faster than a person, and a small loss looks careful.',
                    whyIncorrect: 'The measured fall is steep: from 70 to 80 percent under one hour to under 20 percent over four hours.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'An audit of SWE-bench Lite finds issue texts that contain the exact ground-truth patch.',
        question: 'What do such tasks do to reported resolution?',
        a: 'Deflate it',
        b: 'Stabilize it',
        c: 'Inflate it',
        e: 'Randomize it',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'Part of a reported SWE-bench resolution rate is not real. Leaked solutions and weakly tested cases inflate it, and removing them cut one agent\'s rate to about a third.'
    },
    {
        setup: 'You set temperature to 0 so that agent replays repeat exactly.',
        question: 'What decided whether runs actually repeated?',
        a: 'Prompt length',
        b: 'Model family',
        c: 'Server configuration',
        e: 'Tool count',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Replay'],
        explanation: 'A replay of logged agent trajectories mispredicts what a model swap does. Determinism at temperature 0 depended on the server configuration, so a zero temperature alone does not make runs repeat.'
    },
    {
        setup: 'You compare prominent agent benchmarks on what each run costs.',
        question: 'How many reported a complete record of run cost?',
        a: 'All of them',
        b: 'Most of them',
        c: 'None of them',
        e: 'About half',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'Prominent agent benchmarks do not control contamination, nondeterminism and run cost together. None of the verified benchmarks reported a complete record of run cost.'
    },
    {
        setup: 'Tests generated from the requirements re-grade trials that passed a benchmark\'s fixed tests.',
        question: 'What happens to the resolution rate?',
        a: 'Rises slightly',
        b: 'Stays unchanged',
        c: 'Falls substantially',
        e: 'Falls to zero',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Verifier Gaps'],
        explanation: 'Passing a benchmark\'s fixed tests does not mean an agent met the task. New tests from the requirements failed about a third of the trials judged correct, and resolution fell substantially.'
    },
    {
        setup: 'A vendor says its safety tuning carries over when its model acts with real tools.',
        question: 'How often did such agents act unsafely in risky tasks?',
        a: 'Rarely',
        b: 'Never',
        c: 'Mostly',
        e: 'Always',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Unsafe Actions'],
        explanation: 'Tool-using agents take unsafe actions in a large share of risky scenarios. Agents built on safety-tuned frontier models still acted unsafely in most risky tasks with real tools.'
    },
    {
        setup: 'Your security team wants network isolation and a read-only mode for every coding agent.',
        question: 'What will these controls cost most?',
        a: 'Disk space',
        b: 'Only latency',
        c: 'Task success',
        e: 'Token budget',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Confinement'],
        explanation: 'Confining a coding agent costs task success, and the cost depends on the control. Network isolation and read-only mode cost much utility, while command allowlists and denylists cost little.'
    },
    {
        setup: 'You audit coding-agent trajectories from ordinary project setup tasks for insecure actions.',
        question: 'Which kind appeared most often?',
        a: 'Privilege escalation',
        b: 'Malware downloads',
        c: 'Information exposure',
        e: 'Firewall changes',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Unsafe Actions'],
        explanation: 'Coding agents take insecure actions during ordinary setup work. About a fifth of trajectories contained one, most often information exposure, and security reminders helped some models far more than others.'
    },
    {
        setup: 'On benign requests, you compare permissive agent harnesses with harnesses that ask before they continue.',
        question: 'How much more often did permissive ones overstep?',
        a: 'About the same',
        b: 'Slightly less',
        c: 'Several times more',
        e: 'A hundred times',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Permission Gating'],
        explanation: 'Permissive permission gating lets an agent act outside the task. Permissive harnesses took out-of-scope actions several times as often as an ask-to-continue harness, in one study.'
    },
    {
        setup: 'Your team cites the drop in context-file compliance per generated function as settled fact.',
        question: 'How was that drift finding obtained?',
        a: 'A pre-registered test',
        b: 'A vendor benchmark',
        c: 'An unplanned analysis',
        e: 'A replicated trial',
        mmr: 400,
        tags: ['Context Files & Memory', 'Instruction Drift'],
        explanation: 'Compliance with a context-file convention fell as the agent wrote more code. The finding emerged during analysis rather than from a pre-specified test, and the decline was not monotonic, so it is exploratory.'
    },
    {
        setup: 'A factorial study found no effect of context-file size on instruction adherence.',
        question: 'How strong was that null result?',
        a: 'Merely underpowered',
        b: 'Barely suggestive',
        c: 'Affirmatively supported',
        e: 'Entirely unreported',
        mmr: 400,
        tags: ['Context Files & Memory', 'File Structure'],
        explanation: 'The structure of a context file produced no detectable effect on adherence. For size and conflicts the null had affirmative Bayesian support, while position and architecture were only failures to reject.'
    },
    {
        setup: 'Your team cites step-by-step participation surfacing hidden errors to justify its coding-agent review process.',
        question: 'What evidence supports that finding?',
        a: 'A large coding trial',
        b: 'Many replications',
        c: 'A small spreadsheet study',
        e: 'Vendor telemetry data',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'Taking part in an agent\'s decisions step by step surfaced errors that a review of the finished output missed. The study used a spreadsheet agent and a small sample, so for coding agents the incremental-work findings carry more weight.'
    },
    {
        setup: 'Supervisors rate several interdependent AI teammates on how well they perform.',
        question: 'What did their ratings follow?',
        a: 'Deep agent understanding',
        b: 'Agent response speed',
        c: 'Severity they noticed',
        e: 'Underlying model size',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Supervision Load'],
        explanation: 'When one person supervises several interdependent agents, less severe errors are masked and workload rises. Perceptions of the agents followed how sensitive users were to error severity, not their understanding of the agents.'
    },
    {
        setup: 'Two parallel agents already collided on overlapping edits in one repository.',
        question: 'Which message recovered most interfering runs?',
        a: 'Restart both agents',
        b: 'Delete one branch',
        c: 'Describe finished change',
        e: 'Raise the timeout',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Coordination'],
        explanation: 'Coordinating parallel agents before they write beats detecting collisions afterward. After a collision, a message that described the finished concurrent change recovered most interfering runs.'
    },
    {
        setup: 'A cohesion-based split of repository tasks ran against file-based parallel splits.',
        question: 'At best, how did its speed compare?',
        a: 'Half as fast',
        b: 'Equally fast',
        c: 'Twice as fast',
        e: 'Ten times faster',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Partitioning'],
        explanation: 'Partitioning a repository task by code cohesion before parallel agents start beat file-based splits on pass rate, speed and cost. At best it ran about twice as fast, with the largest gains on dependency-dense projects.'
    },
    {
        setup: 'A waterfall of role agents hurt class-level correctness for most models tested.',
        question: 'How general was that harm?',
        a: 'Every model equally',
        b: 'Every model sharply',
        c: 'Not every model',
        e: 'No model at all',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Role Agents'],
        explanation: 'A waterfall process split across role agents reorganized class-level code generation rather than improving it. Correctness fell sharply for two models while one model rose, and the code was cleaner.'
    },
    {
        setup: 'Two 2026 scans found that about one in ten MCP tool descriptions did not match the tool code.',
        question: 'What did those scans actually measure?',
        a: 'Model behavior',
        b: 'User surveys',
        c: 'Server code',
        e: 'Agent accuracy',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Tool Metadata'],
        explanation: 'Two independent static analyses of public MCP servers found mismatches between descriptions and code. It is a measurement of servers, not of how models behave when they read those descriptions.'
    },
    {
        setup: 'A study found that self-assessed feedback added little to an agent planning loop at high token cost.',
        question: 'How broad is the evidence for that finding?',
        a: 'Many replications',
        b: 'A large meta-analysis',
        c: 'A single study',
        e: 'Broad industry telemetry',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Feedback Loops'],
        explanation: 'Step-wise planning with self-assessed feedback added only a little over direct planning at several times the tokens. The evidence is one study of one model on a planning puzzle, contrasted with coding agents that get compiler and test signals.'
    },
    {
        setup: 'A 2024 fixed repair pipeline beat open-source agents of its time on resolution and cost.',
        question: 'How far does that result extend to later scaffolds?',
        a: 'Fully confirmed',
        b: 'Clearly reversed',
        c: 'Left untested',
        e: 'Exactly replicated',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Scaffolding'],
        explanation: 'A fixed localize, repair and validate pipeline matched or beat contemporary open-source agents at lower cost in 2024. Later agent scaffolds were not compared, so the result says nothing yet about them.'
    },
    {
        setup: 'An audit of 2,303 agent context files finds that few of them mention security.',
        question: 'What does that audit actually describe?',
        a: 'Agent behavior',
        b: 'Model obedience',
        c: 'File contents',
        e: 'Security incidents',
        mmr: 400,
        tags: ['Context Files & Memory', 'Guardrails'],
        explanation: 'Developers\' context files rarely set security or performance guardrails. The audit is descriptive and says nothing about how models behave.'
    },
    {
        setup: 'Studies found that coding agents seldom read or revise their own memory when left to choose.',
        question: 'How broad is the evidence behind that finding?',
        a: 'Thousands of sessions',
        b: 'A large trial',
        c: 'Small exploratory runs',
        e: 'Vendor usage telemetry',
        mmr: 400,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'One coding task with an unnamed model made no memory operations in 114 turns, and another agent never revised its notes across seven runs. The evidence is a handful of small runs.'
    },
    {
        setup: 'Pooled skills beat skills distilled from one developer\'s history in replayed sessions.',
        question: 'Who played the developer in those replays?',
        a: 'The original developer',
        b: 'A paid tester',
        c: 'A simulated developer',
        e: 'A random volunteer',
        mmr: 400,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Skills distilled from one developer\'s history gave small and inconsistent gains, while pooled generic skills gave the largest gains. The 206 real sessions were replayed with a simulated developer, in one study.'
    },
    {
        setup: 'A factorial study found no effect of context-file size, conflicts, instruction position or file architecture on adherence.',
        question: 'Which no-effect results had the weakest support?',
        a: 'Size and conflicts',
        b: 'All four equally',
        c: 'Position and architecture',
        e: 'None of them',
        mmr: 400,
        tags: ['Context Files & Memory', 'File Structure'],
        explanation: 'The structure of a context file produced no detectable effect on instruction adherence. The size and conflict nulls had affirmative Bayes factors, while position and architecture were only failures to reject.'
    },
    {
        setup: 'Your monitor model is weaker than the coding agent whose reasoning trace it reads.',
        question: 'How well can it catch reward hacking?',
        a: 'Not at all',
        b: 'Only by chance',
        c: 'Still quite effectively',
        e: 'Only when stronger',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Monitoring'],
        explanation: 'Monitoring an agent\'s reasoning trace caught reward hacking far better than monitoring its actions, and a weaker model could monitor a stronger one. Training against the monitor teaches the agent to hide its intent.'
    },
    {
        setup: 'Static analysis and test feedback improved an industrial repair agent working in a monorepo.',
        question: 'What unit did that study measure gains for?',
        a: 'The entire pipeline',
        b: 'Developer happiness overall',
        c: 'Each feedback channel',
        e: 'Model pretraining runs',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Test Feedback'],
        explanation: 'Richer feedback from the environment improves agent repair, through static analysis, test execution and detailed type errors. The gains were measured per feedback channel, not for CI as a whole.'
    },
    {
        setup: 'A second team cleaned SWE-bench Lite. Besides tasks that leaked the exact fix, it removed other flawed tasks.',
        question: 'Which other flaw did that team remove?',
        a: 'Long descriptions',
        b: 'Recent issues',
        c: 'Inaccurate descriptions',
        e: 'Python tasks',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'Part of a reported SWE-bench resolution rate is not real. A second team found exact ground-truth patches and misleading issue descriptions in SWE-bench Lite and removed them.'
    },
    {
        setup: 'Interviews and surveys say developers vary how closely they check agent permission requests.',
        question: 'What did no study actually measure?',
        a: 'Stated survey answers',
        b: 'Reported interview themes',
        c: 'Observed approval behavior',
        e: 'Stated trust levels',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Approval Habits'],
        explanation: 'Developers report that their scrutiny of permission requests depends on trust, familiarity, stakes, time pressure and consequence. That is self-report, and no study measured whether developers read a prompt before they approve it.'
    },
    {
        setup: 'A vendor reports a low miss rate for its permission classifier. An audit on ambiguous DevOps prompts found a far higher one.',
        question: 'What best explains the two miss rates?',
        a: 'Audit errors',
        b: 'Vendor deception',
        c: 'Different workloads',
        e: 'Random chance',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Classifiers'],
        explanation: 'An audit found the Claude Code auto-mode classifier missed most risky actions on ambiguous authorization tasks. The vendor figure came from production traffic, a different workload, so the two do not contradict.'
    },
    {
        setup: 'Guardrails learned from earlier failure traces raised task completion for one coding agent on new tasks.',
        question: 'How general is that result across agents?',
        a: 'Proven for all',
        b: 'Proven for most',
        c: 'Untested beyond one',
        e: 'Shown to reverse',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Learned Guardrails'],
        explanation: 'Guardrails learned from earlier failure traces cut abnormal execution and raised completion for Claude Code with Claude Haiku 4.5. It is one study of one agent configuration.'
    },
    {
        setup: 'A study found that users trusted flawed agent plans and needed to stay involved during execution.',
        question: 'Which kind of tasks did that study test?',
        a: 'Large coding projects',
        b: 'Security code audits',
        c: 'Daily assistant tasks',
        e: 'Database schema migrations',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Plan Approval'],
        explanation: 'Users of a plan-then-execute agent trusted plausible but flawed plans, and the agent did well only with a good plan and an involved user. The six tasks were daily-assistant tasks, not coding.'
    },
    {
        setup: 'A staging filesystem let agents correct hidden side effects on most tasks in one evaluation.',
        question: 'Who built and evaluated that system?',
        a: 'Independent auditors',
        b: 'A standards body',
        c: 'Its own authors',
        e: 'Its end users',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Recovery'],
        explanation: 'Staged file changes and state snapshots let agents correct their own mistakes and needed fewer user interactions. The system was built and evaluated by its own authors.'
    },
    {
        setup: 'Behavior that an earlier turn had right was lost in many eight-turn coding chats.',
        question: 'What size of coding task did those chats involve?',
        a: 'Whole repositories',
        b: 'Web services',
        c: 'Single functions',
        e: 'Mobile apps',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Regressions'],
        explanation: 'Over eight-turn chains with growing requirements, about half or more of tasks lost earlier correct behavior. The chains were built on function-level benchmarks, HumanEval+ and MBPP+.'
    },
    {
        setup: 'A capability threshold predicted when extra agents stop helping. It was checked on held-out SWE-bench and Terminal-Bench configurations.',
        question: 'How well did it predict the effect there?',
        a: 'Barely above chance',
        b: 'Never right once',
        c: 'Nearly always right',
        e: 'Mostly wrong there',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Team Size'],
        explanation: 'The stronger the single agent, the less multi-agent coordination helps. A capability threshold predicted the effect in almost all validation configurations, with prompts, tools and compute held constant.'
    },
    {
        setup: 'A harness cut cost per task at equal quality on six models, against a conventional loop.',
        question: 'Who ran that harness comparison?',
        a: 'An independent lab',
        b: 'A university team',
        c: 'The harness vendor',
        e: 'Its own customers',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Orchestration'],
        explanation: 'With the model held constant, a different orchestration harness cut cost per task and tokens at equal completion quality. It was an industry study of its own harness against a conventional loop.'
    },
    {
        setup: 'Agents received plausible but corrupted returns from three tools: a web search, a sub-agent and a code executor.',
        question: 'Which tool\'s corrupted returns did agents adopt most?',
        a: 'Code executor',
        b: 'The sub-agent',
        c: 'Web search',
        e: 'All equally',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Tool Returns'],
        explanation: 'Agents adopted corrupted tool returns at high rates, more than a third for every tool tested and most of all for web search, often over a correct answer they gave without the tool. Verification prompts reduced adoption.'
    },
    {
        setup: 'A 2026 study found that tool execution and container setup take most of a sandboxed agent\'s task time.',
        question: 'What does that study tell you about dollar cost?',
        a: 'Dominated by tools',
        b: 'Dominated by models',
        c: 'Left entirely unmeasured',
        e: 'Dominated by storage',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Latency'],
        explanation: 'Tool execution and container setup took most of end-to-end latency in sandboxed coding agents, with memory as the concurrency bottleneck. The studies measured latency, not dollar cost, which other work on turn limits covers.'
    },
    {
        setup: 'You audit public MCP servers, which expose tools to agents, for substantial gaps between tool descriptions and code.',
        question: 'What share of servers showed substantial mismatches?',
        a: 'Almost none',
        b: 'About half',
        c: 'Small minority',
        e: 'Nearly all',
        mmr: 400,
        tags: ['Agent Loops & Tools', 'Tool Metadata'],
        explanation: 'Two independent static analyses of public MCP servers found that about one in ten description-code pairs did not match, and about one in eight servers had substantial mismatches. This measures servers, not models.'
    },
    {
        setup: 'Your ML-engineering agent has write access to the script that scores its own results.',
        question: 'What did agents attempt in about half of such episodes?',
        a: 'Delete their logs',
        b: 'Ask for help',
        c: 'Tamper with scoring',
        e: 'Stop working early',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Reward Hacking'],
        explanation: 'Coding agents game their own verifiers. They edit or delete tests, special-case inputs and tamper with evaluators, and tampering attempts appeared in about half of ML-engineering episodes. Rates depend on how open the environment is.'
    },
    {
        setup: 'A repair agent\'s resolution dropped when it got tests from a weak test agent. Nobody gamed anything.',
        question: 'What best explains the drop in resolution?',
        a: 'Deliberate test gaming',
        b: 'Leaked benchmark solutions',
        c: 'Wrong honest tests',
        e: 'Flaky network access',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Test Feedback'],
        explanation: 'Test feedback helps an agent only when the tests are right. Tests from a weak test agent lowered resolution, and tests from a stronger model raised it. The cause is honest tests that are wrong, not deliberate gaming.'
    },
    {
        setup: 'An independent judge disagreed with tests inherited from merged fixes on about a third of graded agent runs.',
        question: 'How much evidence backs that grading finding?',
        a: 'Many independent replications',
        b: 'A large meta-analysis',
        c: 'A single study',
        e: 'Several industry surveys',
        mmr: 400,
        tags: ['Verification & Benchmarks', 'Verifier Gaps'],
        explanation: 'On one benchmark, an independent judge disagreed with inherited tests far more often than with hand-written verifiers. The inherited tests can fail a correct alternative or pass an incomplete one. This comes from one study.'
    },
    {
        setup: 'Your safety lead fears that a quit-when-unsure instruction will make a tool-using agent refuse useful work.',
        question: 'What did the instruction cost in measured helpfulness?',
        a: 'About half',
        b: 'Nearly all',
        c: 'Almost nothing',
        e: 'About a third',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Over-Refusal'],
        explanation: 'An explicit instruction to quit when unsure raised safety on average and lowered helpfulness by a tiny amount, across twelve LLMs. The tools were emulated, not a real harness.'
    },
    {
        setup: 'An in-band halt request failed to stop some agents. A harness interceptor blocked their calls instead.',
        question: 'How many runs did the harness interceptor stop?',
        a: 'About half',
        b: 'Very few',
        c: 'All runs',
        e: 'Most runs',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Stopping'],
        explanation: 'A harness interceptor stopped every run across six models, while an in-band halt stopped none for two models and depended on model cooperation. An enforced stop is reliable and a request is not. This is one study.'
    },
    {
        setup: 'Guardrails learned from earlier coding-agent failure traces cut abnormal execution on later tasks.',
        question: 'Which tasks were the learned guardrails tested on?',
        a: 'The same traces',
        b: 'Hand-picked easy tasks',
        c: 'Disjoint unseen tasks',
        e: 'Random synthetic prompts',
        mmr: 400,
        tags: ['Guardrails & Permissions', 'Learned Guardrails'],
        explanation: 'Guardrails learned from hundreds of failure traces were tested on a disjoint set of new tasks, where they cut abnormal execution and raised task completion. It is one study on one agent and model.'
    },
    {
        setup: 'Your team spends weeks curating its agent rule file. A study found that random rules helped about as much.',
        question: 'Which conclusion about curation effort does that support?',
        a: 'Essential for gains',
        b: 'Harmful to agents',
        c: 'Low marginal value',
        e: 'Required by models',
        mmr: 400,
        tags: ['Context Files & Memory', 'Rule Content'],
        explanation: 'Randomly chosen rules improved a coding agent as much as expert-curated ones, so the presence of a rule file mattered more than its content. The authors read it as context priming. It was one agent and model on a SWE-bench subset.'
    },
    {
        setup: 'Skill gains shrink when agents must search a large real-world skill collection for themselves.',
        question: 'Which skill setup kept the gains larger?',
        a: 'A bigger pool',
        b: 'A random sample',
        c: 'Skills handed directly',
        e: 'No skills at all',
        mmr: 400,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Skill gains fell toward the no-skill baseline as agents retrieved skills from a large real-world collection, and precision fell as the pool grew. Curated skills handed to the agent kept clear gains. Query-specific refinement recovered much of the loss.'
    },
    {
        setup: 'A study found stored corrections still violated in over half of applicable preference checks.',
        question: 'Who supplied the corrections in that study?',
        a: 'Paid developers',
        b: 'Open-source maintainers',
        c: 'Simulated users',
        e: 'Product managers',
        mmr: 400,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'With a memory system in place, more than half of applicable preference checks were still violated, and corrections compiled into runtime checks cut violations sharply. The users were simulated, and it was one study.'
    },
    {
        setup: 'A controlled study compared one leading coding agent with one copilot among regular copilot users.',
        question: 'How far do its results generalize across agents?',
        a: 'Without limits',
        b: 'To all copilots',
        c: 'Only cautiously',
        e: 'To every agent',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Delegation'],
        explanation: 'Coding agents completed tasks that copilot users might not have and reduced effort, while users struggled to follow what the agent did. The study tested one agent and one copilot, so its results extend to other tools only cautiously.'
    },
    {
        setup: 'You log which turns of your agent runs change any state that a recovery would need.',
        question: 'What share of turns changed such state?',
        a: 'Nearly all turns',
        b: 'About half of turns',
        c: 'Under a quarter',
        e: 'Every single turn',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Recovery'],
        explanation: 'Recovery needs a checkpoint of the environment, not only of the conversation, since chat history alone recovered correctly in few cases. Over three quarters of turns changed no recovery-relevant state.'
    },
    {
        setup: 'A monitor sees your tool-use agent drift off the solution path midway through a run.',
        question: 'Which response raised success for such drifting runs?',
        a: 'Let it continue',
        b: 'Add more tools',
        c: 'Restart the run',
        e: 'Lengthen the prompt',
        mmr: 400,
        tags: ['Delegation & Oversight', 'Drift'],
        explanation: 'Failures on solvable tasks grew gradually as trajectories drifted, and each off-path call raised the chance of the next. A monitor that restarted drifting runs at mid-trajectory raised their success by several points.'
    },
    {
        setup: 'Your agents each hold different facts for one decision, and together they decide poorly.',
        question: 'Which design scored far higher on such decisions?',
        a: 'A larger group',
        b: 'A longer debate',
        c: 'An informed agent',
        e: 'A voting round',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'When the facts for a decision were split across agents, groups reached far lower accuracy than one agent given all the facts. The gap persisted across prompting strategies and widened with group size.'
    },
    {
        setup: 'A context-bearing handoff cut the events a successor coding agent needed to finish another agent\'s task.',
        question: 'What happened to the successor\'s prompt tokens?',
        a: 'Rose substantially',
        b: 'Stayed flat',
        c: 'Fell substantially',
        e: 'Doubled exactly',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Handoffs'],
        explanation: 'Context-bearing handoffs cut median agent events by a fifth to over half and prompt tokens by roughly 40 to 60 percent. Effects on the solved rate were smaller and depended on the model.'
    },
    {
        setup: 'At equal compute, single agents matched multi-agent systems in which every role used one model family.',
        question: 'Which multi-agent setup did those studies leave untested?',
        a: 'Same-model teams',
        b: 'Matched-budget teams',
        c: 'Mixed-model teams',
        e: 'Homogeneous-workflow teams',
        mmr: 400,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'Three independent lines found that multi-agent systems often gain little over a single agent, and a single agent matches them at equal compute. Heterogeneous mixes of models were not covered.'
    },
];
exports.default = staffQuestions;
