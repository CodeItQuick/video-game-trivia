"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz807Lessons = exports.oneSpecTwoAgents = exports.theModelBehindTheSpec = exports.specFirstMovesTheEffort = exports.quiz797Lessons = exports.theRightDetailNotMoreDetail = exports.theShapeOfASpec = exports.whatAnIssueNeedsForAnAgent = void 0;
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
// ---- QUIZ-807: lessons 31 to 33, Spec-Driven Workflow. ----
exports.specFirstMovesTheEffort = {
    id: 'spec-first-moves-the-effort',
    area: 'agent_specs',
    title: 'Spec-first work moves the effort',
    claimIds: ['agent_specs-58', 'agent_specs-59', 'agent_specs-60'],
    headings: {
        idea: 'Where Does the Work Go?',
        show: 'Where the Effort Went',
        apply: 'Planning for Spec-First Work',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team switches to spec-first work with a coding agent. The pitch is simple: write the specification once, press the button, and go get a coffee while the agent builds. It sounds like the end of babysitting. This lesson looks at where the effort goes when a team works spec-first, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'Spec-first work moved effort upstream rather than removing it: practitioners reported more reliable agent behavior with higher planning and review costs, and spec-driven projects made about twice as many documentation commits as feature commits, in a 2026 interview study and a 2026 practice report with Claude Code era tools that the row does not name as models. Agents compiled from first-version behavioral specifications succeeded 92 percent of the time, against 58 percent for evolved specifications, in one 2026 study whose abstract names no model.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-807. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Reliable agent behavior against higher planning and review costs', 'More reliable behavior, higher planning and review costs, and about twice as many documentation commits as feature commits', 'Two 2026 sources, models not named'],
                ['A first-version specification against an evolved one', '92 percent success for first versions, 58 percent for evolved ones', 'One 2026 study, models not named'],
            ],
            claimIds: ['agent_specs-58', 'agent_specs-59'],
        },
    },
    // QUIZ-807. From the reader's own case (does spec-first remove the work), to the cost of a change to the specification.
    findings: [
        {
            heading: 'Reliable agent behavior against higher planning and review costs',
            text: 'Does writing the specification first take the work off your plate? Spec-first work moves effort upstream rather than removing it. Practitioners reported more reliable agent behavior together with higher planning and review costs, and spec-driven projects made about twice as many documentation commits as feature commits. A 2026 interview study and a 2026 practice report of 214 commits and 77 agent conversations with Claude Code era tools found this. The second source is one author\'s projects, and the row names no model.',
            claimId: 'agent_specs-58',
            check: { statement: 'In 2026 studies, models not named, spec-first work removed the planning and review costs.', verdict: 'False' },
            badge: 'Two 2026 sources, models not named',
            withMyth: true,
        },
        {
            heading: 'A first-version specification against an evolved one',
            text: 'What happens when the specification has to change halfway through? Changing a specification is harder for the pipeline than writing the first one. Agents compiled from first-version behavioral specifications succeeded 92 percent of the time, against 58 percent for evolved specifications. One 2026 study found this in 24 trials on four deeply specified agents, with an author-built method, and the abstract names no model.',
            claimId: 'agent_specs-59',
            check: { statement: 'In one 2026 study, models not named, evolved specifications succeeded more often than first versions.', verdict: 'False' },
            badge: 'One 2026 study, models not named',
            aside: {
                heading: 'Regression safety after a change',
                text: 'The same study also measured regression safety. Evolved runs still reached 97 percent regression safety.',
            },
        },
    ],
    myth: {
        claimId: 'agent_specs-60',
        heading: 'The myth of push-button automation',
        text: 'The belief goes like this: once the specification is written, the agent runs from it as push-button automation with little further human guidance. We searched the research for this belief and found it contradicted. A 2026 practice report names the push-button automation narrative and refutes it: its spec-driven conversations averaged 41 turns. A 2026 interview study found greater planning and review costs.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Agents compiled from evolved behavioral specifications, against first versions: how often did the evolved ones succeed?',
                min: 0, max: 100, low: 58, high: 58, unit: '%', claimId: 'agent_specs-59',
                reveal: '58 percent, in one 2026 study whose abstract names no model.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team moves to spec-first work with a coding agent. The plan gives no time to planning or review, because the agent is to run from the specification alone. The plan also expects each later change to the specification to compile as reliably as the first version did. What do you do?',
        hook: true,
        options: [
            {
                text: 'Give no time to planning and review, because spec-first work removes that effort.',
                claimId: 'agent_specs-58',
                feedback: 'The finding "Reliable agent behavior against higher planning and review costs" rules this out.',
            },
            {
                text: 'Treat each changed specification like a new one, because an evolved specification compiles as reliably as the first version.',
                claimId: 'agent_specs-59',
                feedback: 'The finding "A first-version specification against an evolved one" rules this out.',
            },
            {
                text: 'Budget time for planning and review of the specification, and check the result with extra care after each change to it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover which model and effort a specification is handed to.',
        seeLessonId: 'the-model-behind-the-spec',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.theModelBehindTheSpec = {
    id: 'the-model-behind-the-spec',
    area: 'agent_specs',
    title: 'The model behind the spec',
    claimIds: ['agent_specs-46', 'agent_specs-50', 'agent_specs-49', 'agent_specs-47', 'agent_specs-45'],
    headings: {
        idea: 'Does the Model Still Matter?',
        show: 'What the Model Changed',
        apply: 'Choosing the Model',
        close: 'Boss fight',
    },
    idea: 'Suppose that you spent a week on a detailed specification, and it is good. Now the question is who gets it: the frontier model, the cheaper mid-tier one, or whatever runs at the default setting. A good specification feels like it should make that choice unimportant. This lesson looks at how the model and its settings change what one fixed specification produces, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'With the specification held fixed, raising reasoning effort from High to xHigh lifted first-try perfect runs from 28 to 89 percent and cut corrective prompts about five-fold, in one 2026 study of 90 runs whose row does not name the models. Mid-tier models consumed more tokens than frontier models for worse output in compile-and-debug loops, and self-validation fell from 100 percent on Sonnet to 0 percent on Gemini Flash, in one 2026 study of six models. In the same study, format barely changed quality on the strongest models, while code-proximate formats recovered most of the capability gap on weaker models. Frontier agents built systems of 1,000 to 10,000 lines from an authoritative standard and a fixed API scaffold, but success fell sharply on the most specification-intensive tasks, with gpt-5.3-codex and claude-opus-4.6 in 2026.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-807. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['High reasoning effort against xHigh on one fixed specification', 'First-try perfect runs rose from 28 to 89 percent, and corrective prompts fell about five-fold', 'One 2026 study, 90 runs, models not named'],
                ['A cheaper mid-tier model against a frontier model on one specification', 'More tokens for worse output in compile-and-debug loops, and self-validation from 100 percent on Sonnet to 0 on Gemini Flash', 'One 2026 study, six models, 90 trials'],
                ['A weaker model against the strongest models on the format of one specification', 'Format barely changed quality on the strongest models, and code-proximate formats recovered most of the gap on weaker ones', 'Same non-randomized 2026 study, six models'],
                ['Specification-intensive tasks against the rest, for frontier agents', 'Systems of 1,000 to 10,000 lines, but success fell sharply on the most specification-intensive tasks', '2026, gpt-5.3-codex and claude-opus-4.6, MoonBit tasks'],
            ],
            claimIds: ['agent_specs-46', 'agent_specs-50', 'agent_specs-49', 'agent_specs-47'],
        },
    },
    // QUIZ-807. From the reader's own case (the effort setting), to a cheaper model, to the format that helps a weaker model, to the limit for frontier agents.
    findings: [
        {
            heading: 'High reasoning effort against xHigh on one fixed specification',
            text: 'What does the effort setting do when the specification stays the same? With the specification held fixed, raising reasoning effort from High to xHigh lifted first-try perfect runs from 28 to 89 percent and cut corrective prompts about five-fold. One 2026 study found this in 90 runs that built one application from one detailed specification. It covered several 2026 model generations and two harnesses, and the row does not name the models.',
            claimId: 'agent_specs-46',
            check: { statement: 'In one 2026 study, models not named, raising effort from High to xHigh cut first-try perfect runs.', verdict: 'False' },
            badge: 'One 2026 study, 90 runs, models not named',
            aside: {
                heading: 'A testing tool that added cost',
                text: 'The same study also added a testing tool. It raised cost by 42 to 68 percent with no functional gain.',
            },
        },
        {
            heading: 'A cheaper mid-tier model against a frontier model on one specification',
            text: 'So can you hand the same specification to a cheaper model and save tokens? Not reliably: mid-tier models consumed more tokens than frontier models for worse output when they entered compile-and-debug loops. Self-validation, the agent checking its own build, fell from 100 percent on Sonnet to 0 percent on Gemini Flash. One 2026 study of six models and 90 trials found this.',
            claimId: 'agent_specs-50',
            check: { statement: 'In one 2026 study, self-validation fell from 100 percent on Sonnet to 0 percent on Gemini Flash.', verdict: 'True' },
            badge: 'One 2026 study, six models, 90 trials',
        },
        {
            heading: 'A weaker model against the strongest models on the format of one specification',
            text: 'Does the format of the specification matter as much for every model? The weaker the model, the more the format of a fixed architecture specification matters. On the strongest models format barely changed quality, while on weaker models code-proximate formats such as OpenAPI and TypeScript contracts recovered most of the capability gap. TypeScript contracts raised API route coverage for the weakest model from 33 to 100 percent. The same non-randomized 2026 study found this in 90 multi-turn trials with six models from Anthropic, OpenAI and Google, including Sonnet 4.6, GPT-5 and Gemini Flash, and the row does not name the other three.',
            claimId: 'agent_specs-49',
            check: { statement: 'In one 2026 study, format changed quality more on weaker models than on the strongest ones.', verdict: 'True' },
            badge: 'Same non-randomized 2026 study, six models',
            withMyth: true,
        },
        {
            heading: 'Specification-intensive tasks against the rest, for frontier agents',
            text: 'So does a strong model with a strong specification handle anything? Given an authoritative standard and a fixed API scaffold, frontier agents built systems of 1,000 to 10,000 lines, but success fell sharply on the most specification-intensive tasks. In a 2026 study, gpt-5.3-codex solved 19 of 22 MoonBit tasks and claude-opus-4.6 solved 15 of 22. As the codebases grew, code reading, not writing, became the bottleneck.',
            claimId: 'agent_specs-47',
            check: { statement: 'In a 2026 study, frontier agents succeeded most often on the most specification-intensive tasks.', verdict: 'False' },
            badge: '2026, gpt-5.3-codex and claude-opus-4.6, MoonBit tasks',
        },
    ],
    myth: {
        claimId: 'agent_specs-45',
        heading: 'The myth of the model that does not matter',
        text: 'The belief goes like this: with a good enough specification, the model you hand it to does not matter. We searched the research for this belief and found it contradicted. With one detailed specification, model tier dominated 90 runs in 2026. A 2026 controlled study contradicts it: with the specification fixed, model strength decided how much the format mattered.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Reasoning effort raised from High to xHigh on one fixed specification: what share of runs was perfect on the first try?',
                min: 0, max: 100, low: 89, high: 89, unit: '%', claimId: 'agent_specs-46',
                reveal: '89 percent, up from 28 percent, in one 2026 study whose row does not name the models.',
            },
            {
                question: 'Frontier agents with an authoritative standard and a fixed API scaffold: how many lines were the systems that they built?',
                min: 0, max: 20000, low: 1000, high: 10000, unit: ' lines', claimId: 'agent_specs-47',
                reveal: '1,000 to 10,000 lines, in a 2026 study with gpt-5.3-codex and claude-opus-4.6.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team has one detailed specification and a plan for it. The plan runs it at High effort, since the specification is fixed, and moves to a cheaper mid-tier model to save tokens. It keeps the specification in prose for that weaker model, and it gives the most specification-intensive task to a frontier agent with no extra checks. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the effort at High, because with the specification fixed the effort setting changes little.',
                claimId: 'agent_specs-46',
                feedback: 'The finding "High reasoning effort against xHigh on one fixed specification" rules this out.',
            },
            {
                text: 'Move to the cheaper mid-tier model, because the same specification then costs fewer tokens.',
                claimId: 'agent_specs-50',
                feedback: 'The finding "A cheaper mid-tier model against a frontier model on one specification" rules this out.',
            },
            {
                text: 'Keep the specification in prose for the weaker model, because format matters as little there as on the strongest models.',
                claimId: 'agent_specs-49',
                feedback: 'The finding "A weaker model against the strongest models on the format of one specification" rules this out.',
            },
            {
                text: 'Give the most specification-intensive task to a frontier agent with no extra checks, because the standard and the scaffold carry it.',
                claimId: 'agent_specs-47',
                feedback: 'The finding "Specification-intensive tasks against the rest, for frontier agents" rules this out.',
            },
            {
                text: 'Try a higher reasoning effort, keep the stronger model, give any weaker model a code-proximate format such as TypeScript contracts, and plan extra checks for the most specification-intensive tasks.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a specification that passes from one agent to another.',
        seeLessonId: 'one-spec-two-agents',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.oneSpecTwoAgents = {
    id: 'one-spec-two-agents',
    area: 'agent_specs',
    title: 'One spec, two agents',
    claimIds: ['agent_specs-03', 'agent_specs-04', 'agent_specs-51'],
    headings: {
        idea: 'What Happens When Two Agents Share a Spec?',
        show: 'What Each Handover Did',
        apply: 'Sharing the Spec',
        close: 'Boss fight',
    },
    idea: 'Suppose that one class is too big for one agent, so you split it: one agent takes half the methods, and a second agent takes the rest. To keep the context of each agent small, you trim the shared specification down. Then the two halves meet, and the fun begins. This lesson looks at what happens when one specification serves two agents, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'When two agents each implemented part of one class, removing detail from the specification cut integration accuracy from 58 to 25 percent, against 89 to 56 percent for a single agent, in one 2026 study with Claude Sonnet and Haiku. Restoring the full specification recovered the single-agent ceiling of 89 percent, while reports of conflicts added no measurable benefit, in the same study. When a specification from one agent toolkit was consumed by another agent, rewriting it for the consumer recovered much of the loss, compression gave no universal benefit, and retrieval-based ingestion was the only strategy on the cost-quality frontier of both consuming agents, with Amazon Kiro, Google Gemini and GitHub Copilot on one migration task family in 2026.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-807. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Two agents on one class against a single agent, with detail removed', 'Integration accuracy fell from 58 to 25 percent, against 89 to 56 percent for one agent', 'One 2026 study, Claude Sonnet and Haiku'],
                ['The full specification against reports of conflicts between the agents', 'The full specification recovered the single-agent ceiling of 89 percent, and conflict reports added no measurable benefit', 'Same 2026 study, Claude Sonnet and Haiku'],
                ['A rewrite for the consuming agent against compression and retrieval', 'The rewrite recovered much of the loss, compression gave no universal benefit, and retrieval was on the cost-quality frontier', '2026, three toolkits, one migration task family'],
            ],
            claimIds: ['agent_specs-03', 'agent_specs-04', 'agent_specs-51'],
        },
    },
    // QUIZ-807. From the reader's own case (a split class with a trimmed specification), to the fix, to a specification from another toolkit.
    findings: [
        {
            heading: 'Two agents on one class against a single agent, with detail removed',
            text: 'What does a thinner specification cost when two agents share one class? When two agents each implement part of one class, removing detail from the specification cut integration accuracy from 58 to 25 percent, against 89 to 56 percent for a single agent. The study splits the gap into coordination cost and information asymmetry. One 2026 study found this with Claude Sonnet and Haiku on 51 class-generation tasks over three runs, and the row names no model version.',
            claimId: 'agent_specs-03',
            check: { statement: 'In one 2026 study, removing specification detail left two-agent integration accuracy unchanged.', verdict: 'False' },
            badge: 'One 2026 study, Claude Sonnet and Haiku',
        },
        {
            heading: 'The full specification against reports of conflicts between the agents',
            text: 'So what brings the accuracy back? Restoring the full specification recovered the single-agent ceiling of 89 percent, while giving the agents reports of their conflicts added no measurable benefit. The same 2026 study found this with Claude Sonnet and Haiku. The conflict detector itself reached 97 percent precision.',
            claimId: 'agent_specs-04',
            check: { statement: 'In one 2026 study, reports of conflicts between agents added no measurable benefit.', verdict: 'True' },
            badge: 'Same 2026 study, Claude Sonnet and Haiku',
        },
        {
            heading: 'A rewrite for the consuming agent against compression and retrieval',
            text: 'What if the specification comes from the toolkit of another agent? When a specification produced in one agent\'s toolkit had to be consumed by another agent, rewriting it for the consumer recovered much of the loss. Compression gave no universal benefit, and retrieval-based ingestion was the only strategy on the cost-quality frontier of both consuming agents. A 2026 study found this with Amazon Kiro, Google Gemini and GitHub Copilot on 1,802 Oracle-to-PostgreSQL scripts, and the row names no model version. It covers one migration task family.',
            claimId: 'agent_specs-51',
            check: { statement: 'In a 2026 migration study, compressing the specification helped every consuming agent.', verdict: 'False' },
            badge: '2026, three toolkits, one migration task family',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Two agents on one class, with detail removed from the specification: integration accuracy fell from 58 percent to what?',
                min: 0, max: 100, low: 25, high: 25, unit: '%', claimId: 'agent_specs-03',
                reveal: '25 percent, in one 2026 study with Claude Sonnet and Haiku.',
            },
            {
                question: 'The full specification restored for the two agents: what accuracy ceiling did it recover?',
                min: 0, max: 100, low: 89, high: 89, unit: '%', claimId: 'agent_specs-04',
                reveal: 'The single-agent ceiling of 89 percent, in the same 2026 study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team splits one class between two coding agents. To keep each context small, it trims detail from the shared specification, and it plans to send each agent reports of its conflicts with the other as the fix. Part of the specification comes from the toolkit of another agent, and a colleague wants to compress it before the handover. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trim the detail, because each agent builds only its own part and integration accuracy holds.',
                claimId: 'agent_specs-03',
                feedback: 'The finding "Two agents on one class against a single agent, with detail removed" rules this out.',
            },
            {
                text: 'Send each agent reports of its conflicts in place of the detail that you trimmed.',
                claimId: 'agent_specs-04',
                feedback: 'The finding "The full specification against reports of conflicts between the agents" rules this out.',
            },
            {
                text: 'Compress the specification from the other toolkit, because compression helps each consuming agent.',
                claimId: 'agent_specs-51',
                feedback: 'The finding "A rewrite for the consuming agent against compression and retrieval" rules this out.',
            },
            {
                text: 'Give both agents the full specification, and rewrite a specification from another toolkit for the agent that consumes it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a specification and its code drift apart.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz807Lessons = [exports.specFirstMovesTheEffort, exports.theModelBehindTheSpec, exports.oneSpecTwoAgents];
