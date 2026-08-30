"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cleanCoderQuestions = [
    {
        setup: 'A teammate insists the value of test-driven development lies in writing the test first.',
        question: 'What actually carries the benefit?',
        a: 'Writing tests first',
        b: 'Higher coverage',
        c: 'Small uniform cycles',
        d: 'Refactor steps',
        e: 'Test isolation',
        f: 'Mocking discipline',
        mmr: 500,
        tags: ['Testing', 'Development Practice'],
        explanation: 'Dissecting the process found the benefits attributed to test-driven development come from working ' +
            'in fine-grained, uniform cycles rather than from the test-first ordering itself. Hold cycle granularity ' +
            'constant and test-first against iterative test-last produce external quality you cannot tell apart. That is ' +
            'a more useful thing to teach than the ordering, because a developer can adopt small cycles without adopting ' +
            'a doctrine.'
    },
    {
        setup: 'A colleague argues any refactoring is safe, because refactoring improves quality by definition.',
        question: 'What do the measurements show?',
        a: 'Uniform improvement',
        b: 'Uniform decline',
        c: 'Opposing effects',
        d: 'Unchanged quality',
        e: 'Improvement then decline',
        f: 'Slow improvement',
        mmr: 500,
        tags: ['Refactoring', 'Maintainability'],
        explanation: 'A systematic review and independent empirical work agree that individual refactoring scenarios push ' +
            'different quality attributes in opposite directions: the same change improves one internal measure and ' +
            'degrades another. Sustained refactoring over a long period does improve maintainability, which is a separate ' +
            'finding and the one worth acting on. A single refactoring is a bet; a refactoring habit is an investment.'
    },
    {
        setup: 'You are planning a batch of refactorings and want to know which of them carry real risk.',
        question: 'Which kind induces faults most often?',
        a: 'Rename symbol',
        b: 'Extract method',
        c: 'Pull up method',
        d: 'Inline variable',
        e: 'Move field',
        f: 'Extract constant',
        mmr: 500,
        tags: ['Refactoring', 'Defects'],
        explanation: 'Refactorings are not uniformly safe. Mining real projects found the ones touching a class hierarchy, ' +
            'pull up method among them, induce faults frequently, while most other kinds rarely do. The mechanism is ' +
            'plausible: moving behaviour up a hierarchy changes what every subclass inherits, and the compiler cannot see ' +
            'the intent. Treat the mechanical refactorings as cheap and the hierarchy ones as changes needing a test.'
    },
    {
        setup: 'Your team pairs on everything, including routine work any single member could finish alone.',
        question: 'Where does the quality benefit concentrate?',
        a: 'Simple tasks',
        b: 'Greenfield tasks',
        c: 'Complex tasks',
        d: 'Short tasks',
        e: 'Urgent tasks',
        f: 'Familiar tasks',
        mmr: 500,
        tags: ['Pair Programming', 'Team Practice'],
        explanation: 'The meta-analysis and the large controlled experiment under it agree that the quality benefit of ' +
            'pairing concentrates on complex tasks and on less experienced developers. On simple tasks pairing buys speed ' +
            'and costs quality, which is the opposite of the reason most teams adopt it. Pairing on everything is not the ' +
            'safe default it looks like; it is the version that spends the most effort where the evidence is weakest.'
    },
    {
        setup: 'Your linter reports fourteen distinct smell types and you can only act on a few of them.',
        question: 'Which type links most strongly to faults?',
        a: 'Naming violations',
        b: 'Deep inheritance',
        c: 'Long complex code',
        d: 'Data clumps',
        e: 'Dead code',
        f: 'Wide interfaces',
        mmr: 500,
        tags: ['Code Smells', 'Defects'],
        explanation: 'The impact of smells is not uniform. The ones characterised by long or complex code are both the ' +
            'most diffused and the most strongly linked to faults, while other types show weak or even opposite effects ' +
            'on different quality attributes. So a smell report is not a to-do list ranked by count. It is worth sorting ' +
            'by type before spending anything on it.'
    },
    {
        setup: 'A style debate over camelCase against under_scores has run for two days on your team.',
        question: 'Who does the choice measurably affect?',
        a: 'Everyone equally',
        b: 'Nobody at all',
        c: 'Beginners only',
        d: 'Experts only',
        e: 'Reviewers only',
        f: 'Tooling only',
        mmr: 500,
        tags: ['Naming', 'Readability'],
        explanation: 'Identifier casing style affects accuracy and effort for beginners, and has little effect on ' +
            'experienced developers. That makes it a real consideration for teaching code and a poor use of two days on ' +
            'an experienced team. Contrast it with whether a name is meaningful at all, which measurably changes how fast ' +
            'professionals find defects.'
    },
    {
        setup: 'Your team audits its reviews and finds many rubber-stamp approvals and very large changesets.',
        question: 'What do those predict about code smells?',
        a: 'Strong correlation',
        b: 'Moderate correlation',
        c: 'Little correlation',
        d: 'Inverse correlation',
        e: 'Perfect correlation',
        f: 'Growing correlation',
        mmr: 500,
        tags: ['Code Review', 'Code Smells'],
        explanation: 'Review process smells, meaning approvals with no substance, habitual review pairings, reviews left ' +
            'sleeping and oversized changesets, show little to no correlation with the level of code smells in what was ' +
            'reviewed. That is a narrow result and worth reading precisely: it is about code smells, not about defects, ' +
            'where review coverage and participation are significantly associated with post-release density.'
    },
    {
        setup: 'A lead proposes adopting a named set of design principles to raise maintainability.',
        question: 'What has controlled experiment actually shown?',
        a: 'SOLID improves maintainability',
        b: 'Guidelines help experts',
        c: 'Guidelines help novices',
        d: 'Patterns improve quality',
        e: 'Only tooling helps',
        f: 'Effects reverse later',
        mmr: 500,
        tags: ['Design Principles', 'Maintainability'],
        explanation: 'Two replicating controlled experiments found object-oriented quality design guidelines improve the ' +
            'maintainability of designs, and the authors state the result likely generalises only to programmers with ' +
            'little object-oriented experience. Those experiments used Coad and Yourdon guidelines, not SOLID. The ' +
            'literature advancing SOLID specifically is expository or prototype-scale, and a systematic review of design ' +
            'patterns found firm support for none of the claims made for patterns in general.'
    },
    {
        setup: 'Your dashboard scores each file for understandability from structural metrics alone.',
        question: 'What was the average prediction error?',
        a: 'About one percent',
        b: 'About five percent',
        c: 'About thirty percent',
        d: 'About ten percent',
        e: 'About sixty percent',
        f: 'About ninety percent',
        mmr: 500,
        tags: ['Metrics', 'Readability'],
        explanation: 'Models built from structural measures predicted how long developers took on real maintenance tasks ' +
            'with an average error around thirty percent, which is not accurate enough to act on per file. The authors ' +
            'conclude that structural measures alone cannot carry it and that process measures are needed. A ' +
            'maintainability score is a conversation starter, not a verdict on a file.'
    },
    {
        setup: 'A module skipped review for two quarters, and now nobody on the team wants to change it.',
        question: 'What else does low review coverage predict?',
        a: 'Slower builds',
        b: 'Larger files',
        c: 'Design anti-patterns',
        d: 'More dependencies',
        e: 'Longer reviews',
        f: 'Fewer commits',
        mmr: 500,
        tags: ['Code Review', 'Maintainability'],
        explanation: 'Components with low review coverage or low review participation are more prone to design ' +
            'anti-patterns, not only to post-release defects. Review is usually defended as a defect filter, and this is ' +
            'the part of its value that filter framing misses: what goes unreviewed drifts structurally, and structure is ' +
            'what makes the module expensive to change later.'
    }
];
exports.default = cleanCoderQuestions;
