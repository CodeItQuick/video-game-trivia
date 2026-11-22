"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz802Lessons = exports.testsWrittenApartFromTheCode = exports.planningAWholeRepository = exports.fixedPlansAndPlansThatAdapt = exports.quiz797Lessons = exports.theRightDetailNotMoreDetail = exports.theShapeOfASpec = exports.whatAnIssueNeedsForAnAgent = void 0;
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
// ---- QUIZ-802: lessons 16 and 17, Plans & Decomposition, and lesson 18, Acceptance Criteria & Tests. ----
exports.fixedPlansAndPlansThatAdapt = {
    id: 'fixed-plans-and-plans-that-adapt',
    area: 'agent_specs',
    title: 'Fixed plans and plans that adapt',
    claimIds: ['agent_specs-34', 'agent_specs-100', 'agent_specs-101', 'agent_specs-35'],
    headings: {
        idea: 'Plan It All Up Front, or Plan as You Go?',
        show: 'What Each Kind of Plan Did',
        apply: 'Choosing the Plan',
        close: 'Boss fight',
    },
    idea: 'Suppose that you hand an agent a big task, and the first thing you do is cut it into a neat list of small steps. It feels like good engineering, and the list looks great in the ticket. Then the agent hits step four, gets stuck, and keeps going with a plan that no longer fits. This lesson looks at when a fixed plan works and when a plan that adapts does better, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Decomposing a task only where the executor fails beat a fixed plan made up front: as-needed decomposition gained up to 28.3, 27 and 33 points over plan-and-execute with 2023 GPT-3.5-era models on tasks that are not code, and generating first and planning only for failures beat a fixed multi-agent planner by 27.69 percent with 12 open LLMs on function-level code in 2025. A phase planner coupled with memory, which triggers replanning when the agent is stuck, resolved 2.8 to 5.0 more points of SWE-bench Verified, with Claude Haiku 4.5 and DeepSeek-V4-Flash in 2026. A fixed three-phase workflow that a human designed had the highest SWE-bench Lite score among open-source agents of 2024, 32.00 percent at 0.70 dollars per issue, and the abstract names no model.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-802. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Decomposing only where the executor fails, against a fixed plan made up front', 'Up to 28.3, 27 and 33 points over plan-and-execute, and 27.69 percent over a fixed multi-agent planner', 'GPT-3.5-era models, 2023, and 12 open LLMs, 2025'],
                ['A plan revised from execution evidence, against the same harness without revision', '2.8 to 5.0 more points of SWE-bench Verified, and the coupling beat each part alone', 'Claude Haiku 4.5 and DeepSeek-V4-Flash, 2026'],
                ['A fixed workflow that a human designed, against agents that plan their own steps', 'The highest SWE-bench Lite score among open-source agents, 32.00 percent at 0.70 dollars per issue', 'Agentless, 2024, model not named'],
            ],
            claimIds: ['agent_specs-34', 'agent_specs-100', 'agent_specs-101'],
        },
    },
    // QUIZ-802. From the reader's own case (the full split up front), to a plan that changes during the run, to the limit: a fixed workflow can still win.
    findings: [
        {
            heading: 'Decomposing only where the executor fails, against a fixed plan made up front',
            text: 'Does the full split up front pay off? Decomposing a task only where the executor fails beats a fixed plan made up front. With 2023 GPT-3.5-era models on ALFWorld, WebShop and TextCraft, which are not code, as-needed decomposition gained up to 28.3, 27 and 33 points over plan-and-execute. With 12 open LLMs on function-level code in 2025, generating first and planning only for failures beat a fixed multi-agent planner by 27.69 percent. Fixed planning frameworks also did not generalize across those 12 models.',
            claimId: 'agent_specs-34',
            check: { statement: 'In a 2025 study of 12 open LLMs, fixed planning frameworks generalized well across the models.', verdict: 'False' },
            badge: 'GPT-3.5 era, 2023, and 12 open LLMs, 2025',
            withMyth: true,
        },
        {
            heading: 'A plan revised from execution evidence, against the same harness without revision',
            text: 'So what if the plan can change while the agent runs? A plan that the agent revises from execution evidence beats the same harness without revision. A phase planner coupled with memory, which triggers replanning when the agent is stuck, resolved 2.8 to 5.0 more points of SWE-bench Verified, and the coupling beat each part alone. A 2026 study found this with Claude Haiku 4.5, DeepSeek-V4-Flash and an OpenHands port.',
            claimId: 'agent_specs-100',
            check: { statement: 'In a 2026 study with Claude Haiku 4.5 and DeepSeek-V4-Flash, replanning with memory beat the same harness without it.', verdict: 'True' },
            badge: 'Claude Haiku 4.5, DeepSeek-V4-Flash, 2026',
            aside: {
                heading: 'The same pattern outside code',
                text: 'On ALFWorld and MiniWoB++, which are not code, closed-loop plan refinement beat static plans by 3.73 and 4.11 percent. It also used 2 to 600 times fewer samples. That result is from the GPT-3.5 era, in 2023.',
            },
        },
        {
            heading: 'A fixed workflow that a human designed, against agents that plan their own steps',
            text: 'Does that make every fixed plan a mistake? No: a fixed workflow that a human designed can beat an agent that plans its own steps. A three-phase pipeline, localize, repair and validate, with no next actions chosen by the LLM, had the highest SWE-bench Lite score among open-source agents, 32.00 percent at 0.70 dollars per issue. That 2024 comparison is against the open-source agents of that year only, and the abstract names no model. In a 2026 study, agents without an explicit plan fell back on incomplete internal workflows, with four LLMs that the row does not name.',
            claimId: 'agent_specs-101',
            check: { statement: 'In 2024, model not named, a fixed three-phase pipeline scored lowest among open-source agents on SWE-bench Lite.', verdict: 'False' },
            badge: 'Agentless, 2024, model not named',
        },
    ],
    myth: {
        claimId: 'agent_specs-35',
        heading: 'The myth of the fixed list of small tasks',
        text: 'The belief goes like this: splitting the work into a fixed list of small tasks up front always makes an agent run more reliable. We searched the research for this belief and found it contradicted. Static decomposition cost more on retries than a monolithic run in a 2026 study. As-needed decomposition beat fixed plans in 2023, and fixed multi-agent planners did not generalize across 2025 open models.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Generating first and planning only for failures, against a fixed multi-agent planner on function-level code: how large was the gain?',
                min: 0, max: 60, low: 27.69, high: 27.69, unit: '%', claimId: 'agent_specs-34',
                reveal: '27.69 percent, with 12 open LLMs in 2025.',
            },
            {
                question: 'A phase planner with memory that replans when the agent is stuck: how many more points of SWE-bench Verified did it resolve?',
                min: 0, max: 20, low: 2.8, high: 5.0, unit: ' points', claimId: 'agent_specs-100',
                reveal: '2.8 to 5.0 points, with Claude Haiku 4.5 and DeepSeek-V4-Flash in 2026.',
            },
            {
                question: 'A fixed localize, repair and validate pipeline in 2024: what share of SWE-bench Lite did it resolve?',
                min: 0, max: 100, low: 32, high: 32, unit: '%', claimId: 'agent_specs-101',
                reveal: '32.00 percent at 0.70 dollars per issue, the highest among open-source agents of 2024, model not named.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team starts to give large coding tasks to an agent. One colleague wants every task split into a fixed list of small steps before the run, with no change to the plan once it starts. Another colleague wants the agent to choose every step itself on every task, including bug fixes that follow the same few phases each time. What do you do?',
        hook: true,
        options: [
            {
                text: 'Split every task into a fixed list of small steps before the run, because a full plan up front beats decomposition as needed.',
                claimId: 'agent_specs-34',
                feedback: 'The finding "Decomposing only where the executor fails, against a fixed plan made up front" rules this out.',
            },
            {
                text: 'Keep the plan as written when the agent gets stuck, because replanning from what happened in the run adds nothing.',
                claimId: 'agent_specs-100',
                feedback: 'The finding "A plan revised from execution evidence, against the same harness without revision" rules this out.',
            },
            {
                text: 'Let the agent choose every step on every task, because a fixed workflow that a human designed never beats it.',
                claimId: 'agent_specs-101',
                feedback: 'The finding "A fixed workflow that a human designed, against agents that plan their own steps" rules this out.',
            },
            {
                text: 'Use a fixed workflow where the phases are known, such as localize, repair and validate, and elsewhere split the task where the agent fails and let it replan when it is stuck.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a plan for a whole repository.',
        seeLessonId: 'planning-a-whole-repository',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.planningAWholeRepository = {
    id: 'planning-a-whole-repository',
    area: 'agent_specs',
    title: 'Planning a whole repository',
    claimIds: ['agent_specs-30', 'agent_specs-31', 'agent_specs-98', 'agent_specs-37'],
    headings: {
        idea: 'What Plan Does a Whole Repository Need?',
        show: 'What Each Repository Plan Did',
        apply: 'Planning the Repository',
        close: 'Boss fight',
    },
    idea: 'Suppose that the task is no longer one function but a whole repository: a package migration that touches dozens of files, or a new project from an empty folder. You could just point the agent at it and say go. Or you could paste the entire codebase into the context and hope that it sorts things out. This lesson looks at what a plan for a whole repository does, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'For edits that span a repository, a dependency-aware plan of edits made 5 of 7 repositories build and pass validity checks, against 0 for baselines with the same context and no plan, in the GPT-4 era, 2023. A plan grounded in the repository\'s real symbols used under 5 percent of a 128K context window and matched GPT-4o given the whole repository in context, with GPT-4o and Qwen 2.5 Coder in 2025. For generation of a whole repository, an explicit multi-level plan beat free-form planning and unplanned agents in four 2025 and 2026 studies of author-built frameworks, and RPG, or ZeroRepo, gained 27.3 points of coverage and 35.8 points of test accuracy over Claude Code in 2025. End-to-end development agents fulfilled about half of the requirements on realistic projects, on one 2025 foundation model that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-802. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A dependency-aware edit plan, against the same context with no plan', '5 of 7 repositories built and passed validity checks, against 0', 'GPT-4 era, 2023'],
                ['A plan grounded in real symbols, against the whole repository in context', 'Under 5 percent of a 128K window, and it matched GPT-4o with the whole repository', 'GPT-4o and Qwen 2.5 Coder, 2025'],
                ['An explicit multi-level plan, against free-form planning and unplanned agents', 'Four studies agree on the direction, and one gained 27.3 points of coverage and 35.8 points of test accuracy over Claude Code', 'Four author-built frameworks, 2025 and 2026, the figures from RPG/ZeroRepo, 2025'],
                ['End-to-end agents, against the requirements of realistic projects', 'About half of the requirements fulfilled, with omitted requirements and weak self-verification as the bottleneck', 'One 2025 foundation model, not named'],
            ],
            claimIds: ['agent_specs-30', 'agent_specs-31', 'agent_specs-98', 'agent_specs-37'],
        },
    },
    // QUIZ-802. From the reader's own case (edits to an existing repository), to the plan as a small hand-off, to a plan for a new repository, to the limit: about half of the requirements.
    findings: [
        {
            heading: 'A dependency-aware edit plan, against the same context with no plan',
            text: 'What does a plan do for an edit that spans an existing repository? For edits that span a repository, a dependency-aware plan of edits made 5 of 7 repositories build and pass validity checks, against 0 for baselines with the same context and no plan. The tasks were C# package migration and Python temporal edits that touched 2 to 97 files. This is a GPT-4-era study from 2023.',
            claimId: 'agent_specs-30',
            check: { statement: 'In a 2023 GPT-4-era study, baselines with the same context and no plan made most repositories build.', verdict: 'False' },
            badge: 'GPT-4 era, 2023, edits across repositories',
        },
        {
            heading: 'A plan grounded in real symbols, against the whole repository in context',
            text: 'So does the plan need the whole repository in the context? A plan grounded in the repository\'s real symbols used under 5 percent of a 128K context window and matched GPT-4o given the whole repository in context. A 2025 study on LongCodeArena found this with GPT-4o and Qwen 2.5 Coder 32B and 72B. This finding measures the plan as the hand-off, not how an agent finds the context.',
            claimId: 'agent_specs-31',
            check: { statement: 'In 2025, with GPT-4o and Qwen 2.5 Coder, a symbol-grounded plan used most of a 128K window.', verdict: 'False' },
            badge: 'GPT-4o and Qwen 2.5 Coder, 2025',
        },
        {
            heading: 'An explicit multi-level plan, against free-form planning and unplanned agents',
            text: 'What about a repository that does not exist yet? For generation of a whole repository, an explicit multi-level plan beats free-form planning and unplanned agents. The plan goes from capabilities to files to functions, as a graph or an architecture tree. Against Claude Code in 2025, RPG, or ZeroRepo, gained 27.3 points of coverage and 35.8 points of test accuracy, and the row also reports about ten times the passed tests of baselines. Four independent groups found this in 2025 and 2026, and each one tested an author-built framework against baselines.',
            claimId: 'agent_specs-98',
            check: { statement: 'In four 2025 and 2026 studies, free-form planning beat an explicit multi-level repository plan.', verdict: 'False' },
            badge: 'Four studies, 2025 and 2026, author-built frameworks',
            aside: {
                heading: 'The four groups',
                text: 'RPG, or ZeroRepo, compared against Claude Code in 2025. ProjectGen used a semantic architecture tree and reported 57 percent over baselines on DevBench in 2025. Repo0, with GPT-5 mini and DeepSeek V3.2, reported up to 20.08 coverage and 29.74 pass-rate points over RPG in 2026. CodeSpec, with DeepSeek-V4-Pro, scored above Claude Code on FeatureBench in 2026.',
            },
        },
        {
            heading: 'End-to-end agents, against the requirements of realistic projects',
            text: 'So does a good plan finish the job? Not on its own: end-to-end development agents fulfilled about half of the requirements on realistic projects. The main bottleneck was omitted requirements and weak self-verification, and success depended on the decomposition strategy. A 2025 study found this with three agent architectures on one foundation model that the row does not name, scored by tests and LLM-based requirement checks. A 2026 study of repository tasks agrees: the recovery of implicit requirements was the main failure in 24.5 to 46.0 percent of runs.',
            claimId: 'agent_specs-37',
            check: { statement: 'In a 2025 study, model not named, end-to-end development agents fulfilled about half of the requirements.', verdict: 'True' },
            badge: 'One 2025 foundation model, not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A dependency-aware plan of edits across a repository: of 7 repositories, how many built and passed validity checks?',
                min: 0, max: 7, low: 5, high: 5, unit: ' repositories', claimId: 'agent_specs-30',
                reveal: '5 of 7, against 0 for baselines with no plan, in the GPT-4 era, 2023.',
            },
            {
                question: 'A plan grounded in the real symbols of a repository: what share of a 128K context window did it stay under?',
                min: 0, max: 100, low: 5, high: 5, unit: '%', claimId: 'agent_specs-31',
                reveal: 'Under 5 percent, and it matched GPT-4o with the whole repository, with GPT-4o and Qwen 2.5 Coder 32B and 72B in 2025.',
            },
            {
                question: 'An explicit multi-level plan for a new repository, against Claude Code: how many points of test accuracy did it gain?',
                min: 0, max: 60, low: 35.8, high: 35.8, unit: ' points', claimId: 'agent_specs-98',
                reveal: '35.8 points, for RPG, or ZeroRepo, against Claude Code in 2025, one of four studies of author-built frameworks.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team asks an agent for two jobs: a package migration across an existing repository, and a new project from an empty folder. The plan is to run the migration with no edit plan, paste the whole repository into the context, let the agent plan the new project freely, and accept the new project once the agent says it is done. What do you do?',
        hook: true,
        options: [
            {
                text: 'Run the migration file by file with no edit plan, because the same context alone gets the repository to build.',
                claimId: 'agent_specs-30',
                feedback: 'The finding "A dependency-aware edit plan, against the same context with no plan" rules this out.',
            },
            {
                text: 'Paste the whole repository into the context, because a compact plan cannot match it.',
                claimId: 'agent_specs-31',
                feedback: 'The finding "A plan grounded in real symbols, against the whole repository in context" rules this out.',
            },
            {
                text: 'Let the agent plan the new project freely, because an explicit plan adds little to a whole repository.',
                claimId: 'agent_specs-98',
                feedback: 'The finding "An explicit multi-level plan, against free-form planning and unplanned agents" rules this out.',
            },
            {
                text: 'Accept the new project when the agent says that it is done, because the agent meets nearly every requirement.',
                claimId: 'agent_specs-37',
                feedback: 'The finding "End-to-end agents, against the requirements of realistic projects" rules this out.',
            },
            {
                text: 'Give the migration a dependency-aware edit plan in the real symbols of the repository, give the new project a plan from capabilities to files to functions, and check each requirement yourself.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover tests that are written apart from the code.',
        seeLessonId: 'tests-written-apart-from-the-code',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.testsWrittenApartFromTheCode = {
    id: 'tests-written-apart-from-the-code',
    area: 'agent_specs',
    title: 'Tests written apart from the code',
    claimIds: ['agent_specs-38', 'agent_specs-120', 'agent_specs-115'],
    headings: {
        idea: 'Who Writes the Tests, and When?',
        show: 'What Each Kind of Test Caught',
        apply: 'Writing the Tests',
        close: 'Boss fight',
    },
    idea: 'Suppose that an agent writes a feature, then writes the tests for it, and every test passes. Green across the board, and nobody had to lift a finger. But the same agent that wrote the bug also wrote the check for it. This lesson looks at what tests catch when they are written apart from the code, and what they miss, in studies from 2018 and 2026.',
    show: {
        illustrative: false,
        alt: 'Tests generated after faulty code detected 14 percent of faults, against 25 percent when generated independently, in one 2026 study whose abstract does not name the models. Given a detailed specification, frontier agents\' own test suites reached mutation scores below 60 percent, while their implementations passed 82 percent of the reference tests, in a 2026 benchmark whose abstract does not name the agents. Strengthening a weak acceptance suite with generated tests cut patches that broke existing behavior but barely helped against incomplete fixes, with the Nopol repair tool in 2018, before LLMs.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-802. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Tests generated independently, against tests generated after faulty code', '25 percent of faults detected, against 14 percent', 'One 2026 study, models not named'],
                ['The agents\' own test suites, against their implementations', 'Mutation scores below 60 percent, while the implementations passed 82 percent of the reference tests', '2026 frontier agents, not named'],
                ['Generated tests added to a weak suite, against the two kinds of overfitting', 'Fewer patches that broke existing behavior, but little help against incomplete fixes', 'Nopol repair tool, 2018, before LLMs'],
            ],
            claimIds: ['agent_specs-38', 'agent_specs-120', 'agent_specs-115'],
        },
    },
    // QUIZ-802. From the reader's own case (tests after the code), to what the agent's own suite misses, to the limit of any generated test.
    findings: [
        {
            heading: 'Tests generated independently, against tests generated after faulty code',
            text: 'Does it matter if the tests come after the code? Tests written independently of the code catch more faults. Tests generated after faulty code detected 14 percent of faults, against 25 percent when generated independently. Faults in the code were replicated in its tests. One 2026 study found this across tasks and agentic workflows, and the abstract does not name the models.',
            claimId: 'agent_specs-38',
            check: { statement: 'In one 2026 study, models not named, tests generated after faulty code detected more faults.', verdict: 'False' },
            badge: 'One study, 2026, models not named',
        },
        {
            heading: 'The agents\' own test suites, against their implementations',
            text: 'So can an agent at least check its own work from a good specification? Agents can build software that they cannot verify. Given a detailed specification, frontier agents\' own test suites reached mutation scores below 60 percent, while their implementations passed 82 percent of the reference tests. A 2026 benchmark of 165 open-source applications found this, and the abstract does not name the agents. The suites missed input combinations and were smaller than the reference suites.',
            claimId: 'agent_specs-120',
            check: { statement: 'In a 2026 benchmark, agents not named, the agents\' own suites reached mutation scores below 60 percent.', verdict: 'True' },
            badge: 'One 2026 benchmark, agents not named',
            aside: {
                heading: 'Tests that pass on the reference code',
                text: 'In the same benchmark, 88 percent of the agent tests passed on the reference code. Each application had about 74 mutants, and each mutant broke a single requirement.',
            },
        },
        {
            heading: 'Generated tests added to a weak suite, against the two kinds of overfitting',
            text: 'What if you add generated tests to a weak suite? Strengthening a weak acceptance suite with generated tests prevents one kind of overfitting and not the other. It cut patches that broke existing behavior, but it barely helped against incomplete fixes, because generated tests have no oracle for the missing behavior. A 2018 study found this with the Nopol repair tool on 224 Defects4J bugs, before LLMs. The oracle problem that it names applies to any generated test.',
            claimId: 'agent_specs-115',
            check: { statement: 'In a 2018 study with the Nopol repair tool, generated tests caught most incomplete fixes.', verdict: 'False' },
            badge: 'Nopol repair tool, 2018, before LLMs',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Tests generated independently of faulty code: what share of the faults did they detect?',
                min: 0, max: 100, low: 25, high: 25, unit: '%', claimId: 'agent_specs-38',
                reveal: '25 percent, against 14 percent for tests generated after the code, in one 2026 study, models not named.',
            },
            {
                question: 'Frontier agents that wrote their own test suites from a detailed specification: what mutation score did the suites stay below?',
                min: 0, max: 100, low: 60, high: 60, unit: '%', claimId: 'agent_specs-120',
                reveal: 'Below 60 percent, while their implementations passed 82 percent of the reference tests, in 2026, agents not named.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team lets a coding agent implement each feature and then write its tests in the same run. The team accepts the feature when that suite passes. For the old code, a colleague adds generated tests to the weak acceptance suite and counts the missing behavior as covered. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the agent write the tests after it reads its own code, because the timing of a test does not change what it catches.',
                claimId: 'agent_specs-38',
                feedback: 'The finding "Tests generated independently, against tests generated after faulty code" rules this out.',
            },
            {
                text: 'Accept the feature when the agent\'s own suite passes, because a detailed specification makes that suite thorough.',
                claimId: 'agent_specs-120',
                feedback: 'The finding "The agents\' own test suites, against their implementations" rules this out.',
            },
            {
                text: 'Count the generated tests as a guard against incomplete fixes, because they cover the behavior that is missing.',
                claimId: 'agent_specs-115',
                feedback: 'The finding "Generated tests added to a weak suite, against the two kinds of overfitting" rules this out.',
            },
            {
                text: 'Write or generate the tests from the specification apart from the code, measure the agent\'s suite against mutants, and state the missing behavior yourself in tests with a real expected result.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover an instruction that tells the agent to write tests.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz802Lessons = [exports.fixedPlansAndPlansThatAdapt, exports.planningAWholeRepository, exports.testsWrittenApartFromTheCode];
