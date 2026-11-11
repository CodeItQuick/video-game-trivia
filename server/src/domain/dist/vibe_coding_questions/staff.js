"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'A 2026 benchmark scored whether each model built a fully correct web app on its first try, from user-facing requirements only.',
        question: 'How often did Claude Opus 4.6 succeed?',
        a: 'Above 90 percent',
        b: 'About 75 percent',
        c: 'Under 50 percent',
        e: 'Under 5 percent',
        mmr: 400,
        tags: ['Whole-App Generation', 'End-to-End Success'],
        explanation: 'Opus 4.6 and GPT-5.2 led with 46 and 42 percent, and no open-weight model passed 12 percent. Three ' +
            'other 2026 benchmarks put whole-app and whole-project success between about 27 and 62 percent. ' +
            'Reliable zero-to-one building is not yet what any model delivers.'
    },
    {
        setup: 'A benchmark of generated web apps compared how often different automated evaluators agreed, step by step.',
        question: 'How consistent were the evaluators?',
        a: 'Always agreed',
        b: 'Never agreed',
        c: 'Varied widely',
        e: 'Agreed when strict',
        mmr: 400,
        tags: ['Checking Unread Code', 'Evaluation'],
        explanation: 'Pairwise step-level agreement ran from 31.8 to 93.6 percent, so the choice of evaluator changed ' +
            'the result. A second benchmark built an evaluator that reached 99 percent agreement with human experts. ' +
            'Whether an app counts as working depends on who, or what, checks it.'
    },
    {
        setup: 'A 2026 benchmark gave six coding agents full project requirements and judged the repositories they produced.',
        question: 'Where did the agents fail most?',
        a: 'Basic features',
        b: 'Data structures',
        c: 'System design',
        e: 'User interface',
        mmr: 400,
        tags: ['Whole-App Generation', 'Failure Modes'],
        explanation: 'Agents handled basic functionality and data structures but struggled with complex system ' +
            'design, time complexity and resource management, for 27.38 percent acceptance overall. A separate ' +
            'study found data-layer defects the leading cause of failure in generated backends.'
    },
    {
        setup: 'Across 16 frontier models, a benchmark correlated self-testing during generation with end-to-end app accuracy.',
        question: 'How strong was the correlation?',
        a: 'r = 0.05',
        b: 'r = 0.30',
        c: 'r = 0.72',
        e: 'r = -0.40',
        mmr: 400,
        tags: ['Whole-App Generation', 'Self-Testing'],
        explanation: 'The Pearson correlation was 0.72, a strong link between testing during generation and a working ' +
            'app. It is correlational, so it does not prove that adding tests causes success, but it names the ' +
            'behavior to look for when choosing how to build without reading code.'
    },
    {
        setup: 'Six AI app builder platforms were scored on the engineering quality of the multi-role apps they generated.',
        question: 'What was the best engineering quality score?',
        a: 'Above 90 percent',
        b: 'About 80 percent',
        c: 'Under 60 percent',
        e: 'Under 10 percent',
        mmr: 400,
        tags: ['Prototype to Production', 'App Builders'],
        explanation: 'No platform scored above 60 percent on engineering quality, concurrency handling fell to 6 percent, ' +
            'and the human effort needed after generation varied widely. The authors call the results descriptive ' +
            'of their sample, but the production-readiness cliff was common to all six.'
    },
    {
        setup: 'Your team plans to grow a vibe-coded app for a year by prompting the same model for each new feature.',
        question: 'What does benchmark evidence predict?',
        a: 'Steady improvement',
        b: 'Unchanged quality',
        c: 'Compounded errors',
        e: 'Instant collapse',
        mmr: 400,
        tags: ['Whole-App Generation', 'Compounding Errors'],
        explanation: 'When models extended their own generated code, seven of nine got worse and complete failures rose ' +
            'sharply. The same models did better on a stable reference codebase. A long-lived app built only by ' +
            'prompting compounds its own unreviewed defects.'
    },
    {
        setup: 'Non-programmers missed flaws in AI data analyses, so researchers split each answer into clear steps with alternatives.',
        question: 'Did the restructuring fix their verification?',
        a: 'Fully fixed it',
        b: 'Made it worse',
        c: 'Helped only partly',
        e: 'Had no effect',
        mmr: 400,
        tags: ['Checking Unread Code', 'Non-Programmers'],
        explanation: 'The reformatting had a positive effect, but participants still struggled to reason through the ' +
            'steps and alternatives. The authors conclude that business professionals cannot reliably verify ' +
            'AI-generated analyses on their own. Presentation narrows the gap; it does not close it.'
    },
    {
        setup: 'A 2026 review of 47 sources mapped the evidence on vibe coding by type of use.',
        question: 'Where is the evidence weakest?',
        a: 'UI prototypes',
        b: 'Personal tools',
        c: 'Safety-critical production',
        e: 'Hackathon demos',
        mmr: 400,
        tags: ['Prototype to Production', 'Fit for Purpose'],
        explanation: 'Evidence is strongest for prototyping and user-interface work and weakest for production, ' +
            'data-intensive and safety-critical use, and maintainability evidence remains limited. A policy that ' +
            'allows vibe coding for production is running ahead of what has been measured.'
    },
    {
        setup: 'A controlled framework tested vibe coding groups in which an AI, not a person, gave the high-level instructions.',
        question: 'What happened under AI-led instruction?',
        a: 'Matched human-led',
        b: 'Beat human-led',
        c: 'Performance collapsed',
        e: 'Faster, same quality',
        mmr: 400,
        tags: ['Builders & Skills', 'Human Guidance'],
        explanation: 'AI-provided instructions often resulted in performance collapse across 20 experiments with 737 ' +
            'participants. The best hybrids kept humans on instructions and gave the AI the evaluation. Handing the ' +
            'direction of a build to the model gives up the part people do best.'
    },
    {
        setup: 'Agents generated the same backends in several web frameworks, from minimal ones like Flask to convention-heavy ones like Django.',
        question: 'Where did mid-tier models perform worst?',
        a: 'Minimal frameworks',
        b: 'Equal everywhere',
        c: 'Convention-heavy ones',
        e: 'Newest frameworks',
        mmr: 400,
        tags: ['Whole-App Generation', 'Structural Constraints'],
        explanation: 'Mid-tier models succeeded in minimal, explicit frameworks and did substantially worse in ' +
            'convention-heavy ones such as FastAPI and Django. Hidden conventions are structure the builder never ' +
            'sees, which is exactly what goes unchecked when nobody reads the code.'
    }
];
exports.default = staffQuestions;
