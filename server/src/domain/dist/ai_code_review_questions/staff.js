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
    }
];
exports.default = aiCodeReviewStaffQuestions;
