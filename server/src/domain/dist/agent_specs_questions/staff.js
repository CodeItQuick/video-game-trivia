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
        a: 'Over 90 percent',
        b: 'About 50 percent',
        c: 'About 12 percent',
        e: 'Under 1 percent',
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
    },
    {
        setup: 'A product lead wants agents to work straight from the requirements documents written for stakeholders.',
        question: 'What should the org add before stakeholder documents reach agents?',
        a: 'Zero changes',
        b: 'Shorter summaries',
        c: 'Structured rewrite',
        e: 'Longer appendices',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Stakeholder Docs'],
        explanation: 'Four independent studies in 2025 and 2026 found that a structured, information-rich rewrite before the run raised resolved issues. A 2025 study of 18 practitioners found stakeholder requirements too abstract to hand over unchanged. Shorter or longer documents do not fix the structure.'
    },
    {
        setup: 'Your auditors need every generated line traced to a requirement. Your release process needs repeatable builds.',
        question: 'What does per-line requirement citation cost the release process?',
        a: 'Audit verifiability',
        b: 'Line traceability',
        c: 'Output determinism',
        e: 'Hallucination detection',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Release Cost'],
        explanation: 'A pre-registered 2026 study with Claude Sonnet 4.6 and GLM-5-turbo found that per-line citations lowered output determinism. They enabled automated detection of hallucinated code. Verifiability, traceability and detection are what the citations buy, not what they cost.'
    },
    {
        setup: 'Without line citations, automated hallucination detection in a 2026 spec study caught nothing.',
        question: 'What detection rate did per-line requirement citations enable?',
        a: 'About 10 percent',
        b: 'About 50 percent',
        c: 'Over 80 percent',
        e: 'Fully 100 percent',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Detection Rate'],
        explanation: 'With Claude Sonnet 4.6 and GLM-5-turbo over 840 implementations, citations enabled detection at about 86 and 88 percent. Without citations, detection was 0 percent. The rate was high but not complete.'
    },
    {
        setup: 'Your evaluation asks agents to label tickets as clear or ambiguous, and they score well.',
        question: 'On live ambiguous tickets, what do they mostly do?',
        a: 'Ask reliably',
        b: 'Ask too often',
        c: 'Proceed anyway',
        e: 'Refuse tasks',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Recognize Versus Act'],
        explanation: 'Four independent studies from 2025 and 2026 found that agents struggle to tell clear tasks from underspecified ones in practice. Models in 2026 recognized ambiguity when asked to judge it but rarely acted on it. A labeling score does not measure the decision to ask.'
    },
    {
        setup: 'A vendor cites a 2024 study in which code models, including ChatGPT 3.5, wrote code instead of asking.',
        question: 'What does that 2024 study support for current agents?',
        a: 'Exact rates',
        b: 'Nothing at all',
        c: 'The direction',
        e: 'The opposite',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Study Transfer'],
        explanation: 'The 2024 study used modified HumanEval problems and older models, so its exact rates do not carry over. Studies in 2025 and 2026 found that current agents still fail to ask on underspecified tasks. The direction holds, and the numbers belong to their models.'
    },
    {
        setup: 'Your platform team picks the agent for requirements intake by its coding benchmark rank. ClarEval tested eleven agents in 2026.',
        question: 'What must the intake team benchmark instead?',
        a: 'Coding accuracy',
        b: 'Token speed',
        c: 'Clarification skill',
        e: 'Context length',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Agent Selection'],
        explanation: 'ClarEval found in 2026 that agents like GPT-5-Coder excel at coding and lack clarification strategy. A second 2026 benchmark of six models agrees that coding strength does not carry over. Requirements intake needs its own measure.'
    },
    {
        setup: 'Your org wants to mandate dependency-aware edit plans for all agent work, citing the 5 of 7 result.',
        question: 'What limits the 5 of 7 repository result?',
        a: 'Too many repositories',
        b: 'Human graders only',
        c: 'Outdated model era',
        e: 'Missing baseline comparison',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Mandate Scope'],
        explanation: 'The result comes from GPT-4 era work in 2023, on C# package migration and Python edits across seven repositories. It had baselines with the same context and used build and validity checks. It is moderate evidence, not a mandate for every task.'
    },
    {
        setup: 'Your org plans to buy a million-token context model so agents can read whole repositories.',
        question: 'What cheaper option matched full repository context?',
        a: 'More agents',
        b: 'Longer prompts',
        c: 'Grounded plans',
        e: 'Higher temperature',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Context Spend'],
        explanation: 'In 2025, a plan grounded in the repository\'s real symbols used under 5 percent of a 128K window and matched GPT-4o given the whole repository. Qwen 2.5 Coder models were also tested. A compact plan can replace raw context.'
    },
    {
        setup: 'Your org cites the 2023 as-needed decomposition gains to set coding agent policy.',
        question: 'Where were the 2023 decomposition gains measured?',
        a: 'Enterprise codebases',
        b: 'Mobile app code',
        c: 'Non-code environments',
        e: 'SQL queries',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Evidence Domains'],
        explanation: 'The 2023 results came from ALFWorld, WebShop and TextCraft with GPT-3.5-era models, which are not code. The code evidence is a separate 2025 study on 12 open models. Policy for coding agents must lean on that code study.'
    },
    {
        setup: 'Your org gates agent patches on passing tests. A 2026 study checked test-passing patches against formal specifications.',
        question: 'About what share of test-passing patches admitted counterexamples?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About a quarter',
        e: 'About two thirds',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Counterexamples'],
        explanation: 'On 500 SWE-bench Verified issues with formally verified correctness, a quarter of test-passing patches admitted counterexamples in 2026. A 2021 study of seven pre-LLM repair tools found about 59 percent of such patches correct. Tests overstate correctness in both eras.'
    },
    {
        setup: 'A 2026 benchmark reports that fewer than half of resolved issues met their design constraints.',
        question: 'Which measurement caveat applies to that compliance figure?',
        a: 'Human raters',
        b: 'Synthetic issues',
        c: 'LLM-based verifier',
        e: 'Tiny sample',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'LLM Verifier'],
        explanation: 'The study aligned 495 issues and 1,787 validated constraints with SWE-bench Verified and Pro. Compliance was checked by an LLM-based verifier, not by people. The issues were real and the sample was not small.'
    },
    {
        setup: 'Your platform team wants one agent session to write both the feature code and its acceptance tests.',
        question: 'Which authoring rule does the fault-detection evidence support?',
        a: 'Share one session',
        b: 'Test after coding',
        c: 'Separate test authoring',
        e: 'Remove acceptance tests',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Separate Authoring'],
        explanation: 'A 2026 study across tasks and agentic workflows found that faults in code were replicated in tests generated after it. Those tests detected 14 percent of faults, against 25 percent for independent tests. The abstract does not name the models.'
    },
    {
        setup: 'Several studies rate LLM first-draft requirements documents as good as or better than human drafts.',
        question: 'What did these requirements draft ratings leave unmeasured?',
        a: 'Rater judgment',
        b: 'Drafting time',
        c: 'Downstream outcomes',
        e: 'Document quality',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Rating Validity'],
        explanation: 'The studies from 2023 to 2025 had people rate small or single systems. None measured what happened downstream when the drafts were used. An industrial 2025 report found the drafts often needed human revision.'
    },
    {
        setup: 'Leadership asks whether LLMs can take over requirements quality review. Four independent studies put LLMs near half of expert issues.',
        question: 'Why does the about-half review finding grade strong?',
        a: 'Single large study',
        b: 'Vendor benchmarks',
        c: 'Independent agreement',
        e: 'Expert opinion',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Evidence Strength'],
        explanation: 'Four independent studies from 2024 to 2026, on different models and documents, agree on about half. Agreement across independent teams is what earns a strong grade. The belief that LLMs can take over review does not survive it.'
    },
    {
        setup: 'Your organization plans a policy to always buy the newest model for specification review and drafting.',
        question: 'What does the evidence say about this model policy?',
        a: 'Strong support',
        b: 'Proven optimum',
        c: 'Counter evidence',
        e: 'Legal mandate',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Model Upgrades'],
        explanation: 'Requirement review progress was non-monotonic across five model generations in 2026. A smaller model beat its larger sibling on TLA+, and GPT-5 was less stable than GPT-5-mini as a story checker. Newer is not reliably better.'
    },
    {
        setup: 'You want GPT-5.1 INVEST scores as a team-wide user story quality metric.',
        question: 'What limits GPT-5.1 INVEST scores as a metric?',
        a: 'Excess leniency',
        b: 'Random output',
        c: 'Moderate agreement',
        e: 'Perfect agreement',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Metric Validity'],
        explanation: 'In one 2026 replication on 49 stories, rank correlations with experts were about 0.53 to 0.65. The model scored Independent and Small more strictly, not more leniently. One study on one model is a thin base for a metric.'
    },
    {
        setup: 'A director cites 114 spec-driven repositories where better specs went with fewer bug-fix commits, and plans a mandate.',
        question: 'Which confound did that repository study itself report?',
        a: 'Tiny sample',
        b: 'Private code',
        c: 'Team size',
        e: 'Model choice',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Confounds'],
        explanation: 'The 2026 study scored 114 open-source repositories and found 11.8 against 20.4 percent bug-fix commits. The result is correlational, and the top third had a median of four times as many contributors. The sample was not tiny and the code was public.'
    },
    {
        setup: 'A 2026 census counted agent spec files in tens of thousands of GitHub repositories, attributed to named tools.',
        question: 'What does that spec file census leave unmeasured?',
        a: 'Tool names',
        b: 'File counts',
        c: 'Private codebases',
        e: 'Adoption speed',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Census Limits'],
        explanation: 'The census counted 470,795 spec files in 73,030 public GitHub repositories and attributed them to 17 named tools. It measured how fast adoption grew, within about a year. It covered public repositories only, so private codebases are outside it.'
    },
];
exports.default = staffQuestions;
