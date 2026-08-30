"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'You want to cut maintenance cost and plan to spread refactoring evenly across the codebase.',
        question: 'Where does the cost actually concentrate?',
        a: 'Scattered files',
        b: 'Newest files',
        c: 'Connected files',
        d: 'Largest files',
        e: 'Untested files',
        f: 'Oldest files',
        mmr: 350,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'Across seven large open-source projects, the top five architectural debts covered between 8 and 25 ' +
            'percent of each project\'s error-prone files and accounted for between 20 and 61 percent of its maintenance ' +
            'effort. Defective files are rarely isolated; they are architecturally connected, and the flawed structure ' +
            'propagates the problem. Spreading effort evenly spends most of it where there is nothing to recover.'
    },
    {
        setup: 'You have twenty architectural debts and can only pay down a handful this year.',
        question: 'Which ones deserve priority?',
        a: 'The oldest ones',
        b: 'The largest ones',
        c: 'The accelerating ones',
        d: 'The newest ones',
        e: 'The cheapest ones',
        f: 'The best documented',
        mmr: 350,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'Modelling maintenance cost over successive releases, most architectural debts fit a linear regression, ' +
            'meaning a stable interest rate. In five of eighteen projects, between 12 and 28 percent of debts fitted an ' +
            'exponential model instead. Those are the ones whose cost compounds, and they are the ones worth acting on ' +
            'first. Age and size are proxies; the growth rate is the thing being paid for.'
    },
    {
        setup: 'Your linter is clean and your team concludes the architecture carries no debt.',
        question: 'Why does that not follow?',
        a: 'Linters miss style',
        b: 'Linters run late',
        c: 'Architecture escapes analyzers',
        d: 'Linters lack config',
        e: 'Coverage was low',
        f: 'Rules were disabled',
        mmr: 350,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'Code-level debt is readily detected by static analysers and often refactored incrementally. ' +
            'Architectural debt is the opposite on both counts: it is hard to identify, it propagates through architectural ' +
            'dependencies, and its remediation cost is wide-ranging enough that teams routinely avoid it. A clean analyser ' +
            'run says something about the code and nothing about the structure the code sits in.'
    },
    {
        setup: 'Your company plans to schedule architectural refactoring into every quarter deliberately.',
        question: 'What actually triggers refactoring?',
        a: 'Planned roadmaps',
        b: 'Quarterly reviews',
        c: 'Delivery crises',
        d: 'New leadership',
        e: 'Tool upgrades',
        f: 'Audit findings',
        mmr: 350,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'A multiple-case study across seven sites at five large companies found architectural debt accumulating ' +
            'constantly and largely unavoidably, with refactoring overlooked during prioritisation and then triggered ' +
            'reactively once a development crisis arrived. Planning it is the right intention and it is not what the ' +
            'studied organisations achieved. Making the debt visible is what postpones the crisis.'
    },
    {
        setup: 'Two files carry architectural smells. Two comparable files are clean.',
        question: 'How do their change patterns differ?',
        a: 'Smelly change less',
        b: 'Clean change more',
        c: 'Smelly co-change more',
        d: 'Clean co-change more',
        e: 'Both change equally',
        f: 'Smelly change alone',
        mmr: 350,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'Comparing pairs of files, the median co-change rate was higher when both files carried smells than ' +
            'when one did, and higher again than when neither did. The effect grew more pronounced as the files got larger. ' +
            'Co-change is the mechanism by which architectural debt turns into effort: a change that should be local ends up ' +
            'touching files that had no business being involved.'
    },
    {
        setup: 'Two systems of similar size both carry heavy coupling. You propose the same refactoring for each.',
        question: 'What decides the payoff?',
        a: 'The team size',
        b: 'The language',
        c: 'The structure shape',
        d: 'The test coverage',
        e: 'The release cadence',
        f: 'The system age',
        mmr: 350,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'Two systems of similar size, one hierarchical and one core-periphery, both showed tightly coupled ' +
            'components costing more to maintain. The benefit available from refactoring differed sharply between them, ' +
            'because the shape determines how much of the coupling can actually be removed. The same intervention on the ' +
            'same symptom returns different amounts depending on the structure it lands in.'
    },
    {
        setup: 'Your most architecturally complex service ships fewer features than the others each quarter.',
        question: 'Where is that effort going?',
        a: 'Code review',
        b: 'Documentation',
        c: 'Bug fixing',
        d: 'Meetings',
        e: 'Deployment',
        f: 'Onboarding',
        mmr: 350,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'Across 1,252 projects, higher propagation cost and more structural anti-patterns went with more lines ' +
            'of code spent on bug fixing rather than on features. This is a correlation and the direction is not ' +
            'established, so it does not license a promise that reducing complexity buys feature throughput. What it does ' +
            'support is that complexity is measurable and need not be argued from developer intuition alone.'
    },
    {
        setup: 'Your services are cut one way and your teams are organised another way entirely.',
        question: 'What does that mismatch produce?',
        a: 'Faster delivery',
        b: 'Lower cost',
        c: 'More debt',
        d: 'Better testing',
        e: 'Clearer ownership',
        f: 'Fewer incidents',
        mmr: 350,
        tags: ['Microservices', 'Architecture Decisions'],
        explanation: 'A case study of a system with over a hundred microservices serving fifteen thousand locations found ' +
            'that misalignment between architectural and organisational structure worsened debt accumulation, and that ' +
            'inadequate communication contributed significantly to it. Service boundaries that cut across team boundaries ' +
            'force coordination the architecture was supposed to remove, and the cost shows up as debt rather than as delay.'
    },
    {
        setup: 'You finish paying down a large architectural debt and measure the dependency graph afterwards.',
        question: 'What often happens to complexity?',
        a: 'It falls sharply',
        b: 'It falls slightly',
        c: 'It centralises further',
        d: 'It stays flat',
        e: 'It disperses evenly',
        f: 'It becomes unmeasurable',
        mmr: 350,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'Tracing debt from introduction to repayment, incoming dependencies rose by around 57 percent on ' +
            'average after repayment and outgoing by around 27 percent, a shift toward centralisation. Quality improves in ' +
            'the short term and the architecture gets more concentrated in the process. Repayment is a real gain and not a ' +
            'free one, which is an argument for measuring after the refactoring rather than declaring victory at merge.'
    },
    {
        setup: 'You audit why an open-source system degraded architecturally over a decade.',
        question: 'What causes appear most often?',
        a: 'Poor initial design',
        b: 'Wrong language choice',
        c: 'Change without awareness',
        d: 'Missing documentation',
        e: 'Weak code review',
        f: 'Insufficient testing',
        mmr: 350,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'A review of 74 studies put rapid evolution, frequent change and a lack of developer awareness at the ' +
            'top of the reported causes of architectural degradation, with code smells and architectural smells as the ' +
            'clearest symptoms. The starting design is rarely the problem. Erosion is something a system accumulates while ' +
            'people who cannot see the structure keep changing it, which is why making it visible is the usual mitigation.'
    }
];
exports.default = staffQuestions;
