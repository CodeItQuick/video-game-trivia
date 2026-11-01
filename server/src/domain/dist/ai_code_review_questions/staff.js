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
    {
        setup: 'You audit static-analysis issues that AI-authored commits introduced across thousands of repositories.',
        question: 'Roughly what share survived to the latest revision?',
        a: 'About 1 percent',
        b: 'About 5 percent',
        c: 'About 23 percent',
        e: 'About 70 percent',
        mmr: 400,
        tags: ['Generated Code Defects', 'Issue Survival'],
        explanation: 'In 302,600 AI-authored commits from five assistants in 2024-26, over 15 percent introduced an issue and 22.7 percent of introduced issues survived to the latest revision. These are analyzer findings, but they passed whatever review the projects ran.'
    },
    {
        setup: 'You plan review guidance for agents that generate whole classes in your codebase.',
        question: 'Which failures should the guidance target first?',
        a: 'Formatting drift',
        b: 'Comment style',
        c: 'Logic errors',
        e: 'Naming rules',
        mmr: 400,
        tags: ['Generated Code Defects', 'Coordination Errors'],
        explanation: 'Logic errors were 56.2 percent and dependency errors 38.0 percent of 500 annotated class-level failures from frontier models in 2026, and repository-level code from 2024 models carried undefined variables and missing members. Target how the pieces fit.'
    },
    {
        setup: 'A team claims generated code is as fast as human code. Your service needs expert-level speed.',
        question: 'How did generated code fare against expert solutions?',
        a: 'Equal speed',
        b: 'Clearly faster',
        c: 'Much slower',
        e: 'Not measurable',
        mmr: 400,
        tags: ['Generated Code Defects', 'Expert Baseline'],
        explanation: 'Against expert canonical solutions, GPT-4 code averaged 3.12 times the execution time in 2024, and the best model reached about 62 percent of expert efficiency in 2025. Against average human submissions it can look fine. The baseline decides the claim.'
    },
    {
        setup: 'Your pipeline regenerates tests whenever an agent changes behavior, then trusts green runs.',
        question: 'What risk did a 2026 study expose?',
        a: 'Slow pipelines',
        b: 'Flaky runners',
        c: 'Stale assertions',
        e: 'Excess tests',
        mmr: 400,
        tags: ['Verification & Tests', 'Change Awareness'],
        explanation: 'Across eight models and 22,374 variants, over 99 percent of failing tests generated for semantically changed code passed on the original program. Regenerated tests can encode the behavior you meant to change.'
    },
    {
        setup: 'You fund one improvement to an LLM test generator used across the company.',
        question: 'Which change has industrial evidence behind it?',
        a: 'Longer prompts',
        b: 'Bigger models',
        c: 'Mutant feedback',
        e: 'More retries',
        mmr: 400,
        tags: ['Verification & Tests', 'Mutation Guidance'],
        explanation: 'Mutation-guided generation caught up to 28 percent more faulty snippets in 2023, outperformed vanilla prompting in 2025, and engineers at Meta accepted 73 percent of mutation-guided tests in 2025. Telling the model what its tests miss works.'
    },
    {
        setup: 'An agent will write its own formal specification and verify its patch against it.',
        question: 'What did self-written specifications add to resolution?',
        a: 'Ten points',
        b: 'Five points',
        c: 'Zero points',
        e: 'Twenty points',
        mmr: 400,
        tags: ['Verification & Tests', 'Spec Authorship'],
        explanation: 'With Claude Opus 4.8 on 500 real issues in 2026, a correct specification lifted resolution from 85 to 95 percent, yet an agent writing its own gained nothing, and 56 percent of its specifications passed audit. Someone independent must own the spec.'
    },
    {
        setup: 'Most pull requests in your org will soon be agent-authored.',
        question: 'How did reviews of agent pull requests differ in tone?',
        a: 'More social',
        b: 'More personal',
        c: 'More analytic',
        e: 'More emotional',
        mmr: 400,
        tags: ['Human Review', 'Review Culture'],
        explanation: 'Across 40,214 pull requests in 2,807 repositories, reviews of 2025 agent pull requests were more analytic and less social and drew proportionally more bot comments. The mentoring side of review shrinks unless someone keeps it.'
    },
    {
        setup: 'You write intake rules for AI-authored pull requests from outside contributors.',
        question: 'What did surveyed reviewers want each one to carry?',
        a: 'A model badge',
        b: 'A token count',
        c: 'An accountable owner',
        e: 'A long prompt',
        mmr: 400,
        tags: ['Human Review', 'Ownership Policy'],
        explanation: 'In a 2026 survey of 239 practitioners, review effort depended on bounded scope, project-grounded rationale, validation beyond CI and an owner after merge, and a 2025 study found LLM review undermining peer accountability. Intake rules should name the human.'
    },
    {
        setup: 'Your reviewers report high confidence in their verdicts on generated assertions.',
        question: 'How did confidence track accuracy in a 2026 experiment?',
        a: 'Rose with accuracy',
        b: 'Fell with accuracy',
        c: 'Stayed the same',
        e: 'Doubled with accuracy',
        mmr: 400,
        tags: ['Human Review', 'Confidence Gap'],
        explanation: 'Programmers judged correct assertions at 74 percent and incorrect ones at 49 percent, with the same confidence in both, in a 2026 experiment with 86 participants. Confidence did not separate right from wrong verdicts, so it cannot gate a review.'
    },
    {
        setup: 'You can require reviewers to record their own verdict before the AI verdict appears.',
        question: 'What does the evidence predict for user satisfaction?',
        a: 'Highest ratings',
        b: 'No difference',
        c: 'Lowest ratings',
        e: 'Mixed ratings',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Forcing Designs'],
        explanation: 'Cognitive forcing designs reduced overreliance most in 2021 and 2025 experiments, and participants rated them least favorably. The studies used non-code tasks. Expect pushback, and judge the design by error rates, not by how it feels.'
    },
    {
        setup: 'You must choose what AI explanations in your review tool should optimize.',
        question: 'Which property made explanations reduce overreliance?',
        a: 'Text length',
        b: 'Stated confidence',
        c: 'Verification cost',
        e: 'Friendly tone',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Explanation Design'],
        explanation: 'Five 2022 studies with 731 participants found overreliance fell when checking the AI answer became cheaper and rose with difficulty, so explanations helped only when they cut the cost of verification. Design for checkability, not persuasion.'
    },
    {
        setup: 'Leadership wants a training session where reviewers debug the AI\'s mistakes first.',
        question: 'What did such debugging do to reliance in 2024?',
        a: 'Calibrated it',
        b: 'Increased it',
        c: 'Lowered it broadly',
        e: 'Left it alone',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Weakness Training'],
        explanation: 'In a 2024 study of 234 participants on a non-code task, debugging the AI first lowered reliance across the board instead of calibrating it, so people also rejected good advice. Training on weaknesses alone does not teach when to trust.'
    },
    {
        setup: 'You plan a two-model setup where one writes code and another reviews it.',
        question: 'What decides whether the reviewer model helps?',
        a: 'Its vendor',
        b: 'Its family',
        c: 'Its strength',
        e: 'Its speed',
        mmr: 400,
        tags: ['AI Reviewers', 'Reviewer Pairing'],
        explanation: 'In 2026, Claude reviewing Codex raised pass rates from 71.6 to 89.7 percent while Codex reviewing Claude lowered them, and a different-family reviewer was no better than a fresh same-model session. Capability, not family, decides.'
    },
    {
        setup: 'Your OKR for the review bot is the share of its comments marked fixed.',
        question: 'Why is that a weak measure of usefulness?',
        a: 'Too precise',
        b: 'Too cheap',
        c: 'Workflow pressure',
        e: 'Too stable',
        mmr: 400,
        tags: ['AI Reviewers', 'Bot Metrics'],
        explanation: 'At Beko in 2026, fixed or won\'t-fix labels on 2,604 bot comments reflected workflow pressure and priorities as much as quality, and LLM judges agreed with them only 0.44 to 0.62 of the time. A resolution rate measures the team as much as the bot.'
    },
    {
        setup: 'A vendor shows an AI reviewer catching most injected bugs in a demo.',
        question: 'How did one model do on real bug-fix diffs?',
        a: 'About as well',
        b: 'Even better',
        c: 'Far worse',
        e: 'Perfectly',
        mmr: 400,
        tags: ['AI Reviewers', 'Synthetic Bugs'],
        explanation: 'In 2026 the best of five models scored F1 0.847 on injected bugs against 0.066 on real ones, and F1 fell from 0.657 on diffs under 10 lines to 0.043 on diffs over 150. Ask for real-diff results before buying.'
    },
    {
        setup: 'Agents in your org open hardening and error-handling pull requests.',
        question: 'How did similar pull requests fare on GitHub?',
        a: 'Merged faster',
        b: 'Merged equally',
        c: 'Merged less',
        e: 'Never reviewed',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Security Review'],
        explanation: 'Among 33,000 AIDev pull requests from 2025 agents, the 1,293 security-related ones merged less often and waited longer for review, and rejection tracked complexity and verbosity more than the topic. Keep them small and plain.'
    },
    {
        setup: 'You will route agent pull requests to reviewers using a model trained at creation time.',
        question: 'Which signal mattered least for predicting merges?',
        a: 'Repository context',
        b: 'Patch size',
        c: 'Agent identity',
        e: 'Description text',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Triage Signals'],
        explanation: 'In 2025-26 models, repository context was the strongest signal and patch size and description mattered, while agent identity added almost nothing to predicting merges of 31,284 pull requests. Triage on the change and the project, not the vendor.'
    },
    {
        setup: 'You plan to staff a project with less experienced developers using coding agents.',
        question: 'What happened to maintainers\' review load in a 2026 study?',
        a: 'It fell',
        b: 'It held',
        c: 'It rose',
        e: 'It vanished',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Contributor Mix'],
        explanation: 'Pull requests from less experienced developers in 2025 were larger, drew 4.52 times more review comments, were accepted 31 percent less often and stayed open 5.16 times longer. Cheap generation moves the cost onto reviewers.'
    },
    {
        setup: 'Your incident runbook assumes generated-code bugs are one-token slips with one-minute fixes.',
        question: 'What does the evidence say about these bugs?',
        a: 'Usually trivial',
        b: 'Usually cosmetic',
        c: 'Usually multi-line',
        e: 'Usually absent',
        mmr: 400,
        tags: ['Generated Code Defects', 'Fix Budgets'],
        explanation: 'Incorrect code from six 2023-24 models usually held non-trivial errors spread across several lines and locations, and generated code was shorter yet more complex than canonical solutions. Budget for real debugging time.'
    },
    {
        setup: 'You report how much static-analysis debt AI-authored commits leave behind.',
        question: 'Which finding fits that report?',
        a: 'All fixed',
        b: 'None introduced',
        c: 'Some persist',
        e: 'All critical',
        mmr: 400,
        tags: ['Generated Code Defects', 'Debt Accumulation'],
        explanation: 'Over 15 percent of commits from five assistants in 2024-26 introduced at least one analyzer issue, mostly smells, and 22.7 percent of introduced issues survived to the latest revision. Analyzer findings are not confirmed failures, but they persist.'
    },
    {
        setup: 'Agents will write code across service and class boundaries in your monorepo.',
        question: 'Where should review effort concentrate?',
        a: 'Pure functions',
        b: 'Unit helpers',
        c: 'Cross-class calls',
        e: 'String constants',
        mmr: 400,
        tags: ['Generated Code Defects', 'Context Boundaries'],
        explanation: 'Generated code fails far more often when a method depends on code outside its class, as four assistants showed on 100 real Java methods in 2024, and real-project bugs distribute differently from benchmark ones. Boundaries carry the risk.'
    },
    {
        setup: 'Your agent loop uses the model\'s own critique to drive repairs.',
        question: 'Which change would most improve repair?',
        a: 'More self-critique',
        b: 'Longer prompts',
        c: 'Stronger critic',
        e: 'Higher temperature',
        mmr: 400,
        tags: ['Verification & Tests', 'Repair Feedback'],
        explanation: 'Self-repair on GPT-4 in 2023 was bottlenecked by feedback: expert human feedback and feedback from a stronger model unlocked gains the model\'s own did not, and self-generated tests biased repair in 2025. Improve the critic.'
    },
    {
        setup: 'Your pipeline can feed linter and analyzer output back to the generating model before review.',
        question: 'What did ten rounds of such feedback achieve with GPT-4o?',
        a: 'No gain',
        b: 'Small gain',
        c: 'Sharp drop',
        e: 'More warnings',
        mmr: 400,
        tags: ['Verification & Tests', 'Analyzer Loops'],
        explanation: 'With GPT-4o in 2025, readability violations fell from over 80 to 11 percent and reliability warnings from over 50 to 11 percent in ten rounds. These are analyzer findings, but the loop is cheap and works.'
    },
    {
        setup: 'After each behavior change, your agent regenerates the tests for the changed code.',
        question: 'What did failing regenerated tests usually match?',
        a: 'The new spec',
        b: 'Random output',
        c: 'The old program',
        e: 'The test plan',
        mmr: 400,
        tags: ['Verification & Tests', 'Regenerated Suites'],
        explanation: 'Across eight models and 22,374 variants in 2026, over 99 percent of failing tests generated for changed code passed on the original program. Regenerated tests can lock in the old behavior. Review them against the intended change.'
    },
    {
        setup: 'Your policy labels every AI-suggested revision, expecting reviewers to catch more errors.',
        question: 'What did a controlled experiment find for acceptance?',
        a: 'Large effect',
        b: 'Small effect',
        c: 'Negligible effect',
        e: 'Reverse effect',
        mmr: 400,
        tags: ['Human Review', 'Labelling Policy'],
        explanation: 'In a 2026 experiment with 385 participants and correctness held fixed, the provenance label had no supported effect on acceptance or on the effect of complexity. Labels may change attention, but not the acceptance decision.'
    },
    {
        setup: 'The same reviewers have approved agent pull requests for months.',
        question: 'What risk does long exposure create?',
        a: 'Rising scrutiny',
        b: 'Faster rejection',
        c: 'Rising approval',
        e: 'Fewer approvals',
        mmr: 400,
        tags: ['Human Review', 'Reviewer Rotation'],
        explanation: 'Among 400 repeat reviewers of 2025 agent pull requests, approval rose from 30.1 to 36.8 percent and inline comments fell 22 percent over seven months while change size stayed flat. Rotate reviewers or audit their drift.'
    },
    {
        setup: 'You set standards for how agents must describe their pull requests.',
        question: 'Why does description style matter?',
        a: 'Only aesthetics',
        b: 'Only search',
        c: 'Reviewer response',
        e: 'Only archiving',
        mmr: 400,
        tags: ['Human Review', 'Description Standards'],
        explanation: 'Description style across five 2025 agents was associated with reviewer engagement, response time and merge outcome, and descriptions claiming unimplemented changes were accepted far less. Require descriptions that match the diff.'
    },
    {
        setup: 'Your IDE team wants to highlight uncertain parts of each completion.',
        question: 'Which signal should drive the highlight?',
        a: 'Token probability',
        b: 'Token length',
        c: 'Predicted edits',
        e: 'Random choice',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Highlight Design'],
        explanation: 'In a 2023 study with 30 programmers, highlighting tokens likely to be edited sped completion and targeted edits, while highlighting by generation probability gave no benefit. Model probability is not a map of its errors.'
    },
    {
        setup: 'Your assistant can add explanatory comments to every generated function.',
        question: 'What risk do such comments carry?',
        a: 'Fewer reads',
        b: 'Slower builds',
        c: 'Higher adoption',
        e: 'Lost history',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Comment Policy'],
        explanation: 'In 2025, AI-written comments significantly raised how much of the generated code 173 programmers adopted, whatever their expertise. Comments persuade. They do not make the code correct, so review does not get lighter.'
    },
    {
        setup: 'Your quarterly goal is to raise the acceptance rate of AI suggestions.',
        question: 'What did Copilot data show when acceptance drove decisions?',
        a: 'Better suggestions',
        b: 'Same suggestions',
        c: 'Worse suggestions',
        e: 'Faster suggestions',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Success Metrics'],
        explanation: 'In 2023 telemetry from 535 Copilot programmers, using acceptance as the reward led to suggestions of reduced quality, and integration of ChatGPT code tracked contextual fit rather than correctness. Acceptance is not a quality target.'
    },
    {
        setup: 'You make your LLM reviewer explain each verdict and propose a fix.',
        question: 'What did that do to misjudgments of correct code?',
        a: 'Reduced them',
        b: 'Removed them',
        c: 'Raised them',
        e: 'Hid them',
        mmr: 400,
        tags: ['AI Reviewers', 'Detailed Prompts'],
        explanation: 'In 2025, LLMs often misclassified correct code as not meeting requirements, and prompts requiring explanations and fixes raised the misjudgment rate. More instruction made the reviewer less reliable.'
    },
    {
        setup: 'You roll out an LLM reviewer and track pull request closure time.',
        question: 'What did one industrial rollout see?',
        a: 'Halved time',
        b: 'Same time',
        c: 'Longer time',
        e: 'No reviews',
        mmr: 400,
        tags: ['AI Reviewers', 'Rollout Results'],
        explanation: 'In 2024, developers resolved 73.8 percent of LLM comments, yet average closure time rose from 5 hours 52 minutes to 8 hours 20 minutes, varying by project. Whether AI review saves time is contested and depends on the setting.'
    },
    {
        setup: 'Two in-house AI reviewers report strong precision and fewer human comments.',
        question: 'How should you weigh those numbers?',
        a: 'As independent',
        b: 'As benchmarks',
        c: 'As self-reports',
        e: 'As audits',
        mmr: 400,
        tags: ['AI Reviewers', 'Vendor Reports'],
        explanation: 'BitsAI-CR at ByteDance reported about 75 percent precision in 2025 and RovoDev at Atlassian about a third fewer human comments in 2026, both reported by the teams that built them. Promising, and not independent evidence.'
    },
    {
        setup: 'You design a pre-merge gate for agent pull requests.',
        question: 'Which failure should the gate check first?',
        a: 'Style breaks',
        b: 'License headers',
        c: 'Incomplete implementation',
        e: 'Branch names',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Pre-Merge Gates'],
        explanation: 'Rejected agent pull requests from 2025 agents failed mostly through incomplete implementation, specification mismatch and inadequate tests, in repetitive, predictable ways. Predictable failures are what gates catch well.'
    },
    {
        setup: 'Maintainers often leave design feedback that agents must interpret.',
        question: 'Where do agent pull requests most often stall?',
        a: 'First commit',
        b: 'CI setup',
        c: 'Iterative refinement',
        e: 'Branch creation',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Feedback Loops'],
        explanation: 'In 33,707 AIDev pull requests, agents excelled at narrow automation, with 28.3 percent merged at once, but often abandoned pull requests when feedback was subjective. Agent-only reviewed pull requests were abandoned more often too.'
    },
    {
        setup: 'You can only review a fifth of incoming agent pull requests closely.',
        question: 'What can flag the expensive ones at creation?',
        a: 'Agent brand',
        b: 'Time of day',
        c: 'Patch size',
        e: 'Author name',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Intake Triage'],
        explanation: 'A 2026 model using patch size and file types caught 69 percent of high-effort agent pull requests within a 20 percent review budget, AUC 0.96, and acceptance was predictable from description and metadata. Agent identity added little.'
    },
    {
        setup: 'You write the review policy for generated code in a payments service.',
        question: 'Which check deserves a mandatory line?',
        a: 'Variable naming',
        b: 'Comment length',
        c: 'Input validation',
        e: 'File ordering',
        mmr: 400,
        tags: ['Generated Code Defects', 'Robustness Policy'],
        explanation: 'Across 2023-26 studies, generated code often omitted input validation and error handling: 35.2 percent of outputs were less robust than human code, over 90 percent from a missing conditional, and exception handling was often a catch-all.'
    },
    {
        setup: 'A colleague argues that code a model has seen many times in training must be right.',
        question: 'What did a Codex study find against that?',
        a: 'Rare bugs',
        b: 'No bugs',
        c: 'Familiar bugs',
        e: 'Only typos',
        mmr: 400,
        tags: ['Generated Code Defects', 'Training Data'],
        explanation: 'Codex and similar 2022 models reproduced known one-line Java bugs verbatim about twice as often as the known fixes. Frequency in training is not correctness. The study speaks to that generation, and the lesson transfers.'
    },
    {
        setup: 'Your checklist for generated code must name one bug pattern every reviewer checks.',
        question: 'Which pattern recurs across model generations?',
        a: 'Unicode errors',
        b: 'Tab characters',
        c: 'Corner cases',
        e: 'Long files',
        mmr: 400,
        tags: ['Generated Code Defects', 'Missed Edges'],
        explanation: 'Bug taxonomies of Codex-era 2022 models and of nine 2023-24 models both list missed corner cases among recurring patterns, beside misread prompts and hallucinated objects. Frequencies shift by generation, categories persist.'
    },
    {
        setup: 'You compare test generators for debugging code that may already contain the bug.',
        question: 'Which metric should you not lean on here?',
        a: 'Real bug detection',
        b: 'Manual review',
        c: 'Mutation score',
        e: 'Failing tests',
        mmr: 400,
        tags: ['Verification & Tests', 'Evaluation Design'],
        explanation: 'A 2026 replication found coverage and mutation scores of LLM-generated tests stopped predicting real-bug detection when the code under test could be buggy, though they stayed useful for regression settings. Measure real-bug detection instead.'
    },
    {
        setup: 'A vendor quotes a top score on a benchmark with a handful of tests per task.',
        question: 'What did denser test suites do to such rankings?',
        a: 'Confirmed them',
        b: 'Froze them',
        c: 'Reordered them',
        e: 'Removed them',
        mmr: 400,
        tags: ['Verification & Tests', 'Vendor Benchmarks'],
        explanation: 'With 80 times more tests, pass rates of 26 models fell by up to 28.9 percent in 2023 and models changed places, and benchmark suites showed low branch coverage and weak mutation scores. Thin benchmarks rank wrong code high.'
    },
    {
        setup: 'Leadership sets an 85 percent coverage target for AI-generated tests.',
        question: 'Why is that target a weak quality gate?',
        a: 'Too strict',
        b: 'Too costly',
        c: 'Weak detection',
        e: 'Too slow',
        mmr: 400,
        tags: ['Verification & Tests', 'Coverage Targets'],
        explanation: 'LLM-generated suites in 2024-26 reached about 80 percent coverage with about 35 percent mutation scores, and one suite at full coverage killed 4 percent of mutants. Gate on detection, such as mutation score, not coverage.'
    },
    {
        setup: 'You audit whether developers actually look at AI code before accepting it.',
        question: 'What did two eye-tracking studies find?',
        a: 'Close reading',
        b: 'Equal reading',
        c: 'Less attention',
        e: 'Double reading',
        mmr: 400,
        tags: ['Human Review', 'Attention Audit'],
        explanation: 'Copilot users in 2022 gave model-generated code less visual attention than human code, and in 2025 about half of inline suggestions were never looked at. Acceptance without reading is common.'
    },
    {
        setup: 'Contributors without prior ownership open most AI-co-authored pull requests in your org.',
        question: 'How were most of those merged in a 2026 study?',
        a: 'After two reviews',
        b: 'After long debate',
        c: 'Without explicit review',
        e: 'After a revert',
        mmr: 400,
        tags: ['Human Review', 'Ownership Gaps'],
        explanation: 'About 80 percent of AI-co-authored pull requests from contributors without prior ownership merged without explicit review in 2026, and most repositories lacked guidelines for AI agents. Write the guideline.'
    },
    {
        setup: 'You decide whether to require marking AI-written code in pull requests.',
        question: 'What does the evidence say labels change?',
        a: 'Acceptance rates',
        b: 'Bug counts',
        c: 'Reviewer attention',
        e: 'Merge speed',
        mmr: 400,
        tags: ['Human Review', 'Provenance Policy'],
        explanation: 'A 2024 study found that developers often could not tell LLM code apart, and knowing raised search and workload, while a 2026 study found a label raised fixation time without changing thoroughness, and another found no effect on acceptance.'
    },
    {
        setup: 'Telemetry shows some engineers accept completions within a second of seeing them.',
        question: 'What did a study link fast accepting to?',
        a: 'Higher skill',
        b: 'Better tests',
        c: 'Weaker engagement',
        e: 'Faster builds',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Accept Habits'],
        explanation: 'In a 2026 study, higher tab-accept rates went with worse attention-check performance and longer dwell with better. It is correlational, but a one-second accept is unlikely to be a review.'
    },
    {
        setup: 'Your process requires reviewers to log a correction for every AI error they flag.',
        question: 'What did that requirement do in a 2025 study?',
        a: 'Raised engagement',
        b: 'Cut errors',
        c: 'Raised acceptance',
        e: 'Saved time',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Process Design'],
        explanation: 'In a 2025 study of 2,784 participants, requiring a correction for each flagged error reduced engagement and increased acceptance of incorrect suggestions, and skeptical participants caught errors more reliably. The task was annotation, not code.'
    },
    {
        setup: 'Reviewers in your org read AI summaries instead of diffs for routine changes.',
        question: 'How far did GPT-5.2 close the summary gap?',
        a: 'Fully closed',
        b: 'Not at all',
        c: 'Mostly closed',
        e: 'Made it worse',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Summary Reliance'],
        explanation: 'In 2026, GPT-4 summaries missed injected behavior changes on about half of real programs, and GPT-5.2 reached 85.3 percent, still missing about one in seven. A summary is not a substitute for the diff.'
    },
    {
        setup: 'You can tune your review bot to post many comments or a few targeted ones.',
        question: 'Which setting fits the evidence?',
        a: 'Many comments',
        b: 'Every line',
        c: 'Targeted few',
        e: 'No comments',
        mmr: 400,
        tags: ['AI Reviewers', 'Bot Tuning'],
        explanation: 'Across 7,416 bot comments on 4,532 AIDev pull requests in 2026, more comments went with longer resolution and lower average relevance, and comment quality showed no link to outcomes. Fewer, targeted comments fit the data.'
    },
    {
        setup: 'You set a maximum diff size for changes that only an AI reviewer checks.',
        question: 'What did one study find beyond 150 lines?',
        a: 'Stable quality',
        b: 'Better recall',
        c: 'Near-zero F1',
        e: 'Higher precision',
        mmr: 400,
        tags: ['AI Reviewers', 'Diff Budget'],
        explanation: 'In 2026, F1 fell from 0.657 on diffs under 10 lines to 0.043 on diffs over 150 across five models, and recall on performance bugs was near zero. AI-only review needs a small diff limit.'
    },
    {
        setup: 'Your policy shows reviewers the AI review before they read the code.',
        question: 'What did a controlled experiment find for high-severity issues?',
        a: 'Found more',
        b: 'Found twice',
        c: 'Found same',
        e: 'Found all',
        mmr: 400,
        tags: ['AI Reviewers', 'Review Ordering'],
        explanation: 'In a 2024 experiment with 29 professionals, starting from an LLM review found more low-severity issues and no more high-severity ones, saved no time, and focused attention on flagged locations. Order matters.'
    },
    {
        setup: 'Your quarterly report credits every merged agent pull request to the agent.',
        question: 'What share of merged Claude Code ones needed human changes?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'About 45 percent',
        e: 'About 95 percent',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Merge Accounting'],
        explanation: '45.1 percent of merged Claude Code pull requests needed additional changes in 2025, and 15.4 percent of merged agentic pull requests needed explicit reviewer involvement. Merge credit belongs partly to people.'
    },
    {
        setup: 'You route security-hardening work to agents to save reviewer time.',
        question: 'What did review latency do for such agent pull requests?',
        a: 'Shrank',
        b: 'Held',
        c: 'Grew',
        e: 'Vanished',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Hardening Work'],
        explanation: 'Security-related agent pull requests in 2025 AIDev data merged less often and waited longer for review than other agent pull requests, and rejection followed complexity and verbosity. They save less reviewer time than expected.'
    },
    {
        setup: 'You will track reverts to compare agents across your repositories.',
        question: 'What caution did the two revert studies raise?',
        a: 'Same counting',
        b: 'No variation',
        c: 'Different counting',
        e: 'No reverts',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Revert Monitoring'],
        explanation: 'One 2026 study found reverting commits in 0.7 to 7.6 percent of agent pull requests by agent, and another compared revert rates with humans using a different count. Define the measure before comparing vendors.'
    },
    {
        setup: 'You plan which work to hand to agents based on function-level benchmark results.',
        question: 'What correction should repository-level evidence apply?',
        a: 'Raise expectations',
        b: 'No correction',
        c: 'Lower expectations',
        e: 'Ignore benchmarks',
        mmr: 400,
        tags: ['Generated Code Defects', 'Capability Planning'],
        explanation: 'On repository tasks, GPT-4 passed 20.73 percent of EvoCodeBench in 2024, GPT-5 37.57 percent of masked-file reconstructions in 2026, and the best model 45.6 percent of class-level tasks. Plan for far less than benchmark scores imply.'
    },
    {
        setup: 'Your SLA depends on tight latency, and agents now write some hot-path code.',
        question: 'Which gate does the efficiency evidence support?',
        a: 'Test pass only',
        b: 'Code review only',
        c: 'Benchmark runs',
        e: 'Lint only',
        mmr: 400,
        tags: ['Generated Code Defects', 'Performance Gates'],
        explanation: 'GPT-4 code averaged 3.12 times expert execution time in 2024, and the best model reached about 62 percent of expert efficiency in 2025. Passing tests and reading code will not show this; measuring will.'
    },
    {
        setup: 'Agents keep submitting pull requests that claim performance wins.',
        question: 'What should your policy require before merge?',
        a: 'A long description',
        b: 'A senior approval',
        c: 'A measured benchmark',
        e: 'A second agent',
        mmr: 400,
        tags: ['Generated Code Defects', 'Speed-Up Claims'],
        explanation: 'Merged agent performance fixes in 2026 often did not deliver when re-executed, and LLM optimizations on 65 real Java tasks in 2025 were volatile and lagged humans. Require the measurement, not the claim.'
    },
    {
        setup: 'An audit finds generated handlers crashing on empty or malformed input.',
        question: 'Where do such robustness gaps mostly come from?',
        a: 'Slow I/O',
        b: 'Bad logs',
        c: 'Absent checks',
        e: 'Old libraries',
        mmr: 400,
        tags: ['Generated Code Defects', 'Guard Clauses'],
        explanation: 'Over 90 percent of robustness gaps in 2025 generated code came from missing conditional checks, and generated code often omitted validation in a 2026 study of 86,726 failing samples. Make guard clauses a review item.'
    },
    {
        setup: 'Your agent writes code and tests together. You can add one independent check.',
        question: 'What must that check be independent of?',
        a: 'The CI tool',
        b: 'The language',
        c: 'The generated code',
        e: 'The repository',
        mmr: 400,
        tags: ['Verification & Tests', 'Independent Tests'],
        explanation: 'Tests generated after faulty code inherit the fault: detection fell from 25 to 14 percent in 2026, and bug detection fell 47 percent across 11 models. Tests must come from the requirement, not from the code.'
    },
    {
        setup: 'A dashboard reports AI-test coverage as the quality signal for each service.',
        question: 'What should it report beside coverage?',
        a: 'Line counts',
        b: 'Test runtime',
        c: 'Mutation score',
        e: 'Commit counts',
        mmr: 400,
        tags: ['Verification & Tests', 'Quality Dashboards'],
        explanation: 'LLM-generated suites in 2024-26 reached about 80 percent coverage with about 35 percent mutation scores, and one at 100 percent coverage killed 4 percent of mutants. Report detection beside execution.'
    },
    {
        setup: 'Your policy assumes every AI suggestion is read before acceptance.',
        question: 'What does eye-tracking evidence say about that assumption?',
        a: 'Fully confirmed',
        b: 'Partly true',
        c: 'Often false',
        e: 'Never tested',
        mmr: 400,
        tags: ['Human Review', 'Eyes on Code'],
        explanation: 'Copilot users gave model code less visual attention than human code in 2022, and about half of inline suggestions were never looked at in 2025. Policies that assume reading need a check that reading happened.'
    },
    {
        setup: 'You must choose between labelling AI revisions and adding complexity-based review routing.',
        question: 'Which factor showed no effect on wrong acceptances?',
        a: 'Code complexity',
        b: 'Both of them',
        c: 'AI labels',
        e: 'Neither one',
        mmr: 400,
        tags: ['Human Review', 'Labels Versus Process'],
        explanation: 'In a 2026 experiment with 385 participants, the provenance label had no supported effect on acceptance, while higher complexity raised acceptance of wrong revisions. Route scrutiny by complexity.'
    },
    {
        setup: 'Your graduate hires will review AI-generated code from their first week.',
        question: 'What does the evidence say they will struggle with?',
        a: 'Nothing much',
        b: 'Only syntax',
        c: 'Judging correctness',
        e: 'Only tooling',
        mmr: 400,
        tags: ['Human Review', 'Reviewer Training'],
        explanation: 'CS1 students understood generated implementations on 32.5 percent of tasks in 2025, and 120 beginners in 2024 struggled to judge generated code. Train comprehension before granting approval rights.'
    },
    {
        setup: 'Your assistant explains every suggestion, and reviewers report high confidence.',
        question: 'What did poor explanations do to accuracy?',
        a: 'Raised it',
        b: 'Held it',
        c: 'Lowered it',
        e: 'Fixed it',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Confidence Effects'],
        explanation: 'In a 2026 study, low-quality explanations lowered judgment accuracy while raising confidence, and explanations gave no overall benefit. Confidence after an explanation is not evidence of accuracy.'
    },
    {
        setup: 'Your annual survey measures trust in AI tools by suggestion acceptance.',
        question: 'What did a critical review warn about that?',
        a: 'Too costly',
        b: 'Too slow',
        c: 'Wrong construct',
        e: 'Too strict',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Trust Measures'],
        explanation: 'A 2025 critical review warned against equating trust with acceptance of generated content, Copilot data in 2023 showed optimizing acceptance lowered quality, and ChatGPT code integration tracked fit rather than correctness.'
    },
    {
        setup: 'You fund one feature to cut overreliance in your review tool.',
        question: 'Which feature does the evidence favor?',
        a: 'Longer rationales',
        b: 'Confidence meters',
        c: 'Cheaper verification',
        e: 'Brand labels',
        mmr: 400,
        tags: ['Trust & Acceptance', 'Tool Budget'],
        explanation: 'Five 2022 studies with 731 participants found overreliance fell only when verification became cheaper, and code studies found live values and intent tests reducing misplaced reliance. Fund the cheap check.'
    },
    {
        setup: 'Your AI reviewer will report defects across a large codebase.',
        question: 'How should you plan to handle its reports?',
        a: 'Auto-fix all',
        b: 'Trust all',
        c: 'Verify each',
        e: 'Ignore all',
        mmr: 400,
        tags: ['AI Reviewers', 'Triage Load'],
        explanation: 'About half of Copilot review bugs were confirmed in 2026, an adversarial pipeline discarded about 80 percent of model-proposed defects, and ten model reviewers once endorsed a nonexistent bug. Budget verification time.'
    },
    {
        setup: 'Your AI reviewer posts both refactoring and functional comments.',
        question: 'Which kind did reviewers accept less often in a study?',
        a: 'Refactor ones',
        b: 'Name ones',
        c: 'Functional ones',
        e: 'Format ones',
        mmr: 400,
        tags: ['AI Reviewers', 'Comment Mix'],
        explanation: 'At Mozilla and Ubisoft in 2024, functional comments were accepted about 5 percent of the time against about 18 percent for refactoring ones. The AI reviewer is least trusted where bugs live.'
    },
    {
        setup: 'Teams that built in-house AI reviewers filter every comment for precision before posting.',
        question: 'What did that filtering make possible?',
        a: 'Zero reviewers',
        b: 'Perfect recall',
        c: 'Usable precision',
        e: 'No human comments',
        mmr: 400,
        tags: ['AI Reviewers', 'Precision Gates'],
        explanation: 'BitsAI-CR at ByteDance reported about 75 percent precision in 2025 and RovoDev at Atlassian about a third fewer human comments in 2026, both by filtering heavily. Self-reported numbers, but the design lesson holds.'
    },
    {
        setup: 'Leadership proposes letting an AI reviewer approve pull requests alone.',
        question: 'What share of human-flagged issues did top models find?',
        a: 'Almost all',
        b: 'About two thirds',
        c: 'Under a third',
        e: 'About half',
        mmr: 400,
        tags: ['AI Reviewers', 'Coverage Gap'],
        explanation: 'Eight frontier models found 15 to 31 percent of human-flagged issues on 350 pull requests in 2026, and more context made them worse. A 2025 benchmark of 1,000 pull requests agreed. AI-only approval leaves most issues unseen.'
    },
    {
        setup: 'You write a checklist agents must pass before opening a pull request.',
        question: 'Which item addresses a top rejection cause?',
        a: 'Emoji in title',
        b: 'Branch naming',
        c: 'Spec coverage',
        e: 'Commit time',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Checklist Design'],
        explanation: 'Rejected agent pull requests from 2025 agents failed mostly through incomplete implementation, specification mismatch and inadequate tests, in predictable ways. A spec-coverage check targets the leading causes.'
    },
    {
        setup: 'Two agents differ in revert rate by a factor of ten in one study.',
        question: 'What should you conclude for your own repositories?',
        a: 'Rates transfer',
        b: 'Rates irrelevant',
        c: 'Measure locally',
        e: 'Pick cheapest',
        mmr: 400,
        tags: ['Pull Request Outcomes', 'Vendor Comparison'],
        explanation: 'Revert rates ranged from 0.7 to 7.6 percent across five 2025 agents in one study, and another compared agents with humans using a different count. Rates depend on the agent and the measure, so measure in your own setting.'
    },
];
exports.default = aiCodeReviewStaffQuestions;
