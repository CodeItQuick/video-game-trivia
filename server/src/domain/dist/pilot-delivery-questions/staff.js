"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'You look for a proven process model and a measure of information loss for software handovers.',
        question: 'What does the research base offer?',
        a: 'Several models',
        b: 'Industry standard',
        c: 'Neither exists',
        e: 'Both validated',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Evidence Base'],
        explanation: 'A thesis over 61 companies and a 2026 systematic review of 48 studies, a preprint, both found ' +
            'software handover under-researched. No current process model and no measurement of information loss ' +
            'exist. A team that wants either must build its own and say so.'
    },
    {
        setup: 'In an IT outsourcing transition, you split effort between planning, knowledge transfer and the retained customer team.',
        question: 'Which matters most to transition performance?',
        a: 'Detailed planning',
        b: 'Retained organization',
        c: 'Knowledge transfer',
        e: 'Contract terms',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Knowledge Transfer'],
        explanation: 'A global offshore engagement with 25 interviews found knowledge transfer the hardest part of the ' +
            'transition. With transition governance, it mattered more to transition performance than planning or the ' +
            'retained organization. A four-year case and a 2020 review chapter agree.'
    },
    {
        setup: 'A service design team hands its work to the engineers who will build it. You must pick what to transfer.',
        question: 'Which artefacts carry the most knowledge across that handover?',
        a: 'Meeting minutes',
        b: 'Style guides',
        c: 'Service vision',
        e: 'Org charts',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Artefacts'],
        explanation: 'A 2022 systematic review of 41 studies on service design handover found that the service vision, ' +
            'the product backlog and the concept or prototype carried the most knowledge from design to ' +
            'implementation. Minutes and guides record activity, but they do not carry the intent.'
    },
    {
        setup: 'You assign experts to every starter task for the new customer engineers. More of their contributions succeed.',
        question: 'What did that study find about newcomer retention?',
        a: 'It rose',
        b: 'Stayed flat',
        c: 'It fell',
        e: 'Not tracked',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Expert Involvement'],
        explanation: 'A 2023 study of 48,402 starter issues in 964 repositories found that expert involvement went with ' +
            'more successful contributions but lower newcomer retention. The data is correlational, so it does not ' +
            'show why. Help that makes the first task succeed does not by itself keep the newcomer.'
    },
    {
        setup: 'Your team plans a machine learning deployment and wants to staff the single hardest stage heavily.',
        question: 'Where do practitioners report the deployment problems?',
        a: 'Data collection only',
        b: 'Model training only',
        c: 'Throughout deployment',
        e: 'Monitoring only',
        mmr: 400,
        tags: ['Path to Production', 'Deployment Stages'],
        explanation: 'A survey of published deployment cases, a meta-summary of 50 papers covering over 4,758 ' +
            'practitioners and an MLOps review all found problems at every stage of moving machine learning into ' +
            'production. There is no single bottleneck to staff against.'
    },
    {
        setup: 'A board member says 95 percent of enterprise generative AI pilots fail. You review the field evidence.',
        question: 'What do studies of enterprise projects find?',
        a: 'Nearly all fail',
        b: 'Most reach production',
        c: 'Most stay pilots',
        e: 'Half reach production',
        mmr: 400,
        tags: ['Path to Production', 'Pilot Scale-up'],
        explanation: 'A 2025 study of 31 enterprise generative AI projects and a 2026 synthesis, a preprint, found that ' +
            'most projects stayed at the proof-of-concept stage. The 95 percent figure traces to one industry report ' +
            'that measured profit and loss impact, not failure. Neither source sampled projects systematically.'
    },
    {
        setup: 'You want a software engineering practice adopted across a customer company. You can offer research results or a local pilot.',
        question: 'What do industry practitioners prefer before company-wide rollout?',
        a: 'Published studies',
        b: 'Vendor demos',
        c: 'Company-specific pilots',
        e: 'Analyst reports',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Pilot Design'],
        explanation: 'A 2023 mixed-methods survey on technology transfer in software engineering found that industry ' +
            'practitioners wanted company-specific pilot projects before a company-wide roll-out. They wanted those ' +
            'more than academic empirical evaluation.'
    },
    {
        setup: 'A proof of concept settled your architecture choice. Months later, nobody can find why that option won.',
        question: 'What does the literature on proofs of concept describe?',
        a: 'Detailed processes',
        b: 'Standard templates',
        c: 'Mostly outcomes',
        e: 'Decision records',
        mmr: 400,
        tags: ['Path to Production', 'Decision Records'],
        explanation: 'A 2026 systematic review of academic and grey literature, a preprint, found that writing on ' +
            'proofs of concept describes their outcomes but rarely their process. A proof of concept can drive an ' +
            'architectural decision without leaving a durable record. Write down what it tested and what it decided.'
    },
    {
        setup: 'A consultant says a poor handoff between project phases causes most later scope drift.',
        question: 'How well established is that causal link?',
        a: 'Firmly proven',
        b: 'Widely replicated',
        c: 'Weakly established',
        e: 'Disproven',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Evidence Base'],
        explanation: 'A 2026 systematic review of 48 studies, a preprint, found the causal link between handoff quality ' +
            'and later scope drift weakly established. That is a statement about the literature. It does not show ' +
            'that handoffs do not matter, only that the claim outruns its evidence.'
    },
    {
        setup: 'Two practitioners argue about a pilot. One wants a real production use case from day one, the other no time pressure.',
        question: 'What does survey evidence say about this disagreement?',
        a: 'Production wins',
        b: 'Patience wins',
        c: 'Both views common',
        e: 'Neither view held',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Technology Transfer'],
        explanation: 'Qualitative answers in a 2023 technology transfer survey showed that practitioners do not agree ' +
            'on what a pilot must be. Some wanted a relevant production use case from the start, and others wanted ' +
            'productive use without time pressure. Agree on which kind of pilot it is before it starts.'
    },
];
exports.default = staffQuestions;
