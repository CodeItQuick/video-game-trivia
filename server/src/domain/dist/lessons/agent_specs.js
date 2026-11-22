"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz798Lessons = exports.constraintsASpecCanCarry = exports.securityStartsWithAClearTask = exports.genericAndSpecificQualityInstructions = exports.quiz797Lessons = exports.theRightDetailNotMoreDetail = exports.theShapeOfASpec = exports.whatAnIssueNeedsForAnAgent = void 0;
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
// ---- QUIZ-798: lessons 4 to 6, Spec Content & Structure. ----
exports.genericAndSpecificQualityInstructions = {
    id: 'generic-and-specific-quality-instructions',
    area: 'agent_specs',
    title: 'Generic and specific quality instructions',
    claimIds: ['agent_specs-105', 'agent_specs-106', 'agent_specs-126'],
    headings: {
        idea: 'Does a Quality Goal in the Task Work?',
        show: 'Which Instruction Did Better',
        apply: 'Writing Quality Instructions',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team wants safer, cleaner code from its coding agent, so someone adds one line to every task: write secure, maintainable code. It costs nothing, and it looks very responsible in the prompt. Then you wait for the security scan to tell you whether it did anything. This lesson looks at which quality instructions change the code that a model writes, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'A generic non-functional instruction in the task, such as "write secure code", does not reliably improve that property: security-aware prompting gave no statistically significant drop in vulnerability frequency or density, in one 2026 study with five models that the row does not name, and optimizing non-functional quality through prompts was unstable, in a second 2026 study with three models that the row does not name. Security guidance that is specific to the task and says how to avoid the weakness reduces vulnerabilities substantially, where a generic security reminder does not, in four 2025 and 2026 studies. Richer non-functional requirement content, grounded in ISO/IEC 25010, improved static quality proxies but did not reliably improve functional correctness, in one 2026 preprint with one model that the row does not name.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two ways to write a quality goal into the task, on one measure. Did the first one do better?',
            bins: ['The first one did better', 'The first one did not win out'],
            // QUIZ-798. The recap after the findings, one card for each finding, in their order. The -105 row states "no significant drop", so its card takes the "did not win out" bin (QUIZ-758-1).
            cards: [
                { label: 'Vulnerability frequency: a generic "write secure code" instruction, against no such instruction', bin: 1, result: 'Security-aware prompting gave no statistically significant drop, in a 2026 study with five models not named.' },
                { label: 'Vulnerabilities: task-specific guidance on how to avoid the weakness, against a generic security reminder', bin: 0, result: 'Task-specific guidance reduced vulnerabilities substantially, and a generic reminder did not, in studies from 2025 and 2026.' },
                { label: 'Static quality proxies: richer non-functional content grounded in ISO/IEC 25010, against less rich content', bin: 0, result: 'Richer content improved static quality proxies, but not functional correctness reliably, in one 2026 preprint, model not named.' },
            ],
        },
    },
    // QUIZ-798. From the reader's own case (one generic line), to guidance written for the task, to the limit of rich quality content.
    findings: [
        {
            heading: 'A generic quality line against no quality line',
            text: 'Does one line such as "write secure code" make the code more secure? A generic non-functional instruction in the task, such as "write secure code" or a quality goal, does not reliably improve that property. In a 2026 study of five LLMs in four languages, security-aware prompting gave no statistically significant drop in vulnerability frequency or density, and the security context changed which CWE categories appeared, not how many. A second 2026 study, with three LLMs that patched real-world issues for security, maintainability and performance, found that optimizing non-functional quality through prompts was unstable. Neither study names its models.',
            claimId: 'agent_specs-105',
            check: { statement: 'In a 2026 study, models not named, a generic security instruction cut vulnerability frequency significantly.', verdict: 'False' },
            badge: 'Two studies, 2026, models not named',
        },
        {
            heading: 'Task-specific security guidance against a generic security reminder',
            text: 'So what does work, if the generic line does not? Security guidance that is specific to the task and says how to avoid the weakness reduces vulnerabilities substantially, where a generic security reminder does not. In a 2026 study, task-specific CWE mitigation guidance cut security findings by 57.6 percent, and by 94.5 percent on LLMSecEval, with gpt-5, claude-4.5 and gemini-2.5. In 2025 studies, directive hints that explain how the weakness arises in this task beat less directive ones, and CWE-matched guidelines cut vulnerabilities by at least 14 percent on 7 LLMs without breaking business logic. Each method was author-built and tested against its own baselines, and the row names models only for the 2026 figures.',
            claimId: 'agent_specs-106',
            check: { statement: 'In a 2026 study with gpt-5, claude-4.5 and gemini-2.5, task-specific mitigation guidance cut security findings by 57.6 percent.', verdict: 'True' },
            badge: 'Four studies, 2025 to 2026, models partly named',
        },
        {
            heading: 'Rich quality requirements against functional correctness',
            text: 'Then does a long, careful quality section fix everything? Richer non-functional requirement content, grounded in ISO/IEC 25010, improved static quality proxies and reduced sensitivity to wording, but it did not reliably improve functional correctness. The same content written as prose or as JSON differed negligibly, by at most 0.023 in correctness. One 2026 preprint found this with one fixed model snapshot that the row does not name, on HumanEval and HumanEval-ET, for performance, error handling, code smell and readability.',
            claimId: 'agent_specs-126',
            check: { statement: 'In a 2026 preprint, one model not named, richer quality content reliably improved functional correctness.', verdict: 'False' },
            badge: 'One 2026 preprint, one model not named',
            aside: {
                heading: 'Error handling against exact-output tests',
                text: 'For error handling, the pass rate on the extended tests fell. The authors trace this to defensive coding against tests that expect an exact output.',
            },
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants its coding model or agent to produce secure, maintainable code. The plan is one line in every task, "write secure and maintainable code", plus the same general reminder about common weaknesses. A colleague also wants a long quality section in JSON, and expects it to lift the pass rate of the tests. What do you do?',
        hook: true,
        options: [
            {
                text: 'Add the one line to every task. A stated quality goal reliably improves that property.',
                claimId: 'agent_specs-105',
                feedback: 'The finding "A generic quality line against no quality line" rules this out.',
            },
            {
                text: 'Use the same general security reminder on every task, because it works as well as guidance written for the task.',
                claimId: 'agent_specs-106',
                feedback: 'The finding "Task-specific security guidance against a generic security reminder" rules this out.',
            },
            {
                text: 'Write the long quality section, and expect it to raise functional correctness as well as code quality.',
                claimId: 'agent_specs-126',
                feedback: 'The finding "Rich quality requirements against functional correctness" rules this out.',
            },
            {
                text: 'For each task, name the weakness to avoid and how to avoid it, write the quality goals out in full, and keep the tests that check correctness.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how the clarity of the task changes the security of the code.',
        seeLessonId: 'security-starts-with-a-clear-task',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.securityStartsWithAClearTask = {
    id: 'security-starts-with-a-clear-task',
    area: 'agent_specs',
    title: 'Security starts with a clear task',
    claimIds: ['agent_specs-107', 'agent_specs-108'],
    headings: {
        idea: 'Where Does Insecure Code Start?',
        show: 'What the Task and the Model Did',
        apply: 'Writing a Secure Task',
        close: 'Boss fight',
    },
    idea: 'Suppose that the security review flags a run of weaknesses in code from your coding agent. The tasks behind them were quick one-liners, typed between meetings, and a few of them asked for two things that pull against each other. The first instinct of the team is a louder security reminder, and the second is a new model. This lesson looks at how the task description and the choice of model change the security of generated code, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'A less complete or less clear task description makes insecure code more likely: as the goal clarity, completeness and consistency of a prompt fell, the likelihood of insecure code rose consistently, in a 2025 study and a 2026 study with models that the rows do not name. For the security of generated code, the choice of model matters more than the security guidance written into the task, and guidance still reduced vulnerabilities, in one 2025 study of several commercial models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-798. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A less complete, less clear task against a complete, clear one', 'Insecure code became more likely as clarity, completeness and consistency fell', 'Two studies, 2025 and 2026, models not named'],
                ['The choice of model against the security guidance in the task', 'The model had the largest effect, and the guidance still reduced vulnerabilities', 'One study, 2025, commercial models not named'],
            ],
            claimIds: ['agent_specs-107', 'agent_specs-108'],
        },
    },
    // QUIZ-798. From the reader's own case (the vague task), to the two levers that the team reaches for.
    findings: [
        {
            heading: 'A less complete, less clear task against a complete, clear one',
            text: 'Does a vague task change how safe the code is? A less complete or less clear task description makes insecure code more likely. As the goal clarity, completeness and consistency of a prompt fell, the likelihood of insecure code rose consistently, in a 2025 study of multiple state-of-the-art LLMs on CWE-BENCH-PYTHON at four normativity levels. A 2026 study of eight LLMs over 2,700 cases found that under ambiguous requirements, an under-specified operational context or a conflict between security and function, every model averaged over 56 percent vulnerable output. Neither study names its models.',
            claimId: 'agent_specs-107',
            check: { statement: 'In a 2025 study, models not named, less clear prompts made insecure code less likely.', verdict: 'False' },
            badge: 'Two studies, 2025 and 2026, models not named',
            aside: {
                heading: 'What a security prompt added',
                text: 'In the same 2026 study, with eight models on ambiguous or under-specified tasks, security-aware prompting improved the results by up to 45 percent. This is a different study from the 2026 study of five models in which a generic security instruction gave no significant drop.',
            },
        },
        {
            heading: 'The choice of model against the security guidance in the task',
            text: 'So which lever is larger, the model or the guidance? For the security of generated code, the choice of model matters more than the security guidance written into the task. The guidance still reduced vulnerabilities, but the model had the largest effect. One 2025 study found this with several commercial LLMs on the top common weaknesses, and the row does not name them. It gives the direction, not a size, and a 2026 study agrees that the effect of security prompting varied by model and language.',
            claimId: 'agent_specs-108',
            check: { statement: 'In one 2025 study, models not named, the model mattered more than the security guidance in the task.', verdict: 'True' },
            badge: 'One study, 2025, commercial models not named',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Two teams in your company use a coding agent on the same kind of web service. The code of one team fails the security scan far more often than the code of the other. Find what sets the teams apart.',
        illustrative: true,
        clues: [
            { label: 'The model', text: 'Both teams use the same model, at the same version.' },
            { label: 'The security line', text: 'Both teams put the same security reminder at the top of every task.' },
            { label: 'The tickets', text: 'The team with more findings writes one-line tickets, and some of them ask for two goals that conflict. The other team writes each goal out in full.' },
            {
                label: 'The 2025 prompt clarity study', claimId: 'agent_specs-107',
                text: 'In a 2025 study, as the clarity, completeness and consistency of a prompt fell, the likelihood of insecure code rose consistently.',
            },
            {
                label: 'The 2025 model study', claimId: 'agent_specs-108',
                text: 'In a 2025 study, the choice of model mattered more for security than the guidance written into the task.',
            },
        ],
        suspects: ['The model', 'The security reminder', 'How clear and complete the tasks are'],
        culprit: 2,
        solution: 'How clear and complete the tasks are. Both teams use the same model, which rules out the model, and the same security reminder, which rules out the reminder. In a 2025 study, less clear and less complete prompts made insecure code more likely.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'The security scan flags too many weaknesses in code from your coding agent. Your team plans to keep writing one-line tasks and to add a stronger security reminder. To save money, it also plans to move to whichever model is cheapest, because the reminder does the security work. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the one-line tasks. How clear and complete a task is has no bearing on the security of the code.',
                claimId: 'agent_specs-107',
                feedback: 'The finding "A less complete, less clear task against a complete, clear one" rules this out.',
            },
            {
                text: 'Move to the cheapest model, because the security guidance in the task matters more than the model.',
                claimId: 'agent_specs-108',
                feedback: 'The finding "The choice of model against the security guidance in the task" rules this out.',
            },
            {
                text: 'Write each task with a clear, complete and consistent goal, keep the security guidance in it, and weigh security when you choose the model.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover which constraints a specification can carry alone.',
        seeLessonId: 'constraints-a-spec-can-carry',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.constraintsASpecCanCarry = {
    id: 'constraints-a-spec-can-carry',
    area: 'agent_specs',
    title: 'Constraints a spec can carry',
    claimIds: ['agent_specs-127', 'agent_specs-128', 'agent_specs-109', 'agent_specs-13'],
    headings: {
        idea: 'Which Rules Does a Spec Carry?',
        show: 'What Each Constraint Did',
        apply: 'Writing the Constraints',
        close: 'Boss fight',
    },
    idea: 'Suppose that your specification lists the rules of the house: a library that the code must not use, a time bound for the sort, the layers of the architecture, and a note on which requirement each line serves. You wrote them down, so the agent follows them, right? The specification now reads like a contract, and the agent never signed it. This lesson looks at which constraints a written specification can carry alone, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Whether an agent obeys a stated engineering constraint depends on the constraint, not on how it is encoded: constraints that oppose the model\'s defaults failed 10 to 100 percent of the time, while conventional constraints reached 99 percent compliance or more, in a 2026 preprint with 11 models that the row does not name. A time or space complexity requirement written into the problem is not reliably met, in a 2025 preprint with Llama 3.1 70B as the baseline. An architecture document as a first-class input substantially improved architectural conformance, in one 2026 case study, model not named. A requirement citation on each line enabled detection of hallucinated code at 86.4 and 88.0 percent, against 0 percent, and lowered determinism, with Claude Sonnet 4.6 and GLM-5-turbo in 2026.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-798. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Constraints that oppose the model\'s defaults against conventional ones', 'Opposing constraints failed 10 to 100 percent of the time, and conventional ones reached 99 percent compliance or more', 'One 2026 preprint, 11 models not named'],
                ['A stated complexity bound against a passing test suite', 'A solution can pass every test and still miss the stated bound', '2025 preprint, Llama 3.1 70B baseline, direction only'],
                ['An architecture document as an input against none', 'Architectural conformance improved substantially', 'One 2026 case study, model not named'],
                ['A requirement citation on each line against no citation', 'Hallucinated code detected at 86.4 and 88.0 percent, against 0 percent, and lower determinism', 'Claude Sonnet 4.6 and GLM-5-turbo, 2026'],
            ],
            claimIds: ['agent_specs-127', 'agent_specs-128', 'agent_specs-109', 'agent_specs-13'],
        },
    },
    // QUIZ-798. From the reader's own case (a written rule), to one bound that tests miss, to a whole document as input, to the trade of a rule on each line.
    findings: [
        {
            heading: 'Constraints that oppose the model\'s defaults against conventional ones',
            text: 'Does the way you write a constraint decide whether the agent obeys it? Whether an agent obeys a stated engineering constraint depends on the constraint, not on how it is encoded. Constraints that oppose the model\'s defaults failed 10 to 100 percent of the time, while conventional constraints reached 99 percent compliance or more. Compact constraint headers cut the constraint tokens by about 71 percent with no significant change in compliance. One 2026 preprint found this with 11 models on 16 tasks, over more than 830 invocations, and the row does not name the models.',
            claimId: 'agent_specs-127',
            check: { statement: 'In a 2026 preprint, 11 models not named, compact constraint headers cut compliance significantly.', verdict: 'False' },
            badge: 'One 2026 preprint, 11 models not named',
            aside: {
                heading: 'What the models said about themselves',
                text: 'In the same preprint, the self-assessments of the models overstated their compliance against rule-based scoring.',
            },
        },
        {
            heading: 'A stated complexity bound against a passing test suite',
            text: 'What about a bound on time or space? A time or space complexity requirement written into the problem is not reliably met. A solution can pass every test and still miss the stated bound, and the reasoning models that lead on correctness do not lead on meeting a stated complexity. A 2025 preprint found this on BigO(Bench), 3,105 Code Contests problems, with Llama 3.1 70B as the baseline and DeepSeek-R1 Llama 70B as the worked example, and it gives the direction, not a size. A 2024 source agrees on the trade: in-context and refinement methods that push for efficiency moderately raised efficiency and mostly lowered functional correctness.',
            claimId: 'agent_specs-128',
            check: { statement: 'In a 2025 preprint, a solution that passed every test always met the stated complexity bound.', verdict: 'False' },
            badge: '2025 preprint, Llama 3.1 70B baseline, direction only',
        },
        {
            heading: 'An architecture document as an input against none',
            text: 'And what about the architecture, the layers and boundaries that the code must respect? Handing a coding agent an architecture document as a first-class input substantially improves the architectural conformance of the generated code. One 2026 case study of a ReAct-style agent found this over three experiments, and the abstract does not name the model. It is one case study with one agent, so it does not show how far the gain carries to other agents.',
            claimId: 'agent_specs-109',
            check: { statement: 'In one 2026 case study, model not named, an architecture document as input improved architectural conformance.', verdict: 'True' },
            badge: 'One 2026 case study, model not named',
        },
        {
            heading: 'A requirement citation on each line against no citation',
            text: 'Can a rule in the specification make the output easier to check? Requiring a requirement citation on each generated line trades determinism for verifiability. It enabled automated detection of hallucinated code at 86.4 and 88.0 percent, against 0 percent without it, and it lowered output determinism. A pre-registered 2026 study found this with Claude Sonnet 4.6 and GLM-5-turbo, over 840 implementations.',
            claimId: 'agent_specs-13',
            check: { statement: 'In a 2026 study with Claude Sonnet 4.6 and GLM-5-turbo, a citation on each line raised output determinism.', verdict: 'False' },
            badge: 'Claude Sonnet 4.6 and GLM-5-turbo, 2026',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Conventional engineering constraints stated in a task: what compliance did they reach, at the least?',
                min: 0, max: 100, low: 99, high: 99, unit: '%', claimId: 'agent_specs-127',
                reveal: '99 percent or more, in one 2026 preprint with 11 models not named.',
            },
            {
                question: 'A requirement citation on each generated line: what share of hallucinated code could automated detection catch?',
                min: 0, max: 100, low: 86.4, high: 88.0, unit: '%', claimId: 'agent_specs-13',
                reveal: '86.4 and 88.0 percent, against 0 percent without the citation, with Claude Sonnet 4.6 and GLM-5-turbo in 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your specification for a coding agent holds four rules: a constraint that runs against what the model usually does, a time bound for one function, a one-line summary of the architecture, and a requirement citation on each line. The team plans to squeeze the rules into compact headers in a stronger tone, to trust the tests as proof that the bound holds, and to skip the architecture document. It also expects the citations to make the output more repeatable. What do you do?',
        hook: true,
        options: [
            {
                text: 'Rewrite the constraint in stronger, more compact words, because how a constraint is encoded decides whether the agent obeys it.',
                claimId: 'agent_specs-127',
                feedback: 'The finding "Constraints that oppose the model\'s defaults against conventional ones" rules this out.',
            },
            {
                text: 'Take a green test suite as proof that the stated time bound is met.',
                claimId: 'agent_specs-128',
                feedback: 'The finding "A stated complexity bound against a passing test suite" rules this out.',
            },
            {
                text: 'Leave out the architecture document, because the agent conforms to the architecture as well without it.',
                claimId: 'agent_specs-109',
                feedback: 'The finding "An architecture document as an input against none" rules this out.',
            },
            {
                text: 'Require the citations, and count on them to make the output more deterministic.',
                claimId: 'agent_specs-13',
                feedback: 'The finding "A requirement citation on each line against no citation" rules this out.',
            },
            {
                text: 'Give the constraint that runs against the model defaults and the time bound a check of their own, hand over the architecture document, and keep the citations for verification, not repeatability.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what an agent does when the specification leaves a gap.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz798Lessons = [exports.genericAndSpecificQualityInstructions, exports.securityStartsWithAClearTask, exports.constraintsASpecCanCarry];
