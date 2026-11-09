"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiWorkflowMidQuestions = [
    {
        setup: 'Experienced maintainers use early-2025 AI tools on randomly assigned tasks in open-source projects they have known for years.',
        question: 'How did their completion time change?',
        a: 'About 40% faster',
        b: 'About 20% faster',
        c: 'About 20% slower',
        e: 'No measurable change',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Experienced Developers'],
        explanation: 'Sixteen experienced developers completed 246 tasks in mature projects they had worked on for about five ' +
            'years, mostly with Cursor and Claude 3.5 and 3.7 Sonnet. Allowing AI increased completion time by 19%. A ' +
            'separate student study also found that experienced participants could take longer with an assistant. Deep ' +
            'familiarity with high-standard code is where the tools helped least.'
    },
    {
        setup: 'One trial times developers who write a small HTTP server from scratch. Another trial times engineers on a complex enterprise task.',
        question: 'Where was the measured speed-up larger?',
        a: 'Enterprise task',
        b: 'Both equally',
        c: 'Small server',
        e: 'Neither task',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Productivity'],
        explanation: 'With 2022 Copilot, developers built the HTTP server 55.8% faster. With Google internal AI features in ' +
            '2024, engineers on a complex enterprise task were about 21% faster, with a wide confidence interval. Bounded ' +
            'greenfield tasks, built from nothing, produce the large numbers, and enterprise work produces smaller ones.'
    },
    {
        setup: 'Engineers answer the same survey twice, six months apart, about how AI assistants changed their working time.',
        question: 'Which activity grew as a share of their work?',
        a: 'Writing code',
        b: 'Writing documentation',
        c: 'Verifying output',
        e: 'Attending meetings',
        mmr: 200,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'In a matched longitudinal cohort, 82% reported spending less time writing code, and the focus shifted from ' +
            'creation to verification: directing, evaluating and correcting AI output. An early Copilot study already ' +
            'found developers spending more time reviewing code than writing it. The job moves toward supervision.'
    },
    {
        setup: 'In a controlled study, an assistant cuts the time for each of three Python tasks by about a fifth.',
        question: 'What rose across the tasks anyway?',
        a: 'Defect count',
        b: 'Typing effort',
        c: 'Stress and fatigue',
        e: 'Task time',
        mmr: 200,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'With one model held fixed, AI cut time by 22% and reduced workload, yet stress and fatigue rose across ' +
            'the tasks, partly explained by a verification load index of failures, churn, pauses and switches. A ' +
            'longitudinal survey found flow and cognitive load eroding while perceived productivity held steady. Checking ' +
            'the output is work, and it accumulates.'
    },
    {
        setup: 'One fixed model is used two ways on tasks of rising complexity: inline completion typed into the editor, or chat.',
        question: 'Which mode suits the most complex tasks?',
        a: 'Inline completion',
        b: 'Both combined',
        c: 'Chat prompting',
        e: 'Manual coding',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Interaction Modes'],
        explanation: 'With 60 participants and one fixed model, inline completion was fastest and lowest in workload on simple ' +
            'work, while chat produced more correct code past a complexity threshold at no time cost. A field study found ' +
            'that mixing both modes inside one task reduced the benefit of each. Match the mode to the task.'
    },
    {
        setup: 'A 2025 field study watched developers switch between inline completion and chat inside a single task.',
        question: 'What did mixing both modes in one task do?',
        a: 'Doubled the benefit',
        b: 'Had no effect',
        c: 'Reduced the benefit',
        e: 'Removed every error',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Interaction Modes'],
        explanation: 'A 2025 field study with Copilot found that mixing inline completion and chat inside one task reduced ' +
            'the benefit of each. A controlled study with one fixed model found inline completion best on simple work and ' +
            'chat best on complex work. Pick one mode per task, by its complexity.'
    },
    {
        setup: 'Developers learn a new asynchronous library, some with an AI assistant and some without, and then take a skills test.',
        question: 'How did the assisted group score?',
        a: 'Higher overall',
        b: 'Unchanged overall',
        c: 'Lower on debugging',
        e: 'Higher on reading',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Skill Formation'],
        explanation: 'In randomized experiments, AI use impaired conceptual understanding, code reading and debugging, and gave ' +
            'no significant speed gain on average. Developers who delegated the whole task were faster but did not learn ' +
            'the library. A quasi-experiment in programming education likewise found weaker long-term transfer with heavy ' +
            'reliance. Faster output is not a shortcut to competence.'
    },
    {
        setup: 'Newcomers learn a 30,000-line legacy finance system from code tours, some written by AI alone and some curated by an expert.',
        question: 'How did comprehension compare?',
        a: 'AI tours higher',
        b: 'Equal comprehension',
        c: 'Expert tours higher',
        e: 'Both very low',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'In a controlled study at a manufacturer, learners on expert-curated tours scored 83% on comprehension ' +
            'quizzes against 57% for AI-only tours. A systematic review of 31 studies found that AI code explanations are ' +
            'often inaccurate or unclear, and that novices struggle to prompt for better ones. The expert is still the ' +
            'best source of onboarding material.'
    },
    {
        setup: 'Developers at a large company use generative AI coding tools daily for three weeks and keep a diary.',
        question: 'Which belief stayed unchanged?',
        a: 'Tool usefulness',
        b: 'Tool enjoyment',
        c: 'Code trustworthiness',
        e: 'Work practices',
        mmr: 200,
        tags: ['Workload & Reliance', 'Adoption'],
        explanation: 'A randomized trial with a diary study found that sustained use significantly raised how useful and ' +
            'enjoyable developers found the tools, and 84% reported positive changes to their daily work. Their view of ' +
            'how trustworthy the generated code was did not change. Familiarity builds liking, not trust.'
    },
    {
        setup: 'Two years of telemetry, the usage data an editor records, compares 800 developers who use AI or not.',
        question: 'What does the telemetry show beside more code?',
        a: 'Less deletion',
        b: 'Fewer commits',
        c: 'More deletion',
        e: 'Shorter sessions',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Workflow Change'],
        explanation: 'AI users produced substantially more code and also deleted significantly more of it. A survey of the ' +
            'same population reported productivity gains and little change anywhere else. The workflow was restructured ' +
            'in ways the developers did not notice or report.'
    }
];
exports.default = aiWorkflowMidQuestions;
