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
    {
        setup: 'You plan one architecture document for the customer developers, operators and auditors.',
        question: 'What do practitioners say about one document for everyone?',
        a: 'Fits everyone',
        b: 'Saves reviews',
        c: 'Fits poorly',
        e: 'Suits auditors',
        mmr: 200,
        tags: ['Handover Documentation', 'Architecture Documents'],
        explanation: 'A survey of 147 industrial practitioners found that one architecture document for all readers does not fit their specific tasks. They also reported architecture documentation as most often outdated and inconsistent. Shape documents for their readers.'
    },
    {
        setup: 'Your proof of concept settled which database the customer will use. Nobody wrote down how it reached that choice.',
        question: 'What did this proof of concept fail to leave?',
        a: 'Working code',
        b: 'A demo video',
        c: 'A durable record',
        e: 'A test dataset',
        mmr: 200,
        tags: ['Path to Production', 'Decision Records'],
        explanation: 'A 2026 systematic review, a preprint, found that writing on proofs of concept describes outcomes but rarely process. A proof of concept can drive an architectural decision without leaving a durable record of how it got there.'
    },
    {
        setup: 'Your vendor team calls the engagement a success. The client has not opened the delivered tool in a month.',
        question: 'What did the vendor success measure leave out?',
        a: 'Delivery date',
        b: 'Final cost',
        c: 'Client usage',
        e: 'Scope met',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Defining Success'],
        explanation: 'Reviews and surveys agree that IT project success has no agreed definition. A view built on time, cost and scope misses post-project outcomes, such as whether the client uses the deliverables.'
    },
    {
        setup: 'A year after go-live, the customer stopped all training. New hires now learn by watching others.',
        question: 'What happens to ERP knowledge without ongoing training?',
        a: 'Stays stable',
        b: 'Grows steadily',
        c: 'Gradually fades',
        e: 'Grows sharply',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Knowledge Decay'],
        explanation: 'Studies in three large organizations found that users\' knowledge of an ERP system degraded without systematic ongoing training. A meta-analysis of procedural skills found that skills decay when they are not used. Staff turnover can cancel the gains of training.'
    },
    {
        setup: 'The client will outsource support of your system to a new vendor. They ask which part is hardest.',
        question: 'What is the hardest part of an outsourcing transition?',
        a: 'Contract signing',
        b: 'Tool licensing',
        c: 'Knowledge transfer',
        e: 'Office setup',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Outsourcing Transition'],
        explanation: 'A global offshore engagement and a four-year case found knowledge transfer the hardest part of an IT outsourcing transition. A 2020 review chapter agrees. The evidence is a few case studies.'
    },
    {
        setup: 'The customer asks how open-source projects keep architecture documentation. They want to copy that habit.',
        question: 'What architecture documentation do most open-source projects keep?',
        a: 'Many formal views',
        b: 'Living diagram sets',
        c: 'Informal single view',
        e: 'Generated models',
        mmr: 200,
        tags: ['Handover Documentation', 'Architecture Views'],
        explanation: 'A study of 15,000 architectural views from open-source repositories found that most projects keep a single informal view. One contributor made it at the start or the end of the project and rarely updated it. This holds for open source only.'
    },
    {
        setup: 'Your customer\'s model uses forty input features. Changing how one feature is computed shifts how the model uses the others.',
        question: 'What ML maintenance risk does this setup show?',
        a: 'Code duplication',
        b: 'Slow builds',
        c: 'Hidden entanglement',
        e: 'Memory leaks',
        mmr: 200,
        tags: ['Path to Production', 'Maintenance Cost'],
        explanation: 'The 2015 Google paper calls this entanglement, where changing one input changes everything. It is one of several risks, with data dependencies and hidden feedback loops, that give ML systems maintenance costs that ordinary software lacks. Neither source measures the cost.'
    },
    {
        setup: 'The client asks what a pilot must look like. Your own team argues about the answer.',
        question: 'How do practitioners view the ideal pilot form?',
        a: 'Full consensus',
        b: 'Broad consensus',
        c: 'Divided views',
        e: 'Mostly indifferent',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Pilot Design'],
        explanation: 'Qualitative answers in a 2023 technology transfer survey showed no agreement. Some practitioners want a relevant production use case from the start, and others want productive use without time pressure.'
    },
    {
        setup: 'Your adoption survey asks users whether they intend to use the new tool. The scores are high.',
        question: 'What do technology acceptance beliefs predict best?',
        a: 'Actual use',
        b: 'Task performance',
        c: 'Stated intention',
        e: 'Error rates',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Acceptance Surveys'],
        explanation: 'A review of 79 studies and a meta-analysis of 95 found that technology acceptance beliefs predicted the intention to use better than actual use. Most studies measured only intention or self-reported use.'
    },
    {
        setup: 'Your transition plan uses one fixed checklist from the first week to the last.',
        question: 'What changes from phase to phase in a transition?',
        a: 'Nothing important',
        b: 'Only the staff',
        c: 'Knowledge at risk',
        e: 'Only the budget',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Transition Phases'],
        explanation: 'Two longitudinal cases found that a transition moves through distinct phases. The knowledge at risk and the decisions needed changed from phase to phase. One case saw four phases and the other three.'
    },
    {
        setup: 'A teammate wants to record every rationale item for every decision before handover. You have two days left.',
        question: 'Which rationale items deserve recording first?',
        a: 'Trivial details',
        b: 'The oldest decisions',
        c: 'Items tasks need',
        e: 'Random picks',
        mmr: 200,
        tags: ['Handover Documentation', 'Design Rationale'],
        explanation: 'Controlled experiments with master students found that the value of a rationale item depends on its category and the task it supports. Recording only the items a task needs at least half of the time cut the documentation to about half. Complete rationale is not required.'
    },
    {
        setup: 'A year after handover, the customer reports the model\'s predictions feel worse. Nobody changed the code.',
        question: 'What most likely lowered the model\'s performance?',
        a: 'Code rot',
        b: 'Server age',
        c: 'Data drift',
        e: 'Compiler updates',
        mmr: 200,
        tags: ['Path to Production', 'Model Drift'],
        explanation: 'Reviews of drift detection and of implemented clinical models found that deployed models lose performance as live data moves away from training data. Unchanged code does not mean an unchanged model, so the model needs monitoring and updates.'
    },
    {
        setup: 'The city runs an automated shuttle pilot. Nobody tied the pilot goals to the city transport goals.',
        question: 'What did such untethered pilots give adoption decisions?',
        a: 'Clear answers',
        b: 'Fast approvals',
        c: 'Little learning',
        e: 'Lower costs',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Pilot Goals'],
        explanation: 'Interviews about automated vehicle pilots in US cities and extended reality pilots found that goals not tied to the adopting organization goals produced little learning to inform the adoption decision.'
    },
    {
        setup: 'Users adopted the customer portal quickly. Six months on, the client asks what keeps them coming back.',
        question: 'What drives continued use of a system after adoption?',
        a: 'Launch marketing',
        b: 'Initial curiosity',
        c: 'Confirmed expectations',
        e: 'Login reminders',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Continued Use'],
        explanation: 'Research in online banking and meta-analyses of over 200 studies found that continued use depends on satisfaction from confirmed expectations. This differs from what drives first use. The effects were smaller for corporate systems.'
    },
    {
        setup: 'Your service design team hands over to the implementers. You must pick the artefacts to send.',
        question: 'Which artefact carries the most design knowledge across?',
        a: 'Meeting minutes',
        b: 'Org charts',
        c: 'Product backlog',
        e: 'Status reports',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Design Handover'],
        explanation: 'A 2022 review of 41 studies on service design handover found that the service vision, the product backlog and the concept or prototype carried the most knowledge. The review covers service design only.'
    },
    {
        setup: 'The customer on-call runbooks list steps but skip the commands and the expected outputs.',
        question: 'How do studies rate real runbooks for practical use?',
        a: 'Usually complete',
        b: 'Overly detailed',
        c: 'Often incomplete',
        e: 'Always tested',
        mmr: 200,
        tags: ['Handover Documentation', 'Runbooks'],
        explanation: 'Studies of Microsoft troubleshooting guides, a live security operations center and 1,217 public playbooks found runbooks often incomplete or not detailed enough for real use. New and junior responders suffer most. Add the commands and the expected outputs.'
    },
    {
        setup: 'Your loan model learns whether a borrower defaulted only after two years. The customer wants to catch drops early.',
        question: 'What delays detecting an accuracy drop here?',
        a: 'Server load',
        b: 'Feature count',
        c: 'Late labels',
        e: 'Model size',
        mmr: 200,
        tags: ['Path to Production', 'Delayed Labels'],
        explanation: 'In production, ground-truth labels often arrive late or never. Monitoring that waits for measured accuracy detects a drop late. Studies of deep learning streams and of ad models with delayed feedback found this.'
    },
    {
        setup: 'In the kickoff, a client quotes a famous report that says most IT projects fail.',
        question: 'What weakens the famous CHAOS failure figures?',
        a: 'Old servers',
        b: 'Small budgets',
        c: 'Hidden method',
        e: 'Rounding errors',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Failure Statistics'],
        explanation: 'Reviews of the Standish CHAOS reports found an undisclosed method that sampled toward failure stories. Independent surveys of IT departments reported lower failure and overrun figures.'
    },
    {
        setup: 'The new CRM beats the old one on every measure. Sales reps still open the old spreadsheet first each morning.',
        question: 'What does habitual use of the old system create?',
        a: 'Vendor loyalty',
        b: 'Faster learning',
        c: 'User inertia',
        e: 'Better data',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Habit and Inertia'],
        explanation: 'A survey on new system acceptance and a case at a petrochemical firm found that habitual use of the old system created inertia. That inertia lowered the acceptance of the new system.'
    },
    {
        setup: 'The customer lead has budget for either mentors or a video course for new engineers.',
        question: 'Which do newcomers report as most important?',
        a: 'The video course',
        b: 'Neither, equally',
        c: 'Human mentors',
        e: 'Wiki pages',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Mentoring'],
        explanation: 'Newcomers at one agile company reported mentoring as the most important onboarding. Microsoft new hires and 102 software professionals put support above training. The samples are small.'
    },
    {
        setup: 'The customer wants UML diagrams so that maintenance changes go faster. Your team can draw them this week.',
        question: 'What did experiments find UML did to change time?',
        a: 'Halved it',
        b: 'Cut a tenth',
        c: 'Left it unchanged',
        e: 'Doubled it',
        mmr: 200,
        tags: ['Handover Documentation', 'Design Diagrams'],
        explanation: 'Experiments at two locations and a study of 20 professionals found that UML documentation improved the correctness of complex changes. It brought no significant change in time. Sell diagrams on correctness, not speed.'
    },
    {
        setup: 'Your sepsis alert led nurses to treat high-risk patients early. Now fewer flagged patients get sick, and the model looks wrong.',
        question: 'Why does the alert model now look inaccurate?',
        a: 'Bad training',
        b: 'Code bug',
        c: 'Its success',
        e: 'Server lag',
        mmr: 200,
        tags: ['Path to Production', 'Feedback Loops'],
        explanation: 'A model that works can change the data it is judged on. A clinical alert that prompts an intervention turns high-risk cases into low-risk outcomes, and naive surveillance misreads this as error. The 2015 Google paper calls these hidden feedback loops.'
    },
    {
        setup: 'The troubled project is 90 percent done. The steering group must decide whether to keep going.',
        question: 'How does nearing completion affect the urge to continue?',
        a: 'Lowers it',
        b: 'Leaves it',
        c: 'Increases it',
        e: 'Removes it',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Escalation'],
        explanation: 'Role-play and laboratory experiments found that willingness to continue a troubled IT project rises as the project nears completion. An available alternative course of action reduces this escalation.'
    },
    {
        setup: 'The plant manager wants every workaround of the new system banned. He calls them non-compliance.',
        question: 'What else can collective workarounds of a system provide?',
        a: 'Legal cover',
        b: 'Nothing useful',
        c: 'Process improvement',
        e: 'Vendor leverage',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Workarounds'],
        explanation: 'A four-year case in a French multinational and a multiple case study found that workarounds were often developed collectively. They were a source of learning and process improvement when their benefits beat the risks. Not every workaround is deviance.'
    },
    {
        setup: 'A teammate says that newcomers must find their own way into the codebase without help.',
        question: 'How does deliberate mentoring change newcomer activity?',
        a: 'Later activity',
        b: 'Same timing',
        c: 'Earlier activity',
        e: 'Less activity',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Mentoring'],
        explanation: 'More than 120 students in nine open-source projects became active earlier with deliberate mentoring. Across 48,402 good first issues, expert involvement correlated with successful contributions.'
    },
    {
        setup: 'Your handover docs are accurate, but each page runs long and mixes several topics.',
        question: 'What do developers say such presentation problems cost them?',
        a: 'Nothing',
        b: 'Reading pleasure',
        c: 'Productivity',
        e: 'Accuracy',
        mmr: 200,
        tags: ['Handover Documentation', 'Presentation'],
        explanation: 'Professional developers rated documentation smells such as bloat and poor organization in Java API docs. Most, 95.2 percent, said the smells hurt their productivity. Accurate content can still be hard to use.'
    },
    {
        setup: 'Your customer runs a churn model in production. You ask who watches its performance, and nobody knows.',
        question: 'How typical is this gap across ML teams?',
        a: 'Very unusual',
        b: 'Only in startups',
        c: 'Common across teams',
        e: 'Only in hospitals',
        mmr: 200,
        tags: ['Path to Production', 'Model Monitoring'],
        explanation: 'A survey of 188 practitioners in 25 countries and a study of eight deployed systems found that many production models are not monitored, and drift monitoring is rare. The gap is common, not a sign of an unusual team.'
    },
    {
        setup: 'The project that the director approved is failing. The director still chairs every review.',
        question: 'Who more often stops or redirects a troubled project?',
        a: 'Original approver',
        b: 'Project team',
        c: 'New decider',
        e: 'Outside vendor',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Escalation'],
        explanation: 'A natural experiment on 820 projects, interviews with IS auditors and a meta-analysis of large cases found that troubled projects were stopped or redirected more often when someone other than the original approver decided. Examples were a new gatekeeper, a senior manager, an auditor or a new leader.'
    },
    {
        setup: 'The customer bought a system with 200 features. Six months after go-live, you check which ones staff use.',
        question: 'How many system features do most users apply?',
        a: 'Nearly all',
        b: 'Most of them',
        c: 'Only a few',
        e: 'About half',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Feature Use'],
        explanation: 'Reviews and panel studies of post-adoption use found that most users applied a narrow band of a system\'s features. Feature use grew fast at first and then settled on a stable subset.'
    },
    {
        setup: 'The customer lead asks why first tasks matter beyond output. You list what they shape.',
        question: 'Which effect of first tasks goes beyond skill?',
        a: 'Pay grade',
        b: 'Contract length',
        c: 'Team socialization',
        e: 'Office location',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Newcomer Tasks'],
        explanation: 'A Microsoft study found that first tasks shaped a newcomer\'s learning, confidence and socialization. It interviewed developers and managers, then surveyed more of them, at one company.'
    },
    {
        setup: 'You have budget for two documents beside the code at handover. The customer maintainers will rely on them.',
        question: 'Which document do maintainers rank most important beside code?',
        a: 'Prototypes',
        b: 'Architecture models',
        c: 'Data model',
        e: 'Meeting notes',
        mmr: 200,
        tags: ['Handover Documentation', 'Document Priorities'],
        explanation: 'A survey of software maintainers ranked the data model and the requirements specification, beside the source code, as the most important documents to understand a system. Architectural models and prototypes ranked low. This is one group and one survey.'
    },
    {
        setup: 'Your customer plans to staff the deployed model with nobody, because the pipeline is automated. You check how teams really operate models.',
        question: 'How do ML engineers describe operating production models?',
        a: 'Fully automatic',
        b: 'Vendor managed',
        c: 'Manual and iterative',
        e: 'Yearly check only',
        mmr: 200,
        tags: ['Path to Production', 'Model Operations'],
        explanation: 'Interviews with 18 ML engineers found that keeping a model running is iterative, manual team work with on-call rotations, hand-written rules and data quality alerts. A study of eight systems found practice from ad hoc work to automated pipelines.'
    },
    {
        setup: 'A client wants to cite published health IT evaluations to justify your system. You check how those studies were built.',
        question: 'What design do most health IT evaluations use?',
        a: 'Randomized trials',
        b: 'Crossover trials',
        c: 'Non-randomized designs',
        e: 'Factorial trials',
        mmr: 200,
        tags: ['Pilots & Success Criteria', 'Evaluation Design'],
        explanation: 'Reviews of medical informatics journals found that most health IT evaluations use non-randomized designs, often an uncontrolled before-and-after comparison. Their quality limits the causal claims they can support.'
    },
    {
        setup: 'Usage logs show some sales staff use many CRM features and others use few. The client asks if it matters.',
        question: 'What does extended use of CRM features improve?',
        a: 'Login counts',
        b: 'Only morale',
        c: 'Task performance',
        e: 'IT costs',
        mmr: 200,
        tags: ['Go-Live & Adoption', 'Feature Use'],
        explanation: 'A longitudinal, multi-source study of CRM use at a telecommunications provider and two panel studies found that extended use of more features improved employees\' objective task performance.'
    },
    {
        setup: 'A client trusts popular GitHub projects. The truck factor counts the developers whose loss would stall a project.',
        question: 'What share had a truck factor of two or less?',
        a: 'About 5 percent',
        b: 'About 25 percent',
        c: 'About 65 percent',
        e: 'About 95 percent',
        mmr: 200,
        tags: ['Handover & Knowledge Transfer', 'Truck Factor'],
        explanation: 'In 2016, 65 percent of 133 popular GitHub projects had a truck factor of two or less. Popularity did not protect them. The evidence is from open-source projects only.'
    },
    {
        setup: 'Newcomers will join the customer open-source fork. A teammate says better docs will remove their main barrier.',
        question: 'Which newcomer barrier do open-source studies report most often?',
        a: 'Documentation gaps',
        b: 'Build tools',
        c: 'Social barriers',
        e: 'License rules',
        mmr: 200,
        tags: ['Handover Documentation', 'Newcomer Barriers'],
        explanation: 'A systematic review of 20 empirical studies found socialization barriers, such as getting answers from the community, in 15 of 20 studies. Documentation was one of five barrier categories and appeared less often. Docs help, but people answer questions.'
    },
];
exports.default = midQuestions;
