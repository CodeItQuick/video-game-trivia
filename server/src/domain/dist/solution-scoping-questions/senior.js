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
        mmr: 300,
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
        mmr: 300,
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
        mmr: 300,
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
        mmr: 300,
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
        mmr: 300,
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
        mmr: 300,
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
        mmr: 300,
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
        mmr: 300,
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
        mmr: 300,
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
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Prototyping Effort'],
        explanation: 'Prototyping produced about 40 percent less code with 45 percent less effort, with lower ' +
            'functionality and robustness but higher ease of use. The specifying teams made more coherent designs. It ' +
            'is one small experiment from 1984.'
    },
    {
        setup: 'Your risk register assumes cost overruns follow a normal distribution.',
        question: 'What does that do to big-overrun probability?',
        a: 'Overstates it',
        b: 'Matches it',
        c: 'Understates it',
        e: 'Removes it',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Risk Planning'],
        explanation: 'IT overruns follow a power law with a fat tail. A plan that assumes a normal distribution underestimates the probability of a very large overrun.'
    },
    {
        setup: 'Two public-sector projects used the same contract type but ended very differently.',
        question: 'Which client factor did a Norwegian study link to outcomes?',
        a: 'Contract template',
        b: 'Office location',
        c: 'Client participation',
        e: 'Invoice schedule',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Contract Outcomes'],
        explanation: 'A study of Norwegian public-sector projects found that how the client took part, with provider selection, agile practices and benefit management, explained the outcome differences. The contract type alone did not.'
    },
    {
        setup: 'The client asks for a design change during coding rather than during design.',
        question: 'What defect severity did late design changes relate to?',
        a: 'Low severity',
        b: 'No defects',
        c: 'High severity',
        e: 'Cosmetic only',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Late Design Changes'],
        explanation: 'In four e-commerce projects with 30 releases, design changes made during coding, testing or after release related to high-severity defects. The sample is small.'
    },
    {
        setup: 'A client asks which libraries Java teams replace most often, to judge the risk of lock-in.',
        question: 'Which library type sees the most migration?',
        a: 'Crypto',
        b: 'Graphics',
        c: 'Loggers',
        e: 'Compression',
        mmr: 300,
        tags: ['Build or Buy', 'Migration Hotspots'],
        explanation: 'In 19,652 Java projects, library migrations concentrated in logging, JSON, testing and web-service libraries, and ran mostly in one direction. Studies of JavaScript and Python found the same pattern.'
    },
    {
        setup: 'Your demo prototype impressed the customer. They now ask you to evolve it into the final system.',
        question: 'Which risk does evolving the demo code carry?',
        a: 'Vendor lock-in',
        b: 'License conflicts',
        c: 'Robustness loss',
        e: 'Team turnover',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Prototype Reuse'],
        explanation: 'Prototype code used as production code puts robustness, security and scalability at risk, and a separate experiment measured lower robustness in prototyped products. An overly positive impression leads customers to ask for this evolution.'
    },
    {
        setup: 'Researchers fit a tail parameter to the cost overruns of 23 project types.',
        question: 'What did IT\'s tail parameter imply for the mean?',
        a: 'Small mean',
        b: 'Zero mean',
        c: 'Unbounded mean',
        e: 'Negative mean',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Tail Parameter'],
        explanation: 'IT was the only one of 23 project types whose tail parameter implies an unbounded mean. The result comes from one research group.'
    },
    {
        setup: 'Your firm signs a target-price contract, where both sides split overruns, with no cap on your share.',
        question: 'How did professionals rate success without the cap?',
        a: 'Higher',
        b: 'Unchanged',
        c: 'Lower',
        e: 'Unclear',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Risk Sharing'],
        explanation: 'Professionals who compared target-price contracts with and without a cap on risk sharing rated the uncapped form as less successful. The provider also focused less on client benefit. The finding comes from 24 professionals.'
    },
    {
        setup: 'A software SME surveys its projects to find what drives scope creep.',
        question: 'What sign links scope creep factors to project success?',
        a: 'Positive',
        b: 'None',
        c: 'Negative',
        e: 'Mixed',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Scope Creep Factors'],
        explanation: 'A survey with structural equation modelling in software SMEs found that scope creep factors are negatively associated with project success. It comes after a literature review and expert interviews.'
    },
    {
        setup: 'You trim a client Maven build. A bloated dependency is one the app never needs to build or run.',
        question: 'Which dependency type is most often bloated?',
        a: 'Direct',
        b: 'Inherited',
        c: 'Transitive',
        e: 'Plugin',
        mmr: 300,
        tags: ['Build or Buy', 'Bloat by Type'],
        explanation: 'In 9,639 Maven artifacts, 2.7 percent of direct, 15.4 percent of inherited and 57 percent of transitive dependencies were bloated. The ones you did not choose are the ones you most often do not need.'
    },
    {
        setup: 'You read published proof of concept case reports to plan a client engagement.',
        question: 'What do proof of concept reports rarely describe?',
        a: 'The results',
        b: 'The goal',
        c: 'The process',
        e: 'The technology',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Proof of Concept'],
        explanation: 'The literature describes the outcomes of proofs of concept but rarely their process. The concept itself is underdefined. The finding comes from one research group.'
    },
    {
        setup: 'A client cites a study where large projects overrun less in percent terms. It sized projects by estimated cost.',
        question: 'What explains much of that size effect?',
        a: 'Team skill',
        b: 'Better tools',
        c: 'Measurement choice',
        e: 'Client size',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Size Artifact'],
        explanation: 'When size is measured by estimated cost, percent overrun falls or stays flat. When measured by actual cost, it rises. The effect is partly a statistical artifact of the size measure.'
    },
    {
        setup: 'A vendor delivered both fixed-price and time-and-materials projects. Reviewers measured technical design verification quality.',
        question: 'Which contract type showed higher design verification quality?',
        a: 'Hourly billing',
        b: 'Outcome pricing',
        c: 'Fixed price',
        e: 'Penalty terms',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Verification Quality'],
        explanation: 'A longitudinal study of one vendor and one client found that fixed-price contracts gave the best design verification quality, cost and schedule performance. Time-and-materials and hybrid contracts gave higher client validation quality.'
    },
    {
        setup: 'Your client cites a study of 171 projects to claim late fixes never cost more.',
        question: 'What do the authors say about later-phase fix costs?',
        a: 'Never higher',
        b: 'Always higher',
        c: 'Sometimes higher',
        e: 'Always lower',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Delayed Issues'],
        explanation: 'The study found that later-phase effort was not consistently or substantially greater across 171 projects. The authors say the effect can still occur in some kinds of project. It is not a constant either way.'
    },
    {
        setup: 'A client modified a large part of their ERP package. A major vendor upgrade is now due.',
        question: 'What can heavy modification do to later upgrades?',
        a: 'Make them free',
        b: 'Automate them',
        c: 'Price them out',
        e: 'Speed them up',
        mmr: 300,
        tags: ['Build or Buy', 'Upgrade Cost'],
        explanation: 'Studies of ERP support and case studies found that heavy modification raises maintenance effort and can make later upgrades too costly to do. Only one study measured the effect statistically.'
    },
    {
        setup: 'Grounded-theory studies examined how much quality startups build into early code.',
        question: 'What quality level did startups aim for early on?',
        a: 'Zero defects',
        b: 'Industry best',
        c: 'Good enough',
        e: 'Lowest possible',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Deliberate Debt'],
        explanation: 'Startups take on technical debt on purpose to reach a good-enough level. They trade speed to market against restructuring later. The evidence comes from interview and grounded-theory studies.'
    },
    {
        setup: 'A client bid uses public IT data with average spend of 130 million dollars.',
        question: 'How long did typical projects overrun schedule?',
        a: 'About 2%',
        b: 'About 100%',
        c: 'About 24%',
        e: 'About 300%',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Schedule Overrun'],
        explanation: 'In 1,355 large public-sector IT projects, the typical project took about 24 percent longer than planned, with no typical cost overrun. The study is a preprint.'
    },
    {
        setup: 'A European bank\'s contract portfolio shows that project size affects the choice of fixed price.',
        question: 'Through what does size affect the fixed-price choice?',
        a: 'Vendor country',
        b: 'Team morale',
        c: 'Project detail',
        e: 'Invoice timing',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Project Size'],
        explanation: 'In one European bank\'s portfolio, project size affected the contract choice through how detailed the project was. Broader data shows fixed price chosen more often for large scope and low knowledge specificity.'
    },
    {
        setup: 'Requirements risk is high on your outsourced project.',
        question: 'How does joint decision making\'s effect change under high risk?',
        a: 'It shrinks',
        b: 'It vanishes',
        c: 'It grows',
        e: 'It reverses',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Requirements Risk'],
        explanation: 'In 60 outsourced projects, the positive effect of joint decision making grew when requirements risk was high. Joint work between client and provider also reduced cost overruns in general.'
    },
];
exports.default = seniorQuestions;
