"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz808Lessons = exports.whatSpecDrivenToolsDeliver = exports.whenTheSpecAndTheCodeDrift = exports.quiz797Lessons = exports.theRightDetailNotMoreDetail = exports.theShapeOfASpec = exports.whatAnIssueNeedsForAnAgent = void 0;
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
// ---- QUIZ-808: lessons 34 and 35, Spec-Driven Workflow. ----
exports.whenTheSpecAndTheCodeDrift = {
    id: 'when-the-spec-and-the-code-drift',
    area: 'agent_specs',
    title: 'When the spec and the code drift',
    claimIds: ['agent_specs-52', 'agent_specs-53', 'agent_specs-54'],
    headings: {
        idea: 'What Does an Old Spec Do?',
        show: 'What Drift Did to the Model',
        apply: 'Keeping the Spec Honest',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team wrote a careful specification six months ago, and the code moved on without it. Nobody deleted the old document, because some documentation surely beats none. The comments in the code tell the same old story, and the model reads all of it. This lesson looks at what a wrong or outdated document does to a model, and how well a model notices the drift, in studies from 2024 and 2026.',
    show: {
        illustrative: false,
        alt: 'Incorrect documentation greatly hindered a model\'s understanding of code, while incomplete or missing documentation had no significant effect, in a 2024 study that names no model. Outdated comments biased completions toward historical implementations, with output that looked plausible but failed where the implementation had changed, in one 2026 study that names no model. Documentation faults were detected at 67 to 94 percent, but detection fell by 21 to 43 points when only the implementation changed, with seven LLMs that the row does not name, in 2026.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-808. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A wrong document against a missing one', 'Incorrect documentation greatly hindered understanding, and missing documentation had no significant effect', '2024 study, models not named'],
                ['Outdated comments against the current implementation', 'Completions leaned toward the old design, and failed where the implementation had changed', 'One 2026 study, models not named'],
                ['A changed document against changed code', 'Faults in the document found at 67 to 94 percent, and 21 to 43 points less often when only the code changed', 'Seven models not named, 2026'],
            ],
            claimIds: ['agent_specs-52', 'agent_specs-53', 'agent_specs-54'],
        },
    },
    // QUIZ-808. From the reader's own case (keep the old document or not), to how drift pulls the output, to the limit of asking the model to spot the drift.
    findings: [
        {
            heading: 'A wrong document against a missing one',
            text: 'Is an old document better than no document? A wrong document hurts more than a missing one: incorrect documentation greatly hindered a model\'s understanding of code, while incomplete or missing documentation had no significant effect. A 2024 study found this, and the row names no model. The finding is consistent with a 2026 study where outdated comments misled generation rather than only degrading it. Both studies used code-understanding and completion tasks, not full agent runs.',
            claimId: 'agent_specs-52',
            check: { statement: 'In a 2024 study, models not named, missing documentation hurt code understanding more than incorrect documentation.', verdict: 'False' },
            badge: '2024 study, models not named',
        },
        {
            heading: 'Outdated comments against the current implementation',
            text: 'So what does the drift do to the code that the model writes? A specification that drifted from the code pulls generation toward the old design. Outdated comments biased completions toward historical implementations, and the output looked plausible overall but failed where the implementation had changed. One 2026 study found this, and the row names no model. The effect varied with signature length and task complexity, and the study tested comments, not full specification documents.',
            claimId: 'agent_specs-53',
            check: { statement: 'In one 2026 study, models not named, outdated comments biased completions toward historical implementations.', verdict: 'True' },
            badge: 'One 2026 study, models not named',
        },
        {
            heading: 'A changed document against changed code',
            text: 'Can you ask the model to catch the drift for you? Models notice drift far better when the document changes than when the code changes. Documentation faults were detected at 67 to 94 percent, but detection fell by 21 to 43 points when only the implementation changed and the documentation stayed intact. A 2026 study found this with seven LLMs that the row does not name, over 22,339 responses on 456 Java method bundles with injected faults.',
            claimId: 'agent_specs-54',
            check: { statement: 'In a 2026 study, seven models not named, detection fell when only the implementation changed.', verdict: 'True' },
            badge: 'Seven models not named, 2026',
            aside: {
                heading: 'How sure the model was',
                text: 'In the same study, the confidence of the model did not separate correct from incorrect judgments for six of the seven models. For those six models, a confident answer did not mark a correct one.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A fault injected into the documentation of a Java method: what share of those faults did the models detect?',
                min: 0, max: 100, low: 67, high: 94, unit: '%', claimId: 'agent_specs-54',
                reveal: '67 to 94 percent, with seven LLMs that the row does not name, in 2026.',
            },
            {
                question: 'Only the implementation changed, and the documentation stayed intact: by how many points did detection fall?',
                min: 0, max: 60, low: 21, high: 43, unit: ' points', claimId: 'agent_specs-54',
                reveal: '21 to 43 points, in the same 2026 study, models not named.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team hands a coding model a specification and code comments that were written before the last big change to the code. One colleague wants to keep the old document, because some documentation beats none. Another trusts output that looks plausible. A third wants the model to review the code and flag where the document no longer fits. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the old document as it is, because a wrong document still helps more than a missing one.',
                claimId: 'agent_specs-52',
                feedback: 'The finding "A wrong document against a missing one" rules this out.',
            },
            {
                text: 'Accept the output when it looks plausible, because outdated comments do not change what the model writes.',
                claimId: 'agent_specs-53',
                feedback: 'The finding "Outdated comments against the current implementation" rules this out.',
            },
            {
                text: 'Let the model flag the drift after each code change, and trust it when it finds none.',
                claimId: 'agent_specs-54',
                feedback: 'The finding "A changed document against changed code" rules this out.',
            },
            {
                text: 'Update or remove the parts of the specification and the comments that the code change made wrong, and check the output where the implementation changed.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what spec-driven tools deliver.',
        seeLessonId: 'what-spec-driven-tools-deliver',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatSpecDrivenToolsDeliver = {
    id: 'what-spec-driven-tools-deliver',
    area: 'agent_specs',
    title: 'What spec-driven tools deliver',
    claimIds: ['agent_specs-57', 'agent_specs-12', 'agent_specs-11'],
    headings: {
        idea: 'Is a Spec-Driven Tool Worth It?',
        show: 'What the Tools Showed',
        apply: 'Adopting a Spec-Driven Tool',
        close: 'Boss fight',
    },
    idea: 'Suppose that a new spec-driven tool lands in your feed, with a pipeline that goes from specify to plan to tasks to implement. The demo looks great, as demos tend to. Your team asks three plain questions: does anyone use this, does a good spec pay off, and do the extra steps make the code better? This lesson looks at what studies from 2026 found on each one.',
    show: {
        illustrative: false,
        alt: 'Spec-driven development went from almost nothing before 2025 to spec files in tens of thousands of public repositories within about a year, and the specifications were more often drafted by an AI tool and then curated than written by hand, in a 2026 census of public repositories. Repositories in the top third of specification quality spent 11.8 percent of their commits on bug fixes, against 20.4 percent in the bottom third, in a 2026 correlational study of 114 repositories. Adding read-only repository probing to each phase of a spec-driven pipeline gave a small gain of 0.15 on a 1 to 5 judged quality score, in a 2026 study that names no model.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-808. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Spec files before 2025 against a year later', 'From almost nothing to tens of thousands of public repositories, more often drafted by an AI tool and then curated than written by hand', '2026 census, public repositories, models not named'],
                ['The top third of specification quality against the bottom third', '11.8 percent of commits on bug fixes, against 20.4 percent, a correlation only', '114 repositories, 2026, correlational, models not named'],
                ['A pipeline with repository probing against one without', '0.15 more on a 1 to 5 judged quality score, 3.0 percent of the scale', 'One 2026 study, 128 runs, model not named'],
            ],
            claimIds: ['agent_specs-57', 'agent_specs-12', 'agent_specs-11'],
        },
    },
    // QUIZ-808. From the reader's own case (is this practice in use), to what a better specification goes with, to the small gain of an extra pipeline step.
    findings: [
        {
            heading: 'Spec files before 2025 against a year later',
            text: 'Is spec-driven work a niche, or do real projects use it? Spec-driven development went from almost nothing before 2025 to spec files in tens of thousands of public repositories within about a year. The specifications are more often drafted by an AI tool and then curated than written by hand. A 2026 census of 470,795 spec files in 73,030 GitHub repositories, attributed to 17 named tools, plus 98,574 Kiro files in 12,910 repositories, found this. It covers public repositories only, and the row names tools, not models.',
            claimId: 'agent_specs-57',
            check: { statement: 'In a 2026 census of public repositories, most spec files were written by hand.', verdict: 'False' },
            badge: '2026 census, public repositories, models not named',
        },
        {
            heading: 'The top third of specification quality against the bottom third',
            text: 'Does a better specification go with fewer bugs? Repositories in the top third of specification quality spent 11.8 percent of their commits on bug fixes, against 20.4 percent in the bottom third. A 2026 study of 114 open-source spec-driven repositories, scored against ISO/IEC/IEEE 29148, found this, and the row names no model. It is correlational: the top third also had a median of four times as many contributors. So the study does not show that the better specification caused the fewer bug fixes.',
            claimId: 'agent_specs-12',
            check: { statement: 'In a 2026 study of 114 repositories, better specifications were shown to cause fewer bug-fix commits.', verdict: 'False' },
            badge: '114 repositories, 2026, correlational, models not named',
            aside: {
                heading: 'A second correlation',
                text: 'A 2026 practice report found r=0.61 between specification use and adherence to architectural practices. The causality is unclear there too.',
            },
        },
        {
            heading: 'A pipeline with repository probing against one without',
            text: 'Do the extra steps of a pipeline make the code better? Adding read-only repository probing to each phase of a spec-driven pipeline, specify, plan, tasks and implement, gave a small gain. That gain was 0.15 on a 1 to 5 judged quality score, 3.0 percent of the scale. A 2026 study found this over 128 runs on 32 features in five repositories, plus a 1.7 point gain on SWE-bench Lite. The abstract does not name the model, and an LLM judge scored the quality.',
            claimId: 'agent_specs-11',
            check: { statement: 'In a 2026 study, model not named, repository probing in each phase gave a small quality gain.', verdict: 'True' },
            badge: 'One 2026 study, 128 runs, model not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'The top third of spec-driven repositories by specification quality: what share of their commits went to bug fixes?',
                min: 0, max: 50, low: 11.8, high: 11.8, unit: '%', claimId: 'agent_specs-12',
                reveal: '11.8 percent, against 20.4 percent in the bottom third, in a 2026 correlational study.',
            },
            {
                question: 'Read-only repository probing added to each phase of a spec-driven pipeline: how much did it add on a 1 to 5 judged quality score?',
                min: 0, max: 2, low: 0.15, high: 0.15, unit: ' points', claimId: 'agent_specs-11',
                reveal: '0.15 points, 3.0 percent of the scale, in a 2026 study that names no model.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team looks at a spec-driven tool. One colleague says to wait, because hardly anyone uses spec files yet. Another promises that better specifications will halve the bug-fix commits. A third wants to add repository probing to every phase and expects a large jump in code quality. What do you do?',
        hook: true,
        options: [
            {
                text: 'Wait, because almost no public projects use spec files yet.',
                claimId: 'agent_specs-57',
                feedback: 'The finding "Spec files before 2025 against a year later" rules this out.',
            },
            {
                text: 'Promise fewer bug-fix commits, because better specifications were shown to cause them to drop.',
                claimId: 'agent_specs-12',
                feedback: 'The finding "The top third of specification quality against the bottom third" rules this out.',
            },
            {
                text: 'Add repository probing to every phase, and expect a large jump in the quality of the code.',
                claimId: 'agent_specs-11',
                feedback: 'The finding "A pipeline with repository probing against one without" rules this out.',
            },
            {
                text: 'Try the tool on a few features, curate each drafted specification, and measure your own bug-fix share before you expect a gain.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how experienced developers use specifications in their daily work.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz808Lessons = [exports.whenTheSpecAndTheCodeDrift, exports.whatSpecDrivenToolsDeliver];
