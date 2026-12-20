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
];
exports.default = staffQuestions;
