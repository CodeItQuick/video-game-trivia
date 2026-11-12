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
        a: 'Both runs equally',
        b: 'Baseline runs only',
        c: 'Planned runs only',
        e: 'Neither run type',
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
    },
    {
        setup: 'A 2026 study found pseudocode specs beat prose specs on five medium projects, with GPT-5 and two other models.',
        question: 'What limits how far the pseudocode finding generalizes?',
        a: 'Toy projects',
        b: 'Single language',
        c: 'Single study',
        e: 'Missing baseline',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Generalization'],
        explanation: 'The finding comes from one 2026 study with GPT-5, DeepSeek-V3.1 and Qwen-3.7. The projects were medium-sized and in several languages, and a natural-language spec was the baseline. A single study is the limit, so the claim is graded moderate.'
    },
    {
        setup: 'Your platform team picks a spec granularity that human developers must also read and maintain.',
        question: 'Which spec granularity suited human developers best?',
        a: 'Line level',
        b: 'Function level',
        c: 'Module level',
        e: 'Project level',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Granularity'],
        explanation: 'A 2026 study compared line, function, module and project specifications. The module level gave the best balance of quality, stability and token use, and it was also the most usable for human developers. Coarser levels gave higher raw quality.'
    },
    {
        setup: 'Across 87 agents, issues with reproduction scripts were resolved more often. A teammate concludes the scripts cause the gain.',
        question: 'What weakens the causal reading of reproduction scripts?',
        a: 'Too few agents',
        b: 'Old models',
        c: 'Observational data',
        e: 'Synthetic issues',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Causal Reading'],
        explanation: 'The 87-agent analysis of 433 SWE-bench Verified issues in 2026 is observational. Only the later ablations on Qwen and Gemma models tested causes, and they pointed at localization and expected behavior. The issues were real and the agents were many.'
    },
    {
        setup: 'You switch from a 2024 model to a much stronger 2026 model. Users can still answer its clarifying questions.',
        question: 'How does the relative gain from interaction change?',
        a: 'It grows',
        b: 'It vanishes',
        c: 'It shrinks',
        e: 'It doubles',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Capability Shift'],
        explanation: 'Studies from 2024 to 2026 found that interaction lifts results on underspecified tasks, but the relative gain shrinks as models grow more capable. It does not vanish, since a 2026 scaffold still closed the gap to fully specified tasks. Models also rarely recover if they do not engage early.'
    },
    {
        setup: 'You tune your agent\'s prompt between permissive and conservative wording about asking. You want questions only on ambiguous tasks.',
        question: 'Which wording reliably gets questions only when needed?',
        a: 'Permissive works',
        b: 'Conservative works',
        c: 'Neither works',
        e: 'Blending works',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Prompt Wording'],
        explanation: 'Studies in 2026 found that permissive instructions made agents over-ask on clear tasks, and conservative ones made them silently default on ambiguous ones. Prompting alone left instruction-tuned models asking on every query or asking vague questions. Wording does not supply the judgment.'
    },
    {
        setup: 'A teammate cites plan-first gains to set planning defaults for a 2026 reasoning model.',
        question: 'What gap does the plan-first evidence leave?',
        a: 'Missing baselines',
        b: 'Single small study',
        c: 'Untested reasoners',
        e: 'Non-code tasks',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Untested Models'],
        explanation: 'Plan-first gains come from three independent lines of work with 2023 and 2024 models and model-written plans. Reasoning models were not tested. The studies had baselines and used code tasks, so those are not the gap.'
    },
    {
        setup: 'You must migrate a package across 60 files of an existing repository with a GPT-4 class agent.',
        question: 'What do you build before the agent edits files?',
        a: 'Alphabetical edit order',
        b: 'Whole repository paste',
        c: 'Dependency-aware edit plan',
        e: 'Largest files first',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Edit Ordering'],
        explanation: 'In a 2023 GPT-4 era study on C# package migration, a dependency-aware plan of edits made 5 of 7 repositories build and pass checks. Baselines with the same context and no plan made none. A pasted repository is context without a plan.'
    },
    {
        setup: 'Your reviewer approves a 2025 model\'s change because its chain-of-thought reasoning reads as correct.',
        question: 'How often was code wrong despite correct reasoning?',
        a: 'Almost never',
        b: 'Nearly always',
        c: 'One fifth',
        e: 'About half',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Reasoning Traces'],
        explanation: 'In 2025 models, 18.5 percent of code was wrong although its chain of thought was correct. Agents also often depart from the plan they declare. Review the code, not only the reasoning.'
    },
    {
        setup: 'In 2021, test-passing patches from pre-LLM repair tools were checked against formal specifications.',
        question: 'About what share of those repair patches were correct?',
        a: 'Nearly all',
        b: 'About 90 percent',
        c: 'About 60 percent',
        e: 'About 10 percent',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Overfitting Share'],
        explanation: 'Against formal specifications, about 59 percent of test-passing patches from seven repair tools were correct in 2021. A 2026 study found that a quarter of test-passing agent patches admitted counterexamples. Passing tests is a weaker bar than meeting a specification.'
    },
    {
        setup: 'You state the project\'s design constraints directly in the issue before the agent starts.',
        question: 'What did stating design constraints do to violations?',
        a: 'Removed them',
        b: 'Raised them',
        c: 'Reduced them',
        e: 'Doubled them',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Stated Constraints'],
        explanation: 'In a 2026 study of 495 issues, stating the constraints in the issue reduced violations without removing them. Compliance was checked by an LLM-based verifier. Fewer than half of resolved issues fully met their design constraints.'
    },
    {
        setup: 'On Google production bugs, stating pre-conditions and post-conditions before writing tests barely moved branch coverage.',
        question: 'What did the condition-first step do to bug detection?',
        a: 'Fell slightly',
        b: 'Stayed flat',
        c: 'Rose clearly',
        e: 'Fell sharply',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Coverage Versus Detection'],
        explanation: 'On production bugs at Google in 2026, writing pre-conditions, post-conditions and undefined behavior first raised bug detection by 9.8 points. Branch coverage rose only 2.5 points. Coverage alone would understate what the step bought.'
    },
    {
        setup: 'A teammate cites poor TLA+ results to call all LLM logic translation useless. Your requirements need only LTL, a simpler logic.',
        question: 'How useful was LLM translation into LTL?',
        a: 'Totally useless',
        b: 'Formally verified',
        c: 'Practically useful',
        e: 'Always exact',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Simpler Logics'],
        explanation: 'Across 30 LLMs in 2026, at most 8.6 percent of TLA+ specifications were semantically correct. A 2026 study of six LLMs on 15 requirements found practically useful NL-to-LTL performance. The gap is smaller for simpler logics.'
    },
    {
        setup: 'Your LLM reviewer finds about half of expert issues, with some false flags. A manager wants to drop human review.',
        question: 'Can this LLM reviewer replace human review?',
        a: 'Fully replaces it',
        b: 'Mostly replaces it',
        c: 'Cannot replace it',
        e: 'Beats human review',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Review Staffing'],
        explanation: 'Four independent studies agree that an off-the-shelf LLM finds about half of expert-identified issues. The best 2026 model also raised 11 percent false flags. A reviewer that finds about half of the issues cannot replace human review.'
    },
    {
        setup: 'Section 2 of your requirements document contradicts section 9. GPT-4 reviews the whole document zero-shot.',
        question: 'What will GPT-4 most likely do with the contradiction?',
        a: 'Flags it',
        b: 'Fixes it',
        c: 'Misses it',
        e: 'Explains it',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Cross-referencing'],
        explanation: 'Zero-shot GPT-4 on an industrial SRS in 2024 could not cross-reference across the document. In 2026, ten models almost always missed issues that need judgment. Conflicts between distant sections are the kind these reviewers miss.'
    },
    {
        setup: 'An LLM gives feedback on your elicitation interview script, and human reviewers review the same script.',
        question: 'How did the LLM\'s feedback differ from human reviewers\' feedback?',
        a: 'Narrower focus',
        b: 'Identical points',
        c: 'Overly broad',
        e: 'Zero suggestions',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Script Feedback'],
        explanation: 'A 2026 study found LLM feedback on interview scripts broad but over-inclusive against human reviewers. On user stories, LLM checkers also out-recall rule-based ones with more false positives. Broad coverage costs extra noise.'
    },
    {
        setup: 'Your team uses a top frontier model. A colleague wants to rewrite your prose architecture spec as TypeScript contracts.',
        question: 'How much does the format change that model\'s output?',
        a: 'Doubles it',
        b: 'Halves it',
        c: 'Barely changes',
        e: 'Breaks it',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Format Choice'],
        explanation: 'A 2026 study of six models and five equivalent formats found that format barely changed quality on the strongest models. Code-proximate formats such as TypeScript contracts helped weaker models most. The rewrite pays off when the consuming model is weak.'
    },
    {
        setup: 'Two Claude agents each build half of one class. You give them a thinned specification to save tokens.',
        question: 'About what share of their integrations still worked?',
        a: 'Nearly all',
        b: 'About half',
        c: 'About a quarter',
        e: 'About three quarters',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Split Classes'],
        explanation: 'In a 2026 study with Claude Sonnet and Haiku on 51 class-generation tasks, two agents on a thin specification reached about 25 percent integration accuracy. With the full specification they reached 58 percent. A single agent fell from 89 to 56 percent, so both lost about 33 points.'
    },
    {
        setup: 'A teammate says a detailed spec makes model settings irrelevant. You can raise reasoning effort from High to xHigh.',
        question: 'What did raising reasoning effort do to corrective prompts?',
        a: 'Doubled them',
        b: 'Unchanged',
        c: 'Cut five-fold',
        e: 'Cut slightly',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Reasoning Effort'],
        explanation: 'In 90 runs in 2026 that built one application from one detailed specification, raising effort from High to xHigh cut corrective prompts about five-fold. First-try perfect runs rose from 28 to 89 percent. The specification was fixed, so the setting made the difference.'
    },
    {
        setup: 'Your issue template adds a prose reproduction section for agents, which costs extra tokens on every run.',
        question: 'What did prose reproduction sections buy for those tokens?',
        a: 'Large gain',
        b: 'Modest gain',
        c: 'Negligible benefit',
        e: 'Doubled resolution',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Token Cost'],
        explanation: 'A 2026 study of real requests found that prose reproduction steps added tokens without measurable benefit. An analysis of 87 repair agents found that human-style report qualities contributed little. The extra section costs tokens and buys nothing measurable.'
    },
    {
        setup: 'Header and list ablations cut solve rates on two open models in 2026. You run a closed model.',
        question: 'How should you treat the header findings for your model?',
        a: 'Assume it transfers',
        b: 'Remove all headers',
        c: 'Test your model',
        e: 'Disregard the result',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Transfer'],
        explanation: 'The structure ablations ran on two open models in 2026, so the size of the effect on other models is not known. Dropping headers goes against the direction found. Ignoring a measured effect or assuming transfer skips the check.'
    },
    {
        setup: 'A 2026 single-model study on HumanEval compared a one-line quality goal with rich ISO 25010 requirements for readability and code smells.',
        question: 'Which maintainability form moved static quality proxies?',
        a: 'One-line instruction',
        b: 'Neither form',
        c: 'Rich requirements',
        e: 'Both equally',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Rich NFRs'],
        explanation: 'With one fixed model on HumanEval in 2026, rich non-functional content grounded in ISO/IEC 25010 improved static quality proxies and reduced sensitivity to wording. It did not reliably improve functional correctness. A one-line instruction is the weak case.'
    },
    {
        setup: 'Your team flags a spec as ambiguous only when repeated agent runs disagree. GPT-5 submitted a patch on every SWE-bench run.',
        question: 'Which failure does the disagreement check miss?',
        a: 'Crashed runs',
        b: 'Divergent patches',
        c: 'Confident misreadings',
        e: 'Syntax errors',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Consistency Check'],
        explanation: 'A 2026 study of 1,750 SWE-bench Verified trajectories found that silent semantic failure was 68 percent of GPT-5\'s failing runs. Consistency-based monitoring looks healthy when the agent is confidently wrong. Divergent patches are what a disagreement check does catch.'
    },
    {
        setup: 'A 2026 study found defect type predicted robustness better than model capacity. A teammate concludes model size is irrelevant.',
        question: 'How do you answer the model-size conclusion?',
        a: 'Agree, ignore size',
        b: 'Size hurts robustness',
        c: 'Size still matters',
        e: 'Size decides everything',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Model Size'],
        explanation: 'The 2026 study found defect type the better predictor, not the only one. In a 2025 mutation study of HumanEval and MBPP, larger models resisted flaws better. Size matters, but it does not decide robustness alone.'
    },
    {
        setup: 'You strip one constraint from two task descriptions. One restates it in examples, and the other states it once.',
        question: 'Which description loses more correctness from the strip?',
        a: 'Example-rich one',
        b: 'Both equally',
        c: 'Single-mention one',
        e: 'Neither one',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Single Mention'],
        explanation: 'A 2026 study of ten models found that the same removals hurt HumanEval but had a near-zero net effect on LiveCodeBench. LiveCodeBench restates constraints in examples and I/O conventions. Redundancy absorbs a gap, and a single mention cannot.'
    },
    {
        setup: 'Your team tuned a fixed multi-agent planner on one open model, then switched to another open model.',
        question: 'How did fixed planning frameworks hold up across models?',
        a: 'Generalized well',
        b: 'Improved every model',
        c: 'Failed to generalize',
        e: 'Matched as-needed planning',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Fixed Planners'],
        explanation: 'A 2025 study on 12 open LLMs found that fixed planning frameworks did not generalize across models. Generating first and planning only for failures beat a fixed planner by 27.69 percent. Tuning on one model does not carry over.'
    },
    {
        setup: 'A teammate cites the 12 percent GPT-4 plan figure to argue that 2025 reasoning models cannot plan code.',
        question: 'What did the 12 percent plan figure measure?',
        a: 'Reasoning models',
        b: 'Repository code',
        c: 'Classical planning',
        e: 'Human planners',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Planning Domains'],
        explanation: 'GPT-4 averaged about 12 percent executable plans on classical planning competition domains in 2023, not on code. Reasoning models from 2025 were not measured. The figure cannot settle what newer models do with code.'
    },
    {
        setup: 'A teammate says developer plans will raise Pass@1, the first-try pass rate, by 50 percent, citing ground-truth plan results.',
        question: 'Why does the ground-truth gain overstate developer plans?',
        a: 'Plans were shorter',
        b: 'Tasks were harder',
        c: 'Plans used solutions',
        e: 'Models were newer',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Upper Bound'],
        explanation: 'The ground-truth plans in 2023 were taken from reference solutions, so they are an upper bound. A developer writes a plan without the solution. The model was code-davinci-002, so the models were not newer.'
    },
    {
        setup: 'Method-by-method generation against given tests beat direct generation for classes in a 2026 study.',
        question: 'Which condition limits that class-level result?',
        a: 'Single model only',
        b: 'Repair disallowed',
        c: 'Given tests only',
        e: 'Functions only',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Given Tests'],
        explanation: 'ClassEval-TDD tested eight LLMs in 2026 with bounded repair, at class level. The method-level tests were given, not written by the model. The result says nothing yet about tests that the model writes itself.'
    },
    {
        setup: 'You will specify web-app features with test suites alone, and you must pick a model.',
        question: 'Which model trait best predicts success on test-only specs?',
        a: 'Raw coding skill',
        b: 'Response speed',
        c: 'Instruction following',
        e: 'Low price',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Model Choice'],
        explanation: 'WebApp1K, 2025, tested 19 frontier models on 1,000 tasks specified only by tests. Instruction following and in-context learning predicted success more than general coding skill. Long test-only prompts failed mainly through instruction loss.'
    },
    {
        setup: 'One study found that telling agents to write more tests did not help. Another enforced a test-first loop with refinement.',
        question: 'What separates the two test-writing results?',
        a: 'Model size',
        b: 'Benchmark age',
        c: 'Enforced structure',
        e: 'Test language',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Structure Versus Instruction'],
        explanation: 'In 2026, prompts that raised agent test writing did not change outcomes on SWE-bench Verified. TDD-Agent instead enforced tests before code and refined both on execution feedback, and it beat baselines. The structure helped where the instruction did not.'
    },
    {
        setup: 'Thirty LLMs translated natural-language requirements into TLA+, including code-specialized models and several sizes of one family.',
        question: 'How did code-specialized models do on TLA+ translation?',
        a: 'Best overall',
        b: 'Matched experts',
        c: 'Fell behind',
        e: 'Perfect scores',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Model Choice'],
        explanation: 'In the 2026 NL-to-TLA+ study, code-specialized models underperformed, and DeepSeek r1 8B beat its 70B variant. Newer or larger models were not reliably better. Model choice needs a test on the task itself.'
    },
    {
        setup: 'GPT-5.1 scored user stories against INVEST, then improved them and scored them again.',
        question: 'What did that re-evaluation cycle do to expert agreement?',
        a: 'Lower agreement',
        b: 'Same agreement',
        c: 'Higher agreement',
        e: 'Reversed agreement',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'INVEST Scoring'],
        explanation: 'In one 2026 replication on 49 industrial stories, agreement rose after an evaluate-improve-reevaluate cycle. Most dimensions passed 85 percent semantic agreement. First-pass rank correlations were only about 0.53 to 0.65.'
    },
    {
        setup: 'A 2025 interview bot ran 33 simulated requirements interviews, and researchers counted interviewer errors.',
        question: 'How did the bot\'s interviewer errors compare with humans\'?',
        a: 'Under half',
        b: 'Almost none',
        c: 'As many',
        e: 'Over double',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Interview Bots'],
        explanation: 'The 2025 bot made about as many interviewer errors as humans in 33 simulated interviews. A 2026 study found LLM interviewers elicit fewer than half of implicit requirements. All of these used simulated stakeholders.'
    },
    {
        setup: 'A teammate says your fixed spec makes Gemini Flash match Sonnet. The agent must check its own build.',
        question: 'How did Gemini Flash self-validation compare with Sonnet?',
        a: 'Slightly lower',
        b: 'Equally strong',
        c: 'Collapsed entirely',
        e: 'Slightly higher',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Self-Validation'],
        explanation: 'In a 2026 study of six models, self-validation fell from 100 percent on Sonnet to 0 percent on Gemini Flash. Self-validation means the agent checks its own build. A fixed spec does not make the models interchangeable.'
    },
    {
        setup: 'Kiro produced your migration spec, and Copilot must now consume it.',
        question: 'Which ingestion strategy sat on both agents\' cost-quality frontier?',
        a: 'Full compression',
        b: 'Raw pasting',
        c: 'Targeted retrieval',
        e: 'Consumer rewrite',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Spec Transfer'],
        explanation: 'A 2026 study of Kiro, Gemini and Copilot on 1,802 Oracle-to-PostgreSQL scripts found retrieval-based ingestion the only strategy on both consumers\' cost-quality frontier. Rewriting for the consumer recovered much of the loss but was not on that frontier. Compression gave no universal benefit.'
    },
    {
        setup: 'Your team accepts higher planning and review costs to adopt spec-first agent work.',
        question: 'What did practitioners gain for those upstream costs?',
        a: 'Faster delivery',
        b: 'Fewer reviews',
        c: 'Steadier agents',
        e: 'Cheaper tokens',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Cost Trade-off'],
        explanation: 'A 2026 interview study found practitioners reported more reliable agent behavior together with higher planning and review costs. Spec-first work moves effort upstream rather than removing it. Fewer reviews is the opposite of what they reported.'
    },
    {
        setup: 'Task-specific mitigation guidance cut security findings by more than half across three frontier models in 2026.',
        question: 'What caveat applies to the mitigation guidance results?',
        a: 'Single model',
        b: 'Outdated models',
        c: 'Author-built methods',
        e: 'Missing baselines',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Author-Built'],
        explanation: 'The studies behind this claim used gpt-5, claude-4.5, gemini-2.5 and other recent models. Each method is author-built and measured against its own baselines. That is the caveat, not the number of models or a missing baseline.'
    },
    {
        setup: 'A 2025 study varied prompt normativity levels on CWE-BENCH-PYTHON across several LLMs.',
        question: 'Which prompt quality tracked insecure code as it fell?',
        a: 'Prompt length',
        b: 'Formal tone',
        c: 'Goal clarity',
        e: 'Code examples',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Normativity'],
        explanation: 'The 2025 study found that as goal clarity, completeness and consistency fell, the likelihood of insecure code rose consistently. Length, tone and examples were not the measured qualities. A 2026 study with eight LLMs agrees.'
    },
    {
        setup: 'A 2025 study found that model choice mattered most for code security. A teammate drops all security guidance as useless.',
        question: 'What did that study find about the guidance itself?',
        a: 'Raised vulnerabilities',
        b: 'Zero effect',
        c: 'Reduced vulnerabilities',
        e: 'Cosmetic effect',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Guidance Value'],
        explanation: 'The 2025 study of several commercial LLMs found that guidance still reduced vulnerabilities. The model had the largest effect, not the only effect. Dropping guidance throws away a real, smaller gain.'
    },
    {
        setup: 'Your agent may ask only two questions before it codes a ticket. It has drafted five.',
        question: 'Which question type earns the scarce question budget?',
        a: 'Code-location questions',
        b: 'Naming-style questions',
        c: 'Behavior-changing questions',
        e: 'Formatting questions',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Scarce Questions'],
        explanation: 'Studies from 2025 and 2026 found that the questions worth asking are task-level ones whose answers change program behavior. Details the agent can recover from the codebase, such as locations, add little. Style questions do not change behavior.'
    },
    {
        setup: 'You plan to raise a 7B code model\'s question budget from three to ten per task.',
        question: 'What shape did accuracy against clarification rate take?',
        a: 'Straight line',
        b: 'U-shaped curve',
        c: 'Log-shaped curve',
        e: 'Flat line',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Accuracy Curve'],
        explanation: 'On HumanEvalComm in 2026, a budget-constrained Qwen2.5-Coder-7B policy traced a log-shaped frontier. Early questions bought most of the accuracy, and later ones added little. More questions give diminishing returns.'
    },
    {
        setup: 'Your clarification module ranks missing details before it asks simulated users. Task relevance is one property that mattered.',
        question: 'Which other property decided which questions paid off?',
        a: 'Question length',
        b: 'Question order',
        c: 'User answerability',
        e: 'Model confidence',
        mmr: 300,
        tags: ['Gaps & Clarification', 'User Answerability'],
        explanation: 'A 2026 study found that two properties decided which information was worth asking about. They were task relevance and what a user can realistically answer. Its 8B module matched GPT-5\'s resolution rate while asking 41 percent fewer questions.'
    },
    {
        setup: 'Before coding starts, your agent\'s requirement summary misreads what the new feature must do.',
        question: 'What did weak requirement understanding go with?',
        a: 'Better final code',
        b: 'Unchanged final code',
        c: 'Weaker final code',
        e: 'Faster final code',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Requirement Summary'],
        explanation: 'On 2026 new-feature tasks, the quality of requirement understanding and of the plan was closely linked to final code performance. The link is correlational. A weak early step went with a weak result.'
    },
    {
        setup: 'Your plan generator is unreliable, and about half of its plans for the agent are subpar.',
        question: 'What does attaching every subpar plan risk?',
        a: 'Small gain',
        b: 'Neutral effect',
        c: 'Net loss',
        e: 'Large gain',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Plan Generator'],
        explanation: 'A 2026 study of 21,120 SWE-agent runs found that a subpar plan hurt performance more than no plan at all. A standard plan helped. A weak plan generator can turn planning into a loss.'
    },
    {
        setup: 'You copy a phased plan template tuned for one model onto a different model.',
        question: 'Why can the copied plan template backfire?',
        a: 'Token limits',
        b: 'License terms',
        c: 'Strategy mismatch',
        e: 'Slower disks',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Plan Templates'],
        explanation: 'Extra early phases lowered performance mainly when they did not match the model\'s own problem-solving strategy. The effect depends on the model, in this 2026 study of four LLMs. A template tuned for one model can mismatch another.'
    },
    {
        setup: 'Generated tests strengthened a weak suite but barely stopped incomplete fixes. An oracle is the expected result a test checks.',
        question: 'Why did generated tests miss the incomplete fixes?',
        a: 'Too few tests',
        b: 'Slow execution',
        c: 'Absent oracle',
        e: 'Wrong language',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Oracle Problem'],
        explanation: 'A 2018 study ran UnsatGuided with the Nopol repair tool on 224 Defects4J bugs. Generated tests have no oracle for behavior that is missing. That oracle problem applies to any generated test, including an agent\'s.'
    },
    {
        setup: 'A 2025 benchmark asked LLMs to generate verified code from 12,504 formal specifications in Dafny, Verus and Lean.',
        question: 'What mostly decided verified-generation success there?',
        a: 'Prose description',
        b: 'Prompt tone',
        c: 'Target language',
        e: 'Task order',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Verification Language'],
        explanation: 'The 2025 preprint found that success depended mostly on the language, 82 percent in Dafny, 44 percent in Verus and 27 percent in Lean. Adding a natural-language description did not significantly help. It is one benchmark.'
    },
    {
        setup: 'Frontier agents got detailed specs, built applications, and wrote test suites for them.',
        question: 'How did their verifying compare with their building?',
        a: 'Verifies better',
        b: 'Equally good',
        c: 'Builds better',
        e: 'Neither works',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Build Versus Verify'],
        explanation: 'TestSuiteBench, 2026, found implementations that passed 82 percent of the reference tests. The agents\' own suites scored below 60 percent on mutation and missed input combinations. Agents can build software that they cannot verify.'
    },
    {
        setup: 'You give ChatGPT-5 an analogous system\'s artifacts and a softgoal graph, a map of quality goals, with the interview transcript.',
        question: 'What happened to the LLM\'s non-functional requirement F1?',
        a: 'No change',
        b: 'About halved',
        c: 'Nearly doubled',
        e: 'Over tenfold',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'NFR Coverage'],
        explanation: 'In 2026, NFR F1 rose from 37 to 67 percent for ChatGPT-5 and from 33 to 62 percent for DeepSeek-V3. Claude Sonnet 4.6 reached full NFR recall. These were small case studies from one research group.'
    },
    {
        setup: 'A 2026 pipeline rewrote 100 user stories and generated acceptance criteria for them in Spanish.',
        question: 'How many generated acceptance criteria were correct?',
        a: 'Almost none',
        b: 'About a quarter',
        c: 'Most of them',
        e: 'Every one',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Acceptance Criteria'],
        explanation: 'Expert review found 86.7 percent of the generated acceptance criteria correct. The same review judged 70 percent of rewrites better and 10 percent worse. The study was small, with 30 paired reviews.'
    },
    {
        setup: 'Req2LTL with GPT-4o split aerospace requirements into parts before translating them into LTL, a temporal logic.',
        question: 'How accurate was the split aerospace translation?',
        a: 'About a tenth',
        b: 'About half',
        c: 'Nearly 90 percent',
        e: 'All of them',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Decomposition'],
        explanation: 'Req2LTL reached 88.4 percent semantic accuracy on aerospace requirements in 2025. A 2026 study across five safety-critical datasets also found that decomposition raised accuracy and cut validation. Each tool was compared with its own baselines.'
    },
    {
        setup: 'You inherit a wiki of unverified, possibly wrong function docs. You can feed it to the agent or hold it back.',
        question: 'Which wiki choice carries less risk for the agent?',
        a: 'Feed it all',
        b: 'Summarize it',
        c: 'Withhold it',
        e: 'Translate it',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Unverified Docs'],
        explanation: 'A 2024 study found incorrect documentation greatly hindered code understanding, while missing documentation had no significant effect. Summaries and translations keep the errors. The study used understanding and completion tasks, not full agent runs.'
    },
    {
        setup: 'Your agent writes code beside outdated comments, and the output looks plausible at review.',
        question: 'Where will that agent\'s code most likely fail?',
        a: 'Syntax errors',
        b: 'Naming style',
        c: 'Changed behavior',
        e: 'Import order',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Plausible Failures'],
        explanation: 'A 2026 study found outdated comments biased completions toward historical implementations. The output looked plausible overall but failed where the implementation had changed. Syntax and style were not where the damage showed.'
    },
    {
        setup: 'Your drift checker asks an LLM whether code matches its docs, and you gate merges on its confidence score.',
        question: 'How well did model confidence separate right from wrong verdicts?',
        a: 'Very well',
        b: 'Fairly well',
        c: 'Near chance',
        e: 'Without error',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Model Confidence'],
        explanation: 'A 2026 study of seven LLMs and 22,339 responses found that confidence did not separate correct from incorrect judgments for six of the seven models. A confidence gate gives little signal.'
    },
    {
        setup: 'A 2026 case study gave an agent both an architecture document and an explicit implementation plan.',
        question: 'What did the architecture document mainly improve?',
        a: 'Token cost',
        b: 'Functional correctness',
        c: 'Architectural conformance',
        e: 'Generation speed',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Plan Seam'],
        explanation: 'The 2026 case study found that the architecture document substantially improved architectural conformance. The explicit implementation plan added functional correctness and modularity. Cost and speed were not the reported effects of the document.'
    },
    {
        setup: 'Models scored 84 to 89 percent on synthetic class-level benchmarks in a 2025 preprint.',
        question: 'How did correctness on real class tasks compare?',
        a: 'Basically equal',
        b: 'Slightly lower',
        c: 'Far lower',
        e: 'Somewhat higher',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Synthetic Gap'],
        explanation: 'The same 2025 preprint measured 25 to 34 percent on real class-level tasks. Most failures were AttributeError, TypeError and AssertionError. Synthetic benchmark scores overstate how agents do on real classes.'
    },
    {
        setup: 'You rank coding agents on curated benchmark issues, but your users write short requests.',
        question: 'What can short realistic requests do to model rankings?',
        a: 'Leave them unchanged',
        b: 'Always invert them',
        c: 'Change the order',
        e: 'Make them random',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Model Ranking'],
        explanation: 'A 2026 study with seven LLMs found that realistic short requests cut resolution by about 6 points on average. The drop differed by model, so it can reorder models. It does not always invert or randomize them.'
    },
    {
        setup: 'You can complete a prompt checklist before generation, or let the model ask clarifying questions instead.',
        question: 'Which route used fewer tokens in the 2026 comparison?',
        a: 'Clarifying questions',
        b: 'Both equal',
        c: 'Completed checklist',
        e: 'Neither measured',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Token Cost'],
        explanation: 'A 2026 study of ChatGPT, Claude and Grok on four task types found that the checklist-completed prompt scored higher and used fewer tokens. The checklist gave up nothing on either measure. It is one small, rubric-scored study.'
    },
    {
        setup: 'Your team generates RTL hardware code with a strong reasoning model. A 2025 study traced where such errors came from.',
        question: 'Which fix targets the main RTL error source?',
        a: 'Stronger reasoning',
        b: 'More samples',
        c: 'Clearer descriptions',
        e: 'Faster hardware',
        mmr: 300,
        tags: ['Gaps & Clarification', 'RTL Errors'],
        explanation: 'A 2025 study of RTL code from DeepSeek-v3.2-Speciale found that most errors came from missing domain knowledge and ambiguous design descriptions, not reasoning. A separate study on general code agrees that unclear requirements drive most bad reasoning. A stronger reasoner leaves the descriptions vague.'
    },
    {
        setup: 'A prompt split request uncertainty from action confidence and raised clarification F1 on ALFWorld household tasks.',
        question: 'What does this ALFWorld result show for code?',
        a: 'Proven for code',
        b: 'Disproved for code',
        c: 'Untested on code',
        e: 'Worse for code',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Transfer Limits'],
        explanation: 'The 2026 prompt-based split was measured on web and household tasks with five models, not on code. A separate 2026 scaffold did decouple detection on SWE-bench, which supports the idea. The household result alone is untested on code.'
    },
    {
        setup: 'Multi-level plans, from capabilities to files to functions, beat Claude Code at generating whole repositories.',
        question: 'Which work do these multi-level planning gains cover?',
        a: 'Existing repository edits',
        b: 'Single functions',
        c: 'New repositories',
        e: 'Bug fixes',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Generation Scope'],
        explanation: 'The four 2025 and 2026 studies measured generation of whole repositories from scratch. Edits to an existing repository are a separate claim, with GPT-4 era evidence. Single functions and bug fixes were not what these frameworks measured.'
    },
    {
        setup: 'You can fund better plan generation or better execution that keeps to the plan, not both.',
        question: 'Which investment do the plan-bottleneck studies favor?',
        a: 'Plan generation',
        b: 'Plan formatting',
        c: 'Plan execution',
        e: 'Neither one',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Investment Choice'],
        explanation: 'Two 2026 studies found that better or more structured plans still left low-level execution as the main failure. The largest gains came from execution that keeps to the plan. Formatting is a plan change, so it does not address that.'
    },
    {
        setup: 'A 2026 harness tested a phase planner alone, memory alone, and the two coupled together.',
        question: 'Which harness setup resolved the most issues?',
        a: 'Planner by itself',
        b: 'Memory by itself',
        c: 'Planner with memory',
        e: 'Baseline harness only',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Coupled Parts'],
        explanation: 'On SWE-bench Verified in 2026, a phase planner coupled with memory that triggers replanning resolved 2.8 to 5.0 more points. The coupling beat each part alone. Replanning needs the evidence that memory holds.'
    },
    {
        setup: 'A tester model regenerated tests for each committed candidate, and it could also read the candidate\'s source.',
        question: 'What did access to the candidate source add?',
        a: 'Large gain',
        b: 'Moderate gain',
        c: 'Undetectable gain',
        e: 'Large loss',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Source Access'],
        explanation: 'GTDD, a 2026 paired experiment on a stateful key-value store, regenerated tests from a human-written behavioral contract. Giving the tester the candidate\'s source added no detectable benefit. The study is small, and the abstract gives no size.'
    },
    {
        setup: 'Telling an agent which tests cover its change cut regressions by 70 percent in a 2026 study.',
        question: 'Which boundary limits that test-map result?',
        a: 'Proprietary models only',
        b: 'Synthetic bugs only',
        c: 'Open-weight models only',
        e: 'Greenfield projects only',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Open-Weight Scope'],
        explanation: 'The study used Qwen3-Coder 30B on 100 and Qwen3.5-35B-A3B on 25 SWE-bench Verified instances, on consumer hardware. The issues were real, from existing projects. Proprietary frontier agents were not tested.'
    },
    {
        setup: 'Your agent\'s spec is a subset of developer-written tests. A colleague swaps in tests that the agent writes itself.',
        question: 'Does the repository-level test evidence cover that swap?',
        a: 'Fully covered',
        b: 'Covered better',
        c: 'Untested ground',
        e: 'Contradicted outright',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Developer Tests'],
        explanation: 'The 2025 result with Claude Sonnet 4 used a subset of developer-written tests, and which tests were selected mattered. Tests the agent writes itself are a different input that the study did not test.'
    },
    {
        setup: 'In 2024, GPT-3.5 was given a few examples and asked to translate requirements into CTL, a temporal logic.',
        question: 'How accurate were GPT-3.5\'s few-shot CTL translations?',
        a: 'Nearly perfect',
        b: 'Most correct',
        c: 'Almost zero',
        e: 'About half',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Few-shot Limits'],
        explanation: 'Few-shot GPT-3.5 reached 2 percent on NL-to-CTL, while a fine-tuned T5 reached 46.4 percent. Later studies found small fine-tuned models matching or beating large prompted ones. Examples in the prompt did not substitute for tuning.'
    },
    {
        setup: 'Three independent LLM formalizations of one requirement come back logically equivalent.',
        question: 'What does that agreement show about the requirement?',
        a: 'Clear wording',
        b: 'Proven correctness',
        c: 'Little alone',
        e: 'Solver failure',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'One-way Signal'],
        explanation: 'Disagreement between formalizations is a usable ambiguity signal, from a 2026 study of medical-device requirements. The signal is one-way. Models often collapse onto one wrong reading, so agreement does not show that the requirement is clear.'
    },
    {
        setup: 'An LLM\'s design rationale adds many arguments that your experts never made.',
        question: 'How many of those extra arguments were misleading?',
        a: 'Most of them',
        b: 'About half',
        c: 'A tiny share',
        e: 'Every one',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Extra Arguments'],
        explanation: 'Five LLMs on 100 architecture problems in 2025 had precision of about 0.27 against expert rationale. Most of the extra arguments were helpful. Only 1.6 to 3.2 percent were misleading.'
    },
    {
        setup: 'Frontier agents built 1,000 to 10,000 line systems from a published standard and a fixed API scaffold.',
        question: 'Which standard-based tasks pulled agent success down most sharply?',
        a: 'Shortest tasks',
        b: 'Scaffolded tasks',
        c: 'Spec-intensive tasks',
        e: 'Web tasks',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Spec Intensity'],
        explanation: 'In 2026, gpt-5.3-codex solved 19 of 22 and claude-opus-4.6 solved 15 of 22 MoonBit tasks. Success fell sharply on the most specification-intensive tasks. Every task had the scaffold, so the scaffold did not separate them.'
    },
    {
        setup: 'Your specs list exact function names and data structures, and your agents follow them closely.',
        question: 'What does that implementation detail cost the specs?',
        a: 'Slower agents',
        b: 'Worse code',
        c: 'Faster decay',
        e: 'Fewer tests',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Spec Decay'],
        explanation: 'A 2026 interview study found that implementation detail in specifications helps agents but makes the specifications decay. The authors state the decay as a possibility from qualitative evidence. The detail does not make the code worse.'
    },
    {
        setup: 'An error slips into the research phase of your spec pipeline, and nobody reviews that phase.',
        question: 'What happens to that research error in later phases?',
        a: 'Fades out',
        b: 'Stays contained',
        c: 'Grows larger',
        e: 'Self-corrects',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Error Propagation'],
        explanation: 'A 2026 industry practice report found that upstream errors in research and planning compound across later phases. It recommends front-loaded human review. The finding is practitioner experience without metrics.'
    },
    {
        setup: 'Explicit edge-case hints raised edge-case correctness for four 2024 models on HumanEval+.',
        question: 'Where does the edge-case hint finding not yet reach?',
        a: 'Weaker models',
        b: 'Boundary values',
        c: 'Repository-level tasks',
        e: 'Negative numbers',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Task Scope'],
        explanation: 'The 2024 study tested function-level tasks only, so repository-level work is untested. Weaker models gained more, and boundary values and negative numbers gained most. Those are inside the finding, not outside it.'
    },
    {
        setup: 'Your spec requires an unusual error-handling style that opposes what the model does by default.',
        question: 'How do default-opposing constraints compare with conventional ones?',
        a: 'Equal compliance',
        b: 'Higher compliance',
        c: 'Lower compliance',
        e: 'Unmeasurable compliance',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Default Opposition'],
        explanation: 'A 2026 preprint with 11 models found that constraints opposing model defaults failed 10 to 100 percent of the time. Conventional constraints reached 99 percent compliance or more. The constraint itself decides, and compliance was measured with rule-based scoring.'
    },
    {
        setup: 'Your algorithm task states an O(n log n) bound, and the generated solution passes every test.',
        question: 'What does passing every test say about the stated bound?',
        a: 'Bound met',
        b: 'Bound beaten',
        c: 'Bound unknown',
        e: 'Bound irrelevant',
        mmr: 300,
        tags: ['Spec Content & Structure', 'Complexity Bound'],
        explanation: 'A 2025 preprint on Code Contests problems found that a solution can pass every test and still miss the stated complexity bound. Correctness tests do not measure complexity. Profiling, not the test suite, is how the study inferred complexity.'
    },
    {
        setup: 'On a 2026 benchmark of 163 real repository requests, agents resolved about a third. You can fix one stage.',
        question: 'Which repository-request stage failed most often?',
        a: 'Environment setup',
        b: 'Patch formatting',
        c: 'Requirement recovery',
        e: 'Test execution',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Stage Priority'],
        explanation: 'Across Claude Code, Codex and OpenCode with six backends, recovering implicit requirements was the main point of failure, in 24.5 to 46.0 percent of runs. It is one benchmark. A fix to setup or formatting misses the largest loss.'
    },
    {
        setup: 'You want better requirement clarification from a fixed LLM. You can adopt a full coding-agent harness or a clarification method.',
        question: 'Which choice raised clarification recall more in 2026?',
        a: 'Agent harness',
        b: 'Bigger context',
        c: 'Clarification method',
        e: 'More retries',
        mmr: 300,
        tags: ['Gaps & Clarification', 'Harness Choice'],
        explanation: 'A 2026 benchmark found that harnesses did not improve the requirement document over their base LLMs. A 2026 clarification method with the same LLM beat Claude Code and OpenHands on clarification recall and F1. The method targets the questions, and the harness does not.'
    },
    {
        setup: 'Your clarification agent did well against one simulated user persona. You plan to roll it out to all customers.',
        question: 'What did the 2026 benchmark find across user personas?',
        a: 'Results held',
        b: 'Results improved',
        c: 'Results varied',
        e: 'Results collapsed',
        mmr: 300,
        tags: ['Gaps & Clarification', 'User Personas'],
        explanation: 'The 2026 benchmark used LLM user simulators with personas drawn from real conversations, and results varied with the persona. Better asking also did not translate into a better requirements document. One persona is not enough evidence for every customer.'
    },
    {
        setup: 'A teammate says a fixed list of small steps always beats an agent that plans its own steps.',
        question: 'What does the Agentless pipeline result support?',
        a: 'Fixed always wins',
        b: 'Fixed never wins',
        c: 'Fixed can win',
        e: 'Planning always wins',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Fixed Workflows'],
        explanation: 'Agentless, a fixed three-phase pipeline, had the top SWE-bench Lite score among 2024 open-source agents. So a fixed workflow can win. Other studies found that fixed decomposition did not always help, so the word always goes too far.'
    },
    {
        setup: 'A teammate cites plan search results to justify handing a coding agent one written plan.',
        question: 'What did the plan search studies actually test?',
        a: 'Human plan hand-off',
        b: 'Agent plan review',
        c: 'Inference-time search',
        e: 'Single plan prompts',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Search Scope'],
        explanation: 'The 2024 plan search work used model-written plans inside an inference-time search over many ideas. It did not test a single plan handed to an agent. The gain came from diverse ideas, not from one plan.'
    },
    {
        setup: 'Your backend engineering team cites the 2026 plan mode study before enabling plan mode.',
        question: 'What limits the plan mode study\'s transfer to your team?',
        a: 'Too many participants',
        b: 'Code-only tasks',
        c: 'End-user participants',
        e: 'Production metrics',
        mmr: 300,
        tags: ['Plans & Decomposition', 'Study Transfer'],
        explanation: 'The study had 24 end-user spreadsheet programmers, not professional developers. Its tasks were spreadsheet work, not general code. It is a small lab study, not production data.'
    },
    {
        setup: 'You keep only the agent fixes that pass a generated test reproducing the reported issue.',
        question: 'Which property of the kept fixes did that filter improve?',
        a: 'Fix count',
        b: 'Fix speed',
        c: 'Fix precision',
        e: 'Fix size',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Filter Precision'],
        explanation: 'In 2024, generated reproduction tests used as a filter doubled the precision of SWE-Agent\'s fixes on real GitHub issues. A filter discards candidates, so it cannot raise their count. The agents were GPT-4-era, so the size can differ today.'
    },
    {
        setup: 'AgileGen beat question-asking agents by having the end user complete Gherkin acceptance scenarios.',
        question: 'Which caveat bounds that Gherkin result?',
        a: 'Many replications',
        b: 'Production rollouts',
        c: 'Author-built system',
        e: 'Named models',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Single System'],
        explanation: 'AgileGen, a 2024 TOSEM paper, was one author-built system compared against baselines. The abstract does not name the GPT-era models. It reported 16.4 percent over the best existing method and higher user satisfaction.'
    },
    {
        setup: 'Agents built Java APIs from Gherkin scenarios in two variants. One wrote its own tests, the other got a human suite.',
        question: 'Which variant did the Gherkin pilot report as better?',
        a: 'Agent tests',
        b: 'Human suite',
        c: 'Neither reported',
        e: 'Equal results',
        mmr: 300,
        tags: ['Acceptance Criteria & Tests', 'Variant Comparison'],
        explanation: 'The 2026 pilot ran GPT-5, Claude Sonnet 4.5, Gemini 2.5 Pro and Grok Code Fast 1 in both variants. The abstract does not compare the two. It reports that agents failed on complex business logic and left security vulnerabilities.'
    },
    {
        setup: 'Agents caught under half of maintainer critiques on RFC design proposals. You wonder whether requirements documents differ.',
        question: 'How did the best model do on requirements documents?',
        a: 'Near perfect',
        b: 'Near zero',
        c: 'Similar rate',
        e: 'Far higher',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Beyond RFCs'],
        explanation: 'The best 2026 agent, GPT-5.4, matched 44.4 percent of RFC critiques. On requirements documents, the best of ten 2026 models found a median 47 percent of expert issues. The about-half rate is not specific to RFCs.'
    },
    {
        setup: 'A teammate trusts the agent\'s own specifications. Many failed audit in a 2026 Claude Opus 4.8 study.',
        question: 'What was the usual flaw in failed agent specifications?',
        a: 'Syntax errors',
        b: 'Over-constraint',
        c: 'Partial constraint',
        e: 'Wrong language',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'Audit Failures'],
        explanation: 'Only 56 percent of agent-written specifications passed audit, and the usual failure constrained only part of the behavior. The agent gained nothing over an unaided baseline. The same gap shows up in 2026 method-level postconditions.'
    },
    {
        setup: 'You use an LLM judge to grade model-written specifications instead of running them.',
        question: 'How many specification failures did the LLM judge miss?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About a quarter',
        e: 'About two thirds',
        mmr: 300,
        tags: ['Drafting & Reviewing Specs', 'LLM Judges'],
        explanation: 'In 2026, an LLM judge missed 26 percent of specification failures. The best of 15 models passed 20.2 percent of repository-level specification tasks. A judge cannot replace running the specification.'
    },
    {
        setup: 'You must run a weak, cheap model on a fixed architecture spec. You can choose the spec\'s format.',
        question: 'Which format recovered most of the weak model\'s gap?',
        a: 'Plain prose',
        b: 'Bullet lists',
        c: 'TypeScript contracts',
        e: 'Longer prose',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Weak Models'],
        explanation: 'A 2026 study of six models found code-proximate formats such as OpenAPI and TypeScript contracts recovered most of the gap for weaker models. TypeScript contracts raised API route coverage for the weakest model from 33 to 100 percent. Prose and bullet lists are not code-proximate formats.'
    },
    {
        setup: 'Your team maintains a large legacy system and wants to adopt spec-driven agent work.',
        question: 'Where did a practice report advise legacy teams to start?',
        a: 'Legacy core',
        b: 'Bug backlog',
        c: 'New features',
        e: 'Each module',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Legacy Adoption'],
        explanation: 'A 2026 four-project practice report with a legacy case recommends starting with new features. A 2026 interview study found practitioners apply spec-driven work selectively, mainly to new features. The evidence is qualitative.'
    },
    {
        setup: 'A 2026 study measured how badly outdated comments misled code generation across many functions.',
        question: 'Which factor changed how much stale comments misled generation?',
        a: 'Author names',
        b: 'Commit dates',
        c: 'Task complexity',
        e: 'Line endings',
        mmr: 300,
        tags: ['Spec-Driven Workflow', 'Effect Size'],
        explanation: 'The 2026 study found outdated comments biased completions toward historical implementations. The effect varied with signature length and task complexity. The study covered comments, not full specification documents.'
    },
];
exports.default = seniorQuestions;
