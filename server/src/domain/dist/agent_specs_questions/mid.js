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
    },
    {
        setup: 'Researchers stripped fields one at a time from issues given to Qwen and Gemma repair agents in 2026.',
        question: 'Which removed issue field hurt both repair models most?',
        a: 'Background prose',
        b: 'Reporter details',
        c: 'Localization cues',
        e: 'Version history',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Ablation'],
        explanation: 'In 2026 ablations on SWE-bench Pro, both Qwen and Gemma models depended on localization cues and the expected behavior. Concrete, executable content predicts agent success. Background prose, reporter details and version history are not the fields that carried the result.'
    },
    {
        setup: 'Your team rewards bug tickets that read well to humans, with long and readable descriptions.',
        question: 'How did readable descriptions relate to agent success?',
        a: 'Large boost',
        b: 'Moderate boost',
        c: 'Little benefit',
        e: 'Doubled success',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Readability'],
        explanation: 'Across 87 repair agents in 2026, qualities taught for human bug reports, such as a readable description, contributed little. Some correlated with lower success, and longer reports went with lower odds of resolution. Readability for people is not what agents use.'
    },
    {
        setup: 'On data-science tasks with a missing detail, an agent may ask one clarifying question before coding.',
        question: 'What did one question do to data-science results?',
        a: 'Nothing measurable',
        b: 'Slight loss',
        c: 'Clear gain',
        e: 'Only slower',
        mmr: 200,
        tags: ['Gaps & Clarification', 'One Question'],
        explanation: 'A 2026 study on data-science tasks found that one clarifying question raised results. It agrees with three other studies from 2024 to 2026. In each, access to the user lifted performance on underspecified tasks.'
    },
    {
        setup: 'An 8B clarification module learned which missing details predict success. It matched GPT-5\'s resolution rate on underspecified issues.',
        question: 'How many questions did the module ask, against GPT-5?',
        a: 'Many more',
        b: 'Same number',
        c: 'Clearly fewer',
        e: 'Zero questions',
        mmr: 200,
        tags: ['Gaps & Clarification', 'Small Module'],
        explanation: 'In one 2026 study with simulated users, the 8B module asked 41 percent fewer questions than GPT-5 for the same resolution rate. Task relevance and what a user can realistically answer were the properties that mattered. Not all missing information matters equally.'
    },
    {
        setup: 'Researchers sampled code many times per task and kept tasks where all samples agreed but were wrong.',
        question: 'What did injected under-specification do to such tasks?',
        a: 'Removed them',
        b: 'Halved them',
        c: 'Multiplied them',
        e: 'Left them unchanged',
        mmr: 200,
        tags: ['Gaps & Clarification', 'Coherent Errors'],
        explanation: 'A 2026 study found coherent but wrong code on a share of MBPP, HumanEval and LiveCodeBench tasks. Injecting under-specification gave over 5 times as many. Models collapse onto one wrong reading and repeat it.'
    },
    {
        setup: 'A 2026 case study gave a reasoning-and-acting agent an architecture document before it wrote any code.',
        question: 'What did the architecture document improve?',
        a: 'Response speed',
        b: 'Token cost',
        c: 'Design conformance',
        e: 'Tool usage',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Architecture Document'],
        explanation: 'A 2026 three-experiment case study found that an architecture document improved a ReAct agent\'s architectural conformance. An implementation plan made from it further improved correctness and modularity. Speed, cost and tool use were not the reported gains.'
    },
    {
        setup: 'In a 2023 GPT-4 study, baseline agents got the same repository context as a planner, but no dependency-aware plan of edits.',
        question: 'How many of seven repositories did the baselines pass?',
        a: 'Most of them',
        b: 'About half',
        c: 'None of them',
        e: 'All of them',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Plan-Free Baselines'],
        explanation: 'In a 2023 GPT-4 era study on C# package migration and Python edits, the planned approach made 5 of 7 repositories build and pass checks. Baselines with the same context and no plan made none. Context alone did not replace the plan.'
    },
    {
        setup: 'A planner hands Qwen 2.5 Coder a plan grounded in the repository\'s real symbols, inside a 128K context window.',
        question: 'How much of that context window did the plan use?',
        a: 'About half',
        b: 'Nearly all',
        c: 'Under 5 percent',
        e: 'About a quarter',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Plan Footprint'],
        explanation: 'In a 2025 study on LongCodeArena, a plan grounded in real symbols used under 5 percent of a 128K context window. It matched GPT-4o given the whole repository in context. A good plan is a compact hand-off.'
    },
    {
        setup: 'A 2024 study ranked GPT-4-era agent patches by whether they pass a generated test that reproduces the reported issue.',
        question: 'What did reproduction-test filtering do to fix precision?',
        a: 'About halved',
        b: 'About the same',
        c: 'About doubled',
        e: 'Roughly tenfold',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Fix Precision'],
        explanation: 'A 2024 study with GPT-4-era code agents generated tests that reproduce each reported GitHub issue. Used as a filter, those tests doubled the precision of SWE-Agent\'s fixes. A reproduction test is an effective acceptance check.'
    },
    {
        setup: 'A teammate believes that agents which write more of their own tests resolve more issues.',
        question: 'How did resolved and unresolved tasks compare on test writing?',
        a: 'Resolved wrote more',
        b: 'Unresolved wrote more',
        c: 'Similar rates',
        e: 'Resolved wrote none',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Test-Writing Rates'],
        explanation: 'A 2026 study of six strong LLMs, including GPT-5.2, compared resolved and unresolved SWE-bench Verified tasks. Their test-writing rates were similar. Agent tests were mostly print statements, not assertions, so the count of tests says little about success.'
    },
    {
        setup: 'A study generated whole classes against given method-level tests, in dependency order with bounded repair.',
        question: 'At best, what share of classes came out fully correct?',
        a: 'Under 20 percent',
        b: 'About 40 percent',
        c: 'About 70 percent',
        e: 'Every single class',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Class Correctness'],
        explanation: 'ClassEval-TDD, a 2026 study, tested eight LLMs on a cleaned class-level benchmark. Method-by-method generation against given tests reached up to 71 percent fully correct classes. That was 12 to 26 points above the best direct-generation strategy.'
    },
    {
        setup: 'A replicated inspection experiment gave GPT-4-Turbo a requirements document. A teammate expects it to replace the inspectors.',
        question: 'How did GPT-4-Turbo\'s deficits compare with the sample solution?',
        a: 'Always matched',
        b: 'Mostly matched',
        c: 'Rarely matched',
        e: 'Exceeded it',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'Inspection'],
        explanation: 'In a 2024 replicated inspection experiment, GPT-4-Turbo reported few deficits, and they rarely matched the sample solution. Three other studies agree that LLMs find about half of expert issues. That is not a replacement for inspectors.'
    },
    {
        setup: 'GPT-4 reviews an industrial requirements specification zero-shot, with no examples in the prompt.',
        question: 'Which issue type did GPT-4 handle best?',
        a: 'Ambiguous requirements',
        b: 'Cross-section conflicts',
        c: 'Incomplete requirements',
        e: 'Inconsistent requirements',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'Missed Issues'],
        explanation: 'Zero-shot GPT-4 on one industrial SRS in 2024 did best on incompleteness, with precision 0.61. It did worse on ambiguity and inconsistency, and it could not cross-reference across the document.'
    },
    {
        setup: 'On 182 industrial user stories, GPT-5-mini found more defects than AQUSA, a rule-based story checker.',
        question: 'What came with the LLM checker\'s higher recall?',
        a: 'Perfect precision',
        b: 'Zero hallucinations',
        c: 'False alarms',
        e: 'Fewer findings',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'Story Checkers'],
        explanation: 'In 2026, GPT-5-mini reached recall 0.81 while AQUSA had the better precision. The LLM raised more false positives, and GPT-5 hallucinated. Neither checker suffices alone.'
    },
    {
        setup: 'GPT-5.1 scores 49 industrial user stories against INVEST, a checklist for good stories, and experts score them too.',
        question: 'How closely did GPT-5.1 INVEST scores match experts?',
        a: 'Near perfect',
        b: 'Zero agreement',
        c: 'Only moderate',
        e: 'Reversed ranking',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'INVEST Scoring'],
        explanation: 'In one 2026 replication, rank correlations with experts were about 0.53 to 0.65. GPT-5.1 scored Independent and Small more strictly. Agreement was real but moderate.'
    },
    {
        setup: 'A teammate says a strong spec makes the model irrelevant. You test five equivalent formats of one architecture spec on six models.',
        question: 'Where did the spec format matter most?',
        a: 'Strongest models',
        b: 'Each model alike',
        c: 'Weaker models',
        e: 'Neither group',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Model Strength'],
        explanation: 'A 2026 study ran six models from Anthropic, OpenAI and Google over five informationally equivalent formats. On the strongest models the format barely changed quality. On weaker models it changed quality a lot, so the model still matters with a fixed spec.'
    },
    {
        setup: 'In a 2024 study, a model read code whose documentation was incomplete or missing, but never wrong.',
        question: 'How did those documentation gaps affect code understanding?',
        a: 'Large harm',
        b: 'Large help',
        c: 'Negligible effect',
        e: 'Moderate harm',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Missing Docs'],
        explanation: 'The 2024 study found no significant effect from incomplete or missing documentation on code understanding. Incorrect documentation was the case that greatly hindered the model. The study used code-understanding and completion tasks, not full agent runs.'
    },
    {
        setup: 'A manager expects spec-first agent work to cut the team\'s planning and review time.',
        question: 'What did practitioners report about planning and review costs?',
        a: 'Fell sharply',
        b: 'Stayed flat',
        c: 'Went up',
        e: 'Vanished',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Upstream Effort'],
        explanation: 'A 2026 interview study found that spec-first work gave more reliable agent behavior together with higher planning and review costs. The effort moves upstream rather than disappearing. A 2026 practice report found about twice as many documentation commits as feature commits.'
    },
];
exports.default = midQuestions;
