"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midQuestions = [
    {
        setup: 'Your pilot ended without a formal evaluation. The users liked it, and you expect the customer to continue.',
        question: 'What does pilot research say often happens next?',
        a: 'It continues anyway',
        b: 'It expands quickly',
        c: 'It stalls',
        e: 'Users demand it',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Pilot Continuation'],
        explanation: 'A 2025 hospital pilot did not continue, partly because no formal evaluation showed its value to ' +
            'leaders or users. A 2023 study of 23 public IT projects found that few resources went to evaluating and ' +
            'documenting benefits. Users liking a pilot is not evidence that leaders can act on.'
    },
    {
        setup: 'The system is live, and the customer plans to disband the project team the following week.',
        question: 'What predicts how well the system performs after go-live?',
        a: 'Go-live success',
        b: 'Launch quality',
        c: 'Continued support',
        e: 'Vendor reputation',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Post-Implementation'],
        explanation: 'Surveys of ERP users in Korea and in Saudi small businesses found that continuous improvement ' +
            'and ongoing support after go-live predicted system performance. In the Korean study, initial success did ' +
            'not guarantee later benefit. The work after launch is part of the delivery.'
    },
    {
        setup: 'A colleague says heavy user participation in development will guarantee that the system succeeds.',
        question: 'How large is the measured effect of participation?',
        a: 'Guarantees success',
        b: 'Zero effect',
        c: 'Modest positive',
        e: 'Usually harmful',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Adoption'],
        explanation: 'Meta-analyses of 25 and 82 studies found a small to moderate positive effect of user ' +
            'participation on system success. The effect was stronger on attitudes and satisfaction than on ' +
            'productivity. Participation alone is not enough, and unmanaged participation can cause problems of its own.'
    },
    {
        setup: 'You will hand the system to the customer maintenance staff at the end. Your lead plans to meet them then.',
        question: 'When should the maintenance staff join the work?',
        a: 'At handover',
        b: 'After go-live',
        c: 'Throughout development',
        e: 'After first incident',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Maintenance Team'],
        explanation: 'A study of 30 agile teams found that including the maintenance staff in development improved the ' +
            'handover. A case at ABB advised naming the maintenance staff as early as possible. A first meeting on ' +
            'handover day leaves no time to build their system knowledge.'
    },
    {
        setup: 'Your team hands a system to a maintenance group inside the customer. You want to plan for the usual failures.',
        question: 'Which problem do handover studies name as core?',
        a: 'Too many meetings',
        b: 'Slow hardware',
        c: 'Missing system knowledge',
        e: 'Licensing costs',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Knowledge Gaps'],
        explanation: 'Studies of five IT organizations, later extended to 61 companies, named the core handover ' +
            'problems: insufficient system knowledge, missing domain knowledge, poor communication, inadequate ' +
            'documentation and changes that are hard to track. One ABB case added that nobody planned for maintenance.'
    },
    {
        setup: 'After a handover, the receiving team rates each kind of documentation it got from your team.',
        question: 'Where do receiving teams find the largest gaps?',
        a: 'Code comments',
        b: 'Test reports',
        c: 'Design documentation',
        e: 'Release notes',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Documentation'],
        explanation: 'In a study of 30 agile teams, receiving teams found the largest gaps in how useful the design ' +
            'and requirements documentation was. A case at ABB also found the transferred documentation lacking. ' +
            'Those documents explain why the system is built the way it is, which the code cannot.'
    },
    {
        setup: 'A customer engineer will take over your system. Your plan is a complete handover document and nothing else.',
        question: 'How did engineers acquire software knowledge in maintenance transfers?',
        a: 'Reading the document',
        b: 'Formal classroom training',
        c: 'Guided real tasks',
        e: 'Solo self-study',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Guided Learning'],
        explanation: 'In five maintenance transfers at a Swiss bank, the most critical knowledge was knowledge of the ' +
            'software itself. Engineers acquired it through guided learning tasks on real work, with direction from ' +
            'experts. Laboratory experiments agree that people learn best by observation. A document alone was not enough.'
    },
    {
        setup: 'Your agile team documents little for the customer. You must choose the few things worth writing down.',
        question: 'Which topic do agile teams deliberately document?',
        a: 'Daily standups',
        b: 'Commit history',
        c: 'Business terminology',
        e: 'Sprint velocity',
        mmr: 200,
        tags: ['Handover Documentation', 'Documentation'],
        explanation: 'A grounded theory study of 58 agile practitioners found deliberate reasons to document: customer ' +
            'change decisions, business terminology, work with non-agile teams, quality assurance and governance. A ' +
            'study of 19 teams found similar reasons. Teams that document little still pick what matters.'
    },
    {
        setup: 'You audit the README files in your repositories for references to code that no longer exists.',
        question: 'How common are such outdated references in projects?',
        a: 'Almost none',
        b: 'About a quarter',
        c: 'Most projects',
        e: 'About half',
        mmr: 200,
        tags: ['Handover Documentation', 'Staleness'],
        explanation: 'A 2023 study of over 3,000 GitHub projects found that most contained at least one outdated code ' +
            'reference in their documentation at some point in their history. Drift is the normal state, so a ' +
            'handover plan that assumes current documents will be wrong.'
    },
    {
        setup: 'The customer team lead asks you which first tasks to give the two engineers who will own the system.',
        question: 'What do the first tasks shape for a newcomer?',
        a: 'Only typing speed',
        b: 'Only skills',
        c: 'Learning and confidence',
        e: 'Nothing lasting',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Newcomer Tasks'],
        explanation: 'A Microsoft study interviewed 32 developers and 15 managers, then surveyed 189 developers and 37 ' +
            'managers. It found that the tasks given to a newcomer shaped three things: learning, confidence and ' +
            'socialization. Pick first tasks for what they teach, not only for what they deliver.'
    },
    {
        setup: 'A client wants your health registry pilot at national scale by next year. They ask how long comparable registries took.',
        question: 'How long did one national registry spend in pilots?',
        a: 'Six months',
        b: 'One year',
        c: 'Seven years',
        e: 'Two years',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Scale-Up'],
        explanation: 'A national registry needed seven years of pilots to reach scale. A review of 19 East African studies found no intervention that met its scale-up criteria. These findings come from health and care technology.'
    },
    {
        setup: 'The customer rates the go-live a success because it was on time and on budget. You review results a year later.',
        question: 'How well does early ERP success predict later success?',
        a: 'Very closely',
        b: 'Perfectly',
        c: 'Loosely',
        e: 'Inversely',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Measuring Success'],
        explanation: 'A study of ERP adopters found that success depended on when it was measured, and early success related only loosely to later success. Korean firms also failed to gain benefit after go-live, whatever their initial implementation success.'
    },
    {
        setup: 'Your lead plans to invite the customer maintainers only to the final demo.',
        question: 'How does involving maintainers earlier affect the handover?',
        a: 'Slows it',
        b: 'No effect',
        c: 'Improves it',
        e: 'Confuses it',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Maintenance Team'],
        explanation: 'A study of 30 agile teams found that including the maintenance staff in development improved the handover. A case at ABB advised naming them as early as possible. Both are small samples.'
    },
    {
        setup: 'The customer runs continuous delivery and ships daily. Their lead says the pipeline itself preserves all system knowledge.',
        question: 'What happens to documentation in continuous development?',
        a: 'Stays current',
        b: 'Generated automatically',
        c: 'Drifts away',
        e: 'Gets reviewed',
        mmr: 200,
        tags: ['Handover Documentation', 'Continuous Delivery'],
        explanation: 'A 2021 mapping of 63 studies found that continuous software development treats documentation as waste and lets it drift from the software. Its practices did not solve knowledge loss during maintenance. A pipeline does not carry the reasons.'
    },
    {
        setup: 'Your customer asks you to name the single bottleneck in their ML production process so they can fix it first.',
        question: 'How are production ML problems spread?',
        a: 'At one bottleneck',
        b: 'Mostly in training',
        c: 'Across every stage',
        e: 'Mostly in monitoring',
        mmr: 200,
        tags: ['Path to Production', 'Deployment Stages'],
        explanation: 'Deployment case reports, a meta-summary of 50 papers and an MLOps review found problems at every stage. An interview study of 45 practitioners adds collaboration points at requirements, data and integration. A single fix will not clear the path.'
    },
    {
        setup: 'Your pilot ran without the integration to the patient record. Users had to type data twice.',
        question: 'What did the missing integration shape in hospital pilots?',
        a: 'Server costs',
        b: 'Training length',
        c: 'Overall verdict',
        e: 'Login speed',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Pilot Scope'],
        explanation: 'In two Danish hospital pilots, a missing integration with the patient record added work. That extra work shaped how users judged the whole system. A pilot is not a small copy of a full implementation, and its gaps color the verdict.'
    },
    {
        setup: 'Month one after go-live shows slower order handling. The client wants to roll back to the old system.',
        question: 'Where does the post-go-live learning curve usually end?',
        a: 'Below baseline',
        b: 'At baseline',
        c: 'Above baseline',
        e: 'Still falling',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Performance Curve'],
        explanation: 'At one manufacturer and in four ERP companies, performance dipped after go-live and then improved along a learning curve. It ended above the level before adoption. A rollback in month one judges the system at the bottom of the dip.'
    },
    {
        setup: 'Your last sprint made many small changes with no change log. The customer team takes over next week.',
        question: 'Which core handover problem will they likely face?',
        a: 'Licensing disputes',
        b: 'Slow hardware',
        c: 'Untracked changes',
        e: 'Excess meetings',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Knowledge Gaps'],
        explanation: 'Studies of IT organizations named changes that are hard to track as a core handover problem. The same studies named missing system and domain knowledge, poor communication and inadequate documentation.'
    },
    {
        setup: 'The customer asks which document quality matters most before you leave. A teammate votes for visual polish.',
        question: 'Which document quality do practitioners rank near the top?',
        a: 'Visual polish',
        b: 'Page count',
        c: 'Current content',
        e: 'Strict templates',
        mmr: 200,
        tags: ['Handover Documentation', 'Document Quality'],
        explanation: 'A survey of 48 professionals ranked up-to-dateness among the most important qualities of documentation. In an industrial case, up-to-date information, accuracy and precision had the highest impact on usefulness. The same professionals said outdated documents still work.'
    },
    {
        setup: 'Your customer\'s model works in a sandbox. It must now run inside their twenty-year-old order system.',
        question: 'What do practitioners name as a deployment problem here?',
        a: 'Model accuracy',
        b: 'Office headcount',
        c: 'Legacy integration',
        e: 'Data labeling',
        mmr: 200,
        tags: ['Path to Production', 'Legacy Integration'],
        explanation: 'A survey of 188 respondents in 25 countries and a 2022 case survey named production infrastructure architecture and integration with legacy applications as deployment problems. Papers on AI and legacy systems in 2025 had no data, so the claim rests on the surveys.'
    },
    {
        setup: 'The pilot team kept no record of benefits. Now the client leaders must decide whether to continue.',
        question: 'What does skipping evaluation hide from leaders?',
        a: 'The cost',
        b: 'The schedule',
        c: 'The value',
        e: 'The staffing',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Pilot Evaluation'],
        explanation: 'A hospital pilot with no formal evaluation did not show its value to leaders or users, and this blocked its continuation. Public IT projects also spent few resources to document realized benefits. The evidence is one pilot and 23 projects.'
    },
    {
        setup: 'Three months after an EHR go-live, physician output is still below normal. Leadership asks when it will recover.',
        question: 'By when does physician productivity usually recover after EHR go-live?',
        a: 'Within weeks',
        b: 'After three years',
        c: 'Within a year',
        e: 'Never fully',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'EHR Productivity'],
        explanation: 'Studies across primary care, orthopaedics and emergency departments found that productivity usually returned close to its earlier level within about 6 to 12 months. One emergency department did not recover to baseline. A lasting loss is not the usual case.'
    },
    {
        setup: 'A client asks you for the research-backed process model for software handover.',
        question: 'What does the handover research offer them?',
        a: 'A standard model',
        b: 'Several tested models',
        c: 'No current model',
        e: 'A maturity scale',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Research Gaps'],
        explanation: 'A thesis over 61 companies and a 2026 review of 48 studies found no current process model for software handover. Nobody measured information loss either. The review is a preprint.'
    },
    {
        setup: 'Your handover requirements list every feature. The customer calls performance and reliability important but wrote no targets.',
        question: 'How often do teams leave important quality requirements undocumented?',
        a: 'Almost never',
        b: 'Very rarely',
        c: 'Quite often',
        e: 'Every time',
        mmr: 200,
        tags: ['Handover Documentation', 'Quality Requirements'],
        explanation: 'In 398 responses to a requirements engineering survey, more than 22 percent of respondents did not document maintainability, reliability, usability or performance requirements that they called important. It happens often, not always. Write the targets down at handover.'
    },
    {
        setup: 'A teammate estimates the notebook-to-production work as a tidy-up of the code. You read studies of notebook prototypes.',
        question: 'What does moving a notebook to production repay?',
        a: 'Nothing extra',
        b: 'License costs',
        c: 'Built-up debt',
        e: 'Hardware costs',
        mmr: 200,
        tags: ['Path to Production', 'Prototype to Production'],
        explanation: 'Interviews with 13 practitioners and a consulting workshop found that the notebook format makes a debt unavoidable, and the move to production repays it. A plan that budgets only for code restructuring underestimates the work.'
    },
    {
        setup: 'One public agency wrote its benefits as vague hopes. Another wrote them specific, measurable and owned.',
        question: 'Which kind of benefit was realized more?',
        a: 'Vague ones',
        b: 'Neither kind',
        c: 'Specific ones',
        e: 'Both equally',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Success Criteria'],
        explanation: 'In ten Norwegian public IT projects, benefits that were specific, measurable, accountable and realistically planned were realized more. A study of 36 Australian companies points the same way. All of this is correlational.'
    },
    {
        setup: 'Your training plan for the customer covers screens and menus. A colleague asks how training actually raises system use.',
        question: 'Through what does end-user training mainly raise use?',
        a: 'Fear of audits',
        b: 'Manager pressure',
        c: 'Raised self-confidence',
        e: 'Course length',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Training Mechanism'],
        explanation: 'Surveys of managers, ERP users and IS users, and two field studies, found that training raised use mainly through the user\'s ability and self-efficacy, the belief in their own skill. It also changed the user\'s beliefs about the system. Most studies were cross-sectional.'
    },
    {
        setup: 'You have time to improve only one kind of handover document before you leave.',
        question: 'Which document is most worth improving first?',
        a: 'API references',
        b: 'Install scripts',
        c: 'Design specs',
        e: 'Release notes',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Documentation'],
        explanation: 'Receiving teams in a study of 30 agile teams found the largest usefulness gaps in design and requirements documentation. A case at ABB also found the transferred documentation lacking.'
    },
];
exports.default = midQuestions;
