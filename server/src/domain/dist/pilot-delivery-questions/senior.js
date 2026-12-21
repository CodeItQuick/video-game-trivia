"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorQuestions = [
    {
        setup: 'Before the pilot starts, you can write down success criteria with the customer and measure them later.',
        question: 'What is linked with doing this formally?',
        a: 'More paperwork only',
        b: 'Unchanged outcomes',
        c: 'Better outcomes',
        e: 'Slower delivery',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Pilot Evaluation'],
        explanation: 'A study of 36 Australian companies found that firms which defined success criteria formally and ' +
            'then measured them had better IT project outcomes and used resources better. One later implementation ' +
            'agreed. The link is correlational, so it does not prove that the criteria caused the gains.'
    },
    {
        setup: 'Your project finished on time, on budget and in scope. A teammate calls it a clear success.',
        question: 'What do time, cost and scope fail to capture?',
        a: 'Server costs',
        b: 'Vendor margins',
        c: 'Client usage',
        e: 'Code style',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Project Success'],
        explanation: 'A 2021 systematic review and a 2024 survey of experienced project managers agree that IT project ' +
            'success has no agreed definition. Time, cost and scope alone miss outcomes after the project, such as ' +
            'whether the client uses what was delivered. With objective post-project criteria, the 2024 survey found ' +
            'high success rates, not the failure rates that people often quote.'
    },
    {
        setup: 'You can transfer a system by a manual, a training course, or having the new team watch your team work.',
        question: 'Which mechanism gave the best transition performance?',
        a: 'Written manual',
        b: 'Formal training',
        c: 'Direct observation',
        e: 'Equal results',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Transfer Mechanisms'],
        explanation: 'Laboratory experiments in one 2010 dissertation compared three transfer mechanisms. Observation ' +
            'gave better transition performance than training, and training better than a manual. How codified the ' +
            'knowledge was and how complex the task was changed the size of the gaps. A manual was the weakest of the three.'
    },
    {
        setup: 'Your handover plan relies on documents for technical knowledge. No one from your team will move to the customer support team.',
        question: 'What does research on ERP handovers predict?',
        a: 'Smooth transition',
        b: 'Faster independence',
        c: 'Continued dependence',
        e: 'Fewer incidents',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Formal and Informal'],
        explanation: 'Three ERP cases found that documents were the main carrier of technical knowledge, but without ' +
            'people who moved between teams the support team stayed dependent on the project team. A 2021 model treats ' +
            'documents and personal contact as working together. Knowledge transfer needs both formal and informal mechanisms.'
    },
    {
        setup: 'You plan a long transition of a system to an offshore customer team. Your plan uses one checklist throughout.',
        question: 'How do the risks behave across its phases?',
        a: 'Constant risks',
        b: 'Shrinking risks',
        c: 'Shifting risks',
        e: 'Growing risks',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Transition Phases'],
        explanation: 'A four-year transition from Europe to India moved through four phases, and a utility case moved ' +
            'through three. In both, the knowledge at risk and the decisions needed changed from phase to phase. One ' +
            'checklist for the whole transition misses risks that only appear later.'
    },
    {
        setup: 'The customer replaces the previous vendor with your team. The outgoing vendor must train your engineers.',
        question: 'What threatens this transition most, according to vendor-switch studies?',
        a: 'Tool differences',
        b: 'Time zones',
        c: 'Vendor opportunism',
        e: 'Contract length',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Vendor Switching'],
        explanation: 'A study of three projects with 22 interviews found that opportunism by the outgoing vendor ' +
            'threatened the transition when engineers onboarded their own replacement. The relationship between the ' +
            'two vendors moderated that threat. Relationship factors also appear among the factors for knowledge ' +
            'transfer success in outsourcing.'
    },
    {
        setup: 'Your team ships daily with continuous delivery. A teammate says that the code and the tests are all the documentation needed.',
        question: 'What does research find about knowledge loss here?',
        a: 'Practices prevent it',
        b: 'Tests capture it',
        c: 'It persists',
        e: 'It disappears',
        mmr: 300,
        tags: ['Handover Documentation', 'Documentation'],
        explanation: 'A 2021 mapping of 63 studies found that continuous software development treats documentation as ' +
            'waste and lets it drift from the software. Its practices did not solve knowledge loss during maintenance. ' +
            'Agile practitioners in another survey reported too little documentation in their projects.'
    },
    {
        setup: 'Practitioners rank the qualities of documentation. Up-to-dateness comes near the top of their list.',
        question: 'What do the same practitioners say about outdated documents?',
        a: 'Deletion candidates',
        b: 'Never consult them',
        c: 'Still useful',
        e: 'Actively harmful',
        mmr: 300,
        tags: ['Handover Documentation', 'Staleness'],
        explanation: 'In a survey of 48 professionals, practitioners ranked up-to-dateness among the most important ' +
            'qualities of documentation. The same people said that documents which were not fully current still ' +
            'worked. An industrial case also found that accuracy and current information had the most impact on ' +
            'usefulness. Both statements hold at once.'
    },
    {
        setup: 'Your machine learning pilot works on a laptop. The customer now wants it running inside their existing systems.',
        question: 'Which problems do practitioners name for this deployment step?',
        a: 'Model accuracy only',
        b: 'Licensing fees',
        c: 'Infrastructure and integration',
        e: 'Team size',
        mmr: 300,
        tags: ['Path to Production', 'Legacy Integration'],
        explanation: 'A 2024 survey of 188 respondents in 25 countries named the architecture of production ' +
            'infrastructure and integration with legacy applications as problems of machine learning deployment. A ' +
            'survey of published deployment cases agrees. Model accuracy is not where these projects get stuck.'
    },
    {
        setup: 'A data scientist hands you a working notebook prototype. Your plan budgets two weeks to tidy the code for production.',
        question: 'Why does this plan likely underestimate the work?',
        a: 'Code style rules',
        b: 'Slow reviews',
        c: 'New infrastructure needed',
        e: 'Notebook licensing',
        mmr: 300,
        tags: ['Path to Production', 'Prototype to Production'],
        explanation: 'Interviews with 13 machine learning practitioners in 2026 found that moving a notebook to ' +
            'production repays a debt that the notebook format makes unavoidable. Much of the work is new ' +
            'infrastructure that replaces the oversight the notebook gave. A plan that budgets only for code cleanup ' +
            'underestimates the work. This is one qualitative study.'
    },
];
exports.default = seniorQuestions;
