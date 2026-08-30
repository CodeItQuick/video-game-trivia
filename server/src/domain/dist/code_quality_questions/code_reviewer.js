"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const codeReviewerQuestions = [
    {
        setup: 'A teammate says code review is worth the time because it catches bugs before release.',
        question: 'What outcome do developers actually report?',
        a: 'Defect detection',
        b: 'Style consistency',
        c: 'Knowledge transfer',
        d: 'Faster merges',
        e: 'Fewer rollbacks',
        f: 'Lower cost',
        mmr: 250,
        tags: ['Code Review', 'Team Practice'],
        explanation: 'Finding defects is the stated motivation and it is not what surveyed developers say they get. ' +
            'Across open source and industry the realised outcomes are dominated by knowledge transfer, team awareness ' +
            'and the generation of alternative solutions. That matters for how you argue for review: defending it purely ' +
            'as a defect filter puts it in competition with tooling that filters defects more cheaply.'
    },
    {
        setup: 'A reviewer asks you to rename d to daysUntilRenewal, and you think it is bikeshedding.',
        question: 'How much faster are full words read?',
        a: 'No difference',
        b: 'About twice',
        c: 'About a fifth',
        d: 'About tenfold',
        e: 'About a third',
        f: 'About half',
        mmr: 250,
        tags: ['Naming', 'Readability'],
        explanation: 'Professional developers located defects about a fifth faster with word identifiers than with single ' +
            'letters or abbreviations, and there was no measurable gap between letters and abbreviations. So the ' +
            'interesting boundary is not short against long, it is meaningless against meaningful. Shortening a real word ' +
            'costs you nothing extra; the cost was already paid when the name stopped carrying its concept.'
    },
    {
        setup: 'Three colleagues each describe good code differently, and none of them is obviously wrong.',
        question: 'What did interviews with practitioners find?',
        a: 'One shared standard',
        b: 'Rough consensus',
        c: 'No shared definition',
        d: 'Agreement on metrics',
        e: 'Two rival schools',
        f: 'Convergence over time',
        mmr: 250,
        tags: ['Code Quality', 'Team Practice'],
        explanation: 'Interviews with students, educators and professional developers produced no common definition of ' +
            'code quality, within any group or across them. Quality was described through indicators instead, and ' +
            'readability was the one all three named most often. Formal education ranked lowest as a source of quality ' +
            'knowledge in every group, which is worth sitting with before assuming a shared standard exists to appeal to.'
    },
    {
        setup: 'Your reviewer flags a class for code smells, and the author replies that it works fine.',
        question: 'What is measurably different about it?',
        a: 'Slower execution',
        b: 'Larger binaries',
        c: 'More faults',
        d: 'Lower coverage',
        e: 'Longer builds',
        f: 'More reviewers',
        mmr: 250,
        tags: ['Code Smells', 'Maintainability'],
        explanation: 'Classes carrying smells are both more change-prone and more fault-prone than smell-free ones, ' +
            'replicated across two large studies. The author is right that nothing is broken; the claim is about what ' +
            'happens next, not what happens now. Worth knowing the limit too: the effect is not uniform across smell ' +
            'types, and the ones built from long or complex code carry most of it.'
    },
    {
        setup: 'Your team is deciding whether to adopt test-driven development for a new service.',
        question: 'What effect on external quality?',
        a: 'Large positive',
        b: 'Moderate positive',
        c: 'Small positive',
        d: 'Small negative',
        e: 'Large negative',
        f: 'Moderate negative',
        mmr: 250,
        tags: ['Testing', 'Development Practice'],
        explanation: 'A meta-analysis and two systematic reviews agree on a small positive effect on external quality, ' +
            'with little to no effect on productivity. Both the quality gain and the productivity cost run larger in ' +
            'industry than in academic studies. Small is the honest word: it is not nothing, and it is not the ' +
            'transformation the practice is usually sold as.'
    },
    {
        setup: 'A manager asks what pairing two developers on one task costs and what it buys.',
        question: 'What happens to total effort?',
        a: 'Falls slightly',
        b: 'Holds steady',
        c: 'Rises moderately',
        d: 'Falls sharply',
        e: 'Rises sharply',
        f: 'Rises slightly',
        mmr: 250,
        tags: ['Pair Programming', 'Team Practice'],
        explanation: 'The meta-analysis reports a medium negative effect on effort, alongside a medium positive effect on ' +
            'duration and a small positive one on quality. So a pair finishes sooner and spends more person-hours doing ' +
            'it. That is a trade to make deliberately, and the moderator matters: the quality benefit concentrates on ' +
            'complex tasks and less experienced developers, so pairing on simple work buys speed at the cost of quality.'
    },
    {
        setup: 'A colleague says smells creep into a file gradually across years of maintenance.',
        question: 'When are most smells introduced?',
        a: 'Gradually over time',
        b: 'During refactoring',
        c: 'At first commit',
        d: 'At release time',
        e: 'During review',
        f: 'After handover',
        mmr: 250,
        tags: ['Code Smells', 'Maintainability'],
        explanation: 'Mining the commit history of many projects found most smells present in the file the day it was ' +
            'created, and persisting for a long time afterwards. The gradual-decay story is the intuitive one and it is ' +
            'not what the history shows. It changes where the leverage is: the moment a file is written is worth more ' +
            'scrutiny than the hundredth change to it.'
    },
    {
        setup: 'A reviewer asks you to flatten three levels of nesting in a method that already works.',
        question: 'What does flattening measurably improve?',
        a: 'Bug detection',
        b: 'Execution speed',
        c: 'Reading time',
        d: 'Test coverage',
        e: 'Memory use',
        f: 'Binary size',
        mmr: 250,
        tags: ['Readability', 'Refactoring'],
        explanation: 'Minimising nesting decreased the time developers spent reading code and raised their confidence in ' +
            'their own understanding, in an online study and again under an eye tracker. It did not significantly improve ' +
            'their ability to find bugs, which is the benefit people usually claim for it. Faster to read and no better ' +
            'at catching errors is a real result, not a disappointing one.'
    },
    {
        setup: 'Two components ship in one release and one arrives with far more post-release defects.',
        question: 'Which review property most predicts that?',
        a: 'Review speed',
        b: 'Comment count',
        c: 'Reviewer participation',
        d: 'Team seniority',
        e: 'Tool choice',
        f: 'Review length',
        mmr: 250,
        tags: ['Code Review', 'Defects'],
        explanation: 'Review coverage, reviewer participation and reviewer expertise are each significantly associated ' +
            'with post-release defect density. Participation is the one teams most often let slide, because a review that ' +
            'happened is easy to count and a review someone engaged with is not. This is observational work across large ' +
            'open-source projects, so read it as association rather than as a lever you can pull directly.'
    },
    {
        setup: 'You are choosing a structural measure to watch for classes likely to carry faults.',
        question: 'Which measures predict fault-proneness best?',
        a: 'Cohesion measures',
        b: 'Inheritance depth',
        c: 'Coupling and size',
        d: 'Cognitive complexity',
        e: 'Comment density',
        f: 'Method count',
        mmr: 250,
        tags: ['Metrics', 'Defects'],
        explanation: 'Coupling and size are the strongest structural predictors, confirmed by vote counting across 99 ' +
            'primary studies. Most cohesion and inheritance measures add little once class size is controlled for. ' +
            'Cognitive complexity is the modern candidate and was introduced specifically to beat the traditional ' +
            'measures; tested twice, models using it perform about the same as models without it.'
    }
];
exports.default = codeReviewerQuestions;
