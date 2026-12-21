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
    {
        setup: 'The customer team will build on your API after handover. You have time for reference pages or code examples.',
        question: 'What do developers lean on most to learn an API?',
        a: 'Reference pages',
        b: 'Video tutorials',
        c: 'Code examples',
        e: 'Release notes',
        mmr: 100,
        tags: ['Handover Documentation', 'Code Examples'],
        explanation: 'Surveys of more than 440 Microsoft developers and other studies found code examples a primary resource for learning an API. Missing or poor examples were a major obstacle. Reference pages alone leave that gap open.'
    },
    {
        setup: 'The customer team asks why the model needs a maintenance budget. Ordinary software they own rarely changes after release.',
        question: 'Why do ML systems carry extra maintenance cost?',
        a: 'Larger code size',
        b: 'Slower hardware',
        c: 'Data dependencies',
        e: 'More licenses',
        mmr: 100,
        tags: ['Path to Production', 'Maintenance Cost'],
        explanation: 'A Google paper from production experience and a 2022 review of 56 papers name risks that ordinary software lacks, such as data dependencies, entanglement and hidden feedback loops. These risks create ongoing maintenance work. Neither source measures how large the cost is.'
    },
    {
        setup: 'The project shipped on time and on budget. A teammate says that settles it as a success.',
        question: 'What does a time, cost and scope check miss?',
        a: 'Team velocity',
        b: 'Budget variance',
        c: 'Client use',
        e: 'Schedule slip',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Defining Success'],
        explanation: 'Reviews and surveys of project managers agree that IT project success has no agreed definition. Judging only on time, cost and scope misses what happens after the project, such as whether the client uses what was delivered.'
    },
    {
        setup: 'You plan training for the customer\'s new system. The options are a lecture, a self-paced module or a workshop.',
        question: 'Which software training format gave better skill retention?',
        a: 'Lecture only',
        b: 'Self-paced module',
        c: 'Hands-on practice',
        e: 'Reading manuals',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Training Format'],
        explanation: 'A field experiment with 160 novice users found that demonstration with practice gave better skill, retention and later satisfaction than lecture or self-paced study. One later study found a tie with instruction, and one found no effect on performance.'
    },
    {
        setup: 'You can teach the customer engineer with a manual, with training, or by letting them watch you work.',
        question: 'Which way of teaching transferred the system best?',
        a: 'Reading manuals',
        b: 'Formal training',
        c: 'Observing experts',
        e: 'Solo practice',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Transfer Mechanisms'],
        explanation: 'Laboratory experiments found that observation gave better transition performance than training, and training better than a manual. A field study of eight offshoring cases pointed the same way. Codification and task complexity changed the size of the gap.'
    },
    {
        setup: 'You review the README of the repository you hand over. It explains what the system does and how to run it.',
        question: 'What do typical READMEs most often leave out?',
        a: 'Install steps',
        b: 'Usage commands',
        c: 'Current status',
        e: 'Feature overview',
        mmr: 100,
        tags: ['Handover Documentation', 'README Content'],
        explanation: 'A study of 393 random GitHub READMEs found that most explain what a project is and how to use it. Fewer than a quarter gave the project status, and many omitted contribution information. Add the status before you leave.'
    },
    {
        setup: 'Your model scored well at go-live. The customer plans to leave it untouched for three years.',
        question: 'What usually happens to the model\'s accuracy over time?',
        a: 'Improves steadily',
        b: 'Stays the same',
        c: 'Declines gradually',
        e: 'Fails instantly',
        mmr: 100,
        tags: ['Path to Production', 'Model Drift'],
        explanation: 'Reviews of drift detection, of medical ML and of 56 implemented clinical models found that a deployed model loses predictive performance as live data moves away from its training data. The model needs ongoing monitoring and updates.'
    },
    {
        setup: 'You want a customer to adopt a new testing practice. Their engineers ask what evidence would convince them.',
        question: 'What evidence do practitioners want most before rollout?',
        a: 'Academic studies',
        b: 'Vendor slides',
        c: 'Local pilot',
        e: 'Analyst rankings',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Technology Transfer'],
        explanation: 'A 2023 survey on technology transfer in software engineering found that practitioners want pilot projects in their own company before a company-wide roll-out. They valued this more than academic empirical evaluation. It is one mixed-methods survey.'
    },
    {
        setup: 'The customer\'s staff took a two-day course before go-live. A month later, you ask how they actually learned the system.',
        question: 'From whom do most staff learn a new system?',
        a: 'Formal trainers',
        b: 'Written manuals',
        c: 'Peer colleagues',
        e: 'Vendor staff',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'On-the-Job Learning'],
        explanation: 'Interview studies at Canadian hospitals, Norwegian primary care and German SMEs found that formal training before go-live transferred poorly to daily work. Staff learned the system mainly on the job and from peers. These studies show the pattern, not its size.'
    },
    {
        setup: 'A teammate says that the handover document alone will make the support team independent.',
        question: 'What else does the support team need?',
        a: 'Longer documents',
        b: 'Bigger budgets',
        c: 'Cross-team staff',
        e: 'Stricter contracts',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Formal and Informal'],
        explanation: 'Three ERP cases found that documents carried most technical knowledge after a project. Without people who moved between teams, the support team stayed dependent on the project team. A document alone was not enough.'
    },
    {
        setup: 'A customer engineer is stuck on your system after handover. The docs exist, and a former teammate still sits nearby.',
        question: 'Which source do professional developers prefer for answers?',
        a: 'Written manuals',
        b: 'Wiki pages',
        c: 'Nearby colleagues',
        e: 'Recorded videos',
        mmr: 100,
        tags: ['Handover Documentation', 'Information Sources'],
        explanation: 'Observations of 28 professional developers in seven companies found that they prefer face-to-face communication to documentation. A survey of maintainers also ranked people among the most valued sources beside the code. Leave names, not only documents.'
    },
    {
        setup: 'Your fraud model learns the true label for a transaction only months later. The customer plans to watch accuracy only.',
        question: 'When will accuracy monitoring catch a drop here?',
        a: 'Immediately',
        b: 'Within hours',
        c: 'Too late',
        e: 'Within a day',
        mmr: 100,
        tags: ['Path to Production', 'Delayed Labels'],
        explanation: 'In production, ground-truth labels often arrive late or never. Monitoring that waits for measured accuracy detects a drop late. Studies of deep learning streams and of ad models with delayed feedback agree.'
    },
    {
        setup: 'Your pilot met every technical target. Six months later it still runs at one site only.',
        question: 'Where do studies place the usual cause of stalls?',
        a: 'Hardware limits',
        b: 'Software bugs',
        c: 'Organizational factors',
        e: 'Network speed',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Scale-Up'],
        explanation: 'Qualitative studies of extended reality, mobile robot, smart city and pharmaceutical pilots found that technically successful pilots often stall before wide use. The causes named were mostly organizational: governance, incentives and process change. The studies are interviews and cases, not trials.'
    },
    {
        setup: 'Your team has one sprint before handover. One side wants a simpler interface, the other a report users need.',
        question: 'Which belief drives intention to use a system more?',
        a: 'Ease of use',
        b: 'Visual appeal',
        c: 'Perceived usefulness',
        e: 'Brand trust',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Usefulness'],
        explanation: 'In 112 users, perceived usefulness was 50 percent more influential on the intention to use than ease of use. Later meta-analyses of consumers, farmers and AI in education agree. Most of this evidence comes from voluntary use.'
    },
    {
        setup: 'Two new engineers join the customer team that will own your system.',
        question: 'What do newcomers rate as the most important onboarding?',
        a: 'Reading wikis',
        b: 'Formal courses',
        c: 'Mentor support',
        e: 'Team lunches',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Mentoring'],
        explanation: 'Newcomers at one agile company reported mentoring as the most important form of onboarding. Mentored students in open-source projects and Microsoft new hires point the same way. The samples are small and few.'
    },
    {
        setup: 'The customer files bug reports against your handover documents. You sort the reports by type.',
        question: 'Which documentation defect type will likely dominate?',
        a: 'Spelling errors',
        b: 'Broken formatting',
        c: 'Missing content',
        e: 'Translation errors',
        mmr: 100,
        tags: ['Handover Documentation', 'Documentation Defects'],
        explanation: 'In one industrial system, 86 of 101 documentation defects were content defects. Missing documentation led, then erroneous code examples and outdated content. This is one system, so treat it as a likely pattern.'
    },
    {
        setup: 'You join a customer that runs ten models in production. You assume someone already watches each of them.',
        question: 'How many production models do teams leave unmonitored?',
        a: 'Almost none',
        b: 'Only one',
        c: 'Large numbers',
        e: 'All of them',
        mmr: 100,
        tags: ['Path to Production', 'Model Monitoring'],
        explanation: 'A survey of 188 practitioners in 25 countries and a study of eight deployed systems found that many production models are not monitored. A review of four clinical LLM deployments found no post-deployment monitoring at all.'
    },
    {
        setup: 'A teammate says the pilot only needs to show that the technology works. The business benefits will follow by themselves.',
        question: 'Which pilot aim moves to scale more often?',
        a: 'Technical proof',
        b: 'Demo polish',
        c: 'Business value',
        e: 'Feature coverage',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Pilot Design'],
        explanation: 'Studies of smart city and pharmaceutical AI initiatives found that pilots run to prove business value, with an impact assessment that decides the scale-up, moved to scale more often. Pilots that only proved the technology worked stalled more. The evidence is qualitative.'
    },
    {
        setup: 'Use of the new expense system is mandatory. The client points at full login counts and says users accept it.',
        question: 'What does high mandatory use mainly show?',
        a: 'User acceptance',
        b: 'User satisfaction',
        c: 'Mere compliance',
        e: 'Effective use',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Mandatory Use'],
        explanation: 'Studies of bank employees, a mandatory expense system and a village finance system found that mandatory use shows compliance. It does not show that users accept the system or use it well.'
    },
    {
        setup: 'One customer engineer gets a mentor. Another starts on the project alone.',
        question: 'Who becomes an active contributor sooner?',
        a: 'The solo engineer',
        b: 'Neither, equally',
        c: 'The mentored engineer',
        e: 'Whoever is senior',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Mentoring'],
        explanation: 'In nine open-source projects, students who received deliberate mentoring became active earlier than those without it. A study of good first issues also linked expert involvement to successful contributions.'
    },
    {
        setup: 'At handover, the customer asks why your team chose a message queue. Nobody wrote the reasons down.',
        question: 'How often do practitioners document design rationale?',
        a: 'Always',
        b: 'Usually',
        c: 'Rarely',
        e: 'Often',
        mmr: 100,
        tags: ['Handover Documentation', 'Design Rationale'],
        explanation: 'Practitioners value design rationale and use it to reason about decisions, but they rarely document it. They cite missing standards, time and budget pressure, and doubt that the benefit repays the cost. Several industrial studies agree.'
    },
    {
        setup: 'Your handover plan includes a check that live data still looks like the training data. The customer calls it standard practice.',
        question: 'How common is drift monitoring in practice?',
        a: 'Nearly universal',
        b: 'Very common',
        c: 'Quite rare',
        e: 'About half',
        mmr: 100,
        tags: ['Path to Production', 'Model Monitoring'],
        explanation: 'A survey of 188 practitioners and a study of eight deployed ML systems found that drift monitoring is rare. Many production models have no monitoring at all, so the customer team probably does not run a drift check yet.'
    },
    {
        setup: 'The pilot is in trouble. The client sponsor says they already spent too much to stop now.',
        question: 'What does a higher sunk cost do to funding?',
        a: 'Zero effect',
        b: 'Earlier stops',
        c: 'More continuation',
        e: 'Smaller budgets',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Escalation'],
        explanation: 'Experiments in four countries found that a higher sunk cost made decision makers more willing to keep funding a troubled IT project. The evidence comes from laboratory and role-play experiments.'
    },
    {
        setup: 'The customer\'s analysts push back on the new reporting tool. They spent years building macros in the old one.',
        question: 'What is a central cause of this pushback?',
        a: 'Personality type',
        b: 'Job seniority',
        c: 'Transition costs',
        e: 'Screen layout',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'User Resistance'],
        explanation: 'Studies of enterprise system roll-outs and hospital roll-outs found that switching costs were a central cause of user resistance. Switching costs are the effort and losses of moving to the new system. Perceived value and organizational support for change reduced resistance.'
    },
    {
        setup: 'The customer lead picks first tasks for a new engineer based only on delivery value.',
        question: 'Besides learning, what do first tasks shape?',
        a: 'Salary level',
        b: 'Typing speed',
        c: 'Their confidence',
        e: 'Job title',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Newcomer Tasks'],
        explanation: 'A Microsoft study of developers and managers found that the tasks given to a newcomer shaped learning, confidence and socialization. The study used interviews and surveys at one company.'
    },
    {
        setup: 'Your handover repository has a docs folder. A teammate says outdated references are rare in maintained projects.',
        question: 'How common were outdated references across GitHub projects?',
        a: 'Almost none',
        b: 'A tenth',
        c: 'Most projects',
        e: 'Only abandoned ones',
        mmr: 100,
        tags: ['Handover Documentation', 'Outdated References'],
        explanation: 'A 2023 study of over 3,000 GitHub projects found that most contained at least one outdated reference in their documentation at some point. The study counts references, not wrong instructions. Outdated references are the normal case.'
    },
    {
        setup: 'A teammate says a deployed model runs itself, so the customer needs no one assigned to it.',
        question: 'What does keeping a production model running involve?',
        a: 'No ongoing work',
        b: 'Yearly retraining only',
        c: 'Ongoing team work',
        e: 'Vendor support only',
        mmr: 100,
        tags: ['Path to Production', 'Model Operations'],
        explanation: 'Interviews with 18 ML engineers and a study of eight deployed systems found that operating a model is iterative, manual team work. Teams ran on-call rotations, wrote rules and guardrails and inspected data quality alerts. Practice ranged from ad hoc work to automated pipelines.'
    },
    {
        setup: 'After the pilot, the project team calls it a success. The sponsor and the users are not so sure.',
        question: 'Why do these groups judge the same pilot differently?',
        a: 'Missing data',
        b: 'Poor memory',
        c: 'Different criteria',
        e: 'Office politics',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Stakeholder Views'],
        explanation: 'Reviews and surveys of thousands of stakeholders found that groups judge project success by different criteria. Project teams stress execution efficiency, sponsors stress long-term impact, and users stress service and satisfaction.'
    },
    {
        setup: 'Warehouse staff resist the new picking system. A manager says they just hate change.',
        question: 'What do resisting users mostly object to?',
        a: 'Any change',
        b: 'The vendor',
        c: 'Changed routines',
        e: 'The trainers',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'User Resistance'],
        explanation: 'A study of 106 HR system users and a classic case analysis found that users resisted the changes a system made to their routines and work context. The interaction of system and context explained resistance better than people or the system alone.'
    },
    {
        setup: 'Your system depends on an open-source library. The truck factor counts the developers whose loss would stall a project.',
        question: 'What truck factor do most open-source projects have?',
        a: 'Ten or more',
        b: 'Five to nine',
        c: 'One or two',
        e: 'Three or four',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Truck Factor'],
        explanation: 'In 2016, 65 percent of 133 popular GitHub projects had a truck factor of two or less. A 2025 study found most of over 36,000 projects relied on one core developer. No closed-source sample was found.'
    },
    {
        setup: 'The customer opens the system to internal contributors. Your CONTRIBUTING file covers code style, review rules and commit format.',
        question: 'What do contribution guides most often fail to explain?',
        a: 'Code style',
        b: 'Review rules',
        c: 'Task selection',
        e: 'Commit format',
        mmr: 100,
        tags: ['Handover Documentation', 'Contribution Guides'],
        explanation: 'A study of CONTRIBUTING files in 500 open-source projects found that more than 75 percent gave no guidance on how to choose a task or set up a workspace. Those are the barriers newcomers meet first. The evidence is from open source.'
    },
    {
        setup: 'Your customer\'s last ML project never reached production. Their CTO blames the model.',
        question: 'Where do many ML deployment problems start?',
        a: 'Algorithm choice',
        b: 'Hardware limits',
        c: 'Team organization',
        e: 'Language choice',
        mmr: 100,
        tags: ['Path to Production', 'Organizational Silos'],
        explanation: 'MLOps community talks, interviews with ML experts and a literature review found that many deployment problems are socio-technical. They come from organization and management, with ML experts who work in silos apart from the project and the customer.'
    },
    {
        setup: 'The business case lists five benefits. After kickoff, nobody looks at the list again.',
        question: 'What predicts more realized benefits from IT projects?',
        a: 'Longer business cases',
        b: 'Bigger budgets',
        c: 'Benefit tracking',
        e: 'More features',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Benefits Management'],
        explanation: 'A review of 47 studies and surveys of hundreds of projects found that organizations that manage benefits through the whole project realize more of them. Writing benefits only in the business case is not enough. The findings are correlational.'
    },
    {
        setup: 'Nurses copy patient data into a spreadsheet to skip slow screens in the new system. It saves them time today.',
        question: 'What do workarounds like this carry over time?',
        a: 'Only benefits',
        b: 'No effect',
        c: 'Long-term costs',
        e: 'Faster adoption',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Workarounds'],
        explanation: 'Studies of enterprise systems, health records and content management found that workarounds helped their users in the short term. Over time they carried costs for performance and for the organization, including safety risks in health records.'
    },
    {
        setup: 'A core developer leaves an open-source project that your customer uses.',
        question: 'What happens to project throughput after that departure?',
        a: 'It rises',
        b: 'It holds steady',
        c: 'It declines',
        e: 'It varies randomly',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Developer Turnover'],
        explanation: 'Studies of tens of thousands of open-source repositories found that throughput and quality declined after core developers left. The knowledge areas they knew best lost the most activity. The evidence is from open-source projects.'
    },
    {
        setup: 'Customer developers complain about the API documentation you hand over. You must fix the worst problems first.',
        question: 'Which API documentation problems do developers rate most severe?',
        a: 'Dated styling',
        b: 'Font choice',
        c: 'Ambiguous content',
        e: 'Page colors',
        mmr: 100,
        tags: ['Handover Documentation', 'API Documentation'],
        explanation: 'Surveys of 323 professional developers found ambiguity, incompleteness and incorrectness the most severe API documentation problems. Many problems were severe enough to make developers switch to a different API. Fix content before looks.'
    },
    {
        setup: 'The customer team expects to maintain mostly model code after the handover. You look at what their ML system contains.',
        question: 'What makes up most of an ML-enabled system?',
        a: 'Model code',
        b: 'Training data files',
        c: 'Traditional code',
        e: 'Config files',
        mmr: 100,
        tags: ['Path to Production', 'System Composition'],
        explanation: 'A study of 2,928 open-source ML-enabled systems found that they consist mainly of traditional source code, not model code. The customer team will maintain ordinary software above all. This is one study of open-source systems.'
    },
    {
        setup: 'Your client listed benefits at project start. You ask who will track them through to delivery.',
        question: 'How many organizations manage benefits to realization?',
        a: 'Nearly all',
        b: 'Most',
        c: 'Very few',
        e: 'About half',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Benefits Management'],
        explanation: 'A review of 47 studies and surveys in the UK and Australia found that most organizations identify benefits at the start of an IT project. Few manage those benefits through to realization.'
    },
    {
        setup: 'Users at your customer keep a paper log beside the new system. You want to know why.',
        question: 'What mainly causes workarounds like this paper log?',
        a: 'Lazy users',
        b: 'Old hardware',
        c: 'System misfit',
        e: 'Bad managers',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Workarounds'],
        explanation: 'Studies of content management users, Dutch and English hospitals and Romanian employees found that workarounds came mainly from misfits between the system and the work. Low satisfaction with the information the system gave also drove them.'
    },
    {
        setup: 'You want the customer engineers to pick up the tacit knowledge of your team, its unwritten know-how.',
        question: 'How do software teams mainly share tacit knowledge?',
        a: 'Written wikis',
        b: 'Recorded videos',
        c: 'Social interaction',
        e: 'Formal exams',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Tacit Knowledge'],
        explanation: 'Studies of 48 software teams in Irish companies found that teams acquired and shared tacit knowledge mainly through good-quality social interaction. The data was self-reported, from one research group.'
    },
    {
        setup: 'Your README holds the commands to build and deploy the system. The customer team will rename files later.',
        question: 'What tends to happen to README commands over time?',
        a: 'Stay accurate',
        b: 'Update automatically',
        c: 'Drift unrepaired',
        e: 'Get deleted',
        mmr: 100,
        tags: ['Handover Documentation', 'README Drift'],
        explanation: 'An analysis of executable README instructions found that they drift from the repository when its files change. The drift was rarely repaired. Commands in a README need an owner or a check.'
    },
    {
        setup: 'You ask a customer\'s ML engineers which problem costs them the most. A manager guesses it is deployment.',
        question: 'Which problem do ML practitioners rank first?',
        a: 'Deployment',
        b: 'Model choice',
        c: 'Data quality',
        e: 'Hardware cost',
        mmr: 100,
        tags: ['Path to Production', 'Data Quality'],
        explanation: 'A survey of 331 professionals in 63 countries named data, its quality and its management, as the most prominent problem in building ML systems, ahead of deployment. Focus groups also ranked pre-processing as the main source of ML code debt.'
    },
    {
        setup: 'A small pilot cut handling time by 30 percent. The client plans the full rollout budget on that number.',
        question: 'How do effects at scale compare with pilot effects?',
        a: 'Larger',
        b: 'Equal',
        c: 'Smaller',
        e: 'Unrelated',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Scale-Up Effects'],
        explanation: 'Trials of nudges, tutoring, online courses and obesity programs found that effects measured in small pilots are usually larger than the same intervention delivers at scale. This evidence comes from behavioral, education and health programs, not IT systems.'
    },
    {
        setup: 'The customer named one super user per team for go-live. A super user is a local expert who helps peers.',
        question: 'When do super users actually help adoption?',
        a: 'When appointed',
        b: 'When senior',
        c: 'When proactive',
        e: 'When popular',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Super Users'],
        explanation: 'Studies of EHR super users and reviews of champions found that they helped only when they were proactive, explained and shared information, and had a mandate, time and training. Their presence alone did not predict success.'
    },
    {
        setup: 'A customer manager expects a new hire to match the old team within one week.',
        question: 'How long does ramp-up to full productivity usually take?',
        a: 'A few days',
        b: 'One week',
        c: 'Weeks to months',
        e: 'Several years',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Ramp-Up'],
        explanation: 'Microsoft product groups found that new developers took weeks to months to reach the productivity of existing staff. Ramp-up was longer in larger and legacy projects.'
    },
    {
        setup: 'A customer manager asks why an agile team writes any documents at all. Your team kept a few.',
        question: 'Which reason do agile teams give for documenting?',
        a: 'Filling templates',
        b: 'Tool defaults',
        c: 'Governance needs',
        e: 'Billing hours',
        mmr: 100,
        tags: ['Handover Documentation', 'Agile Documentation'],
        explanation: 'Grounded theory studies of 58 practitioners and 19 teams found that agile teams document for specific reasons. These include customer change decisions, business terminology, work with non-agile teams, quality assurance and governance. Documentation follows a purpose.'
    },
    {
        setup: 'A new customer says its ML operations are mature. You find hand-run scripts and no shared pipeline.',
        question: 'Where does MLOps adoption stand in most companies?',
        a: 'Fully mature',
        b: 'Mostly automated',
        c: 'Early stage',
        e: 'Declining',
        mmr: 100,
        tags: ['Path to Production', 'MLOps Maturity'],
        explanation: 'Multi-case studies of seven and of fourteen companies, a review of 30 papers and a 2024 survey found that MLOps adoption is at an early stage in most companies. Companies move through maturity stages that start with ad hoc work.'
    },
    {
        setup: 'Your project went live, and the client team moves straight on to the next one.',
        question: 'How many organizations formally review finished IT projects?',
        a: 'Every one',
        b: 'Most',
        c: 'Very few',
        e: 'Over half',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Post-Project Review'],
        explanation: 'Surveys and case studies across several countries found that few organizations formally evaluate IT projects after implementation. When they do, the main purpose is to close the project, not to learn and improve.'
    },
    {
        setup: 'Half of one customer team uses the new tool daily. The other half ignores it.',
        question: 'What shapes a person\'s use of a new system?',
        a: 'Their hometown',
        b: 'Their commute',
        c: 'Their network',
        e: 'Their salary',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Peer Influence'],
        explanation: 'Studies of employees, nurses and physicians found that a person\'s use of a new system depended on the people in that person\'s network. It also depended on whether peers shared the belief that the system was useful.'
    },
    {
        setup: 'A customer manager says that a formal training course is what makes onboarding succeed.',
        question: 'What predicts onboarding success more than training?',
        a: 'Longer courses',
        b: 'Exam scores',
        c: 'Mentor support',
        e: 'Prior degrees',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Onboarding Support'],
        explanation: 'A survey of 102 software professionals found that support for new hires, such as a mentor, mattered more than formal training. Microsoft new hires also named a mentor among the things that shortened ramp-up.'
    },
    {
        setup: 'A teammate says that giving maintainers UML diagrams makes their changes faster.',
        question: 'What did UML documentation improve in maintenance experiments?',
        a: 'Change speed',
        b: 'Team morale',
        c: 'Change correctness',
        e: 'Nothing measurable',
        mmr: 100,
        tags: ['Handover Documentation', 'Design Diagrams'],
        explanation: 'Controlled experiments found that UML design documentation improved the correctness of complex maintenance changes. It did not save time. Expect better changes, not faster ones.'
    },
    {
        setup: 'Your customer\'s AI project failed last year. Their team says the only cause was a weak model.',
        question: 'What else do experts link to AI project failure?',
        a: 'Office distractions',
        b: 'Cloud vendor outages',
        c: 'Unrealistic expectations',
        e: 'Programming language',
        mmr: 100,
        tags: ['Path to Production', 'Failure Causes'],
        explanation: 'Expert interviews and RAND interviews with data scientists and engineers traced AI project failure to organizational causes as well as technical ones. They named unrealistic expectations, problems with the use case, organizational constraints and missing key resources.'
    },
    {
        setup: 'In the first week of the pilot, use of the new dashboard was very high. The client wants to report that number.',
        question: 'Why can first-week use overstate lasting use?',
        a: 'Logging errors',
        b: 'Seasonal demand',
        c: 'Novelty effect',
        e: 'Survey bias',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Pilot Evaluation'],
        explanation: 'Studies of public displays, gamified courses, activity trackers and online experiments found that early use is raised by a novelty effect that fades. A short evaluation can overstate the use that lasts. No enterprise system pilot was among the studies.'
    },
    {
        setup: 'The business case promised savings from your system. A year after go-live, you ask who tracks them.',
        question: 'How often do organizations track IT benefits to realization?',
        a: 'Almost always',
        b: 'Usually',
        c: 'Quite rarely',
        e: 'Half the time',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Benefits Tracking'],
        explanation: 'Surveys in the UK, Benelux, Australia and South Africa, and a review of 47 studies, found that few organizations managed IT benefits through to realization. Benefits monitoring rarely continued after the business case.'
    },
    {
        setup: 'Your product moves to a customer team that never worked on it before.',
        question: 'What happens to defect inflow just after the transfer?',
        a: 'It falls',
        b: 'It stays flat',
        c: 'It rises',
        e: 'It disappears',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Product Transfer'],
        explanation: 'Product transfers inside Ericsson showed defect inflow rising and defect resolution slowing during and just after the transfer. The evidence comes from one company and one research group.'
    },
    {
        setup: 'You hand over incident runbooks to the customer on-call rota. A new junior engineer joins it next month.',
        question: 'Who suffers most when runbooks lack detail?',
        a: 'Senior responders',
        b: 'Team managers',
        c: 'Junior responders',
        e: 'Nobody',
        mmr: 100,
        tags: ['Handover Documentation', 'Runbooks'],
        explanation: 'Studies of troubleshooting guides and security playbooks found that runbooks are often incomplete or not detailed enough for real use. The gap hurts new and junior responders most. Write runbooks for the newest person on the rota.'
    },
    {
        setup: 'A hospital customer wants to deploy a published clinical prediction model. A colleague assumes it was tested at other hospitals.',
        question: 'How often are clinical prediction models externally validated?',
        a: 'Almost always',
        b: 'About half',
        c: 'Quite rarely',
        e: 'Never',
        mmr: 100,
        tags: ['Path to Production', 'External Validation'],
        explanation: 'A follow-up of a random sample of 109 clinical prediction models found that 17 percent were externally validated, and one had an impact assessment. Reviews of psychiatric and of implemented models found the same pattern.'
    },
    {
        setup: 'Your pilot report rests on a user survey. Users say they use the tool every day.',
        question: 'How well does self-reported use match logged use?',
        a: 'Perfectly',
        b: 'Closely',
        c: 'Moderately',
        e: 'Never',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Usage Measures'],
        explanation: 'A meta-analysis of 106 effect sizes and studies of managers and households found that self-reported use correlates only moderately with logged use. A pilot judged on surveys can misstate how much the system is really used.'
    },
    {
        setup: 'Your project closes next week. You propose a structured look back at its results and lessons.',
        question: 'How common are substantive post-implementation reviews of IT projects?',
        a: 'Nearly universal',
        b: 'Very common',
        c: 'Fairly uncommon',
        e: 'Legally required',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Project Reviews'],
        explanation: 'Studies of global firms, IT specialists and R&D projects found that few organizations conducted a substantive post-implementation review. In one study, four in five organizations had no post-project reviews.'
    },
    {
        setup: 'Two customer teams receive the same handover from you. One team has far stronger IT skills.',
        question: 'Which team will absorb more of your knowledge?',
        a: 'Neither, equally',
        b: 'The weaker team',
        c: 'The stronger team',
        e: 'The larger team',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Absorptive Capacity'],
        explanation: 'Studies of IS outsourcing and ERP projects found that a receiver takes in more knowledge when it has more prior knowledge and stronger IT staff. One study of management consulting outside IS did not find this.'
    },
    {
        setup: 'The customer team works from user stories after handover. Nobody records decisions beyond the story cards.',
        question: 'What do agile teams report from documentation debt?',
        a: 'Faster delivery',
        b: 'Fewer meetings',
        c: 'More rework',
        e: 'Higher morale',
        mmr: 100,
        tags: ['Handover Documentation', 'Documentation Debt'],
        explanation: 'Practitioner surveys and interviews link documentation debt strongly to requirements problems. Agile teams that work from user stories report it as a source of rework and lost knowledge. The evidence is survey and case based.'
    },
    {
        setup: 'Your model goes into the hospital\'s electronic health record next week. The ward manager asks what usually goes wrong.',
        question: 'Which problem do EHR model rollouts report?',
        a: 'Server outages',
        b: 'Licensing fees',
        c: 'Alert fatigue',
        e: 'Data loss',
        mmr: 100,
        tags: ['Path to Production', 'Clinical Rollout'],
        explanation: 'A review of 44 studies of prediction models in the electronic health record named alert fatigue, lack of training and extra work for the care team. Most of the studies were observational.'
    },
    {
        setup: 'In the pilot survey, most users said they intend to keep using the tool.',
        question: 'How good a stand-in is intention for actual use?',
        a: 'Excellent',
        b: 'Very good',
        c: 'Poor',
        e: 'Exact',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Usage Measures'],
        explanation: 'A review of technology acceptance research and a study with logged e-learning use found that stated intention is not a good stand-in for actual use. A meta-analysis of 113 studies found mixed results.'
    },
    {
        setup: 'The new system went live three months ago. The old system was due to switch off, but staff still use it.',
        question: 'What often keeps a legacy system running?',
        a: 'License terms',
        b: 'Server costs',
        c: 'Old habits',
        e: 'Vendor demands',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Legacy Retirement'],
        explanation: 'Case studies of system discontinuance found that retiring a legacy system often stalled after the new one went live. Legacy habits and interdependencies with other systems kept the old one in use.'
    },
    {
        setup: 'You pair program with a customer engineer for the last month. Two people write code together at one machine.',
        question: 'What does pairing raise within a team?',
        a: 'Merge conflicts',
        b: 'Defect counts',
        c: 'Knowledge transfer',
        e: 'Meeting load',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Pair Programming'],
        explanation: 'Experiments and industrial case studies found that pair programming raised knowledge transfer within a team. Pairs spent extra effort on their first tasks while they learned to work together.'
    },
    {
        setup: 'Your model scored 98 percent on its test set. A teammate says that proves it is ready for production.',
        question: 'What common fault can inflate an offline score?',
        a: 'Slow inference',
        b: 'Large model',
        c: 'Data leakage',
        e: 'Old hardware',
        mmr: 100,
        tags: ['Path to Production', 'Data Leakage'],
        explanation: 'A study of over 100,000 public notebooks and a review of leakage scenarios found that leakage between training and test data is common. Leakage inflates offline accuracy, so a model can reach production on an overstated score.'
    },
    {
        setup: 'Your digital health pilot ends next month. The client asks what helped other pilots reach national scale.',
        question: 'What facilitator do scaled digital health pilots share?',
        a: 'Bigger servers',
        b: 'Lower prices',
        c: 'Committed champions',
        e: 'More features',
        mmr: 100,
        tags: ['Pilots & Success Criteria', 'Champions'],
        explanation: 'Cases and reviews from low and middle income countries found that digital health pilots that reached scale had leaders who advocated for their value. Committed stakeholders were the most cited facilitator of sustained use.'
    },
    {
        setup: 'The system is live. A teammate says the project is done and the whole team can leave now.',
        question: 'What predicts enterprise system performance after go-live?',
        a: 'A clean launch',
        b: 'Final sign-off',
        c: 'Ongoing support',
        e: 'Team departure',
        mmr: 100,
        tags: ['Go-Live & Adoption', 'Ongoing Support'],
        explanation: 'Surveys of ERP systems in Korea and in Saudi SMEs found that continuous improvement and ongoing organizational support after go-live predicted system performance. A 2023 review also named post-implementation training among the top success factors. These studies are correlational.'
    },
    {
        setup: 'Only you know several files of the system. A teammate suggests that the customer engineers review your changes.',
        question: 'What does code review spread across developers?',
        a: 'Merge conflicts',
        b: 'Build time',
        c: 'File knowledge',
        e: 'Test coverage',
        mmr: 100,
        tags: ['Handover & Knowledge Transfer', 'Code Review'],
        explanation: 'Analyses of open-source projects found that code review spread file knowledge across developers. It reduced the number of files at risk when a developer left. The evidence comes from one research group.'
    },
    {
        setup: 'Your customer picked an LLM because it tops public benchmarks. They plan no tests of their own.',
        question: 'What do LLM teams build besides public benchmarks?',
        a: 'Nothing extra',
        b: 'Bigger prompts',
        c: 'Own evaluations',
        e: 'Vendor contracts',
        mmr: 100,
        tags: ['Path to Production', 'LLM Evaluation'],
        explanation: 'A study of 189 practitioner videos and a synthesis from industry practice found that public benchmarks do not tell a team how its LLM application will perform. Teams build evaluations for their own use case.'
    },
    {
        setup: 'Your customer wants to rebuild a research deep learning model in its own codebase. They expect a quick port.',
        question: 'What makes reimplementing a research model hard?',
        a: 'Too much documentation',
        b: 'Fixed requirements',
        c: 'Thin documentation',
        e: 'Cheap testing',
        mmr: 100,
        tags: ['Path to Production', 'Model Reimplementation'],
        explanation: 'A computer vision case study found that reimplementing a research model is hard. The reference models were under-documented, the requirements changed, and implementation and testing cost a lot. A workshop at a consulting company adds that notebooks lacked support for engineering practice.'
    },
    {
        setup: 'You look for research on testing an ML system after deployment. You expect as much as for model testing.',
        question: 'Which ML test topic has the least research?',
        a: 'Model accuracy',
        b: 'Model robustness',
        c: 'Model monitoring',
        e: 'Model fairness',
        mmr: 100,
        tags: ['Path to Production', 'Test Research'],
        explanation: 'A 2023 survey of 93 studies and a 2024 report found that ML test and evaluation research concentrates on the model as a component. Integration, deployment and post-deployment stages are little studied. This describes the literature, not practice.'
    },
];
exports.default = juniorQuestions;
