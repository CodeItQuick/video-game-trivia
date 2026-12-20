"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorQuestions = [
    {
        setup: 'You model the risk of a large overrun on an IT project. A colleague assumes overruns follow a bell curve.',
        question: 'What shape did 5,392 projects actually show?',
        a: 'Bell curve',
        b: 'Flat spread',
        c: 'Fat tail',
        e: 'Single spike',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Power Law'],
        explanation: 'IT project cost overruns follow a power-law distribution: most projects overrun a little, and a fat ' +
            'tail overrun by extreme amounts. A plan that assumes a normal distribution underestimates the chance of a ' +
            'very large overrun.'
    },
    {
        setup: 'Researchers compared cost overrun tails across 23 project types, such as roads, dams and IT.',
        question: 'Where did IT rank?',
        a: 'Thinnest tail',
        b: 'Middle tail',
        c: 'Fattest tail',
        e: 'Equal tail',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'Project Types'],
        explanation: 'IT had a fatter overrun tail than any of the 22 other types, and its tail parameter implies an ' +
            'unbounded mean. The finding comes from one research group across two papers. The causes they name, ' +
            'bespoke work and fast decisions, are not proved by their data.'
    },
    {
        setup: 'A sales slide quotes the 1994 CHAOS report figure of a 189 percent average cost overrun.',
        question: 'How does that figure compare with other surveys?',
        a: 'Much lower',
        b: 'Similar',
        c: 'Far higher',
        e: 'Slightly lower',
        mmr: 100,
        tags: ['Overruns & Failure Rates', 'CHAOS Figures'],
        explanation: 'Three independent critiques agree that the 189 percent figure is far higher than other estimation ' +
            'surveys report, and that its sample was probably biased toward failed projects. None of them gives a ' +
            'replacement figure for all projects.'
    },
    {
        setup: 'On a large web marketplace, clients chose a bid 25 percent below the average bid. Provider skill stayed the same.',
        question: 'What happened to the failure frequency?',
        a: 'Fell sharply',
        b: 'Stayed level',
        c: 'Rose somewhat',
        e: 'Fell slightly',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Low Price'],
        explanation: 'Across 785,326 small marketplace projects, a bid 25 percent below average raised the failure ' +
            'frequency by 9 percent at the same provider skill. Clients who stressed low price also chose less skilled ' +
            'providers.'
    },
    {
        setup: 'One bidding round started from the full specification, then asked for a reduced one. Another started from the reduced one.',
        question: 'How did the first round\'s winning prices compare?',
        a: 'Slightly higher',
        b: 'Unchanged',
        c: 'Much lower',
        e: 'Much higher',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Bid Format'],
        explanation: 'With 30 outsourcing companies in one project, starting from the full specification and then ' +
            'reducing it produced winning prices about 40 percent lower. The format of the bidding round, not only the ' +
            'scope, moves the price.'
    },
    {
        setup: 'A study traced why fixed-price and time-and-materials projects ended with different outcomes.',
        question: 'What explained most of the difference?',
        a: 'Contract wording',
        b: 'Vendor country',
        c: 'Project practices',
        e: 'Hourly rates',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Contract Outcomes'],
        explanation: 'In Norwegian public-sector projects, the difference was explained by how the provider was selected, ' +
            'how the client took part, the use of agile practices and benefit management. The contract type alone did ' +
            'not explain it.'
    },
    {
        setup: 'Your team scores every requirement with one fixed set of criteria for the whole project.',
        question: 'What did 32,139 prioritization decisions show about those criteria?',
        a: 'Fixed weight',
        b: 'Random weight',
        c: 'Variable weight',
        e: 'Zero weight',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Decision Criteria'],
        explanation: 'In one completed project with 11,110 requirements, the criteria that decided whether a requirement ' +
            'was implemented changed in importance as the requirement moved through development. A single fixed weighting ' +
            'misses that shift.'
    },
    {
        setup: 'Projects in three countries used either commercial or open-source components.',
        question: 'How did commercial users handle customer requirement changes?',
        a: 'More easily',
        b: 'Equally well',
        c: 'Less easily',
        e: 'Without effort',
        mmr: 100,
        tags: ['Build or Buy', 'Commercial Components'],
        explanation: 'In 115 projects in Norway, Italy and Germany, those that used commercial components had more ' +
            'difficulty estimating selection effort and following customer requirement changes than those that used ' +
            'open-source components.'
    },
    {
        setup: 'Your proof of concept impressed the client. They ask you to ship its code to production as it is.',
        question: 'What risk does research name?',
        a: 'License risk',
        b: 'Staff risk',
        c: 'Quality risk',
        e: 'Brand risk',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Prototype to Production'],
        explanation: 'Using prototype code as production code puts scalability, security and robustness at risk. It can also ' +
            'give stakeholders an overly positive view that pushes an early release. An early experiment measured lower ' +
            'robustness in prototyped products.'
    },
    {
        setup: 'In a seven-team experiment, some teams built by prototyping and others by writing a specification first.',
        question: 'How much effort did the prototyping teams spend?',
        a: 'Much more',
        b: 'Slightly more',
        c: 'Much less',
        e: 'Exactly equal',
        mmr: 100,
        tags: ['Proofs of Concept & Prototypes', 'Prototyping Effort'],
        explanation: 'Prototyping produced about 40 percent less code with 45 percent less effort, with lower ' +
            'functionality and robustness but higher ease of use. The specifying teams made more coherent designs. It ' +
            'is one small experiment from 1984.'
    },
];
exports.default = seniorQuestions;
