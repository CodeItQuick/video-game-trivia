"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorQuestions = [
    {
        setup: 'You hand a coding agent a ticket that leaves out which of two config formats it must support.',
        question: 'What do agents usually do with this gap?',
        a: 'Stop and ask',
        b: 'Refuse the task',
        c: 'Miss the gap',
        e: 'Support both',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Detection'],
        explanation: 'Studies from 2025 and 2026 found that coding agents struggle to tell a well-specified task from an ' +
            'underspecified one. Models that can spot ambiguity when asked to judge it still go ahead and answer. The ' +
            'belief that a capable agent will ask when the task is unclear is not what the benchmarks show.'
    },
    {
        setup: 'Your agent works through tasks with missing details, and you let it ask you questions during the run.',
        question: 'What happens to its results on those tasks?',
        a: 'Little change',
        b: 'Slightly worse',
        c: 'Much better',
        e: 'Only slower',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Asking'],
        explanation: 'When agents can get the missing information from the user, their success on underspecified ' +
            'tasks rises a lot, by up to 74 percent in one benchmark built from real GitHub issues. Several independent ' +
            'studies from 2024 to 2026 agree. The gain comes from the answers, so it only arrives if the agent asks.'
    },
    {
        setup: 'You give agents DevOps instructions that leave the target server or resource unclear.',
        question: 'What do the agents most often do?',
        a: 'Report an error',
        b: 'Ask the user',
        c: 'Guess and act',
        e: 'Do nothing',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Guessing'],
        explanation: 'In a 2026 study of Claude Code, Codex and OpenCode, underspecified instructions did not mainly ' +
            'make agents fail. They made them guess: 55.8 to 67.8 percent of runs crossed at least one action ' +
            'boundary. A gap in the instructions rarely shows up as a visible error.'
    },
    {
        setup: 'You can ask a model to write a short plan before the code, or to write the code directly.',
        question: 'Which order gives better code on average?',
        a: 'Code directly',
        b: 'Tests only',
        c: 'Plan first',
        e: 'Either order',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Plan First'],
        explanation: 'Planning first improved code generation in three independent lines of work: up to 25.4 percent ' +
            'relative over direct generation in 2023, up to 16.4 percent with GPT-4o in 2024, and planned edits across a ' +
            'repository with GPT-4. These are model-written plans; newer reasoning models were not tested.'
    },
    {
        setup: 'An agent writes out a step-by-step plan and then starts to act on it.',
        question: 'How often did agents keep to the plan they declared?',
        a: 'Almost always',
        b: 'About 90 percent',
        c: 'Under half',
        e: 'None at all',
        mmr: 100,
        tags: ['Plans & Decomposition', 'Plan Adherence'],
        explanation: 'A 2026 study across four benchmarks and three models found that only 22 to 45 percent of ' +
            'plan-then-act runs kept the structure of the plan the agent had declared. Executors that enforced the ' +
            'plan did better. Having a plan does not mean the agent will follow it.'
    },
    {
        setup: 'You write a bug report that a repair agent will pick up.',
        question: 'Which content most raised agent success?',
        a: 'A longer description',
        b: 'A polite tone',
        c: 'A reproduction script',
        e: 'A user story',
        mmr: 100,
        tags: ['Spec Content & Structure', 'Content'],
        explanation: 'Across 87 repair agents on SWE-bench Verified, fix suggestions, reproduction scripts and ' +
            'localization information went with higher resolution, while longer reports went with lower odds. ' +
            'Agents gain most from concrete, executable detail. More words are not more help.'
    },
    {
        setup: 'You want acceptance tests for a feature that an AI will implement.',
        question: 'When do generated tests catch the most faults?',
        a: 'After the code',
        b: 'Inside the code',
        c: 'Apart from code',
        e: 'After code review',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Test Independence'],
        explanation: 'A 2026 study found that tests generated after faulty code copied its faults and detected 14 ' +
            'percent of them, against 25 percent for tests generated independently. Acceptance checks written apart ' +
            'from the implementation make a better oracle.'
    },
    {
        setup: 'You add "write tests for your change" to the instructions you hand a coding agent.',
        question: 'What did a study find this did to resolved issues?',
        a: 'About double',
        b: 'About half',
        c: 'No real change',
        e: 'A small rise',
        mmr: 100,
        tags: ['Acceptance Criteria & Tests', 'Agent Tests'],
        explanation: 'A 2026 study of six strong models on SWE-bench Verified changed prompts to raise or cut how many ' +
            'tests the agents wrote, and final outcomes did not change significantly. Most agent tests were print ' +
            'statements, not assertions. Telling the agent to test is not a substitute for criteria you can check.'
    },
    {
        setup: 'Researchers watched experienced developers use coding agents at work in 2025.',
        question: 'How did those developers hand off their work?',
        a: 'Whole features',
        b: 'Tests only',
        c: 'Kept design control',
        e: 'Avoided agents',
        mmr: 100,
        tags: ['Spec-Driven Workflow', 'Practitioners'],
        explanation: 'Field observations and surveys found that experienced developers kept control of design and ' +
            'implementation and did not delegate whole tasks. A 2026 interview study adds that teams now test and ' +
            'version specifications alongside their code.'
    },
    {
        setup: 'Code models received problem descriptions edited to be ambiguous, incomplete or inconsistent.',
        question: 'How did most responses deal with the flaw?',
        a: 'Asked a question',
        b: 'Flagged the conflict',
        c: 'Wrote code anyway',
        e: 'Refused to answer',
        mmr: 100,
        tags: ['Gaps & Clarification', 'Asking'],
        explanation: 'In a 2024 benchmark, more than 60 percent of responses from code models wrote code rather than ' +
            'asking, and Pass@1 fell by 35 to 52 percent. An agent built to ask recovered part of the loss. Asking is ' +
            'not the default behavior.'
    }
];
exports.default = juniorQuestions;
