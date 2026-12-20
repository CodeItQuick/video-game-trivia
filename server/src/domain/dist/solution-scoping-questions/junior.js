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
    {
        setup: 'A client says most software projects end up cancelled, so the contract needs a large failure clause.',
        question: 'How common is cancellation in independent surveys?',
        a: 'Most projects',
        b: 'About half',
        c: 'Few projects',
        e: 'Nearly all',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Cancellation Rates'],
        explanation: 'Independent surveys find that most software projects deliver, and cancellation rates sit well below the CHAOS figures. One survey of 320 projects found 7 percent failed. Failure is still common for an applied discipline.'
    },
    {
        setup: 'A client wants to award the build to the cheapest of four bidders. They say the lowest bid gives the best value.',
        question: 'Which provider does low-bid selection tend to pick?',
        a: 'Most realistic provider',
        b: 'Most skilled provider',
        c: 'Most optimistic provider',
        e: 'Most experienced provider',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Lowest Bid'],
        explanation: 'Selecting the lowest bidder tends to select the most over-optimistic provider, and that raises the risk that the project fails. Public software tenders show the same direction. The lowest price is not the best value by default.'
    },
    {
        setup: 'Your client rewrites the feature list every two weeks during the build.',
        question: 'What happens to the delivery date and budget?',
        a: 'Both improve',
        b: 'Both hold',
        c: 'Both slip',
        e: 'Only budget',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Requirements Volatility'],
        explanation: 'Survey studies found that requirements volatility significantly increases both schedule overrun and cost overrun. The evidence is survey-based, so it shows an association across many projects.'
    },
    {
        setup: 'On a customer site you need a date parsing library by Friday. A teammate grabs the first package that compiles.',
        question: 'How do most developers choose open-source packages?',
        a: 'Weighted scorecards',
        b: 'Load benchmarks',
        c: 'First fit',
        e: 'Analyst reports',
        mmr: 100,
        tags: ['Build or Buy', 'Package Choice'],
        explanation: 'Interviews and surveys across many companies found that developers pick open-source components by first fit, not best fit, in an ad hoc way. They seldom use formal selection methods. The finding describes practice, not what works best.'
    },
    {
        setup: 'Seven teams built the same small product. Some prototyped and some wrote a full specification first.',
        question: 'How much code did the prototyping teams write?',
        a: 'About 40% more',
        b: 'About the same',
        c: 'About 40% less',
        e: 'About 90% less',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Prototype Size'],
        explanation: 'In a 1984 experiment with seven small teams, prototyping produced about 40 percent less code than specifying. It also took about 45 percent less effort. The product was small, so the result does not cover large systems.'
    },
    {
        setup: 'A teammate cites the 1994 CHAOS report for an average cost overrun of 189 percent.',
        question: 'How did critics judge that report\'s sample?',
        a: 'Fully random',
        b: 'Biased to successes',
        c: 'Biased to failures',
        e: 'Too large',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'CHAOS Sample'],
        explanation: 'Three independent critiques found the 189 percent figure far above other estimation surveys, and its sample was probably biased toward failed projects. None of the critiques supplies a replacement figure for all projects.'
    },
    {
        setup: 'A client wants a contract that puts most overrun risk on your firm. They say this protects them.',
        question: 'How does heavier provider risk change client admin work?',
        a: 'Less admin work',
        b: 'Same admin work',
        c: 'More admin work',
        e: 'No admin work',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Risk Sharing'],
        explanation: 'When a contract puts more of the overrun risk on the provider, the client spends more effort on administration, and projects are less successful. The finding comes from 24 professionals who compared target-price contracts with and without a cap on risk sharing.'
    },
    {
        setup: 'The client sends a steady stream of change requests during the build.',
        question: 'What did client change requests correlate with?',
        a: 'Fewer defects',
        b: 'Shorter releases',
        c: 'More defects',
        e: 'Lower costs',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Change Requests'],
        explanation: 'In four e-commerce projects with 30 releases, change requests that the client started correlated with software defects. The study is small, so treat it as a signal for similar projects.'
    },
    {
        setup: 'The client wants to buy a scheduling module. Their architect says it plugs straight in, so plan zero integration days.',
        question: 'How do integration estimates for bought components usually go?',
        a: 'Too high',
        b: 'Spot on',
        c: 'Too low',
        e: 'Not needed',
        mmr: 100,
        tags: ['Build or Buy', 'Integration Estimates'],
        explanation: 'A survey of 133 projects found that teams still underestimate the effort to integrate off-the-shelf components. Commercial products seldom fit without adaptation. Buying moves the integration work, it does not remove it.'
    },
    {
        setup: 'A client loves your proof of concept demo. They ask to ship that same code to production next week.',
        question: 'What does shipping prototype code to production risk?',
        a: 'Faster scaling',
        b: 'Lower cost',
        c: 'Weaker quality',
        e: 'Better security',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Prototype Reuse'],
        explanation: 'Using prototype code as production code puts product quality at risk, such as scalability, security and robustness. This is reported from earlier work, not measured in a new sample.'
    },
    {
        setup: 'Your firm bids on one very large IT project instead of two medium-sized ones.',
        question: 'How does the large project\'s success chance compare?',
        a: 'Higher',
        b: 'Identical',
        c: 'Lower',
        e: 'Guaranteed',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Project Size'],
        explanation: 'Studies found that large IT projects succeed less often than medium-sized ones. The finding grades success as a category. It is not a claim about percent cost overrun by size.'
    },
    {
        setup: 'A client wants to hire freelancers for small fixes. They plan to pay a fixed price per task.',
        question: 'What did a field trial find about hourly freelancer cost?',
        a: 'Higher cost',
        b: 'Same cost',
        c: 'Lower cost',
        e: 'Variable cost',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Payment Terms'],
        explanation: 'In a randomized field experiment, freelancers paid by the hour delivered at lower cost than freelancers on fixed price. The fixed-price group showed no better process or product. The trial covered only 16 small projects.'
    },
    {
        setup: 'A teammate lets every small extra request into the project without review.',
        question: 'How does unchecked scope creep affect project success?',
        a: 'Raises it',
        b: 'No effect',
        c: 'Lowers it',
        e: 'Doubles it',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Scope Creep'],
        explanation: 'A survey of software SMEs found that the factors that cause scope creep are negatively associated with project success. It measured association, not the size of the loss on one project.'
    },
    {
        setup: 'A client manager refuses all third-party components. She says they always pull down the quality of the whole system.',
        question: 'What does project evidence say about bought components and quality?',
        a: 'Quality drops',
        b: 'Defects double',
        c: 'Quality holds',
        e: 'Audits fail',
        mmr: 100,
        tags: ['Build or Buy', 'Component Quality'],
        explanation: 'A study of 133 projects in three countries found that off-the-shelf components normally do not lower the quality of the whole system. Industrial studies also link systematic reuse to lower defect density. Normally is not always.'
    },
    {
        setup: 'Your startup client ships a rough first version on purpose. They plan to clean up the code later.',
        question: 'What are they trading against later restructuring?',
        a: 'Team size',
        b: 'Hosting cost',
        c: 'Market speed',
        e: 'Legal risk',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Deliberate Debt'],
        explanation: 'Startups take on technical debt on purpose to reach a good-enough level. They trade speed to market against restructuring later. The finding comes from interview and grounded-theory studies.'
    },
    {
        setup: 'A client asks what decides software project success. A teammate says the tech stack.',
        question: 'What do practitioners rank above technical factors?',
        a: 'Programming language',
        b: 'Hosting platform',
        c: 'Clear requirements',
        e: 'Code style',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Success Factors'],
        explanation: 'Practitioners and literature reviews rank non-technical factors, such as clear requirements, client involvement and realistic budgets, above technical ones. These are perceived success factors, not measured effects.'
    },
    {
        setup: 'Your client\'s requirements are still uncertain. They ask which contract type to sign.',
        question: 'Which contract type fits uncertain requirements?',
        a: 'Fixed-price',
        b: 'Penalty-based',
        c: 'Time-and-materials',
        e: 'Bonus-capped',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Contract Fit'],
        explanation: 'Contracts whose type matches the transaction, for example time-and-materials when requirements are uncertain, were less likely to overrun budget. The evidence comes from application service provider contracts.'
    },
    {
        setup: 'A client says every bug found after release costs 100 times more than one found in design.',
        question: 'How did later fix effort compare across 171 projects?',
        a: 'About 100 times',
        b: 'About ten times',
        c: 'About the same',
        e: 'About 1000 times',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Delayed Issues'],
        explanation: 'Across 171 projects, the effort to resolve an issue in a later phase was not consistently or substantially greater than the effort soon after the issue appeared. The authors say the effect can still occur in some kinds of project.'
    },
];
exports.default = juniorQuestions;
