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
    {
        setup: 'A client plans a care system that touches staff, patients and billing. Their small pilot at one clinic worked.',
        question: 'How often do such complex programs become routine?',
        a: 'Almost always',
        b: 'About half',
        c: 'Almost never',
        e: 'Most of them',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Scale-Up'],
        explanation: 'Studies followed six health and care technology programs for up to three years. Many pilots did not scale up, spread or last, and programs complex in several domains rarely, if ever, became routine service. The evidence comes from health and care technology.'
    },
    {
        setup: 'Your customer\'s ERP system went live last week. Order processing got slower, and the plant manager is worried.',
        question: 'What shape does performance usually follow after go-live?',
        a: 'Instant gain',
        b: 'Permanent drop',
        c: 'Temporary dip',
        e: 'No change',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Performance Curve'],
        explanation: 'At one manufacturer and in four ERP companies, performance dropped right after go-live. It then improved along a learning curve until it passed the level before adoption. This evidence describes the shape of the curve, not how long it lasts.'
    },
    {
        setup: 'Your engagement ends in two months. The customer has not named who will maintain the system.',
        question: 'When should the customer name its maintainers?',
        a: 'At handover',
        b: 'After go-live',
        c: 'Right away',
        e: 'Never formally',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Maintenance Team'],
        explanation: 'A study of 30 agile teams found that including the maintenance staff in development improved the handover. A case at ABB advised naming the maintenance staff as early as possible. The evidence is a small set of studies.'
    },
    {
        setup: 'The customer lead asks your team to keep the runbook current with every release after handover.',
        question: 'How promptly do engineers usually update such documents?',
        a: 'Same day',
        b: 'Before release',
        c: 'With delays',
        e: 'Every commit',
        mmr: 100,
        tags: ['Handover Documentation', 'Maintenance'],
        explanation: 'Engineers do not update documentation as promptly or as completely as managers advocate. Studies from 2003, a 2021 mapping of 63 studies and over 3,000 GitHub projects agree. Plan for lag rather than promise instant updates.'
    },
    {
        setup: 'Your team is moving a customer model into production. The lead plans extra staff for the deployment step alone.',
        question: 'Where do ML practitioners hit production problems?',
        a: 'Deployment only',
        b: 'Training only',
        c: 'Every stage',
        e: 'Data collection',
        mmr: 100,
        tags: ['Path to Production', 'Deployment Stages'],
        explanation: 'Deployment case reports, a meta-summary of 50 papers and an MLOps review found problems at every stage of moving machine learning into production. No single step holds all the risk, so extra staff on one step leaves the others exposed.'
    },
    {
        setup: 'Your pilot hit a serious technical fault in week one and never recovered. The client asks what it showed.',
        question: 'What can a failed pilot usually teach?',
        a: 'Nearly everything',
        b: 'About half',
        c: 'Almost nothing',
        e: 'Most things',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Pilot Scope'],
        explanation: 'Case studies of health information system pilots found that a pilot has its own problems of scope, technical faults and user commitment. A pilot that fails on those problems can teach almost nothing about the full system. The cases come from Denmark and Australia.'
    },
    {
        setup: 'Before go-live, the customer\'s users rated the new system highly. Two weeks after go-live, a new survey goes out.',
        question: 'How do user attitudes usually move in early shakedown?',
        a: 'Sharply higher',
        b: 'About unchanged',
        c: 'Noticeably lower',
        e: 'Slightly higher',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'User Attitudes'],
        explanation: 'Studies at an aircraft maker, a flawed ERP integration and a VA health record transition found that attitudes, self-efficacy and perceived value fell from before go-live to the early shakedown phase. In the VA case, usability declines lasted to one year.'
    },
    {
        setup: 'A teammate says that handovers fail only because of missing documents.',
        question: 'Which other core handover problem do studies name?',
        a: 'Too much testing',
        b: 'Fast releases',
        c: 'Poor communication',
        e: 'Small teams',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Knowledge Gaps'],
        explanation: 'Studies of five IT organizations, later extended to 61 companies, named insufficient communication as a core handover problem. The list also holds missing system and domain knowledge, inadequate documentation and changes that are hard to track.'
    },
    {
        setup: 'The customer team has your design wiki and the code. A wiki page and the code disagree about a timeout.',
        question: 'Which source will maintainers treat as the truth?',
        a: 'Design wiki',
        b: 'Release notes',
        c: 'Source code',
        e: 'Ticket history',
        mmr: 100,
        tags: ['Handover Documentation', 'Source of Truth'],
        explanation: 'Interviews with maintainers found that they use documentation but do not necessarily trust it. They treat the source code as the primary source of truth. Documentation still helps, but code wins a conflict.'
    },
    {
        setup: 'Your notebook prototype works. A teammate says production is just a code cleanup, so the plan budgets only for restructuring.',
        question: 'How does a cleanup-only budget usually turn out?',
        a: 'About right',
        b: 'Too generous',
        c: 'Too small',
        e: 'Not needed',
        mmr: 100,
        tags: ['Path to Production', 'Prototype to Production'],
        explanation: 'Interviews with 13 practitioners and a workshop at a consulting company found that the notebook format builds up a debt that production must repay. A plan that budgets only for code restructuring underestimates the work. The evidence is two qualitative studies.'
    },
    {
        setup: 'Your pilot ended without a formal evaluation. The client team liked it, but nobody wrote down the results.',
        question: 'What happens most often to unevaluated pilots?',
        a: 'Faster funding',
        b: 'Automatic rollout',
        c: 'Blocked continuation',
        e: 'Wider adoption',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Pilot Evaluation'],
        explanation: 'In one hospital pilot, no formal evaluation meant that leaders and users never saw its value, and the pilot did not continue. Public IT projects also spent few resources to evaluate their benefits. The evidence is one pilot case plus a study of 23 projects.'
    },
    {
        setup: 'A clinic switches to a new electronic health record. A doctor says she will never see as many patients again.',
        question: 'What happens to physician productivity in most EHR studies?',
        a: 'Permanent loss',
        b: 'Immediate rise',
        c: 'Temporary drop',
        e: 'No change',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'EHR Productivity'],
        explanation: 'In primary care, orthopaedic and emergency settings, physician productivity usually dropped after an EHR go-live. It returned close to its earlier level within about 6 to 12 months. One emergency department did not recover, so a lasting loss is the exception.'
    },
    {
        setup: 'The customer team reviews the documents you handed over. Some kinds help them far less than others.',
        question: 'Which documents show the largest usefulness gap?',
        a: 'Setup guides',
        b: 'Test logs',
        c: 'Requirements specs',
        e: 'Meeting notes',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Documentation'],
        explanation: 'In a study of 30 agile teams, receiving teams found the largest gaps in the usefulness of design and requirements documentation. A case at ABB also found the transferred documentation lacking.'
    },
    {
        setup: 'Before you leave, you write troubleshooting guides for common incidents. A teammate says on-call engineers never open them.',
        question: 'How did on-call engineers use troubleshooting guides?',
        a: 'Rarely opened',
        b: 'Only seniors',
        c: 'Widely used',
        e: 'Only once',
        mmr: 100,
        tags: ['Handover Documentation', 'Troubleshooting Guides'],
        explanation: 'More than 4,000 troubleshooting guides at Microsoft were mapped to incidents, with feedback from over 400 on-call engineers. The guides were widely used and reduced the effort to mitigate incidents. This evidence comes from one large company.'
    },
    {
        setup: 'A client read that 95 percent of generative AI pilots fail. She asks what usually happens to enterprise generative AI projects.',
        question: 'Where do most enterprise generative AI projects end up?',
        a: 'Failed outright',
        b: 'Full production',
        c: 'Pilot stage',
        e: 'Sold commercially',
        mmr: 100,
        tags: ['Path to Production', 'Pilot Scale-up'],
        explanation: 'Studies of enterprise generative AI projects found that most stay at the proof-of-concept stage. The 95 percent failure figure is not what that evidence shows. Simple, controllable LLM agents do reach production, so the finding covers enterprise generative AI projects only.'
    },
    {
        setup: 'Before the pilot starts, you propose written success criteria. The client says they will know success when they see it.',
        question: 'What do measured success criteria tend to improve?',
        a: 'Nothing measurable',
        b: 'Only morale',
        c: 'Project outcomes',
        e: 'Only paperwork',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Success Criteria'],
        explanation: 'A study of 36 Australian companies found that firms that defined success criteria formally and then measured them had better IT project outcomes and used resources better. Norwegian public projects showed the same for specific, measurable benefits. All of this is correlational.'
    },
    {
        setup: 'The customer\'s users passed the quiz at the end of the course. Your lead says their daily work will now change.',
        question: 'What does workplace training change most reliably?',
        a: 'Job behavior',
        b: 'Team morale',
        c: 'Trainee knowledge',
        e: 'Error rates',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Training Transfer'],
        explanation: 'A meta-analysis of 117 behavior modeling training studies found that training changed knowledge much more than behavior on the job. A 2024 meta-analysis of security training found the same gap. Transfer improved when the supervisors were also trained.'
    },
    {
        setup: 'A customer engineer takes over your service next month. Your lead asks what knowledge matters most.',
        question: 'Which knowledge is most critical in a maintenance transfer?',
        a: 'Contract knowledge',
        b: 'Billing knowledge',
        c: 'Software knowledge',
        e: 'Historical knowledge',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Guided Learning'],
        explanation: 'In five maintenance transfers at a Swiss bank, the most critical knowledge was knowledge of the software itself. Engineers acquired it through guided tasks on real work. A study of pair programming sessions agrees that gaps in system knowledge hurt most.'
    },
];
exports.default = juniorQuestions;
