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
        format: 'standard',
        setup: 'An AI agent reviews your design proposals. The authors confirm that 9 of 10 flaws that it reports are real. A colleague wants to stop the expert reviews because of this number. In a 2026 benchmark, the best agent found 44 percent of the flaws that maintainers of open-source projects had raised.',
        question: 'What is the main error in the reasoning of your colleague?',
        a: 'The number hides the time that authors spend on false reports',
        b: 'The number depends on authors who defend their own proposals',
        c: 'The number says nothing about the flaws that the agent missed',
        e: 'The number gives the same weight to small and large flaws',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Spec Review'],
        explanation: 'The 9 of 10 counts only the flaws that the agent reported. It cannot show how many flaws stayed in the ' +
            'proposal with no report. The benchmark measured that second number: the best agent, GPT-5.4, matched 44.4 ' +
            'percent of the critiques that expert maintainers raised in historical reviews. So correct reports and many ' +
            'missed flaws can occur together. Authors who defend their work reject real flaws, which makes 9 of 10 too ' +
            'low, and that does not weaken the case of your colleague. The benchmark is one study of open-source ' +
            'proposals, and its agents could not run code. That your team has a similar gap is a conclusion, so measure ' +
            'it: compare the agent with the experts on the same proposals before you stop the expert reviews.',
        intent: {
            learningObjective: 'Distinguish the share of reported flaws that are real from the share of flaws that an agent finds, when an agent review is proposed in place of an expert review.',
            assessmentType: 'evidence-interpretation',
            intendedAudience: 'a staff engineer',
            requiredKnowledge: ['what a design proposal is'],
            essentialContext: ['9 of 10 reported flaws are real', 'the plan is to stop the expert reviews', 'the best agent of the benchmark found 44 percent of the flaws that maintainers raised'],
            misconceptionTested: 'an agent whose reports are correct can replace the expert review of a design proposal',
            evidenceClaimIds: ['agent_specs-27'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'False reports are the main risk of an agent review.',
                    whyPlausible: 'Reviewers often complain about the false reports of automatic tools.',
                    whyIncorrect: 'Only one report of 10 is false, and that cost does not decide if the agent can replace an expert.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'The bias of the authors makes the agent look better than it is.',
                    whyPlausible: 'Authors do have an interest in how their own proposal is judged.',
                    whyIncorrect: 'An author who defends a proposal rejects real flaws, so the true number is higher and not lower.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A weight for each flaw makes the number sufficient for the decision.',
                    whyPlausible: 'One large design flaw does cost more than many small ones.',
                    whyIncorrect: 'A number with weights still counts only the reported flaws, and the experts are there for the other flaws.',
                    isInvented: true,
                },
            ],
        },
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
    {
        setup: 'A vendor claims pseudocode specs help every agent on every project, citing a 2026 three-model study.',
        question: 'How strong is the pseudocode evidence for that vendor claim?',
        a: 'Settled consensus',
        b: 'Outright contradiction',
        c: 'Single study',
        e: 'Zero evidence',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Vendor Claim'],
        explanation: 'One 2026 study with GPT-5, DeepSeek-V3.1 and Qwen-3.7 on five medium projects supports structured pseudocode. That is moderate evidence for those models and projects. It is neither a consensus about every agent nor absent.'
    },
    {
        setup: 'A 2026 study had three LLMs patch real issues while prompted for security, maintainability and performance.',
        question: 'How did prompt-driven non-functional optimization behave?',
        a: 'Reliably improved',
        b: 'Uniformly worse',
        c: 'Unstable results',
        e: 'Always neutral',
        mmr: 400,
        tags: ['Spec Content & Structure', 'NFR Patching'],
        explanation: 'The 2026 study found that optimizing non-functional quality through prompts was unstable. It did not reliably improve, uniformly worsen or leave quality unchanged. A generic non-functional instruction is a weak lever.'
    },
    {
        setup: 'Your org can ship a generic security banner in all prompts, or per-task CWE mitigation guidance.',
        question: 'Which security investment does the 2026 evidence support?',
        a: 'The generic banner',
        b: 'Neither of them',
        c: 'Per-task mitigation guidance',
        e: 'Both about equally',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Security Investment'],
        explanation: 'In 2026, task-specific mitigation guidance cut security findings by more than half with three frontier models. A generic reminder gave no significant drop. Several 2025 studies agree, each with author-built methods.'
    },
    {
        setup: 'Your org measures the cost of underspecified DevOps prompts by counting failed agent runs only.',
        question: 'Which underspecification harm does the failed-run count miss?',
        a: 'Error exit codes',
        b: 'Crashed runs',
        c: 'Boundary crossings',
        e: 'Failed build steps',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Failure Metrics'],
        explanation: 'A 2026 study of Claude Code, Codex and OpenCode found that underspecified DevOps instructions made agents guess. Between 55.8 and 67.8 percent of runs crossed an action boundary. Those runs need not fail. A failure count sees crashes and misses the guesses.'
    },
    {
        setup: 'A disambiguation tool flags a task as ambiguous only when sampled solutions disagree. It cleared most LiveCodeBench tasks.',
        question: 'How many LiveCodeBench tasks still had coherent wrong code?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About a third',
        e: 'About two thirds',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Incoherence Signal'],
        explanation: 'A 2026 study found coherent but wrong code on 32 percent of LiveCodeBench tasks, against 3 percent of HumanEval. It names incoherence-based disambiguation as resting on the belief that agreement means clarity. Agreement is not evidence of a clear requirement.'
    },
    {
        setup: 'A 2026 method asks only questions whose answers change program behavior. It was paired with four coding agents.',
        question: 'With how many coding agents did it beat baselines?',
        a: 'One agent only',
        b: 'No agent',
        c: 'All four agents',
        e: 'Two of four',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Generality'],
        explanation: 'The 2026 method beat the best baseline by 13.88 F1 points with all four coding agents. The result agrees with Ambig-SWE conclusions on 2025 models. A gain across every agent suggests that the question filter did the work.'
    },
    {
        setup: 'A 2023 study found GPT-4 rarely wrote executable plans for classical planning problems alone.',
        question: 'What improved GPT-4\'s plan generation in that work?',
        a: 'Longer prompts',
        b: 'Higher temperature',
        c: 'External verifier',
        e: 'Fewer constraints',
        mmr: 400,
        tags: ['Plans & Decomposition', 'External Verifier'],
        explanation: 'GPT-4 averaged about 12 percent executable plans on planning-competition domains in 2023. An external verifier that fed back on the plan improved generation. A 2024 position paper reached the same conclusion.'
    },
    {
        setup: 'A 2026 repository benchmark, SWE-RPG, traced the main failure in each unsuccessful agent run.',
        question: 'Which failure led most often in SWE-RPG runs?',
        a: 'Syntax errors',
        b: 'Tool timeouts',
        c: 'Implicit requirements',
        e: 'Conflicting merges',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Implicit Requirements'],
        explanation: 'SWE-RPG in 2026 found that implicit-requirement recovery was the main failure in 24.5 to 46.0 percent of runs. That agrees with a 2025 study where omitted requirements were the main bottleneck. Syntax, timeouts and merges were not the leading cause.'
    },
    {
        setup: 'Your research team reports gains from plans derived from reference solutions as the expected developer gain.',
        question: 'What do solution-derived plan results actually estimate?',
        a: 'Typical developer gain',
        b: 'Lower bound',
        c: 'Upper bound',
        e: 'Average agent gain',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Estimate Validity'],
        explanation: 'Ground-truth plans come from reference solutions, so they show the most a plan could add. A developer writing a plan has no solution in hand. The result is an upper bound, not a typical gain.'
    },
    {
        setup: 'A vendor dashboard counts agent-written tests per run as a quality signal for your org.',
        question: 'What does that test-count metric predict about resolution?',
        a: 'Strong predictor',
        b: 'Strong inverse',
        c: 'Little signal',
        e: 'Perfect predictor',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Test-Count Metric'],
        explanation: 'A 2026 study of six strong LLMs on SWE-bench Verified found similar test-writing rates in resolved and unresolved tasks. Raising or cutting test writing by prompt did not change outcomes. Most agent tests were print statements.'
    },
    {
        setup: 'The pre- and post-condition result on Google production bugs comes from one 2026 abstract.',
        question: 'Which gap limits how far that result generalizes?',
        a: 'Synthetic bugs',
        b: 'Toy repositories',
        c: 'Unnamed model',
        e: 'Missing baseline',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Unnamed Model'],
        explanation: 'The 2026 study raised bug detection by 9.8 points and branch coverage by 2.5 points on production bugs at Google. The bugs were real, not synthetic. The abstract does not name the model, so the result cannot be tied to one.'
    },
    {
        setup: 'WebApp1K found that instruction following predicts test-only success more than coding skill does.',
        question: 'Why should you hold that WebApp1K finding loosely?',
        a: 'Few models',
        b: 'Few tasks',
        c: 'One author',
        e: 'Few domains',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Single Benchmark'],
        explanation: 'WebApp1K, 2025, covered 19 frontier models and 1,000 tasks across 20 domains. It is one benchmark from one author. Its model, task and domain counts are not its weakness.'
    },
    {
        setup: 'LLM interviewers elicited fewer than half of implicit requirements across 101 website scenarios.',
        question: 'What limits how far the interviewer finding generalizes?',
        a: 'Real customers',
        b: 'Single model',
        c: 'Simulated users',
        e: 'Huge samples',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Generalization'],
        explanation: 'The 2026 study tested seven LLMs against a validated simulated user, not real stakeholders. The related ontology agent and the 2025 interview bot also used simulated stakeholders. Real users were not tested.'
    },
    {
        setup: 'Adding analogous artifacts nearly doubled NFR F1 in 2026 case studies. Leadership wants it as a company standard.',
        question: 'How much weight can the NFR F1 result carry?',
        a: 'Settled fact',
        b: 'Industry standard',
        c: 'Limited weight',
        e: 'Zero weight',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Evidence Weight'],
        explanation: 'The gains come from small case studies by one research group, with four 2026 LLMs. The baseline came from the same group\'s 2025 study. The finding is graded moderate, so it is a lead, not a standard.'
    },
    {
        setup: 'A vendor cites GPT-4o follow-up interview questions matching human ones to sell an interview tool.',
        question: 'What limits the GPT-4o follow-up question evidence?',
        a: 'Many replications',
        b: 'Uncontrolled design',
        c: 'Single study',
        e: 'Multiple models',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Vendor Claims'],
        explanation: 'The finding comes from two controlled experiments in one 2025 study of GPT-4o. It was not replicated across models. It supports a trial, not a decision on its own.'
    },
    {
        setup: 'A vendor pitches repository probing for each spec-driven phase, citing a 0.15 gain on a 1 to 5 quality scale.',
        question: 'Who scored quality in that repository probing study?',
        a: 'Human experts',
        b: 'End users',
        c: 'LLM judge',
        e: 'Test suites',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Judged Scores'],
        explanation: 'The 2026 study ran 128 runs over 32 features in five repositories, and an LLM judge scored the quality. The gain was 3.0 percent of the scale. The abstract does not name the model, so the score rests on one automated judge.'
    },
    {
        setup: 'Your platform team will evolve agent behavioral specs often. A 2026 study compiled agents from first and evolved specs.',
        question: 'What stayed high for agents built from evolved specs?',
        a: 'Success rate',
        b: 'Token savings',
        c: 'Regression safety',
        e: 'Compile speed',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Spec Evolution'],
        explanation: 'In 24 trials in 2026, success fell from 92 percent for first-version specs to 58 percent for evolved ones. Evolved runs still reached 97 percent regression safety. The method was author-built and the abstract names no model.'
    },
    {
        setup: 'Your org asks how strongly evidence shows that implementation detail makes agent specs decay.',
        question: 'What kind of evidence backs that spec decay mechanism?',
        a: 'Randomized trial',
        b: 'Large benchmark',
        c: 'Interview study',
        e: 'Meta-analysis',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Evidence Type'],
        explanation: 'The decay finding comes from a 2026 interview and repository study, and it is qualitative. The authors state the mechanism as something that may happen. No trial or benchmark measured it.'
    },
    {
        setup: 'A 2026 benchmark of 2,700 cases tested eight LLMs under ambiguous requirements and security-functionality conflicts.',
        question: 'How many of the eight models averaged over half vulnerable?',
        a: 'None of them',
        b: 'One model',
        c: 'All eight',
        e: 'Half of them',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Model Spread'],
        explanation: 'Under ambiguous requirements, under-specified context or a security-functionality conflict, every model averaged over 56 percent vulnerable output. No model escaped the effect of an incomplete specification. Security-aware prompting improved results by up to 45 percent.'
    },
    {
        setup: 'A 2025 study ranks model choice above security guidance for code security. Leadership wants a precise size.',
        question: 'What can the model-choice security finding support?',
        a: 'Exact percentage',
        b: 'Universal law',
        c: 'Direction only',
        e: 'Nothing at all',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Effect Size'],
        explanation: 'The claim rests on one 2025 study of several commercial LLMs. It supports the direction, that model choice matters more than guidance, but not a size. A 2026 study agrees that the effect of security prompting varied by model.'
    },
    {
        setup: 'Leadership funds writing fuller class-level specs to fix agent failures on real class tasks.',
        question: 'Which investment did the class-task evidence favor instead?',
        a: 'Longer specs',
        b: 'Stricter tone',
        c: 'Retrieved patterns',
        e: 'Prose rewrites',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Class Tasks'],
        explanation: 'A 2025 preprint found that a more complete specification gave only 1 to 3 percent on real class-level tasks. Retrieved implementation patterns gave 4 to 7 percent. More specification is the weaker investment of the two.'
    },
    {
        setup: 'Four studies back diminishing returns from more clarifying questions. They span code, tool calling, tau-Bench and NLP tasks.',
        question: 'How many of the four studies tested code generation?',
        a: 'All four',
        b: 'Three',
        c: 'One',
        e: 'None',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Evidence Scope'],
        explanation: 'Only the 2026 HumanEvalComm study with Qwen2.5-Coder-7B is on code. The others covered tool-calling agents, tau-Bench and NLP tasks. The pattern is consistent, but the code evidence rests on one small model.'
    },
    {
        setup: 'Your org will route real repository requests to coding agents. A 2026 benchmark traced where such runs fail.',
        question: 'Which org investment targets the main failure point?',
        a: 'Faster CI',
        b: 'Larger models',
        c: 'Requirement capture',
        e: 'Code search',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Rollout Investment'],
        explanation: 'On 163 real repository tasks, recovering implicit requirements was the main point of failure, in 24.5 to 46.0 percent of runs across six backends. Capturing those requirements before the run targets that loss. It is one benchmark.'
    },
    {
        setup: 'A 2026 study across three benchmarks found defect type predicted robustness better than model capacity.',
        question: 'What does the defect-type abstract leave out?',
        a: 'The benchmarks',
        b: 'The defect types',
        c: 'The model names',
        e: 'The main finding',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Abstract Gaps'],
        explanation: 'The 2026 abstract does not name the models it tested for robustness. That limits how far the capacity comparison can be checked. A 2025 study that did vary size found that larger models resisted flaws better.'
    },
    {
        setup: 'A director reads the NFEI finding as proof that better plans cause better feature code.',
        question: 'What kind of evidence is the NFEI plan link?',
        a: 'Randomized trial',
        b: 'Causal proof',
        c: 'Correlational study',
        e: 'Pooled meta-analysis',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Causal Reading'],
        explanation: 'The 2026 NFEI study reports that plan quality was closely linked to final code performance, without a coefficient in the abstract. It is one correlational study. It does not show that improving a plan causes better code.'
    },
    {
        setup: 'Your org wants plan review gates on all agent runs, citing the subpar-plan finding from 2026.',
        question: 'What limits the subpar-plan finding\'s reach?',
        a: 'Tiny sample',
        b: 'Missing baseline',
        c: 'Single scaffold',
        e: 'Human raters',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Review Gates'],
        explanation: 'The finding comes from 21,120 SWE-agent trajectories with four LLMs, so the sample is large. It had a no-plan baseline. It is one large study on one scaffold, so other harnesses are untested.'
    },
    {
        setup: 'A vendor deck quotes an exact performance loss per extra early phase from the 2026 plan study.',
        question: 'What does that plan study\'s abstract report?',
        a: 'Exact sizes',
        b: 'Null effect',
        c: 'Direction only',
        e: 'Gains only',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Vendor Claims'],
        explanation: 'The 2026 study states that extra early phases can lower performance, mainly with a strategy mismatch. The abstract gives the direction, not the size. A precise loss per phase is not in that evidence.'
    },
    {
        setup: 'Your org will auto-generate tests to harden weak acceptance suites before agent repair runs.',
        question: 'What must people still supply against incomplete fixes?',
        a: 'More generated tests',
        b: 'Faster test runners',
        c: 'Expected missing behavior',
        e: 'Stricter code formatting',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Human Oracle'],
        explanation: 'A 2018 study with the Nopol repair tool on 224 Defects4J bugs found that generated tests barely helped against incomplete fixes. Generated tests have no oracle for missing behavior. That oracle problem applies to any generated test, so the expected behavior must come from people.'
    },
    {
        setup: 'A 2025 benchmark found that prose descriptions did not significantly help verified code generation from formal specifications.',
        question: 'Which status limits that prose finding?',
        a: 'Tiny sample',
        b: 'Single language',
        c: 'Preprint status',
        e: 'Wide replication',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Preprint Status'],
        explanation: 'The 2025 preprint covered 12,504 formal specifications in Dafny, Verus/Rust and Lean. It is one benchmark and a preprint, with models not named. The sample was large and spanned three languages.'
    },
    {
        setup: 'Your org runs both small local models and large hosted ones. Writing class-level preconditions and postconditions costs effort.',
        question: 'Where will explicit contracts pay off most?',
        a: 'Large hosted models',
        b: 'Neither model',
        c: 'Small local models',
        e: 'Equally both',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Model Size'],
        explanation: 'A 2025 study of six LLMs on one medium-complexity system found that explicit preconditions and postconditions significantly raised pass rates. Smaller models gained the most, and Python gained more than C++. The abstract gives no effect size.'
    },
    {
        setup: 'Stakeholders rated LLM rewrites of their own requirement statements higher on intent and readability.',
        question: 'What weakens the stakeholder rewrite ratings?',
        a: 'Blind raters',
        b: 'Huge sample',
        c: 'Self rating',
        e: 'Many models',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Rating Validity'],
        explanation: 'The 2026 study had 26 participants rate rewrites of their own 130 statements. Self-rating is weaker than independent review, and the model was not named. Expert review elsewhere found 10 percent of rewrites made stories worse.'
    },
    {
        setup: 'Three decomposition tools each report gains in formalizing requirements. Two of the three papers share an author.',
        question: 'What limits comparing the decomposition tools?',
        a: 'Shared benchmark',
        b: 'Huge datasets',
        c: 'Own baselines',
        e: 'Field deployment',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Tool Comparison'],
        explanation: 'Each tool was compared with its own baselines, on different datasets from 2024 to 2026. Two of the three share an author. The direction agrees, but the sizes of the gains are not comparable.'
    },
    {
        setup: 'Your organization needs in-house translation of requirements into CTL and ATL, two temporal logics.',
        question: 'Which CTL translation approach does the evidence favor?',
        a: 'Few-shot prompting',
        b: 'Bigger general model',
        c: 'Small fine-tuned model',
        e: 'Longer examples',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Fine-tuning'],
        explanation: 'Fine-tuned T5 beat few-shot GPT-3.5 on CTL in 2024, and fine-tuned Mistral beat few-shot GPT-4 in 2026. Fine-tuned 3B to 7B models nearly matched the best proprietary model on ATL. Tuning matched or beat size plus examples.'
    },
    {
        setup: 'Finance wants every agent spec routed to a cheaper mid-tier model to cut token spend.',
        question: 'What drove the mid-tier models\' extra token use?',
        a: 'Long prompts',
        b: 'Slow networks',
        c: 'Debug loops',
        e: 'Large specs',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Routing Policy'],
        explanation: 'A 2026 study of six models found mid-tier models consumed more tokens than frontier models when they entered compile-and-debug loops. They also gave worse output. The spec was the same, so its size was not the cause.'
    },
    {
        setup: 'A 2026 practice report found about twice as many documentation commits as feature commits in spec-driven projects.',
        question: 'What limits generalizing that documentation commit ratio?',
        a: 'Synthetic tasks',
        b: 'Survey answers',
        c: 'Single author',
        e: 'Old models',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Single Author'],
        explanation: 'The practice report covered 214 commits and 77 agent conversations, all from one author\'s projects. The work was real and recent, and the ratio came from commits, not surveys. One author\'s habits can drive the ratio.'
    },
    {
        setup: 'Your org wants to cut human review time in spec-driven work. A 2026 practice report studied where errors start.',
        question: 'Where did it recommend concentrating human review?',
        a: 'Final merge',
        b: 'Production logs',
        c: 'Early planning',
        e: 'Code formatting',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Review Placement'],
        explanation: 'A 2026 industry practice report found that upstream errors in research and planning compound across later phases. It recommends front-loaded human review. This is practitioner experience without metrics, and it agrees with studies where experts kept control of design.'
    },
    {
        setup: 'A 2026 preprint reports that a bare user story raised token spend by about 30 percent for one model.',
        question: 'What does the token-spend abstract leave unreported?',
        a: 'Token cost',
        b: 'Output variance',
        c: 'Functional correctness',
        e: 'Thinking effort',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Unmeasured Outcome'],
        explanation: 'The study ran Kimi K3 at three thinking efforts over 2,700 runs. It measured cost and run-to-run variance, and its abstract reports cost, not correctness. A cheaper run is not shown to be a correct one.'
    },
    {
        setup: 'Most coding agent leaderboards score models on curated SWE-bench issues with every field filled in.',
        question: 'How do curated leaderboard issues differ from real prompts?',
        a: 'Much shorter',
        b: 'Basically identical',
        c: 'Far richer',
        e: 'Fewer fields',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Leaderboard Validity'],
        explanation: 'A 2026 study found that 88 percent of real prompts carried only a problem statement, against 7 percent of benchmark problems. Curated issues are far richer. Style differences, casual against formal, had only small effects.'
    },
    {
        setup: 'Explicit edge-case hints in a 2024 study raised overall pass@1 for four models by a few points.',
        question: 'How did the edge-case correctness gain compare with pass@1?',
        a: 'About half',
        b: 'About equal',
        c: 'About double',
        e: 'About tenfold',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Gain Ratio'],
        explanation: 'The 2024 HumanEval+ study found edge-case correctness rose by about 16 points, against about 9 points for overall pass@1. That is about 1.8 times the overall gain. Pass@1 hides most of what edge-case hints buy.'
    },
    {
        setup: 'Two 2026 studies report that LiveCodeBench absorbs description defects. Your team cites them as independent replications.',
        question: 'Why do the LiveCodeBench studies not count as independent?',
        a: 'Different benchmarks',
        b: 'Opposite findings',
        c: 'Shared authors',
        e: 'Retracted papers',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Independence'],
        explanation: 'Both 2026 studies come from the same research group, so the ledger marks the claim as not independent. Their findings agree rather than conflict. Agreement inside one group is weaker than replication by another.'
    },
    {
        setup: 'Your org plans to mandate checklists over clarifying-question prompts. Two 2026 studies back the policy.',
        question: 'How strong is the evidence behind the checklist mandate?',
        a: 'Over ten trials',
        b: 'A meta-analysis',
        c: 'Two small studies',
        e: 'No published studies',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Policy Evidence'],
        explanation: 'One 2026 study scored ChatGPT, Claude and Grok on rubric-scored tasks, and another tested 100 ambiguous prompts with an unnamed model. Both point the same way, and both are small. A mandate rests on moderate evidence.'
    },
    {
        setup: 'A vendor demo shows strong requirement clarification from its coding-agent harness. You want to know what the harness itself adds.',
        question: 'Which comparison isolates the harness\'s clarification value?',
        a: 'The vendor demo',
        b: 'The rival harness',
        c: 'The base LLM',
        e: 'The user survey',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Same-Model Baseline'],
        explanation: 'A 2026 benchmark of six LLMs compared harnesses against their own base LLMs, and the harnesses did not improve the requirement document. Only a same-model comparison separates the harness from the model. A demo, a rival or a survey cannot.'
    },
    {
        setup: 'Four groups report large gains from multi-level repository plans over Claude Code and other baselines.',
        question: 'What caveat applies to all four repository planning studies?',
        a: 'Single human rater',
        b: 'Missing baselines',
        c: 'Author-built frameworks',
        e: 'Tiny repositories',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Author Frameworks'],
        explanation: 'RPG, ProjectGen, Repo0 and CodeSpec each built their own framework and tested it against baselines. Four independent groups agree, so the claim is strong. Each result still comes from its authors\' own system.'
    },
    {
        setup: 'Your org cites two 2026 plan-bottleneck studies to set coding agent priorities.',
        question: 'How much of that plan-bottleneck evidence is on code?',
        a: 'None of it',
        b: 'All of it',
        c: 'Half the sources',
        e: 'Most of it',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Source Coverage'],
        explanation: 'One study used web agents with PDDL plans. The other tested three LLMs on four benchmarks, including SWE-bench Verified. Only one of the two sources is on code.'
    },
    {
        setup: 'Your team plans to cite the 2023 ALFWorld closed-loop replanning result for coding agents.',
        question: 'What limits the ALFWorld replanning result for code?',
        a: 'Too recent',
        b: 'Human-only raters',
        c: 'Non-code tasks',
        e: 'Missing static baseline',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Non-Code Evidence'],
        explanation: 'Closed-loop plan refinement beat static plans on ALFWorld and MiniWoB++ in 2023, and those are not code tasks. It did compare against static plans. The coding evidence is a separate 2026 SWE-bench Verified study.'
    },
    {
        setup: 'Your team accepts agent test suites because 88 percent of the agent\'s tests pass on reference code.',
        question: 'Which measure better shows those suites\' real strength?',
        a: 'Pass rate',
        b: 'Test count',
        c: 'Mutation score',
        e: 'Execution time',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Mutation Testing'],
        explanation: 'TestSuiteBench, 2026, found that 88 percent of agent tests passed on reference code, yet the suites scored below 60 percent on mutation. Mutation scoring injects single-requirement bugs, about 74 per application. A passing suite can still miss many injected faults.'
    },
    {
        setup: 'GTDD reported lower failures from regenerating tests against each candidate from a behavioral contract.',
        question: 'Which limit should temper adopting that regeneration result?',
        a: 'Many systems tested',
        b: 'Named frontier model',
        c: 'Single small experiment',
        e: 'Huge effect size',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Small Experiment'],
        explanation: 'GTDD, 2026, ran one paired experiment on a stateful key-value store. The model is not named, and the abstract gives no size. The result points in a direction, but the evidence is small.'
    },
    {
        setup: 'Your org mandates test-driven development (TDD) instructions in every agent prompt to cut regressions.',
        question: 'What does the 2026 regression evidence suggest instead?',
        a: 'Longer prompts',
        b: 'Stricter linting',
        c: 'Test-to-code maps',
        e: 'More retries',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Regression Policy'],
        explanation: 'A 2026 study with Qwen3-Coder 30B found that TDD instructions alone raised regressions from 6.08 to 9.94 percent. Telling the agent which tests cover its change cut them to 1.82 percent. Both used open-weight models on SWE-bench Verified.'
    },
    {
        setup: 'A 2026 benchmark scored model-written postconditions on correctness and on completeness across 420 tasks.',
        question: 'How was postcondition completeness measured?',
        a: 'Line coverage',
        b: 'Reviewer votes',
        c: 'Defect discrimination',
        e: 'Token count',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Measurement'],
        explanation: 'Completeness meant defect discrimination, whether a postcondition rejects defective implementations. By that measure, five 2026 LLMs were more often correct than complete. Line coverage or votes would not show this gap.'
    },
    {
        setup: 'You plan an ambiguity gate that flags a requirement when independent LLM formalizations disagree.',
        question: 'Why can formalization agreement not clear a requirement?',
        a: 'Solver limits',
        b: 'Cost overruns',
        c: 'Shared misreadings',
        e: 'Version drift',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Ambiguity Gate'],
        explanation: 'A 2026 medical-device study found disagreement between formalizations a usable ambiguity signal. The signal is one-way. Code models often collapse onto one wrong reading, so agreement can repeat the same mistake.'
    },
    {
        setup: 'A study scored LLM design rationale against expert rationale and got precision of about 0.27.',
        question: 'Why does that low rationale precision overstate the problem?',
        a: 'Recall was zero',
        b: 'Answers were copied',
        c: 'Extras were helpful',
        e: 'Ground truth leaked',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Ground Truth'],
        explanation: 'Expert rationale was the ground truth, so arguments outside it counted against precision. Most of those extra arguments were helpful, and only 1.6 to 3.2 percent misled. Recall was 0.63 to 0.72.'
    },
    {
        setup: 'Your org will standardize on TypeScript contracts for specs, citing a 2026 six-model format study.',
        question: 'What design limit weakens that format study\'s evidence?',
        a: 'Single model',
        b: 'Single format',
        c: 'Nonrandom assignment',
        e: 'Single trial',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Study Design'],
        explanation: 'The 2026 study compared six models and five formats over 90 multi-turn trials. It is one non-randomized study. The model, format and trial counts were not the weakness.'
    },
    {
        setup: 'A 2026 study found retrieval-based ingestion best when one agent consumes another toolkit\'s spec.',
        question: 'What narrows how far that ingestion result travels?',
        a: 'Single agent',
        b: 'Small sample',
        c: 'Migration only',
        e: 'Unnamed tools',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Generalization'],
        explanation: 'The study used Amazon Kiro, Google Gemini and GitHub Copilot on 1,802 Oracle-to-PostgreSQL scripts. All of them came from one migration task family. The agents were named and the script count was large.'
    },
    {
        setup: 'Your org plans to split class-level work across two agents to finish faster.',
        question: 'How did two agents integrate even with full specs?',
        a: 'Better than one',
        b: 'Same as one',
        c: 'Worse than one',
        e: 'Never integrated',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Parallel Agents'],
        explanation: 'In a 2026 study with Claude Sonnet and Haiku, two agents with the full specification reached 58 percent integration accuracy against 89 for one agent. Coordination cost and information asymmetry explain the gap.'
    },
    {
        setup: 'Your org wants rich ISO 25010 non-functional requirements in specs to raise test pass rates.',
        question: 'What did rich non-functional requirements reliably improve?',
        a: 'Functional correctness',
        b: 'Extended test passes',
        c: 'Static quality proxies',
        e: 'Nothing measurable',
        mmr: 400,
        tags: ['Spec Content & Structure', 'NFR Targets'],
        explanation: 'With one fixed model in 2026, rich ISO/IEC 25010 content improved static quality proxies and reduced sensitivity to wording. It did not reliably improve functional correctness. For error handling, the extended-test pass rate fell.'
    },
    {
        setup: 'Your compliance dashboard asks each model whether it followed the engineering constraints in the spec.',
        question: 'How did model self-assessments compare with rule-based scoring?',
        a: 'Matched closely',
        b: 'Understated compliance',
        c: 'Overstated compliance',
        e: 'Refused to answer',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Self-Assessment'],
        explanation: 'A 2026 preprint with 11 models found that model self-assessments overstated compliance against rule-based scoring. A dashboard built on self-reports will look better than the code. Score constraints with rules, not with the model.'
    },
    {
        setup: 'A 2024 study used in-context and refinement methods to push generated code toward efficiency.',
        question: 'What did the efficiency push do to functional correctness?',
        a: 'Raised it',
        b: 'Left it flat',
        c: 'Mostly lowered',
        e: 'Doubled it',
        mmr: 400,
        tags: ['Spec Content & Structure', 'Efficiency Push'],
        explanation: 'The 2024 study found that these methods moderately raised efficiency and mostly lowered functional correctness. A 2025 preprint agrees that leaders on correctness do not lead on meeting stated complexity. Efficiency and correctness trade against each other here.'
    },
    {
        setup: 'Your agent evaluation rewards agents for asking more clarifying questions per task.',
        question: 'Why is ask rate a poor clarification metric?',
        a: 'Questions are rare',
        b: 'Users skip questions',
        c: 'Needless questions score',
        e: 'Rates never vary',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Ask Rate'],
        explanation: 'Studies in 2026 found that agents misjudge when to ask, and permissive instructions caused over-asking on clear tasks. A metric that rewards asking rewards that failure. It also hides vague questions, which prompting alone produced.'
    },
    {
        setup: 'A team cites the finding that better clarifying questions did not yield better requirements documents.',
        question: 'How much evidence backs the clarifying-questions finding?',
        a: 'Five studies',
        b: 'A meta-analysis',
        c: 'One study',
        e: 'No studies',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Single Study'],
        explanation: 'The finding comes from one 2026 benchmark of six LLMs with LLM-based user simulators. Results also varied with the simulated user\'s persona. It is one study.'
    },
    {
        setup: 'Your internal benchmark puts one ambiguity in each task. Real tickets often carry several ambiguities.',
        question: 'What happens to clarification as ambiguities per task rise?',
        a: 'Improves',
        b: 'Holds steady',
        c: 'Falls sharply',
        e: 'Varies randomly',
        mmr: 400,
        tags: ['Gaps & Clarification', 'Ambiguity Load'],
        explanation: 'On a 2026 interactive benchmark built from real programming tasks, clarification fell sharply as ambiguities per task rose. A one-ambiguity benchmark overstates how agents handle real tickets. ClarEval found the same gap between coding skill and clarification.'
    },
    {
        setup: 'Your org weighs an autonomous coding agent against Agentless, a cheap fixed pipeline from 2024.',
        question: 'What limits the Agentless comparison for your decision?',
        a: 'Missing cost data',
        b: 'Missing pass rate',
        c: 'Open-source rivals only',
        e: 'Single human rater',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Comparison Scope'],
        explanation: 'Agentless reported 32 percent on SWE-bench Lite at 0.70 dollars per issue, so cost data exists. Its comparison was against 2024 open-source agents only. Newer or commercial agents were not in that comparison.'
    },
    {
        setup: 'Using Claude 3.5 Sonnet on LiveCodeBench, a report sets plan search at 200 tries against plain sampling at one try.',
        question: 'What flaw does that plan search comparison have?',
        a: 'Different model versions',
        b: 'Mismatched benchmarks',
        c: 'Unequal attempt budgets',
        e: 'Too many problems',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Attempt Budgets'],
        explanation: 'Plan search reached 77.0 percent pass@200 on LiveCodeBench in 2024, against 60.6 percent for repeated sampling at the same budget. The pass@1 figure was 41.4 percent. A fair comparison holds the number of tries equal.'
    },
    {
        setup: 'Leadership judges the new plan mode only by user satisfaction surveys from spreadsheet users.',
        question: 'What do plan mode satisfaction scores hide?',
        a: 'Large outcome gains',
        b: 'Lower user trust',
        c: 'Unchanged task outcomes',
        e: 'More refinement work',
        mmr: 400,
        tags: ['Plans & Decomposition', 'Satisfaction Surveys'],
        explanation: 'In the 2026 study of 24 spreadsheet users, plan mode improved perception and reduced refinement. Task outcomes stayed similar to the no-plan baseline. Satisfaction alone suggests a gain that the outcomes did not show.'
    },
    {
        setup: 'Class-level test-driven generation gained 12 to 26 points in one 2026 study.',
        question: 'Which feature of that class-level study limits it?',
        a: 'Single model',
        b: 'Missing baseline',
        c: 'Own framework',
        e: 'Toy functions',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Author Framework'],
        explanation: 'ClassEval-TDD, 2026, tested eight LLMs on a cleaned class-level benchmark against the best direct-generation strategy. It is one study with an author-built framework. The abstract does not name the models.'
    },
    {
        setup: 'TDD-Agent beat baselines on LiveCodeBench and RepoEval by writing tests first, then refining code and tests together.',
        question: 'What does the TDD-Agent abstract leave out?',
        a: 'Benchmark names',
        b: 'Test-first order',
        c: 'Effect size',
        e: 'Effect direction',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Missing Effect Size'],
        explanation: 'TDD-Agent, 2026, beat reasoning-only prompting on LiveCodeBench and retrieval and agent baselines on RepoEval. The abstract gives the direction, not the size, and names no model. The refinement also raised the tests\' coverage and mutation scores.'
    },
    {
        setup: 'A 2026 pilot found that Gherkin-specified Java APIs built by GPT-5 and Claude Sonnet 4.5 carried security vulnerabilities.',
        question: 'What should your org add before shipping such APIs?',
        a: 'Nothing extra',
        b: 'Faster models',
        c: 'Security review',
        e: 'Fewer scenarios',
        mmr: 400,
        tags: ['Acceptance Criteria & Tests', 'Security Review'],
        explanation: 'A 2026 pilot with four agents, including GPT-5 and Claude Sonnet 4.5, on Java APIs found security vulnerabilities and code-quality issues in the generated code. Agents also failed on complex business logic. Passing Gherkin scenarios does not show that an API is safe.'
    },
    {
        setup: 'On 581 Verus formal verification tasks in 2026, several frontier models wrote specifications.',
        question: 'How much did frontier models differ on Verus specifications?',
        a: 'Identical scores',
        b: 'Random noise',
        c: 'Wide spread',
        e: 'Perfect scores',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Model Spread'],
        explanation: 'Gemini 3.1 Pro reached 77.8 percent while other frontier models scored 51.1 to 57.8 percent. Model choice mattered a lot for specification writing. Even the best model fell short on many tasks.'
    },
    {
        setup: 'A 2026 benchmark scored agents on finding maintainer critiques in historical RFC reviews.',
        question: 'What limits the RFC critique benchmark?',
        a: 'Live execution',
        b: 'Many benchmarks',
        c: 'Zero execution',
        e: 'Synthetic proposals',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Benchmark Limits'],
        explanation: 'The benchmark used RFCs from Kubernetes, React, Rust, TVM and vLLM, so the proposals were real. It is one benchmark, without execution feedback. A similar about-half rate on requirements documents adds support.'
    },
    {
        setup: 'Your organization plans to have LLMs write most of the product backlog\'s user stories.',
        question: 'Which user story risk does the evidence flag?',
        a: 'Worse fluency',
        b: 'Worse formatting',
        c: 'Less diversity',
        e: 'Lower coverage',
        mmr: 400,
        tags: ['Drafting & Reviewing Specs', 'Backlog Risk'],
        explanation: 'In 2025 and 2026 studies, LLM stories matched humans on coverage, style, fluency and format. They were less diverse and met acceptance criteria less often. The gap held whatever the model\'s size.'
    },
    {
        setup: 'Agents built standard-based systems of 1,000 to 10,000 lines. Your org must decide where to invest in agent tooling.',
        question: 'What became the bottleneck as those codebases grew?',
        a: 'Code writing',
        b: 'Test runtime',
        c: 'Code reading',
        e: 'Spec drafting',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Code Reading'],
        explanation: 'In the 2026 MoonBit study, agents worked from an authoritative standard and a fixed API scaffold. As codebases grew, code reading, not writing, became the bottleneck. The specs were given, so drafting was not the limit.'
    },
    {
        setup: 'Your org benchmarks drift detectors only on faults injected into the documentation.',
        question: 'What does that doc-only drift benchmark overstate?',
        a: 'Token cost',
        b: 'Response latency',
        c: 'Code-side detection',
        e: 'Doc length',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Benchmark Validity'],
        explanation: 'A 2026 study of seven LLMs found documentation faults detected at 67 to 94 percent. Detection fell by 21 to 43 points when only the implementation changed. A doc-only benchmark hides that drop.'
    },
    {
        setup: 'Your CTO mandates a full spec for every change, including one-line hotfixes.',
        question: 'How does the hotfix spec mandate compare with observed practice?',
        a: 'Matches it',
        b: 'Narrower than it',
        c: 'Broader than it',
        e: 'Predates it',
        mmr: 400,
        tags: ['Spec-Driven Workflow', 'Spec Mandates'],
        explanation: 'A 2026 study of 21 interviews, Reddit threads and 266 repositories found practitioners apply spec-driven development selectively, mainly to new features. A mandate for every change goes beyond that. The evidence is qualitative.'
    },
];
exports.default = staffQuestions;
