"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'A director asks what research says about the cost of in-house, off-the-shelf, open-source and outsourced components.',
        question: 'What did a review of 24 studies conclude?',
        a: 'Purchase wins',
        b: 'In-house wins',
        c: 'Little evidence',
        e: 'Outsource wins',
        mmr: 400,
        tags: ['Build or Buy', 'Evidence Base'],
        explanation: 'A literature review of 24 primary studies found little evidence on how the component origin ' +
            'changes cost, time or quality. It is a statement about the evidence, not a verdict on any option.'
    },
    {
        setup: 'Researchers proposed many optimization methods for choosing where a software component comes from.',
        question: 'What do companies mainly use for these decisions?',
        a: 'Optimization models',
        b: 'Vendor rankings',
        c: 'Expert judgment',
        e: 'Random draws',
        mmr: 400,
        tags: ['Build or Buy', 'Sourcing Decisions'],
        explanation: 'A survey with 188 responses and a case survey of 22 industrial cases found that component sourcing ' +
            'decisions rest mainly on expert judgment. The optimization methods from research are rarely used.'
    },
    {
        setup: 'A case survey asked how people judged the final component sourcing decision in 22 industrial cases.',
        question: 'How were those decisions judged afterwards?',
        a: 'All positive',
        b: 'Over half positive',
        c: 'Roughly split',
        e: 'All negative',
        mmr: 400,
        tags: ['Build or Buy', 'Decision Outcomes'],
        explanation: 'Of the 22 cases, the final decision was perceived negatively in nine and positively in seven. ' +
            'Confident sourcing choices often look worse in hindsight.'
    },
    {
        setup: 'Your team needs an open-source library for a customer build.',
        question: 'How do developers usually pick one?',
        a: 'Formal scoring',
        b: 'Benchmark trials',
        c: 'First fit',
        e: 'Vendor advice',
        mmr: 400,
        tags: ['Build or Buy', 'Library Selection'],
        explanation: 'Interviews and surveys across Norwegian companies, practitioners and open-source projects agree: ' +
            'developers select open-source components by first fit, not best fit, in an ad hoc way. They seldom use ' +
            'normative selection methods.'
    },
    {
        setup: 'An industrial review combined eleven studies of systematic software reuse.',
        question: 'What did reuse relate to?',
        a: 'More defects',
        b: 'Longer fixes',
        c: 'Fewer defects',
        e: 'Unchanged defects',
        mmr: 400,
        tags: ['Build or Buy', 'Software Reuse'],
        explanation: 'Systematic reuse related to lower defect density and less effort to correct problems. The studies ' +
            'were observational and combined by vote counting, and productivity gains appeared in only three of them.'
    },
    {
        setup: 'A consultant pitches a requirement prioritization technique taken from academic papers.',
        question: 'What do reviews say about most such techniques?',
        a: 'Proven at scale',
        b: 'Widely adopted',
        c: 'Rarely field-tested',
        e: 'Legally required',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Technique Evidence'],
        explanation: 'Two literature reviews of 73 and 102 papers found that most proposed prioritization techniques lack ' +
            'evaluation in real industrial settings. Scalability is their main limit.'
    },
    {
        setup: 'You look for research guidance on how to run a proof of concept for a customer.',
        question: 'What guidance does the published research give?',
        a: 'Detailed playbooks',
        b: 'Fixed timelines',
        c: 'Little guidance',
        e: 'Required metrics',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Proof of Concept'],
        explanation: 'Proofs of concept are conceptually underdefined. The literature describes their outcomes but rarely ' +
            'their process. This comes from one research group, and one of its papers is a preprint.'
    },
    {
        setup: 'Interview studies asked startup teams about the technical debt in their early products.',
        question: 'Why did the startups take on that debt?',
        a: 'Pure accident',
        b: 'Weak skills',
        c: 'Deliberate trade-off',
        e: 'Investor rules',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Startups'],
        explanation: 'Startups take on technical debt on purpose to reach a good-enough level. They trade speed to market ' +
            'against restructuring later. The finding comes from interview and grounded-theory studies.'
    },
    {
        setup: 'A study of 86 startups measured where their technical debt piled up.',
        question: 'Which area held the most debt?',
        a: 'User docs',
        b: 'System design',
        c: 'Test code',
        e: 'Package versions',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Debt Location'],
        explanation: 'Across 86 startup cases, most technical debt accumulated in testing, and larger startup teams ' +
            'accumulated more of it.'
    },
    {
        setup: 'A team must choose a prototype, a minimum viable product, a proof of concept or a wireframe to test an idea.',
        question: 'How was that choice made in practice?',
        a: 'Architect alone',
        b: 'Sales alone',
        c: 'Joint decision',
        e: 'Fixed policy',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Experiment Objects'],
        explanation: 'In eight companies, the choice of experiment object was a collaborative decision oriented to the ' +
            'customer. No single role or fixed rule made it.'
    },
    {
        setup: 'You price 20 fixed bids and set contingency from the average overrun.',
        question: 'What does the fat tail mean for that plan?',
        a: 'Too much cover',
        b: 'Exact cover',
        c: 'Too little cover',
        e: 'Double cover',
        mmr: 400,
        tags: ['Overruns & Failure Rates', 'Contingency Planning'],
        explanation: 'Overruns follow a power law, so a few projects overrun by extreme amounts. A contingency set from a normal-curve average underestimates the chance of a very large overrun.'
    },
    {
        setup: 'Your fixed-price offshore project passed its technical checks. The client now tests it against real business needs.',
        question: 'Which contract type scored higher on client validation?',
        a: 'Fixed-price',
        b: 'Outcome-based',
        c: 'Time-and-materials',
        e: 'Penalty-based',
        mmr: 400,
        tags: ['Contracts & Bidding', 'Validation Quality'],
        explanation: 'Fixed-price contracts gave the best design verification quality, cost and schedule performance at one vendor. Time-and-materials and hybrid contracts gave higher client validation quality. The fixed-price quality advantage is technical, not universal.'
    },
    {
        setup: 'A client asks how strong the evidence is that requirements volatility drives overruns.',
        question: 'What kind of study supports the volatility overrun link?',
        a: 'Trials',
        b: 'Experiments',
        c: 'Surveys',
        e: 'Simulations',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Evidence Strength'],
        explanation: 'The link between requirements volatility and schedule and cost overrun is survey-based. It is a consistent association, not a controlled experiment.'
    },
    {
        setup: 'A client board wants research to rank in-house, open source and outsourced components on cost and quality.',
        question: 'What can the review of 24 studies support?',
        a: 'Open source cheapest',
        b: 'In-house best',
        c: 'Unclear verdict',
        e: 'Outsourcing fastest',
        mmr: 400,
        tags: ['Build or Buy', 'Evidence Limits'],
        explanation: 'A review of 24 primary studies found little evidence on how component origin changes cost, time or quality. The gap is in the evidence. It does not say the options perform the same.'
    },
    {
        setup: 'A client asks whether to prototype or specify a small tool. Your teammate says prototyping costs more effort.',
        question: 'How did prototyping effort compare in the seven-team study?',
        a: '45% more',
        b: 'About equal',
        c: '45% less',
        e: '90% less',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Prototype Effort'],
        explanation: 'Prototyping took about 45 percent less effort than specifying, with lower functionality and robustness. The 1984 experiment used small teams and one small product, and specifying produced more coherent designs.'
    },
    {
        setup: 'A paper blames bespoke work and fast decisions for the fat IT overrun tail.',
        question: 'How strong is that causal explanation?',
        a: 'Data-proven',
        b: 'Refuted',
        c: 'Unproven',
        e: 'Irrelevant',
        mmr: 400,
        tags: ['Overruns & Failure Rates', 'Tail Causes'],
        explanation: 'The authors name bespoke work and fast decisions as likely causes, but their data does not prove them. The tail itself is measured, the causes are not.'
    },
    {
        setup: 'A client asks you to design a two-step bidding round. They want the lowest fair winning price.',
        question: 'Which starting scope cut winning prices by about 40%?',
        a: 'Reduced specification',
        b: 'Verbal brief',
        c: 'Full specification',
        e: 'Prototype scope',
        mmr: 400,
        tags: ['Contracts & Bidding', 'Bid Format'],
        explanation: 'Starting from the full specification and then asking for a reduced one gave winning prices about 40 percent lower than starting from the reduced one. The evidence is 30 outsourcing companies in one project.'
    },
    {
        setup: 'A client applies the change request defect link to every industry it works in.',
        question: 'What evidence base produced the change request defect link?',
        a: 'Thousands of projects',
        b: 'One survey',
        c: 'Four e-commerce projects',
        e: 'A meta-analysis',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Evidence Base'],
        explanation: 'The correlation between client change requests and defects came from four e-commerce projects with 30 releases. It is a narrow base for claims about other industries.'
    },
    {
        setup: 'You propose an optimization model to choose component sources for a client. Their architects shrug.',
        question: 'How widely do firms use research sourcing models?',
        a: 'Universally',
        b: 'Mostly',
        c: 'Rarely',
        e: 'Routinely',
        mmr: 400,
        tags: ['Build or Buy', 'Research vs Practice'],
        explanation: 'A survey with 188 responses and 22 industrial cases found that sourcing decisions rest mainly on expert judgment. The optimization methods from research are rarely used in industry.'
    },
    {
        setup: 'Lab studies compared low and high-fidelity prototypes of web sites, voice systems and a floor scrubber.',
        question: 'What differed between the two fidelity levels?',
        a: 'Problem types',
        b: 'Nothing measurable',
        c: 'Error counts',
        e: 'User populations',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Prototype Fidelity'],
        explanation: 'Low and high-fidelity prototypes uncovered substantially the same usability problems. Error counts differed a little in some studies. The problem types did not.'
    },
    {
        setup: 'An independent survey counted cancelled plus delivered but unsuccessful projects.',
        question: 'What range did that combined share fall in?',
        a: '5 to 10%',
        b: '60 to 70%',
        c: '26 to 34%',
        e: '85 to 95%',
        mmr: 400,
        tags: ['Overruns & Failure Rates', 'Unsuccessful Share'],
        explanation: 'A global survey of IT departments found cancelled plus delivered but unsuccessful projects at 26 to 34 percent. That is well below the CHAOS figures, but still high for an applied discipline.'
    },
    {
        setup: 'A vendor manager argues that quality pays off equally on every contract type.',
        question: 'Where did higher quality fail to lift vendor margins?',
        a: 'Fixed-price projects',
        b: 'Both types',
        c: 'Time-and-materials projects',
        e: 'Neither type',
        mmr: 400,
        tags: ['Contracts & Bidding', 'Vendor Margins'],
        explanation: 'At one Indian vendor, higher quality went with higher margins only on fixed-price projects. On time-and-materials projects it did not lift margins. The data covers 100 projects at one vendor.'
    },
    {
        setup: 'A teammate insists that fix cost rises a hundredfold from design to release, as a constant law.',
        question: 'What did 171 projects show about that hundredfold law?',
        a: 'Confirmed exactly',
        b: 'Tenfold instead',
        c: 'Mixed ratios',
        e: 'Thousandfold instead',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Delayed Issues'],
        explanation: 'Across 171 projects from 2006 to 2014, later-phase effort was not consistently or substantially greater. The authors say the effect can occur in some kinds of project, so it is not a constant.'
    },
    {
        setup: 'In 22 industrial sourcing cases, people judged each final decision afterwards as positive, negative or neither.',
        question: 'How did negative judgments compare with positive ones?',
        a: 'Far fewer',
        b: 'Equal',
        c: 'Slightly more',
        e: 'Ten times more',
        mmr: 400,
        tags: ['Build or Buy', 'Hindsight Judgments'],
        explanation: 'Of 22 cases, nine final decisions were perceived negatively and seven positively. The case survey reports perceptions, not measured outcomes.'
    },
    {
        setup: 'Testers liked a low-fidelity tabletop prototype\'s interactions. A teammate assumes the real system will feel the same.',
        question: 'Do low-fidelity interaction findings carry over?',
        a: 'Always',
        b: 'Never',
        c: 'Partly',
        e: 'Reversed',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Feedback Type'],
        explanation: 'Low-fidelity prototypes draw more new ideas and kinds of feedback. One study warns that high-level interactions seen on a low-fidelity prototype do not always carry over to the real system. The samples were small.'
    },
    {
        setup: 'A survey lists clear requirements as a top success factor for software projects.',
        question: 'What kind of evidence is that ranking?',
        a: 'Measured effect',
        b: 'Controlled trial',
        c: 'Perceived importance',
        e: 'Cost model',
        mmr: 400,
        tags: ['Overruns & Failure Rates', 'Evidence Type'],
        explanation: 'Rankings of success factors are perceived factors from practitioners and reviews, not measured effects. They do not show how much each factor changes outcomes.'
    },
    {
        setup: 'A client calls every outsourcing renegotiation a sign of vendor opportunism.',
        question: 'What did flexibility clauses go with in renegotiations?',
        a: 'Vendor-only value gains',
        b: 'Client value losses',
        c: 'Mutual value gains',
        e: 'Opportunistic vendor grabs',
        mmr: 400,
        tags: ['Contracts & Bidding', 'Renegotiation'],
        explanation: 'In 141 IT outsourcing contracts, flexibility provisions, termination-for-convenience rights and know-how reuse rights went with renegotiations that improved value for both parties. A renegotiation is not by itself a sign of opportunism.'
    },
    {
        setup: 'A client wants a research prioritization technique for 5,000 requirements.',
        question: 'What do reviews name as these techniques\' main limit?',
        a: 'Accuracy',
        b: 'Licensing',
        c: 'Scalability',
        e: 'Price',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Technique Limits'],
        explanation: 'Two literature reviews of 73 and 102 papers found scalability is the main limit of proposed prioritization techniques. Most also lack evaluation in real industrial settings.'
    },
    {
        setup: 'A client asks whether firms that stay with an IT vendor face higher switching costs than those that leave.',
        question: 'How did stayers switching costs compare with switchers costs?',
        a: 'Half as high',
        b: 'Equal',
        c: 'About double',
        e: 'Ten times',
        mmr: 400,
        tags: ['Build or Buy', 'Stayers vs Switchers'],
        explanation: 'In 1,318 US credit unions, switchers faced switching costs about 50 percent lower than stayers, so stayers faced about double. The lock-in effect was about 70 percent of annual professional services spending.'
    },
    {
        setup: 'A second study repeated the parallel versus serial prototyping comparison on a simple mechanical task.',
        question: 'What performance difference did the mechanical task show?',
        a: 'Serial far better',
        b: 'Parallel far better',
        c: 'Equal results',
        e: 'Both failed',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Parallel Prototyping'],
        explanation: 'Parallel prototyping produced better designs for web advertisements and student design competitions. A second study on a simple mechanical task found no performance difference, so the benefit has a boundary.'
    },
    {
        setup: 'A manager says added people always delay a project. You add them early, and tasks run in parallel.',
        question: 'What did simulations predict for that schedule?',
        a: 'Long delay',
        b: 'Short delay',
        c: 'On schedule',
        e: 'Cancellation',
        mmr: 400,
        tags: ['Overruns & Failure Rates', 'Early Staffing'],
        explanation: 'Simulations found that added staff delay a project only when they join after a certain point and tasks are sequential. Cost still rises. The evidence comes from simulations.'
    },
    {
        setup: 'A client argues that task complexity alone, not market volatility, makes fixed price unattractive in large deals.',
        question: 'Did volatility\'s effect survive controls for task complexity?',
        a: 'It vanished',
        b: 'It reversed',
        c: 'It held',
        e: 'It doubled',
        mmr: 400,
        tags: ['Contracts & Bidding', 'Business Volatility'],
        explanation: 'In 455 strategic outsourcing contracts, volatility and ambiguity still made fixed-price compensation less attractive after controls for asset specificity, task complexity and relational factors. The contracts were all over 15 million dollars.'
    },
    {
        setup: 'A client generalizes the shifting prioritization criteria finding to every project it runs.',
        question: 'How many projects produced the 32,139 decisions?',
        a: 'Many projects',
        b: 'Dozens',
        c: 'Single project',
        e: 'Eleven projects',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Single Project'],
        explanation: 'The 32,139 decisions on 11,110 requirements came from one completed project. The shift in criteria importance is well measured there but not shown across projects.'
    },
    {
        setup: 'A client sourcing team settles build or buy first, then picks in-house or outsourced staff months later.',
        question: 'What did field data show about these two decisions?',
        a: 'Independent',
        b: 'Vendor-driven',
        c: 'Linked',
        e: 'Random',
        mmr: 400,
        tags: ['Build or Buy', 'Joint Decisions'],
        explanation: 'Field data on business decisions found that build or buy and in-house or outsource interact, so firms make them together. The evidence comes from one research group.'
    },
    {
        setup: 'A founder argues that an MVP that taught nothing about customers was wasted money.',
        question: 'What other MVP value did startup case studies find?',
        a: 'None at all',
        b: 'Tax credits',
        c: 'Cost saving',
        e: 'Patent claims',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'MVP Roles'],
        explanation: 'Beyond validated learning, startup MVPs also served product design, communication and cost saving. The entrepreneurs were not fully aware of these roles. The evidence is case studies of a few startups.'
    },
    {
        setup: 'Studies disagree on whether percent cost overrun rises or falls with project size.',
        question: 'Which size measure showed overrun rising with size?',
        a: 'Estimated cost',
        b: 'Neither measure',
        c: 'Actual cost',
        e: 'Both measures',
        mmr: 400,
        tags: ['Overruns & Failure Rates', 'Actual Cost Sizing'],
        explanation: 'Studies that measure size by actual cost find percent overrun rising with size. Studies that use estimated cost find it falling or flat, so the size effect is partly an artifact.'
    },
    {
        setup: 'A client faces high uncertainty about its future IT needs. Legal wants every contingency written down.',
        question: 'How complete do firms write contracts under high uncertainty?',
        a: 'More complete',
        b: 'Equally complete',
        c: 'Less complete',
        e: 'Verbal only',
        mmr: 400,
        tags: ['Contracts & Bidding', 'Contract Completeness'],
        explanation: 'Firms write less complete IT outsourcing contracts when uncertainty is high. They write more complete ones when they see the outsourcing as permanent. The sample size is not reported.'
    },
    {
        setup: 'A ministry asks whether contract type alone explains public project success.',
        question: 'What else did a review credit for the contract difference?',
        a: 'Lower prices',
        b: 'Bigger teams',
        c: 'Agile practices',
        e: 'Longer timelines',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Contract Type'],
        explanation: 'Flexible scope and frequent delivery raised success in 35 Norwegian public-sector projects. A review names agile practices as part of the contract-type difference, so contract type is not the whole story.'
    },
    {
        setup: 'A client CEO cites one study where outsourcing won and wants to outsource all development.',
        question: 'What does the outsourcing evidence actually support?',
        a: 'Universal outsourcing',
        b: 'Universal in-house',
        c: 'Situational fit',
        e: 'Even split',
        mmr: 400,
        tags: ['Build or Buy', 'Sourcing Fit'],
        explanation: 'Studies found that neither outsourcing nor in-house work performs better by itself. The outcome depends on how well the choice fits the transaction and the firm. Neither study is about software sourcing alone.'
    },
    {
        setup: 'A mapping study reviewed 33 MVP papers from 2013 to 2020.',
        question: 'Which MVP stages did that research concentrate on?',
        a: 'Scaling and operations',
        b: 'Pricing and contracting',
        c: 'Ideating and evaluating',
        e: 'Hiring and onboarding',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'MVP Research'],
        explanation: 'MVP research concentrates on ideation and end-user evaluation, such as usability tests, A/B tests and usage data. It gives little evidence on technical feasibility. One research group did the review, and many studies lacked rigor.'
    },
    {
        setup: 'A preprint studied 1,355 public IT projects with an average spend of 130 million dollars.',
        question: 'What was the typical project\'s cost overrun?',
        a: 'About 24%',
        b: 'About 50%',
        c: 'About zero',
        e: 'About 100%',
        mmr: 400,
        tags: ['Overruns & Failure Rates', 'Typical Cost Overrun'],
        explanation: 'The typical project had no cost overrun, while the typical schedule overrun was about 24 percent. 18 percent still overran cost by more than 25 percent.'
    },
    {
        setup: 'Your firm has three prior contracts with this client. Each new contract adds more contingency clauses and task detail.',
        question: 'How do contingency planning and task description behave together?',
        a: 'As substitutes',
        b: 'In conflict',
        c: 'As complements',
        e: 'Independently',
        mmr: 400,
        tags: ['Contracts & Bidding', 'Repeat Contracts'],
        explanation: 'In 386 IT services contracts, repeat contracting went with more contingency planning, and contingency planning and task description behaved as complements. Trust from repeat work did not reduce contract detail.'
    },
    {
        setup: 'Requirements risk is high on an outsourced build. The provider runs continuous requirements analysis.',
        question: 'How did risk change continuous analysis\'s negative effect?',
        a: 'It grew',
        b: 'It doubled',
        c: 'It shrank',
        e: 'It held',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Continuous Analysis'],
        explanation: 'In 60 outsourced projects, the negative effect of continuous analysis shrank when requirements risk was high, while the positive effect of joint decision making grew.'
    },
    {
        setup: 'A popular GitHub project your client relies on lost its core developers. The client asks about its odds.',
        question: 'What share of abandoned popular projects survived?',
        a: 'None',
        b: 'About 5%',
        c: 'About 41%',
        e: 'All of them',
        mmr: 400,
        tags: ['Build or Buy', 'Project Survival'],
        explanation: 'Of 1,932 popular GitHub projects, 16 percent were abandoned, and 41 percent of those survived through new core developers. Abandonment is common, but it is not always final.'
    },
    {
        setup: 'Your client plans a student hackathon and expects most of the projects to keep going.',
        question: 'How many student hackathon projects continued at six months?',
        a: 'Most',
        b: 'About half',
        c: 'Almost none',
        e: 'About a quarter',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Hackathon Survival'],
        explanation: 'Only about 7 percent of student hackathon projects showed repository activity six months after the event. The sample covers 11,889 US projects that had GitHub repositories.'
    },
    {
        setup: 'You negotiate a public IT contract with a budget target and a schedule target.',
        question: 'Which target needs the larger buffer?',
        a: 'Budget',
        b: 'Equal buffers',
        c: 'Schedule',
        e: 'Neither',
        mmr: 400,
        tags: ['Overruns & Failure Rates', 'Contract Buffers'],
        explanation: 'In delivered IT projects, schedule targets are missed more often than budget targets. The evidence is a survey of IT departments and a public-sector preprint.'
    },
    {
        setup: 'Clients across Asia, North America and Europe select offshore vendors.',
        question: 'Which selection factors were common to all three regions?',
        a: 'Brand and size',
        b: 'Culture and language',
        c: 'Cost and skills',
        e: 'Location and timezone',
        mmr: 400,
        tags: ['Contracts & Bidding', 'Vendor Selection'],
        explanation: 'A 20-year literature review found that infrastructure, cost saving and skilled people were key vendor selection factors common across Asia, North America and Europe. The review covers offshore software outsourcing studies.'
    },
    {
        setup: 'In a waterfall project, a change request corrects an incorrect requirement.',
        question: 'Besides more defects, what did such corrections trigger?',
        a: 'Shorter schedules',
        b: 'Lower effort',
        c: 'New requirements',
        e: 'Fewer reviews',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Incorrect Requirements'],
        explanation: 'In 49 waterfall projects at one CMMI level 5 organization, change requests for incorrect requirements increased defects and led to more new requirements. The result comes from one organization.'
    },
    {
        setup: 'Your client maintains a widely used npm package and plans to stop work on it.',
        question: 'Which step speeds removal of the package by dependents?',
        a: 'Quiet archiving',
        b: 'Version bump',
        c: 'Explicit end-of-life',
        e: 'New maintainer',
        mmr: 400,
        tags: ['Build or Buy', 'End-of-life Notice'],
        explanation: 'An analysis of widely used npm packages found that dependents often ignore abandonment, but remove a package significantly faster when its end-of-life status is stated explicitly. The result covers one ecosystem.'
    },
    {
        setup: 'A client says its hackathon repository holds mostly code from the event itself.',
        question: 'How much hackathon repository code came from the event?',
        a: 'About 90%',
        b: 'About 50%',
        c: 'About 9%',
        e: 'About 75%',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Hackathon Reuse'],
        explanation: 'Code created during the event was only about 9 percent of the code in hackathon repositories. About a third of event code was later reused elsewhere.'
    },
    {
        setup: 'A survey linked shorter IT projects with meeting their budget targets.',
        question: 'What did it find for schedule targets?',
        a: 'Strong link',
        b: 'Reverse link',
        c: 'Equivocal evidence',
        e: 'Perfect link',
        mmr: 400,
        tags: ['Overruns & Failure Rates', 'Schedule Evidence'],
        explanation: 'Shorter projects met budget targets more often. The evidence for schedule targets was equivocal.'
    },
    {
        setup: 'A client plans a reverse auction, where suppliers bid prices down live, for hardware supply.',
        question: 'Which auction format raised supplier suspicion most?',
        a: 'Sealed-bid format',
        b: 'Rank-only format',
        c: 'Open-bid format',
        e: 'Negotiated format',
        mmr: 400,
        tags: ['Contracts & Bidding', 'Reverse Auctions'],
        explanation: 'Reverse auctions raised supplier suspicions of buyer opportunism, most in open-bid formats and after large price drops. Aggressive bidding also soured the supplier\'s view. The evidence is industrial sourcing, not software services.'
    },
    {
        setup: 'A client applies the eight-organization agile prioritization findings to sprint story selection.',
        question: 'Which prioritization level did that study actually cover?',
        a: 'Sprint level',
        b: 'Code level',
        c: 'Release level',
        e: 'Daily level',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Study Level'],
        explanation: 'The cross-case study of eight organizations covered release and inter-iteration prioritization, not sprint-level story selection. Its finding that agile assumptions did not hold everywhere stays at that level.'
    },
    {
        setup: 'A client lead says bloated dependencies get cleaned up naturally over time.',
        question: 'What share of bloated direct dependencies stayed bloated?',
        a: 'About 10%',
        b: 'About 30%',
        c: 'About 90%',
        e: 'About 50%',
        mmr: 400,
        tags: ['Build or Buy', 'Bloat Persistence'],
        explanation: 'In 435 Java projects, 89.2 percent of bloated direct dependencies stayed bloated, and 22 percent of dependency updates were on bloated ones. Bloat stays and keeps costing update work.'
    },
    {
        setup: 'A teammate cites 1990s studies showing evolutionary prototyping is hard to control. Your project uses agile methods.',
        question: 'What limits applying those prototyping studies today?',
        a: 'Tiny samples',
        b: 'Wrong industry',
        c: 'Predate agile',
        e: 'Retracted papers',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Evolutionary Prototyping'],
        explanation: 'Evolutionary prototyping projects were harder to control than fixed-specification projects. All three supporting studies predate agile methods, so the finding may not carry over to agile work.'
    },
    {
        setup: 'A paper on 1,471 ICT projects says 8 in 10 miss estimates by over 10 percent.',
        question: 'Where does that 8 in 10 figure come from?',
        a: 'This dataset',
        b: 'Many groups',
        c: 'Earlier research',
        e: 'Vendor surveys',
        mmr: 400,
        tags: ['Overruns & Failure Rates', 'Figure Source'],
        explanation: 'The 8 in 10 figure is restated from the research group\'s earlier work, not derived from the 1,471-project dataset. It rests on one research group.'
    },
    {
        setup: 'A teammate says reverse auctions always damage relations. Your client\'s auction will already have many bidders.',
        question: 'Which other factor went with better supplier relations?',
        a: 'Open pricing',
        b: 'Lower stakes',
        c: 'Procedural fairness',
        e: 'Fewer rounds',
        mmr: 400,
        tags: ['Contracts & Bidding', 'Auction Design'],
        explanation: 'In industrial procurement, more bidders, higher stakes, less price visibility and procedural fairness went with better buyer-supplier relationships. The effect depends on design, so a reverse auction does not always damage the relationship.'
    },
    {
        setup: 'A product lead applies Kano decay findings from hotel and car studies to software.',
        question: 'What differs across fields in the Kano comparison?',
        a: 'Survey wording',
        b: 'Sample size',
        c: 'Change speed',
        e: 'Currency used',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Field Differences'],
        explanation: 'The comparison of Kano studies covered many industrial fields, and fields change at different paces. So trajectories partly confirmed in one field do not transfer directly to software.'
    },
    {
        setup: 'Inertia slows the first cloud move of one client. A second client already runs several cloud systems.',
        question: 'Whom did inertia affect in the study?',
        a: 'Adopters only',
        b: 'Both groups',
        c: 'Non-adopters only',
        e: 'Neither group',
        mmr: 400,
        tags: ['Build or Buy', 'Inertia Boundary'],
        explanation: 'A study of 157 adopting and 24 non-adopting organizations found that inertia affected non-adopters but not previous adopters. Status quo bias holds back the first move, not later ones.'
    },
    {
        setup: 'A client wants evidence that organizational causes stop pilots from scaling in software projects.',
        question: 'What sample do those pilot scaling studies lack?',
        a: 'Construction firms',
        b: 'Pharma firms',
        c: 'Software projects',
        e: 'Manufacturers',
        mmr: 400,
        tags: ['Proofs of Concept & Prototypes', 'Pilot Scaling'],
        explanation: 'Pilots fail to scale mainly for organizational reasons, not technical immaturity. The studies covered manufacturing, pharmaceutical and construction firms, with no software-project sample.'
    },
    {
        setup: 'You want a client budget with a 90 percent chance of holding.',
        question: 'What base-estimate uplift did that need?',
        a: 'About 38%',
        b: 'About 10%',
        c: 'About 110%',
        e: 'About 300%',
        mmr: 400,
        tags: ['Overruns & Failure Rates', 'P90 Uplift'],
        explanation: 'Because public IT costs are heavy-tailed, a 90 percent chance of holding needed an uplift of about 110 percent, against about 38 percent for 80 percent. It is one conference study.'
    },
    {
        setup: 'On an IT services marketplace, a first-time buyer posts a new project.',
        question: 'Which award method do inexperienced buyers tend to choose?',
        a: 'A negotiation',
        b: 'A referral',
        c: 'An auction',
        e: 'A lottery',
        mmr: 400,
        tags: ['Contracts & Bidding', 'Award Method'],
        explanation: 'In 2,081 projects by 91 repeat buyers, inexperienced or dissatisfied buyers chose an auction, while satisfied repeat buyers chose bilateral negotiation. The paper is a working-paper preprint.'
    },
    {
        setup: 'A client hears that agile practices cut overscoping waste at one company.',
        question: 'What kind of waste reduction did that study report?',
        a: 'Measured savings',
        b: 'Audited costs',
        c: 'Perceived reduction',
        e: 'Billed hours',
        mmr: 400,
        tags: ['Scope Change & Prioritization', 'Perceived Waste'],
        explanation: 'At one case company, agile practices made overscoping more manageable and less wasteful. The waste reduction was perceived by staff, not measured.'
    },
    {
        setup: 'A vendor pitches a client one MLOps platform that covers the whole machine learning lifecycle.',
        question: 'What do reviews of MLOps platforms report on coverage?',
        a: 'Full coverage',
        b: 'Most cover all',
        c: 'None cover all',
        e: 'Half cover all',
        mmr: 400,
        tags: ['Build or Buy', 'Platform Coverage'],
        explanation: 'A systematic review, and a review of 13 platforms it cites, found that no single MLOps tool covers the whole lifecycle. Organizations combine several tools.'
    },
];
exports.default = staffQuestions;
