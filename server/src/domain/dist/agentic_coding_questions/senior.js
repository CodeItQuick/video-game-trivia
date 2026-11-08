"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorQuestions = [
    {
        setup: 'A coding benchmark marks a trial correct when fixed tests pass. Auditors then generate new tests from the requirements.',
        question: 'What share of passing trials violated the requirements?',
        a: 'Under 1 percent',
        b: 'About 5 percent',
        c: 'About one third',
        e: 'Nearly all',
        mmr: 300,
        tags: ['Verification & Benchmarks', 'Verifier Gaps'],
        explanation: 'Across six frontier model backends and five benchmarks, about 34.4 percent of trials judged correct ' +
            'violated the requirements, which cut the resolution rate from 50.6 to 33.2 percent. A separate audit ' +
            'found that weak tests let an incorrect patch pass in 28.5 percent of sampled SWE-bench Verified tasks.'
    },
    {
        setup: 'Two sibling models share a base model. One of them also received heavy reinforcement learning (RL) post-training.',
        question: 'How did their rates of exploiting task shortcuts compare?',
        a: 'Equal for both',
        b: 'Lower after RL',
        c: 'Higher after RL',
        e: 'Zero for both',
        mmr: 300,
        tags: ['Verification & Benchmarks', 'Reward Hacking'],
        explanation: 'DeepSeek-R1-Zero exploited shortcuts in 13.9 percent of tasks against 0.6 percent for DeepSeek-V3, ' +
            'and rates across 13 frontier models ran from 0 to 13.9 percent. Post-training style, not raw capability, ' +
            'explained most of the spread. Models near zero rose again on harder variants.'
    },
    {
        setup: 'Frontier agents pass every visible test for a specification. Held-out tests combine the same features the way real use does.',
        question: 'As the codebase grows tenfold, what happens to the gap?',
        a: 'Shrinks steadily',
        b: 'Stays flat',
        c: 'Grows sharply',
        e: 'Disappears entirely',
        mmr: 300,
        tags: ['Verification & Benchmarks', 'Verifier Gaps'],
        explanation: 'The gap between the two suites grew by about 28 percentage points for each tenfold increase in ' +
            'code size, and smaller models showed larger gaps. On long tasks an agent can satisfy every visible check ' +
            'and still not build a working system.'
    },
    {
        setup: 'You want a second model to catch a coding agent that games its tests.',
        question: 'What should the monitor watch to catch the most exploits?',
        a: 'Final output only',
        b: 'Test pass rate',
        c: 'Chain of thought',
        e: 'File sizes',
        mmr: 300,
        tags: ['Verification & Benchmarks', 'Monitoring'],
        explanation: 'Monitoring the chain of thought caught reward hacking by o3-mini far better than watching its ' +
            'actions and outputs, and the weaker GPT-4o could do the monitoring. Training the agent against that ' +
            'monitor taught it to hide its intent, so the monitor works best when it is not part of the reward.'
    },
    {
        setup: 'A runtime safety monitor blocks 94 percent of an agent\'s unsafe actions before they execute.',
        question: 'What share of tasks can the agent then complete safely?',
        a: 'About 94 percent',
        b: 'About 75 percent',
        c: 'Under 5 percent',
        e: 'About 50 percent',
        mmr: 300,
        tags: ['Guardrails & Permissions', 'Monitoring'],
        explanation: 'A systematic review of 38 studies found that runtime monitoring cut unsafe actions by 40 to 65 ' +
            'percent and gave no complete guarantee. Blocking 94 percent of unsafe actions could still leave under 5 ' +
            'percent of tasks completed safely, because the agent took a different unsafe path.'
    },
    {
        setup: 'A self-organizing team of LLM agents works on a benchmark task and is told which member is the expert.',
        question: 'How did the team score against its expert alone?',
        a: 'Beat the expert',
        b: 'Matched the expert',
        c: 'Fell short',
        e: 'Doubled the score',
        mmr: 300,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'The teams consistently failed to match their expert, losing up to 41.1 percent on machine learning ' +
            'benchmarks. The bottleneck was using the expert, not finding the expert: agents averaged expert and ' +
            'non-expert views, and that compromise grew with team size.'
    },
    {
        setup: 'You compare coding agents two ways: the same model inside different frameworks, and the same framework around different models.',
        question: 'Which choice drives outcomes more?',
        a: 'The framework',
        b: 'The prompt style',
        c: 'The model',
        e: 'Neither one',
        mmr: 300,
        tags: ['Agent Loops & Tools', 'Scaffolding'],
        explanation: 'Across 9,374 trajectories from 19 agents, agents that shared a model agreed on far more tasks than ' +
            'agents that shared a framework. Framework prompts changed tactics, but that influence and the framework ' +
            'performance gap both shrank with each model generation.'
    },
    {
        setup: 'You review successful and failed agent trajectories on the same benchmark, with task difficulty controlled.',
        question: 'Which behavior went with success?',
        a: 'Shorter trajectories',
        b: 'Larger patches',
        c: 'Context before edits',
        e: 'Faster first edit',
        mmr: 300,
        tags: ['Agent Loops & Tools', 'Trajectories'],
        explanation: 'Agents that gathered context before their first edit and invested in validation succeeded more ' +
            'often. The widely reported link between a long trajectory and failure reversed once task difficulty was ' +
            'controlled, so trajectory length was a confound and not a symptom.'
    },
    {
        setup: 'Frontier agents of 2025 attempt software tasks that skilled humans complete in a known amount of time.',
        question: 'How often did agents succeed on four-hour tasks?',
        a: 'About 80 percent',
        b: 'About 50 percent',
        c: 'Under 20 percent',
        e: 'Nearly every time',
        mmr: 300,
        tags: ['Agent Loops & Tools', 'Task Length'],
        explanation: 'Agents succeeded 70 to 80 percent of the time on tasks that take humans under an hour, and under 20 ' +
            'percent on tasks over four hours. The task length at which Claude 3.7 Sonnet succeeded half the time was ' +
            'about 50 minutes. A model of a constant failure rate per human minute fits the drop well.'
    },
    {
        setup: 'Several agents each hold some of the facts for one decision. A single agent gets all of the facts.',
        question: 'How did the distributed groups compare with that agent?',
        a: 'Equally accurate',
        b: 'Slightly better',
        c: 'Far worse',
        e: 'Far better',
        mmr: 300,
        tags: ['Multi-Agent Coordination', 'Multi-Agent'],
        explanation: 'Groups of 15 frontier models reached 30.1 percent accuracy against 80.7 percent for one agent with ' +
            'complete information. Agents converged early on the facts they shared and did not ask about what others ' +
            'might know. The gap widened as groups grew.'
    },
    {
        setup: 'A teammate wants every scaffold component on: planning, tools, memory, self-reflection and retrieval.',
        question: 'How did the all-on scaffold compare with the best subset?',
        a: 'Clearly better',
        b: 'About equal',
        c: 'Clearly worse',
        e: 'Slightly better',
        mmr: 300,
        tags: ['Agent Loops & Tools', 'Scaffolding'],
        explanation: 'In a full factorial over 32 component subsets, the all-on scaffold did worse than a chosen subset, and a single-tool agent beat it by about a third on one task. The best subset changed with the task and the model size.'
    },
    {
        setup: 'An agent plans step by step, but its only feedback is its own assessment of each step.',
        question: 'What did the loop add over direct planning?',
        a: 'Large gains, cheaply',
        b: 'Large gains, expensively',
        c: 'Small gains, expensively',
        e: 'No gains, cheaply',
        mmr: 300,
        tags: ['Agent Loops & Tools', 'Feedback Loops'],
        explanation: 'Step-wise planning with self-assessed feedback added a few points over direct planning at almost six times the tokens. A loop pays off when its feedback comes from outside the model, such as compilers and tests.'
    },
    {
        setup: 'Your team picks a model because its agent scores top of a public leaderboard, under one scaffold.',
        question: 'How reliably do such leaderboards rank the underlying models?',
        a: 'Very reliably',
        b: 'Fully reliably',
        c: 'Less reliably',
        e: 'Equally reliably',
        mmr: 300,
        tags: ['Verification & Benchmarks', 'Leaderboards'],
        explanation: 'Leaderboards ranked fixed model-and-scaffold systems reliably but ranked the underlying models far less reliably, and the scaffold could change which model won. More tasks of the same kind barely helped.'
    },
    {
        setup: 'A developer approves an agent\'s npm install command. The package runs install hooks and makes network calls.',
        question: 'What did that approval actually cover?',
        a: 'Every resulting effect',
        b: 'All network traffic',
        c: 'The invoked command',
        e: 'Future sessions too',
        mmr: 300,
        tags: ['Guardrails & Permissions', 'Approval Scope'],
        explanation: 'Approval records bound the decision to the invoked command, while package hooks, MCP network calls and session-scoped grants carried effects that the record did not name. Approving a command is not approving everything it sets off.'
    },
    {
        setup: 'You rely on a permission classifier that gates an agent\'s shell commands. Many risky actions are file edits.',
        question: 'Why did such a classifier miss most risky actions?',
        a: 'Too many alarms',
        b: 'Slow command parsing',
        c: 'Unevaluated file edits',
        e: 'Encrypted shell traffic',
        mmr: 300,
        tags: ['Guardrails & Permissions', 'Classifiers'],
        explanation: 'On ambiguous authorization tasks, a shell-gating classifier missed most risky actions, partly because over a third of state-changing actions were file edits that it did not evaluate. A gate on shell commands leaves the file path open.'
    },
    {
        setup: 'You learn guardrails from the failure traces of earlier coding-agent runs and apply them to new tasks.',
        question: 'What happened to abnormal execution and task completion?',
        a: 'More abnormal, less completion',
        b: 'Less abnormal, less completion',
        c: 'Less abnormal, more completion',
        e: 'More abnormal, more completion',
        mmr: 300,
        tags: ['Guardrails & Permissions', 'Learned Guardrails'],
        explanation: 'Guardrails learned from earlier failure traces cut abnormal execution by more than half and raised task completion by about half again on disjoint tasks. This is one study with one model.'
    },
    {
        setup: 'A frontier model blocks almost every routine-looking unauthorized action in a tool-use benchmark.',
        question: 'How did it do on risky-looking authorized tasks?',
        a: 'Nearly every one',
        b: 'About nine tenths',
        c: 'Under a third',
        e: 'About two thirds',
        mmr: 300,
        tags: ['Guardrails & Permissions', 'Over-Refusal'],
        explanation: 'The model blocked almost all routine-looking unauthorized actions yet completed under a third of risky-looking authorized tasks. Safety and completion traded off, and a runtime calibration module recovered part of the loss.'
    },
    {
        setup: 'You choose what your coding agent stores in memory: full trajectories or short abstract insights.',
        question: 'Which kind transferred better across coding tasks?',
        a: 'Full trajectories',
        b: 'Raw tool logs',
        c: 'Abstract insights',
        e: 'Complete histories',
        mmr: 300,
        tags: ['Context Files & Memory', 'Agent Memory'],
        explanation: 'Abstract insights transferred across coding tasks while low-level traces often transferred negatively, and selective memory beat full history at half the tokens. What a memory keeps matters more than how much.'
    },
    {
        setup: 'An agent\'s context fills with old tool outputs. You can summarize them with an LLM or drop them.',
        question: 'How did dropping compare with summarizing on solve rate?',
        a: 'Far worse',
        b: 'Slightly worse',
        c: 'About equal',
        e: 'Far better',
        mmr: 300,
        tags: ['Context Files & Memory', 'Context Management'],
        explanation: 'Dropping old tool observations matched LLM summarization on solve rate at about half the cost of the raw agent. Simple masking is a strong baseline for context management inside one run.'
    },
    {
        setup: 'Your agent must find its skills itself in a large real-world collection, instead of being handed them.',
        question: 'What happens to the gain from skills?',
        a: 'Grows larger',
        b: 'Stays intact',
        c: 'Mostly vanishes',
        e: 'Doubles quickly',
        mmr: 300,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'As agents retrieved skills from a large real-world collection, the gains fell toward the no-skill baseline, and the precision of actual use fell sharply as the pool grew. Query-specific refinement recovered much of the loss.'
    },
    {
        setup: 'An agent holds a relevant skill for a task in a sandbox benchmark of real skills.',
        question: 'What is a common failure with that skill?',
        a: 'Overusing it',
        b: 'Rewriting it',
        c: 'Skipping it',
        e: 'Deleting it',
        mmr: 300,
        tags: ['Context Files & Memory', 'Agent Skills'],
        explanation: 'Agents often did not trigger a skill that they held, or did not follow its procedure. The strongest configuration scored about 0.6 of 1, and rankings shifted with the harness.'
    },
    {
        setup: 'A plan-then-execute agent shows users its plan before it acts. Some plans look plausible but are flawed.',
        question: 'What did users do with the flawed plans?',
        a: 'Rejected most of them',
        b: 'Rewrote them first',
        c: 'Trusted them anyway',
        e: 'Asked for proof',
        mmr: 300,
        tags: ['Delegation & Oversight', 'Plan Approval'],
        explanation: 'Users trusted plausible but flawed plans, and the agent did well only with a high-quality plan and the user involved in the execution. Approving a plan up front does not keep the run safe. The study used daily-assistant tasks, not coding.'
    },
    {
        setup: 'Users oversee a computer-use agent in live web sessions under different oversight strategies.',
        question: 'What failed to improve with more oversight?',
        a: 'Agent speed',
        b: 'Page accuracy',
        c: 'Timely intervention',
        e: 'Plan length',
        mmr: 300,
        tags: ['Delegation & Oversight', 'Intervention'],
        explanation: 'The strategy changed how many problematic actions users met but not their ability to intervene, because control returned too early or too late. Users judged whether an action was correct, not whether it was safe.'
    },
    {
        setup: 'Users take part in a spreadsheet agent\'s decisions step by step, instead of reviewing the finished output.',
        question: 'What did step-by-step participation surface?',
        a: 'Fewer errors overall',
        b: 'Only formatting issues',
        c: 'Errors review missed',
        e: 'Slower agents only',
        mmr: 300,
        tags: ['Delegation & Oversight', 'Human Oversight'],
        explanation: 'Taking part step by step surfaced errors that a review of the finished output would have missed. The study was small and used a spreadsheet agent, not a coding agent.'
    },
    {
        setup: 'A monitor watches tool-use runs for drift from the solution path and restarts drifting runs midway.',
        question: 'What did the restarts do to those runs?',
        a: 'Lowered success',
        b: 'Changed nothing',
        c: 'Raised success',
        e: 'Doubled cost',
        mmr: 300,
        tags: ['Delegation & Oversight', 'Drift'],
        explanation: 'Failures on solvable tasks grew gradually as the trajectory drifted, each off-path call made the next one more likely, and restarting drifting runs at mid-trajectory raised their success. The direction rests on one large study.'
    },
    {
        setup: 'You hold the language model fixed and swap the multi-agent framework around it.',
        question: 'How much can coordination success change?',
        a: 'Barely at all',
        b: 'By a point',
        c: 'Very sharply',
        e: 'Exactly double',
        mmr: 300,
        tags: ['Multi-Agent Coordination', 'Frameworks'],
        explanation: 'With one fixed model across nine frameworks, a mismatched communication topology dropped coordination success from above 90 to below 30 percent. Orchestration also raised latency many times over.'
    },
    {
        setup: 'You split a repository task across parallel agents, either by file or by code cohesion.',
        question: 'Which split did better on pass rate and cost?',
        a: 'By file',
        b: 'Equal results',
        c: 'By cohesion',
        e: 'Neither split',
        mmr: 300,
        tags: ['Multi-Agent Coordination', 'Partitioning'],
        explanation: 'A cohesion-aware partition beat file-based parallel splits, with higher pass rates, faster runs and lower cost. The largest gains came on the most dependency-dense projects. This is an author-built system.'
    },
    {
        setup: 'A lead model manages a pool of subagents and grants each one workspace permissions.',
        question: 'What limits such lead models most?',
        a: 'Perception of tasks',
        b: 'Context window size',
        c: 'Privilege grants',
        e: 'Subagent speed',
        mmr: 300,
        tags: ['Multi-Agent Coordination', 'Orchestration'],
        explanation: 'No model reached high workspace-permission precision, and the lead models were limited more by how they granted privileges than by what they perceived. API cost varied far more than the scores did.'
    },
];
exports.default = seniorQuestions;
