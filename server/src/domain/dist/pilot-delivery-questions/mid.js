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
];
exports.default = midQuestions;
