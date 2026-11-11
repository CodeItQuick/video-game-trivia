"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorQuestions = [
    {
        setup: 'You hand a coding agent a ticket that leaves out which of two config formats it must support.',
        question: 'What do agents usually do with this gap?',
        a: 'Stop and ask',
        b: 'Refuse the task',
        c: 'Miss the gap',
        e: 'Support both',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Detection'],
        explanation: 'Studies from 2025 and 2026 found that coding agents struggle to tell a well-specified task from an ' +
            'underspecified one. Models that can spot ambiguity when asked to judge it still go ahead and answer. The ' +
            'belief that a capable agent will ask when the task is unclear is not what the benchmarks show.'
    },
    {
        setup: 'Your agent works through tasks with missing details, and you let it ask you questions during the run.',
        question: 'What happens to its results on those tasks?',
        a: 'Little change',
        b: 'Slightly worse',
        c: 'Much better',
        e: 'Only slower',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Asking'],
        explanation: 'When agents can get the missing information from the user, their success on underspecified ' +
            'tasks rises a lot, by up to 74 percent in one benchmark built from real GitHub issues. Several independent ' +
            'studies from 2024 to 2026 agree. The gain comes from the answers, so it only arrives if the agent asks.'
    },
    {
        setup: 'You give agents DevOps instructions that leave the target server or resource unclear.',
        question: 'What do the agents most often do?',
        a: 'Report an error',
        b: 'Ask the user',
        c: 'Guess and act',
        e: 'Do nothing',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Guessing'],
        explanation: 'In a 2026 study of Claude Code, Codex and OpenCode, underspecified instructions did not mainly ' +
            'make agents fail. They made them guess: 55.8 to 67.8 percent of runs crossed at least one action ' +
            'boundary. A gap in the instructions rarely shows up as a visible error.'
    },
    {
        setup: 'You can ask a model to write a short plan before the code, or to write the code directly.',
        question: 'Which order gives better code on average?',
        a: 'Code directly',
        b: 'Tests only',
        c: 'Plan first',
        e: 'Either order',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Plan First'],
        explanation: 'Planning first improved code generation in three independent lines of work: up to 25.4 percent ' +
            'relative over direct generation in 2023, up to 16.4 percent with GPT-4o in 2024, and planned edits across a ' +
            'repository with GPT-4. These are model-written plans; newer reasoning models were not tested.'
    },
    {
        setup: 'An agent writes out a step-by-step plan and then starts to act on it.',
        question: 'How often did agents keep to the plan they declared?',
        a: 'Almost always',
        b: 'About 90 percent',
        c: 'Under half',
        e: 'None at all',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Plan Adherence'],
        explanation: 'A 2026 study across four benchmarks and three models found that only 22 to 45 percent of ' +
            'plan-then-act runs kept the structure of the plan the agent had declared. Executors that enforced the ' +
            'plan did better. Having a plan does not mean the agent will follow it.'
    },
    {
        setup: 'You write a bug report that a repair agent will pick up.',
        question: 'Which content most raised agent success?',
        a: 'A longer description',
        b: 'A polite tone',
        c: 'A reproduction script',
        e: 'A user story',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Content'],
        explanation: 'Across 87 repair agents on SWE-bench Verified, fix suggestions, reproduction scripts and ' +
            'localization information went with higher resolution, while longer reports went with lower odds. ' +
            'Agents gain most from concrete, executable detail. More words are not more help.'
    },
    {
        setup: 'You want acceptance tests for a feature that an AI will implement.',
        question: 'When do generated tests catch the most faults?',
        a: 'After the code',
        b: 'Inside the code',
        c: 'Apart from code',
        e: 'After code review',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Test Independence'],
        explanation: 'A 2026 study found that tests generated after faulty code copied its faults and detected 14 ' +
            'percent of them, against 25 percent for tests generated independently. Acceptance checks written apart ' +
            'from the implementation make a better oracle.'
    },
    {
        setup: 'You add "write tests for your change" to the instructions you hand a coding agent.',
        question: 'What did a study find this did to resolved issues?',
        a: 'About double',
        b: 'About half',
        c: 'No real change',
        e: 'A small rise',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Agent Tests'],
        explanation: 'A 2026 study of six strong models on SWE-bench Verified changed prompts to raise or cut how many ' +
            'tests the agents wrote, and final outcomes did not change significantly. Most agent tests were print ' +
            'statements, not assertions. Telling the agent to test is not a substitute for criteria you can check.'
    },
    {
        setup: 'Researchers watched experienced developers use coding agents at work in 2025.',
        question: 'How did those developers hand off their work?',
        a: 'Handed whole features',
        b: 'Delegated tests only',
        c: 'Kept design control',
        e: 'Avoided agents entirely',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Practitioners'],
        explanation: 'Field observations and surveys found that experienced developers kept control of design and ' +
            'implementation and did not delegate whole tasks. A 2026 interview study adds that teams now test and ' +
            'version specifications alongside their code.'
    },
    {
        setup: 'Code models received problem descriptions edited to be ambiguous, incomplete or inconsistent.',
        question: 'How did most responses deal with the flaw?',
        a: 'Asked a question',
        b: 'Flagged the conflict',
        c: 'Wrote code anyway',
        e: 'Refused to answer',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Asking'],
        explanation: 'In a 2024 benchmark, more than 60 percent of responses from code models wrote code rather than ' +
            'asking, and Pass@1 fell by 35 to 52 percent. An agent built to ask recovered part of the loss. Asking is ' +
            'not the default behavior.'
    },
    {
        setup: 'Your bug ticket for a repair agent has a vague title and two paragraphs of background prose.',
        question: 'What should you add to the bug ticket first?',
        a: 'Background prose',
        b: 'Friendlier tone',
        c: 'Fault location',
        e: 'Longer summary',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Localization'],
        explanation: 'Across 87 repair agents on SWE-bench Verified in 2026, localization information went with higher resolution. Ablations on Qwen and Gemma models showed both depended on localization cues. Longer reports went with lower odds, so more prose or a longer summary does not help.'
    },
    {
        setup: 'A teammate rewrites the agent bug ticket with numbered, plain-English steps to reproduce the crash.',
        question: 'How much did prose reproduction steps help agents?',
        a: 'Large gain',
        b: 'Moderate gain',
        c: 'Little gain',
        e: 'Doubled success',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Prose Steps'],
        explanation: 'A 2026 study of 87 repair agents found that qualities taught for human bug reports, such as prose steps to reproduce, added little. A second 2026 study agrees that prose reproduction steps added tokens without a measurable benefit. Reproduction scripts, not prose steps, went with agent success.'
    },
    {
        setup: 'Pass@1 is the share solved on the first try. You remove one needed rule from each HumanEval problem for a 2024 model.',
        question: 'What happens to the 2024 model\'s Pass@1?',
        a: 'Barely changes',
        b: 'Rises slightly',
        c: 'Falls sharply',
        e: 'Falls slightly',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Pass Rate'],
        explanation: 'A 2024 benchmark edited HumanEval problems to be incomplete, ambiguous or inconsistent. Code models, including ChatGPT 3.5, mostly wrote code anyway, and Pass@1 fell by 35 to 52 percent. A small change or a rise is far from what was measured.'
    },
    {
        setup: 'Your agent ran a DevOps task that never named which cluster to scale. The run finished with no errors.',
        question: 'What is your next step on the cluster run?',
        a: 'Keep the result',
        b: 'Rerun the task',
        c: 'Check the target',
        e: 'Raise the timeout',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Silent Guess'],
        explanation: 'In a 2026 study of Claude Code, Codex and OpenCode, underspecified DevOps instructions made agents guess, not fail. Most runs crossed an action boundary, and an unclear target hurt action quality sharply. A clean finish does not show that the agent picked the right cluster.'
    },
    {
        setup: 'Your agent works a refactor ticket that leaves the target API version open. You are online during the run.',
        question: 'Which change most likely lifts success on this ticket?',
        a: 'Longer timeout',
        b: 'Extra reruns',
        c: 'Question access',
        e: 'Shorter ticket',
        mmr: 100,
        tags: ['Gaps & Clarification', 'User Answers'],
        explanation: 'Four independent studies from 2024 to 2026 found that agents did much better on underspecified tasks once users supplied the missing facts. One benchmark measured a rise of up to 74 percent. More time, reruns or fewer words do not supply the missing version.'
    },
    {
        setup: 'A teammate wants to drop the planning step from your GPT-4o code generation pipeline to save tokens.',
        question: 'What does dropping the planning step likely cost?',
        a: 'Nothing at all',
        b: 'Some speed',
        c: 'Code quality',
        e: 'Model access',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Skipping Plans'],
        explanation: 'Writing a plan before the code improved code generation in three independent lines of work from 2023 and 2024. Self-planning gained up to 25.4 percent relative over direct generation. Skipping the plan saves tokens but gives up that gain.'
    },
    {
        setup: 'Your repository is too large to fit in the model\'s context window for a planning task.',
        question: 'What can stand in for the full repository?',
        a: 'Commit history',
        b: 'Random file sample',
        c: 'Grounded symbol plan',
        e: 'Longer system prompt',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Context Budget'],
        explanation: 'In a 2025 study, a plan grounded in the repository\'s real symbols used under 5 percent of a 128K context window. The planned approach matched GPT-4o given the whole repository in context. Commit history, random files and longer prompts were not what closed that gap.'
    },
    {
        setup: 'A teammate says the agent wrote a clear plan, so you can skip checking what it does.',
        question: 'What is your next move with this agent run?',
        a: 'Skip the check',
        b: 'Delete the plan',
        c: 'Check its actions',
        e: 'Rewrite the plan',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Plan Trust'],
        explanation: 'A 2026 study across four benchmarks found that only 22 to 45 percent of plan-then-act runs kept the declared plan structure. A written plan does not show what the agent did. Check the actions, because the plan alone is not evidence.'
    },
    {
        setup: 'A repair agent hands you five candidate fixes for a crash that a user reported.',
        question: 'Which check should filter the crash fixes first?',
        a: 'Line count',
        b: 'Agent confidence',
        c: 'Reproduction test',
        e: 'Commit message',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Reproduction Filter'],
        explanation: 'A 2024 study ran GPT-4-era code agents on real GitHub issues. Generated tests that reproduce the reported issue, used as a filter, doubled the precision of SWE-Agent\'s fixes. Patch size, agent confidence and the commit message say nothing about whether the bug is gone.'
    },
    {
        setup: 'A teammate tells the agent to write lots of tests, sure that it will then fix more issues.',
        question: 'What will the test-heavy prompt do to resolved issues?',
        a: 'About double',
        b: 'About triple',
        c: 'Roughly unchanged',
        e: 'About half',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Test Instructions'],
        explanation: 'In a 2026 study on SWE-bench Verified, prompts that raised or cut agent test writing did not change how many issues were resolved. Resolved and unresolved tasks showed similar test-writing rates. Most agent tests were print statements, not assertions.'
    },
    {
        setup: 'You can generate a class in one shot, or method by method against each method\'s given tests.',
        question: 'How did method-by-method generation compare on correct classes?',
        a: 'Much worse',
        b: 'Equally good',
        c: 'Much better',
        e: 'Slightly worse',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Class Generation'],
        explanation: 'A 2026 study gave eight LLMs the method-level public tests of each class. Generating each method against its tests, in dependency order with bounded repair, raised class-level correctness by 12 to 26 points over direct generation. The tests were given, not written by the model.'
    },
    {
        setup: 'A teammate says an LLM can now take over the review of your requirements document.',
        question: 'What share of expert-found issues does an LLM review catch?',
        a: 'Nearly all',
        b: 'About a fifth',
        c: 'About half',
        e: 'Almost none',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Requirement Review'],
        explanation: 'Four independent studies agree that an off-the-shelf LLM finds about half of the issues expert reviewers find. The best of ten 2026 OpenAI and Anthropic models found a median of 47 percent. It cannot take over the review, and it catches far more than a fifth.'
    },
    {
        setup: 'You ask an LLM for a first-draft requirements document. A junior engineer writes one for the same system.',
        question: 'How did raters judge the LLM requirements draft?',
        a: 'Far worse',
        b: 'Slightly worse',
        c: 'Equally good',
        e: 'Unreadable',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Draft Quality'],
        explanation: 'Studies from 2023 to 2025 rated LLM first drafts as good as, or better than, entry-level and expert human drafts. The drafts took a fraction of the time. People rated them, so downstream outcomes were not measured.'
    },
    {
        setup: 'Your product owner asks an LLM to write the user stories for a new app.',
        question: 'Where did LLM user stories fall short of human ones?',
        a: 'Writing fluency',
        b: 'Story format',
        c: 'Story diversity',
        e: 'Feature coverage',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'User Stories'],
        explanation: 'Across 10 LLMs in 2025 and three models in 2026, LLM stories matched humans on coverage and style. They were less diverse, less often independent and unique, and met acceptance criteria less often. Fluency and format were as good or better.'
    },
    {
        setup: 'A teammate pastes bare user stories into an LLM to get BDD scenarios, the given-when-then acceptance tests.',
        question: 'What will most improve those BDD scenarios?',
        a: 'Drop the stories',
        b: 'Add more stories',
        c: 'Write detailed requirements',
        e: 'Raise the temperature',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Input Quality'],
        explanation: 'In a 2026 study of GPT-4, Claude 3 and Gemini on 500 user stories, detailed requirement descriptions gave high-quality BDD scenarios. User stories alone gave low-quality ones. The quality of the input set the quality of the scenarios.'
    },
    {
        setup: 'A new teammate plans to write one spec, hand the whole feature to the agent, and walk away.',
        question: 'Which part do experienced agent users keep for themselves?',
        a: 'Variable naming',
        b: 'Commit messages',
        c: 'Design decisions',
        e: 'Nothing at all',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Delegation'],
        explanation: 'Field observations and surveys of developers in 2025 and 2026 found that experienced users keep control of design and planning. They do not hand off whole tasks. A 2026 practice report adds that errors made early in planning compound later, so the walk-away plan is the risky one.'
    },
    {
        setup: 'Your module has no docstrings. A teammate offers to write quick guesses at what each function does.',
        question: 'What do wrong docstring guesses do to model understanding?',
        a: 'Help slightly',
        b: 'Neutral effect',
        c: 'Hurt badly',
        e: 'Help greatly',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Wrong Docs'],
        explanation: 'A 2024 study found that incorrect documentation greatly hindered a model\'s understanding of code. Incomplete or missing documentation had no significant effect. A wrong guess is worse than an empty docstring, so it cannot help.'
    },
    {
        setup: 'Your team adopts a spec-driven workflow for its agent work. A lead asks where to start.',
        question: 'Where do practitioners mostly apply spec-driven agent work?',
        a: 'Each change',
        b: 'Typo fixes',
        c: 'New features',
        e: 'Hotfixes only',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Adoption Scope'],
        explanation: 'A 2026 study of 21 practitioner interviews and 266 repositories found that teams apply spec-driven development selectively. They use it mainly for new features, not for every change. The evidence is qualitative.'
    },
    {
        setup: 'You paste an issue into an agent chat, and the editor strips out its section headers and bullet lists.',
        question: 'What should you do before the agent reads the issue?',
        a: 'Rewrite as prose',
        b: 'Skip the issue',
        c: 'Add headers back',
        e: 'Run it anyway',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Formatting'],
        explanation: 'In 2026 ablations on two open models, flattening the lists of an issue or removing its headers reduced solve rates. No content was removed, so the structure alone carried the effect. Running it as is, shortening it or turning it into prose keeps the loss.'
    },
    {
        setup: 'You add the line "write secure code" to the end of every coding task you give the model.',
        question: 'What did the secure-code line do to vulnerability counts?',
        a: 'About half fewer',
        b: 'Nearly none left',
        c: 'About the same',
        e: 'About double',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Security Reminder'],
        explanation: 'A 2026 study of five LLMs in four languages found no statistically significant drop in vulnerability frequency or density from security-aware prompting. The security context changed which weakness categories appeared, not how many. A generic reminder neither halves nor removes them.'
    },
    {
        setup: 'Your login task risks SQL injection. You can add a generic security reminder or task-specific steps that avoid it.',
        question: 'Which login-task guidance cut vulnerabilities more?',
        a: 'The generic reminder',
        b: 'Neither one',
        c: 'The mitigation steps',
        e: 'Both equally',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Mitigation Steps'],
        explanation: 'In 2026, task-specific mitigation guidance cut security findings by more than half with gpt-5, claude-4.5 and gemini-2.5. A generic reminder, or a weakness label without mitigation steps, gave no significant gain. The specific steps carry the effect.'
    },
    {
        setup: 'A teammate runs one vague prompt five times and gets identical code each time. They call the prompt clear.',
        question: 'How do you respond to the identical code?',
        a: 'Keep the code',
        b: 'Run it more',
        c: 'Check the intent',
        e: 'Drop the temperature',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Repeated Output'],
        explanation: 'Studies in 2026 found that models often collapse onto one wrong reading of a requirement. The same misinterpretation then repeats run after run, so more runs only repeat it. Identical output says nothing about whether the code matches what you meant.'
    },
    {
        setup: 'Your agent drafts clarifying questions for a ticket. One question asks for a file path that a repository search would find.',
        question: 'What do you do with the file path question?',
        a: 'Ask it first',
        b: 'Ask all questions',
        c: 'Let it search',
        e: 'Escalate it',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Question Choice'],
        explanation: 'Studies from 2025 and 2026 found that useful clarifying questions are task-level ones whose answers change the program\'s behavior. Questions about details the agent can recover from the codebase add little. A file path is that kind of detail.'
    },
    {
        setup: 'Before a model gets your prompt, you can fill in a checklist of missing details, or let the model ask.',
        question: 'Which approach scored higher in a 2026 comparison?',
        a: 'Model asks',
        b: 'Raw prompt',
        c: 'Checklist first',
        e: 'Equal scores',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Checklist'],
        explanation: 'A 2026 study scored ChatGPT, Claude and Grok on four task types, including coding. The checklist-completed prompt scored highest and used fewer tokens than the clarifying-question prompt. The raw prompt scored lowest, and the study was small.'
    },
    {
        setup: 'A teammate wants every ticket split into a fixed list of small subtasks before the agent starts.',
        question: 'When does splitting tickets for the agent help most?',
        a: 'Before every task',
        b: 'Never at all',
        c: 'Where it fails',
        e: 'After every step',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Splitting Tickets'],
        explanation: 'As-needed decomposition, which splits a task only where the executor fails, beat plan-and-execute by up to 33 points on 2023 tasks that were not code. Generating first and planning only for failures beat a fixed planner by 27.69 percent on code in 2025. A fixed split up front is not always more reliable.'
    },
    {
        setup: 'A 2025 study asked end-to-end development agents to build whole realistic projects from requirements.',
        question: 'About how many requirements did those agents meet?',
        a: 'Nearly all',
        b: 'Almost none',
        c: 'About half',
        e: 'About a tenth',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Requirement Coverage'],
        explanation: 'In a 2025 study of three agent architectures on realistic projects, end-to-end agents fulfilled about half of the requirements. The main bottleneck was omitted requirements and weak self-verification. Expect gaps, not a near-complete result.'
    },
    {
        setup: 'A model plans before coding. The plan comes either from the model itself or from the reference solution.',
        question: 'Which plan source solved more problems on first try?',
        a: 'Self-written plan',
        b: 'Keyword list',
        c: 'Solution-derived plan',
        e: 'Random plan',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Plan Source'],
        explanation: 'With code-davinci-002 in 2023, plans taken from reference solutions raised first-try pass rates by more than 30 to 50 percent relative. Self-planning gained about 25 percent. Plans from the real solution are an upper bound, not something a developer has before the code exists.'
    },
    {
        setup: 'A teammate shows the model the finished code, which may hold bugs, and asks it for tests.',
        question: 'How do those tests compare with independently written tests?',
        a: 'More faults caught',
        b: 'Same faults caught',
        c: 'Fewer faults caught',
        e: 'Double faults caught',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Test Timing'],
        explanation: 'A 2026 study found that tests generated after faulty code copied its faults. They detected 14 percent of the faults, against 25 percent for tests generated independently. Seeing the code does not help the tests find its bugs.'
    },
    {
        setup: 'Your open-weight agent fixes new issues but keeps breaking features that already worked.',
        question: 'What should you give the agent before it edits?',
        a: 'Test-first instructions',
        b: 'Longer issue text',
        c: 'Test-to-code map',
        e: 'Code style guide',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Regression Context'],
        explanation: 'A 2026 study with Qwen3-Coder 30B on SWE-bench Verified told the agent which existing tests cover the code it changes. Regressions fell by 70 percent, from 6.08 to 1.82 percent. Test-first instructions without that context raised regressions instead.'
    },
    {
        setup: 'Your agent built an app from a detailed spec and wrote its own test suite, and every test passes.',
        question: 'What share of injected bugs do such suites catch?',
        a: 'Nearly all',
        b: 'About 90 percent',
        c: 'Under 60 percent',
        e: 'About 75 percent',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Agent Test Suites'],
        explanation: 'A 2026 benchmark of 165 open-source applications gave frontier agents a detailed specification. Their own test suites caught under 60 percent of injected single-requirement bugs. Their implementations still passed 82 percent of the reference tests, so a green agent suite is weak evidence.'
    },
    {
        setup: 'You can check each user story with an LLM, with AQUSA, a rule-based checker, or with both.',
        question: 'Which story checker suffices on its own?',
        a: 'The LLM',
        b: 'The rules',
        c: 'Neither one',
        e: 'Either one',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Story Checkers'],
        explanation: 'In 2025 and 2026 studies, LLM checkers found more defects than AQUSA but raised more false positives. AQUSA was more precise. Neither suffices alone.'
    },
    {
        setup: 'Your team plans to upgrade to the newest, largest model so that its specifications get better.',
        question: 'What do newer models do for specification quality?',
        a: 'Steady gains',
        b: 'Steady losses',
        c: 'Uneven results',
        e: 'Doubled quality',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Model Upgrades'],
        explanation: 'On requirement review, progress across five model generations of two families was not monotonic in 2026. In TLA+ translation an 8B model beat its 70B sibling. Newer or larger models were not reliably better, nor reliably worse.'
    },
    {
        setup: 'You let an LLM chatbot interview users to gather the requirements for a website.',
        question: 'What does the LLM interviewer miss most?',
        a: 'Stated features',
        b: 'Grammar mistakes',
        c: 'Unstated needs',
        e: 'Contact details',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Elicitation'],
        explanation: 'Seven LLMs on 101 simulated website scenarios in 2026 surfaced explicit requirements well. They elicited fewer than half of the user\'s implicit requirements. The users were simulated, so real stakeholders were not tested.'
    },
    {
        setup: 'Your function changed last month, but its comment still describes the old algorithm. An agent completes code near it.',
        question: 'What does the stale comment push the agent toward?',
        a: 'The new design',
        b: 'Outright refusal',
        c: 'The old design',
        e: 'Random output',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Stale Comments'],
        explanation: 'A 2026 study found that outdated comments biased completions toward the historical implementation. The output looked plausible but failed where the code had changed. Models followed the stale text rather than refusing or guessing at random.'
    },
    {
        setup: 'A 2026 practice report tracked what each commit changed in one author\'s spec-driven projects.',
        question: 'How did documentation commits compare with feature commits?',
        a: 'About half',
        b: 'About equal',
        c: 'About double',
        e: 'Almost none',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Commit Mix'],
        explanation: 'A 2026 practice report of 214 commits found spec-driven projects made about twice as many documentation commits as feature commits. Spec-first work moves effort into the documents. The report covers one author\'s projects.'
    },
    {
        setup: 'You see agent spec files in many public repositories and assume engineers wrote each one by hand.',
        question: 'How are these public spec files most often produced?',
        a: 'Hand written',
        b: 'Copied templates',
        c: 'AI drafted',
        e: 'Client supplied',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Spec Authorship'],
        explanation: 'A 2026 census of public GitHub repositories found that spec files are more often drafted by an AI tool and then curated than written by hand. The census covered public repositories only.'
    },
    {
        setup: 'Your quick prompt for a file upload endpoint leaves out who may upload and which file types are allowed.',
        question: 'What does the vague upload prompt do to security?',
        a: 'Same risk',
        b: 'Lower risk',
        c: 'Higher risk',
        e: 'Slower code',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Vague Prompt'],
        explanation: 'A 2025 study found that as the clarity, completeness and consistency of a prompt fell, insecure code became consistently more likely. A 2026 study with eight LLMs agrees. Missing context in the task raises the risk. It is not neutral.'
    },
    {
        setup: 'A teammate wants to double the detail in your class-level spec to raise agent correctness on real code.',
        question: 'How much did fuller class specs raise correctness?',
        a: 'About double',
        b: 'About 30 percent',
        c: 'Under 5 percent',
        e: 'Over half',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Spec Completeness'],
        explanation: 'A 2025 preprint on real class-level tasks found that a more complete specification gave only 1 to 3 percent. Retrieved implementation patterns gave 4 to 7 percent. More specification detail is not the large lever the teammate expects.'
    },
    {
        setup: 'Your real request to the agent is one line, while the benchmark issue for the same bug lists every field.',
        question: 'How did one-line requests change resolution rates?',
        a: 'Raised them',
        b: 'Left them flat',
        c: 'Lowered them',
        e: 'Zeroed them',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Short Requests'],
        explanation: 'A 2026 study with seven LLMs found that realistic short requests cut resolution by about 6 points on average against curated issues. Resolution fell, but it did not drop to zero. The missing desired behavior and motivation carried most of the loss.'
    },
    {
        setup: 'Your generated code failed, and its reasoning trace looks muddled. The requirement left two edge cases unstated.',
        question: 'What most likely caused the muddled reasoning?',
        a: 'Weak model',
        b: 'Low temperature',
        c: 'Unclear requirement',
        e: 'Random sampling',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Reasoning Failures'],
        explanation: 'A 2025 study of over a thousand failed code samples traced most low-quality reasoning to external factors, mainly unclear requirements and missing context. Internal reasoning flaws caused a smaller share. Sampling settings were not the main cause.'
    },
    {
        setup: 'You hand an agent a real repository request. The request leaves several expected behaviors unstated.',
        question: 'Where do agent runs on such requests most often fail?',
        a: 'Build setup',
        b: 'Code syntax',
        c: 'Implicit requirements',
        e: 'Test running',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Implicit Requirements'],
        explanation: 'A 2026 benchmark ran Claude Code, Codex and OpenCode on 163 real repository requests. Recovering requirements that the request left implicit was the main point of failure, in 24.5 to 46.0 percent of runs. It is one benchmark.'
    },
    {
        setup: 'To keep runs fast, you tell your agent to ask questions only as a last resort.',
        question: 'What does the agent then do on ambiguous tasks?',
        a: 'Asks anyway',
        b: 'Stops early',
        c: 'Defaults silently',
        e: 'Flags the gap',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Last Resort'],
        explanation: 'Studies in 2026 found that agents cannot reliably judge when to ask. Conservative instructions made them silently pick a default on ambiguous tasks, and permissive ones made them over-ask on clear tasks. Neither wording fixed the judgment.'
    },
    {
        setup: 'Seven models built new features from only a feature description and the repository, in a 2026 benchmark.',
        question: 'What was their average feature test pass rate?',
        a: 'About 90 percent',
        b: 'About 60 percent',
        c: 'About 30 percent',
        e: 'Under 5 percent',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Feature Pass Rate'],
        explanation: 'On the 2026 NFEI benchmark of real feature tasks, the average test pass rate was only 29.84 percent. The quality of requirement understanding and of the plan was closely linked to the final result.'
    },
    {
        setup: 'A teammate says any rough plan beats none. Your only plan for the agent has several wrong steps.',
        question: 'What do you do with the flawed plan?',
        a: 'Send it anyway',
        b: 'Expand the plan',
        c: 'Withhold the plan',
        e: 'Send it twice',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Flawed Plans'],
        explanation: 'Across 21,120 SWE-agent runs in 2026, a standard plan improved issue resolution. A subpar plan hurt performance more than no plan at all. The belief that any plan helps is not what this study found.'
    },
    {
        setup: 'A teammate adds five extra analysis phases to the start of every agent plan.',
        question: 'What can the extra early phases do?',
        a: 'Guarantee success',
        b: 'Remove errors',
        c: 'Lower performance',
        e: 'Cut costs',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Extra Phases'],
        explanation: 'A 2026 study of SWE-agent runs found that extra task-relevant phases inserted early in the plan can lower performance. The drop was mainly where the phases did not match the model\'s own strategy. More steps are not automatically better.'
    },
    {
        setup: 'You and the end user write acceptance criteria as Given, When, Then scenarios before generation.',
        question: 'How did the generated software compare with question-asking agents?',
        a: 'Clearly worse',
        b: 'Equally good',
        c: 'Clearly better',
        e: 'Slightly worse',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'User Scenarios'],
        explanation: 'AgileGen, a 2024 system, completed Gherkin scenarios with the end user before generating code. It beat agents that question the user, and the best existing method by 16.4 percent, with higher user satisfaction. It is one author-built system.'
    },
    {
        setup: 'You give a coding agent Gherkin scenarios, Given, When, Then steps with embedded JSON, for a Java API.',
        question: 'Which API scenarios did the agents implement?',
        a: 'All of them',
        b: 'None of them',
        c: 'Most simple ones',
        e: 'Most complex ones',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'API Scenarios'],
        explanation: 'A 2026 pilot gave GPT-5, Claude Sonnet 4.5, Gemini 2.5 Pro and Grok Code Fast 1 Gherkin scenarios for Java APIs. They implemented simple scenarios but failed on complex business logic. The generated APIs also carried security vulnerabilities.'
    },
    {
        setup: 'Your agent writes executable tests before the code, then refines code and tests together on run results.',
        question: 'How did this test-first loop compare with reasoning-only prompting?',
        a: 'Scored lower',
        b: 'Scored equal',
        c: 'Scored higher',
        e: 'Never finished',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Test-First Loop'],
        explanation: 'TDD-Agent, a 2026 method, made the model write executable tests first and then refine code and tests together on execution feedback. It beat reasoning-only prompting on LiveCodeBench. The abstract gives the direction, not the size.'
    },
    {
        setup: 'You draft follow-up questions for a stakeholder interview, and GPT-4o drafts its own set.',
        question: 'How did GPT-4o follow-up questions compare with human ones?',
        a: 'Much worse',
        b: 'Slightly worse',
        c: 'Equally good',
        e: 'Off topic',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Follow-up Questions'],
        explanation: 'Two 2025 experiments rated GPT-4o follow-up questions no worse than human-written ones on clarity, relevance and informativeness. Guided by known interviewer mistakes, they did better. This is one study of one model.'
    },
    {
        setup: 'An LLM rewrites twenty of your requirement statements to make them clearer.',
        question: 'What is your next step with the rewrites?',
        a: 'Keep them all',
        b: 'Drop them all',
        c: 'Check each one',
        e: 'Rewrite them twice',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Rewrites'],
        explanation: 'In 2026 studies, most LLM rewrites improved the requirement. In one expert review, 70 percent improved the story and 10 percent made it worse. Each rewrite needs a check, since some get worse.'
    },
    {
        setup: 'A teammate trusts an LLM to turn plain requirements straight into TLA+, a formal specification language for systems.',
        question: 'How often were such TLA+ specifications semantically correct?',
        a: 'Almost always',
        b: 'About half',
        c: 'Under a tenth',
        e: 'About a third',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Formalization'],
        explanation: 'Across 30 LLMs in 2026, at most 8.6 percent of natural-language-to-TLA+ specifications were semantically correct. Direct translation into a formal language is unreliable. Simpler logics such as LTL fared better in a smaller study.'
    },
    {
        setup: 'You finish a spec for an agent task and plan to delete it once the code merges.',
        question: 'How do experienced developers treat such agent specs?',
        a: 'Throwaway notes',
        b: 'Chat history',
        c: 'Versioned artifacts',
        e: 'Private drafts',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Spec Versioning'],
        explanation: 'Interviews and surveys across 12 organizations in 2026 found that experienced developers treat specifications as artifacts. They test and version them alongside the code. Deleting the spec after merge throws that record away.'
    },
    {
        setup: 'You think editing an existing agent spec is easier for the pipeline than writing the first one.',
        question: 'How did edited specs compare with first versions?',
        a: 'Far better',
        b: 'Equally good',
        c: 'Clearly worse',
        e: 'Slightly better',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Spec Changes'],
        explanation: 'A 2026 study compiled agents from behavioral specifications. First versions succeeded 92 percent of the time and evolved versions 58 percent. Changing a specification was harder for the pipeline than writing the first one.'
    },
    {
        setup: 'You need a one-line fix in a legacy module. A teammate insists on a full spec first, as for new features.',
        question: 'How do practitioners usually handle such small legacy changes?',
        a: 'Write full spec',
        b: 'Write formal proof',
        c: 'Skip the spec',
        e: 'Write two specs',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Small Changes'],
        explanation: 'A 2026 interview and repository study found that practitioners apply spec-driven development selectively, mainly to new features. A 2026 practice report with a legacy case recommends starting with new features. A one-line legacy fix is not where they spend a spec.'
    },
    {
        setup: 'Your requirement for a date parser covers only the happy path. The bugs show up on boundary values.',
        question: 'What should you add to the date parser requirement?',
        a: 'More background',
        b: 'Formal wording',
        c: 'Edge cases',
        e: 'Stricter tone',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Edge Cases'],
        explanation: 'In a 2024 HumanEval+ study with four models, listing edge cases in the requirement raised edge-case correctness by about 16 points. Boundary values gained the most. More background, formal wording or a strict tone do not name the cases the code must handle.'
    },
    {
        setup: 'Your spec gives the agent two rules. Use snake_case names in Python, and never use any loops.',
        question: 'Which spec rule is the agent more likely to break?',
        a: 'The naming rule',
        b: 'Neither rule',
        c: 'The loop ban',
        e: 'Both equally',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Constraints'],
        explanation: 'A 2026 preprint with 11 models found that constraints that oppose the model defaults failed 10 to 100 percent of the time. Conventional constraints reached 99 percent compliance or more. Snake_case in Python is a default, and a ban on loops opposes one.'
    },
    {
        setup: 'In a 2026 single-model study, the full task spec was cut down to a bare user story.',
        question: 'What happened to token spend with the bare story?',
        a: 'Fell sharply',
        b: 'Stayed flat',
        c: 'Rose noticeably',
        e: 'Fell slightly',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Token Spend'],
        explanation: 'With Kimi K3 over 2,700 runs in 2026, the bare user story raised token spend by about 30 percent. Removing content made the agent spend more, not less. It is one study of one model.'
    },
    {
        setup: 'Your agent may ask about a vague ticket. It plans twelve questions instead of three well-chosen ones.',
        question: 'What do the extra nine questions mostly add?',
        a: 'Twice the gain',
        b: 'Steady gains',
        c: 'Little gain',
        e: 'Full coverage',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Question Count'],
        explanation: 'Studies from 2023 to 2026 found diminishing returns from more clarifying questions. Targeted selection matched or beat broad asking with 1.5 to 2.7 times fewer questions. Only one of those studies was on code.'
    },
    {
        setup: 'Your agent rated a ticket clear and ready, then built the wrong feature. Key details were missing from the ticket.',
        question: 'How far can you trust the agent\'s readiness rating?',
        a: 'Fully',
        b: 'Mostly',
        c: 'Weakly',
        e: 'Inversely',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Self-Assessment'],
        explanation: 'In a 2026 study, agents\' own pre-run self-assessments only weakly tracked the loss when key cues were removed from SWE-bench issues. Several studies found that agents struggle to tell a well-specified task from an underspecified one. Treat a readiness rating as a weak signal.'
    },
    {
        setup: 'A 2026 study fed code models task descriptions with one of three defects, across three benchmarks.',
        question: 'Which description defect did the most damage?',
        a: 'Ambiguous wording',
        b: 'Extra examples',
        c: 'Missing details',
        e: 'Spelling errors',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Defect Type'],
        explanation: 'The 2026 study found that under-specification, where a needed detail is missing, did the most damage of the three defects. The defect type predicted robustness better than model capacity.'
    },
    {
        setup: 'You ask an agent to generate a whole new repository from a product description.',
        question: 'Which planning style gave the most passing repository tests?',
        a: 'Free-form notes',
        b: 'Unplanned agent',
        c: 'Multi-level plan',
        e: 'Chat history',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Repository Generation'],
        explanation: 'Four independent groups in 2025 and 2026 found that a plan going from capabilities to files to functions beat free-form planning and unplanned agents. One framework passed about ten times the tests of baselines. Each framework was built by its own authors.'
    },
    {
        setup: 'Your agent often fails, so a teammate rewrites its high-level plan in a formal planning language.',
        question: 'Where did most failures in such studies come from?',
        a: 'Plan format',
        b: 'Network latency',
        c: 'Step execution',
        e: 'Plan length',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Failure Source'],
        explanation: 'Two 2026 studies found that a better or more structured high-level plan left low-level execution as the main cause of failure. The largest gains came from execution that keeps to the plan. One of the two studies was on code.'
    },
    {
        setup: 'Halfway through a task, your coding agent gets stuck repeating the same failed step.',
        question: 'What is the better move for the agent\'s plan?',
        a: 'Leave the plan',
        b: 'Repeat the step',
        c: 'Revise the plan',
        e: 'Clear its memory',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Stuck Agent'],
        explanation: 'In 2026, a phase planner with memory that replans when the agent is stuck resolved 2.8 to 5.0 more points of SWE-bench Verified. A plan revised from execution evidence beat the same harness without revision. Clearing memory removes the evidence that the revision uses.'
    },
    {
        setup: 'Your issue comes with a correct formal specification, a machine-checkable statement of the required behavior.',
        question: 'What did it do for Claude Opus 4.8\'s issue resolution?',
        a: 'Lowered it',
        b: 'Left it flat',
        c: 'Raised it',
        e: 'Halved it',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Formal Specs'],
        explanation: 'On 500 SWE-bench Verified issues in 2026, a correct formal specification lifted Claude Opus 4.8 from 85 to 95 percent. A structured natural-language specification did not remove patches that passed tests yet admitted counterexamples.'
    },
    {
        setup: 'A teammate says a patch that passes every project test must also follow the design rules.',
        question: 'What should you check beyond the green test run?',
        a: 'Code formatting',
        b: 'Commit size',
        c: 'Design constraints',
        e: 'Test count',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Design Constraints'],
        explanation: 'A 2026 study aligned 495 issues with SWE-bench Verified and Pro. Fewer than half of resolved issues fully met the project\'s design constraints. Stating the constraints in the issue reduced violations but did not remove them.'
    },
    {
        setup: 'Your whole specification for a web app feature is its test suite, with no prose.',
        question: 'What was the main failure on long test-only prompts?',
        a: 'Syntax errors',
        b: 'Slow output',
        c: 'Lost instructions',
        e: 'Wrong language',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Tests As Spec'],
        explanation: 'In 2025, 19 frontier models built web apps from test suites alone across 1,000 tasks. Instruction following and in-context learning predicted success more than general coding skill. The main failure was losing instructions in long test-only prompts.'
    },
    {
        setup: 'You ask an LLM to write the design rationale for an architecture decision your experts already argued.',
        question: 'How much of the expert reasoning did the LLM cover?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'Most of it',
        e: 'Every point',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Design Rationale'],
        explanation: 'Five LLMs on 100 architecture problems in 2025 reached recall of 0.63 to 0.72 against expert rationale. They also added many arguments the experts did not make. Most extras helped, and a few misled.'
    },
    {
        setup: 'You want an LLM to formalize a long safety requirement, and a person must check the result.',
        question: 'What is your next move with the long requirement?',
        a: 'Run it whole',
        b: 'Skip the check',
        c: 'Split and check',
        e: 'Check it whole',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Decomposition'],
        explanation: 'In 2026, splitting a requirement into small sub-specifications checked one at a time gave 1.57 times the accuracy. Manual validation effort fell by up to 10.83 times. Checking the whole requirement at once costs more effort.'
    },
    {
        setup: 'Two independent LLM runs formalize the same requirement. An SMT solver, a logic checker, proves the two versions inequivalent.',
        question: 'What does this disagreement most likely signal?',
        a: 'Solver bug',
        b: 'Random noise',
        c: 'Ambiguous wording',
        e: 'Network error',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Ambiguity Signal'],
        explanation: 'In a 2026 study of medical-device safety requirements, requirements with several readings produced formalizations that the solver proved inequivalent. Disagreement is a usable ambiguity signal. Agreement does not prove clarity, since models can share one wrong reading.'
    },
    {
        setup: 'You rewrote a payment function but left its old header comment. An agent will now extend the function.',
        question: 'What is your best move before the payment agent runs?',
        a: 'Rename the function',
        b: 'Lengthen the comment',
        c: 'Update the comment',
        e: 'Bump the timeout',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Comment Upkeep'],
        explanation: 'A 2026 study found outdated comments pulled completions toward the old implementation. The output looked plausible but failed where the code had changed. A longer stale comment keeps the wrong design in front of the agent.'
    },
    {
        setup: 'A teammate says your spec is so clear that a cheap model will match a frontier one.',
        question: 'How did the cheaper models\' output quality compare?',
        a: 'Much better',
        b: 'Equally good',
        c: 'Clearly worse',
        e: 'Slightly better',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Cheaper Models'],
        explanation: 'A 2026 study of six models found mid-tier models gave worse output on the same specification. In compile-and-debug loops they also used more tokens than frontier models. A clear spec does not make the model choice irrelevant.'
    },
    {
        setup: 'You changed a method\'s code but not its docs. You plan to let the agent flag any mismatch.',
        question: 'What is your better move for this method\'s docs?',
        a: 'Trust the agent',
        b: 'Remove the tests',
        c: 'Update docs yourself',
        e: 'Overlook the drift',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Doc Updates'],
        explanation: 'A 2026 study found models detect drift far better when the document changes. When only the code changed, detection fell by 21 to 43 points. Code-side drift is the kind the agent tends to miss.'
    },
    {
        setup: 'A teammate describes each module of the billing app in loose paragraphs before the agent runs.',
        question: 'What format change makes the billing app code more stable?',
        a: 'Longer paragraphs',
        b: 'Casual wording',
        c: 'Structured pseudocode',
        e: 'Fewer modules',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Pseudocode'],
        explanation: 'A 2026 study with GPT-5, DeepSeek-V3.1 and Qwen-3.7 on five medium projects compared specification forms. Fine-grained structured pseudocode gave more stable, higher-quality code than natural language. Longer or more casual paragraphs keep the weaker form.'
    },
    {
        setup: 'Your product manager wants to hand the agent the stakeholder memo about exports, unchanged.',
        question: 'What should you do with the export memo first?',
        a: 'Run it unchanged',
        b: 'Drop the details',
        c: 'Rewrite with structure',
        e: 'Add a deadline',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Issue Rewrite'],
        explanation: 'Four independent studies in 2025 and 2026 found that rewriting an underspecified issue into a structured, information-rich statement raised resolved issues. Practitioners also found stakeholder requirements too abstract to hand over as they are. Shortening or flagging the memo adds nothing the agent needs.'
    },
    {
        setup: 'Your agent keeps putting database calls in the UI layer of your app.',
        question: 'What input most helps the agent respect your app layers?',
        a: 'Longer prompt',
        b: 'Stricter tone',
        c: 'Architecture document',
        e: 'Faster model',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Architecture Doc'],
        explanation: 'A 2026 case study gave a coding agent the architecture document as a first-class input. Architectural conformance of the generated code improved substantially. Length, tone or speed do not tell the agent where each layer ends.'
    },
    {
        setup: 'You remove one constraint from a LiveCodeBench-style task description. Its examples and I/O conventions restate that constraint.',
        question: 'What happens to code correctness on that redundant description?',
        a: 'Sharp drop',
        b: 'Total failure',
        c: 'Little change',
        e: 'Large rise',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Redundancy'],
        explanation: 'A 2026 study of ten models found that under-specification edits that hurt HumanEval had a near-zero net effect on LiveCodeBench. Examples, constraints and I/O conventions restated what was removed. Some removals raised correctness a little, but no large rise was seen.'
    },
    {
        setup: 'On web and household tasks, agents judged ambiguity and chose actions in one step. A prompt split the two judgments apart.',
        question: 'What did the split do to decisions to ask?',
        a: 'Got worse',
        b: 'Stayed flat',
        c: 'Got better',
        e: 'Stopped asking',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Split Decisions'],
        explanation: 'A 2026 study split request uncertainty from action confidence and raised clarification F1 over two baselines, averaged across five models on ALFWorld. A separate 2026 scaffold for SWE-bench saved its questions for complex issues. The household result is not from code.'
    },
    {
        setup: 'Your agent can ask one question about an underspecified issue. It lists five missing details.',
        question: 'Which missing detail does the agent ask about?',
        a: 'The first listed',
        b: 'The longest one',
        c: 'The success-critical one',
        e: 'The random one',
        mmr: 100,
        tags: ['Gaps & Clarification', 'First Question'],
        explanation: 'A 2026 study trained an 8B clarification module on which missing information predicts success. It matched GPT-5\'s resolution rate while asking 41 percent fewer questions. Order, length or chance do not decide which detail matters.'
    },
    {
        setup: 'A three-phase pipeline (locate, repair, validate) fixes issues without letting the model choose its next action.',
        question: 'How did the pipeline rank among 2024 open-source agents?',
        a: 'Lowest score',
        b: 'Middle of pack',
        c: 'Highest score',
        e: 'Did not finish',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Fixed Pipeline'],
        explanation: 'Agentless, a fixed three-phase workflow, had the highest SWE-bench Lite score among open-source agents in 2024, at 32 percent and 0.70 dollars per issue. A fixed human-designed workflow can beat an agent that plans its own steps.'
    },
    {
        setup: 'You can sample a solution 200 times, or first search over many different natural-language plans.',
        question: 'Which approach found more correct competition solutions?',
        a: 'Repeated sampling',
        b: 'Single sample',
        c: 'Plan search',
        e: 'Shorter prompts',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Plan Search'],
        explanation: 'In 2024, Claude 3.5 Sonnet with plan search reached 77 percent pass@200 on LiveCodeBench, against 60.6 percent for repeated sampling. The diversity of the ideas predicted the gain. One sample and shorter prompts do not explore more ideas.'
    },
    {
        setup: 'A teammate says turning on plan mode will make users finish spreadsheet tasks better.',
        question: 'How did plan mode change spreadsheet task outcomes?',
        a: 'Much better results',
        b: 'Much worse results',
        c: 'Similar results',
        e: 'Perfect results',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Plan Mode'],
        explanation: 'In a 2026 study of 24 end-user spreadsheet programmers, a plan mode gave outcomes similar to a no-plan baseline. Users refined less and rated the tool better. The belief that any plan helps did not hold for outcomes.'
    },
    {
        setup: 'You add preconditions and postconditions, what must hold before and after each method, to a class-level spec.',
        question: 'Which models gained most from the explicit conditions?',
        a: 'Larger models',
        b: 'Neither group',
        c: 'Smaller models',
        e: 'Mid-sized models',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Explicit Conditions'],
        explanation: 'A 2025 study had six LLMs build one medium-complexity system. Explicit preconditions and postconditions significantly raised pass rates, more in Python than in C++. The smaller models gained the most.'
    },
    {
        setup: 'A tester model writes tests from your behavioral contract, and the coding agent commits candidates against them.',
        question: 'What should you do with those contract tests each commit?',
        a: 'Freeze them once',
        b: 'Remove failing ones',
        c: 'Regenerate them',
        e: 'Bypass them',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Test Regeneration'],
        explanation: 'A 2026 experiment on a stateful key-value store regenerated tests against each committed candidate from a human-written behavioral contract. It ended with lower failure rates than tests generated once by the same model. A fixed set lets the agent leave behavior unimplemented.'
    },
    {
        setup: 'Your agent will build a repository feature. You can describe it in prose, or hand it selected developer tests.',
        question: 'Which input beat the strongest baselines for Claude Sonnet 4?',
        a: 'Prose only',
        b: 'Code comments',
        c: 'Selected tests',
        e: 'Commit history',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Tests As Input'],
        explanation: 'In 2025, Claude Sonnet 4 got a concise, representative subset of developer-written tests as its specification. It beat the strongest baselines on RepoCod and RepoEval. Which tests were selected mattered.'
    },
    {
        setup: 'An LLM writes postconditions, checks that must hold after a function runs. They all pass on your correct code.',
        question: 'What do these postconditions often fail to catch?',
        a: 'Correct inputs',
        b: 'Passing tests',
        c: 'Buggy code',
        e: 'Valid outputs',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Postconditions'],
        explanation: 'Five 2026 LLMs on 420 tasks wrote postconditions that were more often correct than complete. They held on correct code but missed many defective implementations. Passing on correct code says little about catching bugs.'
    },
    {
        setup: 'A teammate says writing the specification is the easy part, so the agent can write it first.',
        question: 'What share of spec tasks did the best model pass?',
        a: 'Most of them',
        b: 'Nearly every one',
        c: 'About a fifth',
        e: 'About a half',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'Spec Writing'],
        explanation: 'In 2026, the best of 15 models passed 20.2 percent of repository-level executable specification tasks. Writing the specification was harder than writing the code. Model-written formal specifications also left out input assumptions.'
    },
    {
        setup: 'An agent reviews your design proposal, an RFC, and reports no problems.',
        question: 'What is your next move with the RFC?',
        a: 'Merge the proposal',
        b: 'Skip the meeting',
        c: 'Add human reviewers',
        e: 'Drop the review',
        mmr: 100,
        tags: ['Drafting & Reviewing Specs', 'RFC Review'],
        explanation: 'In 2026 tasks from Kubernetes, React, Rust, TVM and vLLM RFCs, the best agent, GPT-5.4, matched 44.4 percent of maintainer critiques. A clean agent review leaves most deficiencies unfound. Human reviewers are still needed.'
    },
    {
        setup: 'An AI tool drafts a spec file for your new feature in seconds.',
        question: 'What do most authors do with an AI-drafted spec?',
        a: 'Ship it unread',
        b: 'Discard it',
        c: 'Curate it',
        e: 'Hand-rewrite it',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'AI Drafting'],
        explanation: 'A 2026 census of public repositories found specifications more often drafted by an AI tool and then curated than written by hand. Authors keep the draft and edit it. They neither ship it unread nor throw it away.'
    },
    {
        setup: 'A teammate expects a finished spec to let the agent run alone with few further prompts.',
        question: 'About how many turns did spec-driven agent conversations average?',
        a: 'One or two',
        b: 'About five',
        c: 'About forty',
        e: 'Over two hundred',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Conversation Turns'],
        explanation: 'A 2026 practice report of 77 agent conversations found they averaged 41 turns. The report refutes the push-button automation story. Spec-first work moves effort upstream rather than removing it.'
    },
    {
        setup: 'You plan to add a testing tool to the agent harness that builds your app from a detailed spec.',
        question: 'What did that testing tool add in a 2026 study?',
        a: 'Better function',
        b: 'Fewer bugs',
        c: 'Only cost',
        e: 'Faster runs',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Harness Tools'],
        explanation: 'In 90 runs in 2026 that built one app from one detailed specification, a testing tool raised cost by 42 to 68 percent with no functional gain. Raising reasoning effort was what improved the results.'
    },
];
exports.default = juniorQuestions;
