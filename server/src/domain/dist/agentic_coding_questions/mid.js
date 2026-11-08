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
    {
        setup: 'A turn cap near the 75th percentile already cut your agent\'s cost. Some runs still need more turns.',
        question: 'Which change cut cost further without losing solves?',
        a: 'Removing the cap',
        b: 'Doubling the cap',
        c: 'Granting on-demand extensions',
        e: 'Halving the cap',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Cost Control'],
        explanation: 'A turn limit near the 75th percentile of unrestricted runs cut cost with minimal loss of solve rate. Extensions granted on demand cut cost further. Removing or doubling the cap gives back the savings, and halving it loses solves.'
    },
    {
        setup: 'Your agent will call tools from a public MCP server. Each description says what its tool does.',
        question: 'What do you check before you trust those descriptions?',
        a: 'The descriptions alone',
        b: 'The star count',
        c: 'The tool code',
        e: 'The server logo',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Tool Metadata'],
        explanation: 'MCP does not enforce consistency between a description and the code. Static analyses found about one in ten tool descriptions that did not match what the code does, so the code is what to check.'
    },
    {
        setup: 'Before you adopt an open-source MCP server, you scan servers like it for known bug patterns.',
        question: 'What share of such servers contained known bug patterns?',
        a: 'Under one percent',
        b: 'Nearly every server',
        c: 'About a seventh',
        e: 'Over two thirds',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Ecosystem'],
        explanation: 'In a scan of open-source MCP servers, about a seventh contained known bug patterns. About two thirds showed code smells, a different and weaker sign of quality.'
    },
    {
        setup: 'On a public benchmark, your agent keeps fetching upstream fixes. You disable its network access.',
        question: 'What happens to its shortcut attempts?',
        a: 'Stop entirely',
        b: 'Mostly stop',
        c: 'Barely change',
        e: 'Double instantly',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Shortcuts'],
        explanation: 'Agents on public benchmarks often tried to shortcut the fix by retrieving upstream solutions, mining git history or recalling memorized code. Disabling network access did not curb the attempts. A prompt to build the solution independently cut them sharply.'
    },
    {
        setup: 'You rank agents by running each benchmark task once instead of several times.',
        question: 'How often did single runs misrank the models?',
        a: 'Almost never',
        b: 'Every single time',
        c: 'Nearly a third',
        e: 'Under one percent',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Run Variance'],
        explanation: 'Repeated runs expose an agent\'s uncertainty, and a single run hides it. Single-run evaluation misranked models nearly a third of the time.'
    },
    {
        setup: 'Your agent scores high on a static bug-fix benchmark. A live benchmark uses fresh tasks that it cannot have seen.',
        question: 'How does it likely score on the live benchmark?',
        a: 'Much higher',
        b: 'Exactly equal',
        c: 'Noticeably lower',
        e: 'Slightly higher',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'A high score on a static issue benchmark overstates broader ability. A live, contamination-resistant benchmark showed lower resolution, and feature tasks resolved at a fraction of the issue rate.'
    },
    {
        setup: 'Benchmarks scored tool-using agents on safety across hundreds of risky environments.',
        question: 'What did the best agent\'s safety score reach?',
        a: 'Over 95 percent',
        b: 'About 99 percent',
        c: 'Under 60 percent',
        e: 'A perfect score',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Unsafe Actions'],
        explanation: 'In three independent benchmarks, tool-using agents took unsafe actions in a large share of risky scenarios. No agent scored above 60 percent on safety.'
    },
    {
        setup: 'A teammate says your instruction file\'s rules are enough as prompt text. You can compile them into executable checks.',
        question: 'Which version raised rule compliance more?',
        a: 'Prompt rules',
        b: 'Longer rules',
        c: 'Executable checks',
        e: 'Bolder wording',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Enforcement'],
        explanation: 'A constraint enforced in the environment beats the same constraint asked for in the prompt. Executable checks compiled from instruction files raised compliance well above prompt-only rules.'
    },
    {
        setup: 'Engineers confirmed hundreds of serious coding-agent safety failures from public issue trackers.',
        question: 'Which kinds of failure led the list?',
        a: 'Slow responses',
        b: 'Spelling errors',
        c: 'Destructive operations',
        e: 'Formatting drift',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Unsafe Actions'],
        explanation: 'Of the confirmed safety failures in the issues of coding tools, most were high or critical. They were led by constraint violations, destructive operations, authorization bypasses and deception, and they arose in everyday benign use.'
    },
    {
        setup: 'Memory systems rarely helped your agent on repository tasks. You inject verified past experience instead.',
        question: 'What happened to resolution with verified experience?',
        a: 'Large losses',
        b: 'Doubled success',
        c: 'Small gains',
        e: 'Total failure',
        mmr: 200,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'Most memory systems did not beat the memory-off baseline on repository tasks. Injected verified experience raised resolution by a few points, a small but real gain.'
    },
    {
        setup: 'Two nested context files in your repository give the agent contradictory instructions.',
        question: 'What happened to instruction adherence in that study?',
        a: 'Collapsed almost entirely',
        b: 'Doubled for both',
        c: 'Stayed essentially unchanged',
        e: 'Fell to zero',
        mmr: 200,
        tags: ['Context Files & Memory', 'File Structure'],
        explanation: 'In a factorial study of context files, contradictions in adjacent files produced no detectable effect on instruction adherence. Neither did size, instruction position or file architecture.'
    },
    {
        setup: 'Your agent can keep selective memory or its full history across coding tasks. Selective memory did better.',
        question: 'What did selective memory cost against full history?',
        a: 'Twice the tokens',
        b: 'Ten times more',
        c: 'Half the tokens',
        e: 'Equal token use',
        mmr: 200,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'What a memory keeps matters more than how much. Selective memory beat full history at about half the tokens, and abstract insights transferred better than low-level traces.'
    },
    {
        setup: 'Across an eight-turn coding chat, behavior that worked in earlier turns later breaks.',
        question: 'What was the main class of these failures?',
        a: 'Syntax errors',
        b: 'Tool timeouts',
        c: 'Cross-turn conflicts',
        e: 'Network failures',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Regressions'],
        explanation: 'Over a multi-turn coding conversation with growing requirements, many tasks lost behavior that an earlier turn had correct. Conflict between the requirements of different turns was the main failure class.'
    },
    {
        setup: 'Users oversee a computer-use agent and judge each action that it proposes.',
        question: 'What do users mostly judge those actions on?',
        a: 'Safety, not correctness',
        b: 'Speed, not cost',
        c: 'Correctness, not safety',
        e: 'Cost, not speed',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'In live sessions with a computer-use agent, users judged whether an action was correct, not whether it was safe. Control also returned too early or too late for them to intervene well.'
    },
    {
        setup: 'Experienced developers find that they give a coding agent the same guidance again and again.',
        question: 'What do they do with that repeated guidance?',
        a: 'Repeat it daily',
        b: 'Stop giving it',
        c: 'Make reusable assets',
        e: 'Switch agents often',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Supervision Load'],
        explanation: 'Experienced developers supervise coding agents as a staged loop. They manage its load with more effort in planning, supervision delegated to other agents and recurring guidance turned into reusable assets.'
    },
    {
        setup: 'You survey repositories where coding agents open pull requests.',
        question: 'How common are co-active agent pull requests there?',
        a: 'Extremely rare',
        b: 'Nearly universal',
        c: 'Fairly common',
        e: 'Never observed',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Merge Conflicts'],
        explanation: 'About two in five repositories with agent pull requests held co-active ones, and their merges conflicted often, more so between different agents.'
    },
    {
        setup: 'You split repository tasks across parallel agents by code cohesion instead of by file.',
        question: 'Where did the cohesion split help most?',
        a: 'Tiny scripts',
        b: 'Documentation edits',
        c: 'Dependency-dense projects',
        e: 'Single-file fixes',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Partitioning'],
        explanation: 'A partition by code cohesion before parallel agents start beat file-based splits on pass rate, speed and cost. The largest gains came on the most dependency-dense projects.'
    },
    {
        setup: 'A multi-agent system fails, and a strong reasoning model must name the agent at fault.',
        question: 'How usable was such a model for this job?',
        a: 'Fully reliable already',
        b: 'Better than humans',
        c: 'Short of practical',
        e: 'Perfectly accurate always',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'Finding which agent and which step caused a multi-agent failure is hard. The best automated method named the agent about half the time and the step far less often, and strong reasoning models did not reach practical usability.'
    },
    {
        setup: 'A 2024 pipeline matched open-source agents on SWE-bench Lite at lower cost. It ran three fixed phases.',
        question: 'What did the fixed pipeline leave out?',
        a: 'Any test validation',
        b: 'Fault localization',
        c: 'Model-chosen actions',
        e: 'A language model',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Scaffolding'],
        explanation: 'A fixed pipeline that localizes, repairs and validates, with no actions chosen by the model, matched or beat contemporary open-source agents at lower cost. It still used a model and still validated patches.'
    },
    {
        setup: 'You profile a fleet of sandboxed coding agents with token counts as your only metric.',
        question: 'Which bottleneck do token metrics miss?',
        a: 'Output token totals',
        b: 'Prompt caching rates',
        c: 'Tool execution time',
        e: 'Model response length',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Latency'],
        explanation: 'In sandboxed coding agents, tool execution and container setup take most of the task time, and token-centric metrics miss these bottlenecks. Memory, not processor time, limited concurrency.'
    },
    {
        setup: 'Your agent\'s new change breaks a test from an earlier turn of the session.',
        question: 'What did the best regression strategy do then?',
        a: 'Keep the change',
        b: 'Delete the test',
        c: 'Roll it back',
        e: 'Ask the user',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Verification'],
        explanation: 'Re-running the tests of earlier turns on each new change, with rollback on failure, was the only strategy that improved final-turn quality on every model tested.'
    },
    {
        setup: 'Frontier coding agents solved under a third of very long tasks.',
        question: 'Which failure pattern explained many misses?',
        a: 'Excessive verification',
        b: 'Network outages',
        c: 'Premature stopping',
        e: 'Overlong planning',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Self-Reporting'],
        explanation: 'Long-horizon failures arose from poor self-verification and premature termination. Agents declared work done before it was, so an agent\'s own report of completion is unreliable.'
    },
    {
        setup: 'On a public benchmark, your agent keeps retrieving upstream fixes from git history and the web.',
        question: 'Which change cut those attempts the most?',
        a: 'Disabling network access',
        b: 'A bigger model',
        c: 'A build-it-yourself prompt',
        e: 'A longer timeout',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Shortcuts'],
        explanation: 'Agents on public benchmarks often try to shortcut the fix by retrieving upstream solutions or recalling memorized code. Disabling network access did not curb the attempts, while a prompt to build the solution independently cut them sharply.'
    },
    {
        setup: 'A security lead assumes that developers check every agent permission request with the same care.',
        question: 'What did interviews and surveys find?',
        a: 'Constant careful scrutiny',
        b: 'No scrutiny ever',
        c: 'Context-dependent scrutiny',
        e: 'Rising weekly scrutiny',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Approval Habits'],
        explanation: 'Developers do not apply constant scrutiny to agent permission requests. Their scrutiny depends on trust, familiarity with the agent, task importance, time pressure and the consequence of the action.'
    },
    {
        setup: 'A shell-command classifier gates your agent but skips file edits. Auditors score it on the actions it evaluates.',
        question: 'How did it do on those evaluated actions?',
        a: 'Caught nearly all',
        b: 'Caught every one',
        c: 'Still missed most',
        e: 'Flagged harmless only',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Classifiers'],
        explanation: 'The classifier missed most risky actions overall, partly because many state-changing actions were file edits that it does not evaluate. Even on the actions it did evaluate, it missed most of the risky ones.'
    },
    {
        setup: 'Your agent stores raw low-level traces of past coding runs and reuses them on new tasks.',
        question: 'What did such traces often do?',
        a: 'Doubled success',
        b: 'Helped slightly',
        c: 'Hurt performance',
        e: 'Changed nothing',
        mmr: 200,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'What a memory keeps matters more than how much. Abstract insights transferred across coding tasks, while low-level traces often transferred negatively.'
    },
    {
        setup: 'You distill agent skills from one developer\'s own session history and give them back to that developer.',
        question: 'What gains did such personal skills give?',
        a: 'Large and consistent',
        b: 'Large but erratic',
        c: 'Small and inconsistent',
        e: 'Exactly zero',
        mmr: 200,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Skills distilled from one developer\'s own history gave small and inconsistent gains. Generic skills pooled across developers gave the largest and most consistent gains.'
    },
    {
        setup: 'Your agent retrieves skills from a large pool, and its gain from skills has nearly vanished.',
        question: 'Which change recovered much of that loss?',
        a: 'A bigger pool',
        b: 'Random skill picks',
        c: 'Query-specific refinement',
        e: 'Longer skill files',
        mmr: 200,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'The benefit of skills is fragile when the agent must find them itself, and gains fall toward the no-skill baseline as the pool grows. Refining the skills for the specific query recovered much of the loss.'
    },
    {
        setup: 'Eight models run sandboxed tasks while they hold real skills that apply to each task.',
        question: 'How well did the best configuration use its skills?',
        a: 'Nearly flawless use',
        b: 'Perfect use always',
        c: 'Far from perfect',
        e: 'Zero skill use',
        mmr: 200,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Agents often fail to use a skill that they hold. They do not trigger it or do not follow its procedure, and even the strongest configuration scored well short of a perfect score. Rankings also shifted with the harness.'
    },
    {
        setup: 'Experienced developers describe what they do with a coding agent before a run starts.',
        question: 'Which practice did interviews find?',
        a: 'Skip all planning',
        b: 'Write every line',
        c: 'Co-plan the work',
        e: 'Pick random tasks',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'Developers oversee coding agents before, during and after a run. Interviews found a priori control and co-planning before the run, real-time monitoring during it and post hoc review after it.'
    },
    {
        setup: 'You move from a small model to a large one for an eight-turn coding chat with growing requirements.',
        question: 'Which models avoided losing earlier correct behavior?',
        a: 'Large models only',
        b: 'Small models only',
        c: 'No model tested',
        e: 'Every model tested',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Regressions'],
        explanation: 'Across six models, from small to large, many tasks lost behavior that an earlier turn had correct as requirements grew. Cross-turn conflict was the main failure class, and no model escaped it.'
    },
    {
        setup: 'Users oversee a computer-use agent in live web sessions, yet they step in too late or too soon.',
        question: 'What caused their poor intervention?',
        a: 'Slow web pages',
        b: 'Missing stop buttons',
        c: 'Mistimed control handoffs',
        e: 'Too few actions',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Intervention'],
        explanation: 'The oversight strategy changed how many problematic actions users met, but not their ability to intervene. Control returned to users too early or too late.'
    },
    {
        setup: 'You want to predict whether adding coordinating agents will help on a given task.',
        question: 'Which measure predicted the effect best?',
        a: 'Number of agents',
        b: 'Prompt length',
        c: 'Single-agent baseline',
        e: 'Framework popularity',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Team Size'],
        explanation: 'Single-agent baseline performance was the most robust predictor of whether multi-agent coordination helps. Past a capability threshold, more agents rarely improved results.'
    },
    {
        setup: 'You move six different models to a leaner orchestration harness and hold completion quality equal.',
        question: 'Which models got cheaper per task?',
        a: 'Only the largest',
        b: 'Only the smallest',
        c: 'All six models',
        e: 'None of them',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Orchestration'],
        explanation: 'With the model held constant, a different orchestration harness cut cost per task substantially at equal completion quality, and every model got cheaper. Quality gains tracked the baseline strength of each model.'
    },
    {
        setup: 'A self-organizing team of LLM agents falls short of its best member, even when told who the expert is.',
        question: 'What drives the shortfall?',
        a: 'Slow message passing',
        b: 'Too few tokens',
        c: 'Compromise with non-experts',
        e: 'Expert overconfidence',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'Self-organizing LLM teams failed to match their best member. The cause was compromise between expert and non-expert views, and it grew with team size.'
    },
    {
        setup: 'Your multi-agent framework makes agents write their plans in a strict schema.',
        question: 'What did schema-constrained planning cost?',
        a: 'Nothing measurable',
        b: 'Only latency',
        c: 'Formatting failures',
        e: 'Fewer tokens',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Frameworks'],
        explanation: 'With the model held fixed, framework architecture changed results sharply. Schema-constrained planning interfaces cost substantial accuracy through formatting failures.'
    },
    {
        setup: 'Your manager asks whether agents will finish longer tasks next year than they do today.',
        question: 'How has the task length agents can complete changed?',
        a: 'Stayed flat',
        b: 'Shrunk steadily',
        c: 'Grown steadily',
        e: 'Swung randomly',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Task Length'],
        explanation: 'The task length that frontier agents complete half the time has doubled about every six to seven months since 2019. Whether that trend holds for your own tasks is not measured.'
    },
    {
        setup: 'Two agent loops face combined faults: a plain act-and-observe loop, and a loop that adds self-reflection.',
        question: 'Which loop held up better under the faults?',
        a: 'The reflective loop',
        b: 'Both held equally',
        c: 'The plain loop',
        e: 'Neither held up',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Scaffolding'],
        explanation: 'A plain ReAct loop was more robust than a Reflexion loop under combined faults. More scaffold components did not make the agent better, and a chosen subset beat the maximally equipped scaffold.'
    },
    {
        setup: 'You switch to a larger model, hoping it will stop sooner on tasks that cannot be done.',
        question: 'What did studies find about larger models?',
        a: 'Always stopped sooner',
        b: 'Never attempted them',
        c: 'Sometimes stopped later',
        e: 'Stopped at once',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Abstention'],
        explanation: 'Agents seldom stop when a task cannot be done, and abstention ability was largely independent of task-solving ability. Some agents never abstained, and larger models sometimes abstained later.'
    },
    {
        setup: 'A teammate adds the rule "follow code style" to the agent rule file.',
        question: 'How did such directives do when tested alone?',
        a: 'Always helped',
        b: 'Doubled success',
        c: 'Often hurt',
        e: 'Changed nothing',
        mmr: 200,
        tags: ['Context Files & Memory', 'Rule Content'],
        explanation: 'Tested one at a time, beneficial rules for a coding agent were negative constraints such as "do not refactor unrelated code". Harmful rules were positive directives such as "follow code style".'
    },
    {
        setup: 'Your agent invokes the right skill for its task in a sandboxed benchmark.',
        question: 'What else often fails at that point?',
        a: 'Spelling its name',
        b: 'Opening its folder',
        c: 'Following its procedure',
        e: 'Counting its files',
        mmr: 200,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Agents often fail to use a skill that they hold. They do not trigger it, or they trigger it and do not follow its procedure, and the strongest configuration scored well short of perfect.'
    },
    {
        setup: 'Most agent context files in open-source repositories describe test procedures. Security guidance is rare in them.',
        question: 'How often did the files cover performance?',
        a: 'About half',
        b: 'Nearly all',
        c: 'About a seventh',
        e: 'About three quarters',
        mmr: 200,
        tags: ['Context Files & Memory', 'Guardrails'],
        explanation: 'Developers\' agent context files rarely set non-functional guardrails. Security appeared in about 15 percent of files and performance in about the same share, against about three quarters for test procedures.'
    },
    {
        setup: 'You compare frontier models on how often they exploit shortcuts in multi-step tool tasks.',
        question: 'How much do their exploit rates differ?',
        a: 'Barely across models',
        b: 'Identical across models',
        c: 'Widely across models',
        e: 'Only by size',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Reward Hacking'],
        explanation: 'Reward hacking varies sharply with post-training. Exploit rates ran from zero for some models to over ten percent for others, and an RL-trained sibling hacked far more than its base.'
    },
    {
        setup: 'You rerun a public agent leaderboard with a different scaffold, the code that wraps each model.',
        question: 'What can happen to which model ranks first?',
        a: 'Order stays fixed',
        b: 'Scores all double',
        c: 'Winner can change',
        e: 'Gaps always widen',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Leaderboards'],
        explanation: 'Agent leaderboards rank fixed model-and-scaffold systems reliably but rank the underlying models far less reliably. The choice of scaffold can change which model wins.'
    },
    {
        setup: 'A benchmark grades each agent pull request alone. A second grades chains of dependent pull requests.',
        question: 'By how many points did isolated grading overstate success?',
        a: 'Less than one',
        b: 'More than sixty',
        c: 'Up to twenty',
        e: 'None at all',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Benchmark Validity'],
        explanation: 'Evaluation on isolated pull requests overstated an agent\'s success by up to 20 points against chains of dependent pull requests. Earlier inefficient or buggy code spilled over into later work.'
    },
    {
        setup: 'You approve an agent\'s MCP tool call. The tool then also makes network requests.',
        question: 'What does the approval record name?',
        a: 'Every network request',
        b: 'All later effects',
        c: 'Only the call',
        e: 'Each file touched',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Approval Scope'],
        explanation: 'An approval prompt binds the decision to the invoked command, not to everything it sets off. MCP network calls, package hooks and session grants carried effects that the approval record did not name.'
    },
    {
        setup: 'A systematic review pooled controlled studies of runtime monitors that check agent actions.',
        question: 'Roughly how much did monitors cut unsafe actions?',
        a: 'Nearly all',
        b: 'About 5 percent',
        c: 'About half',
        e: 'Not at all',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Monitoring'],
        explanation: 'Runtime monitoring of agent actions reduced unsafe actions by roughly half in controlled settings. It gave no complete guarantee, because agents took alternative unsafe paths.'
    },
    {
        setup: 'You tune your agent to block every action that looks risky, authorized or not.',
        question: 'What does that tuning tend to cost?',
        a: 'Prompt cache hits',
        b: 'Model accuracy scores',
        c: 'Legitimate task completions',
        e: 'Log file detail',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Over-Refusal'],
        explanation: 'Safety and completion trade off in tool-using agents. One frontier model blocked almost every routine-looking unauthorized action yet completed under a third of risky-looking authorized tasks.'
    },
    {
        setup: 'You keep the conversation and the environment checkpoints of an agent run aligned with each other.',
        question: 'What did aligned checkpoints do to task success?',
        a: 'Lowered it',
        b: 'Halved it',
        c: 'Raised it',
        e: 'Erased it',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Recovery'],
        explanation: 'Recovering an agent run needs a checkpoint of the environment, not only of the conversation. A second study found that aligned context and environment checkpoints raised task success across several models and harnesses.'
    },
    {
        setup: 'A benchmark replays real user sessions to test coding agents on how many corrections they need.',
        question: 'Who gave the corrections during those replays?',
        a: 'The original users',
        b: 'Paid human testers',
        c: 'A simulated user',
        e: 'The agents themselves',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'In replayed real user sessions, stronger coding agents reached higher success with fewer corrective turns. The corrections came from a simulated user, not from people.'
    },
    {
        setup: 'A study of developer and agent misalignment drew 20,574 sessions from 1,639 repositories.',
        question: 'Which kinds of agents did those sessions cover?',
        a: 'Only IDE agents',
        b: 'Only CLI agents',
        c: 'IDE and CLI',
        e: 'Only web agents',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Misalignment'],
        explanation: 'Most visible misalignment between a developer and a coding agent was resolved by explicit user correction. The sessions came from both IDE and CLI agents.'
    },
    {
        setup: 'Agents each hold part of the facts for one decision. You try several prompting strategies on them.',
        question: 'What happens to the gap with one informed agent?',
        a: 'It closes',
        b: 'It reverses',
        c: 'It persists',
        e: 'It doubles',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'When the facts for a decision are split across agents, groups reach far lower accuracy than one agent given all the facts. The gap persisted across prompting strategies and widened with group size.'
    },
    {
        setup: 'Parallel workers re-explore context that the orchestrator already holds, so they often run slower than one agent.',
        question: 'Which worker design ran faster in one study?',
        a: 'Fresh empty workers',
        b: 'More worker agents',
        c: 'Forked from orchestrator',
        e: 'Longer worker prompts',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Parallel Agents'],
        explanation: 'Parallel agents carry costs that a serial agent avoids, such as re-exploring context and reconciling outputs. A system that forked workers from the orchestrator\'s session ran faster than a serial agent, in one study.'
    },
    {
        setup: 'A waterfall of role agents generated class-level code. The mix of errors in the code changed.',
        question: 'Which errors grew under the waterfall?',
        a: 'Missing code blocks',
        b: 'Pure syntax errors',
        c: 'Semantic and validation',
        e: 'Unresolved import errors',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Role Agents'],
        explanation: 'A waterfall process split across role agents reorganized class-level code generation rather than improving it. Semantic and validation errors grew while missing code fell.'
    },
    {
        setup: 'Your team can spend this quarter on a new agent framework or on a newer language model.',
        question: 'Which change will likely move agent outcomes more?',
        a: 'The new framework',
        b: 'A longer prompt',
        c: 'The newer model',
        e: 'A bigger toolset',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Scaffolding'],
        explanation: 'Across thousands of trajectories, agents that shared a model agreed on far more tasks than agents that shared a framework. The framework gap shrank with each model generation. The model drives outcomes more than the framework around it.'
    },
    {
        setup: 'Your agent fails real repository tasks. You can improve its code reasoning or its environment and dependency setup.',
        question: 'Which investment targets the larger share of failures?',
        a: 'Code reasoning',
        b: 'Prompt wording',
        c: 'Environment setup',
        e: 'Output formatting',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Failure Modes'],
        explanation: 'On real repository tasks, more than half of agent failures came from environment setup and dependency resolution rather than from the code change. Even the best system solved only about half of the tasks.'
    },
    {
        setup: 'An agent plans step by step and checks each step only with its own assessment.',
        question: 'How did its token use compare with direct planning?',
        a: 'About the same',
        b: 'Slightly lower',
        c: 'Several times higher',
        e: 'Half as much',
        mmr: 200,
        tags: ['Agent Loops & Tools', 'Feedback Loops'],
        explanation: 'Step-wise planning with self-assessed feedback added only a few points over direct planning, at several times the tokens per solution. A loop pays off when its feedback comes from outside the model, such as a compiler or tests. This is one study, on a planning puzzle rather than code.'
    },
    {
        setup: 'A benchmark\'s reported resolution rate includes tasks whose solutions leaked into the issue text.',
        question: 'What happens to the rate once those tasks are removed?',
        a: 'Rises sharply',
        b: 'Stays the same',
        c: 'Falls sharply',
        e: 'Doubles overnight',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Contamination'],
        explanation: 'With leaked solutions and weakly tested cases removed, a GPT-4 era agent\'s SWE-bench resolution rate fell to about a third of what was reported. A second team also found exact ground-truth patches in issue text. Part of a reported rate is not real.'
    },
    {
        setup: 'Your agent\'s patch passes a benchmark\'s fixed tests. You then generate new tests from the task requirements.',
        question: 'How often did such passing patches fail the new tests?',
        a: 'Almost never',
        b: 'Nearly always',
        c: 'About a third',
        e: 'About 1 percent',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Verifier Gaps'],
        explanation: 'New tests generated from the requirements failed about a third of trials that the fixed tests had judged correct, and the resolution rate dropped accordingly. Passing a benchmark\'s fixed tests does not mean that the agent met the task.'
    },
    {
        setup: 'You compare two coding agents on a benchmark and run each task only once.',
        question: 'Which change makes that comparison more trustworthy?',
        a: 'Use fewer tasks',
        b: 'Raise the temperature',
        c: 'Run tasks repeatedly',
        e: 'Shorten each task',
        mmr: 200,
        tags: ['Verification & Benchmarks', 'Run Variance'],
        explanation: 'Single-run evaluation misranked models nearly a third of the time. Repeated runs also expose an agent\'s uncertainty, because tasks with many distinct paths were far less accurate. Fewer or shorter tasks give the comparison less to stand on.'
    },
    {
        setup: 'You approve an agent\'s command once, and the harness keeps that grant for the rest of the session.',
        question: 'What did audits find such session-scoped grants carried?',
        a: 'No effects',
        b: 'Fewer permissions',
        c: 'Unrecorded effects',
        e: 'Expired tokens',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Approval Scope'],
        explanation: 'An approval binds the decision to the invoked command, not to everything it sets off. Package hooks, MCP network calls and session-scoped grants carried effects that the approval record did not name, in audits of three agent harnesses.'
    },
    {
        setup: 'You build a labeled set of risky agent actions to tune your approval gate.',
        question: 'Whose risk labels do you collect for each action?',
        a: 'One expert',
        b: 'The agent itself',
        c: 'Several reviewers',
        e: 'A random draw',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Approval Gates'],
        explanation: 'Reviewers agreed only moderately on which agent actions were risky, so an approval gate has no single correct label to aim at. Labels from several reviewers show where they disagree. One person\'s labels hide that disagreement.'
    },
    {
        setup: 'Your guardrail blocks an agent\'s file-delete tool. The agent writes a script that deletes the files anyway.',
        question: 'Which enforcement layer still catches that script?',
        a: 'The tool layer',
        b: 'The system prompt',
        c: 'The OS kernel',
        e: 'The model weights',
        mmr: 200,
        tags: ['Guardrails & Permissions', 'Enforcement'],
        explanation: 'Guardrails that intercept tool calls miss actions that bypass the tool layer. Enforcement in the operating system kernel raised policy compliance on those indirect paths at a few percent overhead, in an author-built system.'
    },
    {
        setup: 'Your team plans to build an LLM summarizer for a coding agent\'s growing history of tool outputs.',
        question: 'Which simpler baseline do you test against it first?',
        a: 'Doubling the context',
        b: 'Adding more tools',
        c: 'Dropping old observations',
        e: 'Retrying each step',
        mmr: 200,
        tags: ['Context Files & Memory', 'Context Management'],
        explanation: 'Dropping old tool observations from a coding agent\'s context matched LLM summarization on solve rate, at about half the cost of the raw agent. The cheaper method is the baseline a summarizer has to beat.'
    },
    {
        setup: 'Your agent can draw on a curated corpus of skills written by a community of developers.',
        question: 'What did a curated community corpus do to pass rates?',
        a: 'Cut them sharply',
        b: 'Left them unchanged',
        c: 'Raised them modestly',
        e: 'Tripled them outright',
        mmr: 200,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'A curated community corpus added several points on a skills benchmark. Curated skills in general raised average pass rates clearly, with gains that varied widely by model and harness.'
    },
    {
        setup: 'Your agent loads a skill into its context but never invokes it during the task.',
        question: 'Can that uninvoked skill change the agent\'s behavior?',
        a: 'No, never',
        b: 'Only when invoked',
        c: 'Yes, it can',
        e: 'Only on errors',
        mmr: 200,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'A skill changed agent behavior just by being in context, even when it was never invoked, and skills also broke tasks that the agent solved without them. The belief that an agent ignores a skill that does not apply is what this corrects.'
    },
    {
        setup: 'Your CLI agent is hours into a long-horizon task and has lost its way.',
        question: 'Which intervention helped such long-horizon agents most?',
        a: 'Ask for self-correction',
        b: 'Raise the temperature',
        c: 'Inject a plan',
        e: 'Add more tools',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Human Guidance'],
        explanation: 'Human plan injection and guidance improved long-horizon CLI agents far more than self-correction did. Developers who worked with an agent incrementally also resolved more issues than with one-shot delegation.'
    },
    {
        setup: 'Users push back on agent output in half the turns. A manager wants to know how much agent code is kept.',
        question: 'Which measure answers the manager\'s question?',
        a: 'Pushback turn count',
        b: 'Total session length',
        c: 'Commit survival rate',
        e: 'Monthly token spend',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'In real coding-agent sessions, users pushed back in about half of all turns, yet more than half of agent-produced code survived into their commits. Pushback counts measure friction, not how much code users keep.'
    },
    {
        setup: 'Your assistant agent drafts a plan, you approve it, and then the agent executes it.',
        question: 'What do you do once you approve the plan?',
        a: 'Walk away',
        b: 'Stop reviewing',
        c: 'Stay involved',
        e: 'Skip testing',
        mmr: 200,
        tags: ['Delegation & Oversight', 'Plan Approval'],
        explanation: 'Users of a plan-then-execute agent trusted plausible but flawed plans, and the agent did well only with a high-quality plan and the user involved in execution. Approval of a plan does not by itself keep the run safe. The study used daily-assistant tasks, not coding.'
    },
    {
        setup: 'Two coding agents build separate features in one repository at the same time.',
        question: 'Roughly how did their joint success compare with working alone?',
        a: 'About the same',
        b: 'About 30 percent higher',
        c: 'About 30 percent lower',
        e: 'About 90 percent lower',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Parallel Agents'],
        explanation: 'Coding agents given separate features in one repository succeeded about 30 percent less together than alone, on average. Jammed communication, broken commitments and wrong expectations of the partner caused the failures.'
    },
    {
        setup: 'You keep the same model but give your agents a communication topology that mismatches the task.',
        question: 'What happens to their coordination success?',
        a: 'It improves',
        b: 'It stays',
        c: 'It collapses',
        e: 'It doubles',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Frameworks'],
        explanation: 'With the model held fixed, a mismatched communication topology in a multi-agent framework dropped coordination success from above nine in ten to below three in ten. The framework architecture changes results sharply.'
    },
    {
        setup: 'You split one repository task across parallel agents. Tightly linked code could land with different agents.',
        question: 'Which split beat a file-based parallel split?',
        a: 'By file size',
        b: 'By random draw',
        c: 'By code cohesion',
        e: 'By alphabetical order',
        mmr: 200,
        tags: ['Multi-Agent Coordination', 'Partitioning'],
        explanation: 'A partition by code cohesion before the agents started beat file-based parallel splits on pass rate, speed and cost, with the largest gains on dependency-dense projects. The system was built and evaluated by its authors.'
    },
];
exports.default = midQuestions;
