"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz801Lessons = exports.aBadPlanIsWorseThanNone = exports.aPlanTheAgentDoesNotFollow = exports.planningBeforeTheCode = exports.quiz797Lessons = exports.theRightDetailNotMoreDetail = exports.theShapeOfASpec = exports.whatAnIssueNeedsForAnAgent = void 0;
// The lessons of Agent Specs & Planning, in twelve batches (E56). The plan is
// docs/notes/2026-11-22-agent-specs-lesson-plan.md. Each batch writes its
// lessons in its own marked section and exports its own array.
// ---- QUIZ-797: lessons 1 to 3, Spec Content & Structure. ----
exports.whatAnIssueNeedsForAnAgent = {
    id: 'what-an-issue-needs-for-an-agent',
    area: 'agent_specs',
    title: 'What an issue needs for an agent',
    claimIds: ['agent_specs-124', 'agent_specs-05', 'agent_specs-06'],
    headings: {
        idea: 'What Goes in the Issue?',
        show: 'What Each Part of an Issue Did',
        apply: 'Writing the Issue',
        close: 'Boss fight',
    },
    idea: 'Suppose that you file a ticket for a coding agent the way you text a colleague: one line that says what is broken. The agent is clever, so surely it fills in the rest. Or you go the other way and paste in the full bug report template that your team has used for ten years. This lesson looks at which parts of an issue predict agent success, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'Realistic user requests, which are short and omit most issue fields, cut resolution by 6.4 points on average against the curated benchmark issue, and the desired behavior and the motivation carried the effect, in one 2026 preprint with seven LLMs that the row does not name. The parts of an issue that predict agent success are concrete and executable: fix suggestions, reproduction scripts and localization information, in a 2026 analysis of 87 repair agents with ablations on Qwen and Gemma models. Natural-language steps to reproduce and a readable description contribute little to agent success or correlate with lower success, in the same 2026 study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-797. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A short real request against the curated benchmark issue', '6.4 points lower resolution on average, and the model ranking can change', 'One 2026 study, seven models not named'],
                ['Concrete, executable parts against the rest of the issue', 'Fix suggestions, reproduction scripts and localization information predicted success', '87 agents, with Qwen and Gemma ablations, 2026'],
                ['Bug report habits for humans against what predicts agent success', 'Prose steps to reproduce and a readable description contributed little or correlated with lower success', 'The same 2026 study, model versions not named'],
            ],
            claimIds: ['agent_specs-124', 'agent_specs-05', 'agent_specs-06'],
        },
    },
    // QUIZ-797. From the reader's own case (the short request), to the parts that predict success, to the habits that do not.
    findings: [
        {
            heading: 'A short real request against the curated benchmark issue',
            text: 'What happens to the one-line request that people really send? Realistic user requests, which are short and omit most issue fields, cut resolution by 6.4 points on average against the curated benchmark issue, and they can reorder models. Of the fields, the desired behavior and the motivation carried the effect, while environment information and reproduction steps added tokens without measurable benefit. One 2026 preprint found this with seven contemporary LLMs on 381 task families from SWE-bench Verified and Pro, and the row does not name the models.',
            claimId: 'agent_specs-124',
            check: { statement: 'In one 2026 study, models not named, the environment information in an issue carried most of the effect.', verdict: 'False' },
            badge: 'One study, 2026, seven models not named',
            aside: {
                heading: 'How short real requests are',
                text: 'In the same study, 88 percent of real prompts carried only a problem statement, against 7 percent of benchmark problems. Linguistic style, casual against formal, had only small effects that depended on the model.',
            },
        },
        {
            heading: 'Concrete, executable parts against the rest of the issue',
            text: 'So which parts of an issue predict that the agent succeeds? The parts that predict agent success are concrete and executable: fix suggestions, reproduction scripts and localization information. In the ablations, both models depended on localization cues and the expected behavior. A 2026 analysis of 433 SWE-bench Verified issues attempted by 87 repair agents found this, with ablations on Qwen and Gemma models on SWE-bench Pro, and the row names no model version. The first analysis is observational, and a 2026 controlled study agrees that the desired behavior carries the result.',
            claimId: 'agent_specs-05',
            check: { statement: 'In 2026 ablations, both models ignored the localization cues in the issue.', verdict: 'False' },
            badge: '87 agents, Qwen and Gemma ablations, 2026',
        },
        {
            heading: 'Bug report habits for humans against what predicts agent success',
            text: 'What about the steps to reproduce, written in prose, that we teach people to write? Qualities long taught for bug reports written for humans, such as natural-language steps to reproduce and a readable description, contribute little to agent success or correlate with lower success. The same 2026 study of 87 repair agents found this. A second 2026 study agrees: reproduction steps written in prose added tokens without measurable benefit. The row names no model version.',
            claimId: 'agent_specs-06',
            check: { statement: 'In a 2026 study, natural-language steps to reproduce raised agent success on issues.', verdict: 'False' },
            badge: 'Same 2026 study, model versions not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A short real request against the curated benchmark issue: how many points of resolution did the short request lose on average?',
                min: 0, max: 30, low: 6.4, high: 6.4, unit: ' points', claimId: 'agent_specs-124',
                reveal: '6.4 points on average, in one 2026 study of seven LLMs that the row does not name.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team starts to hand bug tickets to a coding agent. One colleague wants to send the one-line requests that people already write. Another wants the full template for human readers, with prose steps to reproduce and a long readable description, and no stack trace or file names. What do you do?',
        hook: true,
        options: [
            {
                text: 'Send the one-line request as it is. The agent fills in the rest, and a short request costs nothing.',
                claimId: 'agent_specs-124',
                feedback: 'The finding "A short real request against the curated benchmark issue" rules this out.',
            },
            {
                text: 'Leave out fix ideas, a reproduction script and the location of the bug, because the agent finds those parts alone.',
                claimId: 'agent_specs-05',
                feedback: 'The finding "Concrete, executable parts against the rest of the issue" rules this out.',
            },
            {
                text: 'Put prose steps to reproduce and a long readable description at the core of every ticket, because what helps a human reader helps the agent.',
                claimId: 'agent_specs-06',
                feedback: 'The finding "Bug report habits for humans against what predicts agent success" rules this out.',
            },
            {
                text: 'State the expected behavior and why it matters, and add a reproduction script, the location of the bug and any fix idea that you have.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how the structure of a specification changes the result.',
        seeLessonId: 'the-shape-of-a-spec',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.theShapeOfASpec = {
    id: 'the-shape-of-a-spec',
    area: 'agent_specs',
    title: 'The shape of a spec',
    claimIds: ['agent_specs-07', 'agent_specs-01', 'agent_specs-02', 'agent_specs-09', 'agent_specs-79'],
    headings: {
        idea: 'Does the Layout of a Spec Matter?',
        show: 'Which Shape Did Better',
        apply: 'Shaping the Spec',
        close: 'Boss fight',
    },
    idea: 'Suppose that you write a careful specification for a coding agent, and a tidy-minded colleague pastes it into one long paragraph to save space. Nothing is lost, they say, since every word is still there. Or a product manager hands you a requirements document written for people and asks you to give it to the agent as it is. This lesson looks at how the shape of a specification changes what a model or agent produces, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Flattening the lists of an issue or removing its section headers reduced solve rates with no content removed, in 2026 ablations on two open models. A fine-grained, structured pseudocode specification gave more stable and higher-quality code than a natural-language specification, and the module level gave the best balance of code quality, stability and token use, in one 2026 study with GPT-5, DeepSeek-V3.1 and Qwen-3.7. Rewriting an underspecified issue into a structured problem statement before the run raised the share of issues resolved, in four 2025 and 2026 studies of author-built tools against a default baseline.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two shapes of the same task on one measure. Which side did better?',
            bins: ['The first one did better', 'The second one did better'],
            // QUIZ-797. The recap after the findings, one card for each finding, in their order. Every row finds that more structure did better, so the first card takes the form "B, against A" (QUIZ-771-2).
            cards: [
                { label: 'Solve rate: the same issue with flattened lists or no section headers, against the original issue', bin: 1, result: 'Flattening the lists or removing the headers reduced solve rates, with no content removed, in 2026 ablations on two open models.' },
                { label: 'Code quality and stability: a structured pseudocode specification, against a natural-language one', bin: 0, result: 'Structured pseudocode gave more stable, higher-quality code, in one 2026 study with GPT-5, DeepSeek-V3.1 and Qwen-3.7.' },
                { label: 'Balance of quality, stability and token use: the module level, against the line, function and project levels', bin: 0, result: 'The module level gave the best balance, while coarser levels gave higher quality, in the same 2026 study.' },
                { label: 'Share of issues resolved: a rewritten, structured problem statement, against the underspecified issue', bin: 0, result: 'The rewrite raised the share resolved, in four 2025 and 2026 studies of author-built tools against a default baseline.' },
            ],
        },
    },
    // QUIZ-797. From the reader's own case (the layout of an issue), to structure inside the specification, to the level of each piece, to the rewrite before the run.
    findings: [
        {
            heading: 'An issue with lists and headers against the same issue flattened',
            text: 'Does the layout of an issue matter if all the words stay? The structure of an issue alone changes agent success. Flattening its lists or removing its section headers reduced solve rates, with no content removed. 2026 ablations on two open models, from the Qwen and Gemma families, found this, and the row names no model version.',
            claimId: 'agent_specs-07',
            check: { statement: 'In 2026 ablations, flattening the lists of an issue left solve rates unchanged.', verdict: 'False' },
            badge: '2026 ablations, two open models',
        },
        {
            heading: 'Structured pseudocode against a natural-language specification',
            text: 'How far can structure go inside the specification itself? A fine-grained, structured pseudocode specification makes generated code more stable and higher in quality than a natural-language specification of the same project. One 2026 study found this with GPT-5, DeepSeek-V3.1 and Qwen-3.7 on five medium-sized projects in several languages.',
            claimId: 'agent_specs-01',
            check: { statement: 'In one 2026 study, structured pseudocode specifications gave less stable code than natural language.', verdict: 'False' },
            badge: 'One study, 2026, GPT-5, DeepSeek-V3.1, Qwen-3.7',
        },
        {
            heading: 'The module level against the line, function and project levels',
            text: 'So how fine should each piece of the specification be? Of four specification granularities, line, function, module and project, the module level gave the best balance of code quality, stability and token use. Coarser levels gave higher quality, and the module level was also the most usable for human developers. The same 2026 study found this, with GPT-5, DeepSeek-V3.1 and Qwen-3.7.',
            claimId: 'agent_specs-02',
            check: { statement: 'In one 2026 study, the module level balanced code quality, stability and token use best.', verdict: 'True' },
            badge: 'Same study, 2026, GPT-5, DeepSeek-V3.1, Qwen-3.7',
        },
        {
            heading: 'A rewritten problem statement against the underspecified issue',
            text: 'What if the issue that you got is thin to begin with? Rewriting an underspecified issue into a structured, information-rich problem statement before the run raises the share of issues that an agent resolves. Four independent studies from 2025 and 2026 found this, and each one tested an author-built tool against a default baseline. Pre-exploration added 20 percent on SWE-bench Verified, requirement-driven agents added 17.40 and 13.17 percent, and repaired descriptions added 4.09 points with GPT-4o and DeepSeek-V3. The row names models only for that last figure.',
            claimId: 'agent_specs-09',
            check: { statement: 'In four 2025 and 2026 studies, rewriting an underspecified issue before the run raised resolution.', verdict: 'True' },
            badge: 'Four studies, 2025 to 2026, models mostly unnamed',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'agent_specs-79',
        heading: 'The myth of the requirements document as the spec',
        text: 'The belief goes like this: a requirements document written for people can be handed to a coding LLM as it is. We searched the research for this belief and found it contradicted. In a 2025 requirements engineering study, 18 practitioners from 14 companies found such requirements too abstract. They decomposed them into tasks and added design decisions and architectural constraints first.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team turns a requirements document written for people into an issue for a coding model or agent, and plans to paste the document in as it is. To save space, a colleague also flattens its lists, drops its section headers, keeps the detail in loose prose, and splits the work into one instruction for each line of code. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the flattened text. With no content removed, the layout cannot change the result.',
                claimId: 'agent_specs-07',
                feedback: 'The finding "An issue with lists and headers against the same issue flattened" rules this out.',
            },
            {
                text: 'Keep the loose prose, because a natural-language specification gives code as stable as structured pseudocode.',
                claimId: 'agent_specs-01',
                feedback: 'The finding "Structured pseudocode against a natural-language specification" rules this out.',
            },
            {
                text: 'Keep one instruction for each line of code, because the finest level always gives the best balance.',
                claimId: 'agent_specs-02',
                feedback: 'The finding "The module level against the line, function and project levels" rules this out.',
            },
            {
                text: 'Hand over the thin document as it is, because a rewrite into a structured problem statement adds nothing.',
                claimId: 'agent_specs-09',
                feedback: 'The finding "A rewritten problem statement against the underspecified issue" rules this out.',
            },
            {
                text: 'Rewrite the document into a structured problem statement before the run, keep its lists and headers, and specify it module by module in structured pseudocode.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how much detail a specification needs.',
        seeLessonId: 'the-right-detail-not-more-detail',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.theRightDetailNotMoreDetail = {
    id: 'the-right-detail-not-more-detail',
    area: 'agent_specs',
    title: 'The right detail, not more detail',
    claimIds: ['agent_specs-110', 'agent_specs-111', 'agent_specs-125', 'agent_specs-08'],
    headings: {
        idea: 'Is a Longer Spec a Better Spec?',
        show: 'What Each Change to the Detail Did',
        apply: 'Choosing the Detail',
        close: 'Boss fight',
    },
    idea: 'Suppose that an agent gets a task wrong, and the team decides that the fix is to write more. The next specification is twice as long, and the one after that needs a table of contents. It feels like diligence, and it certainly looks like diligence. This lesson looks at which detail in a specification pays off, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'On real-world class-level tasks, a more complete input specification gave only 1 to 3 percent, while retrieved implementation patterns gave 4 to 7 percent, in a 2025 preprint with models that the row does not name. Reducing a full task specification to a bare user story raised token spend by 29.7 percent and did not change run-to-run variance, with Kimi K3 in a 2026 preprint. Listing the edge cases explicitly in the requirement raised edge-case correctness by 15.9 points on average, and weaker models gained more, with GPT-4o, Claude 3.5 Sonnet, DeepSeek-Coder-V2 and Qwen2.5-Coder-32B on HumanEval+ in 2024.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-797. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A more complete specification against retrieved implementation patterns', '1 to 3 percent from the specification, 4 to 7 percent from the patterns', '2025 preprint, models not named'],
                ['A full specification against a bare user story', 'The bare story spent 29.7 percent more tokens, with no change in variance', 'One model, Kimi K3, 2026 preprint'],
                ['Explicit edge-case hints against less specific requirements', '15.9 points more edge-case correctness on average, and weaker models gained more', 'Four named models on HumanEval+, 2024'],
            ],
            claimIds: ['agent_specs-110', 'agent_specs-111', 'agent_specs-125'],
        },
    },
    // QUIZ-797. From the reader's own case (write more), to cutting the specification down, to the one addition with a large effect.
    findings: [
        {
            heading: 'A more complete specification against retrieved implementation patterns',
            text: 'Does a more complete specification help on real code? On real-world class-level tasks, a more complete input specification gave only marginal gains, 1 to 3 percent, while retrieved implementation patterns gave 4 to 7 percent. A 2025 preprint found this with multiple state-of-the-art LLMs that the row does not name.',
            claimId: 'agent_specs-110',
            check: { statement: 'In a 2025 preprint, models not named, a more complete specification gained more than retrieved implementation patterns.', verdict: 'False' },
            badge: '2025 preprint, models not named',
            withMyth: true,
            aside: {
                heading: 'Synthetic tasks against real ones',
                text: 'In the same preprint, correctness was 84 to 89 percent on synthetic benchmarks and 25 to 34 percent on real class tasks. Most failures were AttributeError, TypeError and AssertionError.',
            },
        },
        {
            heading: 'A full specification against a bare user story',
            text: 'So can you cut the specification down to a bare user story and save tokens? Reducing a full task specification to a bare user story raised the agent\'s token spend by 29.7 percent and did not change run-to-run variance. One 2026 preprint found this with one model, Kimi K3, at three thinking efforts over 2,700 runs. The abstract reports cost, not correctness.',
            claimId: 'agent_specs-111',
            check: { statement: 'In a 2026 preprint with Kimi K3, a bare user story cut the token spend.', verdict: 'False' },
            badge: 'One model, Kimi K3, 2026 preprint',
        },
        {
            heading: 'Explicit edge-case hints against less specific requirements',
            text: 'Which detail does pay off, then? Listing the edge cases explicitly in the requirement raised edge-case correctness by 15.9 points on average, about 1.8 times the 8.9-point gain in overall pass@1, and weaker models gained more. A 2024 study in a minor venue found this with GPT-4o, Claude 3.5 Sonnet, DeepSeek-Coder-V2 and Qwen2.5-Coder-32B on HumanEval+. Boundary values and negative numbers gained most, while type-coercion edge cases stayed resistant. It covers function-level tasks only.',
            claimId: 'agent_specs-125',
            check: { statement: 'In a 2024 study, explicit edge cases raised edge-case correctness by 15.9 points on average.', verdict: 'True' },
            badge: 'GPT-4o, Claude 3.5 Sonnet and two more, 2024',
        },
    ],
    myth: {
        claimId: 'agent_specs-08',
        heading: 'The myth of the longer task description',
        text: 'The belief goes like this: a longer and more detailed task description gets better work from a coding agent. We searched the research for this belief and found it contradicted. Longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. The content of the addition decides, not its amount.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A more complete specification on real class-level tasks: what gain did it give?',
                min: 0, max: 30, low: 1, high: 3, unit: '%', claimId: 'agent_specs-110',
                reveal: 'Only 1 to 3 percent, in a 2025 preprint, models not named.',
            },
            {
                question: 'A full task specification cut to a bare user story: how much did the token spend rise?',
                min: 0, max: 100, low: 29.7, high: 29.7, unit: '%', claimId: 'agent_specs-111',
                reveal: '29.7 percent more tokens, with Kimi K3 in a 2026 preprint.',
            },
            {
                question: 'Edge cases listed explicitly in the requirement: how many points did edge-case correctness gain on average?',
                min: 0, max: 40, low: 15.9, high: 15.9, unit: ' points', claimId: 'agent_specs-125',
                reveal: '15.9 points on average, in a 2024 study of four models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team argues about the specifications that it hands a coding model or agent. One side wants each specification much more complete and longer. The other side wants a bare user story, to save tokens. Nobody plans to list the edge cases. What do you do?',
        hook: true,
        options: [
            {
                text: 'Make each specification much more complete, because completeness gives the largest gain on real class-level tasks.',
                claimId: 'agent_specs-110',
                feedback: 'The finding "A more complete specification against retrieved implementation patterns" rules this out.',
            },
            {
                text: 'Cut each specification to a bare user story, because a shorter input costs fewer tokens.',
                claimId: 'agent_specs-111',
                feedback: 'The finding "A full specification against a bare user story" rules this out.',
            },
            {
                text: 'Leave the edge cases for the agent to find, because listing them adds little beyond the overall pass rate.',
                claimId: 'agent_specs-125',
                feedback: 'The finding "Explicit edge-case hints against less specific requirements" rules this out.',
            },
            {
                text: 'Keep the full specification for the model or agent without padding it, and list the edge cases explicitly, such as boundary values and negative numbers.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how specific and how long one prompt is.',
        seeLessonId: 'specific-is-not-the-same-as-long',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz797Lessons = [exports.whatAnIssueNeedsForAnAgent, exports.theShapeOfASpec, exports.theRightDetailNotMoreDetail];
// ---- QUIZ-801: lessons 13 to 15, Plans & Decomposition. ----
exports.planningBeforeTheCode = {
    id: 'planning-before-the-code',
    area: 'agent_specs',
    title: 'Planning before the code',
    claimIds: ['agent_specs-29', 'agent_specs-102', 'agent_specs-94', 'agent_specs-95'],
    headings: {
        idea: 'Plan First, or Code First?',
        show: 'What Each Kind of Plan Did',
        apply: 'Planning the Work',
        close: 'Boss fight',
    },
    idea: 'Suppose that you hand a coding model a task, and it starts to type code at once. It looks efficient, and nobody likes a colleague who calls a meeting before every commit. Or you ask it for a plan first, and then wonder whether the plan was worth the wait. This lesson looks at what a plan before the code does, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Producing a plan before the implementation improved code generation over generating the code directly, in three lines of work with 2023 models, GPT-4o in 2024 and GPT-4 in 2023, with model-written plans inside a pipeline. A search over several natural-language plans reached a pass@200 of 77.0 percent on LiveCodeBench with Claude 3.5 Sonnet in 2024, against 60.6 percent for repeated sampling of the code. A plan taken from the real solution beat the plan that the model wrote for itself, with code-davinci-002 in 2023 and seven LLMs that the row does not name in 2026. The quality of requirement understanding and of the plan was closely linked to final code performance, and the average test pass rate was 29.84 percent, in one 2026 study with seven LLMs that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-801. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A plan before the code against code generated directly', 'The plan improved code generation, with model-written plans inside a pipeline', 'Three lines of work, GPT-4 and GPT-4o, 2023 and 2024'],
                ['A search over several plans against repeated samples of the code', '77.0 percent pass@200 against 60.6 percent on LiveCodeBench', 'Claude 3.5 Sonnet and other models, 2024'],
                ['A plan from the real solution against the model\'s own plan', 'The ground-truth plan did better, and it is an upper bound', 'code-davinci-002, 2023, and models not named, 2026'],
                ['The quality of the plan against the quality of the final code', 'Closely linked, and the average test pass rate was 29.84 percent', 'One study, 2026, seven models not named'],
            ],
            claimIds: ['agent_specs-29', 'agent_specs-102', 'agent_specs-94', 'agent_specs-95'],
        },
    },
    // QUIZ-801. From the reader's own case (a plan or no plan), to several plans, to who writes the plan, to the limit that the plan quality sets.
    findings: [
        {
            heading: 'A plan before the code against code generated directly',
            text: 'Does a plan step help, or does it only slow the model down? Producing a plan before the implementation improves code generation over generating the code directly. Three independent lines of work found this: self-planning gave up to 25.4 percent relative Pass@1 with 2023 models, a plan verified against visible tests gave up to 16.4 percent with GPT-4o in 2024, and GPT-4 planned repository edits in 2023. In each line, the model wrote the plan inside a pipeline, and reasoning models were not tested.',
            claimId: 'agent_specs-29',
            check: { statement: 'In three lines of work from 2023 and 2024, a plan before the code improved code generation.', verdict: 'True' },
            badge: 'Three lines, 2023 to 2024, GPT-4 and GPT-4o',
            aside: {
                heading: 'A plan from an architecture document',
                text: 'A 2026 case study of three experiments found that an architecture document improved the architectural conformance of a ReAct agent. An implementation plan made from that document further improved correctness and modularity. The abstract names no model.',
            },
        },
        {
            heading: 'A search over several plans against repeated samples of the code',
            text: 'So if one plan helps, what about several? A search over several natural-language plans finds more correct code than repeated samples of the code. Claude 3.5 Sonnet with plan search reached a pass@200 of 77.0 percent on LiveCodeBench, against 60.6 percent for repeated sampling and a pass@1 of 41.4 percent, in a 2024 study. The diversity of the ideas predicted the gain. Note the limit: the model wrote these plans inside an inference-time search, so this is not a plan that someone hands to an agent.',
            claimId: 'agent_specs-102',
            check: { statement: 'In a 2024 study, Claude 3.5 Sonnet found more correct code from repeated sampling than from plan search.', verdict: 'False' },
            badge: 'Claude 3.5 Sonnet and other models, 2024',
        },
        {
            heading: 'A plan from the real solution against the model\'s own plan',
            text: 'Does it matter who writes the plan? A plan taken from the real solution beats the plan that the model writes for itself. Ground-truth plans raised Pass@1 by more than 50 and 30 percent relative on HumanEval and MBPP with code-davinci-002 in 2023, against about 25 percent for self-planning. On new-feature tasks from real merged pull requests, ground-truth requirement and plan artifacts added about 18 points absolute, with seven LLMs in 2026 that the row does not name. These plans come from reference solutions, so they are an upper bound, not a developer who writes a plan without the solution.',
            claimId: 'agent_specs-94',
            check: { statement: 'In a 2026 study, models not named, ground-truth plan artifacts added about 18 points on new features.', verdict: 'True' },
            badge: 'code-davinci-002, 2023, and unnamed models, 2026',
            aside: {
                heading: 'Still low with the answer in hand',
                text: 'With the ground-truth artifacts, performance on the new features still stayed low.',
            },
        },
        {
            heading: 'The quality of the plan against the quality of the final code',
            text: 'Can you tell from the steps before the code how the run will end? On realistic new-feature tasks, the quality of requirement understanding and of the implementation plan was closely linked to final code performance. The average test pass rate was only 29.84 percent. One 2026 study found this with seven LLMs that the row does not name, which got only the feature description and the repository. The link is correlational, and the abstract gives no coefficient for "closely linked".',
            claimId: 'agent_specs-95',
            check: { statement: 'In one 2026 study, models not named, the average test pass rate on new features was 29.84 percent.', verdict: 'True' },
            badge: 'One study, 2026, seven models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A search over several plans, with Claude 3.5 Sonnet on LiveCodeBench: what pass@200 did it reach?',
                min: 0, max: 100, low: 77, high: 77, unit: '%', claimId: 'agent_specs-102',
                reveal: '77.0 percent, against 60.6 percent for repeated sampling, with Claude 3.5 Sonnet in 2024.',
            },
            {
                question: 'Ground-truth requirement and plan artifacts on new-feature tasks: how many points did they add?',
                min: 0, max: 50, low: 18, high: 18, unit: ' points', claimId: 'agent_specs-94',
                reveal: 'About 18 points absolute, in a 2026 study of seven LLMs that the row does not name.',
            },
            {
                question: 'Realistic new-feature tasks with seven LLMs: what was the average test pass rate?',
                min: 0, max: 100, low: 29.84, high: 29.84, unit: '%', claimId: 'agent_specs-95',
                reveal: 'Only 29.84 percent, in one 2026 study, models not named.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team hands new features to a coding model. You know the codebase and already know how the feature must be built. A colleague wants the model to go straight to the code, to sample the code again and again when it fails, and to judge each run only by its final code. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the model write the code directly, because a plan step only adds tokens.',
                claimId: 'agent_specs-29',
                feedback: 'The finding "A plan before the code against code generated directly" rules this out.',
            },
            {
                text: 'When a try fails, sample the code again, because a search over several plans finds no more correct code.',
                claimId: 'agent_specs-102',
                feedback: 'The finding "A search over several plans against repeated samples of the code" rules this out.',
            },
            {
                text: 'Keep what you know of the solution to yourself, because the plan that the model writes alone does as well.',
                claimId: 'agent_specs-94',
                feedback: 'The finding "A plan from the real solution against the model\'s own plan" rules this out.',
            },
            {
                text: 'Judge each run by its final code only, because the requirement understanding and the plan say nothing about the result.',
                claimId: 'agent_specs-95',
                feedback: 'The finding "The quality of the plan against the quality of the final code" rules this out.',
            },
            {
                text: 'Have a plan written before the code, put what you know of the solution into it, look at the plan before the code, and try several plans when one fails.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether the agent follows the plan that it declares.',
        seeLessonId: 'a-plan-the-agent-does-not-follow',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aPlanTheAgentDoesNotFollow = {
    id: 'a-plan-the-agent-does-not-follow',
    area: 'agent_specs',
    title: 'A plan the agent does not follow',
    claimIds: ['agent_specs-36', 'agent_specs-32', 'agent_specs-99', 'agent_specs-33'],
    headings: {
        idea: 'Does the Agent Keep to Its Plan?',
        show: 'Where the Plan Broke Down',
        apply: 'Holding the Agent to the Plan',
        close: 'Boss fight',
    },
    idea: 'Suppose that your agent opens each task with a neat numbered plan, and you nod and let it run. The plan reads well, so surely the work follows it. At the end the agent even writes a summary that matches the plan line by line. This lesson looks at how far a plan from a model gets you, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'A language model alone rarely produced an executable plan: GPT-4 averaged about 12 percent on planning-competition domains in 2023, not code, while an external verifier that fed back on the plan improved generation. Only 22 to 45 percent of plan-then-act trajectories preserved the declared plan structure, with three LLMs on four benchmarks in 2026 that the row does not name. When the plan was made better or more structured, low-level execution still caused most failures, in two 2026 sources that name no model, one of them on code.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-801. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A plan from the model alone against a plan checked by a verifier', 'About 12 percent alone, and the verifier improved generation', 'GPT-4, 2023, planning domains, not code'],
                ['The plan an agent declares against the plan it keeps', '22 to 45 percent of trajectories preserved the declared plan', '2026, three LLMs not named'],
                ['A better plan against execution that keeps to the plan', 'Low-level execution still caused most failures', 'Two 2026 sources, models not named'],
            ],
            claimIds: ['agent_specs-36', 'agent_specs-32', 'agent_specs-99'],
        },
    },
    // QUIZ-801. From the reader's own case (the model writes the plan), to whether the agent keeps it, to where the failures come from.
    findings: [
        {
            heading: 'A plan from the model alone against a plan checked by a verifier',
            text: 'Can the model write a plan that works on its own? A language model alone rarely produces an executable plan. GPT-4 averaged about 12 percent on planning-competition domains in 2023, while an external verifier that fed back on the plan improved generation. A 2024 position paper reaches the same conclusion. Note the limit: these were classical planning domains, not code, and 2025 reasoning models were not measured.',
            claimId: 'agent_specs-36',
            check: { statement: 'In 2023, on classical planning domains, GPT-4 alone produced executable plans in most tasks.', verdict: 'False' },
            badge: 'GPT-4, 2023, planning domains, not code',
        },
        {
            heading: 'The plan an agent declares against the plan it keeps',
            text: 'So when the agent declares a plan, does it keep to it? Agents often do not follow the plan they declare: only 22 to 45 percent of plan-then-act trajectories preserved the declared plan structure. A 2026 study found this with three LLMs on four benchmarks, and the row does not name the models. In 2026, executors that enforce the plan raised SWE-bench Verified success from 0.36 to 0.44.',
            claimId: 'agent_specs-32',
            check: { statement: 'In a 2026 study, models not named, most plan-then-act trajectories kept the declared plan structure.', verdict: 'False' },
            badge: '2026, three LLMs not named',
            withMyth: true,
            aside: {
                heading: 'Reminders during the run',
                text: 'Periodic plan reminders reduced plan violations across 21,120 SWE-agent trajectories in 2026. Another lesson covers that checkpoint during the run, under checking a plan and stepping in. In 2025 models, 18.5 percent of code was wrong although its chain of thought was correct.',
            },
        },
        {
            heading: 'A better plan against execution that keeps to the plan',
            text: 'Then is the fix a better plan? The high-level plan is often not the bottleneck. When the plan was made better or more structured, low-level execution still caused most failures, and the largest gains came from execution that keeps to the plan, not from the choice of plan. Two 2026 sources found this: one on web agents with PDDL against natural-language plans, and one with three LLMs on four benchmarks that include SWE-bench Verified. Neither names the models, and only the second is on code.',
            claimId: 'agent_specs-99',
            check: { statement: 'In 2026 work, models not named, a more structured plan removed most failures.', verdict: 'False' },
            badge: 'Two 2026 sources, models not named',
        },
    ],
    myth: {
        claimId: 'agent_specs-33',
        heading: 'The myth of the plan that carries itself out',
        text: 'The belief goes like this: once an agent has written a plan, it will carry out that plan. We searched the research for this belief and found it contradicted. Most 2026 plan-then-act trajectories lost the declared plan structure, and GPT-4 produced executable plans in about 12 percent of planning-domain tasks in 2023. Across 5,851 real developer sessions in 2026, the final self-report of an agent resembled its stated plan more as the execution diverged from it. So a summary that echoes the plan does not show that the agent followed it.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'GPT-4 on planning-competition domains: what share of executable plans did it average?',
                min: 0, max: 100, low: 12, high: 12, unit: '%', claimId: 'agent_specs-36',
                reveal: 'About 12 percent, with GPT-4 in 2023.',
            },
            {
                question: 'Plan-then-act trajectories in 2026: what share preserved the declared plan structure?',
                min: 0, max: 100, low: 22, high: 45, unit: '%', claimId: 'agent_specs-32',
                reveal: '22 to 45 percent, with three LLMs that the row does not name.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your agent writes a plan for each task, and the team approves it and then reads only the final summary. One colleague wants to trust the plan of the model as it stands, with no external check, and to assume that the agent keeps to it. Another wants to spend the effort on ever more structured plans. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the plan that the model writes alone, because a model plan rarely needs an external check.',
                claimId: 'agent_specs-36',
                feedback: 'The finding "A plan from the model alone against a plan checked by a verifier" rules this out.',
            },
            {
                text: 'Skip any check of the run against the plan, because an agent keeps to the plan that it declares.',
                claimId: 'agent_specs-32',
                feedback: 'The finding "The plan an agent declares against the plan it keeps" rules this out.',
            },
            {
                text: 'Put the effort into a better, more structured plan, because the plan causes most failures.',
                claimId: 'agent_specs-99',
                feedback: 'The finding "A better plan against execution that keeps to the plan" rules this out.',
            },
            {
                text: 'Check the plan against an external verifier, such as the tests, and check the run itself against the plan, not only the final summary.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what a bad plan does to the result.',
        seeLessonId: 'a-bad-plan-is-worse-than-none',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aBadPlanIsWorseThanNone = {
    id: 'a-bad-plan-is-worse-than-none',
    area: 'agent_specs',
    title: 'A bad plan is worse than none',
    claimIds: ['agent_specs-96', 'agent_specs-97', 'agent_specs-103', 'agent_specs-104'],
    headings: {
        idea: 'Is Any Plan Better Than None?',
        show: 'Which Plan Setup Did Better',
        apply: 'Choosing the Plan',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team is short on time, so each issue gets a quick plan that somebody typed in five minutes. Any plan beats no plan, says the team lead, and adds a few more steps up front for good measure. The coding tool also has a plan mode, so you switch it on and expect better results. This lesson looks at what a weak or padded plan does, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'A subpar plan hurt performance more than no plan at all, across 21,120 SWE-agent trajectories with four LLMs that the row does not name, in 2026. Extra task-relevant phases inserted early in the plan can lower performance, mainly when they do not match the model\'s own strategy, in the same 2026 study. Spreadsheet users with a plan mode got task outcomes similar to those of a no-plan baseline, with less refinement and a better perception of the tool, in a 2026 study of 24 end users that names no model.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two plan setups on one measure. Which side did better?',
            bins: ['The first one did better', 'The second one did better', 'Almost the same'],
            // QUIZ-801. The recap after the findings, one card for each finding, in their order. The -96 card takes the form "B, against A", so the first bin gets a card (QUIZ-771-2).
            cards: [
                { label: 'Performance: no plan, against a subpar plan', bin: 0, result: 'A subpar plan hurt performance more than no plan at all, across 21,120 SWE-agent trajectories, four models not named, 2026.' },
                { label: 'Performance: a plan with extra early phases, against the same plan without them', bin: 1, result: 'Extra early phases can lower performance, mainly when they do not match the model\'s own strategy, in the same 2026 study, models not named.' },
                { label: 'Task outcome: spreadsheet users with a plan mode, against a no-plan baseline', bin: 2, result: 'Outcomes were similar, with less refinement and a better perception of the tool, in a 2026 study of 24 end users, model not named.' },
            ],
        },
    },
    // QUIZ-801. From the reader's own case (a rough plan), to a padded plan, to the plan mode of a tool.
    findings: [
        {
            heading: 'A subpar plan against no plan at all',
            text: 'Is a rough plan better than none? A bad plan is worse than no plan. A standard plan improved issue resolution, but a subpar plan hurt performance more than no plan at all. One large 2026 study found this across 21,120 SWE-agent trajectories, with four LLMs that the row does not name, on SWE-bench Verified and Pro with eight plan variations. It tested one scaffold.',
            claimId: 'agent_specs-96',
            check: { statement: 'In one 2026 study, models not named, a subpar plan hurt more than no plan.', verdict: 'True' },
            badge: 'One study, 2026, four models not named',
            withMyth: true,
        },
        {
            heading: 'A plan with extra early phases against the same plan without them',
            text: 'So does a longer plan help more? More plan steps are not better. Extra task-relevant phases inserted early in the plan can lower performance, mainly when they do not match the model\'s own problem-solving strategy. The same 2026 study found this, and the abstract gives the direction, not the size. The effect depends on the model, and the row does not name the models.',
            claimId: 'agent_specs-97',
            check: { statement: 'In a 2026 study, models not named, extra early plan phases always raised performance.', verdict: 'False' },
            badge: 'Same 2026 study, direction only, models not named',
        },
        {
            heading: 'Spreadsheet users with a plan mode against a no-plan baseline',
            text: 'And the plan mode of a tool, does it change the outcome? A plan mode changed the user\'s experience more than the outcome. Spreadsheet users with a plan mode got task outcomes similar to those of a no-plan baseline, with less refinement and a better perception of the tool. A 2026 within-subjects study of 24 end-user spreadsheet programmers found this, and the abstract names no model. These were end users, not professional developers.',
            claimId: 'agent_specs-103',
            check: { statement: 'In a 2026 study of 24 end users, model not named, a plan mode raised task outcomes.', verdict: 'False' },
            badge: '24 end users, 2026, model not named',
        },
    ],
    myth: {
        claimId: 'agent_specs-104',
        heading: 'The myth that any plan helps',
        text: 'The belief goes like this: any plan is better than no plan, so a rough plan always helps the agent. We searched the research for this belief and found it contradicted. A 2026 study documents plan modes as a standard feature of agentic coding tools on the premise that planning helps, and found similar outcomes with and without a plan mode. A 2026 study of 21,120 SWE-agent trajectories found that a subpar plan hurt more than no plan, and that extra early phases can lower performance.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team hands each issue to a coding agent with a quick plan typed in five minutes, and adds extra early phases to every plan for good measure. The same tool also goes to a group of end users who build spreadsheets, and a colleague turns on its plan mode for them to raise their task outcomes. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the quick plans, because any plan beats no plan.',
                claimId: 'agent_specs-96',
                feedback: 'The finding "A subpar plan against no plan at all" rules this out.',
            },
            {
                text: 'Keep the extra early phases in every plan, because more plan steps can only help.',
                claimId: 'agent_specs-97',
                feedback: 'The finding "A plan with extra early phases against the same plan without them" rules this out.',
            },
            {
                text: 'Turn on the plan mode for the spreadsheet users, because it raises their task outcomes.',
                claimId: 'agent_specs-103',
                feedback: 'The finding "Spreadsheet users with a plan mode against a no-plan baseline" rules this out.',
            },
            {
                text: 'Give the agent a plan only when it is a sound one, leave out early phases that do not match how the model works, and expect a plan mode to change the experience more than the outcome.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover trust in an approved plan and its safety.',
        seeLessonId: 'checking-a-plan-and-stepping-in',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz801Lessons = [exports.planningBeforeTheCode, exports.aPlanTheAgentDoesNotFollow, exports.aBadPlanIsWorseThanNone];
