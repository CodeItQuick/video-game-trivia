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
        a: 'Longer explanations',
        b: 'Confidence badges',
        c: 'Verdict first',
        e: 'Bigger fonts',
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
];
exports.default = aiCodeReviewSeniorQuestions;
