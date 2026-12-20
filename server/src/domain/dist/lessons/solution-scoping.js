"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz990Lessons = exports.goodEnoughForNow = exports.prototypeOrProductionBuild = exports.whatABoughtComponentCosts = exports.howTeamsPickComponents = exports.buyOrBuildTheEvidence = exports.cuttingScopeAndRankingRequirements = exports.pickingTheLowestBid = exports.whatMattersMoreThanContract = exports.fixedPriceAndOverrunRisk = exports.addingPeopleToLateProject = exports.whenRequirementsMove = exports.howFarItProjectsOverrun = exports.howOftenProjectsFail = void 0;
// The lessons of Solution Scoping, in one batch (QUIZ-990). The bank has no categories
// file, so the area has no groups, and the reading order is the order of `quiz990Lessons`.
// Claim -52 is unsupported and no lesson uses it.
exports.howOftenProjectsFail = {
    id: 'how-often-projects-fail',
    area: 'solution_scoping',
    title: 'How often projects fail',
    claimIds: ['solution_scoping-09', 'solution_scoping-12', 'solution_scoping-13', 'solution_scoping-08'],
    headings: {
        idea: 'Do Most Software Projects Fail?',
        show: 'Which Side Came Out Ahead',
        apply: 'Planning for Success',
        close: 'Boss fight',
    },
    idea: 'Suppose that a customer asks you how likely their software project is to fail. Someone in the room says that most software projects fail anyway. Do you nod, or do you ask where that idea came from? This lesson looks at how often software projects deliver, which projects succeed less often, and what practitioners name as the reasons for success.',
    show: {
        illustrative: false,
        alt: 'Independent surveys find that most software projects deliver, with a cancellation rate well below the rate in the CHAOS reports. Large IT projects succeed less often than medium-sized ones, in two studies. Practitioners and literature reviews rank non-technical factors, such as clear requirements and client involvement, above technical factors, as perceived success factors.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of one finding. Which side came out ahead?',
            bins: ['The first side came out ahead', 'The second side came out ahead'],
            // QUIZ-990. The recap after the findings, one card for each finding, in their order. The -12 card takes the form "B, against A" so that no bin is empty (QUIZ-771-2).
            cards: [
                { label: 'Share of projects that deliver: independent surveys, against the CHAOS reports', bin: 0, result: 'Independent surveys find that most projects deliver, and a cancellation rate well below the CHAOS rate.' },
                { label: 'Success: large IT projects, against medium-sized ones', bin: 1, result: 'Large IT projects succeed less often than medium-sized ones, in two studies.' },
                { label: 'Rank as a success factor: non-technical factors, against technical ones', bin: 0, result: 'Practitioners and literature reviews rank non-technical factors higher. These are perceived factors, not measured effects.' },
            ],
        },
    },
    // QUIZ-990. From the reader's own case (will it fail at all), to size, to the factors people name.
    findings: [
        {
            heading: 'Independent surveys against the CHAOS reports',
            text: 'How often does a software project deliver at all? Independent surveys find that most software projects deliver, and that the cancellation rate is well below the rate in the CHAOS reports. One source is a global web survey of IT departments in 2005 and 2007. Another covered 320 projects, of which 48 percent were successful and 7 percent failed. The overall failure rate is still high for an applied discipline, so most is not all.',
            claimId: 'solution_scoping-09',
            check: { statement: 'Independent surveys find a cancellation rate well below the rate in the CHAOS reports.', verdict: 'True' },
            badge: 'Two independent surveys of software projects',
            withMyth: true,
        },
        {
            heading: 'Large projects against medium-sized ones',
            text: 'Does the size of the project change the odds? Large IT projects succeed less often than medium-sized ones. One survey found that success falls as size rises. A study of military IT projects found that medium projects did better than both small and large ones.',
            claimId: 'solution_scoping-12',
            check: { statement: 'Large IT projects succeed more often than medium-sized ones.', verdict: 'False' },
            badge: 'Two studies, one of military IT',
        },
        {
            heading: 'Non-technical factors against technical ones',
            text: 'What do people who run projects name as the reasons for success? Practitioners and literature reviews rank non-technical factors above technical factors. These include clear requirements, client involvement, and realistic schedules and budgets. Across 43 articles, non-technical factors were 94 percent of the success factors named. These are perceived success factors, not measured effects.',
            claimId: 'solution_scoping-13',
            check: { statement: 'Literature reviews rank technical factors above clear requirements and client involvement.', verdict: 'False' },
            badge: 'Perceived factors, 43 articles in one review',
        },
    ],
    myth: {
        claimId: 'solution_scoping-08',
        heading: 'The myth of the 70 percent failure rate',
        text: 'The belief goes like this: about 70 percent of software projects fail, as the CHAOS reports show. We searched the research for this belief and found it contradicted. One article traces the belief to one source. Three sources find the CHAOS method biased toward failed projects, and its figures much higher than other surveys report.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer wants one large IT project that replaces all of their systems at once. A colleague tells them that most software projects fail anyway, so the plan puts its first weeks into the technology stack. What do you do?',
        hook: true,
        options: [
            {
                text: 'Tell the customer that most software projects fail, so a failure here is normal.',
                claimId: 'solution_scoping-09',
                feedback: 'The finding "Independent surveys against the CHAOS reports" rules this out.',
            },
            {
                text: 'Keep the work as one large project, because size does not change the odds.',
                claimId: 'solution_scoping-12',
                feedback: 'The finding "Large projects against medium-sized ones" rules this out.',
            },
            {
                text: 'Put the first weeks into the technology stack, because technical factors come first.',
                claimId: 'solution_scoping-13',
                feedback: 'The finding "Non-technical factors against technical ones" rules this out.',
            },
            {
                text: 'Split the work into medium-sized projects, and settle clear requirements, client involvement and a realistic budget before the stack.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a cancelled project is a failed project, where the ledger holds only a commentary, not a measurement.',
        seeLessonId: 'how-far-it-projects-overrun',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howFarItProjectsOverrun = {
    id: 'how-far-it-projects-overrun',
    area: 'solution_scoping',
    title: 'How far IT projects overrun',
    claimIds: ['solution_scoping-01', 'solution_scoping-02', 'solution_scoping-10'],
    headings: {
        idea: 'Is There a Typical Overrun?',
        show: 'How Overruns Spread',
        apply: 'Planning the Reserve',
        close: 'Boss fight',
    },
    idea: 'Suppose that you scope a project for a customer, and they ask for a contingency budget. A common habit is to take a typical overrun and add a margin on top. That works if overruns cluster around a typical value. Do they? This lesson looks at how far IT projects overrun, and at one famous figure for the average.',
    show: {
        illustrative: false,
        alt: 'IT project cost overruns follow a power-law distribution across 5,392 projects: most overrun a little, and a fat tail overruns by extreme amounts. IT projects have a fatter cost-overrun tail than any of 22 other project types, in one research group across two papers. The 1994 CHAOS figure of a 189 percent average overrun is far higher than other surveys report, according to three independent critiques.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Evidence'],
            // QUIZ-990. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Most overruns against the extreme ones', 'A power law: most projects overrun a little, and a fat tail overruns by extreme amounts', '5,392 projects'],
                ['IT projects against 22 other project types', 'The fattest tail, and the only type whose tail parameter implies an unbounded mean', 'One research group, two papers'],
                ['The CHAOS average against other surveys', '189 percent, far higher than other surveys, from a sample probably biased toward failed projects', 'Three independent critiques'],
            ],
            claimIds: ['solution_scoping-01', 'solution_scoping-02', 'solution_scoping-10'],
        },
    },
    // QUIZ-990. From the reader's own case (the shape of overruns), to IT against other types, to the famous average.
    findings: [
        {
            heading: 'Most overruns against the extreme ones',
            text: 'How are overruns spread across projects? IT project cost overruns follow a power-law distribution. Most projects overrun a little, and a fat tail of projects overrun by extreme amounts. The finding comes from 5,392 projects. A plan that assumes a normal distribution of overruns underestimates the probability of a very large overrun.',
            claimId: 'solution_scoping-01',
            check: { statement: 'Across 5,392 IT projects, cost overruns followed a normal distribution around a typical value.', verdict: 'False' },
            badge: '5,392 IT projects',
        },
        {
            heading: 'IT projects against 22 other project types',
            text: 'Is an IT project like any other kind of project? IT projects have a fatter cost-overrun tail than any of 22 other project types. IT is also the only type whose tail parameter implies an unbounded mean. The finding comes from one research group across two papers. The authors name bespoke work and fast decisions as likely causes, which their data does not prove.',
            claimId: 'solution_scoping-02',
            check: { statement: 'In one research group\'s data, IT had a fatter overrun tail than 22 other project types.', verdict: 'True' },
            badge: 'One research group, two papers',
        },
        {
            heading: 'The CHAOS average against other surveys',
            text: 'What about the famous CHAOS figure? The 1994 CHAOS report gave an average cost overrun of 189 percent. That is far higher than other estimation surveys report, and its sample was probably biased toward failed projects. Three independent critiques agree on this. None of them supplies a replacement figure for all projects.',
            claimId: 'solution_scoping-10',
            check: { statement: 'Three independent critiques found the 1994 CHAOS overrun figure in line with other surveys.', verdict: 'False' },
            badge: 'Three independent critiques agree',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'IT projects against other project types: against how many other types did IT have the fatter cost-overrun tail?',
                min: 0, max: 50, low: 22, high: 22, unit: 'types', claimId: 'solution_scoping-02',
                reveal: 'IT had a fatter tail than any of 22 other project types, in one research group across two papers.',
            },
            {
                question: 'The 1994 CHAOS report: what average cost overrun, in percent, did it give?',
                min: 0, max: 300, low: 189, high: 189, unit: '%', claimId: 'solution_scoping-10',
                reveal: '189 percent, far higher than other estimation surveys report.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer asks for a contingency budget on a new IT project. Your draft takes the average overrun from the 1994 CHAOS report and assumes a normal distribution of overruns around it. It also reuses the reserve that the customer set on a construction job. What do you do?',
        hook: true,
        options: [
            {
                text: 'Assume that overruns follow a normal distribution around a typical value.',
                claimId: 'solution_scoping-01',
                feedback: 'The finding "Most overruns against the extreme ones" rules this out.',
            },
            {
                text: 'Reuse the reserve from the construction job, because projects of every type overrun alike.',
                claimId: 'solution_scoping-02',
                feedback: 'The finding "IT projects against 22 other project types" rules this out.',
            },
            {
                text: 'Use the CHAOS average as the expected overrun, because it is the famous figure.',
                claimId: 'solution_scoping-10',
                feedback: 'The finding "The CHAOS average against other surveys" rules this out.',
            },
            {
                text: 'Keep a reserve for the typical case, and agree with the customer in advance what happens if the project heads for an extreme overrun.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how an estimate is made inside a team, which the agile ledger grades.',
        seeLessonId: 'when-requirements-move',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whenRequirementsMove = {
    id: 'when-requirements-move',
    area: 'solution_scoping',
    title: 'When requirements move',
    claimIds: ['solution_scoping-03', 'solution_scoping-05', 'solution_scoping-04', 'solution_scoping-07', 'solution_scoping-06'],
    headings: {
        idea: 'What Does One More Change Cost?',
        show: 'What Moving Requirements Do',
        apply: 'Handling Change',
        close: 'Boss fight',
    },
    idea: 'Suppose that halfway through a project the customer asks for one more screen, then a change to a report, then a new rule for the data. Each request is small, and each one feels fair. What do changes like these do to a project, and does a late fix cost a fortune? This lesson looks at requirements that move, and at the cost of an issue found late.',
    show: {
        illustrative: false,
        alt: 'Requirements volatility significantly increases schedule and cost overrun, in survey-based studies. Scope creep factors are negatively associated with project success, in a survey of software SMEs. Client change requests correlate with defects, and late design changes relate to high-severity defects, in four e-commerce projects. Across 171 projects from 2006 to 2014, the effort to resolve an issue in a later phase was not consistently or substantially greater.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Evidence'],
            // QUIZ-990. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Volatile requirements against stable ones', 'Volatility significantly increases schedule overrun and cost overrun', 'Survey-based studies'],
                ['Scope creep factors against project success', 'Negatively associated with success', 'Survey of software SMEs'],
                ['Client change requests against defects', 'Change requests correlate with defects, and late design changes relate to high-severity defects', 'Four e-commerce projects, 30 releases'],
                ['A late fix against an early one', 'Not consistently or substantially more effort in a later phase', '171 projects, 2006 to 2014'],
            ],
            claimIds: ['solution_scoping-03', 'solution_scoping-05', 'solution_scoping-04', 'solution_scoping-07'],
        },
    },
    // QUIZ-990. From the reader's own case (schedule and budget), to project success, to defects, to the cost of a late fix.
    findings: [
        {
            heading: 'Volatile requirements against stable ones',
            text: 'What does a moving requirement do to the schedule and the budget? Requirements volatility significantly increases schedule overrun and cost overrun in software projects. The evidence is survey-based. Frequent communication between users and developers was associated with more stable requirements.',
            claimId: 'solution_scoping-03',
            check: { statement: 'In survey studies, requirements volatility significantly increased schedule and cost overrun.', verdict: 'True' },
            badge: 'Survey-based studies',
        },
        {
            heading: 'Scope creep factors against project success',
            text: 'Does the creep matter if each addition is small? The factors that cause scope creep are negatively associated with software project success. The study surveyed software SMEs and used structural equation modelling, after a literature review and expert interviews. It measured an association, so it does not say what one addition costs.',
            claimId: 'solution_scoping-05',
            check: { statement: 'In a survey of software SMEs, scope creep factors were positively associated with success.', verdict: 'False' },
            badge: 'Survey of software SMEs',
        },
        {
            heading: 'Client change requests against defects',
            text: 'What happens to quality when the client asks for changes? Change requests that the client starts correlate with software defects. Design changes made during coding, testing or after release relate to high-severity defects. The study covered four e-commerce projects with 30 releases, and it reports a relation, not a cause.',
            claimId: 'solution_scoping-04',
            check: { statement: 'In four e-commerce projects, late design changes related to high-severity defects.', verdict: 'True' },
            badge: 'Four e-commerce projects, 30 releases',
        },
        {
            heading: 'A late fix against an early one',
            text: 'So does an issue found late always cost far more to resolve? Across 171 projects from 2006 to 2014, the effort to resolve an issue in a later phase was not consistently or substantially greater than the effort soon after the issue was introduced. The authors say that the effect can still occur in some kinds of project. It is not a constant across all projects.',
            claimId: 'solution_scoping-07',
            check: { statement: 'Across 171 projects, late issues consistently took far more effort to resolve.', verdict: 'False' },
            badge: '171 projects, 2006 to 2014',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'solution_scoping-06',
        heading: 'The myth of the 100 times fix',
        text: 'The belief goes like this: a requirement or design issue that is found late costs about 100 times more to fix than the same issue found early. One source records it as a common belief. We searched the research for this belief and found it contradicted. The largest test, 171 projects, found no consistent delayed-issue effect.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'The largest test of the delayed-issue effect: how many projects did it cover?',
                min: 0, max: 500, low: 171, high: 171, unit: 'projects', claimId: 'solution_scoping-07',
                reveal: '171 projects, from 2006 to 2014.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your customer sends small change requests every week. Your plan lets them in with no change process, and it puts a client design change into the release during the test phase. A colleague wants to refuse every change after the design phase instead. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the changes in with no change process, because they do not move the schedule or the budget.',
                claimId: 'solution_scoping-03',
                feedback: 'The finding "Volatile requirements against stable ones" rules this out.',
            },
            {
                text: 'Treat scope creep as harmless, because each addition is small.',
                claimId: 'solution_scoping-05',
                feedback: 'The finding "Scope creep factors against project success" rules this out.',
            },
            {
                text: 'Put the design change into the release during testing with no extra checks.',
                claimId: 'solution_scoping-04',
                feedback: 'The finding "Client change requests against defects" rules this out.',
            },
            {
                text: 'Refuse every change after the design phase, because a late fix always costs far more.',
                claimId: 'solution_scoping-07',
                feedback: 'The finding "A late fix against an early one" rules this out.',
            },
            {
                text: 'Run each change through a change process with its cost and schedule, talk with the users often, and check late design changes with extra care.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to elicit requirements, which the customer discovery ledger grades.',
        seeLessonId: 'adding-people-to-a-late-project',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.addingPeopleToLateProject = {
    id: 'adding-people-to-a-late-project',
    area: 'solution_scoping',
    title: 'Adding people to a late project',
    claimIds: ['solution_scoping-55', 'solution_scoping-54'],
    headings: {
        idea: 'Will More Hands Help?',
        show: 'When Added Staff Delay a Project',
        apply: 'Deciding on More People',
        close: 'What This Lesson Leaves Out',
    },
    idea: 'Suppose that your project is late, and the customer offers to pay for three more developers. Some say that this always makes a late project later. Others say that more hands finish the work sooner. Which is it, and what does it cost? This lesson looks at what the research says about added staff.',
    show: {
        illustrative: false,
        alt: 'A flow from simulation studies: added staff always raise project cost. They delay a late project only when they are added after a certain point in time and when tasks have sequential constraints. Otherwise the added staff do not delay it.',
        graphic: {
            kind: 'flow',
            nodes: [
                { id: 'add', label: 'Add staff to a late project' },
                { id: 'cost', label: 'Cost rises, always' },
                { id: 'when', label: 'Added after a certain point?' },
                { id: 'seq', label: 'Tasks have sequential constraints?' },
                { id: 'none', label: 'No delay from the added staff' },
                { id: 'delay', label: 'The project is delayed' },
            ],
            edges: [
                { from: 'add', to: 'cost' },
                { from: 'cost', to: 'when' },
                { from: 'when', to: 'none', label: 'No' },
                { from: 'when', to: 'seq', label: 'Yes' },
                { from: 'seq', to: 'none', label: 'No' },
                { from: 'seq', to: 'delay', label: 'Yes' },
            ],
            highlight: 'delay',
        },
    },
    findings: [
        {
            heading: 'Staff added early against staff added late',
            text: 'Do added people delay a late project? Added staff always raise project cost. But they delay a late project only when they are added after a certain point in time, and when tasks have sequential constraints. This comes from simulation studies, not from observations of real projects.',
            claimId: 'solution_scoping-55',
            check: { statement: 'In simulation studies, added staff delayed a late project only after a certain point, with sequential tasks.', verdict: 'True' },
            badge: 'Simulation studies, not real projects',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'solution_scoping-54',
        heading: 'The myth of the late project that always gets later',
        text: 'The belief goes like this: adding people to a late software project always makes it later. We searched the research for this belief and found it contradicted. Simulations find that the effect depends on when people are added and on task constraints. One paper finds very few empirical studies of the law.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Two late projects each added three developers in the same month. Project A slipped further, and project B finished on its new date. Find the explanation that the clues leave standing.',
        illustrative: true,
        clues: [
            { label: 'The people', text: 'Both projects added developers with the same experience, from the same pool.' },
            { label: 'Project A', text: 'Project A added its people two weeks before the deadline, and its remaining tasks had to run one after another.' },
            { label: 'Project B', text: 'Project B added its people early in the late phase, and its remaining tasks could run side by side.' },
            {
                label: 'The simulations', claimId: 'solution_scoping-55',
                text: 'In simulation studies, added staff delay a late project only when they are added after a certain point in time and when tasks have sequential constraints.',
            },
        ],
        suspects: ['Adding people always makes a late project later', 'The new people on project A had less experience', 'Project A added people late, to tasks that had to run in sequence'],
        culprit: 2,
        solution: 'Project A added people late, to tasks that had to run in sequence. Project B added the same number and did not slip, which rules out the idea that adding people always delays. Both projects drew on the same pool, which rules out experience. In simulation studies, added staff delay a late project only when they come after a certain point and tasks have sequential constraints.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your project is late, four months remain, and most of the remaining tasks can run side by side. The customer offers to pay for three more developers now. What do you do?',
        hook: true,
        options: [
            {
                text: 'Add the developers, and keep the budget as it is, because more hands cost nothing extra.',
                claimId: 'solution_scoping-55',
                feedback: 'The finding "Staff added early against staff added late" rules this out.',
            },
            {
                text: 'Refuse, because added people always make a late project later.',
                claimId: 'solution_scoping-55',
                feedback: 'The finding "Staff added early against staff added late" rules this out.',
            },
            {
                text: 'Add the developers now, while the remaining tasks can run side by side, and budget for the added cost.',
                feedback: 'This answers the finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    close: 'Added people always cost more, and in simulations they delay a late project only past a certain point and with sequential tasks. The evidence is simulations, so treat the condition as a guide, not a measured rule. This lesson does not cover whether larger teams produce less output per developer, where the evidence is contested.',
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.fixedPriceAndOverrunRisk = {
    id: 'fixed-price-and-the-overrun-risk',
    area: 'solution_scoping',
    title: 'Fixed price and the overrun risk',
    claimIds: ['solution_scoping-17', 'solution_scoping-19', 'solution_scoping-22', 'solution_scoping-16'],
    headings: {
        idea: 'Who Does a Fixed Price Protect?',
        show: 'Which Side Came Out Ahead',
        apply: 'Choosing the Contract',
        close: 'Boss fight',
    },
    idea: 'Suppose that a customer wants a fixed price, so that every overrun lands on you as the provider. To the customer it sounds safe, and to you it sounds like a bet. Who does that contract really protect? This lesson looks at how the type of contract and the share of the risk relate to project outcomes.',
    show: {
        illustrative: false,
        alt: 'When more of the overrun risk sits on the provider, projects are less successful, in one study of 24 professionals. Contracts whose type matches the transaction, such as time-and-materials when requirements are uncertain, are less likely to overrun budget. In a randomized field experiment with 16 small projects, freelancers paid by the hour delivered at lower cost than freelancers on fixed price.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of one finding. Which side came out ahead?',
            bins: ['The first side came out ahead', 'The second side came out ahead'],
            // QUIZ-990. The recap after the findings, one card for each finding, in their order.
            cards: [
                { label: 'Project success: more overrun risk on the provider, against less', bin: 1, result: 'Projects were less successful when more of the overrun risk sat on the provider, in one study of 24 professionals.' },
                { label: 'Budget: a contract type that matches the transaction, against one that does not', bin: 0, result: 'Matched contracts were less likely to overrun budget, in application service provider contracts.' },
                { label: 'Cost: freelancers paid by the hour, against freelancers on fixed price', bin: 0, result: 'Hourly pay delivered at lower cost, with no better process or product, in 16 small projects.' },
            ],
        },
    },
    // QUIZ-990. From the reader's own case (who carries the risk), to the fit of the type, to an experiment on pay.
    findings: [
        {
            heading: 'More overrun risk on the provider against less',
            text: 'What happens when the contract pushes more of the overrun risk onto the provider? Projects are less successful, the provider focuses less on client benefit, and the client spends more effort on administration. In one study, 24 professionals compared target-price contracts with and without a cap on risk sharing.',
            claimId: 'solution_scoping-17',
            check: { statement: 'When more overrun risk sat on the provider, projects were more successful.', verdict: 'False' },
            badge: '24 professionals, target-price contracts',
            withMyth: true,
        },
        {
            heading: 'A matched contract type against a mismatched one',
            text: 'Is one contract type right for every project? Contracts whose type matches the transaction are less likely to overrun budget than contracts that do not match. One match is time-and-materials when requirements are uncertain. The evidence comes from application service provider contracts.',
            claimId: 'solution_scoping-19',
            check: { statement: 'Contracts matched to the transaction were less likely to overrun budget than mismatched ones.', verdict: 'True' },
            badge: 'Application service provider contracts',
        },
        {
            heading: 'Hourly pay against fixed price, in a field experiment',
            text: 'What if you pay by the hour instead? In a randomized field experiment, freelancers paid by the hour delivered at lower cost than freelancers on fixed price, with no better process or product. The experiment covered 16 small projects. A two-hour work-sample test did not predict project performance.',
            claimId: 'solution_scoping-22',
            check: { statement: 'In a field experiment, hourly freelancers delivered at higher cost than fixed-price ones.', verdict: 'False' },
            badge: 'Randomized experiment, 16 small projects',
        },
    ],
    myth: {
        claimId: 'solution_scoping-16',
        heading: 'The myth of the safe fixed price',
        text: 'The belief goes like this: a fixed-price contract protects the client, because the provider carries the cost risk. We searched the research for this belief and found it contradicted. One source relates fixed price to a higher failure risk. Another relates more provider risk to less successful projects.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer wants a fixed price for a project whose requirements are still uncertain, with every overrun on you as the provider. They say that fixed price is the cheap and safe option. What do you do?',
        hook: true,
        options: [
            {
                text: 'Accept all of the overrun risk, because that protects the customer.',
                claimId: 'solution_scoping-17',
                feedback: 'The finding "More overrun risk on the provider against less" rules this out.',
            },
            {
                text: 'Agree to a fixed price now, even though the requirements are uncertain.',
                claimId: 'solution_scoping-19',
                feedback: 'The finding "A matched contract type against a mismatched one" rules this out.',
            },
            {
                text: 'Tell the customer that a fixed price is sure to cost them less than hourly pay.',
                claimId: 'solution_scoping-22',
                feedback: 'The finding "Hourly pay against fixed price, in a field experiment" rules this out.',
            },
            {
                text: 'Propose time-and-materials while the requirements are uncertain, or share the overrun risk with a cap, and explain why to the customer.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a fixed price as such carries a higher failure risk than time-and-materials, where the evidence is contested.',
        seeLessonId: 'what-matters-more-than-the-contract',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatMattersMoreThanContract = {
    id: 'what-matters-more-than-the-contract',
    area: 'solution_scoping',
    title: 'What matters more than the contract',
    claimIds: ['solution_scoping-15', 'solution_scoping-43', 'solution_scoping-44', 'solution_scoping-45'],
    headings: {
        idea: 'Is the Contract the Big Decision?',
        show: 'Which Side Came Out Ahead',
        apply: 'Running the Project Together',
        close: 'Boss fight',
    },
    idea: 'Suppose that you and a customer spend a month on the contract, then meet again at delivery. The contract type felt like the big decision. Is it? This lesson looks at what the client and the provider do during the project, and how that relates to the outcome.',
    show: {
        illustrative: false,
        alt: 'In Norwegian public-sector projects, provider selection, client participation, agile practices and benefit management explained the difference in outcome between contract types. Flexible scope and frequent delivery raised the success rate in 35 Norwegian public-sector projects. Information exchange and joint work reduced cost overruns in outsourced projects. Client knowledge of the technologies related to more stable requirements.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of one finding. Which side came out ahead?',
            bins: ['The first side came out ahead', 'The second side came out ahead'],
            // QUIZ-990. The recap after the findings, one card for each finding, in their order. The -43 card takes the form "B, against A" so that no bin is empty (QUIZ-771-2).
            cards: [
                { label: 'Explaining the outcome: how the project is run, against the contract type alone', bin: 0, result: 'Provider selection, client participation, agile practices and benefit management explained the difference, in Norwegian public-sector projects.' },
                { label: 'Success rate: fixed scope with rare delivery, against flexible scope with frequent delivery', bin: 1, result: 'Flexible scope and frequent delivery raised the success rate, in 35 Norwegian public-sector projects.' },
                { label: 'Cost overruns avoided: joint problem solving and decisions, against working apart', bin: 0, result: 'Information exchange and joint work reduced cost overruns, in 155 offshore projects.' },
                { label: 'Requirement stability: a client who knows the technologies, against one who does not', bin: 0, result: 'Client knowledge related to more stable requirements, in a survey of 205 US managers.' },
            ],
        },
    },
    // QUIZ-990. From the reader's own case (the contract), to scope and delivery, to joint work, to what the client knows.
    findings: [
        {
            heading: 'The contract type alone against how the project is run',
            text: 'Does the contract type decide how a project ends? In Norwegian public-sector projects, the difference in outcome between contract types was explained by how the provider was selected, how the client took part, the use of agile practices and benefit management. The contract type alone did not explain it. The projects came from one study in the Norwegian public sector.',
            claimId: 'solution_scoping-15',
            check: { statement: 'In Norwegian public-sector projects, the contract type alone explained the difference in outcome.', verdict: 'False' },
            badge: 'Norwegian public-sector projects',
        },
        {
            heading: 'Flexible scope against fixed scope',
            text: 'Should the scope be fixed at the start? Flexible scope and frequent delivery raised the success rate of contracted public-sector software projects. The study covered 35 Norwegian public-sector projects. A second source names agile practices as part of the difference between contract types.',
            claimId: 'solution_scoping-43',
            check: { statement: 'In 35 public-sector projects, flexible scope and frequent delivery raised the success rate.', verdict: 'True' },
            badge: '35 Norwegian public-sector projects',
        },
        {
            heading: 'Joint work against working apart, in outsourced projects',
            text: 'How much should the client and the provider work together? In outsourced projects, information exchange, joint problem solving and joint decision making between client and provider reduce cost overruns and raise success. One source studied 155 offshore projects. Another studied 60 outsourced projects, and there continuous analysis had a negative effect. So not every practice in that study helped.',
            claimId: 'solution_scoping-44',
            check: { statement: 'In 155 offshore projects, joint problem solving with the provider raised cost overruns.', verdict: 'False' },
            badge: '155 offshore and 60 outsourced projects',
        },
        {
            heading: 'A client who knows the technology against one who does not',
            text: 'Does it matter what the client knows? When the client knows the technologies of an outsourced project, requirements are more stable. Stable requirements, in turn, improve client satisfaction and time performance. The study surveyed 205 US managers of outsourced IT projects.',
            claimId: 'solution_scoping-45',
            check: { statement: 'Client knowledge of the technologies related to more stable requirements, in a survey of 205 US managers.', verdict: 'True' },
            badge: '205 US managers of outsourced projects',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'You agree a contract with a customer for an outsourced build. The plan fixes the full scope now, delivers once at the end, and has the customer hand over the requirements and wait. The customer says that the contract type is the decision that matters. What do you do?',
        hook: true,
        options: [
            {
                text: 'Agree that the contract type decides the outcome, and put the effort there.',
                claimId: 'solution_scoping-15',
                feedback: 'The finding "The contract type alone against how the project is run" rules this out.',
            },
            {
                text: 'Fix the full scope now and deliver once at the end.',
                claimId: 'solution_scoping-43',
                feedback: 'The finding "Flexible scope against fixed scope" rules this out.',
            },
            {
                text: 'Have the customer hand over the requirements and wait for delivery.',
                claimId: 'solution_scoping-44',
                feedback: 'The finding "Joint work against working apart, in outsourced projects" rules this out.',
            },
            {
                text: 'Tell the customer that they do not need to know the technologies.',
                claimId: 'solution_scoping-45',
                feedback: 'The finding "A client who knows the technology against one who does not" rules this out.',
            },
            {
                text: 'Keep the scope flexible with frequent deliveries, share information and decisions with the customer, and help the customer learn the technologies.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a client picks among the bids, which the next lesson covers.',
        seeLessonId: 'picking-the-lowest-bid',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.pickingTheLowestBid = {
    id: 'picking-the-lowest-bid',
    area: 'solution_scoping',
    title: 'Picking the lowest bid',
    claimIds: ['solution_scoping-23', 'solution_scoping-24', 'solution_scoping-25', 'solution_scoping-27'],
    headings: {
        idea: 'Is the Cheapest Bid the Best Deal?',
        show: 'What a Low Price Selects',
        apply: 'Running the Tender',
        close: 'Boss fight',
    },
    idea: 'Suppose that a customer runs a tender for the build, and five providers bid. One bid is far below the rest. Saving money on day one is attractive, and the low bidder sounds confident. Is the cheapest bid the best deal? This lesson looks at what a low bid tends to select, and at how an early price shapes a later bid.',
    show: {
        illustrative: false,
        alt: 'Selecting the lowest bidder tends to select the most over-optimistic provider and raises the risk of failure, across four kinds of evidence. In 785,326 small marketplace projects, a bid 25 percent below the average raised the failure frequency by 9 percent at the same provider skill. Companies that gave an early price from a brief description later bid about 70 percent higher on the full specification, in one bidding round with 35 companies.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Evidence'],
            // QUIZ-990. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The lowest bidder against the other bidders', 'Tends to be the most over-optimistic provider, and raises the risk of failure', 'Four sources, 5,434 public contracts in one'],
                ['A bid 25 percent below average against an average bid', 'Failure frequency up 9 percent at the same skill, and price-focused clients chose less skilled providers', '785,326 small marketplace projects'],
                ['An early price indication against none', 'About 70 percent higher bids on the full specification', 'One bidding round, 35 companies'],
            ],
            claimIds: ['solution_scoping-23', 'solution_scoping-24', 'solution_scoping-25'],
        },
    },
    // QUIZ-990. From the reader's own case (the lowest bid), to its size in a big sample, to the early price that shapes a bid.
    findings: [
        {
            heading: 'The lowest bidder against the other bidders',
            text: 'Who wins when the lowest bid wins? Selecting the lowest bidder tends to select the most over-optimistic provider and raises the risk that the project fails. The finding is consistent across a marketplace dataset, a real bidding round, a longitudinal outsourcing case and 5,434 public engineering contracts.',
            claimId: 'solution_scoping-23',
            check: { statement: 'Across four kinds of evidence, choosing the lowest bidder lowered the risk of failure.', verdict: 'False' },
            badge: 'Four sources, 5,434 contracts in one',
            withMyth: true,
        },
        {
            heading: 'A bid 25 percent below average against an average bid',
            text: 'How large is the effect in a big sample? In 785,326 small marketplace projects, choosing a bid 25 percent below the average bid raised the failure frequency by 9 percent at the same provider skill. Clients who stressed low price also chose less skilled providers. The projects were small-scale web marketplace work, not large contracts.',
            claimId: 'solution_scoping-24',
            check: { statement: 'In 785,326 marketplace projects, clients who stressed low price chose less skilled providers.', verdict: 'True' },
            badge: '785,326 small marketplace projects',
        },
        {
            heading: 'An early price indication against none',
            text: 'What happens if a client asks for a rough price before the full specification is ready? Companies that gave an early price indication from a brief, incomplete requirements description later bid about 70 percent higher on the full specification than companies that did not. The finding comes from one real bidding round with 35 companies.',
            claimId: 'solution_scoping-25',
            check: { statement: 'In one bidding round, companies that gave an early price later bid about 70 percent lower.', verdict: 'False' },
            badge: 'One bidding round, 35 companies',
        },
    ],
    myth: {
        claimId: 'solution_scoping-27',
        heading: 'The myth of the best-value low bid',
        text: 'The belief goes like this: the lowest bid gives the client the best value. We searched the research for this belief and found it contradicted. Two sources find that low-price selection raises failure risk. They find that it selects less skilled or more over-optimistic providers.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Small marketplace projects: a bid 25 percent below the average bid raised the failure frequency by how many percent?',
                min: 0, max: 50, low: 9, high: 9, unit: '%', claimId: 'solution_scoping-24',
                reveal: '9 percent, at the same provider skill, in 785,326 small marketplace projects.',
            },
            {
                question: 'Companies that gave an early price from a brief description: how much higher, in percent, did they later bid on the full specification?',
                min: 0, max: 150, low: 70, high: 70, unit: '%', claimId: 'solution_scoping-25',
                reveal: 'About 70 percent higher, in one real bidding round with 35 companies.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer runs a tender for a build. Before the specification is ready, they plan to ask each provider for a quick price from a short description. Then they plan to weigh price above all and pick the lowest final bid. What do you advise?',
        hook: true,
        options: [
            {
                text: 'Pick the lowest final bid, because it saves the most money.',
                claimId: 'solution_scoping-23',
                feedback: 'The finding "The lowest bidder against the other bidders" rules this out.',
            },
            {
                text: 'Weigh price above all, because the skill of the provider that you get stays the same.',
                claimId: 'solution_scoping-24',
                feedback: 'The finding "A bid 25 percent below average against an average bid" rules this out.',
            },
            {
                text: 'Ask each provider for a quick price from the short description first.',
                claimId: 'solution_scoping-25',
                feedback: 'The finding "An early price indication against none" rules this out.',
            },
            {
                text: 'Send the full specification before asking for any price, and weigh the realism of each plan and the skill of each provider beside the price.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the anchoring of one estimator inside a team, which the agile ledger grades.',
        seeLessonId: 'cutting-scope-and-ranking-requirements',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.cuttingScopeAndRankingRequirements = {
    id: 'cutting-scope-and-ranking-requirements',
    area: 'solution_scoping',
    title: 'Cutting scope and ranking requirements',
    claimIds: ['solution_scoping-26', 'solution_scoping-41', 'solution_scoping-42'],
    headings: {
        idea: 'What Stays When the Budget Shrinks?',
        show: 'Price, Technique and Timing',
        apply: 'Cutting the Scope',
        close: 'Boss fight',
    },
    idea: 'Suppose that the customer\'s budget does not cover every requirement on the list. Something has to go, so you need a reduced scope and a ranking of what stays. How you ask for prices and how you rank the list both shape the result. This lesson looks at the format of a bidding round, at ranking techniques, and at how ranking criteria shift.',
    show: {
        illustrative: false,
        alt: 'A bidding round that starts from the full specification and then asks for a reduced one produces winning prices about 40 percent lower than a round that starts from the reduced one, with 30 outsourcing companies. Most requirements prioritization techniques lack evaluation in real industrial settings, in two literature reviews. The criteria that decide whether a requirement is implemented change in importance through development, in 32,139 decisions in one project.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Evidence'],
            // QUIZ-990. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Full specification first against reduced specification first', 'Winning prices about 40 percent lower when the round starts from the full specification', '30 outsourcing companies, one project'],
                ['Techniques in papers against techniques tested in industry', 'Most lack evaluation in real industrial settings, and scalability is their main limit', 'Two literature reviews, 73 and 102 papers'],
                ['Criteria early against criteria late in development', 'The criteria change in importance as a requirement moves through development', '32,139 decisions in one project'],
            ],
            claimIds: ['solution_scoping-26', 'solution_scoping-41', 'solution_scoping-42'],
        },
    },
    // QUIZ-990. From the reader's own case (the price of a reduced scope), to the ranking technique, to the ranking over time.
    findings: [
        {
            heading: 'Full specification first against reduced specification first',
            text: 'Does the order in which a client shows the scope change the prices? A bidding round that starts from the full specification and then asks for a reduced one produces winning prices about 40 percent lower than a round that starts from the reduced one. The finding comes from 30 outsourcing companies in one project. The row measures the winning prices, not the outcome of the project.',
            claimId: 'solution_scoping-26',
            check: { statement: 'Starting a bidding round from the reduced specification produced the lower winning prices.', verdict: 'False' },
            badge: '30 outsourcing companies, one project',
        },
        {
            heading: 'Techniques in papers against techniques tested in industry',
            text: 'Which ranking technique has proof from real projects? Most proposed requirements prioritization techniques lack evaluation in real industrial settings. Scalability is their main limit. The finding comes from two literature reviews, of 73 and 102 papers.',
            claimId: 'solution_scoping-41',
            check: { statement: 'Two literature reviews found that most prioritization techniques were evaluated in real industrial settings.', verdict: 'False' },
            badge: 'Two literature reviews, 73 and 102 papers',
        },
        {
            heading: 'Criteria early against criteria late in development',
            text: 'Once you rank the list, does the ranking hold? The criteria that decide whether a requirement is implemented change in importance as the requirement moves through development. The finding comes from 32,139 prioritization decisions on 11,110 requirements. All of them came from one completed project.',
            claimId: 'solution_scoping-42',
            check: { statement: 'In one project, the criteria for implementing a requirement kept the same importance throughout development.', verdict: 'False' },
            badge: '32,139 decisions in one project',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A bidding round that starts from the full specification and then asks for a reduced one: how much lower, in percent, were its winning prices?',
                min: 0, max: 100, low: 40, high: 40, unit: '%', claimId: 'solution_scoping-26',
                reveal: 'About 40 percent lower than a round that starts from the reduced specification, with 30 outsourcing companies in one project.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer\'s budget covers only part of the requirements. Your plan asks providers to bid on the reduced specification first, and it ranks the list once with a technique from a paper. Then it keeps that ranking until delivery. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ask providers to bid on the reduced specification first, because the order makes no difference to the price.',
                claimId: 'solution_scoping-26',
                feedback: 'The finding "Full specification first against reduced specification first" rules this out.',
            },
            {
                text: 'Pick the technique from the paper, because research has tested it in industry.',
                claimId: 'solution_scoping-41',
                feedback: 'The finding "Techniques in papers against techniques tested in industry" rules this out.',
            },
            {
                text: 'Rank the list once at the start and keep that ranking until delivery.',
                claimId: 'solution_scoping-42',
                feedback: 'The finding "Criteria early against criteria late in development" rules this out.',
            },
            {
                text: 'Choose the order of the bidding round on purpose, use a ranking method that your list size can handle, and rank again as requirements move through development.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether the Analytic Hierarchy Process is the most accurate ranking technique, where the evidence is contested.',
        seeLessonId: 'buy-or-build-the-evidence',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.buyOrBuildTheEvidence = {
    id: 'buy-or-build-the-evidence',
    area: 'solution_scoping',
    title: 'Buy or build: the evidence',
    claimIds: ['solution_scoping-28', 'solution_scoping-29', 'solution_scoping-30'],
    headings: {
        idea: 'What Does the Research Say on Buy or Build?',
        show: 'Which Side Came Out Ahead',
        apply: 'Making the Sourcing Call',
        close: 'Boss fight',
    },
    idea: 'Suppose that the customer needs a feature, and you can build it, buy a commercial component, use open source or outsource it. Everyone in the meeting has an opinion. You would like to know what the research says. This lesson looks at the evidence on component origin, at how industry decides, and at how those decisions turn out.',
    show: {
        illustrative: false,
        alt: 'Research gives little evidence on how the component origin changes cost, time or quality, in a review of 24 primary studies. Component sourcing decisions in industry rest mainly on expert judgment, not on optimization methods. In 22 industrial cases, the final sourcing decision was perceived negatively in nine and positively in seven.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of one finding. Which side came out ahead, or does the evidence not say?',
            bins: ['The first side came out ahead', 'The second side came out ahead', 'The evidence does not say'],
            // QUIZ-990. The recap after the findings, one card for each finding, in their order. The -28 row states no direction, so it takes a bin of its own (QUIZ-758-1).
            cards: [
                { label: 'Cost, time or quality: in-house components, against bought, open-source or outsourced ones', bin: 2, result: 'Research gives little evidence either way, in a review of 24 primary studies.' },
                { label: 'What industry decisions rest on: optimization methods from research, against expert judgment', bin: 1, result: 'Decisions rest mainly on expert judgment, in 188 survey responses and 22 industrial cases.' },
                { label: 'Number of cases: negative views of the final decision, against positive views', bin: 0, result: 'In nine of 22 cases the decision was perceived negatively, and in seven positively, in a case survey.' },
            ],
        },
    },
    // QUIZ-990. From the reader's own case (which origin is best), to how industry decides, to how it looks afterwards.
    findings: [
        {
            heading: 'In-house against bought, open source or outsourced',
            text: 'Which origin gives the best cost, time or quality? Research gives little evidence on how the component origin changes cost, time or quality. The origins are in-house, commercial off-the-shelf, open source or outsourced. The finding comes from a literature review of 24 primary studies, and it is a statement about the evidence, not about the options.',
            claimId: 'solution_scoping-28',
            check: { statement: 'A review of 24 studies found that in-house components gave the best cost and quality.', verdict: 'False' },
            badge: 'Literature review of 24 primary studies',
        },
        {
            heading: 'Expert judgment against optimization methods',
            text: 'How does industry make the choice? Component sourcing decisions in industry rest mainly on expert judgment, not on the optimization methods that research proposes. One source has 188 survey responses. Another has 22 industrial cases.',
            claimId: 'solution_scoping-29',
            check: { statement: 'Industry sourcing decisions rest mainly on optimization methods from research.', verdict: 'False' },
            badge: '188 responses and 22 industrial cases',
        },
        {
            heading: 'Negative against positive views of the decision',
            text: 'How do those decisions look afterwards? In 22 industrial cases, the final component sourcing decision was perceived negatively in nine and positively in seven. The study was a case survey. It records how people perceived the decision, not a measured outcome.',
            claimId: 'solution_scoping-30',
            check: { statement: 'In 22 industrial cases, most final sourcing decisions were perceived positively.', verdict: 'False' },
            badge: 'Case survey of 22 industrial cases',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer asks you to choose between building a component and buying one. Your draft says that research shows which origin is cheaper, that you will run an optimization method as industry does, and that such decisions usually look good afterwards. What do you do?',
        hook: true,
        options: [
            {
                text: 'Tell the customer that research shows which origin is cheaper.',
                claimId: 'solution_scoping-28',
                feedback: 'The finding "In-house against bought, open source or outsourced" rules this out.',
            },
            {
                text: 'Run an optimization method from research, because that is how industry decides.',
                claimId: 'solution_scoping-29',
                feedback: 'The finding "Expert judgment against optimization methods" rules this out.',
            },
            {
                text: 'Reassure the customer that sourcing decisions usually look good afterwards.',
                claimId: 'solution_scoping-30',
                feedback: 'The finding "Negative against positive views of the decision" rules this out.',
            },
            {
                text: 'Say that the evidence does not settle the choice, write down the judgment and its reasons, and agree on a review of the decision after it ships.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover build or buy for software as a service, which the ledger does not reach yet.',
        seeLessonId: 'how-teams-pick-components',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howTeamsPickComponents = {
    id: 'how-teams-pick-components',
    area: 'solution_scoping',
    title: 'How teams pick components',
    claimIds: ['solution_scoping-31', 'solution_scoping-32', 'solution_scoping-33'],
    headings: {
        idea: 'How Did You Pick That Library?',
        show: 'How Components Get Picked',
        apply: 'Picking a Component',
        close: 'Boss fight',
    },
    idea: 'Suppose that you need a library to parse dates, and you have ten minutes. You search, find one with a good name, and add it. Is that how most teams do it, and does the choice stick? This lesson looks at how practitioners select components, and at how often projects replace them later.',
    show: {
        illustrative: false,
        alt: 'Practitioners rank cost as the most important attribute when they select a component, and some still treat in-house development as the only option. Developers select open-source components by first fit, not best fit, and seldom use normative selection methods. Library migration is common: 41 percent of 19,652 Java projects removed at least one library.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Evidence'],
            // QUIZ-990. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Cost against other component attributes', 'Cost ranks first, and some treat in-house development as the only option', 'Practitioners; larger organizations more cost aware'],
                ['First fit against best fit', 'First fit, ad hoc and situational, with normative methods seldom used', 'Interviews, surveys and five open-source projects'],
                ['Keeping a library against replacing it', '41 percent removed at least one library, and 8 to 25 percent replaced one', '19,652 Java projects, and three ecosystems'],
            ],
            claimIds: ['solution_scoping-31', 'solution_scoping-32', 'solution_scoping-33'],
        },
    },
    // QUIZ-990. From the reader's own case (what to weigh), to how the pick is made, to whether it stays.
    findings: [
        {
            heading: 'Cost against other component attributes',
            text: 'What do practitioners weigh first when they select a component? Practitioners rank cost as the most important attribute. Some still treat in-house development as the only option. Larger organizations with mature products were considerably more cost aware than smaller ones.',
            claimId: 'solution_scoping-31',
            check: { statement: 'Practitioners rank cost as the most important attribute when they select a component.', verdict: 'True' },
            badge: 'Practitioners; larger organizations more cost aware',
        },
        {
            heading: 'First fit against best fit',
            text: 'Do developers compare the options and pick the best one? Developers select open-source components by first fit, not best fit, in an ad hoc and situational way. They seldom use normative selection methods. The evidence spans interviews in 16 Norwegian companies, 16 interviews with 115 survey responses, 188 survey responses, and five open-source projects.',
            claimId: 'solution_scoping-32',
            check: { statement: 'Developers usually select open-source components with normative methods that compare all options.', verdict: 'False' },
            badge: 'Interviews, surveys and five open-source projects',
        },
        {
            heading: 'Keeping a library against replacing it',
            text: 'Once a library is in, does it stay? Library migration is common: 41 percent of 19,652 Java projects removed at least one library, and 8 to 25 percent replaced one with another. Migrations concentrate in logging, JSON, testing and web-service libraries, and they run mostly in one direction. A second study finds the same pattern in Java, JavaScript and Python.',
            claimId: 'solution_scoping-33',
            check: { statement: 'In 19,652 Java projects, 41 percent removed at least one library.', verdict: 'True' },
            badge: '19,652 Java projects, and three ecosystems',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Java projects and their libraries: what percent of 19,652 projects removed at least one library?',
                min: 0, max: 100, low: 41, high: 41, unit: '%', claimId: 'solution_scoping-33',
                reveal: '41 percent removed at least one library, and 8 to 25 percent replaced one with another.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team picks libraries for a customer build. The plan assumes that the team weighs every attribute equally, that it runs a formal selection method for each library, and that each library stays for the life of the project. What do you do?',
        hook: true,
        options: [
            {
                text: 'Assume that the team weighs every attribute equally.',
                claimId: 'solution_scoping-31',
                feedback: 'The finding "Cost against other component attributes" rules this out.',
            },
            {
                text: 'Assume that the team runs a formal selection method for each library.',
                claimId: 'solution_scoping-32',
                feedback: 'The finding "First fit against best fit" rules this out.',
            },
            {
                text: 'Assume that each library stays for the life of the project.',
                claimId: 'solution_scoping-33',
                feedback: 'The finding "Keeping a library against replacing it" rules this out.',
            },
            {
                text: 'Write down why the team picked each library, cost included, and plan for some libraries to be replaced later.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what a bought component does to quality and effort, which the next lesson covers.',
        seeLessonId: 'what-a-bought-component-costs',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatABoughtComponentCosts = {
    id: 'what-a-bought-component-costs',
    area: 'solution_scoping',
    title: 'What a bought component costs',
    claimIds: ['solution_scoping-34', 'solution_scoping-39', 'solution_scoping-36', 'solution_scoping-38', 'solution_scoping-37'],
    headings: {
        idea: 'Does It Really Plug In?',
        show: 'Quality, Reuse and Integration',
        apply: 'Estimating a Bought Component',
        close: 'Boss fight',
    },
    idea: 'Suppose that a vendor demo shows a component that does exactly what your customer needs. The plan says to buy it, plug it in, and move on. What does a bought or reused component really do to quality and effort? This lesson looks at off-the-shelf components, commercial against open source, and systematic reuse.',
    show: {
        illustrative: false,
        alt: 'Off-the-shelf components normally do not lower the quality of the whole system, in 133 projects. Systematic reuse relates to lower defect density and less correction effort in eleven industrial studies. The integration effort for off-the-shelf components is commonly underestimated. Projects with commercial components had more difficulty estimating selection effort and following requirement changes than projects with open-source components, in 115 projects.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Evidence'],
            // QUIZ-990. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Off-the-shelf components against system quality', 'Normally no lower quality of the whole system', '133 projects in three countries'],
                ['Systematic reuse against less reuse', 'Lower defect density and less effort to correct problems, productivity gains in only three studies', 'Eleven observational studies'],
                ['Integration effort as estimated against as it turned out', 'Commonly underestimated, and commercial products seldom fit without adaptation', '133 projects and a lessons-learned report'],
                ['Commercial components against open-source ones', 'More difficulty estimating selection effort and following customer requirement changes', '115 projects in three countries'],
            ],
            claimIds: ['solution_scoping-34', 'solution_scoping-39', 'solution_scoping-36', 'solution_scoping-38'],
        },
    },
    // QUIZ-990. From the reader's own case (quality), to reuse, to the hidden integration effort, to commercial against open source.
    findings: [
        {
            heading: 'Off-the-shelf components against system quality',
            text: 'Does a component from outside drag down the quality of your system? Off-the-shelf components normally do not lower the quality of the whole system. One source surveyed 133 projects in three countries. Another relates systematic reuse to lower defect density in industrial studies.',
            claimId: 'solution_scoping-34',
            check: { statement: 'In 133 projects, off-the-shelf components normally lowered the quality of the whole system.', verdict: 'False' },
            badge: '133 projects in three countries',
        },
        {
            heading: 'Systematic reuse against less reuse',
            text: 'What about reuse inside your own organization? Systematic software reuse relates to lower defect density and less effort to correct problems in industrial studies. The evidence is eleven observational studies, combined by vote counting. The productivity gains were found in only three of them.',
            claimId: 'solution_scoping-39',
            check: { statement: 'In eleven industrial studies, systematic reuse related to lower defect density.', verdict: 'True' },
            badge: 'Eleven observational studies, vote counting',
        },
        {
            heading: 'Integration effort as estimated against as it turned out',
            text: 'So where is the catch? The integration effort for off-the-shelf components is commonly underestimated. It was still a problem in a survey of 133 projects. Another source finds that commercial products seldom fit without adaptation.',
            claimId: 'solution_scoping-36',
            check: { statement: 'The integration effort for off-the-shelf components is commonly overestimated.', verdict: 'False' },
            badge: '133 projects and a lessons-learned report',
            withMyth: true,
        },
        {
            heading: 'Commercial components against open-source ones',
            text: 'Does it matter whether the component is commercial or open source? Projects that used commercial components had more difficulty estimating selection effort than projects that used open-source components. They also had more difficulty following customer requirement changes. The study covered 115 projects in Norway, Italy and Germany.',
            claimId: 'solution_scoping-38',
            check: { statement: 'In 115 projects, those with commercial components had more difficulty following requirement changes than open-source ones.', verdict: 'True' },
            badge: '115 projects in three countries',
        },
    ],
    myth: {
        claimId: 'solution_scoping-37',
        heading: 'The myth of the plug-in component',
        text: 'The belief goes like this: a bought component plugs in, so buying removes the integration work. We searched the research for this belief and found it contradicted. One report describes a case that grew from two people for six months to five people for two years. Two other sources contradict the belief as well.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A team bought a commercial component for a customer build and estimated two weeks to integrate it. Four months later the work is not done, and every customer change request takes far longer than planned. Find the explanation that the clues leave standing.',
        illustrative: true,
        clues: [
            { label: 'The defect count', text: 'The defect count of the system is no higher than it was before the component went in.' },
            { label: 'The team', text: 'The same team integrated an open-source library of the same size last year, on time.' },
            {
                label: 'The integration evidence', claimId: 'solution_scoping-36',
                text: 'The integration effort for off-the-shelf components is commonly underestimated, in a survey of 133 projects, and commercial products seldom fit without adaptation.',
            },
            {
                label: 'Commercial against open source', claimId: 'solution_scoping-38',
                text: 'In 115 projects, those that used commercial components had more difficulty following customer requirement changes than those that used open-source components.',
            },
        ],
        suspects: ['The component lowered the quality of the system', 'The team lacked the skill to integrate a component', 'The estimate missed the integration effort that commercial components commonly need'],
        culprit: 2,
        solution: 'The estimate missed the integration effort that commercial components commonly need. The defect count did not rise, which rules out a loss of quality. The same team integrated an open-source library on time, which rules out skill. The integration effort for off-the-shelf components is commonly underestimated, and projects with commercial components had more difficulty following requirement changes.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer wants a commercial component at the core of the build. Your estimate gives the integration a few days, because the component plugs in. A colleague wants to avoid bought components and in-house reuse altogether, because they lower quality. What do you do?',
        hook: true,
        options: [
            {
                text: 'Avoid off-the-shelf components, because they lower the quality of the system.',
                claimId: 'solution_scoping-34',
                feedback: 'The finding "Off-the-shelf components against system quality" rules this out.',
            },
            {
                text: 'Skip systematic reuse, because it does nothing for defects.',
                claimId: 'solution_scoping-39',
                feedback: 'The finding "Systematic reuse against less reuse" rules this out.',
            },
            {
                text: 'Give the integration a few days, because the component plugs in.',
                claimId: 'solution_scoping-36',
                feedback: 'The finding "Integration effort as estimated against as it turned out" rules this out.',
            },
            {
                text: 'Assume that a commercial component follows customer changes as easily as an open-source one.',
                claimId: 'solution_scoping-38',
                feedback: 'The finding "Commercial components against open-source ones" rules this out.',
            },
            {
                text: 'Use the component, and put real time in the estimate for integration, adaptation and the customer changes that follow.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover subscription services or platform lock-in, which the ledger does not reach yet.',
        seeLessonId: 'prototype-or-production-build',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.prototypeOrProductionBuild = {
    id: 'prototype-or-production-build',
    area: 'solution_scoping',
    title: 'Prototype or production build',
    claimIds: ['solution_scoping-47', 'solution_scoping-48', 'solution_scoping-49'],
    headings: {
        idea: 'The Prototype Works, So Why Build Again?',
        show: 'What a Prototype Trades Away',
        apply: 'From Prototype to Product',
        close: 'Boss fight',
    },
    idea: 'Suppose that you built a quick prototype for a customer, and the demo went well. Now the customer asks why they should pay for a production build when the prototype already works. What do you tell them? This lesson looks at what prototyping trades away, what happens when prototype code ships, and what the research knows about proofs of concept.',
    show: {
        illustrative: false,
        alt: 'In a 1984 seven-team experiment, prototyping produced about 40 percent less code with 45 percent less effort than specifying, with lower functionality and robustness but higher ease of use. Using prototype code as production code puts product quality at risk and can push an early release. Proofs of concept are conceptually underdefined, and the literature rarely describes their process.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Evidence'],
            // QUIZ-990. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Prototyping against specifying', 'About 40 percent less code and 45 percent less effort, lower functionality and robustness, higher ease of use', 'One 1984 experiment, seven small teams'],
                ['Prototype code as production code', 'Risk to scalability, security and robustness, and an overly positive view that pushes an early release', 'Earlier research and one 1984 experiment'],
                ['Proof-of-concept outcomes against its process', 'Conceptually underdefined, with outcomes described but rarely the process', 'One research group, one preprint'],
            ],
            claimIds: ['solution_scoping-47', 'solution_scoping-48', 'solution_scoping-49'],
        },
    },
    // QUIZ-990. From the reader's own case (what the prototype gave up), to shipping it, to what is known about a proof of concept.
    findings: [
        {
            heading: 'Prototyping against specifying',
            text: 'What does a prototype-first build trade away? In a seven-team experiment, prototyping produced about 40 percent less code with 45 percent less effort than specifying. The prototyped products had lower functionality and robustness, but higher ease of use. Specifying produced more coherent designs that were easier to integrate. The experiment ran in 1984, with small teams and one product of 2,000 to 4,000 instructions.',
            claimId: 'solution_scoping-47',
            check: { statement: 'In a 1984 experiment, prototyped products had higher robustness than specified ones.', verdict: 'False' },
            badge: 'One 1984 experiment, seven small teams',
        },
        {
            heading: 'Prototype code as production code',
            text: 'What happens if the prototype becomes the product? Using prototype code as production code puts product quality at risk, in scalability, security and robustness. It can also give stakeholders an overly positive view that pushes an early release. One source reports this from earlier research, and the 1984 experiment measured lower robustness in prototyped products.',
            claimId: 'solution_scoping-48',
            check: { statement: 'Using prototype code as production code can push stakeholders toward an early release.', verdict: 'True' },
            badge: 'Earlier research and one 1984 experiment',
        },
        {
            heading: 'Proof-of-concept outcomes against its process',
            text: 'Is there a standard way to run a proof of concept? Proofs of concept are conceptually underdefined. The literature describes their outcomes but rarely their process. The finding comes from one research group, and one of its two papers is a preprint.',
            claimId: 'solution_scoping-49',
            check: { statement: 'The literature describes the process of a proof of concept in detail.', verdict: 'False' },
            badge: 'One research group, one preprint',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A seven-team experiment: how much less code, in percent, did prototyping produce than specifying?',
                min: 0, max: 100, low: 40, high: 40, unit: '%', claimId: 'solution_scoping-47',
                reveal: 'About 40 percent less code, in a 1984 experiment with small teams.',
            },
            {
                question: 'The same experiment: how much less effort, in percent, did prototyping take?',
                min: 0, max: 100, low: 45, high: 45, unit: '%', claimId: 'solution_scoping-47',
                reveal: '45 percent less effort, with lower functionality and robustness but higher ease of use.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your prototype demo went well, and the customer wants to ship the prototype code as the product next week. A colleague suggests that the team prototype everything from now on, and follow the standard proof-of-concept process from the literature. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ship the prototype code as the product next week.',
                claimId: 'solution_scoping-48',
                feedback: 'The finding "Prototype code as production code" rules this out.',
            },
            {
                text: 'Prototype everything from now on, because it is less work and just as robust.',
                claimId: 'solution_scoping-47',
                feedback: 'The finding "Prototyping against specifying" rules this out.',
            },
            {
                text: 'Follow the standard proof-of-concept process from the literature.',
                claimId: 'solution_scoping-49',
                feedback: 'The finding "Proof-of-concept outcomes against its process" rules this out.',
            },
            {
                text: 'Agree with the customer on what the prototype proved and what it did not, and plan the production build as its own piece of work.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover measured outcomes of a proof of concept that became production code, which the ledger does not reach yet.',
        seeLessonId: 'good-enough-for-now',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.goodEnoughForNow = {
    id: 'good-enough-for-now',
    area: 'solution_scoping',
    title: 'Good enough for now',
    claimIds: ['solution_scoping-53', 'solution_scoping-50', 'solution_scoping-51'],
    headings: {
        idea: 'Who Decides What Corners to Cut?',
        show: 'Experiments and Debt in Startups',
        apply: 'Shipping the First Version',
        close: 'Boss fight',
    },
    idea: 'Suppose that a startup customer wants a product in front of users in six weeks. Corners will be cut, and everyone knows it. Who decides what kind of experiment to build, and where does the debt pile up? This lesson looks at how teams choose the experiment object, and at technical debt in startups.',
    show: {
        illustrative: false,
        alt: 'In eight companies, the choice between a prototype, an MVP, a proof of concept and a wireframe was a collaborative decision oriented to the customer. Startups take on technical debt on purpose to reach a good-enough level, in interview and grounded-theory studies. In 86 startup cases, most technical debt sat in testing, and larger startup teams accumulated more.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Evidence'],
            // QUIZ-990. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Who chooses the experiment object', 'A collaborative decision oriented to the customer', 'Eight companies'],
                ['Technical debt taken on purpose', 'Taken on to reach a good-enough level, trading speed to market against restructuring later', 'Interview and grounded-theory studies'],
                ['Debt in testing against debt elsewhere', 'Most debt in testing, and more in larger startup teams', '86 startup cases'],
            ],
            claimIds: ['solution_scoping-53', 'solution_scoping-50', 'solution_scoping-51'],
        },
    },
    // QUIZ-990. From the reader's own case (what to build first), to the debt taken on purpose, to where it piles up.
    findings: [
        {
            heading: 'Who chooses the experiment object',
            text: 'Who decides whether to build a prototype, an MVP, a proof of concept or a wireframe? In practice, the choice of the experiment object is a collaborative decision oriented to the customer. The study covered eight companies. It describes what those companies did, not which choice worked best.',
            claimId: 'solution_scoping-53',
            check: { statement: 'In eight companies, engineers chose the experiment object alone.', verdict: 'False' },
            badge: 'Eight companies',
        },
        {
            heading: 'Technical debt taken on purpose',
            text: 'Is the debt in an early product a mistake? Startups take on technical debt on purpose to reach a good-enough level. They trade speed to market against restructuring later. The evidence comes from interview and grounded-theory studies.',
            claimId: 'solution_scoping-50',
            check: { statement: 'Startups take on technical debt on purpose, and trade speed to market against later restructuring.', verdict: 'True' },
            badge: 'Interview and grounded-theory studies',
        },
        {
            heading: 'Debt in testing against debt elsewhere',
            text: 'Where does the debt pile up? Startups accumulate most of their technical debt in testing. Larger startup teams accumulate more. The finding comes from 86 startup cases.',
            claimId: 'solution_scoping-51',
            check: { statement: 'In 86 startup cases, most technical debt sat outside testing.', verdict: 'False' },
            badge: '86 startup cases',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A startup shipped its MVP fast, and a year later every change breaks something. The founder says that the team took the shortcuts by accident, and that the customer forced an MVP on them. Find the explanation that the clues leave standing.',
        illustrative: true,
        clues: [
            { label: 'The launch notes', text: 'The notes from launch list each shortcut that the team chose, with the date by which to restructure it.' },
            { label: 'The decision log', text: 'The team and the customer chose the MVP together, after they discussed a wireframe and a prototype.' },
            { label: 'The team and the tests', text: 'The team grew from 3 to 12 people, and the test suite covers almost none of the new code.' },
            {
                label: 'The startup cases', claimId: 'solution_scoping-51',
                text: 'In 86 startup cases, startups accumulated most of their technical debt in testing, and larger startup teams accumulated more.',
            },
        ],
        suspects: ['Shortcuts taken by accident', 'An MVP that the customer forced on the team', 'Debt in testing that grew with the team'],
        culprit: 2,
        solution: 'Debt in testing that grew with the team. The launch notes list each shortcut as a choice, which rules out accident. The decision log shows that the team and the customer chose the MVP together, which rules out force. In 86 startup cases, most technical debt sat in testing, and larger teams accumulated more.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A startup customer wants a product in front of users in six weeks. Your plan has you pick the experiment object alone, allow no technical debt at all, and expect the debt to stay small as the team grows. What do you do?',
        hook: true,
        options: [
            {
                text: 'Pick the experiment object yourself, because that is how teams decide in practice.',
                claimId: 'solution_scoping-53',
                feedback: 'The finding "Who chooses the experiment object" rules this out.',
            },
            {
                text: 'Allow no technical debt at all, because no startup takes it on by choice.',
                claimId: 'solution_scoping-50',
                feedback: 'The finding "Technical debt taken on purpose" rules this out.',
            },
            {
                text: 'Expect the debt to stay small and spread out as the team grows.',
                claimId: 'solution_scoping-51',
                feedback: 'The finding "Debt in testing against debt elsewhere" rules this out.',
            },
            {
                text: 'Choose the experiment object with the customer, name each shortcut that you take on purpose, and watch the tests most closely as the team grows.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether debt in a prototype costs nothing if the product fails, which no study in the ledger tested.',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz990Lessons = [
    exports.howOftenProjectsFail, exports.howFarItProjectsOverrun, exports.whenRequirementsMove, exports.addingPeopleToLateProject,
    exports.fixedPriceAndOverrunRisk, exports.whatMattersMoreThanContract, exports.pickingTheLowestBid, exports.cuttingScopeAndRankingRequirements,
    exports.buyOrBuildTheEvidence, exports.howTeamsPickComponents, exports.whatABoughtComponentCosts, exports.prototypeOrProductionBuild, exports.goodEnoughForNow,
];
