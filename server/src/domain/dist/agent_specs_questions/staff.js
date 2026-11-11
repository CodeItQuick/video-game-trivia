"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'Benchmarks in 2026 asked models to write executable behavioral specifications (pre- and post-conditions) for real code.',
        question: 'How did writing the specification compare with writing the code?',
        a: 'Much easier',
        b: 'Equally hard',
        c: 'Much harder',
        e: 'Not yet measured',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Spec Authoring'],
        explanation: 'The best of 15 models passed 20.2 percent of repository-level specification tasks, and the ' +
            'authors found specification generation substantially harder than code generation. On a formal-methods ' +
            'benchmark, model-written specifications omitted input assumptions, and an LLM judge missed 26 percent of ' +
            'the failures.'
    },
    {
        setup: 'Agents read design proposals from Kubernetes, React, Rust and other projects and had to find the flaws that maintainers raised.',
        question: 'What share of critiques did the best agent find?',
        a: 'Almost all',
        b: 'About 80 percent',
        c: 'Under half',
        e: 'Under 5 percent',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Spec Review'],
        explanation: 'On a 2026 benchmark built from historical RFC reviews, the best agent, GPT-5.4, matched 44.4 ' +
            'percent of the omissions, ambiguities and wrong assumptions that expert maintainers raised. Agents are ' +
            'not yet a substitute for review of the specification itself.'
    },
    {
        setup: 'Your spec-driven workflow can require a requirement ID cited on every generated line.',
        question: 'What did this trade in a pre-registered 2026 study?',
        a: 'Speed for accuracy',
        b: 'Nothing at all',
        c: 'Determinism for checks',
        e: 'Cost for coverage',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Traceability'],
        explanation: 'With Claude Sonnet 4.6 and GLM-5-turbo, per-line citations enabled automated detection of ' +
            'hallucinated code at 86.4 and 88.0 percent, against 0 percent without them. The same citations lowered ' +
            'how alike the output was across sessions.'
    },
    {
        setup: 'A study scored 114 open-source spec-driven repositories on specification quality.',
        question: 'What did the top third show against the bottom third?',
        a: 'More bug-fix commits',
        b: 'Equal bug-fix share',
        c: 'Fewer bug-fix commits',
        e: 'Fewer contributors',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Spec Quality'],
        explanation: 'Repositories in the top third spent 11.8 percent of their commits on bug fixes, against 20.4 ' +
            'percent in the bottom third. The result is correlational: the top third also had a median of four times ' +
            'as many contributors, so better specifications are not shown to cause fewer bugs.'
    },
    {
        setup: 'A 2026 spec-driven pipeline added read-only repository probing to its specify, plan, tasks and implement phases.',
        question: 'How large was the measured quality gain?',
        a: 'About double',
        b: 'About 30 percent',
        c: 'About 3 percent',
        e: 'A quality loss',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Toolkits'],
        explanation: 'Across 128 runs, grounding each phase in the repository raised a judged quality score by 0.15 on ' +
            'a 1 to 5 scale, about 3 percent of the range, and SWE-bench Lite by 1.7 points. Measured gains from ' +
            'spec-driven tooling are real but small next to the claims made for it.'
    },
    {
        setup: 'In 2023, GPT-4 was asked to produce plans on its own for planning-competition domains.',
        question: 'About how often were its plans executable?',
        a: 'Almost always',
        b: 'About half',
        c: 'About 12 percent',
        e: 'Almost never',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Plan Validity'],
        explanation: 'GPT-4 averaged about 12 percent executable plans across the domains. An external verifier that ' +
            'fed back on the plan improved generation. The result is on classical planning domains, not code, and ' +
            'was not measured on later reasoning models.'
    },
    {
        setup: 'Agents had to build parsers, interpreters and solvers of 1,000 to 10,000 lines from published standards, with a fixed API scaffold.',
        question: 'What did the results show?',
        a: 'Models tied',
        b: 'Agents all failed',
        c: 'Large model gaps',
        e: 'Writing was bottleneck',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Model Choice'],
        explanation: 'In 2026, gpt-5.3-codex solved 19 of 22 tasks and claude-opus-4.6 solved 15, with sharp drops on ' +
            'the most specification-intensive systems. As the codebases grew, reading code rather than writing it ' +
            'became the bottleneck. One specification did not make the models equal.'
    },
    {
        setup: 'Six 2026 models were scored on clarifying ambiguous requirements before they wrote code.',
        question: 'How did clarification relate to coding skill?',
        a: 'Tracked closely',
        b: 'Reasoning fixed it',
        c: 'Weakly at most',
        e: 'Perfectly matched',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Detection'],
        explanation: 'Strong code generation did not carry over to clarifying requirements, and more reasoning effort ' +
            'gave only marginal gains in spotting ambiguity. Clarification also fell sharply as the number of ' +
            'ambiguities per task rose.'
    },
    {
        setup: 'Four studies report that rewriting vague issues into structured problem statements helps agents.',
        question: 'Why is the claim graded strong despite varied sizes?',
        a: 'Single huge trial',
        b: 'Vendor benchmarks',
        c: 'Independent studies agree',
        e: 'Identical gains',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Rewriting'],
        explanation: 'Four independent teams in 2025 and 2026 each found a gain in the same direction, from about 4 ' +
            'points to about 20 percent. Each built its own tool and compared it with a default baseline, so the size ' +
            'is uncertain while the direction is not.'
    },
    {
        setup: 'Most coding benchmarks supply complete, unambiguous instructions and score only whether the result is correct.',
        question: 'What did a benchmark with hidden missing details reveal?',
        a: 'Agents ask well',
        b: 'Scores unchanged',
        c: 'Large judgment gap',
        e: 'Small models fail',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Detection'],
        explanation: 'On a 2026 benchmark where blockers surface only during exploration, no frontier model recovered ' +
            'more than a fraction of its full-information performance when it had to decide whether to ask. A ' +
            'benchmark with complete instructions rewards a lucky guess the same as a question.'
    }
];
exports.default = staffQuestions;
