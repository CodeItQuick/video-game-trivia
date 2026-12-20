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
    {
        setup: 'Two ERP rollouts adapted the package to similar degrees. One fit the organization well, one did not.',
        question: 'What predicted ERP success in the survey studies?',
        a: 'Adaptation level',
        b: 'Vendor brand',
        c: 'Organizational fit',
        e: 'Rollout speed',
        mmr: 300,
        tags: ['Build or Buy', 'Fit vs Adaptation'],
        explanation: 'Surveys in Korea and Taiwan found that ERP success depends significantly on organizational fit. The Taiwan survey found that adaptation did not moderate the effect.'
    },
    {
        setup: 'Two startup clients ask about technical debt. One has 5 developers and the other has 25.',
        question: 'Which startup team size accumulated more debt?',
        a: 'Smaller teams',
        b: 'No difference',
        c: 'Larger teams',
        e: 'Solo founders',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Team Size'],
        explanation: 'Across 86 startup cases, larger startup teams accumulated more technical debt. Most of it sat in testing.'
    },
    {
        setup: 'You must protect one target in a client contract and expect to miss another.',
        question: 'Which target was consistently hardest to meet?',
        a: 'Budget',
        b: 'Headcount',
        c: 'Schedule',
        e: 'Staffing',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Hardest Target'],
        explanation: 'A survey of IT departments found meeting schedule targets the hardest outcome in both years, and a public-sector study found the same pattern. Schedule is missed more often than budget.'
    },
    {
        setup: 'Your offshore vendor bids on a large, long project with a big team.',
        question: 'What pricing does an offshore vendor favor for long projects?',
        a: 'Hourly terms',
        b: 'Gain sharing',
        c: 'Lump-sum price',
        e: 'Penalty terms',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Contract Choice'],
        explanation: 'At one Indian vendor, fixed price was preferred for larger and longer projects with larger teams. Time-and-materials was preferred when the risk of staff attrition was high. The data covers 93 projects.'
    },
    {
        setup: 'Your client is new to the tech stack, so its requirements keep moving.',
        question: 'What did stable requirements improve in outsourced projects?',
        a: 'Code style',
        b: 'Team size',
        c: 'Time performance',
        e: 'Licensing cost',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Stable Requirements'],
        explanation: 'A survey of 205 US managers found that client technology knowledge goes with stable requirements, and stable requirements improve client satisfaction and time performance.'
    },
    {
        setup: 'The IT executives of a client list the risks of a software as a service move.',
        question: 'Which risk do executives rank as dominant?',
        a: 'Price rises',
        b: 'Slow features',
        c: 'Security threats',
        e: 'Staff skills',
        mmr: 300,
        tags: ['Build or Buy', 'SaaS Risks'],
        explanation: 'A survey of 349 IT executives found security threats to be the dominant perceived risk of software as a service, and cost advantages the strongest opportunity. A ranking study also puts security and privacy in its top five.'
    },
    {
        setup: 'In eight companies, researchers watched teams pick a prototype, an MVP or a wireframe as the experiment object.',
        question: 'What best describes how those teams decided?',
        a: 'Top-down mandate',
        b: 'Random pick',
        c: 'Joint choice',
        e: 'Vendor default',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Experiment Objects'],
        explanation: 'The choice of experiment object was a collaborative decision oriented to the customer. The study covered eight companies.'
    },
    {
        setup: 'A public IT program is planned to run one extra year.',
        question: 'How much average cost risk did each year add?',
        a: 'About 0.4 points',
        b: 'About 42 points',
        c: 'About 4.2 points',
        e: 'About 20 points',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Duration Risk'],
        explanation: 'In public IT projects, each extra year of duration added about 4.2 percentage points of average cost risk. The study is a preprint.'
    },
    {
        setup: 'A client wants an early price indication before the specification is complete.',
        question: 'By about how much did later full-spec bids rise?',
        a: 'About 10%',
        b: 'About 200%',
        c: 'About 70%',
        e: 'About 0%',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Early Estimates'],
        explanation: 'Companies that gave an early price from a brief, incomplete description later bid about 70 percent higher on the full specification. The finding comes from one real bidding round with 35 companies.'
    },
    {
        setup: 'Your distributed team runs a formal change board. Developers still accept small changes informally.',
        question: 'How did a case study describe these bypassing changes?',
        a: 'Avoidable',
        b: 'Rare',
        c: 'Unavoidable',
        e: 'Forbidden',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Informal Changes'],
        explanation: 'An exploratory case study in a globally distributed setting found informal changes pervasive and unavoidable, with an informal process in parallel with the formal one. It describes the process, not its effect on cost.'
    },
    {
        setup: 'A client fears it cannot leave a cloud ERP vendor once its data and processes live there.',
        question: 'How often does this fear appear in adoption studies?',
        a: 'Almost never',
        b: 'Banks only',
        c: 'Very commonly',
        e: 'Startups only',
        mmr: 300,
        tags: ['Build or Buy', 'Lock-in Fear'],
        explanation: 'A systematic review of cloud ERP adoption and two surveys found that fear of vendor lock-in is one of the most common factors in the adoption decision.'
    },
    {
        setup: 'Two startups each built MVPs. Researchers checked which hypotheses those MVPs actually tested.',
        question: 'What did those two startups\' MVPs reveal?',
        a: 'All tested hypotheses',
        b: 'Tests were randomized',
        c: 'Some tested none',
        e: 'Investors chose tests',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'MVP Meaning'],
        explanation: 'In two startups, some hypotheses were never tested by an MVP, and some MVPs tested no hypothesis. Practitioners mostly treat an MVP as a first product version, not as an experiment.'
    },
    {
        setup: 'A client weighs a cost-cutting IT project against a new revenue system.',
        question: 'Which initiative type delivers more forecast value?',
        a: 'New revenue',
        b: 'Equal value',
        c: 'Cost reduction',
        e: 'Neither delivers',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Value Forecasts'],
        explanation: 'In 486 post-investment reviews, cost-reduction initiatives delivered more of their forecast value than revenue initiatives. All data comes from one organization.'
    },
    {
        setup: 'A process outsourcing client trusts your team deeply. Their contract specifies few activity expectations.',
        question: 'What role did trust play for specified expectations?',
        a: 'Complement',
        b: 'Obstacle',
        c: 'Substitute',
        e: 'Irrelevant',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Relational Factors'],
        explanation: 'In 335 business process outsourcing ventures, trust substituted for contractually specified activity and goal expectations. This differs from the average complementarity found in the meta-analysis. It is one dataset from the client view.'
    },
    {
        setup: 'A teammate says gold plating, adding unrequested features, always raises customer satisfaction.',
        question: 'What did experiments show drives developer over-requirement?',
        a: 'Customer demand',
        b: 'Contract terms',
        c: 'Emotional involvement',
        e: 'Tool defaults',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Over-Requirement'],
        explanation: 'Experiments with more than 200 participants found that developers value features they specify more, and this emotional involvement contributes to over-requirement. Most participants were students.'
    },
    {
        setup: 'A bank cloud business case lists only the monthly subscription. A manager says the vendor carries everything else.',
        question: 'Which cost does the case most likely miss?',
        a: 'Subscription fees',
        b: 'Vendor maintenance',
        c: 'Compliance work',
        e: 'Usage tiers',
        mmr: 300,
        tags: ['Build or Buy', 'Hidden Cloud Costs'],
        explanation: 'Studies of corporate banks and expert interviews found that cloud movers commonly underestimate costs beyond the price, such as compliance, re-architecting, dependency management and change management.'
    },
    {
        setup: 'Your client calls its MVP a hypothesis test. In practice, the team shipped it as the first release.',
        question: 'Which MVP view did practitioner surveys find most common?',
        a: 'Hypothesis test',
        b: 'Throwaway mockup',
        c: 'Valuable version',
        e: 'Investor pitch',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'MVP Meaning'],
        explanation: 'Practitioners mostly treat an MVP as a first product version that delivers customer value, not as an experiment that tests a hypothesis. The evidence is a qualitative survey and a few startup cases.'
    },
    {
        setup: 'Danish state IT projects got a P80 budget uplift in retrospect. Before it, 59.4 percent ran over budget.',
        question: 'What share ran over budget with the uplift?',
        a: 'About 45%',
        b: 'About 30%',
        c: 'About 12%',
        e: 'About 0%',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'P80 Uplift'],
        explanation: 'With the P80 uplift applied in retrospect, the share of projects over budget fell from 59.4 to 11.5 percent. It is one conference study.'
    },
    {
        setup: 'A client runs only a fixed-price contract with your firm, with no partnership agreement.',
        question: 'Did fixed price alone boost relationship-driven innovation?',
        a: 'Strong boost',
        b: 'Mild boost',
        c: 'Stayed flat',
        e: 'Reversed effect',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Partnership Contracts'],
        explanation: 'In a survey of 248 large client firms, fixed-price and time-and-materials contracts alone showed no strengthening effect on innovation. Only a partnership contract held alongside one of them did.'
    },
    {
        setup: 'One developer decides by gut feel. Another decides by careful analysis.',
        question: 'Which thinking style favored adding extra features?',
        a: 'Analytical',
        b: 'Neither',
        c: 'Intuitive',
        e: 'Both equally',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Thinking Style'],
        explanation: 'A survey of 307 developers found that an intuitive thinking style favors including extra features in the scope. The traits were self-reported.'
    },
    {
        setup: 'A client on multi-tenant ERP asks you to patch the vendor code for a custom approval flow.',
        question: 'What is the realistic place for that change?',
        a: 'Vendor source',
        b: 'Forked tenant',
        c: 'Integration layer',
        e: 'Database triggers',
        mmr: 300,
        tags: ['Build or Buy', 'Multi-tenant Limits'],
        explanation: 'With multi-tenant software, customers can no longer modify the vendor code. Customization moves to configuration, interfaces and integration.'
    },
    {
        setup: 'You need research guidance on whether a client\'s MVP is technically feasible.',
        question: 'How much evidence does MVP research offer on feasibility?',
        a: 'Extensive',
        b: 'Moderate',
        c: 'Little',
        e: 'Conclusive',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'MVP Research'],
        explanation: 'Research on MVPs concentrates on ideation and end-user evaluation and gives little evidence on how to assess technical feasibility. The mapping study came from one research group, and many included studies lacked rigor.'
    },
    {
        setup: 'Your client keeps investing in a project despite bad signs. Auditors call it escalation.',
        question: 'How do escalated projects\' outcomes compare?',
        a: 'Better outcomes',
        b: 'Equal outcomes',
        c: 'Worse outcomes',
        e: 'Unknown outcomes',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Escalation Outcomes'],
        explanation: 'Escalated IS projects showed significantly worse budget, schedule and implementation outcomes. The outcomes were as perceived by audit professionals.'
    },
    {
        setup: 'In a short-term outsourcing contract, your firm will monitor its own developers.',
        question: 'Which contract type usually goes with vendor monitoring?',
        a: 'Hourly fees',
        b: 'Profit sharing',
        c: 'Set price',
        e: 'Delay fines',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Monitoring'],
        explanation: 'In 468 short-term software outsourcing contracts, contracts where the vendor monitors the staff were fixed price. Contracts where the client monitors were time-and-materials. This describes choice, not outcome.'
    },
    {
        setup: 'A consultancy study watched eight projects. It classed building the wrong feature as one type of waste.',
        question: 'How many waste types did that study identify?',
        a: 'Two',
        b: 'Twenty',
        c: 'Nine',
        e: 'Fifty',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Waste Types'],
        explanation: 'Participant observation of eight projects over more than two years, plus 33 interviews, found nine types of waste. Building the wrong feature or product is one. The study allows no statistical generalization.'
    },
    {
        setup: 'The client code has five home-grown date utilities. A standard library covered all of them.',
        question: 'Which fix targets the main cause of such rewrites?',
        a: 'Stricter reviews',
        b: 'More tests',
        c: 'Library awareness',
        e: 'Faster builds',
        mmr: 300,
        tags: ['Build or Buy', 'Reuse Barriers'],
        explanation: 'Studies of re-implementation and a survey of 128 developers found that not knowing a library exists is a main reason developers write code it could supply. Raising awareness addresses that cause.'
    },
    {
        setup: 'A non-technical founder asks you to scope their first MVP. Founders in interviews named inexperience as one main difficulty.',
        question: 'Which other MVP difficulty did those founders name?',
        a: 'Hiring lawyers',
        b: 'Office rent',
        c: 'Tech choice',
        e: 'Logo design',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Founder Skills'],
        explanation: 'Founders named lack of development experience and choice of technology as their main MVP difficulties. MVP development depends most on the founders\' experience and technical skills.'
    },
    {
        setup: 'Experiments on funding a failing IT project ran in Finland, the Netherlands and Singapore.',
        question: 'What moderated the sunk cost effect there?',
        a: 'More spending',
        b: 'Near completion',
        c: 'Alternative options',
        e: 'Senior rank',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Alternatives'],
        explanation: 'The sunk cost effect held across cultures. The presence of an alternative course of action moderated it.'
    },
    {
        setup: 'A client finds quality costly to measure after delivery. Your firm has worked on their site before.',
        question: 'Which contract type do these two conditions favor?',
        a: 'Agreed lump sum',
        b: 'Results-based fee',
        c: 'Pay per hour',
        e: 'Penalty schedule',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Contract Choice'],
        explanation: 'In 394 IT services contracts, firms preferred time-and-materials when quality was costly to measure after delivery and when the parties had a site-specific prior relationship. This describes choice, not outcome.'
    },
    {
        setup: 'A client asks how mobile app teams prioritize their feature requests.',
        question: 'How did 169 mobile practitioners usually prioritize?',
        a: 'Single technique',
        b: 'Pure voting',
        c: 'Combined strategies',
        e: 'Coin toss',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Mobile Prioritization'],
        explanation: 'A survey of 169 mobile practitioners found that they combined several strategies rather than one technique. This fits the wider finding that industry prioritization is informal and context-specific.'
    },
    {
        setup: 'A client architecture board shows a not-invented-here bias toward outside components.',
        question: 'What does this bias do to external reuse?',
        a: 'Increases it',
        b: 'No change',
        c: 'Reduces it',
        e: 'Doubles it',
        mmr: 300,
        tags: ['Build or Buy', 'Reuse Bias'],
        explanation: 'Studies of 142 developers and of German software projects found that the not-invented-here bias lowers adoption intention and external reuse. Both studies come from one research group.'
    },
    {
        setup: 'Researchers tracked commits in 11,889 student hackathon repositories after each event.',
        question: 'What share of hackathon commits fell in the first week?',
        a: 'About 10%',
        b: 'About 30%',
        c: 'About 77%',
        e: 'About 99%',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Hackathon Survival'],
        explanation: 'About 77 percent of all commits fell in the first week, and only about 7 percent of projects showed activity six months later. The sample covers US student hackathons from 2018 and 2019.'
    },
    {
        setup: 'A large client IS project is in trouble, and the team keeps pushing on.',
        question: 'What most often breaks the team\'s commitment?',
        a: 'Team vote',
        b: 'More funding',
        c: 'Leadership change',
        e: 'Extra testing',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Turnarounds'],
        explanation: 'Commitment to a troubled project is most often reduced from outside the team, by external scrutiny or a change of leadership. The evidence is interviews and published cases.'
    },
    {
        setup: 'An offshore project already has strong mechanistic governance, meaning formal rules and monitoring. A manager adds relational governance for cost.',
        question: 'How did mechanistic governance relate to relational governance on cost?',
        a: 'Complement',
        b: 'Obstacle',
        c: 'Substitute',
        e: 'Prerequisite',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Formal Governance'],
        explanation: 'In 160 offshore projects, mechanistic governance substituted for relational governance on cost performance. It also strengthened the link between contract specificity and performance. The data is from Indian vendors.'
    },
    {
        setup: 'A product manager plans around Kano trajectories, where delighters fade into basic expectations over time.',
        question: 'How well do published Kano studies confirm those trajectories?',
        a: 'Fully confirm',
        b: 'Never confirm',
        c: 'Partly confirm',
        e: 'Reverse them',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Kano Trajectories'],
        explanation: 'A statistical comparison of Kano studies found the predicted dynamic trajectories only partially confirmed. The studies come from many industrial fields, not software alone.'
    },
    {
        setup: 'A client compares cloud ERP with on-premise ERP. In the cloud, the vendor controls every update.',
        question: 'What advantage do clients see in forced updates?',
        a: 'Custom timing',
        b: 'Smaller updates',
        c: 'Same version',
        e: 'Fewer updates',
        mmr: 300,
        tags: ['Build or Buy', 'Update Trade-offs'],
        explanation: 'A case study of 10 Norwegian clients found that vendor-imposed updates cause problems with size, timing and removed functions. Clients also saw an advantage: all users always have the same version.'
    },
    {
        setup: 'A client asks what decides whether its corporate hackathon winners become real projects.',
        question: 'Which factors did corporate hackathon case studies name?',
        a: 'Prize money size',
        b: 'Demo slide polish',
        c: 'Resources and fit',
        e: 'Media coverage',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Hackathon Follow-up'],
        explanation: 'A corporate hackathon project continued only when the organization committed resources, the team skills fit, and the project fit company operations. The evidence comes from case studies at one multinational and one hackathon series.'
    },
    {
        setup: 'In an experiment with 349 IT professionals, hard specific goals limited escalation.',
        question: 'What else changed escalation directly there?',
        a: 'Team size',
        b: 'Office location',
        c: 'Goal commitment',
        e: 'Pay level',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Goal Commitment'],
        explanation: 'In the same experiment, commitment to the goal also changed escalation directly. It is a laboratory study.'
    },
    {
        setup: 'Your offshore firm delivers higher quality on several recent projects.',
        question: 'On which contracts did quality raise vendor margins?',
        a: 'Time-and-materials only',
        b: 'Both types',
        c: 'Fixed-price only',
        e: 'Neither type',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Vendor Margins'],
        explanation: 'At one Indian vendor, higher delivered quality went with higher profit margins only on fixed-price projects, not on time-and-materials projects. The data covers 100 projects at that vendor.'
    },
    {
        setup: 'Your team wants to sort client features into Kano categories before anything is built.',
        question: 'Which method suits Kano classification at design stage?',
        a: 'Importance grid',
        b: 'Sales history',
        c: 'Kano questionnaire',
        e: 'Defect counts',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Kano Classification'],
        explanation: 'A critical review found that the Kano questionnaire and direct classification are the only common methods that can classify Kano attributes at the design stage. It does not recommend the importance grid.'
    },
    {
        setup: 'You consult for a small startup and for a large firm with mature products.',
        question: 'Which one is more cost aware in component selection?',
        a: 'Small startup',
        b: 'Outside vendor',
        c: 'Large firm',
        e: 'Both equally',
        mmr: 300,
        tags: ['Build or Buy', 'Cost Awareness'],
        explanation: 'Practitioners rank cost as the most important selection attribute. Larger organizations with mature products were considerably more cost aware than smaller ones, and some still treat in-house development as the only option.'
    },
    {
        setup: 'A corporate hackathon tool has a sponsor and a budget. The unit that must run it is fully booked.',
        question: 'What barrier did hackathon case studies name here?',
        a: 'Excess funding',
        b: 'Weak demo quality',
        c: 'Prior commitments',
        e: 'Brand reputation',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Hackathon Follow-up'],
        explanation: 'Prior commitments of the unit that had to take over the project were a barrier to continuation. Projects also needed resources, a skills fit and a fit with company operations.'
    },
    {
        setup: 'Your project uses technology the team never used before. The manager is very self-confident.',
        question: 'When was the overconfidence effect stronger?',
        a: 'Familiar tech',
        b: 'Small teams',
        c: 'Unfamiliar tech',
        e: 'Short projects',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Unfamiliar Technology'],
        explanation: 'Confident IT project managers underestimate risk and commit more to troubled projects. The effect was stronger with unfamiliar technology.'
    },
    {
        setup: 'A large strategic outsourcing client operates in a volatile, ambiguous market.',
        question: 'How attractive is fixed-price compensation in that market?',
        a: 'More attractive',
        b: 'Equally attractive',
        c: 'Less attractive',
        e: 'Mandatory',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Business Volatility'],
        explanation: 'In 455 strategic outsourcing contracts over 15 million dollars, volatility and ambiguity in the client\'s business made fixed-price compensation less attractive. It also influenced the likelihood of renegotiation.'
    },
    {
        setup: 'At one large company, requirements flowed in fast and developers joined only in late phases.',
        question: 'What problem did interviewees say this caused?',
        a: 'Underscoping',
        b: 'Idle teams',
        c: 'Overscoping',
        e: 'Overstaffing',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Overscoping Causes'],
        explanation: 'Interviews at one large market-driven company named fast continuous requirements inflow, weak goal awareness and low early developer involvement as the main causes of overscoping.'
    },
    {
        setup: 'Client architects want a normative selection method, a formal scoring process, to pick a library.',
        question: 'How often do practitioners use such methods?',
        a: 'Almost always',
        b: 'Most times',
        c: 'Rarely used',
        e: 'Half the time',
        mmr: 300,
        tags: ['Build or Buy', 'Selection Methods'],
        explanation: 'Interviews and surveys across many companies found that developers seldom use normative selection methods. They pick open-source components by first fit in an ad hoc way, and recommended component repositories are hardly used.'
    },
    {
        setup: 'Practitioners reported that their spikes were efficient and effective.',
        question: 'How strong is the efficiency evidence for spikes?',
        a: 'Measured objectively',
        b: 'Randomized trial',
        c: 'Self-reported surveys',
        e: 'Audited costs',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Spikes'],
        explanation: 'Practitioners named risk management as the main role of a spike. The efficiency and effectiveness of spikes are self-reported, and the evidence comes from one research group.'
    },
    {
        setup: 'A public IT project promises internal savings and wider societal benefits.',
        question: 'Which benefits are realized more often?',
        a: 'Societal ones',
        b: 'Equally both',
        c: 'Internal ones',
        e: 'Neither one',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Benefit Types'],
        explanation: 'Internal benefits of public IT projects are realized more often than societal benefits or benefits that depend on outside beneficiaries. Financial explicitness did not protect the external ones.'
    },
    {
        setup: 'A client sees its IT outsourcing deal as permanent, not temporary.',
        question: 'How complete do firms make permanent outsourcing contracts?',
        a: 'Looser terms',
        b: 'Same detail',
        c: 'More detailed',
        e: 'Verbal only',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Contract Completeness'],
        explanation: 'Firms write more complete IT outsourcing contracts when they see the outsourcing as permanent rather than temporary. They write less complete contracts when uncertainty is high. The sample size is not reported.'
    },
    {
        setup: 'Before scoping a fixed-length project, the team reviews completion times of past features.',
        question: 'What did that reference data do to scope overload?',
        a: 'Removed it',
        b: 'Raised it',
        c: 'Reduced it',
        e: 'No effect',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Reference Data'],
        explanation: 'A randomized experiment found that reference information about past completion times reduces scope overload but does not remove it.'
    },
    {
        setup: 'A client blames last quarter defects on its off-the-shelf components. They plan to rewrite them in-house.',
        question: 'What do project surveys show about bought-component quality impact?',
        a: 'Lowers quality',
        b: 'Doubles defects',
        c: 'Normally neutral',
        e: 'Always improves',
        mmr: 300,
        tags: ['Build or Buy', 'Quality Blame'],
        explanation: 'A study of 133 projects found that off-the-shelf components normally do not lower the quality of the whole system. Systematic reuse also related to lower defect density in industrial studies. A rewrite on this belief alone is not supported.'
    },
    {
        setup: 'A startup used its MVP in pitch meetings with investors and in interviews with customers.',
        question: 'Which function did the MVP serve in those meetings?',
        a: 'Legal protection',
        b: 'Tax documentation',
        c: 'Knowledge bridge',
        e: 'Hiring filter',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Shared Understanding'],
        explanation: 'Prototypes and MVPs act as boundary objects that bridge knowledge gaps with investors, customers and other parties. Five startups used MVPs this way.'
    },
    {
        setup: 'A client cuts the budget hard to push the team faster.',
        question: 'What does extreme budget pressure do to cycle time?',
        a: 'Shortens it',
        b: 'No effect',
        c: 'Lengthens it',
        e: 'Halves it',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Budget Pressure'],
        explanation: 'Budget pressure has a U-shaped relation with cycle time and effort. Moderate pressure shortens them, and extreme pressure lengthens them again.'
    },
    {
        setup: 'On an IT services marketplace, a buyer was satisfied with a vendor on past projects.',
        question: 'How do satisfied repeat buyers award the next project?',
        a: 'Open auction',
        b: 'Sealed tender',
        c: 'Bilateral negotiation',
        e: 'Random draw',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Award Method'],
        explanation: 'In 2,081 projects by 91 repeat buyers, buyers with repeat interaction and satisfaction chose bilateral negotiation for the next project. Inexperienced or dissatisfied buyers chose an auction. The paper is a working-paper preprint.'
    },
    {
        setup: 'Your client must pick between a commercial feature, an innovation and internal quality work.',
        question: 'Which do market-driven selections usually favor?',
        a: 'The innovation',
        b: 'Quality work',
        c: 'Commercial feature',
        e: 'None of them',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Market Selection'],
        explanation: 'An experiment and an industrial case study found that commercial requirements are preferred over innovations and quality work. The value of the latter is more uncertain and seen as a higher business risk.'
    },
    {
        setup: 'Your firm proposes systematic reuse across client builds. The sales lead promises big productivity gains.',
        question: 'How many of eleven reuse studies found productivity gains?',
        a: 'All eleven',
        b: 'Ten',
        c: 'Three',
        e: 'None',
        mmr: 300,
        tags: ['Build or Buy', 'Reuse Productivity'],
        explanation: 'Eleven observational industrial studies related reuse to lower defect density, but only three found productivity gains. The studies were combined by vote counting.'
    },
    {
        setup: 'A startup client is trained to state ideas as hypotheses and to test them before it commits.',
        question: 'What did hypothesis-trained entrepreneurs do more often?',
        a: 'Raise prices',
        b: 'Hire faster',
        c: 'Drop ideas',
        e: 'Skip tests',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Hypothesis Testing'],
        explanation: 'In randomized trials, entrepreneurs trained in hypothesis testing dropped more ideas and made a few strategic pivots. One replication covered 759 early-stage firms.'
    },
    {
        setup: 'A teammate says failed government IT projects fail mainly from bad programming.',
        question: 'How many of 37 root causes involved programming?',
        a: 'About 30',
        b: 'About 20',
        c: 'Only one',
        e: 'All 37',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Root Causes'],
        explanation: 'In investigations of five large failed government IT projects, only one of 37 root causes related to programming. The sample is five Danish projects.'
    },
    {
        setup: 'A client renews an IT maintenance contract with the same provider.',
        question: 'How did first-term contracts compare on cost with repeats?',
        a: 'Lower cost',
        b: 'Same cost',
        c: 'Higher cost',
        e: 'Zero cost',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Repeat Contracts'],
        explanation: 'In 48 IT support and maintenance contracts, first-term contracts cost more than repeat contracts. Competitive tendering went with better performance but not lower prices. The sample is small.'
    },
    {
        setup: 'Your team treats release planning for the client as a clean optimization exercise.',
        question: 'What does release planning behave like in practice?',
        a: 'Linear problem',
        b: 'Solved problem',
        c: 'Wicked problem',
        e: 'Sorting problem',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Release Planning'],
        explanation: 'Studies found that release planning in practice behaves like a wicked problem, and a value-estimate-dependency model proved too simple. Optimization models are seldom validated in full-scale use.'
    },
    {
        setup: 'A client changes requirements often. You weigh commercial against open-source components.',
        question: 'Which made following requirement changes harder?',
        a: 'Open-source ones',
        b: 'In-house ones',
        c: 'Commercial ones',
        e: 'Neither type',
        mmr: 300,
        tags: ['Build or Buy', 'Requirement Changes'],
        explanation: 'A study of 115 projects in three countries found that projects with commercial components had more difficulty following customer requirement changes than projects with open-source components.'
    },
    {
        setup: 'In a lean startup program, some team members held business degrees.',
        question: 'How did business-educated members first react to probing?',
        a: 'Embraced it',
        b: 'Ignored it',
        c: 'Resisted it',
        e: 'Led it',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Lean Startup'],
        explanation: 'Team members with business education resisted hypothesis-based probing in a lean startup program, although they valued it afterwards. The evidence is one longitudinal study of 152 teams.'
    },
    {
        setup: 'A client asks how to realize the benefits a new system promised.',
        question: 'Which practice relates to better benefit realization?',
        a: 'More features',
        b: 'Bigger budget',
        c: 'Named owners',
        e: 'Faster launch',
        mmr: 300,
        tags: ['Overruns & Failure Rates', 'Benefits Management'],
        explanation: 'Benefits management practices, such as planning realization and naming a person responsible for each benefit, relate to better benefit realization. The evidence is a review and public-sector case studies.'
    },
    {
        setup: 'A client plans a bidding round for 30 vendors and asks how to sequence the scope requests.',
        question: 'Which first scope request produced the cheaper winners?',
        a: 'Trimmed spec',
        b: 'Prototype only',
        c: 'Complete spec',
        e: 'Spoken brief',
        mmr: 300,
        tags: ['Contracts & Bidding', 'Bid Format'],
        explanation: 'A round that started from the full specification and then asked for a reduced one gave winning prices about 40 percent lower than a round that started from the reduced one. The study covered 30 companies in one project.'
    },
    {
        setup: 'Your client cites a review of 87 studies on user involvement and system success.',
        question: 'How many of those studies reported a positive contribution?',
        a: 'Nearly all',
        b: 'About a seventh',
        c: 'About 60%',
        e: 'None',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'User Involvement'],
        explanation: 'Of 87 studies from 1980 to 2012, 52 reported a positive contribution, 12 a negative one and 23 were uncertain. The authors concluded that the relation is neither direct nor binary.'
    },
    {
        setup: 'An ERP client says the package cannot handle its order process. The standard module seems to do it already.',
        question: 'What is your first move before customizing?',
        a: 'Start coding',
        b: 'Switch vendors',
        c: 'Check fit',
        e: 'Buy add-ons',
        mmr: 300,
        tags: ['Build or Buy', 'Perceived Misfits'],
        explanation: 'Studies of ERP projects found that part of the customization rebuilds functions the package already has, or answers misfits that are perceived rather than real. The evidence is qualitative, from a small number of projects.'
    },
    {
        setup: 'Your team built a client\'s machine learning model on a laptop, apart from their production systems.',
        question: 'Which recurring abandonment cause does this setup risk?',
        a: 'High accuracy',
        b: 'Low hosting cost',
        c: 'Absent integration',
        e: 'Fast training',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'ML Deployment'],
        explanation: 'A model built apart from the production environment, for example one that cannot connect to legacy systems, is a recurring cause of abandonment. The evidence rests mainly on one survey of deployment case reports.'
    },
    {
        setup: 'Requirements risk is high on your client\'s IT project. You add formal project controls.',
        question: 'How does that risk change the controls\' effect?',
        a: 'Strengthens it',
        b: 'No change',
        c: 'Weakens it',
        e: 'Reverses it',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Project Controls'],
        explanation: 'Studies of 63 and 128 completed IT projects found that requirements risk and user risk weaken the positive effect of formal and informal controls on process performance.'
    },
    {
        setup: 'At a hospital, staff chose their own ward routine years ago. It now clashes with the ERP package.',
        question: 'How are misfits from chosen practices mostly resolved?',
        a: 'Package customization',
        b: 'New package',
        c: 'Organizational change',
        e: 'Manual workarounds',
        mmr: 300,
        tags: ['Build or Buy', 'Chosen Practices'],
        explanation: 'Studies of three hospitals and over 400 misalignments found that misfits from practices the organization chose are mostly resolved by changing the organization. Misfits imposed from outside are mostly resolved by customizing.'
    },
    {
        setup: 'Interviews with 40 startups coded decisions as effectual, acting on the means at hand, or causal, which is plan-driven.',
        question: 'Which logic did startups link to testing?',
        a: 'Effectual',
        b: 'Random',
        c: 'Causal',
        e: 'Intuitive',
        mmr: 300,
        tags: ['Proofs of Concept & Prototypes', 'Startup Logic'],
        explanation: 'Software startups associated testing with causal, plan-driven logic. They associated MVPs and technical debt with effectual logic. The data came from 40 startups coded into 621 events.'
    },
    {
        setup: 'Your sponsor fears that scope, schedule and cost changes will mark the project a failure.',
        question: 'How did such changes affect perceived project success?',
        a: 'Sharp drop',
        b: 'Sharp rise',
        c: 'Unchanged success',
        e: 'Total failure',
        mmr: 300,
        tags: ['Scope Change & Prioritization', 'Perceived Success'],
        explanation: 'A survey of 472 projects found that these changes are frequent and do not significantly affect perceived success. It measured perceived success, not measured benefit.'
    },
    {
        setup: 'A public agency picks open source over a commercial suite. Its memo cites lower cost but shows no calculation.',
        question: 'What role does cost often play in such procurement?',
        a: 'Deciding factor',
        b: 'Audited figure',
        c: 'Supporting argument',
        e: 'Legal limit',
        mmr: 300,
        tags: ['Build or Buy', 'Procurement Cost'],
        explanation: 'Interviews with agencies and integrators found that total cost of ownership is calculated inconsistently or not at all, and cost often serves as an argument rather than as the deciding factor. The work comes from one research group.'
    },
];
exports.default = seniorQuestions;
