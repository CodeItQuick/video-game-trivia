"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorQuestions = [
    {
        setup: 'Two agents each implement half of one class from the same specification, and you strip detail from that specification.',
        question: 'How does their combined result compare with one agent?',
        a: 'Same drop',
        b: 'Pair holds better',
        c: 'Pair falls further',
        e: 'Neither changes',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Shared Specs'],
        explanation: 'With Claude Sonnet and Haiku in 2026, two-agent integration fell from 58 to 25 percent as detail ' +
            'was removed, while a single agent fell from 89 to 56 percent. Agents that split work must agree on ' +
            'choices the specification leaves open.'
    },
    {
        setup: 'Two agents produce conflicting code from a thin specification. You can send them reports of the conflicts, or restore the full specification.',
        question: 'Which one recovered single-agent accuracy?',
        a: 'The conflict reports',
        b: 'Both together only',
        c: 'The full specification',
        e: 'Neither of them',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Shared Specs'],
        explanation: 'In the same 2026 study, restoring the full specification alone brought integration back to the ' +
            'single-agent ceiling of 89 percent. Conflict reports added no measurable benefit, even though the conflict ' +
            'detector was 97 percent precise.'
    },
    {
        setup: 'You hand Claude Opus 4.8 real issues with one of two extra documents: a structured natural-language specification or a correct formal one.',
        question: 'Which raised its resolution rate?',
        a: 'The prose specification',
        b: 'Both equally',
        c: 'The formal specification',
        e: 'Neither of them',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Formal Specs'],
        explanation: 'A 2026 study on 500 formally verified SWE-bench issues found that a correct formal specification ' +
            'lifted resolution from 85 to 95 percent. A structured natural-language specification did not fix the ' +
            'test-passing patches that admitted counterexamples.'
    },
    {
        setup: 'To save time, you let the agent write the formal specification for an issue and then implement against it.',
        question: 'What did this gain over no specification?',
        a: 'About ten points',
        b: 'A small gain',
        c: 'No gain',
        e: 'All issues verified',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Spec Authoring'],
        explanation: 'In 2026, Claude Opus 4.8 gained nothing over an unaided baseline when it had to write its own ' +
            'specification, and only 56 percent of those specifications passed audit. The usual failure was a ' +
            'specification that constrained only part of the behavior. Writing the specification is the hard part.'
    },
    {
        setup: 'An agent\'s patch passes all of the project\'s tests.',
        question: 'How often did such patches meet design constraints?',
        a: 'Almost always',
        b: 'About 90 percent',
        c: 'Under half',
        e: 'None of them',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Design Constraints'],
        explanation: 'A 2026 benchmark of 495 issues found that fewer than half of resolved issues fully met the ' +
            'design constraints mined from code review, and test pass rates had negligible association with design ' +
            'compliance. Stating the constraints in the issue reduced violations but did not remove them.'
    },
    {
        setup: 'You give a model a plan that names real functions in the codebase, instead of the whole repository in context.',
        question: 'How did the plan compare with full repository context?',
        a: 'Far worse',
        b: 'Better, costlier',
        c: 'Equally good',
        e: 'Small repos only',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Grounding'],
        explanation: 'In a 2025 study, plans grounded in the repository\'s real symbols used under 5 percent of a 128K ' +
            'context window and rivaled GPT-4o with the whole repository in context. A short, grounded plan can carry ' +
            'what a full dump of the code carries.'
    },
    {
        setup: 'A migration changes many interdependent files. One system plans the edits from the dependencies; baselines get the same context, no plan.',
        question: 'How many repositories built and passed checks?',
        a: 'Both, equally',
        b: 'Baselines only',
        c: 'Planned runs only',
        e: 'Neither approach',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Plan First'],
        explanation: 'With GPT-4 in 2023, the dependency-aware plan got 5 of 7 repositories to build and pass validity ' +
            'checks, and the baselines without a plan got none. For changes that ripple across files, the order of ' +
            'edits is part of the hand-off.'
    },
    {
        setup: 'Ninety agent runs built the same app from one detailed specification, across models and reasoning effort settings.',
        question: 'What most improved first-try perfect runs?',
        a: 'Longer specification',
        b: 'Browser testing tool',
        c: 'Higher reasoning effort',
        e: 'Spec alone sufficed',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Model Choice'],
        explanation: 'In 2026, raising reasoning effort from High to xHigh lifted first-try perfect runs from 28 to 89 ' +
            'percent, and model tier dominated the scores. A testing tool added cost with no functional gain. A good ' +
            'specification does not make the model choice irrelevant.'
    },
    {
        setup: 'An issue is missing several details, and the agent can ask about them.',
        question: 'What made a clarifying agent efficient?',
        a: 'Ask about everything',
        b: 'Ask at end',
        c: 'Ask what matters',
        e: 'Ask yes-no only',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Asking'],
        explanation: 'A 2026 study found that some missing information predicts success far more than the rest, and ' +
            'that users can answer some questions better than others. A small module trained on those two properties ' +
            'matched GPT-5 while asking 41 percent fewer questions.'
    },
    {
        setup: 'Agents built realistic projects end to end from a requirements document.',
        question: 'What was the main bottleneck?',
        a: 'Slow tool calls',
        b: 'Code style errors',
        c: 'Missed requirements',
        e: 'Too many tests',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Requirements'],
        explanation: 'A controlled 2025 study found that agents fulfilled about half of the requirements, and that the ' +
            'main bottleneck was omitted requirements and weak self-verification. Success depended on how the agent ' +
            'architecture decomposed the work.'
    }
];
exports.default = seniorQuestions;
