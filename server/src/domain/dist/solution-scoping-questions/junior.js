"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorQuestions = [
    {
        setup: 'A colleague says a requirement problem found late costs about 100 times more to fix than one found early.',
        question: 'What did a study of 171 projects find?',
        a: 'About ten times',
        b: 'About 100 times',
        c: 'About the same',
        e: 'About fifty times',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Delayed Issues'],
        explanation: 'Across 171 projects from 2006 to 2014, the effort to resolve an issue in a later phase was not ' +
            'consistently or substantially greater than the effort soon after the issue appeared. The 100 times figure ' +
            'is a common belief, not a measured constant. The authors say the effect can still occur in some kinds of project.'
    },
    {
        setup: 'A customer quotes the figure that about 70 percent of software projects fail.',
        question: 'What do independent surveys of project outcomes find?',
        a: 'About 70% fail',
        b: 'Nearly all fail',
        c: 'Most deliver',
        e: 'None fail',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'CHAOS Figures'],
        explanation: 'Independent surveys find that most software projects deliver. One survey of 320 projects found 48 ' +
            'percent successful and 7 percent failed, and cancellation rates sit well below the CHAOS figures. The 70 ' +
            'percent figure traces back to one source whose method favored failed projects. Failure is still common.'
    },
    {
        setup: 'Halfway through the build, the customer keeps changing the requirements.',
        question: 'What happens to schedule and cost overruns?',
        a: 'They shrink',
        b: 'They hold',
        c: 'They grow',
        e: 'Only quality',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Requirements Volatility'],
        explanation: 'Studies of software projects found that requirements volatility significantly increases both ' +
            'schedule overrun and cost overrun. The same work found that frequent communication between users and ' +
            'developers went with more stable requirements.'
    },
    {
        setup: 'You plan to buy an off-the-shelf component. A teammate says it plugs straight in, so the integration work disappears.',
        question: 'What do industrial projects report about integration effort?',
        a: 'Usually overestimated',
        b: 'Usually zero',
        c: 'Usually underestimated',
        e: 'Usually exact',
        mmr: 100,
        tags: ['Build or Buy', 'Integration Effort'],
        explanation: 'A survey of 133 projects found that teams still underestimate the effort to integrate off-the-shelf ' +
            'components, and commercial products seldom fit without adaptation. One reported case grew from two people ' +
            'for six months to five people for two years. Buying moves the work. It does not remove it.'
    },
    {
        setup: 'A teammate warns that third-party components always drag down the quality of the system that uses them.',
        question: 'What did a survey of 133 projects find?',
        a: 'Lower quality',
        b: 'Doubled defects',
        c: 'Unchanged quality',
        e: 'Failed audits',
        mmr: 100,
        tags: ['Build or Buy', 'Component Quality'],
        explanation: 'The survey named this as a common expectation and found that it does not hold: off-the-shelf ' +
            'components normally do not lower the quality of the whole system. Industrial studies of systematic reuse ' +
            'also link it to lower defect density.'
    },
    {
        setup: 'Practitioners and literature reviews ranked the factors behind software project success.',
        question: 'Which kind of factor ranked highest?',
        a: 'Programming language',
        b: 'Hardware budget',
        c: 'Clear requirements',
        e: 'Tool choice',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Non-Technical Factors'],
        explanation: 'Practitioners and reviews rank non-technical factors, such as clear requirements, client ' +
            'involvement and realistic schedules and budgets, above technical ones. In one review they made up 94 percent ' +
            'of the factors across 43 articles. These are perceived factors, not measured effects.'
    },
    {
        setup: 'Your customer picks the cheapest of five bids. They say the lowest bid always gives the best value.',
        question: 'What does the evidence show about that choice?',
        a: 'Lower failure risk',
        b: 'Same failure risk',
        c: 'Higher failure risk',
        e: 'Zero failure risk',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Lowest Bid'],
        explanation: 'Selecting the lowest bidder tends to select the most over-optimistic provider and raises the risk ' +
            'that the project fails. A marketplace dataset, a real bidding round, an outsourcing case and 5,434 public ' +
            'contracts all point the same way. The lowest bid is not the best value.'
    },
    {
        setup: 'You compare how often large IT projects succeed with how often medium-sized ones succeed.',
        question: 'How do the large projects do?',
        a: 'More often',
        b: 'Equally often',
        c: 'Less often',
        e: 'Twice as often',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Project Size'],
        explanation: 'Large IT projects succeed less often than medium-sized ones. One survey found success falls as size ' +
            'rises, and a cross-country study of military IT found medium projects did better than both small and large ones.'
    },
    {
        setup: 'Your project is late. A manager says adding people to a late project always makes it later.',
        question: 'What did simulation studies find?',
        a: 'Always later',
        b: 'Always faster',
        c: 'Sometimes later',
        e: 'Lower cost',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Brooks Law'],
        explanation: 'Simulations found that added staff always raise cost, but they delay a late project only when they ' +
            'join after a certain point and when tasks must happen in sequence. These are simulations, not observations of ' +
            'real projects, and very few empirical studies of the law exist.'
    },
    {
        setup: 'In an outsourced project, the client and the provider share information and solve problems together.',
        question: 'What happens to cost overruns?',
        a: 'Higher overruns',
        b: 'Unchanged overruns',
        c: 'Lower overruns',
        e: 'Only delays',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Outsourcing'],
        explanation: 'In studies of 155 offshore projects and 60 outsourced projects, information exchange, joint problem ' +
            'solving and joint decisions between client and provider reduced cost overruns and raised success. One study ' +
            'found that continuous analysis on its own had a negative effect.'
    },
];
exports.default = juniorQuestions;
