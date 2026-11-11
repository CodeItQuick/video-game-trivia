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
    {
        setup: 'A teammate says only the facts in an issue matter to agents, never its layout.',
        question: 'What did layout-only ablations on two open models show?',
        a: 'Unchanged rates',
        b: 'Higher rates',
        c: 'Lower rates',
        e: 'Random swings',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Layout'],
        explanation: 'Ablations on two open models in 2026 flattened lists or removed section headers while keeping every word. Solve rates fell. Layout carries information for the agent, so the teammate is wrong.'
    },
    {
        setup: 'A 2026 study added a security context to the prompts of five LLMs across four languages.',
        question: 'What did the security context change about the CWEs?',
        a: 'How many',
        b: 'Nothing measurable',
        c: 'Which categories',
        e: 'Both together',
        mmr: 200,
        tags: ['Spec Content & Structure', 'CWE Mix'],
        explanation: 'The 2026 study found no statistically significant drop in vulnerability frequency or density. The security context changed which CWE categories appeared, not how many. So the count did not move, and something still changed.'
    },
    {
        setup: 'Your SQL task prompt names the CWE number for injection but gives no steps to avoid it.',
        question: 'How much did a bare CWE label cut vulnerabilities?',
        a: 'Large drop',
        b: 'Moderate drop',
        c: 'Negligible drop',
        e: 'Complete fix',
        mmr: 200,
        tags: ['Spec Content & Structure', 'CWE Label'],
        explanation: 'A 2026 study with gpt-5, claude-4.5 and gemini-2.5 found that a CWE-labelled prompt without mitigation steps gave no significant gain. Task-specific mitigation guidance cut findings by more than half. The label alone does not tell the model what to do.'
    },
    {
        setup: 'A 2026 clarification method keeps a question only if two plausible answers give programs that behave differently.',
        question: 'How did this behavior filter compare with baseline methods?',
        a: 'Clearly worse',
        b: 'Slightly worse',
        c: 'Clearly better',
        e: 'Equally good',
        mmr: 200,
        tags: ['Gaps & Clarification', 'Behavior Filter'],
        explanation: 'The 2026 method kept only questions whose answers change program behavior. It beat the best baseline by 13.88 F1 points with all four coding agents tested. Questions about details the agent can recover add little.'
    },
    {
        setup: 'A 7B code model learned a budget-limited policy for when to ask. It asked less often than unrestricted asking.',
        question: 'What happened to the budgeted model\'s accuracy?',
        a: 'Fell sharply',
        b: 'Fell slightly',
        c: 'Went up',
        e: 'Stayed flat',
        mmr: 200,
        tags: ['Gaps & Clarification', 'Question Budget'],
        explanation: 'On HumanEvalComm in 2026, a budget-constrained policy for Qwen2.5-Coder-7B got higher accuracy at a lower clarification rate. Accuracy followed a log-shaped curve against the number of questions. More questions give diminishing returns.'
    },
    {
        setup: 'For security-critical prompts, one pipeline blocked generation until a completeness check passed. Another clarified adaptively with no gate.',
        question: 'What did the completeness gate do to critical omissions?',
        a: 'Raised them',
        b: 'Kept them level',
        c: 'Cut them',
        e: 'Hid them',
        mmr: 200,
        tags: ['Gaps & Clarification', 'Completeness Gate'],
        explanation: 'A 2026 study of 100 deliberately ambiguous prompts in security-critical domains found that the completeness gate cut critical omissions against adaptive clarification. The model is not named, and the study is small. A checklist study points the same way.'
    },
    {
        setup: 'A 2026 study compared agents that act freely with executors that enforce the declared plan.',
        question: 'What did plan enforcement do to SWE-bench Verified success?',
        a: 'Lowered it',
        b: 'Stalled it',
        c: 'Raised it',
        e: 'Halved it',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Plan Enforcement'],
        explanation: 'Only 22 to 45 percent of plan-then-act runs kept the declared plan structure across three models in 2026. Executors that enforced the plan raised SWE-bench Verified success from 0.36 to 0.44. Keeping to the plan was worth points.'
    },
    {
        setup: 'A 2025 study ran three agent architectures on one foundation model across realistic development projects.',
        question: 'What did project success depend on?',
        a: 'Prompt tone',
        b: 'Output length',
        c: 'Decomposition strategy',
        e: 'Model temperature',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Agent Architectures'],
        explanation: 'End-to-end agents fulfilled about half of the requirements in this 2025 study, and success depended on the decomposition strategy. The main bottlenecks were omitted requirements and weak self-verification. Tone, length and temperature were not the reported factors.'
    },
    {
        setup: 'On 2026 new-feature tasks, models received ground-truth requirement and plan artifacts from merged pull requests.',
        question: 'Where did feature performance end up with those artifacts?',
        a: 'Near perfect',
        b: 'Unchanged',
        c: 'Still low',
        e: 'Mostly solved',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Ground-Truth Artifacts'],
        explanation: 'On NFEI, built from real merged feature pull requests, ground-truth requirement and plan artifacts added about 18 points absolute in 2026. Feature performance still stayed low. Even a plan from the real solution did not make feature work easy.'
    },
    {
        setup: 'A 2026 study had models write tests either before seeing the code or after seeing faulty code.',
        question: 'Why did post-code tests catch fewer faults?',
        a: 'Too few tests',
        b: 'Slow test runs',
        c: 'Copied code faults',
        e: 'Bad test names',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Fault Replication'],
        explanation: 'The 2026 study found that faults in the code were replicated in tests generated after it. Those tests detected 14 percent of faults, against 25 percent when generated independently. The abstract does not name the models.'
    },
    {
        setup: 'A teammate wants test-driven development instructions to cut regressions. A 2026 study told an open-weight Qwen agent which tests cover its change.',
        question: 'How far did that test map cut regressions?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'About 70 percent',
        e: 'Fully 100 percent',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Test-To-Code Map'],
        explanation: 'A 2026 study on SWE-bench Verified with Qwen3-Coder 30B told the agent which tests cover the changed code. Regressions fell by 70 percent, from 6.08 to 1.82 percent. TDD instructions without that context raised regressions to 9.94 percent.'
    },
    {
        setup: 'Frontier agents got a detailed spec, built an app, and wrote a test suite for it.',
        question: 'Which gap did the agent test suites show?',
        a: 'Too many tests',
        b: 'Flaky assertions',
        c: 'Missed input combinations',
        e: 'Slow execution',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Mutation Score'],
        explanation: 'TestSuiteBench, 2026, covered 165 open-source applications. Agent suites missed input combinations, were smaller than the reference suites, and scored below 60 percent on mutation. Most agent tests passed on the reference code.'
    },
    {
        setup: 'Seven LLMs interviewed simulated users to elicit website requirements, and researchers tracked which questions surfaced implicit needs.',
        question: 'When did the interviewers\' effective questions arrive?',
        a: 'At the start',
        b: 'Evenly throughout',
        c: 'Late in dialogue',
        e: 'Never at all',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'Question Timing'],
        explanation: 'Across 101 scenarios in 2026, the effective questions arrived late in the dialogue. The interviewers elicited fewer than half of the implicit requirements. Simulated users were used throughout.'
    },
    {
        setup: 'ChatGPT-5 drafts requirements from an interview transcript alone. Researchers score its non-functional requirements, such as speed and security, by F1.',
        question: 'What NFR F1 did the transcript-only draft reach?',
        a: 'Over 90 percent',
        b: 'About two thirds',
        c: 'About a third',
        e: 'Under 5 percent',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'NFR Coverage'],
        explanation: 'In small case studies from one research group, transcript-only elicitation reached an NFR F1 of 37 percent for ChatGPT-5 and 33 percent for DeepSeek-V3. Adding an analogous system\'s artifacts and a softgoal graph raised it to 67 and 62 percent. Transcripts alone under-cover these requirements.'
    },
    {
        setup: 'You guide GPT-4o with a list of common interviewer mistakes before it writes follow-up questions.',
        question: 'What did mistake-type guidance do to GPT-4o\'s questions?',
        a: 'Zero effect',
        b: 'Made worse',
        c: 'Beat humans',
        e: 'Went off topic',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'Follow-up Questions'],
        explanation: 'In two 2025 experiments, GPT-4o follow-up questions were no worse than human ones. Guided by known interviewer-mistake types, they beat the human-written questions. This rests on one study.'
    },
    {
        setup: 'To save money, you hand your spec to a cheaper mid-tier model instead of the frontier one.',
        question: 'What happened to token use in compile-and-debug loops?',
        a: 'Fell sharply',
        b: 'Stayed equal',
        c: 'Went higher',
        e: 'Fell slightly',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Token Cost'],
        explanation: 'A 2026 study of six models in 90 trials found that mid-tier models in compile-and-debug loops consumed more tokens than frontier models. They also produced worse output. A cheaper model does not reliably save tokens on the same spec.'
    },
    {
        setup: 'An agent checks whether a method matches its documentation. Sometimes the doc changed, sometimes only the code changed.',
        question: 'How did drift detection change when only code changed?',
        a: 'Rose sharply',
        b: 'Stayed level',
        c: 'Fell sharply',
        e: 'Rose slightly',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Drift Detection'],
        explanation: 'A 2026 study of seven LLMs on 456 Java method bundles found documentation faults detected at 67 to 94 percent. When only the implementation changed, detection fell by 21 to 43 points. Models notice changed text far better than changed code.'
    },
    {
        setup: 'Your team keeps agent specs beside the code that the agent writes from them.',
        question: 'When do practitioners mostly check spec against code?',
        a: 'Per commit',
        b: 'Each morning',
        c: 'When finished',
        e: 'Never checked',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Spec Checks'],
        explanation: 'A 2026 interview and repository study found that practitioners check the specification against the code mainly when a change is finished. They do not check it continuously. The evidence is qualitative.'
    },
    {
        setup: 'A 2026 study fed eight LLMs requirements with ambiguous security context or under-specified operational details.',
        question: 'How much ambiguous-requirement output was vulnerable?',
        a: 'About a tenth',
        b: 'About a quarter',
        c: 'Over half',
        e: 'About a third',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Ambiguous Requirements'],
        explanation: 'Across 2,700 cases in 2026, every model averaged over 56 percent vulnerable output under these conditions. That is far above a tenth, a quarter or a third. Incomplete specifications make insecure code more likely.'
    },
    {
        setup: 'Your team debates switching models or adding security guidance to every coding prompt.',
        question: 'Which had the larger effect on code vulnerabilities?',
        a: 'The security guidance',
        b: 'Neither of them',
        c: 'The model choice',
        e: 'Both about equally',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Model Choice'],
        explanation: 'A 2025 study of several commercial LLMs found that the model had the largest effect on the security of generated code. Guidance still reduced vulnerabilities, but less. It is one study, so it supports the direction, not a size.'
    },
    {
        setup: 'A 2026 case study gave a ReAct-style agent the architecture document as a first-class input.',
        question: 'What happened to architectural conformance with the document?',
        a: 'Clear drop',
        b: 'Flat result',
        c: 'Large gain',
        e: 'Random swings',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Conformance'],
        explanation: 'The 2026 case study, with three experiments, found that the architecture document substantially improved the conformance of generated code. It is one study, and the model is not named in the abstract. No drop or flat result was reported.'
    },
    {
        setup: 'Claude Code, Codex and OpenCode ran on real repository requests in 2026. Each failed run was traced to its failure point.',
        question: 'How many runs failed at recovering implicit requirements?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'Roughly a third',
        e: 'Nearly all',
        mmr: 200,
        tags: ['Gaps & Clarification', 'Failure Point'],
        explanation: 'On 163 real repository tasks in 2026, recovering implicit requirements was the main point of failure, in 24.5 to 46.0 percent of runs. The average resolved rate was 31.5 percent. It is one benchmark.'
    },
    {
        setup: 'Researchers sorted why failed code samples reasoned badly. External causes included unclear requirements, and internal causes were reasoning flaws.',
        question: 'How common were external causes against internal ones?',
        a: 'Far rarer',
        b: 'Slightly rarer',
        c: 'More common',
        e: 'Never seen',
        mmr: 200,
        tags: ['Gaps & Clarification', 'External Causes'],
        explanation: 'A 2025 study of 1,023 failed samples found that external factors, mainly unclear requirements and missing context, caused 53.60 percent of low-quality reasoning. Internal factors caused 40.10 percent. The models are not named in the abstract.'
    },
    {
        setup: 'You raise a model\'s reasoning effort so it will spot ambiguous requirements before it codes.',
        question: 'How much does extra reasoning effort help ambiguity spotting?',
        a: 'Doubles it',
        b: 'Large gain',
        c: 'Marginal gain',
        e: 'Full detection',
        mmr: 200,
        tags: ['Gaps & Clarification', 'Reasoning Effort'],
        explanation: 'On an interactive 2026 benchmark built from real programming tasks, six models gained only marginally in spotting ambiguity from more reasoning effort. Strong code generation did not carry over to clarification either. Clarification fell sharply as ambiguities per task rose.'
    },
    {
        setup: 'Researchers scored each model\'s requirement summary and implementation plan before scoring its final feature code.',
        question: 'What tracked final feature code performance closely?',
        a: 'Response speed',
        b: 'Comment count',
        c: 'Plan quality',
        e: 'Token count',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Intermediate Steps'],
        explanation: 'On the 2026 NFEI benchmark, the quality of requirement understanding and of the plan was closely linked to final code performance. The link is correlational. Speed, comments and tokens were not the measured predictors.'
    },
    {
        setup: 'A 2026 study of 21,120 SWE-agent runs gave agents a standard plan or no plan.',
        question: 'How did the standard plan change issue resolution?',
        a: 'Hurt it',
        b: 'Left it unchanged',
        c: 'Improved it',
        e: 'Blocked it',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Standard Plan'],
        explanation: 'A standard plan improved issue resolution across four models on SWE-bench Verified and Pro. A subpar plan in the same study hurt more than no plan. The value of a plan depends on its quality.'
    },
    {
        setup: 'A 2026 study inserted extra task-relevant phases early in agent plans across four models.',
        question: 'When did the extra early phases hurt most?',
        a: 'Matched strategy',
        b: 'Never at all',
        c: 'Mismatched strategy',
        e: 'Equally everywhere',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Phase Mismatch'],
        explanation: 'Extra early phases can lower performance, mainly when they do not match the model\'s own problem-solving strategy. The effect depends on the model. The abstract gives the direction, not the size.'
    },
    {
        setup: 'A 2024 system has the end user complete Gherkin scenarios, Given, When, Then acceptance criteria, before code generation.',
        question: 'How did user satisfaction compare with the baselines?',
        a: 'Lower',
        b: 'Unchanged',
        c: 'Higher',
        e: 'Mixed',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'User Satisfaction'],
        explanation: 'AgileGen, published in 2024, completed Gherkin scenarios with the end user. It scored 16.4 percent over the best existing method, and users rated it higher. It is one author-built system against baselines.'
    },
    {
        setup: 'In a 2026 pilot, GPT-5 and Claude Sonnet 4.5 built Java APIs from Gherkin scenarios with embedded JSON.',
        question: 'Besides logic failures, what did the generated APIs carry?',
        a: 'Wrong language',
        b: 'Missing endpoints',
        c: 'Security flaws',
        e: 'Clean code',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'API Security'],
        explanation: 'The 2026 pilot also tested Gemini 2.5 Pro and Grok Code Fast 1. Agents implemented simple API scenarios but failed on complex business logic. The generated APIs carried security vulnerabilities and code-quality issues.'
    },
    {
        setup: 'A teammate claims test-first adds nothing, since telling agents to write more tests did not help.',
        question: 'What did an enforced test-first loop show on RepoEval?',
        a: 'Worse results',
        b: 'Equal results',
        c: 'Better results',
        e: 'Fewer tests',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Enforced Test-First'],
        explanation: 'TDD-Agent, 2026, made the model write executable tests before the code and refine both on execution feedback. It beat retrieval and agent baselines on RepoEval. An enforced test-first structure helps where an instruction to write more tests did not.'
    },
    {
        setup: 'An expert panel reviewed LLM rewrites of user stories against the originals.',
        question: 'What share of the story rewrites made things worse?',
        a: 'None at all',
        b: 'About half',
        c: 'About a tenth',
        e: 'Nearly all',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'Rewrites'],
        explanation: 'In a 2026 Spanish-language pipeline on 100 stories, experts judged 70 percent of rewrites better and 10 percent worse. Most rewrites help, but not all. The study was small.'
    },
    {
        setup: 'A tool splits each requirement into small sub-specifications, and a person checks each part before formal translation.',
        question: 'What happened to manual validation effort with the split?',
        a: 'Much higher',
        b: 'Unchanged',
        c: 'Much lower',
        e: 'Slightly higher',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'Decomposition'],
        explanation: 'Across five safety-critical datasets in 2026, splitting gave 1.57 times the accuracy with up to 10.83 times less manual validation. Small parts are easier to check. Each tool was compared with its own baselines.'
    },
    {
        setup: 'Five 2026 LLMs wrote postconditions for 420 methods from real Python and Java projects.',
        question: 'How did postcondition correctness compare with completeness?',
        a: 'Complete, incorrect',
        b: 'Both near perfect',
        c: 'Correct, incomplete',
        e: 'Both near zero',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'Postconditions'],
        explanation: 'The postconditions held on correct code more often than they rejected defective code. Correctness ran well ahead of completeness. The gap grew with repository dependencies and method complexity.'
    },
    {
        setup: 'Two agents split one class and integrate worse than a single agent does.',
        question: 'Besides coordination cost, what explains the remaining two-agent gap?',
        a: 'Model size',
        b: 'Token limits',
        c: 'Uneven information',
        e: 'Slow tools',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Agent Coordination'],
        explanation: 'A 2026 study with Claude Sonnet and Haiku split the two-agent gap into coordination cost and information asymmetry. Each agent knew only part of what the other did. Model size and token limits were not the named causes.'
    },
    {
        setup: 'Two agents build one class from a thin spec. A detector finds their clashes with 97 percent precision and reports them.',
        question: 'What did those conflict reports add to accuracy?',
        a: 'Large gain',
        b: 'Full recovery',
        c: 'Negligible gain',
        e: 'Moderate gain',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Conflict Reports'],
        explanation: 'In the 2026 study, conflict reports added no measurable benefit even though the detector reached 97 percent precision. Restoring the full specification is what recovered the single-agent ceiling of 89 percent.'
    },
    {
        setup: 'A 2026 practice report compared how much teams used specifications with how well they followed architectural practices.',
        question: 'What link did spec use show with architecture adherence?',
        a: 'Zero link',
        b: 'Negative link',
        c: 'Positive link',
        e: 'Perfect link',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Architecture Adherence'],
        explanation: 'The 2026 practice report found a correlation of r=0.61 between specification use and adherence to architectural practices. That is a clear positive link, not a perfect one. Causality is unclear.'
    },
    {
        setup: 'On real class-level tasks, you can make the spec more complete or retrieve implementation patterns.',
        question: 'Which raised class-level correctness more?',
        a: 'Fuller spec',
        b: 'Neither one',
        c: 'Retrieved patterns',
        e: 'Equal gains',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Retrieved Patterns'],
        explanation: 'A 2025 preprint found that a more complete input specification gave only 1 to 3 percent on real class-level tasks. Retrieved implementation patterns gave 4 to 7 percent. Both helped, but not equally.'
    },
    {
        setup: 'In a 2026 one-model study, your team hopes a full spec makes runs less variable than a user story.',
        question: 'What did the full spec do to run variance?',
        a: 'Halved variance',
        b: 'Raised variance',
        c: 'Unchanged variance',
        e: 'Removed variance',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Run Variance'],
        explanation: 'With Kimi K3 over 2,700 runs in 2026, reducing the full specification to a bare user story did not change run-to-run variance. It raised token spend instead. The full spec saved tokens, not variance.'
    },
    {
        setup: 'A 2026 study compared real user requests with curated benchmark issues across seven models.',
        question: 'Which request field carried the resolution effect?',
        a: 'Environment details',
        b: 'Reproduction steps',
        c: 'Desired behavior',
        e: 'Casual wording',
        mmr: 200,
        tags: ['Spec Content & Structure', 'Request Fields'],
        explanation: 'The 2026 study found that the desired behavior and the motivation carried the effect on resolution. Environment information and reproduction steps added tokens without measurable benefit. Casual against formal wording had only small, model-dependent effects.'
    },
    {
        setup: 'Six LLMs worked 341 repository tasks with simulated users in 2026. Some ran inside coding-agent harnesses, some as base models.',
        question: 'How did harnesses change the requirement document?',
        a: 'Much improved',
        b: 'Slightly improved',
        c: 'Unimproved quality',
        e: 'Fully completed',
        mmr: 200,
        tags: ['Gaps & Clarification', 'Harness Value'],
        explanation: 'A 2026 benchmark found that coding-agent harnesses did not improve the requirement document over their base LLMs. A separate 2026 clarification method with the same LLM beat Claude Code and OpenHands on clarification recall and F1. The harness does not supply clarification skill.'
    },
    {
        setup: 'A 2026 benchmark scored six LLMs on their clarifying questions and on the requirements document they produced.',
        question: 'What else do you check besides question quality?',
        a: 'Question count',
        b: 'Response time',
        c: 'Final document',
        e: 'Token cost',
        mmr: 200,
        tags: ['Gaps & Clarification', 'Document Quality'],
        explanation: 'In this 2026 benchmark, stronger clarification effectiveness did not translate into higher document quality. Results also varied with the simulated user\'s persona. Good questions do not prove a good requirements document, so score the document itself.'
    },
    {
        setup: 'A 2026 scaffold separated under-specification detection from execution on SWE-bench issues.',
        question: 'Where did the split scaffold spend its questions?',
        a: 'Random issues',
        b: 'Simple issues',
        c: 'Complex issues',
        e: 'Recent issues',
        mmr: 200,
        tags: ['Gaps & Clarification', 'Detection Split'],
        explanation: 'The 2026 scaffold that decoupled detection from execution saved its questions for complex SWE-bench issues and conserved them on simple ones. A separate prompt-based split raised clarification F1 on household tasks. Splitting the two decisions helps agents ask at the right times.'
    },
    {
        setup: 'Several 2025 and 2026 frameworks plan a repository from capabilities to files to functions before writing code.',
        question: 'How did these planned frameworks compare with Claude Code?',
        a: 'Much worse',
        b: 'Evenly matched',
        c: 'Clearly better',
        e: 'Slightly worse',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Layered Planning'],
        explanation: 'RPG with ZeroRepo gained 27.3 points of coverage and 35.8 points of test accuracy over Claude Code in 2025. CodeSpec also beat Claude Code on FeatureBench in 2026. Each framework was built and tested by its own authors.'
    },
    {
        setup: 'Two 2026 studies compared better high-level plans with execution that keeps strictly to the plan.',
        question: 'Which change gave web and coding agents the largest gains?',
        a: 'Fancier plan formats',
        b: 'Longer plans',
        c: 'Plan-faithful execution',
        e: 'More agents',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Execution Gains'],
        explanation: 'In 2026, web agents with PDDL plans and coding agents on SWE-bench Verified still failed mostly in low-level execution. The largest gains came from execution that keeps to the plan. A fancier or longer plan did not fix that.'
    },
    {
        setup: 'A 2026 harness couples a phase planner with memory that triggers replanning when the agent is stuck.',
        question: 'How much did replanning add on SWE-bench Verified?',
        a: 'About fifty points',
        b: 'No points',
        c: 'A few points',
        e: 'Over ninety points',
        mmr: 200,
        tags: ['Plans & Decomposition', 'Replanning'],
        explanation: 'With Claude Haiku 4.5, DeepSeek-V4-Flash and an OpenHands port in 2026, the coupled planner and memory resolved 2.8 to 5.0 more points. The coupling beat each part alone. The gain is real but modest.'
    },
    {
        setup: 'In a 2018 study, generated tests strengthened a repair tool\'s weak suite. Overfit patches pass the tests but are still wrong.',
        question: 'Which overfit patches did the extra tests barely stop?',
        a: 'Broken existing behavior',
        b: 'Syntax errors',
        c: 'Incomplete fixes',
        e: 'Build failures',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Overfitting'],
        explanation: 'UnsatGuided, 2018, ran the Nopol repair tool on 224 Defects4J bugs. Generated tests cut patches that broke existing behavior but barely helped against incomplete fixes. Syntax errors and build failures never pass tests, so they are not overfitting.'
    },
    {
        setup: 'Models generate verified code from a formal specification in Dafny, Verus or Lean.',
        question: 'What did adding a plain-language task description change?',
        a: 'Large gain',
        b: 'Large loss',
        c: 'Little change',
        e: 'Doubled success',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Formal Plus Prose'],
        explanation: 'A 2025 preprint tested off-the-shelf LLMs on 12,504 formal specifications. Adding a natural-language description of the same task did not significantly improve verified code generation. Success depended mostly on the language.'
    },
    {
        setup: 'Six 2025 models built one medium-complexity system from class-level specs, in Python and in C++.',
        question: 'Where did explicit preconditions and postconditions help pass rates more?',
        a: 'In C++',
        b: 'Neither one',
        c: 'In Python',
        e: 'Equally both',
        mmr: 200,
        tags: ['Acceptance Criteria & Tests', 'Contracts By Language'],
        explanation: 'A 2025 study had six LLMs build one system from class-level specifications. Explicit preconditions and postconditions significantly raised pass rates, more in Python than in C++. The smaller models gained the most.'
    },
    {
        setup: 'An LLM wrote design rationale for 100 architecture problems, and researchers compared it with expert rationale.',
        question: 'How much LLM rationale also appeared in expert rationale?',
        a: 'Nearly all',
        b: 'About half',
        c: 'About a quarter',
        e: 'None at all',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'Design Rationale'],
        explanation: 'In 2025, precision against expert rationale was about 0.27, so most LLM arguments were not in the expert set. Recall was 0.63 to 0.72. Most of the extra arguments were still helpful.'
    },
    {
        setup: 'An LLM and a human expert each drafted the same requirements document in a 2025 study.',
        question: 'How much faster was the LLM requirements draft?',
        a: 'About the same',
        b: 'About twice',
        c: 'Over a hundredfold',
        e: 'Nearly tenfold',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'Drafting Speed'],
        explanation: 'An unnamed 2025 model drafted at 720 times the expert\'s speed and scored higher on alignment and completeness. Raters still credited the better-aligned documents to the human. People rated the drafts, so downstream outcomes were not measured.'
    },
    {
        setup: 'Ten LLMs of different sizes wrote user stories, and experts checked them against acceptance quality criteria.',
        question: 'What did larger models do to the user story gap?',
        a: 'Closed it',
        b: 'Reversed it',
        c: 'Left it',
        e: 'Doubled it',
        mmr: 200,
        tags: ['Drafting & Reviewing Specs', 'Model Size'],
        explanation: 'In 2025, LLM stories met acceptance quality criteria less often than human ones, whatever the model\'s size. They were also less diverse and less often independent. Scale did not close the gap.'
    },
    {
        setup: 'Gemini must consume a migration spec that Kiro\'s toolkit produced, and its output quality drops.',
        question: 'Which Kiro spec remedy recovered much of the loss?',
        a: 'Compressing it',
        b: 'Lengthening it',
        c: 'Rewriting it',
        e: 'Ignoring it',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Spec Rewriting'],
        explanation: 'A 2026 study of Kiro, Gemini and Copilot on Oracle-to-PostgreSQL scripts found that rewriting the spec for the consumer recovered much of the loss. Compression gave no universal benefit. The result covers one migration task family.'
    },
    {
        setup: 'Before 2025, almost no public repositories had spec files for coding agents.',
        question: 'About how many repositories held spec files a year later?',
        a: 'A few dozen',
        b: 'A few hundred',
        c: 'Tens of thousands',
        e: 'Tens of millions',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Adoption Growth'],
        explanation: 'A 2026 census found 470,795 spec files in 73,030 public GitHub repositories, plus 98,574 Kiro files in 12,910 repositories. Spec-driven development went from almost nothing to that scale in about a year. The census covers public repositories only.'
    },
    {
        setup: 'Researchers fed models code with outdated comments in 2026 and checked the completions.',
        question: 'How did the outdated-comment completions look at first glance?',
        a: 'Obviously broken',
        b: 'Mostly blank',
        c: 'Plausible looking',
        e: 'Openly flagged',
        mmr: 200,
        tags: ['Spec-Driven Workflow', 'Hidden Errors'],
        explanation: 'The 2026 study found that outdated comments biased completions toward historical implementations. The output looked plausible overall but failed where the implementation had changed. The errors did not announce themselves.'
    },
];
exports.default = midQuestions;
