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
    {
        setup: 'Your firm keeps a shared library of components that every customer build reuses.',
        question: 'What did industrial studies link systematic reuse to?',
        a: 'Higher defect density',
        b: 'Slower bug fixes',
        c: 'Lower defect density',
        e: 'No defect change',
        mmr: 100,
        tags: ['Build or Buy', 'Reuse Outcomes'],
        explanation: 'Observational industrial studies related systematic reuse to lower defect density and less effort to correct problems. The studies were combined by vote counting, so the link is not proof of cause.'
    },
    {
        setup: 'Your client\'s startup team grew from four to twelve developers this year.',
        question: 'What happened to debt as startup teams grew?',
        a: 'It fell',
        b: 'It held',
        c: 'It rose',
        e: 'It reset',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Team Size'],
        explanation: 'Across 86 startup cases, larger startup teams accumulated more technical debt. Most of that debt sat in testing.'
    },
    {
        setup: 'Your customer project is late. The client wants three more developers right away.',
        question: 'What happens to project cost with added staff?',
        a: 'It falls',
        b: 'It holds',
        c: 'It rises',
        e: 'It halves',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Added Staff'],
        explanation: 'Simulation studies found that added staff always raise project cost. Whether they also delay the project depends on when they join and on task order. The evidence comes from simulations, not observed projects.'
    },
    {
        setup: 'Before the specification is ready, a client asks your firm for a quick price from a brief description.',
        question: 'What happened to full bids after an early rough price?',
        a: 'Much lower',
        b: 'Unchanged',
        c: 'Much higher',
        e: 'Slightly lower',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Early Estimates'],
        explanation: 'Companies that gave an early price indication from a brief, incomplete description later bid about 70 percent higher on the full specification than companies that did not. The finding comes from one real bidding round with 35 companies.'
    },
    {
        setup: 'In an outsourced build, the client and your team make the key project decisions together.',
        question: 'What happens to the chance of project success?',
        a: 'Worse odds',
        b: 'Same odds',
        c: 'Better odds',
        e: 'Halved odds',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Joint Decisions'],
        explanation: 'Studies of offshore and outsourced projects found that joint decision making, joint problem solving and information exchange between client and provider reduce cost overruns and raise success.'
    },
    {
        setup: 'A teammate picks a popular open-source package. He says a project with that many stars will always be maintained.',
        question: 'How common is abandonment among popular open-source projects?',
        a: 'Never',
        b: 'Extremely rare',
        c: 'Common',
        e: 'Universal',
        mmr: 100,
        tags: ['Build or Buy', 'Project Abandonment'],
        explanation: 'Abandonment is common even among popular projects. In one study 16 percent of 1,932 popular GitHub projects were abandoned. Popularity does not guarantee maintenance.'
    },
    {
        setup: 'Your team must pick a wireframe, a prototype or a proof of concept to test a client idea.',
        question: 'Who chose the experiment format in the eight companies?',
        a: 'One architect',
        b: 'The CEO',
        c: 'Whole team',
        e: 'Fixed template',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Experiment Objects'],
        explanation: 'In eight companies, the choice of experiment object was a collaborative decision oriented to the customer. No single role or fixed template made it.'
    },
    {
        setup: 'You study 1,355 large public-sector IT projects to plan a client bid.',
        question: 'What overran in the typical public IT project?',
        a: 'Cost only',
        b: 'Both equally',
        c: 'Schedule only',
        e: 'Neither one',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Public IT Overruns'],
        explanation: 'In 1,355 public-sector IT projects, the typical project had no cost overrun but took about 24 percent longer than planned. The study is a preprint and covers very large public projects.'
    },
    {
        setup: 'A client plans to request bids on a reduced scope first. You suggest asking for the full scope first.',
        question: 'Which request order gave lower winning prices?',
        a: 'Reduced first',
        b: 'Single round',
        c: 'Full first',
        e: 'Random order',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Bid Format'],
        explanation: 'A bidding round that started from the full specification and then asked for a reduced one produced winning prices about 40 percent lower than a round that started from the reduced one. The study covered 30 outsourcing companies in one project.'
    },
    {
        setup: 'A developer specified a nice-to-have feature last week. Now the developer argues hard to keep it.',
        question: 'What did experiments find about specifying a feature?',
        a: 'Valued less',
        b: 'Valued equally',
        c: 'Valued more',
        e: 'Forgotten sooner',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Feature Attachment'],
        explanation: 'Experiments found that developers who specify a nice-to-have feature come to value it more than before. This emotional involvement contributes to gold plating. Most participants were students, from one research group.'
    },
    {
        setup: 'You audit a client Java build. It pulls in hundreds of transitive packages, the libraries that its libraries need.',
        question: 'What is true of many transitive dependencies?',
        a: 'Strictly required',
        b: 'Always patched',
        c: 'Unused code',
        e: 'Vendor supported',
        mmr: 100,
        tags: ['Build or Buy', 'Dependency Bloat'],
        explanation: 'In 9,639 Maven artifacts, 57 percent of transitive dependencies were not needed to build or run the application. They stay in the build and still take update work.'
    },
    {
        setup: 'A teammate says a paper sketch cannot reveal real usability problems. Only a polished build can.',
        question: 'What did fidelity comparisons find about problems uncovered?',
        a: 'Fewer problems',
        b: 'Different problems',
        c: 'Same problems',
        e: 'No problems',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Prototype Fidelity'],
        explanation: 'Lab usability tests found that low-fidelity and high-fidelity prototypes uncover substantially the same usability problems. Error counts differed a little in some studies, but the problem types did not.'
    },
    {
        setup: 'Your delivered IT projects missed some of their targets last year.',
        question: 'Which target do IT projects miss most often?',
        a: 'Budget',
        b: 'Scope',
        c: 'Schedule',
        e: 'Quality',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Missed Targets'],
        explanation: 'In delivered IT projects, schedule targets are missed more often than budget targets. A survey of IT departments found schedule the hardest outcome to meet, and a public-sector study found a typical schedule overrun with no typical cost overrun.'
    },
    {
        setup: 'A client says to pick the bid far below the average. The bidders have the same skill.',
        question: 'What happens to failure frequency with the cheaper bid?',
        a: 'It falls',
        b: 'It holds',
        c: 'It rises',
        e: 'It vanishes',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Low Price'],
        explanation: 'In 785,326 small marketplace projects, a bid 25 percent below the average raised the failure frequency by 9 percent at the same provider skill. The data comes from small web marketplace projects.'
    },
    {
        setup: 'Your team spent two months on a report screen that the client never wanted.',
        question: 'How did a study of eight projects class this work?',
        a: 'Customer value',
        b: 'Quality gain',
        c: 'Pure waste',
        e: 'Team training',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Development Waste'],
        explanation: 'Observation of eight projects at one consultancy named building the wrong feature or product as one of nine types of waste. It is a grounded theory study, so it describes types, not how often they occur.'
    },
    {
        setup: 'A developer on the customer team wrote his own CSV parser. A mature library already does the same job.',
        question: 'What is a main reason developers rewrite library code?',
        a: 'Speed',
        b: 'Licensing',
        c: 'Unawareness',
        e: 'Security',
        mmr: 100,
        tags: ['Build or Buy', 'Reimplementation'],
        explanation: 'Studies of library reuse and re-implementation found that a main reason developers write code a library could supply is that they do not know the library exists. A developer survey ranked awareness among the two greatest impediments to reuse.'
    },
    {
        setup: 'You show a client a rough sketch of a booking screen instead of a finished mockup.',
        question: 'What feedback does a rough sketch tend to draw?',
        a: 'Color choices',
        b: 'Font details',
        c: 'New ideas',
        e: 'Typo fixes',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Feedback Type'],
        explanation: 'Low-fidelity prototypes drew more new ideas and more kinds of feedback. High-fidelity prototypes drew comments on surface details. The samples were small.'
    },
    {
        setup: 'A client wants one three-year project instead of a one-year project.',
        question: 'How does longer duration change cost risk?',
        a: 'Lowers it',
        b: 'Leaves it',
        c: 'Raises it',
        e: 'Removes it',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Project Duration'],
        explanation: 'Longer IT projects carry more cost risk. In public IT projects each extra year added about 4.2 percentage points of average cost risk, and shorter projects met budget targets more often.'
    },
    {
        setup: 'A teammate says a detailed contract shows distrust, so it erodes the relationship with the client.',
        question: 'How do formal contracts relate to client trust?',
        a: 'They erode it',
        b: 'They replace it',
        c: 'They support it',
        e: 'They delay it',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Relational Governance'],
        explanation: 'A meta-analysis of 149 studies found that formal contracts relate positively to trust and relational norms. Together they raise relationship performance and lower opportunism. The link varies with the institutional setting and the relationship type.'
    },
    {
        setup: 'A new project manager asks how industry teams usually rank their requirements.',
        question: 'How do most practitioners prioritize requirements in practice?',
        a: 'Formal algorithms',
        b: 'Weighted scoring models',
        c: 'Informal judgment',
        e: 'Random draw',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Informal Prioritization'],
        explanation: 'Case studies and interviews found that requirements prioritization in industry is mostly informal and context-specific. Practitioners seldom use the formal techniques that research proposes.'
    },
    {
        setup: 'A teammate says a library with millions of downloads must have few bugs, because so many people read its code.',
        question: 'What do download counts tell you about defect density?',
        a: 'Fewer defects',
        b: 'More defects',
        c: 'Very little',
        e: 'Zero defects',
        mmr: 100,
        tags: ['Build or Buy', 'Library Popularity'],
        explanation: 'A study of 2,406 Maven components found that how widely a library is used does not indicate its code quality or defect density. A smaller study of downloads found the same. Popularity is not a quality signal.'
    },
    {
        setup: 'A teammate wants to refine one prototype step by step before any client feedback.',
        question: 'Which approach produced better designs in prototyping studies?',
        a: 'Serial refinement',
        b: 'Skipping prototypes',
        c: 'Parallel prototypes',
        e: 'Copying competitors',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Parallel Prototyping'],
        explanation: 'Building several prototypes in parallel before feedback produced better designs and more exploration than refining one in series. The studies used novice designers and first-year engineering students.'
    },
    {
        setup: 'A teammate says most ICT projects land within 10 percent of their first cost estimate.',
        question: 'How many ICT projects miss by over 10 percent?',
        a: '1 in 10',
        b: '3 in 10',
        c: '8 in 10',
        e: '5 in 10',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Estimate Accuracy'],
        explanation: 'About 8 in 10 ICT projects end more than 10 percent away from their initial cost estimate. The figure comes from one research group.'
    },
    {
        setup: 'Your firm drafts a service level agreement, the promised service measures, with clear terms for an outsourcing client.',
        question: 'What do well-structured SLAs do to client trust?',
        a: 'Lower it',
        b: 'Leave it',
        c: 'Raise it',
        e: 'End it',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Service Levels'],
        explanation: 'Surveys of IT executives found that well-structured service level agreements raise trust and commitment in outsourcing relationships. The change provisions of an SLA can dampen that trust. The surveys were mainly South Korean.'
    },
    {
        setup: 'At one large company, new requirements arrived faster than the teams could build them.',
        question: 'What did overscoping lead to there?',
        a: 'Faster delivery',
        b: 'Higher quality',
        c: 'Late delivery',
        e: 'Happier customers',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Overscoping'],
        explanation: 'Interviews at one large market-driven company found that overscoping led to quality issues, delays and unmet customer expectations. The evidence comes from one company, validated by six other practitioners.'
    },
    {
        setup: 'A client buys an ERP package, a suite that runs finance and operations. Its sponsor says best practice makes fit checks unnecessary.',
        question: 'What does ERP success depend on significantly?',
        a: 'Best practice',
        b: 'License price',
        c: 'Organizational fit',
        e: 'Server speed',
        mmr: 100,
        tags: ['Build or Buy', 'ERP Fit'],
        explanation: 'Surveys in Korea and Taiwan and a study of over 400 misalignments found that ERP success depends significantly on the fit between the package and the organization. Best practice in the package does not make that fit automatic.'
    },
    {
        setup: 'Researchers asked startup practitioners what a minimum viable product, or MVP, means to them.',
        question: 'How do most practitioners treat an MVP?',
        a: 'Pure experiment',
        b: 'Marketing stunt',
        c: 'First version',
        e: 'Internal demo',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'MVP Meaning'],
        explanation: 'Practitioners mostly treat an MVP as a first product version that delivers customer value. Few treat it as an experiment that tests a hypothesis. The evidence is qualitative and comes from a small number of startups.'
    },
    {
        setup: 'A client project is failing. The sponsor says too much money is spent to stop now.',
        question: 'What raises willingness to fund failing projects?',
        a: 'Better forecasts',
        b: 'New evidence',
        c: 'Money spent',
        e: 'Lower cost',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Sunk Cost'],
        explanation: 'Experiments found that decision makers are more willing to keep funding a failing IT project when more money is already spent and when it is closer to completion. The effect repeated across cultures in role-playing studies.'
    },
    {
        setup: 'A business process outsourcing client rates its satisfaction with your firm at year end.',
        question: 'Which factors explained more of that client satisfaction?',
        a: 'Contract terms',
        b: 'Price levels',
        c: 'Relational factors',
        e: 'Penalty clauses',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Relational Factors'],
        explanation: 'In 335 business process outsourcing ventures, relational factors explained more of client satisfaction than contractual factors. Trust substituted for some contractually specified expectations. This is one dataset from the client view.'
    },
    {
        setup: 'A team picks which features to fit into a fixed three-month project.',
        question: 'What do people tend to do in that choice?',
        a: 'Pick too few',
        b: 'Pick exactly enough',
        c: 'Pick too many',
        e: 'Pick at random',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Scope Overload'],
        explanation: 'In a randomized experiment, people who chose features for a fixed-duration project included more features than fit. Reference data about past completion times reduced this scope overload but did not remove it.'
    },
    {
        setup: 'A client CIO wants to move to a software as a service product. Every rival in her sector already uses it.',
        question: 'What partly drives software as a service adoption?',
        a: 'Tax rules',
        b: 'Hardware age',
        c: 'Peer adoption',
        e: 'Staff turnover',
        mmr: 100,
        tags: ['Build or Buy', 'SaaS Adoption'],
        explanation: 'Studies of over a million firm observations and of German firms found that organizations adopt software as a service partly because peers and competitors adopt it. Technical merit is not the only driver.'
    },
    {
        setup: 'A founder says an MVP exists only for validated learning about customers.',
        question: 'What other role did startup MVPs serve?',
        a: 'Legal compliance',
        b: 'Tax preparation',
        c: 'Investor pitches',
        e: 'Hiring screening',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'MVP Roles'],
        explanation: 'In case studies of software startups, MVPs also served product design, communication with investors, developers and customers, and cost saving. The entrepreneurs were not fully aware of these roles.'
    },
    {
        setup: 'A client asks you for the one cause of their failed software project.',
        question: 'How many causes does a failed project usually have?',
        a: 'Exactly one',
        b: 'Two at most',
        c: 'Many linked',
        e: 'None found',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Failure Causes'],
        explanation: 'A failed software project usually has many interconnected causes. Studies counted 5 to 47 failure factors per project, and root cause analyses found far more.'
    },
    {
        setup: 'In a short outsourcing contract, the client\'s own managers will monitor your developers day to day.',
        question: 'Which contract type usually goes with client monitoring?',
        a: 'Firm price',
        b: 'Late penalties',
        c: 'Billed hours',
        e: 'Bonus pay',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Monitoring'],
        explanation: 'In 468 short-term software outsourcing contracts, contracts where the client monitors the developer staff were time-and-materials. Contracts where the vendor monitors the staff were fixed price. This describes contract choice, not outcome.'
    },
    {
        setup: 'Your client plans to ship every change that it tests in an online experiment.',
        question: 'How many tested Bing changes shipped to all users?',
        a: 'Nearly all',
        b: 'About two thirds',
        c: 'About a third',
        e: 'About a tenth',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Online Experiments'],
        explanation: 'At Bing, about one third (33.4 percent) of the code changes tested in online controlled experiments shipped to all users. This comes from one large, mature web service.'
    },
    {
        setup: 'You present a software as a service option to the IT executives of a client.',
        question: 'What do IT executives see as its biggest opportunity?',
        a: 'Faster features',
        b: 'Better security',
        c: 'Lower cost',
        e: 'More control',
        mmr: 100,
        tags: ['Build or Buy', 'SaaS Opportunities'],
        explanation: 'A survey of 349 IT executives at German firms found that cost advantages are the strongest perceived opportunity of software as a service. Security threats are the dominant perceived risk.'
    },
    {
        setup: 'Researchers studied what shapes MVP development in 13 Finnish startups.',
        question: 'What did MVP development depend on most?',
        a: 'Office location',
        b: 'Funding round',
        c: 'Founder skills',
        e: 'Market size',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Founder Skills'],
        explanation: 'MVP development in software startups depended most on the founders\' experience and technical skills. The evidence comes from 13 Finnish startups and from founder interviews.'
    },
    {
        setup: 'A teammate says IT projects get abandoned mainly because of bad code.',
        question: 'What ranks among top reasons for abandonment?',
        a: 'Bad code',
        b: 'Slow servers',
        c: 'Absent leadership',
        e: 'Old tools',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Abandonment Reasons'],
        explanation: 'Lack of top management involvement and other organizational factors rank among the most reported reasons that IT projects are abandoned or fail. Technical reasons rank lower.'
    },
    {
        setup: 'A client cannot estimate the costs of the work in advance.',
        question: 'Which contract type do IT services firms prefer then?',
        a: 'Firm bid',
        b: 'Shared gains',
        c: 'Hourly charging',
        e: 'Penalty clauses',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Contract Choice'],
        explanation: 'In 394 IT services contracts, firms preferred time-and-materials when costs were hard to estimate in advance. Costly quality measurement and a prior on-site relationship pointed the same way. This describes contract choice, not outcome.'
    },
    {
        setup: 'A client says that involving users during the build always makes the system succeed.',
        question: 'How large is the participation benefit in meta-analyses?',
        a: 'Very large',
        b: 'Zero',
        c: 'Modest',
        e: 'Negative',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'User Participation'],
        explanation: 'Meta-analyses found that user participation is minimally to moderately beneficial, with stronger effects on attitudes and behavior than on productivity. Participation was necessary but not sufficient for success.'
    },
    {
        setup: 'A client weighs a move to cloud ERP. The board asks what usually worries firms in this decision.',
        question: 'Which concern is common in cloud ERP adoption decisions?',
        a: 'Office space',
        b: 'Staff morale',
        c: 'Vendor lock-in',
        e: 'Brand image',
        mmr: 100,
        tags: ['Build or Buy', 'Vendor Lock-in'],
        explanation: 'A systematic review and two surveys found that fear of vendor lock-in is one of the most common factors in the decision to adopt cloud ERP and other cloud services.'
    },
    {
        setup: 'A client wants to turn hackathon projects into products. Researchers tracked 11,889 student hackathon repositories.',
        question: 'What share stayed active after six months?',
        a: 'About 50%',
        b: 'About 30%',
        c: 'About 7%',
        e: 'About 90%',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Hackathon Survival'],
        explanation: 'Only about 7 percent of US student hackathon projects showed any repository activity six months after the event. The sample covers projects from 2018 and 2019 that had GitHub repositories.'
    },
    {
        setup: 'Your project changed scope and slipped two weeks. A colleague calls it a failure.',
        question: 'How do such changes affect perceived success?',
        a: 'Major harm',
        b: 'Certain failure',
        c: 'Little effect',
        e: 'Total loss',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Scope Changes'],
        explanation: 'Most IS projects end with some change in scope, schedule or cost. In a survey of 472 projects, these changes did not significantly affect perceived success.'
    },
    {
        setup: 'A client compares three offshore vendors for a new build.',
        question: 'Which item do clients rank as a key selection factor?',
        a: 'Office size',
        b: 'Website design',
        c: 'Skilled people',
        e: 'Founder age',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Vendor Selection'],
        explanation: 'A review of 20 years of offshore outsourcing studies found that clients rank cost saving, skilled people, infrastructure, quality, relationship management and track record as key selection factors. Office size and website design are not on that list.'
    },
    {
        setup: 'A client says that more features always make users happier.',
        question: 'Which quality did consumers weigh more after use?',
        a: 'Feature count',
        b: 'Low price',
        c: 'Easy use',
        e: 'Brand name',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Feature Fatigue'],
        explanation: 'Consumer studies found that people weigh capability before use and usability after use. So they choose products with too many features that do not maximize satisfaction. The studies cover consumer products, not contracted software.'
    },
    {
        setup: 'A client asks you to modify their ERP package heavily so it matches every current process.',
        question: 'What happens to ERP support effort after go-live?',
        a: 'It drops',
        b: 'It vanishes',
        c: 'It rises',
        e: 'It holds',
        mmr: 100,
        tags: ['Build or Buy', 'ERP Customization'],
        explanation: 'A study of support calls at one ERP provider found that more customization goes with more support and maintenance effort after go-live. Case studies agree. Only that one study measured the effect statistically.'
    },
    {
        setup: 'Researchers followed the code written at 22,183 hackathon projects.',
        question: 'How much hackathon code was later reused elsewhere?',
        a: 'About 1%',
        b: 'About 90%',
        c: 'About 33%',
        e: 'About 70%',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Hackathon Reuse'],
        explanation: 'About a third of the code created at a hackathon was later reused in other projects. The projects were tracked through World of Code, with participant surveys.'
    },
    {
        setup: 'A teammate says any deadline pressure lowers developer productivity.',
        question: 'What does small time pressure usually do to efficiency?',
        a: 'Lowers it',
        b: 'Halts it',
        c: 'Raises it',
        e: 'Halves it',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Time Pressure'],
        explanation: 'Most empirical studies find that small to moderate time pressure increases development efficiency. The evidence covers well-structured tasks and does not extend to extreme pressure.'
    },
    {
        setup: 'A client plans an open online reverse auction, where suppliers bid prices down live, for a supply contract.',
        question: 'How do suppliers tend to view that buyer afterward?',
        a: 'More trusting',
        b: 'More loyal',
        c: 'More suspicious',
        e: 'Unchanged',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Reverse Auctions'],
        explanation: 'Online reverse auctions raise supplier suspicions that the buyer acts opportunistically, most in open-bid formats and after large price drops. The evidence comes from industrial sourcing, not software services.'
    },
    {
        setup: 'A sponsor fears that any change in scope, schedule or cost is rare and marks failure.',
        question: 'How many surveyed projects finished without such changes?',
        a: 'Nearly all',
        b: 'Most',
        c: 'Few projects',
        e: 'Exactly half',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Project Changes'],
        explanation: 'An international survey of 472 information systems projects found that changes in scope, schedule or cost are frequent, and only a minority end without them. The changes did not significantly affect perceived success.'
    },
    {
        setup: 'A client asks whether teams really swap out libraries once a project is live.',
        question: 'What share of Java projects removed a library?',
        a: 'About 1%',
        b: 'About 5%',
        c: 'About 40%',
        e: 'About 95%',
        mmr: 100,
        tags: ['Build or Buy', 'Library Migration'],
        explanation: 'In 19,652 Java projects, 41 percent removed at least one library, and 8 to 25 percent replaced one with another. Library migration is common, mostly in logging, JSON, testing and web-service libraries.'
    },
    {
        setup: 'Your client\'s corporate hackathon produced a promising tool. Nobody owns it yet.',
        question: 'What must the organization commit for the tool to continue?',
        a: 'Publicity',
        b: 'Nothing',
        c: 'Resources',
        e: 'Branding',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Hackathon Follow-up'],
        explanation: 'A corporate hackathon project continued only when the organization committed resources, the team skills fit, and the project fit company operations. The evidence comes from case studies at a small number of companies.'
    },
    {
        setup: 'A client\'s business case forecasts large benefits from a new system.',
        question: 'How do benefit forecasts compare with results?',
        a: 'Usually understated',
        b: 'Usually accurate',
        c: 'Usually overstated',
        e: 'Usually ignored',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Benefit Forecasts'],
        explanation: 'Business cases for software projects overstate benefits, by about 26 to 70 percent across studies. The accuracy of benefit forecasts has not improved over time.'
    },
    {
        setup: 'A client plans to outsource IT. They compare only external bids with their current IT costs.',
        question: 'What raised the odds of reaching expected savings?',
        a: 'Fewer external bids',
        b: 'Longer contract terms',
        c: 'More internal bids',
        e: 'Only lowest bids',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Sourcing Bids'],
        explanation: 'In 61 IT sourcing decisions, organizations that invited both internal and external bids achieved their expected cost savings more often. The study covered US and UK organizations from 1991 to 1995.'
    },
    {
        setup: 'In a distributed project, developers sometimes accept changes in chat instead of through the change board.',
        question: 'How common were such informal changes in one case study?',
        a: 'Very rare',
        b: 'Fully blocked',
        c: 'Very common',
        e: 'Only urgent',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Informal Changes'],
        explanation: 'One exploratory case study in a globally distributed project found that informal requirements changes were pervasive and unavoidable. An informal change process ran in parallel with the formal one. The study did not measure cost or schedule effects.'
    },
    {
        setup: 'You ask a client team how they choose between candidate components for a new build.',
        question: 'Which attribute do practitioners rank most important?',
        a: 'Popularity',
        b: 'Documentation',
        c: 'Cost',
        e: 'Brand',
        mmr: 100,
        tags: ['Build or Buy', 'Selection Criteria'],
        explanation: 'Practitioners rank cost as the most important attribute when they select a component. Larger organizations with mature products were considerably more cost aware than smaller ones.'
    },
    {
        setup: 'Your team plans a spike, a short time-boxed investigation, before it estimates a client user story.',
        question: 'What main role did practitioners give spikes?',
        a: 'Team bonding',
        b: 'Code delivery',
        c: 'Risk management',
        e: 'Status reporting',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Spikes'],
        explanation: 'Agile practitioners reported that the main role of a spike is risk management. The investigation reveals the uncertainty in a user story. The evidence comes from one research group.'
    },
    {
        setup: 'A developer on your team knows the project is in trouble but stays silent.',
        question: 'What most shapes whether bad news gets reported?',
        a: 'Pay grade',
        b: 'Team size',
        c: 'Organizational climate',
        e: 'Office layout',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Bad News'],
        explanation: 'Experiments found that reporting bad news depends on the organizational climate, that is whether reporting is rewarded or punished. It also depends on whether the news can stay hidden.'
    },
    {
        setup: 'A client weighs a short IT outsourcing contract against a ten-year one.',
        question: 'Which contract length met expected savings more often?',
        a: 'Long-term',
        b: 'Open-ended',
        c: 'Short-term',
        e: 'No difference',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Contract Length'],
        explanation: 'In 61 IT sourcing decisions, short-term contracts achieved expected cost savings more often than long-term contracts. Detailed fee-for-service contracts also did better than less detailed ones. The data is from 1991 to 1995.'
    },
    {
        setup: 'Your client is very unsure what the new system must do.',
        question: 'How much does user participation matter in this case?',
        a: 'Less than usual',
        b: 'Not at all',
        c: 'More than usual',
        e: 'Only at launch',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Uncertainty'],
        explanation: 'Survey studies found that user participation contributes more to project outcomes when uncertainty is high than when it is low. The effects were on product performance and the requirements service.'
    },
    {
        setup: 'A client asks how other firms decide where a component comes from: built, bought, open source or outsourced.',
        question: 'What do most industrial sourcing decisions rest on?',
        a: 'Optimization models',
        b: 'Analyst rankings',
        c: 'Expert judgment',
        e: 'Cost formulas',
        mmr: 100,
        tags: ['Build or Buy', 'Sourcing Decisions'],
        explanation: 'A survey with 188 responses and 22 industrial cases found that component sourcing decisions rest mainly on expert judgment. The optimization methods that research proposes are rarely used.'
    },
    {
        setup: 'Your client\'s designers, developers and managers keep misunderstanding each other about a new feature.',
        question: 'What can a shared prototype help bridge?',
        a: 'Budget shortfalls',
        b: 'Legal disputes',
        c: 'Knowledge gaps',
        e: 'Time zone gaps',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Shared Understanding'],
        explanation: 'Prototypes act as boundary objects that bridge knowledge gaps between developers, designers, users, managers and external parties. The evidence comes from a few observed projects and startups.'
    },
    {
        setup: 'In public road paving auctions, bidders expect renegotiation. They price each item of the bid separately.',
        question: 'Which bid items get the higher markups?',
        a: 'Stable items',
        b: 'Every item',
        c: 'Changing items',
        e: 'Labor items',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Bid Skewing'],
        explanation: 'Bidders who expect renegotiation skew their itemized bids, with higher markups on items likely to change and lower markups on the rest. The evidence comes from US road construction auctions, not software.'
    },
    {
        setup: 'The client staff knows nothing about the technologies of your outsourced project.',
        question: 'What tends to happen to requirements stability then?',
        a: 'It rises',
        b: 'No change',
        c: 'It falls',
        e: 'It freezes',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Client Knowledge'],
        explanation: 'A survey of 205 US managers found that requirements are more stable when the client knows the technologies of an outsourced project. A client without that knowledge goes with less stable requirements.'
    },
    {
        setup: 'A client moves to a multi-tenant cloud ERP, one codebase shared by many customers. They still want custom changes.',
        question: 'Where does customization move in multi-tenant software?',
        a: 'Vendor code',
        b: 'Private forks',
        c: 'Config settings',
        e: 'Database patches',
        mmr: 100,
        tags: ['Build or Buy', 'Cloud Customization'],
        explanation: 'With cloud and multi-tenant enterprise software, customers can no longer modify the vendor code. Customization moves to configuration, interfaces and integration.'
    },
    {
        setup: 'A client asks for evolutionary prototyping, where the prototype grows into the final system.',
        question: 'How does its control compare with a fixed spec?',
        a: 'Easier',
        b: 'Same',
        c: 'Harder',
        e: 'Irrelevant',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Evolutionary Prototyping'],
        explanation: 'Evolutionary prototyping projects were harder to control than projects that followed a fixed specification. All three supporting studies predate agile methods.'
    },
    {
        setup: 'Your client\'s purchasing team chooses between a flat monthly rate and pay-per-use for a support service.',
        question: 'Which plan do experienced purchasers tend to prefer?',
        a: 'Pay-per-use',
        b: 'Hybrid plan',
        c: 'Flat rate',
        e: 'No plan',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Price Plans'],
        explanation: 'Four experiments found that experienced purchasing professionals prefer flat-rate plans for business services, even when the flat rate costs more. The experiments did not cover software development contracts.'
    },
    {
        setup: 'A client team refuses any outside component. Their lead says code from elsewhere is never as good as their own.',
        question: 'What does the not-invented-here bias lower?',
        a: 'Code quality',
        b: 'Build speed',
        c: 'External reuse',
        e: 'Team size',
        mmr: 100,
        tags: ['Build or Buy', 'Not Invented Here'],
        explanation: 'Studies of 142 developers and of German software projects found that the not-invented-here bias lowers the intention to adopt existing components and the degree of external reuse. Both come from one research group.'
    },
    {
        setup: 'A client\'s pilot worked at one plant. The project lead says scaling it is just a technical step.',
        question: 'What mainly stops successful pilots from scaling?',
        a: 'Underpowered hardware',
        b: 'Slow network links',
        c: 'Organizational gaps',
        e: 'Outdated software',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Pilot Scaling'],
        explanation: 'A digital pilot that succeeds in one setting often fails to scale, mainly for organizational reasons such as unclear ownership and missing governance. Technical immaturity was not the main cause. The studies covered manufacturing, pharmaceutical and construction firms, not software projects.'
    },
    {
        setup: 'A client must choose between competitive tendering and direct negotiation for an IT maintenance contract.',
        question: 'What did tendering give compared with direct negotiation?',
        a: 'Lower prices',
        b: 'Faster award',
        c: 'Better performance',
        e: 'Fewer bidders',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Tendering'],
        explanation: 'In 48 IT support and maintenance contracts, competitive tendering did not give lower prices than direct negotiation, but it went with better performance. The sample is small.'
    },
    {
        setup: 'Your client asks why the code built for the last launch carries so much technical debt.',
        question: 'What is the most cited cause of technical debt?',
        a: 'Poor tool choices',
        b: 'Junior developers',
        c: 'Deadline pressure',
        e: 'Legacy languages',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Debt Causes'],
        explanation: 'Time pressure and deadlines are the most cited cause of technical debt. Much of that debt is taken on intentionally to meet a deadline. The evidence includes a survey of 653 practitioners in six countries.'
    },
    {
        setup: 'A startup client is unsure about A/B testing, which compares two versions of a product on live users.',
        question: 'What happened to startups that adopted A/B testing?',
        a: 'Performance fell',
        b: 'No change',
        c: 'Performance rose',
        e: 'They closed',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'A/B Testing'],
        explanation: 'Startups that adopted A/B testing improved their performance on average. The gain weakened or reversed when the customer base was small or unstable, the product was not modular, or customers differed widely.'
    },
];
exports.default = juniorQuestions;
