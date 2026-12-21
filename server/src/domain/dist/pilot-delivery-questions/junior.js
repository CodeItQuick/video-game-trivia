"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorQuestions = [
    {
        setup: 'Your pilot at one customer site went well. A teammate says the same system will now succeed across the whole company.',
        question: 'What do long studies of successful pilots show?',
        a: 'Reliable scale-up',
        b: 'Usual scale-up',
        c: 'Frequent stalling',
        e: 'Instant scale-up',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Pilot Results'],
        explanation: 'Studies of health and care technology followed programs for up to three years. Many pilots did not ' +
            'scale up, spread or last, and programs that were complex in several ways rarely became routine service. ' +
            'A pilot that worked does not predict success at full scale, because a pilot gets extra support and a ' +
            'protected setting.'
    },
    {
        setup: 'Your manager treats the pilot as a small copy of the full rollout, so the pilot plan is the full plan shrunk.',
        question: 'What does pilot research say about this view?',
        a: 'Accurate model',
        b: 'Smaller risks',
        c: 'Different problems',
        e: 'Same problems',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Pilot Results'],
        explanation: 'Case studies of health information system pilots found that a pilot has problems of its own: ' +
            'scope, unexpected technical faults and keeping users committed. In one case, early faults drove users ' +
            'away, and they did not return after the fixes. A failed pilot can teach almost nothing about the full system.'
    },
    {
        setup: 'Your enterprise system went live last month. The customer asks when the promised benefits will show up.',
        question: 'How long did benefits take in measured rollouts?',
        a: 'Almost instantly',
        b: 'About three weeks',
        c: 'About eighteen months',
        e: 'About three months',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Benefits Realization'],
        explanation: 'Four companies tracked their key figures for 24 months after an ERP go-live. Performance dropped ' +
            'in the first months, and the benefits arrived after 18.5 months on average. Go-live is not the end of a ' +
            'delivery, and a team that leaves at go-live leaves before the benefits arrive.'
    },
    {
        setup: 'After go-live, the customer wants to cut the budget for user learning. The users already finished their initial training.',
        question: 'What does continued user learning tend to change?',
        a: 'Nothing measurable',
        b: 'Only satisfaction',
        c: 'Usage and impact',
        e: 'Only support costs',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'User Learning'],
        explanation: 'Surveys of over 1,400 ERP users found that learning after implementation raised how much people ' +
            'used the system and its impact on their work. The data was self-reported and came from one research ' +
            'group, so take it as a clear direction, not a measured effect size.'
    },
    {
        setup: 'A teammate finds that the handover guide is a year out of date. She says it is now worse than nothing.',
        question: 'What do studies of engineers say about stale documentation?',
        a: 'Worse than none',
        b: 'Always misleading',
        c: 'Often still useful',
        e: 'Safe to delete',
        mmr: 100,
        tags: ['Handover Documentation', 'Staleness'],
        explanation: 'Studies of how software engineers use documentation found that out-of-date documents remained ' +
            'useful in many circumstances. Practitioners called documents that were not fully current an effective ' +
            'resource. This holds for human readers. A model that reads wrong documentation is a different case.'
    },
    {
        setup: 'Your team promises the customer that every code change will come with a matching documentation update.',
        question: 'What does practice usually show about that promise?',
        a: 'Usually kept',
        b: 'Kept by seniors',
        c: 'Updates lag',
        e: 'Kept for APIs',
        mmr: 100,
        tags: ['Handover Documentation', 'Maintenance'],
        explanation: 'Engineers do not update documentation as promptly or as completely as managers ask. Studies from ' +
            '2003 found this, a 2021 mapping of 63 studies named documentation out of sync as a challenge, and a 2023 ' +
            'study of over 3,000 GitHub projects found outdated references common. Plan for drift.'
    },
    {
        setup: 'You leave design documents, a wiki and clean code for the customer team. Months later, they fix a bug.',
        question: 'Which source will their engineers most likely read first?',
        a: 'Design documents',
        b: 'The wiki',
        c: 'Source code',
        e: 'Requirements specification',
        mmr: 100,
        tags: ['Handover Documentation', 'Information Sources'],
        explanation: 'An industrial case with 55 documents, 1,630 revisions and 25 staff found that engineers in ' +
            'maintenance preferred source code as their information source. They consulted technical documentation ' +
            'least. This is one case study, so take it as a likely pattern, not a law.'
    },
    {
        setup: 'A teammate says agile teams need no documentation, because face-to-face conversation replaces it.',
        question: 'What do agile practitioners themselves report?',
        a: 'Too much documentation',
        b: 'Needless overhead',
        c: 'Too little documentation',
        e: 'Conversation suffices',
        mmr: 100,
        tags: ['Handover Documentation', 'Documentation'],
        explanation: 'In a survey of 79 agile practitioners in 13 countries, most rated documentation as important and ' +
            'said that their projects had too little of it. A 2023 review of 74 studies found a minimal level of ' +
            'documentation essential. Working software over documentation never meant no documentation.'
    },
    {
        setup: 'The customer will hire two engineers to own the system after you leave. You can fund one onboarding method.',
        question: 'Which method do newcomers rate as most important?',
        a: 'Recorded videos',
        b: 'Written guides',
        c: 'Personal mentoring',
        e: 'Training courses',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Mentoring'],
        explanation: 'At one agile company, newcomers named mentoring as the most important part of onboarding, in 39 ' +
            'survey answers and 18 interviews. Mentored students in nine open-source projects tell the same story. ' +
            'The samples are small, but they point one way.'
    },
    {
        setup: 'Two new engineers join the customer team. One gets a named mentor, and the other gets the wiki link.',
        question: 'Who usually becomes active in the codebase sooner?',
        a: 'The wiki reader',
        b: 'Equal timing',
        c: 'The mentored engineer',
        e: 'Whoever is senior',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Mentoring'],
        explanation: 'In nine open-source projects with more than 120 students, newcomers who got deliberate mentoring ' +
            'became active earlier than newcomers who entered without it. Across 48,402 starter issues, expert ' +
            'involvement also went with successful contributions.'
    },
];
exports.default = juniorQuestions;
