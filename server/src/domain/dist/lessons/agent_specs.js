"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz800Lessons = exports.fromQuestionsToARequirementsDocument = exports.whichQuestionsToAsk = exports.whenAskingPaysOff = exports.quiz797Lessons = exports.theRightDetailNotMoreDetail = exports.theShapeOfASpec = exports.whatAnIssueNeedsForAnAgent = void 0;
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
// ---- QUIZ-800: lessons 10 to 12, Gaps & Clarification. ----
exports.whenAskingPaysOff = {
    id: 'when-asking-pays-off',
    area: 'agent_specs',
    title: 'When asking pays off',
    claimIds: ['agent_specs-17', 'agent_specs-18', 'agent_specs-93'],
    headings: {
        idea: 'Should the Agent Stop and Ask?',
        show: 'What Each Way of Asking Did',
        apply: 'Letting the Agent Ask',
        close: 'Boss fight',
    },
    idea: 'Suppose that your coding agent gets a vague ticket. It can stop and ask you, or it can guess and get on with it. Asking sounds like the polite choice, but an agent that asks about everything is the colleague who messages you every five minutes. This lesson looks at when the chance to ask pays off, and at what helps an agent decide to ask, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'When an agent can obtain the missing information from the user, its performance on underspecified tasks rises by up to 74 percent over the non-interactive setting, in four studies from 2024 to 2026 that name a model only for the GPT-4 figures. Permissive instructions make agents over-ask on clear tasks, and conservative instructions make them silently default on ambiguous ones, in 2026 studies, and the row does not name the models. Separating ambiguity detection from action improves the decision to ask, in two 2026 studies, and both F1 gains came from one study on web and household tasks, not code.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-800. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Access to the user against the non-interactive setting', 'Performance on underspecified tasks rose by up to 74 percent', 'Four studies, 2024 to 2026, models mostly unnamed'],
                ['Permissive instructions to ask against conservative ones', 'Over-asking on clear tasks, or a silent default on ambiguous ones', '2026 studies, models not named'],
                ['A separate ambiguity check against one combined decision', 'Questions saved for complex issues, and clarification F1 up 73 and 36 percent on tasks that were not code', 'Two 2026 studies, models named for one'],
            ],
            claimIds: ['agent_specs-17', 'agent_specs-18', 'agent_specs-93'],
        },
    },
    // QUIZ-800. From the reader's own case (can the agent ask at all), to the instruction that tells it when, to the fix for that decision.
    findings: [
        {
            heading: 'Access to the user against the non-interactive setting',
            text: 'Does it help at all when the agent can ask you? When an agent can obtain the missing information from the user, its performance on underspecified tasks rises substantially, by up to 74 percent over the non-interactive setting. Four independent studies from 2024 to 2026 found this, on tasks that include SWE issues, data science and MBPP, and the row names a model only for its GPT-4 figures. As models grow more capable, the relative gain from interaction shrinks, and a 2025 study found that models rarely recover if they do not engage within the first turns.',
            claimId: 'agent_specs-17',
            check: { statement: 'In four studies from 2024 to 2026, agents that could get missing information from the user did worse.', verdict: 'False' },
            badge: 'Four studies, 2024 to 2026, models mostly unnamed',
            aside: {
                heading: 'The GPT-4 figures',
                text: 'On MBPP in 2024, GPT-4 rose from 70.96 to 80.80 percent when it could clarify. The journal version of ClarifyGPT reports GPT-4 rising from 62.43 to 69.60 percent across five benchmarks, also in 2024.',
            },
        },
        {
            heading: 'Permissive instructions to ask against conservative ones',
            text: 'So can you just tell the agent to ask whenever it is unsure? Agents cannot reliably judge when to ask: permissive instructions make them over-ask on clear tasks, and conservative instructions make them silently default on ambiguous ones. Studies from 2026 found this with five agents on 112 data-science tasks, and with frontier models on SWE and text-to-SQL blockers. In a 2026 collaborative task, models showed both over-clarification and question-averse guessing, and prompting alone left 2026 instruction-tuned models asking on every query or asking vague questions. The row does not name the models.',
            claimId: 'agent_specs-18',
            check: { statement: 'In 2026 studies, models not named, permissive instructions made agents over-ask on tasks that were already clear.', verdict: 'True' },
            badge: '2026 studies, models not named',
        },
        {
            heading: 'A separate ambiguity check against one combined decision',
            text: 'What helps the agent make that call, then? Separating the question of whether the request is ambiguous from the question of how to act improves the decision to ask. A 2026 scaffold that decoupled under-specification detection from execution saved its questions for complex SWE-bench issues and conserved them on simple ones, and the row names no model for it. A 2026 prompt-based split of request uncertainty from action confidence raised clarification F1 by 73 and 36 percent over two baselines on ALFWorld, averaged over GPT-5.1, DeepSeek-v3.2-exp, GLM-4.7, Qwen3.5-35B and GPT-OSS-120B. Those were web and household tasks, not code.',
            claimId: 'agent_specs-93',
            check: { statement: 'In a 2026 study on ALFWorld, splitting request uncertainty from action confidence lowered clarification F1.', verdict: 'False' },
            badge: 'Two 2026 studies, models named for one',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'An agent that can get the missing information from the user, against the non-interactive setting: by up to how much did its performance on underspecified tasks rise?',
                min: 0, max: 150, low: 74, high: 74, unit: '%', claimId: 'agent_specs-17',
                reveal: 'Up to 74 percent, in four studies from 2024 to 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team hands vague tickets to a coding agent and argues about questions. One colleague wants the agent to run with no questions, so that nobody gets interrupted. Another wants one line in the prompt that says "ask whenever you are unsure", and trusts the agent to judge. A third wants the agent to decide in one step whether the ticket is ambiguous and what to do next. What do you do?',
        hook: true,
        options: [
            {
                text: 'Run the agent with no questions, because the chance to ask adds little on underspecified tasks.',
                claimId: 'agent_specs-17',
                feedback: 'The finding "Access to the user against the non-interactive setting" rules this out.',
            },
            {
                text: 'Add the line "ask whenever you are unsure", and trust the agent to judge when a question is needed.',
                claimId: 'agent_specs-18',
                feedback: 'The finding "Permissive instructions to ask against conservative ones" rules this out.',
            },
            {
                text: 'Let the agent judge the ambiguity and its next action in one step, because a separate check adds nothing.',
                claimId: 'agent_specs-93',
                feedback: 'The finding "A separate ambiguity check against one combined decision" rules this out.',
            },
            {
                text: 'Let the agent reach you early in the run, and give it a separate check for ambiguity before it acts, so that it saves its questions for the unclear tickets.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover which questions an agent asks, or how many.',
        seeLessonId: 'which-questions-to-ask',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whichQuestionsToAsk = {
    id: 'which-questions-to-ask',
    area: 'agent_specs',
    title: 'Which questions to ask',
    claimIds: ['agent_specs-86', 'agent_specs-19', 'agent_specs-87'],
    headings: {
        idea: 'Which Questions Earn Your Time?',
        show: 'What Each Choice of Question Did',
        apply: 'Choosing the Questions',
        close: 'Boss fight',
    },
    idea: 'Suppose that your agent now asks before it acts, and it sends you a list of fourteen questions. Half of them ask what the code already says, such as the name of the test runner. You answer every one, because each looked reasonable, and your lunch goes cold. This lesson looks at which questions are worth asking, and how many, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'The clarifying questions worth asking are task-level questions whose answers change the program behavior, and questions about details in the codebase add little, in 2025 and 2026 studies that name no model version. An 8B clarification module trained on which information predicts success matched the GPT-5 resolution rate on underspecified issues with 41 percent fewer questions, in one 2026 study with simulated users. More clarifying questions give diminishing returns, in studies from 2023 to 2026, only one of them on code. Targeted selection matched or beat broad asking with 1.5 to 2.7 times fewer questions, with tool-calling agents in 2025 whose models the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-800. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Task-level questions against questions the codebase answers', 'Questions whose answers change the behavior are worth asking, and the rest add little', '2025 and 2026 studies, model versions not named'],
                ['Information that predicts success against every missing detail', 'An 8B module matched GPT-5 with 41 percent fewer questions', 'One study, 2026, an 8B module against GPT-5'],
                ['Targeted questions against broad asking', 'Diminishing returns, and equal or better results with 1.5 to 2.7 times fewer questions for tool-calling agents in 2025', '2023 to 2026, only one study on code'],
            ],
            claimIds: ['agent_specs-86', 'agent_specs-19', 'agent_specs-87'],
        },
    },
    // QUIZ-800. From the reader's own case (what kind of question), to which gaps matter, to how many questions to ask.
    findings: [
        {
            heading: 'Task-level questions against questions the codebase answers',
            text: 'Which kind of question earns your time? The clarifying questions worth asking are task-level questions whose answers change the program\'s behavior, and questions about details the agent can recover from the codebase add little. The Ambig-SWE study drew this conclusion from 2025 proprietary and open models. A 2026 method, CONTRA, kept only questions whose two plausible answers gave programs with different behavior, and it beat the best baseline by 13.88 F1 points with all four coding agents. It also beat Claude Code and OpenHands on clarification recall and F1, and the row names no model version.',
            claimId: 'agent_specs-86',
            check: { statement: 'In a 2026 study, keeping only questions whose answers changed program behavior did worse than the best baseline.', verdict: 'False' },
            badge: '2025 and 2026 studies, model versions not named',
        },
        {
            heading: 'Information that predicts success against every missing detail',
            text: 'Is every gap worth a question, then? Not all missing information matters equally. An 8B clarification module trained on which information predicts success matched GPT-5\'s resolution rate on underspecified issues while asking 41 percent fewer questions. One 2026 study with simulated users found this. Task relevance and what a user can realistically answer were the two properties that mattered.',
            claimId: 'agent_specs-19',
            check: { statement: 'In one 2026 study, the two properties that mattered were task relevance and what a user can answer.', verdict: 'True' },
            badge: 'One study, 2026, an 8B module against GPT-5',
        },
        {
            heading: 'Targeted questions against broad asking',
            text: 'So is more asking always better? More clarifying questions give diminishing returns, and untuned agents ask inefficiently: targeted selection matched or beat broad asking with 1.5 to 2.7 times fewer questions. That figure comes from tool-calling agents in 2025, with 7 to 39 percent more coverage, and the row does not name their models. The only code study, with Qwen2.5-Coder-7B on HumanEvalComm in 2026, found that a budget-constrained policy got higher accuracy at a lower clarification rate, on a log-shaped frontier.',
            claimId: 'agent_specs-87',
            check: { statement: 'In a 2025 study of tool-calling agents, targeted selection needed more questions than broad asking.', verdict: 'False' },
            badge: '2023 to 2026, only one study on code',
            aside: {
                heading: 'The studies that were not code',
                text: 'On tau-Bench in 2026, targeted asking gave plus 3.7 percent success for 0.3 extra steps. On NLP tasks in 2023, clarifying the best-chosen 10 percent doubled the gain of a random choice.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'An 8B module trained on which information predicts success, against GPT-5 at the same resolution rate: how many fewer questions did it ask?',
                min: 0, max: 100, low: 41, high: 41, unit: '%', claimId: 'agent_specs-19',
                reveal: '41 percent fewer questions, in one 2026 study with simulated users.',
            },
            {
                question: 'Targeted selection against broad asking, at equal or better results: how many times fewer questions did it need?',
                min: 1, max: 5, low: 1.5, high: 2.7, unit: ' times', claimId: 'agent_specs-87',
                reveal: '1.5 to 2.7 times fewer, with tool-calling agents in 2025, models not named.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your agent asks before it acts, and a colleague tunes what it asks. The plan is to let it ask about anything that the ticket leaves out, including what the codebase already shows, to treat every missing detail as equal, and to let it ask as many questions as it likes. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let it ask about details in the codebase too, because an answer from you beats its own reading of the code.',
                claimId: 'agent_specs-86',
                feedback: 'The finding "Task-level questions against questions the codebase answers" rules this out.',
            },
            {
                text: 'Treat every missing detail as equal, and ask about each one.',
                claimId: 'agent_specs-19',
                feedback: 'The finding "Information that predicts success against every missing detail" rules this out.',
            },
            {
                text: 'Let it ask as many questions as it likes, because each extra question adds as much as the first.',
                claimId: 'agent_specs-87',
                feedback: 'The finding "Targeted questions against broad asking" rules this out.',
            },
            {
                text: 'Let it ask a few targeted questions about behavior that you can answer, and leave it to read the codebase for the rest.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what the answers produce in a requirements document.',
        seeLessonId: 'from-questions-to-a-requirements-document',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.fromQuestionsToARequirementsDocument = {
    id: 'from-questions-to-a-requirements-document',
    area: 'agent_specs',
    title: 'From questions to a requirements document',
    claimIds: ['agent_specs-91', 'agent_specs-90', 'agent_specs-88'],
    headings: {
        idea: 'Do Good Questions Make a Good Document?',
        show: 'Which Setup Did Better',
        apply: 'Closing the Gaps',
        close: 'Boss fight',
    },
    idea: 'Suppose that your agent asks good questions, writes the answers up as a requirements document, and then builds from it. The team also buys a coding-agent harness to run the step, on the theory that a better tool asks better questions. Good questions make a good document, surely, in the same way that good ingredients make a good dinner. This lesson looks at what the questions produce, and at what to do before the run, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'Stronger clarification effectiveness did not translate into higher requirements document quality, in one 2026 benchmark with six models that the row does not name. Coding-agent harnesses did not improve the requirement document over their base models, in the same 2026 benchmark. A checklist-completed prompt scored 7.50 of 8 against 6.67 for a clarifying-question prompt and used fewer tokens, with ChatGPT, Claude and Grok in a small 2026 study.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two setups on one measure. Did the first one do better?',
            bins: ['The first one did better', 'The first one did not win out'],
            // QUIZ-800. The recap after the findings, one card for each finding, in their order. Two rows state "no better", so they take "did not win out" (QUIZ-760-2).
            cards: [
                { label: 'Document quality: stronger clarification, against weaker clarification', bin: 1, result: 'Stronger clarification did not translate into higher document quality, in one 2026 benchmark with six models not named.' },
                { label: 'The requirement document: a coding-agent harness, against its base model', bin: 1, result: 'Harnesses did not improve the requirement document over their base models, in the same 2026 benchmark.' },
                { label: 'Rubric score: a checklist-completed prompt, against a clarifying-question prompt', bin: 0, result: 'The checklist scored 7.50 of 8 against 6.67 and used fewer tokens, with ChatGPT, Claude and Grok in a small 2026 study.' },
            ],
        },
    },
    // QUIZ-800. From the reader's own case (good questions, so a good document), to the tool that asks them, to the step before the run that did better.
    findings: [
        {
            heading: 'Better questions against a better requirements document',
            text: 'Do better questions give you a better document? Asking better questions does not guarantee a better requirements document. Stronger clarification effectiveness did not translate into higher document quality, and results varied with the user\'s persona. One 2026 benchmark found this with six LLMs that the row does not name, and with LLM-based user simulators whose personas came from real conversations.',
            claimId: 'agent_specs-91',
            check: { statement: 'In one 2026 study, models not named, stronger clarification always gave a better requirements document.', verdict: 'False' },
            badge: 'One study, 2026, six models not named',
        },
        {
            heading: 'A coding-agent harness against its base model',
            text: 'Does a coding-agent harness do the clarifying better? A coding-agent harness adds little to requirement clarification over its base model. On 341 repository-level tasks with simulated users, the same 2026 benchmark with six LLMs found that harnesses did not improve the requirement document over the base LLMs. A second 2026 study found that CONTRA, with the same LLM, beat Claude Code and OpenHands on clarification recall and F1. The row names the tools, but not the models.',
            claimId: 'agent_specs-90',
            check: { statement: 'In a 2026 benchmark, models not named, harnesses clearly improved the requirement document over their base models.', verdict: 'False' },
            badge: 'Two 2026 studies, models not named',
        },
        {
            heading: 'A checklist-completed prompt against clarifying questions',
            text: 'So what does work, before the run? Closing the gaps before the run beats leaving the model to ask. A checklist-completed prompt scored 7.50 of 8, against 6.67 for a clarifying-question prompt and 5.67 for the raw prompt, and it used fewer tokens, with ChatGPT, Claude and Grok on four task types including coding in 2026. A second 2026 study, on 100 deliberately ambiguous prompts in security-critical domains, found that gating generation on completeness cut critical omissions against adaptive clarification without a gate, and it does not name the model. Both are small studies.',
            claimId: 'agent_specs-88',
            check: { statement: 'In a small 2026 study, a checklist-completed prompt outscored a clarifying-question prompt and used fewer tokens.', verdict: 'True' },
            badge: 'Two small 2026 studies, model versions not named',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team plans the clarification step for a coding agent. It wants to judge the step by the quality of the questions, to buy a coding-agent harness to ask them, and to let the model ask its questions during the run instead of completing the prompt first. What do you do?',
        hook: true,
        options: [
            {
                text: 'Judge the step by its questions, because better questions guarantee a better requirements document.',
                claimId: 'agent_specs-91',
                feedback: 'The finding "Better questions against a better requirements document" rules this out.',
            },
            {
                text: 'Buy the coding-agent harness, because it clarifies requirements far better than its base model.',
                claimId: 'agent_specs-90',
                feedback: 'The finding "A coding-agent harness against its base model" rules this out.',
            },
            {
                text: 'Leave the gaps for the model to ask about during the run, because asking beats a checklist.',
                claimId: 'agent_specs-88',
                feedback: 'The finding "A checklist-completed prompt against clarifying questions" rules this out.',
            },
            {
                text: 'Complete the prompt against a checklist before the run, and judge the requirements document itself, not the questions behind it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to plan the work before the code.',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz800Lessons = [exports.whenAskingPaysOff, exports.whichQuestionsToAsk, exports.fromQuestionsToARequirementsDocument];
