"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiCodeReviewStaffQuestions = [
    {
        setup: 'A vendor presents a 40 percent acceptance rate for its code suggestions as proof of quality.',
        question: 'What happened when acceptance became the display reward?',
        a: 'Quality rose',
        b: 'Nothing changed',
        c: 'Quality fell',
        e: 'Latency rose',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Acceptance Metrics'],
        explanation: 'Using suggestion acceptance as the reward signal for display decisions led to suggestions of reduced ' +
            'quality. A critical review of trust research warns against equating trust with the acceptance of generated ' +
            'content, and integration of ChatGPT code into pull requests tracked contextual fit and maintainer trust ' +
            'rather than correctness. Acceptance measures what people took, not what was right.'
    },
    {
        setup: 'You must choose which work to hand to coding agents first, judged by how often their pull requests merge.',
        question: 'Which task type merges best for agents?',
        a: 'Bug fixes',
        b: 'Performance fixes',
        c: 'Documentation updates',
        e: 'Security patches',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Task Type'],
        explanation: 'Agent pull requests merge less often than human ones in the same repositories, and the gap is task-shaped: ' +
            'documentation, CI and build updates merge best, while bug-fix and performance tasks merge worst. For bug ' +
            'fixes one study measured 71.37 percent against 87.62 percent for humans. Behavior-changing work is where agent ' +
            'output needs the most review.'
    },
    {
        setup: 'A dashboard ranks coding agents by their merge rate across GitHub repositories.',
        question: 'What moved agent merge rates from 92 to 60 percent?',
        a: 'Agent model',
        b: 'Task size',
        c: 'Repository popularity',
        e: 'Commit count',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Merge Metrics'],
        explanation: 'Across 2.7 million agent pull requests, the merge rate fell from 91.58 percent in repositories with no ' +
            'stars to 60.05 percent in those with a thousand or more, inside every agent. Only 35.7 percent of rejections ' +
            'reflected a clear agent failure, and merged performance fixes often failed to deliver what they claimed. A ' +
            'merge rate describes the repository and the workflow as much as the agent.'
    },
    {
        setup: 'You are writing a pre-merge checklist aimed at why agent pull requests get rejected.',
        question: 'Which failure dominates their visible rejections?',
        a: 'Style violations',
        b: 'License problems',
        c: 'Incomplete implementation',
        e: 'Rebase conflicts',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Rejection Reasons'],
        explanation: 'Rejected agent pull requests fail in repetitive, predictable ways: incomplete implementation, a ' +
            'mismatch with the specification, and inadequate tests lead the taxonomies. Human rejections spread across ' +
            'more context-specific reasons. Predictable failure modes are what a checklist is good at, so this is where a ' +
            'targeted gate pays.'
    },
    {
        setup: 'You set a policy for which agent pull requests get reviewer time first.',
        question: 'Which pull request profile is most likely to integrate?',
        a: 'Large, many files',
        b: 'Force-pushed often',
        c: 'Small, quickly reviewed',
        e: 'Many commits',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Integration'],
        explanation: 'Agent pull requests are more likely to be accepted when they are small and integrators respond quickly, ' +
            'and reviewer engagement has the strongest association with integration. Larger change sizes and ' +
            'coordination-disrupting actions such as force pushes lower the odds of a merge. Not-merged agent pull ' +
            'requests also touch more files and fail CI more often.'
    },
    {
        setup: 'You staff a rota to check AI-flagged findings, and decide whether each flagged error needs a logged correction.',
        question: 'Which reviewers caught AI errors most reliably?',
        a: 'Oldest participants',
        b: 'AI enthusiasts',
        c: 'AI skeptics',
        e: 'Youngest participants',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Reviewer Attitude'],
        explanation: 'Attitude toward AI was the strongest predictor of performance, above demographics: skeptical ' +
            'participants detected errors more reliably, and those favorable toward automation over-relied on it. ' +
            'Requiring a correction for each flagged error reduced engagement and increased acceptance of wrong ' +
            'suggestions. The task was annotation rather than code, so treat it as a lesson about process design.'
    },
    {
        setup: 'Your review policy runs an AI pre-review on each change, then a human reviews it.',
        question: 'Where does the human reviewer then tend to look?',
        a: 'Wider search',
        b: 'Random sampling',
        c: 'Flagged locations',
        e: 'Test files',
        mmr: 400,
        tags: ['AI Reviewers', 'Review Order'],
        explanation: 'Reviewers who started from an automated review focused on the code locations the LLM indicated rather ' +
            'than searching other parts of the code. They found more low-severity issues and no more high-severity ones, ' +
            'and saved no time. If the policy keeps the AI review first, the human needs an explicit brief for the parts ' +
            'the AI did not flag.'
    },
    {
        setup: 'You are designing an agent pipeline and must pick the gate that decides when generated code is ready.',
        question: 'Which gate does the self-correction evidence support?',
        a: 'Model self-score',
        b: 'Second review prompt',
        c: 'Independent test results',
        e: 'Longer reasoning',
        mmr: 400,
        tags: ['Verification & Tests', 'Pipeline Gates'],
        explanation: 'Self-correction works when it has reliable external feedback such as test results, and is not shown to ' +
            'work from the model\'s own prompted critique. In a recursive training study, a binary self-gate drifted into ' +
            'rubber-stamping while correctness fell. The tests must be independent of the generated code, or they inherit ' +
            'its faults.'
    },
    {
        setup: 'An agent writes a feature and its tests in one session, and CI shows every test green.',
        question: 'Why is green CI weak evidence here?',
        a: 'CI is flaky',
        b: 'Coverage too low',
        c: 'Tests share faults',
        e: 'Tests run slowly',
        mmr: 400,
        tags: ['Verification & Tests', 'Coupled Generation'],
        explanation: 'When one model produces both the implementation and the tests, faults in the code are replicated in the ' +
            'test assertions, so incorrect code and incorrect tests agree. Generating tests after faulty code cut fault ' +
            'detection from 25 to 14 percent. Green CI says the code matches the tests, and here both came from the same ' +
            'misunderstanding.'
    },
    {
        setup: 'Your review guidelines must say where to spend extra scrutiny on AI-suggested changes.',
        question: 'Which property most raises acceptance of wrong suggestions?',
        a: 'AI provenance',
        b: 'Author seniority',
        c: 'Code complexity',
        e: 'File type',
        mmr: 400,
        tags: ['Human Review', 'Scrutiny Policy'],
        explanation: 'Higher code complexity significantly increased the acceptance of incorrect suggested revisions, while ' +
            'an AI or human provenance label had no supported effect. Automation bias rises with how hard an output is to ' +
            'verify. Guidelines that route extra scrutiny by provenance aim at the wrong variable, and complexity is the ' +
            'one that moves the error rate.'
    },
    {
        setup: 'You plan to let an LLM optimize hot paths in a production Java service, validated by JMH benchmarks.',
        question: 'How did LLM optimizations compare with human ones?',
        a: 'Consistently better',
        b: 'About equal',
        c: 'Volatile, lagging',
        e: 'Always failing',
        mmr: 400,
        tags: ['Generated Code Defects', 'Performance Work'],
        explanation: 'On 65 real performance tasks in 2025, LLM solutions were volatile and lagged human developers on average, because the models struggled to find the hotspot. Merged agent performance fixes in 2026 often did not deliver. Benchmark every claimed speed-up.'
    },
    {
        setup: 'You write a review checklist for generated code that should hold across model generations.',
        question: 'What stays stable across generations, per bug taxonomies?',
        a: 'Bug frequencies',
        b: 'Bug locations',
        c: 'Bug categories',
        e: 'Bug owners',
        mmr: 400,
        tags: ['Generated Code Defects', 'Bug Taxonomy'],
        explanation: 'Taxonomies across Codex-era 2022 models, nine 2023-24 models and six HumanEval models found recurring categories such as misread prompts, missed corner cases, hallucinated objects and incomplete generation. Their frequencies shift by generation. Build the checklist on categories.'
    },
    {
        setup: 'Your defect tracker files every generated-code bug as a logic error.',
        question: 'Which class does this miss?',
        a: 'Typo errors',
        b: 'Merge errors',
        c: 'Invented APIs',
        e: 'Build errors',
        mmr: 400,
        tags: ['Generated Code Defects', 'Hallucinated Code'],
        explanation: 'Studies across 2023-25 models treat hallucination, inventing objects, APIs or facts that conflict with the project or library, as an error class of its own beside logic errors. A dedicated category lets you count it and check for it.'
    },
    {
        setup: 'You deploy LLM-improved tests at scale. Each must build, pass reliably and add coverage before it ships.',
        question: 'What share of generated tests cleared all three gates?',
        a: 'Nearly all',
        b: 'About 60 percent',
        c: 'About a quarter',
        e: 'None at all',
        mmr: 400,
        tags: ['Verification & Tests', 'Test Gates'],
        explanation: 'TestGen-LLM at Meta in 2024 found 75 percent of generated tests built, 57 percent passed reliably and 25 percent raised coverage, and engineers accepted 73 percent of what survived. Filters make generated tests trustworthy by discarding most of them.'
    },
    {
        setup: 'Your vendor cites pass rates on a popular code benchmark with thin test suites.',
        question: 'What did 80 times more tests do to them?',
        a: 'Raised them',
        b: 'Left them',
        c: 'Cut them',
        e: 'Randomized them',
        mmr: 400,
        tags: ['Verification & Tests', 'Benchmark Adequacy'],
        explanation: 'With 80 times more tests, pass rates of 26 models including GPT-4 fell by up to 28.9 percent in 2023 and the ranking changed. Other studies find low coverage and mutation scores in the same benchmarks. Thin suites overstate correctness.'
    },
    {
        setup: 'Your pipeline asks an open model to find errors in C code it just wrote, before any test runs.',
        question: 'How well did open models detect their own errors?',
        a: 'Very well',
        b: 'Better than tests',
        c: 'Very poorly',
        e: 'Like experts',
        mmr: 400,
        tags: ['Verification & Tests', 'Self-Detection'],
        explanation: 'General-purpose open models in 2024 performed very poorly at detecting errors in their own generated C code, yet fixed much of it once given failing tests or analyzer reports. Put the external check before the self-review.'
    },
    {
        setup: 'Your team reviews LLM-generated assertions. Reviewers feel equally sure about every verdict.',
        question: 'Where are reviewers least accurate?',
        a: 'Correct assertions',
        b: 'Short assertions',
        c: 'Incorrect assertions',
        e: 'Typed assertions',
        mmr: 400,
        tags: ['Human Review', 'Assertion Review'],
        explanation: 'In a 2026 experiment with 86 programmers, accuracy was 74 percent on correct assertions and 49 percent on incorrect ones, with the same confidence. Wrong but plausible checks are exactly where review fails.'
    },
    {
        setup: 'Leadership proposes AI-only review for all agent pull requests.',
        question: 'Which feedback would disappear first?',
        a: 'Style nits',
        b: 'Typo fixes',
        c: 'Knowledge transfer',
        e: 'Lint warnings',
        mmr: 400,
        tags: ['Human Review', 'Human Feedback'],
        explanation: 'Across 278,790 review conversations in 300 projects, human reviewers gave feedback on understanding, testing and knowledge transfer that AI agents did not, and exchanged 11.8 percent more rounds on AI-generated code in 2025-26. Removing humans removes that.'
    },
    {
        setup: 'Your audit finds agent pull requests that duplicate existing helpers. Reviewers rated them warmly.',
        question: 'How did reviewer sentiment compare with human pull requests?',
        a: 'More negative',
        b: 'More skeptical',
        c: 'More positive',
        e: 'More hostile',
        mmr: 400,
        tags: ['Human Review', 'Redundancy'],
        explanation: 'A 2026 study of 2025 agent pull requests found more redundancy and missed reuse, yet more neutral or positive reviewer sentiment than toward human pull requests. Surface plausibility masks the debt. Add a reuse check to the review.'
    },
    {
        setup: 'A vendor sells a filter that predicts whether a completion will be accepted, using only editor telemetry.',
        question: 'What did such filters show about acceptance?',
        a: 'Tracks correctness',
        b: 'Tracks file size',
        c: 'Tracks the developer',
        e: 'Tracks language',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Acceptance Signals'],
        explanation: 'Filters that never saw the code predicted acceptance well in 2025-26 deployments, and one nearly doubled acceptance from 18.4 to 34.2 percent. Acceptance tracks the developer\'s state and history as much as the code. It is not a quality metric.'
    },
    {
        setup: 'Your tool adds a natural-language explanation to every AI suggestion to build trust.',
        question: 'What did poor explanations do in 2026 studies?',
        a: 'Raised accuracy',
        b: 'Lowered confidence',
        c: 'Raised confidence',
        e: 'Removed errors',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Explanation Effects'],
        explanation: 'Poor explanations raised confidence while lowering accuracy in a 2026 assertion study, and fully explained AI reviews earned the most trust without the most agreement. Reviews of automation bias agree. Explanations can make output feel checked.'
    },
    {
        setup: 'You fund one tooling change to reduce both over- and under-reliance on AI code.',
        question: 'Which change does the evidence support?',
        a: 'Confidence scores',
        b: 'Longer explanations',
        c: 'Cheaper execution',
        e: 'Provenance badges',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Validation Cost'],
        explanation: 'Live runtime values and tests that clarify intent made AI code cheaper to validate by running it, and reduced misplaced reliance in 2023 studies with 17 and 15 programmers. Making execution cheap beat adding words.'
    },
    {
        setup: 'You plan to judge your review bot by how many of its comments developers mark fixed.',
        question: 'What limits that measure?',
        a: 'Too precise',
        b: 'Too slow',
        c: 'Workflow pressure',
        e: 'Too cheap',
        mmr: 400,
        tags: ['AI Reviewers', 'Resolution Metrics'],
        explanation: 'In 2,604 labelled bot comments at Beko in 2026, fixed or won\'t-fix labels reflected workflow pressure and priorities as much as comment quality, and LLM judges agreed with them only 0.44 to 0.62 of the time. Resolution rate is a noisy signal.'
    },
    {
        setup: 'Your platform can show AI-suggested fixes to reviewers, or only to authors.',
        question: 'What did a randomized trial at Meta find for reviewers?',
        a: 'Faster reviews',
        b: 'No change',
        c: 'Slower reviews',
        e: 'Fewer comments',
        mmr: 400,
        tags: ['AI Reviewers', 'Fix Suggestions'],
        explanation: 'In a 2025 Meta safety trial with fine-tuned Llama models, showing AI fixes to reviewers made reviews over 5 percent slower, and showing them only to authors removed the regression. Who sees the AI output decides its cost.'
    },
    {
        setup: 'You replace some peer review with ChatGPT-4o reviews. Engineers describe how each kind of feedback feels.',
        question: 'What rises with LLM feedback?',
        a: 'Emotional strain',
        b: 'Social friction',
        c: 'Cognitive load',
        e: 'Peer conflict',
        mmr: 400,
        tags: ['AI Reviewers', 'Engagement'],
        explanation: 'Interviews with 20 engineers in 2025 found LLM feedback less emotionally costly than peer feedback, but its excess detail raised cognitive load, and adoption depended on trust and context. Two studies from the same authors.'
    },
    {
        setup: 'An enterprise mandates AI coding tools to double merged pull requests per engineer.',
        question: 'What happened to review in that enterprise?',
        a: 'Load halved',
        b: 'Unchanged',
        c: 'Load doubled',
        e: 'Reverts tripled',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Review Capacity'],
        explanation: 'Across 802 developers and 196,212 pull requests from 2024-26, throughput doubled, per-reviewer load roughly doubled and automated review overtook human review, while merge and revert rates held steady. One company, mixed model generations.'
    },
    {
        setup: 'Some projects merge agent changes with little review. You estimate later maintenance cost.',
        question: 'What went with a higher no-review rate?',
        a: 'Lower burden',
        b: 'No difference',
        c: 'Higher burden',
        e: 'Fewer agents',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Maintenance Burden'],
        explanation: 'Across 182 repositories in 2026, each 10-point rise in the no-review rate went with about 6 percent more maintenance burden on agent code. Association only, but skipped review shows up later as corrective work.'
    },
    {
        setup: 'A dashboard counts reviews on AI-generated pull requests as evidence of human oversight.',
        question: 'Who mostly reviews those pull requests?',
        a: 'Senior humans',
        b: 'Two humans each',
        c: 'AI agents',
        e: 'Project owners',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Oversight Metrics'],
        explanation: 'Analyses of the AIDev dataset of 2024-25 agents found most AI pull requests receiving no human review, with the reviews they get dominated by AI agents. One found 75.8 percent without a recorded human review. Review counts overstate oversight.'
    },
];
exports.default = aiCodeReviewStaffQuestions;
