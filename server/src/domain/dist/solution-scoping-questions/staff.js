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
];
exports.default = staffQuestions;
