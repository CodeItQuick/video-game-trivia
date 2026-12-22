"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiCodeReviewSeniorQuestions = [
    {
        setup: 'A study ran static analysis before and after 302,600 AI-authored commits, then tracked each introduced issue.',
        question: 'What share survived to the latest revision?',
        a: 'About 1 percent',
        b: 'About 5 percent',
        c: 'About 23 percent',
        e: 'About 70 percent',
        mmr: 300,
        tags: ['Generated Code Defects', 'Issue Survival'],
        explanation: 'More than 15 percent of commits from every assistant studied introduced at least one issue, mostly code ' +
            'smells, and 22.7 percent of the introduced issues survived to the latest version of the repository. These ' +
            'are analyzer findings rather than confirmed failures, but they passed whatever review the projects ran. What ' +
            'review misses accumulates.'
    },
    {
        setup: 'Agent pull requests in a large dataset often duplicate code the repository already provides.',
        question: 'How did reviewer sentiment toward them compare with human ones?',
        a: 'More hostile',
        b: 'More skeptical',
        c: 'More positive',
        e: 'More confused',
        mmr: 300,
        tags: ['Human Review', 'Reviewer Sentiment'],
        explanation: 'Agents disregarded code reuse and produced more redundancy than human developers, yet reviewers ' +
            'expressed more neutral or positive emotion toward the AI contributions. The authors read this as the surface ' +
            'plausibility of AI code masking redundancy. A tidy-looking diff draws less scrutiny than its content earns.'
    },
    {
        setup: 'Self-repair on GPT-4 programs stalls after one round. You can change who writes the feedback.',
        question: 'Which feedback source unlocked the largest gains?',
        a: 'Same model',
        b: 'Smaller model',
        c: 'Expert human',
        e: 'Random sampling',
        mmr: 300,
        tags: ['Verification & Tests', 'Feedback Quality'],
        explanation: 'Self-repair was bottlenecked by the feedback stage: feedback from expert human programmers on GPT-4 ' +
            'programs, and from GPT-4 on GPT-3.5 programs, unlocked gains that a model\'s own feedback did not. Tests that ' +
            'a model writes for itself also bias its repairs. The quality of the critique limits the repair, so the ' +
            'reviewer cannot be the author.'
    },
    {
        setup: 'An agent feeds execution errors back into the model for up to five repair rounds.',
        question: 'Which error type is hardest to repair this way?',
        a: 'Syntax errors',
        b: 'Name errors',
        c: 'Assertion failures',
        e: 'Import errors',
        mmr: 300,
        tags: ['Verification & Tests', 'Repair Limits'],
        explanation: 'Across seven 2025 models, iterative self-repair raised pass rates, but assertion errors, which are ' +
            'logic mistakes, were repaired only about 45 percent of the time. Syntax and name errors were repaired at much ' +
            'higher rates. The loop fixes what the interpreter can name, and leaves the wrong-answer bugs for the human ' +
            'reviewer.'
    },
    {
        setup: 'Your AI review bot posts long, multi-paragraph comments, and developers ignore most of them.',
        question: 'Which comment feature best predicts a developer acting?',
        a: 'Explicit severity label',
        b: 'Longer written rationale',
        c: 'Inline code suggestion',
        e: 'Friendly emoji reaction',
        mmr: 300,
        tags: ['AI Reviewers', 'Comment Form'],
        explanation: 'Across 54,791 comments from five agents, an inline code suggestion was the strongest predictor of ' +
            'resolution, and lengthy, complex comments were less likely to be acted on. A study of 16 review actions found ' +
            'the same: concise comments with code snippets, triggered manually, led to changes. Tool design decides ' +
            'whether a review comment does anything.'
    },
    {
        setup: 'An industrial team added an LLM reviewer to 1,568 pull requests and tracked closure time.',
        question: 'What happened to average closure time?',
        a: 'Fell sharply',
        b: 'Stayed flat',
        c: 'Rose noticeably',
        e: 'Fell slightly',
        mmr: 300,
        tags: ['AI Reviewers', 'Review Time'],
        explanation: 'Developers resolved 73.8 percent of the automated comments, and most reported a minor quality ' +
            'improvement, yet average closure time rose from 5 hours 52 minutes to 8 hours 20 minutes, with trends that ' +
            'varied by project. Faulty reviews, unnecessary corrections and irrelevant comments all cost time. Whether an ' +
            'AI reviewer saves time is contested across settings, and here it did not.'
    },
    {
        setup: 'Across 300 projects, pull requests got code suggestions from human reviewers and from AI review agents.',
        question: 'How did adoption of AI suggestions compare with human ones?',
        a: 'Much higher',
        b: 'Equal rate',
        c: 'Significantly lower',
        e: 'Slightly higher',
        mmr: 300,
        tags: ['AI Reviewers', 'Suggestion Adoption'],
        explanation: 'AI agent suggestions were adopted at a significantly lower rate, and over half of the unadopted ones ' +
            'were incorrect or were addressed by a different fix. When they were adopted, they added significantly more ' +
            'complexity and code size than human suggestions. Incorrect suggestions are also the leading reason that agent ' +
            'comments stay unresolved.'
    },
    {
        setup: 'A team plans to drop human review wherever an AI reviewer already comments on every change.',
        question: 'Which feedback did humans supply that AI agents did not?',
        a: 'Style fixes',
        b: 'Typo catches',
        c: 'Knowledge transfer',
        e: 'Formatting rules',
        mmr: 300,
        tags: ['Human Review', 'Human Contribution'],
        explanation: 'Human reviewers gave feedback that agents did not, on understanding, testing and knowledge transfer, ' +
            'and they exchanged 11.8 percent more rounds when the code was AI-generated. Reviews of agent pull requests ' +
            'still spend much of their attention on documentation, refactoring and style. Dropping the human removes the ' +
            'part of review that agents do not replace.'
    },
    {
        setup: 'Some agent pull requests got reviews only from review agents, and others only from humans.',
        question: 'How did the agent-only merge rate compare?',
        a: 'Slightly higher',
        b: 'Equal rate',
        c: 'Much lower',
        e: 'Slightly lower',
        mmr: 300,
        tags: ['AI Reviewers', 'Agent-Only Review'],
        explanation: 'Pull requests with agent-only review merged at 45.2 percent, against 68.37 percent with human-only ' +
            'review, and were abandoned more often. Twelve of 13 review agents had an average signal ratio, the share of ' +
            'comments that mattered, below 60 percent. Selection into agent-only review is not random, but the industry ' +
            'claim that agents can run review without people is not what the data shows.'
    },
    {
        setup: 'A mining study counts reviews on AI-generated pull requests to estimate how much humans oversee agents.',
        question: 'What do most AI-generated pull requests actually receive?',
        a: 'Two human reviews',
        b: 'One human review',
        c: 'Zero human reviews',
        e: 'Three human reviews',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Oversight'],
        explanation: 'Most AI-generated pull requests receive no review at all, and the reviews they do get are dominated by ' +
            'AI agents, with human involvement often reduced to steering the agent. One analysis found 75.8 percent of ' +
            'agent pull requests with no recorded human review. Review counts in mining studies are a poor proxy for human ' +
            'oversight.'
    },
    {
        setup: 'Frontier models score highly on function-level benchmarks. You test them on tasks inside real repositories.',
        question: 'What share of repository tasks did they solve?',
        a: 'Nearly all',
        b: 'About 80 percent',
        c: 'Under half',
        e: 'None at all',
        mmr: 300,
        tags: ['Generated Code Defects', 'Repository Tasks'],
        explanation: 'GPT-4 passed 20.73 percent of EvoCodeBench in 2024, GPT-5 passed 37.57 percent of masked-file reconstructions in 2026, and the best model passed 45.6 percent of class-level tasks from 2025 code. Function-level scores do not transfer to work inside a codebase.'
    },
    {
        setup: 'Researchers annotated 500 failures from class-level generation by frontier models.',
        question: 'Which two error types dominated?',
        a: 'Syntax and style',
        b: 'Naming and spacing',
        c: 'Logic and dependency',
        e: 'Import and license',
        mmr: 300,
        tags: ['Generated Code Defects', 'Failure Types'],
        explanation: 'Logic errors made up 56.2 percent and dependency errors 38.0 percent of annotated class-level failures in 2026, and a 2024 study found undefined variables and missing members in repository-level code. Cross-method coordination is the bottleneck, so review how the pieces connect.'
    },
    {
        setup: 'Several generated solutions to one task all pass the tests. You profile their memory use.',
        question: 'What did profiling of such solutions show?',
        a: 'Identical profiles',
        b: 'Lower usage',
        c: 'Wide divergence',
        e: 'No allocation',
        mmr: 300,
        tags: ['Generated Code Defects', 'Memory Behavior'],
        explanation: 'A 2026 study on BigOBench and CodeContests found correct solutions from the same model differing widely in runtime memory behavior, with the spread growing at higher sampling temperatures even as pass rates rose. Two passing candidates are not equally safe to deploy.'
    },
    {
        setup: 'Your generated tests miss faults. You can feed surviving mutants, small planted bugs, back to the model.',
        question: 'What did that feedback do?',
        a: 'Nothing measurable',
        b: 'Fewer faults caught',
        c: 'More faults caught',
        e: 'Slower builds only',
        mmr: 300,
        tags: ['Verification & Tests', 'Mutation Feedback'],
        explanation: 'Mutation-guided generation detected up to 28 percent more faulty snippets in 2023 and outperformed vanilla prompting in 2025, and engineers at Meta accepted 73 percent of mutation-guided tests in 2025. Telling the model what its tests miss is a concrete external signal.'
    },
    {
        setup: 'You rank LLM test generators by coverage and mutation score. The code under test may already contain the bug.',
        question: 'How well do those scores predict real bug detection here?',
        a: 'Very well',
        b: 'Perfectly',
        c: 'Poorly',
        e: 'Inversely',
        mmr: 300,
        tags: ['Verification & Tests', 'Metric Validity'],
        explanation: 'A 2026 replication across many models found that when the code under test may be buggy, coverage and mutation scores no longer predicted whether generated tests found the real bug. In regression settings with bug-free code they stayed useful. The setting decides what the score means.'
    },
    {
        setup: 'An agent writes its own formal specification before fixing an issue, so it can verify its patch.',
        question: 'What did self-written specifications add?',
        a: 'Large gains',
        b: 'Small gains',
        c: 'Zero gain',
        e: 'Perfect proofs',
        mmr: 300,
        tags: ['Verification & Tests', 'Specifications'],
        explanation: 'With Claude Opus 4.8 on 500 real issues in 2026, a correct formal specification lifted resolution from 85 to 95 percent, but an agent that wrote its own gained nothing, and only 56 percent of its specifications passed audit. A specification checks only what it constrains.'
    },
    {
        setup: 'Researchers compared review discussions on 33,596 agent pull requests and 6,618 human ones.',
        question: 'How did reviews of agent pull requests differ?',
        a: 'More social',
        b: 'More emotional',
        c: 'More analytic',
        e: 'More personal',
        mmr: 300,
        tags: ['Human Review', 'Review Tone'],
        explanation: 'Reviews of agent pull requests from five 2025 agents were more analytic and less socially oriented, and drew proportionally more bot comments. Human pull requests got more elaborative feedback. Review of agent code loses some of the mentoring that review once carried.'
    },
    {
        setup: 'Five coding agents write pull request descriptions in distinct styles. You study how reviewers respond.',
        question: 'What were description styles associated with?',
        a: 'Nothing observable',
        b: 'Only build time',
        c: 'Engagement and merging',
        e: 'Only file count',
        mmr: 300,
        tags: ['Human Review', 'Description Style'],
        explanation: 'A 2026 study of five agents\' pull requests found description style associated with reviewer engagement, response time and merge outcome, and a separate study found mismatched descriptions accepted far less often. The description shapes the review before anyone reads the code.'
    },
    {
        setup: 'Practitioners described when an AI-authored pull request deserves their review time.',
        question: 'Which condition did they want met?',
        a: 'The model name',
        b: 'The diff length',
        c: 'A human owner',
        e: 'The commit time',
        mmr: 300,
        tags: ['Human Review', 'Accountability'],
        explanation: 'A 2026 survey of 239 practitioners found review effort conditional on bounded scope, a stated rationale, validation beyond CI and an owner after merge, and a 2025 study found that LLM review disrupts the reciprocity of peer accountability. Reviewers want a human who answers for the change.'
    },
    {
        setup: 'You want reviewers to rely less on an AI\'s suggested verdict. You can redesign the review screen.',
        question: 'Which design reduced overreliance most?',
        a: 'Longer AI explanations',
        b: 'Model confidence badges',
        c: 'Own verdict first',
        e: 'Larger font sizes',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Cognitive Forcing'],
        explanation: 'Making people commit to their own judgment before seeing the AI answer reduced overreliance more than simple explanations in 2021 and 2025 experiments with 199 to 264 participants, on non-code tasks. Participants rated those designs least favorably. The design that works can feel worse.'
    },
    {
        setup: 'You add explanations to AI answers, hoping reviewers will stop accepting wrong ones.',
        question: 'When did explanations actually reduce overreliance?',
        a: 'Every time',
        b: 'Harder tasks',
        c: 'Cheaper verification',
        e: 'Longer text',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Verification Cost'],
        explanation: 'Five 2022 studies with 731 participants found overreliance falling when checking the AI answer became cheaper and rising with task difficulty, so an explanation helped only when it cut the cost of verification. Live values and tests that clarify intent did the same for code in other studies.'
    },
    {
        setup: 'Before using an AI system, participants debugged its mistakes to learn its weaknesses.',
        question: 'What did this do to their reliance?',
        a: 'Calibrated it',
        b: 'Raised it',
        c: 'Lowered it',
        e: 'Stabilized it',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Reliance Training'],
        explanation: 'In a 2024 study with 234 participants on a non-code task, early exposure through debugging lowered reliance on the AI across the board rather than calibrating it. People then also rejected correct advice. Showing weaknesses alone does not teach when to trust.'
    },
    {
        setup: 'Two large companies run in-house LLM reviewers that filter their own comments for precision.',
        question: 'What did these filtered reviewers report?',
        a: 'Mostly noise',
        b: 'No adoption',
        c: 'Usable precision',
        e: 'Perfect recall',
        mmr: 300,
        tags: ['AI Reviewers', 'Precision Filtering'],
        explanation: 'BitsAI-CR at ByteDance reported about 75 percent precision in 2025, and RovoDev at Atlassian reported 38.7 percent of comments leading to code changes and about a third fewer human comments over a year to 2026. Both are reports from the teams that built them.'
    },
    {
        setup: 'Your static analyzer raises hundreds of alarms, most of them false. An LLM can triage them.',
        question: 'What did LLM triage achieve at Tencent?',
        a: 'Few removed',
        b: 'True bugs lost',
        c: 'False alarms removed',
        e: 'No savings',
        mmr: 300,
        tags: ['AI Reviewers', 'Alarm Triage'],
        explanation: 'Hybrid LLM and static analysis removed 94 to 98 percent of false positives with high recall on 433 enterprise alarms in 2026, at seconds and cents per alarm, against 10 to 20 minutes of manual inspection each. A 2024 study reported similar precision on 9,547 warnings.'
    },
    {
        setup: 'A review bot leaves many comments on each agent pull request. You track resolution time.',
        question: 'What did more bot comments go with?',
        a: 'Faster resolution',
        b: 'Better relevance',
        c: 'Slower resolution',
        e: 'Higher merge rate',
        mmr: 300,
        tags: ['AI Reviewers', 'Comment Volume'],
        explanation: 'Across 7,416 bot comments on 4,532 AIDev pull requests in 2026, more comments went with longer resolution and lower average relevance, while comment quality showed no link to outcomes. Fewer, targeted comments beat volume.'
    },
    {
        setup: 'Some agent pull requests touch security, such as hardening or error handling. You compare their outcomes.',
        question: 'How did security-related agent pull requests fare?',
        a: 'Merged faster',
        b: 'Merged equally',
        c: 'Merged less',
        e: 'Never merged',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Security Changes'],
        explanation: 'Among 33,000 AIDev pull requests from 2025 agents, 1,293 security-related ones merged less often and waited longer for review, and rejection tracked complexity and verbosity rather than the topic. This bank grades the review outcome, not the vulnerability.'
    },
    {
        setup: 'You want to triage agent pull requests before anyone reviews them.',
        question: 'What predicted acceptance well at creation time?',
        a: 'Agent identity',
        b: 'Time of day',
        c: 'Description and metadata',
        e: 'Author\'s name',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Merge Prediction'],
        explanation: 'Models trained on AIDev in 2025-26 predicted acceptance from description and metadata above F1 0.95, and the expensive review tail from patch size and file types at AUC 0.96. Agent identity added almost nothing, and repository context was the strongest signal.'
    },
    {
        setup: 'A reviewer leaves subjective feedback on an agent pull request, asking for a different design.',
        question: 'What often happens next in such pull requests?',
        a: 'Instant merge',
        b: 'Full rewrite',
        c: 'Agent abandonment',
        e: 'Automatic approval',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Abandonment'],
        explanation: 'In 33,707 AIDev pull requests, 28.3 percent merged at once, while many stalled and were abandoned when feedback was subjective. Agent-only reviewed pull requests were abandoned more often in another study. Iterative refinement is where agents drop out.'
    },
    {
        setup: 'Your review checklist was written for human code: deep nesting, long methods, legacy hacks.',
        question: 'Which issue does it underweight for LLM code?',
        a: 'Deep nesting',
        b: 'Long methods',
        c: 'Unused constructs',
        e: 'Legacy workarounds',
        mmr: 300,
        tags: ['Generated Code Defects', 'Defect Profile'],
        explanation: 'Over 500,000 samples from ChatGPT, DeepSeek-Coder and Qwen-Coder in 2024-26 showed LLM code simpler and more repetitive, with more unused constructs and hardcoded debugging, while human code held the maintainability issues. Point the checklist at the generated profile.'
    },
    {
        setup: 'A generated method calls three helpers defined in other classes of your project.',
        question: 'What does the evidence say about such methods?',
        a: 'Fewer failures',
        b: 'Same failures',
        c: 'More failures',
        e: 'No failures',
        mmr: 300,
        tags: ['Generated Code Defects', 'Cross-Class Calls'],
        explanation: 'Copilot, Tabnine, ChatGPT and Bard in 2024 became far less effective when a method depended on code outside its own class, and bugs on real projects were distributed differently from benchmark bugs. Dependencies are where to look.'
    },
    {
        setup: 'A model scores above 90 percent on function-level benchmarks. You will use it inside your monorepo.',
        question: 'What should you expect on repository-level tasks?',
        a: 'Similar scores',
        b: 'Higher scores',
        c: 'Lower scores',
        e: 'Perfect scores',
        mmr: 300,
        tags: ['Generated Code Defects', 'Benchmark Transfer'],
        explanation: 'On realistic repository tasks, GPT-4 passed 20.73 percent of EvoCodeBench in 2024, GPT-5 passed 37.57 percent of masked-file reconstructions in 2026, and the best model passed 45.6 percent of class-level tasks. Function-level scores overstate repository work.'
    },
    {
        setup: 'Your agent feeds runtime errors back to the model for five repair rounds.',
        question: 'Which errors stay hardest to repair?',
        a: 'Syntax errors',
        b: 'Name errors',
        c: 'Logic errors',
        e: 'Import errors',
        mmr: 300,
        tags: ['Verification & Tests', 'Repair Limits'],
        explanation: 'Across seven 2025 models, iterative self-repair fixed only about 45 percent of assertion failures, which are logic mistakes, against much higher rates for syntax and name errors. The loop fixes what the interpreter can name.'
    },
    {
        setup: 'You add a loop that feeds Pylint and Bandit findings back to the generating model.',
        question: 'What did ten such rounds do to readability violations?',
        a: 'Little change',
        b: 'Doubled them',
        c: 'Cut them',
        e: 'Hid them',
        mmr: 300,
        tags: ['Verification & Tests', 'Static Feedback'],
        explanation: 'With GPT-4o on PythonSecurityEval in 2025, readability violations fell from over 80 to 11 percent and reliability warnings from over 50 to 11 percent in ten rounds. Open models in 2024 likewise fixed much once given analyzer reports. These are analyzer findings, not confirmed failures.'
    },
    {
        setup: 'You judge an LLM test generator by its scores on a well-known benchmark.',
        question: 'What happened on real functions free of leakage?',
        a: 'Same scores',
        b: 'Better scores',
        c: 'Worse scores',
        e: 'No scores',
        mmr: 300,
        tags: ['Verification & Tests', 'Leaked Tests'],
        explanation: 'Across 12 models in 2025, tests for leakage-free real-world Python functions were about 41 percent accurate with a 40 percent mutation score, against 91.79 percent accuracy on TestEval. Benchmark familiarity flatters generated tests.'
    },
    {
        setup: 'Your team pairs interns with an assistant and asks them to review its output.',
        question: 'How well did beginners judge generated code in studies?',
        a: 'Very well',
        b: 'As experts',
        c: 'Quite poorly',
        e: 'Almost perfectly',
        mmr: 300,
        tags: ['Human Review', 'Novice Reviewers'],
        explanation: 'CS1 students understood generated implementations on only 32.5 percent of 160 tasks in 2025, and 120 beginners in 2024 struggled to judge correctness. Automation bias was a named barrier. Interns need review support, not review duty.'
    },
    {
        setup: 'You manage agents that open pull requests across many open-source projects. Many get closed.',
        question: 'What feedback do most closures give you?',
        a: 'Detailed reasons',
        b: 'Formal reports',
        c: 'Silent closures',
        e: 'Code suggestions',
        mmr: 300,
        tags: ['Human Review', 'Feedback Loop'],
        explanation: '84.2 percent of rejected agent pull requests from 2025 agents closed without inline reviewer feedback, and lack of meaningful reviewer engagement was itself a named rejection pattern. Most closures teach nothing, so measure the reasons yourself.'
    },
    {
        setup: 'AI-co-authored pull requests in your org merge faster than human ones.',
        question: 'What did a 2026 study find behind that speed?',
        a: 'Better code',
        b: 'Smaller changes',
        c: 'Less feedback',
        e: 'More tests',
        mmr: 300,
        tags: ['Human Review', 'Fast Merges'],
        explanation: 'AI-co-authored pull requests merged faster with minimal feedback, and about 80 percent from contributors without prior ownership merged with no explicit review. Speed here reflects less review rather than easier code.'
    },
    {
        setup: 'A team tunes when to show suggestions, using acceptance as the reward.',
        question: 'What happened to suggestion quality in Copilot data?',
        a: 'It rose',
        b: 'It held',
        c: 'It fell',
        e: 'It doubled',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Acceptance Reward'],
        explanation: 'In 2023 Copilot telemetry from 535 programmers, using acceptance as the reward for display decisions led to suggestions of reduced quality. A 2025 review warns against equating trust with acceptance. Optimize for acceptance and you get acceptance.'
    },
    {
        setup: 'Generated code arrives with tidy AI-written comments explaining each step.',
        question: 'What did comments change in a 173-person experiment?',
        a: 'Bug count',
        b: 'Run time',
        c: 'Adoption rate',
        e: 'Test count',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Persuasive Comments'],
        explanation: 'In 2025, AI-written comments on a JavaScript solution significantly raised how much code programmers adopted, regardless of expertise. Comments persuade without proving. Judge the code, not its narration.'
    },
    {
        setup: 'Your reviewers rely on GPT-4 summaries of changed functions.',
        question: 'How often did GPT-4 summaries miss an injected behavior change?',
        a: 'Almost never',
        b: 'One in ten',
        c: 'About half',
        e: 'Every time',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Summary Accuracy'],
        explanation: 'On real programs in 2026, GPT-4 summaries missed injected behavior changes on about half, describing apparent intent instead, and accuracy fell with complexity. GPT-5.2 reached 85.3 percent. The gap narrows by generation and does not close.'
    },
    {
        setup: 'Across 300 projects, both humans and AI agents left code suggestions in review.',
        question: 'Why were most unadopted AI suggestions dropped?',
        a: 'Merge conflicts',
        b: 'Reviewer absence',
        c: 'Incorrect content',
        e: 'Formatting noise',
        mmr: 300,
        tags: ['AI Reviewers', 'Suggestion Adoption'],
        explanation: 'AI agent suggestions were adopted significantly less than human ones in 278,790 conversations in 2025-26, over half of the unadopted ones were wrong or fixed another way, and adopted ones added more complexity and size.'
    },
    {
        setup: 'Some agent pull requests are reviewed only by AI review agents, and others only by humans.',
        question: 'What happened more often to agent-only reviewed pull requests?',
        a: 'Faster merges',
        b: 'More approvals',
        c: 'More abandonment',
        e: 'Fewer comments',
        mmr: 300,
        tags: ['AI Reviewers', 'Agent-Only Review'],
        explanation: 'Agent-only reviewed pull requests merged at 45.2 percent against 68.37 percent for human-only review on 2025 AIDev data, and were abandoned significantly more often. Twelve of 13 review agents had an average signal ratio below 60 percent. Selection is not random, but low-signal review goes with abandonment.'
    },
    {
        setup: 'Your platform shows AI-generated fixes inline to the person reviewing the change.',
        question: 'What did a Meta trial find for review time?',
        a: 'Much faster',
        b: 'About unchanged',
        c: 'Measurably slower',
        e: 'Twice faster',
        mmr: 300,
        tags: ['AI Reviewers', 'Reviewer Slowdown'],
        explanation: 'In a 2025 randomized safety trial at Meta, showing AI patch suggestions to reviewers made reviews over 5 percent slower, and showing them only to authors removed the regression. Who sees AI output changes its cost.'
    },
    {
        setup: 'A dashboard treats every rejected agent pull request as an agent failure.',
        question: 'What share of rejections were clear agent failures?',
        a: 'Nearly all',
        b: 'About 80 percent',
        c: 'About a third',
        e: 'Almost none',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Rejection Meaning'],
        explanation: 'Only 35.7 percent of rejections in 9,799 human-reviewed agent pull requests were clear agent failures in 2026, while 31.2 percent came from workflow constraints. Repository popularity alone moved merge rates from 91.58 to 60.05 percent. Outcomes are not capability.'
    },
    {
        setup: 'An enterprise doubled merged pull requests per engineer with AI tools.',
        question: 'What happened to revert rates there?',
        a: 'Tripled',
        b: 'Doubled',
        c: 'Held steady',
        e: 'Fell to zero',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Revert Stability'],
        explanation: 'Across 802 developers and 196,212 pull requests from 2024-26, throughput doubled and automated review overtook human review, while merge and revert rates held steady. Reviewer load roughly doubled. One company, mixed model generations.'
    },
    {
        setup: 'An agent\'s merged change was reverted. Your team assumes it simply had a bug.',
        question: 'What else commonly gets agent changes reverted?',
        a: 'Bad spacing',
        b: 'Old licenses',
        c: 'Overbuilt solutions',
        e: 'Long names',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Overengineering'],
        explanation: 'In 500 reverting commits from five 2025 agents, unintended side effects (22.3 percent) and overengineering (22.1 percent) led, ahead of functional incorrectness (17.7 percent). Agents struggle with scope as much as correctness.'
    },
    {
        setup: 'Codex completed Java lines where a well-known one-line bug and its fix both exist in public code.',
        question: 'Which did it produce more often?',
        a: 'The fix',
        b: 'Neither one',
        c: 'The bug',
        e: 'Both equally',
        mmr: 300,
        tags: ['Generated Code Defects', 'Reproduced Bugs'],
        explanation: 'Codex and similar 2022 models produced known single-statement bugs verbatim about twice as often as the known correct statement. That shows a model can reproduce familiar wrong code, not a rate for current tools. Familiar is not the same as right.'
    },
    {
        setup: 'Your CI only checks that generated programs compile and exit cleanly.',
        question: 'What kind of failure does it miss most?',
        a: 'Compile errors',
        b: 'Crash errors',
        c: 'Wrong answers',
        e: 'Timeout errors',
        mmr: 300,
        tags: ['Generated Code Defects', 'Wrong Output'],
        explanation: 'Of 4,066 ChatGPT (GPT-3.5) programs in 2023, 1,082 returned wrong output against 177 that failed to compile or crashed, and errors from six 2023-24 models spanned several lines. A clean exit hides most wrong generated code.'
    },
    {
        setup: 'Generated code is less robust than human code in about a third of cases on a benchmark.',
        question: 'What causes most of those robustness gaps?',
        a: 'Wrong algorithms',
        b: 'Slow loops',
        c: 'Absent conditionals',
        e: 'Bad names',
        mmr: 300,
        tags: ['Generated Code Defects', 'Missing Conditionals'],
        explanation: 'In 2025, 35.2 percent of outputs from four code models were less robust than human code, and over 90 percent of the gaps were a missing conditional check, often on the first line. Exception handling was often incomplete or a catch-all.'
    },
    {
        setup: 'Your team trusts any agent patch that passes the project\'s full test suite.',
        question: 'What share would formal verification still refute?',
        a: 'None',
        b: 'One in fifty',
        c: 'About a quarter',
        e: 'Most of them',
        mmr: 300,
        tags: ['Verification & Tests', 'Verified Patches'],
        explanation: 'Formal verification refuted about a quarter of test-passing Claude Opus 4.8 patches on 500 real issues in 2026, and caught errors in 2025 generated GPU kernels that testing missed. A full suite is still a sample.'
    },
    {
        setup: 'Generated test suites for a legacy Java service fail to compile in bulk.',
        question: 'What did a 216,300-test study blame most?',
        a: 'Old compilers',
        b: 'Slow machines',
        c: 'Invented references',
        e: 'Missing licenses',
        mmr: 300,
        tags: ['Verification & Tests', 'Hallucinated Dependencies'],
        explanation: 'In 2026, class-level suites from GPT-3.5, GPT-4, Mistral and Mixtral failed to compile at up to 86 percent, mostly from invented symbols, API calls and dependencies, and passing suites still carried smells such as Assertion Roulette.'
    },
    {
        setup: 'A dashboard shows high coverage from AI-generated tests across your services.',
        question: 'What gap did studies find beside such coverage?',
        a: 'Low runtime',
        b: 'High flakiness',
        c: 'Weak detection',
        e: 'High cost',
        mmr: 300,
        tags: ['Verification & Tests', 'Coverage Gap'],
        explanation: 'LLM-generated suites in 2024-26 reached about 80 percent coverage with mutation scores near 35 percent, and one at 100 percent coverage killed 4 percent of mutants. Coverage shows execution, not detection.'
    },
    {
        setup: 'A team says every inline AI suggestion gets read before it is accepted or rejected.',
        question: 'What did a 2025 eye-tracking study find?',
        a: 'All were read',
        b: 'Most were read',
        c: 'Half never seen',
        e: 'None were seen',
        mmr: 300,
        tags: ['Human Review', 'Unread Suggestions'],
        explanation: 'About half of inline suggestions were never looked at in a 2025 eye-tracking study of 33 developers, and a 2022 Copilot study found less visual attention on model code than human code. Reading is assumed far more than it happens.'
    },
    {
        setup: 'An agent pull request description says it updated three call sites. The diff touches one.',
        question: 'What was the most common mismatch type in such cases?',
        a: 'Wrong author',
        b: 'Wrong branch',
        c: 'Unimplemented claims',
        e: 'Wrong title',
        mmr: 300,
        tags: ['Human Review', 'Claimed Changes'],
        explanation: 'In 23,247 pull requests from 2025 agents, claims of unimplemented changes were 45.4 percent of the high-mismatch cases, and those pull requests were accepted 28.3 against 80.0 percent. Reviewers who check the diff catch it.'
    },
    {
        setup: 'In a lab, some developers were told which code Copilot wrote before validating it.',
        question: 'What changed for the informed group?',
        a: 'Less effort',
        b: 'Less searching',
        c: 'More searching',
        e: 'No difference',
        mmr: 300,
        tags: ['Human Review', 'Provenance Awareness'],
        explanation: 'In a 2024 study with 28 participants, awareness of LLM provenance raised performance, search effort and workload, and uninformed developers often missed the origin. A 2026 study found a label raised fixation time without raising thoroughness.'
    },
    {
        setup: 'You estimate how many viewed inline suggestions end up in the code.',
        question: 'What did eye tracking measure for viewed suggestions?',
        a: 'Most kept',
        b: 'Half kept',
        c: 'Most discarded',
        e: 'All kept',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Suggestion Fate'],
        explanation: 'Over 75 percent of suggestions that 33 developers looked at in 2025-26 went unused, and a 2023 survey of 410 developers found initial suggestions not accepted at a high rate. The everyday skill is a fast, correct rejection.'
    },
    {
        setup: 'A proactive assistant can interrupt mid-edit or wait for a commit.',
        question: 'What happened to mid-edit suggestions in a field study?',
        a: 'Mostly accepted',
        b: 'Mostly edited',
        c: 'Mostly dismissed',
        e: 'Mostly copied',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Proactive Timing'],
        explanation: 'In a 2026 five-day field study, 62 percent of mid-task proactive suggestions were dismissed, while boundary moments such as post-commit drew 52 percent engagement, and well-timed suggestions took less time to interpret.'
    },
    {
        setup: 'Reviewers get AI summaries of each function before looking for bugs.',
        question: 'What did incorrect summaries do in a 2026 study?',
        a: 'Helped detection',
        b: 'Changed nothing',
        c: 'Hurt detection',
        e: 'Ended reviews',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Misleading Summaries'],
        explanation: 'In a 2026 controlled study with 47 participants, AI summaries helped with summarizing, but incorrect ones substantially degraded bug detection. A wrong summary steers the reviewer away from the bug it hides.'
    },
    {
        setup: 'You give an AI reviewer the whole repository instead of just the diff, hoping for better reviews.',
        question: 'What did a 2026 benchmark find?',
        a: 'Much better',
        b: 'Slightly better',
        c: 'Worse reviews',
        e: 'Identical reviews',
        mmr: 300,
        tags: ['AI Reviewers', 'Context Overload'],
        explanation: 'On 350 annotated pull requests in 2026, eight frontier models found 15 to 31 percent of human-flagged issues, and every model degraded as more context was added. A focused diff with a summary beat a larger prompt.'
    },
    {
        setup: 'Engineers compare LLM review comments with comments from peers.',
        question: 'What did engineers report about LLM comments?',
        a: 'More stressful',
        b: 'More personal',
        c: 'More detailed',
        e: 'More social',
        mmr: 300,
        tags: ['AI Reviewers', 'Feedback Feel'],
        explanation: 'Interviews with 20 engineers about ChatGPT-4o reviews in 2025 found LLM feedback less emotionally costly than peer feedback, but its excess detail raised cognitive load, and adoption depended on trust and context.'
    },
    {
        setup: 'You configure an AI review action. It can post long rationales or short comments with code.',
        question: 'Which configuration leads to more code changes?',
        a: 'Long rationales',
        b: 'Severity tags',
        c: 'Short snippets',
        e: 'Automatic triggers',
        mmr: 300,
        tags: ['AI Reviewers', 'Comment Design'],
        explanation: 'Across 22,000 comments from 16 GitHub review actions, concise comments with code snippets, triggered manually, led to changes, and 54,791 agent comments in 2025 showed the inline code suggestion as the strongest predictor of resolution.'
    },
    {
        setup: 'An agent pull request is large, and it force-pushes during review.',
        question: 'What do these signals do to its merge odds?',
        a: 'Raise them',
        b: 'Leave them',
        c: 'Lower them',
        e: 'Double them',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Force Pushes'],
        explanation: 'Logistic regression on 2025 AIDev agent pull requests found larger change sizes and coordination-disrupting actions such as force pushes associated with lower merge odds, and reviewer engagement with higher. Small and steady merges.'
    },
    {
        setup: 'Your metric counts merged agent pull requests as fully agent-built.',
        question: 'What did studies find about merged ones?',
        a: 'Never touched',
        b: 'Rarely touched',
        c: 'Often revised',
        e: 'Always rewritten',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Reviewer Commits'],
        explanation: '45.1 percent of merged Claude Code pull requests in 2025 needed further changes, and 15.4 percent of merged agentic pull requests needed explicit reviewer feedback or commits. Credit for merged work is shared.'
    },
    {
        setup: 'You compare agents by how often their changes are reverted.',
        question: 'What did two studies conclude about revert rates?',
        a: 'All identical',
        b: 'All random',
        c: 'Agent specific',
        e: 'Always zero',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Vendor Choice'],
        explanation: 'In 2025 data, reverting commits appeared in 0.7 percent of Codex pull requests and 7.6 percent of Copilot ones, and a second study put Codex below and Devin above the human revert rate. The two counted reverts differently.'
    },
    {
        setup: 'A generated sorting routine passes all tests. Production latency matters for this service.',
        question: 'What should you assume about its efficiency?',
        a: 'Expert level',
        b: 'Always optimal',
        c: 'Possibly poor',
        e: 'Never slower',
        mmr: 300,
        tags: ['Generated Code Defects', 'Efficiency Review'],
        explanation: 'Against expert solutions, GPT-4 code averaged 3.12 times the execution time in 2024, and the best model reached about 62 percent of expert efficiency in 2025. Against average human code the picture is mixed. Measure before shipping.'
    },
    {
        setup: 'An agent\'s pull request claims a 40 percent speed-up. It merged quickly.',
        question: 'What did a 2026 study find about such merged fixes?',
        a: 'Always delivered',
        b: 'Mostly delivered',
        c: 'Often undelivered',
        e: 'Never measured',
        mmr: 300,
        tags: ['Generated Code Defects', 'Optimization Claims'],
        explanation: 'Re-executed agent performance fixes in 2026 often did not deliver the claimed gains, and on 65 real Java tasks in 2025 LLM optimizations were volatile and lagged humans. Benchmark the claim yourself.'
    },
    {
        setup: 'Your evaluation of a code assistant uses only self-contained benchmark functions.',
        question: 'What does that miss for your codebase?',
        a: 'Syntax rules',
        b: 'File names',
        c: 'Dependency failures',
        e: 'Comment style',
        mmr: 300,
        tags: ['Generated Code Defects', 'Real Projects'],
        explanation: 'On 100 real Java methods in 2024, assistants failed far more when a method depended on other classes, and a study of nine 2023-24 models found real-project bugs distributed differently from benchmark bugs. Self-contained tests miss the risk.'
    },
    {
        setup: 'Your team must decide how many LLM-generated tests to add to a mature suite.',
        question: 'How many raised coverage after Meta\'s filters?',
        a: 'Nearly all',
        b: 'Most of them',
        c: 'About a quarter',
        e: 'None of them',
        mmr: 300,
        tags: ['Verification & Tests', 'Keep Rate'],
        explanation: 'TestGen-LLM at Meta in 2024 found 75 percent of generated tests built, 57 percent passed reliably and 25 percent raised coverage, and engineers accepted 73 percent of what survived. Most generated tests are filtered out.'
    },
    {
        setup: 'Your agent pipeline has a self-review step and a test step.',
        question: 'Which step does the self-correction evidence back?',
        a: 'Self-review step',
        b: 'Both equally',
        c: 'Test step',
        e: 'Neither step',
        mmr: 300,
        tags: ['Verification & Tests', 'Outside Feedback'],
        explanation: 'A 2024 survey found prompted self-correction without external feedback unreliable, while self-repair from reliable feedback such as test results worked; 2025 models gained 4.9 to 30 points from execution errors. Trust the test step.'
    },
    {
        setup: 'A model writes its own tests, then repairs its code until those tests pass.',
        question: 'What risk did a 2025 study identify?',
        a: 'Slow repair',
        b: 'No repair',
        c: 'Biased repair',
        e: 'Lost code',
        mmr: 300,
        tags: ['Verification & Tests', 'Biased Repair'],
        explanation: 'In 2025, self-generated tests introduced bias into self-repair on self-contained Python tasks, and 2023 work found the feedback stage was the bottleneck. A model that grades its own homework passes it.'
    },
    {
        setup: 'Human reviewers handle both AI-generated and human-written code in 300 projects.',
        question: 'How did their review rounds differ for AI code?',
        a: 'Fewer rounds',
        b: 'Same rounds',
        c: 'More rounds',
        e: 'Zero rounds',
        mmr: 300,
        tags: ['Human Review', 'Review Rounds'],
        explanation: 'Human reviewers exchanged 11.8 percent more rounds when the code was AI-generated in 278,790 conversations from 2025-26, and gave feedback on understanding and testing that agents did not. AI code costs human review time.'
    },
    {
        setup: 'A reviewer\'s approval rate for agent pull requests rose over seven months.',
        question: 'What did a study say best explained it?',
        a: 'Better agents',
        b: 'Smaller changes',
        c: 'Reviewer habituation',
        e: 'Stricter tests',
        mmr: 300,
        tags: ['Human Review', 'Approval Rates'],
        explanation: 'Among 400 repeat reviewers, approval rose from 30.1 to 36.8 percent while inline comments fell and pull request size stayed flat, a pattern the 2026 authors found most consistent with habituation under workload.'
    },
    {
        setup: 'Students judged LLM code and often assumed it was correct.',
        question: 'What barrier did the study name?',
        a: 'Slow typing',
        b: 'Bad screens',
        c: 'Automation bias',
        e: 'Long lectures',
        mmr: 300,
        tags: ['Human Review', 'Automation Bias'],
        explanation: 'A 2025 study of 32 CS1 students found per-task success of 32.5 percent in understanding generated code, with automation bias among the key barriers. Trusting the machine replaced reading the code.'
    },
    {
        setup: 'A filter predicts which completions a developer will accept without ever reading the code.',
        question: 'What does its success imply about acceptance?',
        a: 'Measures correctness',
        b: 'Measures quality',
        c: 'Reflects behavior',
        e: 'Reflects security',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Code-Blind Filters'],
        explanation: 'Telemetry-only filters in 2025-26 predicted acceptance well and one nearly doubled acceptance from 18.4 to 34.2 percent. If you can predict acceptance without the code, acceptance reflects the developer more than the code.'
    },
    {
        setup: 'Programmers clarified intent with tests before an LLM generated code.',
        question: 'What happened to how well they evaluated the code?',
        a: 'Got worse',
        b: 'Stayed same',
        c: 'Got better',
        e: 'Got random',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Intent Tests'],
        explanation: 'In a 2024 study with 15 programmers, a test-driven workflow made participants significantly more likely to evaluate AI code correctly, with less cognitive load, and live values did the same in 2023. Making checks cheap helps judgment.'
    },
    {
        setup: 'Your tool shades the tokens the model was least confident about.',
        question: 'What did a 2023 study find this shading does?',
        a: 'Speeds review',
        b: 'Finds bugs',
        c: 'Little help',
        e: 'Prevents errors',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Model Uncertainty'],
        explanation: 'Highlighting tokens by generation probability gave no benefit over no highlighting for 30 programmers in 2023, while highlighting likely-edited tokens helped. The model\'s confidence is not a map of its mistakes.'
    },
    {
        setup: 'An adversarial multi-model pipeline vets defects that LLMs propose in libraries.',
        question: 'What share of proposals did it discard?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'About 80 percent',
        e: 'About 99 percent',
        mmr: 300,
        tags: ['AI Reviewers', 'Proposed Defects'],
        explanation: 'Over a 31-day campaign in 2026, the pipeline killed about 79 percent of 171 candidates before disclosure, and ten model reviewers once endorsed a nonexistent bug that a single test disproved. About half of Copilot review bugs were confirmed in another study.'
    },
    {
        setup: 'An LLM drafts review comments on patches at two game and browser companies.',
        question: 'Which comments were least often accepted?',
        a: 'Refactor advice',
        b: 'Name choices',
        c: 'Functional bugs',
        e: 'Format fixes',
        mmr: 300,
        tags: ['AI Reviewers', 'Functional Comments'],
        explanation: 'In 2024 at Mozilla and Ubisoft, functional comments were accepted about 5 percent of the time against about 18 percent for refactoring comments, and only 7 to 8 percent of all drafts were accepted. The AI is weakest where it matters most.'
    },
    {
        setup: 'Your pipeline uses GPT-4o\'s correct-or-incorrect verdict as a merge gate for generated code.',
        question: 'About how often was such a verdict right?',
        a: 'Nine in ten',
        b: 'Nearly always',
        c: 'Two in three',
        e: 'One in ten',
        mmr: 300,
        tags: ['AI Reviewers', 'Verdict Accuracy'],
        explanation: 'GPT-4o classified correctness right 68.5 percent of the time and Gemini 2.0 Flash 63.9 percent on 492 generated code blocks in 2025, and both did worse without the problem description. A one-in-three error rate is not a gate.'
    },
    {
        setup: 'A project starts merging most agent pull requests without review to save time.',
        question: 'What did a 2026 study associate with that?',
        a: 'Less maintenance',
        b: 'Fewer agents',
        c: 'More maintenance',
        e: 'Fewer bugs',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Skipped Review'],
        explanation: 'Across 182 repositories, each 10-point rise in the no-review rate went with about 6 percent more maintenance burden on agent code. It is an association, but the saved review time comes back as fixes.'
    },
    {
        format: 'standard',
        setup: 'A study simulated 107,000 merges of agent pull requests. Git reported a merge conflict in 28 percent of them. Your colleague wants to merge each agent pull request automatically when git reports no conflict. The colleague says that the study shows that the other 72 percent are safe to merge.',
        question: 'Which number does your colleague still need to support this conclusion?',
        a: 'How often git reports a conflict in your own repository',
        b: 'How often the tests pass on a branch before its merge',
        c: 'How often the tests fail on the code after such a merge',
        e: 'How often an agent resolves a reported conflict correctly',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Conflict Rates'],
        explanation: 'The study counted textual conflicts, which are the places where git cannot combine two changes. It found ' +
            'them in 27.67 percent of the simulated merges. That number does not say if the code of the other merges ' +
            'works. One change can rename a function while another change adds a call to the old name, and git ' +
            'reports nothing. Tests on the merged code show how often that happens. Tests on the branch alone do not, ' +
            'because they run before the two changes meet. The conflict rate of your own repository tells you how ' +
            'much work the conflicts give, and not if the other merges are safe. The study used one dataset of agent ' +
            'pull requests from 2025 and 2026. The example of the renamed function comes from how git works, and not ' +
            'from the study. Do not read "no conflict" as "correct".',
        intent: {
            learningObjective: 'Recognize that a rate of textual merge conflicts does not show how often the other merges give working code.',
            assessmentType: 'evidence-interpretation',
            intendedAudience: 'a senior engineer',
            requiredKnowledge: ['what a merge conflict is', 'what a branch is'],
            essentialContext: ['the study counted the conflicts that git reports', 'the colleague concludes that the other merges are safe', 'the plan merges a pull request when git reports no conflict'],
            misconceptionTested: 'a merge with no reported conflict is a safe merge',
            evidenceClaimIds: ['ai_code_review-103'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'The only weak point of the conclusion is that the rate comes from other repositories.',
                    whyPlausible: 'A local number is usually a better basis for a plan than a number from a study.',
                    whyIncorrect: 'A local conflict rate also counts only what git reports. It does not show if the other merges give working code.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'A branch that passes its tests is still correct after the merge.',
                    whyPlausible: 'Passed tests on the branch do remove many broken pull requests.',
                    whyIncorrect: 'Those tests run before the change meets the other changes, so they do not show the state of the merged code.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'The risk of a merge is only in the conflicts that git reports.',
                    whyPlausible: 'A wrong resolution of a conflict does break code.',
                    whyIncorrect: 'The conclusion is about the merges with no reported conflict, and they need no resolution.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'Agent X merges 90 percent of its pull requests, agent Y only 60 percent.',
        question: 'What should you check before ranking them?',
        a: 'Logo color',
        b: 'Release date',
        c: 'Repository mix',
        e: 'Token price',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Merge Signals'],
        explanation: 'Repository popularity moved agent merge rates from 91.58 to 60.05 percent across 2.7 million pull requests in 2026, inside every agent, and only 35.7 percent of rejections were clear agent failures. Compare like with like.'
    },
    {
        setup: 'A generated function fails a test, and a junior plans to fix one character.',
        question: 'What does evidence say about such failures?',
        a: 'Single token',
        b: 'Single import',
        c: 'Several lines',
        e: 'Single comment',
        mmr: 300,
        tags: ['Generated Code Defects', 'Debug Time'],
        explanation: 'Incorrect code from six 2023-24 models usually held non-trivial errors spanning several lines and locations, and generated code was shorter yet more complex than canonical solutions. Plan for real debugging.'
    },
    {
        setup: 'Generated classes in your repository fail with undefined variables and missing members.',
        question: 'Which error family is this?',
        a: 'Syntax',
        b: 'Formatting',
        c: 'Dependency',
        e: 'Licensing',
        mmr: 300,
        tags: ['Generated Code Defects', 'Dependency Errors'],
        explanation: 'Dependency errors were 38.0 percent of 500 annotated class-level failures in 2026, beside 56.2 percent logic errors, and repository-level code from 2024 models showed undefined variables and missing members.'
    },
    {
        setup: 'Unit tests with a mocked client pass for generated code that calls an unfamiliar method.',
        question: 'Why are the passing tests weak evidence here?',
        a: 'Slow mocks',
        b: 'Old runner',
        c: 'Permissive mocks',
        e: 'Short tests',
        mmr: 300,
        tags: ['Generated Code Defects', 'Mocked Clients'],
        explanation: 'A mock accepts any method name, and models hallucinate calls to objects and APIs that do not exist, an error class of its own in studies of 2023-25 models. Check the real library before trusting the mock.'
    },
    {
        setup: 'Your test generator scores 92 percent accuracy on a public benchmark.',
        question: 'What accuracy did similar tools reach on unleaked functions?',
        a: 'About 95 percent',
        b: 'About 90 percent',
        c: 'About 41 percent',
        e: 'About 5 percent',
        mmr: 300,
        tags: ['Verification & Tests', 'Contaminated Benchmarks'],
        explanation: 'Tests from 12 models in 2025 were about 41 percent accurate on leakage-free real functions against 91.79 percent on TestEval, with mutation scores around 40 percent. Benchmark scores flatter test generators.'
    },
    {
        setup: 'You use mutation score to pick a test generator for regression tests on stable code.',
        question: 'Is the score useful in that setting?',
        a: 'Never',
        b: 'Randomly',
        c: 'Fairly',
        e: 'Perfectly',
        mmr: 300,
        tags: ['Verification & Tests', 'Metric Context'],
        explanation: 'A 2026 replication found coverage and mutation scores of LLM tests still useful for comparing models in regression settings with bug-free code, and unreliable when the code might already be buggy. Setting decides.'
    },
    {
        setup: 'An agent\'s own formal specifications often pass verification yet miss required behavior.',
        question: 'What was the usual failure in those specifications?',
        a: 'Syntax errors',
        b: 'Slow proofs',
        c: 'Partial constraints',
        e: 'Wrong language',
        mmr: 300,
        tags: ['Verification & Tests', 'Spec Faithfulness'],
        explanation: 'In 2026, only 56 percent of self-written specifications passed audit, and the usual failure was faithfulness: a specification constraining part of the behavior and leaving the rest free. A correct one lifted resolution from 85 to 95 percent.'
    },
    {
        setup: 'An agent pull request\'s description claims more than its diff delivers.',
        question: 'How much longer did such pull requests take to merge?',
        a: 'Half as long',
        b: 'Same time',
        c: 'Over three times',
        e: 'Ten times',
        mmr: 300,
        tags: ['Human Review', 'Mismatch Cost'],
        explanation: 'High-inconsistency pull requests from 2025 agents took 3.5 times longer to merge, 55.8 against 16.0 hours, and were accepted 28.3 against 80.0 percent in 23,247 pull requests. Inconsistent descriptions cost review time.'
    },
    {
        setup: 'Agents differ in how they write pull request descriptions.',
        question: 'Which outcome was linked to that style?',
        a: 'Build time',
        b: 'Disk usage',
        c: 'Merge outcome',
        e: 'Test count',
        mmr: 300,
        tags: ['Human Review', 'Communication Style'],
        explanation: 'Pull request description style across five 2025 agents was associated with reviewer engagement, response time and merge outcome in a 2026 study. How an agent communicates shapes how it is reviewed.'
    },
    {
        setup: 'Agent pull requests add duplicate helpers, yet review threads stay upbeat.',
        question: 'What did the study\'s authors conclude?',
        a: 'Better code',
        b: 'Fair reviews',
        c: 'Masked debt',
        e: 'No duplication',
        mmr: 300,
        tags: ['Human Review', 'Masked Redundancy'],
        explanation: 'A 2026 study found agent pull requests disregarding reuse and adding redundancy while reviewers expressed more neutral or positive emotion, and read it as surface plausibility masking accumulating debt. 2025 agents.'
    },
    {
        setup: 'A proactive suggestion arrives right after you commit, not mid-edit.',
        question: 'What happened to interpretation time for well-timed ones?',
        a: 'Doubled',
        b: 'Unchanged',
        c: 'Halved',
        e: 'Tripled',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Interpretation Time'],
        explanation: 'In a 2026 field study, well-timed proactive suggestions took 45.4 seconds to interpret against 101.4 for reactive ones, and boundary suggestions drew 52 percent engagement. Timing reduces the cost of reading.'
    },
    {
        setup: 'You show new users the AI\'s worst mistakes on day one.',
        question: 'What did a 2024 experiment find this does?',
        a: 'Calibrates trust',
        b: 'Raises trust',
        c: 'Lowers reliance',
        e: 'Changes nothing',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Early Exposure'],
        explanation: 'Debugging the AI first lowered reliance across the board for 234 participants on a non-code task in 2024, instead of teaching them when to trust it. Calibration needs feedback on both its hits and misses.'
    },
    {
        setup: 'Telemetry shows a reviewer accepting AI completions very fast and very often.',
        question: 'What did fast frequent acceptance go with in a study?',
        a: 'Better attention',
        b: 'Fewer bugs',
        c: 'Worse attention',
        e: 'More tests',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Tab Habit'],
        explanation: 'Higher tab-accept rates went with worse attention-check performance, and longer dwell with better, in a 2026 study of students. An association, but fast accepting is a warning sign.'
    },
    {
        setup: 'A reviewer reads the AI summary before the code when hunting a bug.',
        question: 'When the summary is wrong, what happens?',
        a: 'Bug found faster',
        b: 'No effect',
        c: 'Bug missed more',
        e: 'Review skipped',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Summary First'],
        explanation: 'Incorrect AI summaries substantially degraded bug detection in a 2026 controlled study with 47 participants, even though AI summaries helped with summarizing. Read the code first when looking for defects.'
    },
    {
        setup: 'You coach juniors on working with inline AI suggestions.',
        question: 'Which skill does the evidence say matters most?',
        a: 'Fast accepting',
        b: 'Prompt writing',
        c: 'Fast rejecting',
        e: 'Long reading',
        mmr: 300,
        tags: ['Trust & Acceptance', 'Rejection Skill'],
        explanation: 'Over 75 percent of suggestions developers looked at went unused in a 2025-26 eye-tracking study, and many were never viewed. Judging quickly and correctly what to discard is the everyday skill.'
    },
    {
        setup: 'You ask an LLM whether code meets a requirement, and to explain and fix any problem.',
        question: 'What did adding that request do?',
        a: 'Fewer misjudgments',
        b: 'No change',
        c: 'More misjudgments',
        e: 'Perfect verdicts',
        mmr: 300,
        tags: ['AI Reviewers', 'Conformance Checks'],
        explanation: 'In 2025, LLMs often misclassified correct code as defective, and requiring explanations and fixes raised the misjudgment rate. Validating the proposed fix with tests filtered the errors.'
    },
    {
        setup: 'An agent change passed tests and merged, then broke a feature elsewhere and was reverted.',
        question: 'How common is that revert cause?',
        a: 'Very rare',
        b: 'Unknown',
        c: 'Most common',
        e: 'Never seen',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Side Effects'],
        explanation: 'Unintended side effects were the most common cause, 22.3 percent, in 500 reverting commits from five 2025 agents, just ahead of overengineering. Tests on the touched code miss effects elsewhere.'
    },
    {
        setup: 'A merged agent pull request later needs a fix.',
        question: 'Who most often writes that fix?',
        a: 'A maintainer',
        b: 'A newcomer',
        c: 'The agent',
        e: 'The reviewer',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Who Fixes'],
        explanation: 'In 2026, 69.6 percent of verified fixes to merged agent pull requests came from the same agent, and 76.4 percent of fix pull requests were agent-authored. Agents largely finish their own job, but need to more often than humans.'
    },
    {
        setup: 'You can shape agent pull requests before maintainers see them.',
        question: 'Which shape most raises the odds of integration?',
        a: 'Many files',
        b: 'Long history',
        c: 'Small size',
        e: 'Many commits',
        mmr: 300,
        tags: ['Pull Request Outcomes', 'Integration Odds'],
        explanation: 'Small agent pull requests with engaged, quick reviewers integrated more in 2025 AIDev studies, and larger change sizes and force pushes lowered the odds. Shape the change for review.'
    },
];
exports.default = aiCodeReviewSeniorQuestions;
