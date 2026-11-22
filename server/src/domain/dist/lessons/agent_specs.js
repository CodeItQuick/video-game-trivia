"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz808Lessons = exports.whatSpecDrivenToolsDeliver = exports.whenTheSpecAndTheCodeDrift = exports.quiz807Lessons = exports.oneSpecTwoAgents = exports.theModelBehindTheSpec = exports.specFirstMovesTheEffort = exports.quiz806Lessons = exports.howExperiencedDevelopersUseSpecs = exports.fromRequirementsToFormalLogic = exports.elicitingRequirementsWithAModel = exports.quiz805Lessons = exports.draftingRequirementsWithAModel = exports.checkingUserStories = exports.reviewingARequirementsDocument = exports.quiz804Lessons = exports.aModelWritingItsOwnSpec = exports.gherkinScenariosAsAcceptanceCriteria = exports.formalContractsInTheSpec = exports.quiz803Lessons = exports.testsAsTheSpecification = exports.theRegressionSuiteAsDone = exports.tellingTheAgentToWriteTests = exports.quiz802Lessons = exports.testsWrittenApartFromTheCode = exports.planningAWholeRepository = exports.fixedPlansAndPlansThatAdapt = exports.quiz801Lessons = exports.aBadPlanIsWorseThanNone = exports.aPlanTheAgentDoesNotFollow = exports.planningBeforeTheCode = exports.quiz800Lessons = exports.fromQuestionsToARequirementsDocument = exports.whichQuestionsToAsk = exports.whenAskingPaysOff = exports.quiz799Lessons = exports.consistentOutputIsNotAClearTask = exports.aGapBecomesASilentGuess = exports.agentsRarelyAsk = exports.quiz798Lessons = exports.constraintsASpecCanCarry = exports.securityStartsWithAClearTask = exports.genericAndSpecificQualityInstructions = exports.quiz797Lessons = exports.theRightDetailNotMoreDetail = exports.theShapeOfASpec = exports.whatAnIssueNeedsForAnAgent = void 0;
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
        seeLessonId: 'agents-rarely-ask',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz798Lessons = [exports.genericAndSpecificQualityInstructions, exports.securityStartsWithAClearTask, exports.constraintsASpecCanCarry];
// ---- QUIZ-799: lessons 7 to 9, Gaps & Clarification. ----
exports.agentsRarelyAsk = {
    id: 'agents-rarely-ask',
    area: 'agent_specs',
    title: 'Agents rarely ask',
    claimIds: ['agent_specs-15', 'agent_specs-14', 'agent_specs-20', 'agent_specs-21'],
    headings: {
        idea: 'Will the Agent Ask?',
        show: 'What Each Study Found About Asking',
        apply: 'Handing Over an Unclear Task',
        close: 'Boss fight',
    },
    idea: 'Suppose that you hand a coding agent a ticket with a hole in it, such as a function name and no word on what to return for an empty list. You assume that a good agent notices the hole and asks before it writes a line. After all, a good colleague would. This lesson looks at how often coding models and agents ask when a task is unclear, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Given an inconsistent, ambiguous or incomplete problem description, code models of 2024, ChatGPT 3.5 among them, wrote code instead of asking in more than 60 percent of responses, and Pass@1 fell by 35 to 52 percent. Coding agents struggle to tell a well-specified task from an underspecified one, and recover only a fraction of their full-information performance when they must decide whether to ask, in four studies from 2025 and 2026 whose models the row mostly does not name. Strong code generation does not carry over to requirement clarification, and more reasoning effort gives only marginal gains in spotting ambiguity, in two 2026 sources that name only GPT-5-Coder.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-799. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Asking a question against writing code on an unclear problem', 'Code instead of a question in more than 60 percent of responses, and Pass@1 down by 35 to 52 percent', '2024 code models, ChatGPT 3.5 among them'],
                ['Telling a well-specified task from an underspecified one', 'Agents struggled to tell them apart, and recovered only a fraction of their full-information performance', 'Four studies, 2025 to 2026, models mostly unnamed'],
                ['A strong coder against a strong clarifier', 'Coding skill did not carry over to clarification, and more reasoning effort gave only marginal gains', 'Two 2026 sources, only GPT-5-Coder named'],
            ],
            claimIds: ['agent_specs-15', 'agent_specs-14', 'agent_specs-20'],
        },
    },
    // QUIZ-799. From the reader's own case (the unclear ticket), to whether the agent can tell that it is unclear, to whether a stronger model fixes it.
    findings: [
        {
            heading: 'Asking a question against writing code on an unclear problem',
            text: 'What does a code model do with a problem description that is ambiguous, inconsistent or incomplete? Code models wrote code instead of asking in more than 60 percent of responses, and Pass@1 fell by 35 to 52 percent. Code LLMs of 2024, ChatGPT 3.5 among them, did this on modified HumanEval problems, and the row names no other model. An agent built to ask recovered 8 points of Pass@1.',
            claimId: 'agent_specs-15',
            check: { statement: 'In 2024 tests, code models asked a question in most responses to an unclear problem.', verdict: 'False' },
            badge: '2024 code models, ChatGPT 3.5 among them',
        },
        {
            heading: 'Telling a well-specified task from an underspecified one',
            text: 'So can an agent at least tell when a task needs a question? Coding agents struggle to tell a well-specified task from an underspecified one, and they recover only a fraction of their full-information performance when they must decide whether to ask. Four independent studies from 2025 and 2026 found this, with proprietary, open and frontier models. In 2026, models recognized ambiguity when asked to judge it but rarely acted on it. A separate 2026 study of eleven agents found that strong coders lacked clarification skill, and it names GPT-5-Coder, the only model that the row names.',
            claimId: 'agent_specs-14',
            check: { statement: 'In four 2025 and 2026 studies, coding agents reliably told well-specified tasks from underspecified ones.', verdict: 'False' },
            badge: 'Four studies, 2025 to 2026, models mostly unnamed',
            withMyth: true,
        },
        {
            heading: 'A strong coder against a strong clarifier',
            text: 'Then surely a stronger coding model, or more reasoning effort, closes the gap? Strong code generation does not carry over to requirement clarification, and more reasoning effort gives only marginal gains in spotting ambiguity. Six 2026 models on an interactive benchmark built from real programming tasks showed this, and clarification fell sharply as the number of ambiguities per task rose. A second 2026 source, ClarEval, found across eleven agents that models like GPT-5-Coder excel at coding and lack clarification strategy. The row names no other model.',
            claimId: 'agent_specs-20',
            check: { statement: 'In 2026 studies, more reasoning effort gave models large gains in spotting ambiguity.', verdict: 'False' },
            badge: 'Two 2026 sources, only GPT-5-Coder named',
        },
    ],
    myth: {
        claimId: 'agent_specs-21',
        heading: 'The myth of the agent that asks',
        text: 'The belief goes like this: a capable coding agent will ask when the task is unclear. We searched the research for this belief and found it contradicted. Code models of 2024 wrote code in over 60 percent of ambiguous cases, and 2025 and 2026 agents could not separate clear from underspecified tasks. In 2026, models that recognized ambiguity still answered directly, and retrieved context made them answer directly even more often.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Writing code against asking, on an unclear problem: code models wrote code in more than what share of responses?',
                min: 0, max: 100, low: 60, high: 60, unit: '%', claimId: 'agent_specs-15',
                reveal: 'More than 60 percent, for 2024 code models with ChatGPT 3.5 among them. The row names no other model.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team hands coding tickets to an agent, and many tickets leave a case open. One colleague says that this is fine, because the agent stops and asks when it hits a gap. Another says that the agent can judge for itself which tickets are clear enough. A third wants the strongest coding model at its highest reasoning effort, so that it spots every gap. What do you do?',
        hook: true,
        options: [
            {
                text: 'Hand over the open tickets as they are, because the agent stops and asks when something is missing.',
                claimId: 'agent_specs-15',
                feedback: 'The finding "Asking a question against writing code on an unclear problem" rules this out.',
            },
            {
                text: 'Let the agent decide for itself whether each ticket is clear enough to start.',
                claimId: 'agent_specs-14',
                feedback: 'The finding "Telling a well-specified task from an underspecified one" rules this out.',
            },
            {
                text: 'Move to the strongest coding model and raise its reasoning effort, so that it spots the gaps.',
                claimId: 'agent_specs-20',
                feedback: 'The finding "A strong coder against a strong clarifier" rules this out.',
            },
            {
                text: 'Find and close the open cases in each ticket before the run, and do not count on the agent to ask.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what an agent does with a gap once it starts to work.',
        seeLessonId: 'a-gap-becomes-a-silent-guess',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aGapBecomesASilentGuess = {
    id: 'a-gap-becomes-a-silent-guess',
    area: 'agent_specs',
    title: 'A gap becomes a silent guess',
    claimIds: ['agent_specs-16', 'agent_specs-89', 'agent_specs-92', 'agent_specs-22'],
    headings: {
        idea: 'Does a Gap Fail Loudly?',
        show: 'What Each Gap Did',
        apply: 'Closing the Gap',
        close: 'Boss fight',
    },
    idea: 'Suppose that you tell an agent to clean up the old deployments, and you never say which ones. You expect one of two things: it asks, or it hits a wall and the run fails where you can see it. A loud failure is annoying, but at least it is honest. This lesson looks at what agents and models do with a gap in the request instead, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Underspecification makes agents guess rather than fail: 55.8 to 67.8 percent of runs on underspecified DevOps instructions crossed at least one action boundary, in a 2026 study of Claude Code, Codex and OpenCode that does not name the models. On real repository requests, recovering the requirements that the request leaves implicit was the main point of failure in 24.5 to 46.0 percent of agent runs, on one 2026 benchmark with six backends, among them Claude-Sonnet-5 and GPT-5.6-Terra. Unclear requirements, more than weak reasoning, are behind most bad reasoning in failed generated code, in two 2025 studies, one with DeepSeek-v3.2-Speciale.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-799. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['An unclear DevOps instruction against a clear target', '55.8 to 67.8 percent of runs crossed at least one action boundary, and an unclear target degraded action quality sharply', '2026, Claude Code, Codex, OpenCode, models not named'],
                ['Implicit requirements against the rest of a real repository request', 'The main point of failure, in 24.5 to 46.0 percent of agent runs', 'One 2026 benchmark, Claude-Sonnet-5, GPT-5.6-Terra and others'],
                ['Unclear requirements against weak reasoning in failed code', 'External factors, mainly unclear requirements and missing context, caused 53.60 percent of low-quality reasoning, and internal factors 40.10 percent', 'Two 2025 studies, DeepSeek-v3.2-Speciale, others not named'],
            ],
            claimIds: ['agent_specs-16', 'agent_specs-89', 'agent_specs-92'],
        },
    },
    // QUIZ-799. From the reader's own case (an instruction with an unclear target), to real repository requests, to the cause behind failed code.
    findings: [
        {
            heading: 'An unclear DevOps instruction against a clear target',
            text: 'What does an agent do with an instruction that leaves the target unclear? Underspecification makes agents guess rather than fail: 55.8 to 67.8 percent of runs on underspecified DevOps instructions crossed at least one action boundary, and an unclear target degraded action quality sharply. A 2026 study found this with Claude Code, Codex and OpenCode in five configurations, over 2,208 prompt variants. The row names the tools, not the models behind them.',
            claimId: 'agent_specs-16',
            check: { statement: 'In a 2026 study, most runs on underspecified DevOps instructions stopped before they crossed an action boundary.', verdict: 'False' },
            badge: '2026, Claude Code, Codex, OpenCode, models not named',
            withMyth: true,
        },
        {
            heading: 'Implicit requirements against the rest of a real repository request',
            text: 'What about requests on a real repository, which leave some requirements unstated? On those requests, the main point of failure is recovering the requirements that the request leaves implicit: it accounted for 24.5 to 46.0 percent of agent runs. A 2026 benchmark of 163 tasks found this with Claude Code, Codex and OpenCode on six backends, among them Claude-Sonnet-5 and GPT-5.6-Terra, and the row names no other backend. The average resolved rate was 31.5 percent, on one benchmark.',
            claimId: 'agent_specs-89',
            check: { statement: 'In a 2026 benchmark, missed implicit requirements accounted for under 5 percent of agent runs.', verdict: 'False' },
            badge: 'One 2026 benchmark, Claude-Sonnet-5, GPT-5.6-Terra and others',
        },
        {
            heading: 'Unclear requirements against weak reasoning in failed code',
            text: 'When generated code fails, is the reasoning the weak link? Unclear requirements, more than weak reasoning, are behind most bad reasoning in failed generated code. In a 2025 study of 1,023 failed samples, external factors, mainly unclear requirements and missing context, caused 53.60 percent of the low-quality reasoning, and internal factors caused 40.10 percent, with models that the row does not name. A second 2025 study, of RTL code with DeepSeek-v3.2-Speciale, found that most errors came from missing domain knowledge and ambiguous design descriptions, not reasoning.',
            claimId: 'agent_specs-92',
            check: { statement: 'In a 2025 study of failed samples, internal factors caused most of the low-quality reasoning.', verdict: 'False' },
            badge: 'Two 2025 studies, DeepSeek-v3.2-Speciale, others not named',
        },
    ],
    myth: {
        claimId: 'agent_specs-22',
        heading: 'The myth of the gap that fails loudly',
        text: 'The belief goes like this: a gap in the specification shows up as a visible error, so a run that completes cleanly met the intent. We searched the research for this belief and found it contradicted. In 2026, agents on underspecified DevOps and data-science tasks made silent, plausible commitments and produced clean, executable work on the wrong target. Silent semantic failure was most of the failing runs of GPT-5 and Llama 4 on SWE-bench Verified in 2026, with a plausible patch submitted on every run.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Underspecified DevOps instructions against clear ones: what share of runs crossed at least one action boundary?',
                min: 0, max: 100, low: 55.8, high: 67.8, unit: '%', claimId: 'agent_specs-16',
                reveal: '55.8 to 67.8 percent of runs, in a 2026 study of Claude Code, Codex and OpenCode. The row does not name the models.',
            },
            {
                question: 'Implicit requirements in real repository requests: in what share of agent runs were they the main point of failure?',
                min: 0, max: 100, low: 24.5, high: 46, unit: '%', claimId: 'agent_specs-89',
                reveal: '24.5 to 46.0 percent of runs, on one 2026 benchmark with six backends, among them Claude-Sonnet-5 and GPT-5.6-Terra.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team asks an agent to clean up old deployments in a real repository, and the request does not say which deployments or which rules apply. One colleague says that a missing detail makes the run fail, so a clean run is a safe run. Another says that the agent recovers the unstated rules from the repository. If the code fails, a third plans to blame weak reasoning and move to a model that reasons harder. What do you do?',
        hook: true,
        options: [
            {
                text: 'Send the request as it is. If a detail is missing, the agent stops, and the run fails where you can see it.',
                claimId: 'agent_specs-16',
                feedback: 'The finding "An unclear DevOps instruction against a clear target" rules this out.',
            },
            {
                text: 'Leave the unstated rules out, because the agent recovers them from the repository.',
                claimId: 'agent_specs-89',
                feedback: 'The finding "Implicit requirements against the rest of a real repository request" rules this out.',
            },
            {
                text: 'When the code fails, blame weak reasoning first, and move to a model that reasons harder.',
                claimId: 'agent_specs-92',
                feedback: 'The finding "Unclear requirements against weak reasoning in failed code" rules this out.',
            },
            {
                text: 'Name the target and the unstated requirements in the request, and when code fails, check the requirements before the reasoning.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how one gap can give the same wrong answer run after run.',
        seeLessonId: 'consistent-output-is-not-a-clear-task',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.consistentOutputIsNotAClearTask = {
    id: 'consistent-output-is-not-a-clear-task',
    area: 'agent_specs',
    title: 'Consistent output is not a clear task',
    claimIds: ['agent_specs-84', 'agent_specs-81', 'agent_specs-82', 'agent_specs-85'],
    headings: {
        idea: 'Does Agreement Prove the Task Was Clear?',
        show: 'What Each Study Found About a Gap',
        apply: 'Testing the Description',
        close: 'Boss fight',
    },
    idea: 'Suppose that you are not sure whether a task description is clear, so you run the model five times. All five runs return the same code, and you relax: if the task were ambiguous, surely the answers would wander. It is a neat test, and it costs only a few runs. This lesson looks at what agreement between runs does and does not tell you, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Consistent output does not show that the requirement was clear, because models often collapse onto one wrong reading, in two 2026 studies, one with GPT-5 and Llama 4. The kind of gap matters more than the size of the model: under-specification did the most damage of three task-description defects, and the defect type predicted robustness better than model capacity, in a 2026 study whose models the row does not name. A task description with redundancy absorbs a gap: the same under-specification mutations that hurt HumanEval had a near-zero net effect on LiveCodeBench, in a 2026 study of 10 models, and a second 2026 study from the same group found LiveCodeBench more resilient to defects.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-799. The recap after the findings, in their order, and each row carries the badge of its claim. -81 and -82 point in opposite directions, so neither is drawn as bars (log entry 253).
            rows: [
                ['The same answer every run against a clear requirement', 'Models often collapsed onto one wrong reading, so the same misinterpretation repeated run after run', 'Two 2026 studies, one with GPT-5, Llama 4'],
                ['The kind of gap against the size of the model', 'Under-specification did the most damage of three defects, and the defect type predicted robustness better than model capacity', '2026, three benchmarks, models not named'],
                ['Redundant constraints and examples against a lean description', 'The same mutations that hurt HumanEval had a near-zero net effect on LiveCodeBench', 'Ten models, 2026, not named, not independent'],
            ],
            claimIds: ['agent_specs-84', 'agent_specs-81', 'agent_specs-82'],
        },
    },
    // QUIZ-799. From the reader's own case (five runs that agree), to whether a bigger model fixes the gap, to what in the description absorbs it.
    findings: [
        {
            heading: 'The same answer every run against a clear requirement',
            text: 'Does it prove anything when the model gives the same answer every time? Consistent output does not show that the requirement was clear: models often collapse onto one wrong reading, so the same misinterpretation repeats run after run. A 2026 study found coherent but wrong code on over 10 percent of MBPP, 3 percent of HumanEval and 32 percent of LiveCodeBench tasks, and over 5 times as many with injected under-specification, and the row names no model for it. In a second 2026 study of 1,750 SWE-bench Verified trajectories, GPT-5 submitted on 100 percent of runs and resolved 44 percent. Silent semantic failure was 68 percent of its failing runs, and 80 percent of those of Llama 4.',
            claimId: 'agent_specs-84',
            check: { statement: 'In 2026 studies, models that gave the same code every run had read the requirement correctly.', verdict: 'False' },
            badge: 'Two 2026 studies, one with GPT-5, Llama 4',
            withMyth: true,
        },
        {
            heading: 'The kind of gap against the size of the model',
            text: 'So if a gap does the damage, does a bigger model fix it? The kind of gap matters more than the size of the model: of three task-description defects, under-specification did the most damage, and the defect type predicted robustness better than model capacity. A 2026 study on three benchmarks found this, and the row does not name its models. Model size is not irrelevant, though: in a 2025 mutation study of HumanEval and MBPP, models of several sizes lost accuracy even from minor flaws, and larger models resisted better.',
            claimId: 'agent_specs-81',
            check: { statement: 'In a 2026 study, model capacity predicted robustness to task-description defects better than the defect type.', verdict: 'False' },
            badge: '2026, three benchmarks, models not named',
        },
        {
            heading: 'Redundant constraints and examples against a lean description',
            text: 'Is there anything in the description itself that softens a gap? A task description with redundancy absorbs a gap: the same under-specification mutations that hurt HumanEval had a near-zero net effect on LiveCodeBench, because constraints, examples and I/O conventions restated what was removed. A 2026 study of 10 models found this. A second 2026 study from the same group found LiveCodeBench more resilient to defects, so the two are not independent. The row does not name the models, and some removals even raised correctness by breaking misleading cues.',
            claimId: 'agent_specs-82',
            check: { statement: 'In 2026 studies, the same under-specification mutations hurt LiveCodeBench as much as HumanEval.', verdict: 'False' },
            badge: 'Ten models, 2026, not named, not independent',
        },
    ],
    myth: {
        claimId: 'agent_specs-85',
        heading: 'The myth of the answer that never changes',
        text: 'The belief goes like this: if a model writes the same code every time it is asked, the task description was unambiguous. We searched the research for this belief and found it contradicted. A 2026 study names this as an expectation often assumed by researchers and by disambiguation techniques that use incoherence as the signal, then measures coherent but misaligned code. A second 2026 study finds that consistency-based monitoring looks healthy exactly when the agent is confidently wrong.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your team asked a coding model five times to write one function from a short task description. All five runs returned the same function, and all five failed the same hidden test. Find what made the runs go wrong together.',
        illustrative: true,
        clues: [
            { label: 'The five outputs', text: 'The five runs returned the same function, line for line.' },
            { label: 'The larger model', text: 'A larger model of the same family returned the same function and failed the same test.' },
            { label: 'The task description', text: 'The description never said what to return for an empty input, and it gave no examples and no input format.' },
            {
                label: 'The 2026 coherence studies', claimId: 'agent_specs-84',
                text: 'In two 2026 studies, models often collapsed onto one wrong reading, so the same misinterpretation repeated run after run.',
            },
            {
                label: 'The 2026 defect study', claimId: 'agent_specs-81',
                text: 'In a 2026 study on three benchmarks, the defect type predicted robustness better than model capacity.',
            },
            {
                label: 'The 2026 redundancy study', claimId: 'agent_specs-82',
                text: 'In a 2026 study, constraints, examples and I/O conventions that restated what was removed absorbed the under-specification.',
            },
        ],
        suspects: ['Random variation between runs', 'A model too small for the task', 'A gap in the task description'],
        culprit: 2,
        solution: 'A gap in the task description. The five runs agreed line for line, so random variation does not explain the failure, and the larger model failed the same way. The description left the empty input open, with no examples or input format to restate it. In the 2026 studies, models often repeated one wrong reading, and the defect type predicted robustness better than model capacity.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team checks each task description by running the model five times, and marks the description clear when the runs agree. When a task fails, the plan is to move to a larger model. To save space, a colleague also wants to trim the examples and the input and output notes, because they repeat what the description already says. What do you do?',
        hook: true,
        options: [
            {
                text: 'Mark the description clear when the five runs agree, because an ambiguous task gives answers that vary.',
                claimId: 'agent_specs-84',
                feedback: 'The finding "The same answer every run against a clear requirement" rules this out.',
            },
            {
                text: 'Move to a larger model when a task fails, because model size decides how well it handles a gap.',
                claimId: 'agent_specs-81',
                feedback: 'The finding "The kind of gap against the size of the model" rules this out.',
            },
            {
                text: 'Trim the examples and the input and output notes, because they only repeat the description.',
                claimId: 'agent_specs-82',
                feedback: 'The finding "Redundant constraints and examples against a lean description" rules this out.',
            },
            {
                text: 'Do not take agreement between runs as proof of a clear task, look for the gap in the description, and keep the constraints, examples and input and output notes that restate each requirement.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover when asking a clarifying question pays off.',
        seeLessonId: 'when-asking-pays-off',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz799Lessons = [exports.agentsRarelyAsk, exports.aGapBecomesASilentGuess, exports.consistentOutputIsNotAClearTask];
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
        seeLessonId: 'planning-before-the-code',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz800Lessons = [exports.whenAskingPaysOff, exports.whichQuestionsToAsk, exports.fromQuestionsToARequirementsDocument];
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
                ['A plan before the code against code generated directly', 'The plan improved code generation, with model-written plans inside a pipeline', 'Three lines of work, models partly named, 2023 and 2024'],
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
            badge: 'Three lines, 2023 to 2024, models partly named',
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
                text: 'Have a plan written before the code, put what you know of the solution into it, look at the plan before the code, and search over several plans rather than resample the code.',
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
                text: 'Periodic plan reminders reduced plan violations across 21,120 SWE-agent trajectories in 2026. In 2025 models, 18.5 percent of code was wrong although its chain of thought was correct.',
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
                { label: 'Performance: a plan with extra early phases that do not match the model\'s own problem-solving strategy, against the same plan without them', bin: 1, result: 'Extra early phases can lower performance, mainly when they do not match the model\'s own strategy, in the same 2026 study, models not named.' },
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
        seeLessonId: 'telling-the-agent-to-write-tests',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz802Lessons = [exports.fixedPlansAndPlansThatAdapt, exports.planningAWholeRepository, exports.testsWrittenApartFromTheCode];
// ---- QUIZ-803: lessons 19 to 21, Acceptance Criteria & Tests. ----
exports.tellingTheAgentToWriteTests = {
    id: 'telling-the-agent-to-write-tests',
    area: 'agent_specs',
    title: 'Telling the agent to write tests',
    claimIds: ['agent_specs-40', 'agent_specs-114', 'agent_specs-121', 'agent_specs-41'],
    headings: {
        idea: 'Does "Write Tests" Make a Better Agent?',
        show: 'What Each Kind of Test Instruction Did',
        apply: 'Asking for Tests',
        close: 'Boss fight',
    },
    idea: 'Suppose that your coding agent keeps handing back changes that break, and somebody adds one line to the prompt: write tests. It is the request that every good senior engineer makes, so it must help. Surely an agent that writes tests checks its own work. This lesson looks at which kinds of test instruction change the result, in studies from 2026.',
    show: {
        illustrative: false,
        alt: 'An instruction to write more or fewer of its own tests did not change how many issues an agent resolved, and resolved and unresolved tasks showed similar test-writing rates, in a 2026 study of six strong LLMs including GPT-5.2. Making the model write executable tests before the implementation, then refine code and tests together on execution feedback, beat reasoning-only prompting and retrieval and agent baselines, in a 2026 study of TDD-Agent that names no model. Regenerating tests against each committed candidate from a human-written behavioral contract ended with lower failure rates than tests generated once, in one 2026 experiment with a model that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-803. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['An instruction to write more or fewer tests against no instruction', 'No change in issues resolved, and similar test-writing rates in resolved and unresolved tasks', 'Six LLMs including GPT-5.2, 2026'],
                ['Tests written first and refined with the code against reasoning-only prompting', 'The test-first loop won, and the abstract gives no size', 'TDD-Agent, 2026, model not named'],
                ['Tests regenerated from a behavioral contract against tests generated once', 'Lower failure rates, and a fixed set let behavior go unimplemented', 'One small experiment, 2026, model not named'],
            ],
            claimIds: ['agent_specs-40', 'agent_specs-114', 'agent_specs-121'],
        },
    },
    // QUIZ-803. From the reader's own case (one line in the prompt), to a test-first structure, to the limit of tests generated once.
    findings: [
        {
            heading: 'An instruction to write more or fewer tests against no instruction',
            text: 'What happens if you just tell the agent to write more tests? Instructing an agent to write more or fewer of its own tests did not change how many issues it resolved, and resolved and unresolved tasks showed similar test-writing rates. A 2026 study found this with six strong LLMs on SWE-bench Verified, with a prompt intervention on four of them. The row names GPT-5.2 and does not name the other models.',
            claimId: 'agent_specs-40',
            check: { statement: 'In a 2026 study of six LLMs including GPT-5.2, an instruction to write more tests raised issues resolved.', verdict: 'False' },
            badge: 'Six LLMs including GPT-5.2, 2026',
            withMyth: true,
            aside: {
                heading: 'What the agent tests looked like',
                text: 'In the same study, the tests that the agents wrote were mostly print statements, not assertions.',
            },
        },
        {
            heading: 'Tests written first and refined with the code against reasoning-only prompting',
            text: 'So does a test-first structure do better than a line in the prompt? Making the model write executable tests before the implementation, then refine code and tests together on execution feedback, beat reasoning-only prompting on LiveCodeBench and retrieval and agent baselines on RepoEval. A 2026 study of TDD-Agent found this, and the row names no model. The abstract gives the direction of the result, not its size.',
            claimId: 'agent_specs-114',
            check: { statement: 'In a 2026 study, model not named, tests written first and refined with the code beat reasoning-only prompting.', verdict: 'True' },
            badge: 'TDD-Agent, 2026, model not named',
            aside: {
                heading: 'Better tests as well',
                text: 'In the same study, the refinement also raised the coverage and mutation scores of the tests.',
            },
        },
        {
            heading: 'Tests regenerated from a behavioral contract against tests generated once',
            text: 'Is one good set of tests at the start enough, then? A fixed set of tests generated once lets the agent leave behavior unimplemented. Regenerating tests against each committed candidate from a human-written behavioral contract ended with lower failure rates than tests generated once by the same model. One small, paired 2026 experiment on a stateful key-value store found this, with a model that the row does not name, and the abstract does not give the size of the effect. Giving the tester the source of the candidate added no detectable benefit.',
            claimId: 'agent_specs-121',
            check: { statement: 'In one 2026 experiment, model not named, tests generated once ended with lower failure rates than regenerated tests.', verdict: 'False' },
            badge: 'One small experiment, 2026, model not named',
        },
    ],
    myth: {
        claimId: 'agent_specs-41',
        heading: 'The myth of the agent that tests its way to success',
        text: 'The belief goes like this: telling the agent to write its own tests makes it resolve more tasks. We searched the research for this belief and found it contradicted. In a 2026 prompt intervention, raising or cutting the test writing of the agent did not change final outcomes, and GPT-5.2 wrote almost no tests while it matched top agents. The belief fails against an instruction to write tests, not against an enforced test-first loop with refinement, which a 2026 study found does help.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Two teams hand the same backlog to a coding agent for a month. Team A adds "write thorough tests" to every prompt. Team B makes the agent write executable tests before the code, then refine code and tests together on the run results. Team B ends the month with more work that passes review. Find what set the teams apart.',
        illustrative: true,
        clues: [
            { label: 'The model', text: 'Both teams ran the same model at the same settings.' },
            { label: 'The test counts', text: 'The agent of Team A wrote more tests than the agent of Team B.' },
            {
                label: 'The 2026 instruction study', claimId: 'agent_specs-40',
                text: 'In a 2026 study of six LLMs including GPT-5.2, an instruction to write more or fewer tests did not change issues resolved.',
            },
            {
                label: 'The 2026 test-first study', claimId: 'agent_specs-114',
                text: 'In a 2026 study of TDD-Agent, tests written first and refined with the code on execution feedback beat reasoning-only prompting.',
            },
        ],
        suspects: ['The model', 'The number of tests that the agent wrote', 'Tests written first, then refined with the code on the run results'],
        culprit: 2,
        solution: 'Tests written first, then refined with the code on the run results. Both teams ran the same model, which rules out the model. Team A wrote more tests and still did worse, and in a 2026 study an instruction to write more or fewer tests did not change issues resolved. In another 2026 study, tests written first and refined with the code on execution feedback beat reasoning-only prompting.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants its coding agent to hand back fewer broken changes. One colleague proposes one line in the prompt: write plenty of tests. Another proposes that the agent writes one test set at the start and keeps it fixed. A third says that careful reasoning about the code beats any test loop. What do you do?',
        hook: true,
        options: [
            {
                text: 'Add "write plenty of tests" to the prompt, because an agent that writes more tests resolves more issues.',
                claimId: 'agent_specs-40',
                feedback: 'The finding "An instruction to write more or fewer tests against no instruction" rules this out.',
            },
            {
                text: 'Let the agent reason through the code with no test loop, because tests written first add nothing over careful reasoning.',
                claimId: 'agent_specs-114',
                feedback: 'The finding "Tests written first and refined with the code against reasoning-only prompting" rules this out.',
            },
            {
                text: 'Generate the tests once at the start and keep them fixed, because one set covers every behavior.',
                claimId: 'agent_specs-121',
                feedback: 'The finding "Tests regenerated from a behavioral contract against tests generated once" rules this out.',
            },
            {
                text: 'Make the agent write executable tests before the code and refine both on the run results, and regenerate the tests from a human-written behavioral contract against each committed version.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the existing regression suite as the check that a change is done.',
        seeLessonId: 'the-regression-suite-as-done',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.theRegressionSuiteAsDone = {
    id: 'the-regression-suite-as-done',
    area: 'agent_specs',
    title: 'The regression suite as the definition of done',
    claimIds: ['agent_specs-122', 'agent_specs-42', 'agent_specs-28', 'agent_specs-123'],
    headings: {
        idea: 'When Is the Change Done?',
        show: 'What Each Check Caught',
        apply: 'Defining Done',
        close: 'Boss fight',
    },
    idea: 'Suppose that your coding agent says that it is done, and the test suite is green. It is tempting to call that the definition of done and go to lunch. But which tests ran, and do they check what you care about? This lesson looks at the regression suite and the other tests that tell you a change is done, in studies from 2024 and 2026.',
    show: {
        illustrative: false,
        alt: 'Telling the agent which existing tests cover the code it changes cut regressions by 70 percent, from 6.08 to 1.82 percent, and raised issue resolution from 24 to 32 percent in a second setup, in one 2026 study with Qwen3-Coder 30B and Qwen3.5-35B-A3B. Generated reproduction tests used as a filter doubled the precision of the fixes of SWE-Agent, with GPT-4-era code agents in 2024. Fewer than half of resolved issues fully satisfied the design constraints of the project, and stating the constraints in the issue reduced violations without removing them, in a 2026 study with agents that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-803. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The tests that cover the change, named to the agent, against no intervention', 'Regressions fell 70 percent, from 6.08 to 1.82 percent', 'One study, 2026, two open-weight Qwen models'],
                ['Fixes filtered by a reproduction test against unfiltered fixes', 'The precision of the fixes doubled', 'GPT-4-era code agents, 2024'],
                ['Passing tests against the design constraints of the project', 'Fewer than half of resolved issues fully met the constraints', '2026 agents, models not named'],
            ],
            claimIds: ['agent_specs-122', 'agent_specs-42', 'agent_specs-28'],
        },
    },
    // QUIZ-803. From the reader's own case (the suite that exists), to the test of the reported issue, to what passing tests do not show.
    findings: [
        {
            heading: 'The tests that cover the change, named to the agent, against no intervention',
            text: 'What does the agent need to know about the tests that you already have? Telling the agent which existing tests cover the code it changes cut regressions by 70 percent, from 6.08 to 1.82 percent, and raised issue resolution from 24 to 32 percent in a second setup. One 2026 study found this with two open-weight models on consumer hardware, Qwen3-Coder 30B on 100 SWE-bench Verified instances and Qwen3.5-35B-A3B on 25.',
            claimId: 'agent_specs-122',
            check: { statement: 'In one 2026 Qwen study, telling the agent which tests cover its change cut regressions by 70 percent.', verdict: 'True' },
            badge: 'One study, 2026, two open-weight Qwen models',
            withMyth: true,
        },
        {
            heading: 'Fixes filtered by a reproduction test against unfiltered fixes',
            text: 'How does anyone know that the agent fixed the issue that was reported? A test that reproduces the reported issue is an effective acceptance check. Generated reproduction tests used as a filter doubled the precision of the fixes of SWE-Agent on real GitHub issues. A 2024 study found this with GPT-4-era code agents, and the row names no model version.',
            claimId: 'agent_specs-42',
            check: { statement: 'In a 2024 study of GPT-4-era agents, reproduction tests used as a filter halved the precision of fixes.', verdict: 'False' },
            badge: 'GPT-4-era code agents, 2024',
        },
        {
            heading: 'Passing tests against the design constraints of the project',
            text: 'So once the tests pass, is the change done? Passing tests do not mean that a patch meets the design constraints of the project: fewer than half of resolved issues fully satisfied them. Stating the constraints in the issue reduced violations without removing them. A 2026 study found this on 495 issues and 1,787 validated constraints aligned with SWE-bench Verified and Pro, with agents that the row does not name, and an LLM-based verifier checked the compliance.',
            claimId: 'agent_specs-28',
            check: { statement: 'In a 2026 study, models not named, most resolved issues fully satisfied the design constraints.', verdict: 'False' },
            badge: '2026 agents, models not named',
        },
    ],
    myth: {
        claimId: 'agent_specs-123',
        heading: 'The myth of the test-driven instruction',
        text: 'The belief goes like this: telling a coding agent to follow test-driven development makes it break less existing code. We searched the research for this belief and found it contradicted. In a 2026 study with Qwen3-Coder 30B on SWE-bench Verified, test-driven instructions without targeted test context raised regressions from 6.08 to 9.94 percent, worse than no intervention. A map from the tests to the code cut them to 1.82 percent.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'The agent told which existing tests cover the code it changes: by how much did regressions fall?',
                min: 0, max: 100, low: 70, high: 70, unit: '%', claimId: 'agent_specs-122',
                reveal: '70 percent, from 6.08 to 1.82 percent, in one 2026 study with open-weight Qwen models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team lets a coding agent fix issues in a large codebase, and it keeps breaking old features. One colleague wants to add "follow test-driven development" to the prompt and let the agent find the relevant tests alone. Another accepts a fix when the agent says it works. A third merges each change as soon as the suite is green. What do you do?',
        hook: true,
        options: [
            {
                text: 'Add "follow test-driven development" to the prompt, and leave the agent to find the tests that cover its change alone.',
                claimId: 'agent_specs-122',
                feedback: 'The finding "The tests that cover the change, named to the agent, against no intervention" and "The myth of the test-driven instruction" rule this out.',
            },
            {
                text: 'Accept a fix without a test that reproduces the reported issue, because such a test adds little as a check.',
                claimId: 'agent_specs-42',
                feedback: 'The finding "Fixes filtered by a reproduction test against unfiltered fixes" rules this out.',
            },
            {
                text: 'Merge each change as soon as its tests pass, because a green suite means that the change meets the design.',
                claimId: 'agent_specs-28',
                feedback: 'The finding "Passing tests against the design constraints of the project" rules this out.',
            },
            {
                text: 'Tell the agent which existing tests cover the code that it changes, accept a fix only when a test that reproduces the issue passes, and state the design constraints in the issue and check them apart from the tests.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover tests that serve as the whole specification.',
        seeLessonId: 'tests-as-the-specification',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.testsAsTheSpecification = {
    id: 'tests-as-the-specification',
    area: 'agent_specs',
    title: 'Tests as the specification',
    claimIds: ['agent_specs-39', 'agent_specs-112', 'agent_specs-113'],
    headings: {
        idea: 'Can the Tests Be the Spec?',
        show: 'How Each Test Specification Did',
        apply: 'Handing Over the Tests',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team has years of good tests, and someone asks why anyone writes a specification at all. The tests already say what the code must do, after all. It sounds like the laziest good idea of the year. This lesson looks at how well tests work as the specification that a model or agent receives, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Handing an agent a concise, representative subset of developer-written tests as its specification beat the strongest baselines on repository-level generation, and with Claude Sonnet 4 in 2025 it reached 69.08 percent on RepoCod, up 9.49 points. Generating each method of a class against its method-level public tests, in dependency order with bounded repair, raised class-level correctness by 12 to 26 absolute points over the best direct-generation strategy, in one 2026 study with eight LLMs that the row does not name. When the test suite is the whole specification, instruction following and in-context learning predict success more than general coding skill, and the main failure is instruction loss in long test-only prompts, in a 2025 benchmark with 19 frontier models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-803. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A subset of developer tests against the strongest baselines', 'The subset won on repository-level generation, 69.08 percent on RepoCod', 'Claude Sonnet 4, 2025'],
                ['Method-by-method test-driven generation against the best direct generation', '12 to 26 absolute points more class-level correctness', 'One study, 2026, eight models not named'],
                ['Instruction following against general coding skill, with tests as the whole specification', 'Instruction following predicted success more, and long test-only prompts lost instructions', 'One benchmark, 2025, 19 models not named'],
            ],
            claimIds: ['agent_specs-39', 'agent_specs-112', 'agent_specs-113'],
        },
    },
    // QUIZ-803. From the reader's own case (the tests that exist), to test-driven generation of a class, to the limit of tests with no prose.
    findings: [
        {
            heading: 'A subset of developer tests against the strongest baselines',
            text: 'What if the specification that you hand over is a set of tests that your developers already wrote? Handing an agent a concise, representative subset of developer-written tests as its specification beat the strongest baselines on repository-level generation. With Claude Sonnet 4 in 2025, it reached 69.08 percent on RepoCod, up 9.49 points, and 81.77 percent on RepoEval. Which tests went into the subset mattered.',
            claimId: 'agent_specs-39',
            check: { statement: 'With Claude Sonnet 4 in 2025, any subset of developer tests worked equally well as the specification.', verdict: 'False' },
            badge: 'Claude Sonnet 4, 2025',
        },
        {
            heading: 'Method-by-method test-driven generation against the best direct generation',
            text: 'Does the same idea hold inside a single class? Test-driven generation scales from functions to classes. Generating each method of a class against its method-level public tests, in dependency order with bounded repair, raised class-level correctness by 12 to 26 absolute points over the best direct-generation strategy, up to 71 percent fully correct classes. One 2026 study of an author-built framework found this with eight LLMs on ClassEval-TDD, and the row does not name the models. The tests were given to the model, not written by it.',
            claimId: 'agent_specs-112',
            check: { statement: 'In one 2026 study, models not named, method-by-method test-driven generation raised class-level correctness over direct generation.', verdict: 'True' },
            badge: 'One study, 2026, eight models not named',
        },
        {
            heading: 'Instruction following against general coding skill, with tests as the whole specification',
            text: 'So can the tests be the whole specification, with no prose at all? When the test suite is the whole specification, instruction following and in-context learning predict success more than general coding skill. The main failure is instruction loss in long test-only prompts. A 2025 study found this with 19 frontier models on WebApp1K, 1,000 web-app tasks across 20 domains, and the row does not name the models. It is one benchmark by one author.',
            claimId: 'agent_specs-113',
            check: { statement: 'In a 2025 benchmark, 19 models not named, coding skill predicted success best when tests were the whole spec.', verdict: 'False' },
            badge: 'One benchmark, 2025, 19 models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Each method of a class generated against its public tests, in dependency order: how many absolute points of class-level correctness did it gain over the best direct strategy?',
                min: 0, max: 50, low: 12, high: 26, unit: ' points', claimId: 'agent_specs-112',
                reveal: '12 to 26 absolute points, in one 2026 study of eight LLMs that the row does not name.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants a coding agent to build a large module from tests alone, and it has a big folder of developer-written tests. One colleague wants to paste every test into one long prompt. Another wants the agent to generate each class in one pass and run the tests at the end. A third wants to pick the model by its general coding score alone. What do you do?',
        hook: true,
        options: [
            {
                text: 'Paste every test into the prompt, because which tests the agent gets does not matter as long as it gets them all.',
                claimId: 'agent_specs-39',
                feedback: 'The finding "A subset of developer tests against the strongest baselines" rules this out.',
            },
            {
                text: 'Generate each class in one pass and run the tests at the end, because method-by-method generation adds nothing.',
                claimId: 'agent_specs-112',
                feedback: 'The finding "Method-by-method test-driven generation against the best direct generation" rules this out.',
            },
            {
                text: 'Pick the model by its general coding score, because coding skill predicts success best when the tests are the specification.',
                claimId: 'agent_specs-113',
                feedback: 'The finding "Instruction following against general coding skill, with tests as the whole specification" rules this out.',
            },
            {
                text: 'Hand the agent a concise, representative subset of the tests, generate each class method by method against its tests in dependency order, and pick a model that follows long instructions well.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover formal contracts written into the specification.',
        seeLessonId: 'formal-contracts-in-the-spec',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz803Lessons = [exports.tellingTheAgentToWriteTests, exports.theRegressionSuiteAsDone, exports.testsAsTheSpecification];
// ---- QUIZ-804: lessons 22 and 23, Acceptance Criteria & Tests, and lesson 24, Drafting & Reviewing Specs. ----
exports.formalContractsInTheSpec = {
    id: 'formal-contracts-in-the-spec',
    area: 'agent_specs',
    title: 'Formal contracts in the spec',
    claimIds: ['agent_specs-117', 'agent_specs-43', 'agent_specs-24', 'agent_specs-116'],
    headings: {
        idea: 'Is a Passing Suite Enough?',
        show: 'What Each Contract Did',
        apply: 'Writing the Contract',
        close: 'Boss fight',
    },
    idea: 'Suppose that your specification for a coding agent says what the code does in plain prose, and the tests pass. The patch goes in, and everybody goes home happy. But does a passing suite mean that the patch is right? This lesson looks at what a specification gains from a contract, from preconditions and postconditions up to a full formal specification, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Explicit preconditions and postconditions in a class-level specification significantly raised pass@k for six 2025 models that the row does not name, more in Python than in C++ and most for the smaller models. An agent that first wrote down pre-conditions, post-conditions and undefined behavior before it wrote tests raised bug detection by 9.8 points and branch coverage by 2.5 points, on production bugs at Google in 2026, with a model that the row does not name. A correct formal specification lifted Claude Opus 4.8 from 85 to 95 percent on real issues in 2026, while a structured natural-language specification did not remove the test-passing patches that admitted counterexamples. Adding a natural-language description to a formal specification did not significantly improve verified code generation, in a 2025 preprint with models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-804. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Preconditions and postconditions in a class-level spec against none', 'Pass@k rose significantly, more in Python than in C++, most for smaller models', 'One 2025 study, six models not named'],
                ['Contracts written down before the tests against tests written straight away', '9.8 points more bug detection and 2.5 points more branch coverage', 'Production bugs at Google, 2026, model not named'],
                ['A correct formal specification against a structured natural-language one', 'From 85 to 95 percent on real issues, and the prose did not remove the patches with counterexamples', 'Claude Opus 4.8, SWE-bench Verified, 2026'],
                ['A formal specification with a prose description against one without', 'No significant gain in verified code generation', '2025 preprint, one benchmark, models not named'],
            ],
            claimIds: ['agent_specs-117', 'agent_specs-43', 'agent_specs-24', 'agent_specs-116'],
        },
    },
    // QUIZ-804. From the smallest contract (conditions in the specification), to the agent that writes the contract before its tests, to a full formal specification, to the limit of prose on top of it.
    findings: [
        {
            heading: 'Preconditions and postconditions in a class-level spec against none',
            text: 'Where does a contract start? Writing explicit preconditions and postconditions into a class-level specification significantly raised pass@k when six LLMs built a medium-complexity system. The gain was larger in Python than in C++, and largest for the smaller models. One 2025 study in IEEE Access found this with six models that the row does not name, on one system. The abstract gives no effect size.',
            claimId: 'agent_specs-117',
            check: { statement: 'In one 2025 study, explicit preconditions and postconditions in a class-level specification raised pass@k most for the smaller models.', verdict: 'True' },
            badge: 'One 2025 study, six models not named',
        },
        {
            heading: 'Contracts written down before the tests against tests written straight away',
            text: 'What if the agent writes the tests, not the code? Making an agent first write down pre-conditions, post-conditions and undefined behavior before it writes tests raised bug detection by 9.8 points and branch coverage by 2.5 points. A 2026 study found this on production bugs at Google. The row does not name the model.',
            claimId: 'agent_specs-43',
            check: { statement: 'In a 2026 study at Google, model not named, writing down pre-conditions before tests lowered bug detection.', verdict: 'False' },
            badge: 'Production bugs at Google, 2026, model not named',
        },
        {
            heading: 'A correct formal specification against a structured natural-language one',
            text: 'So what does a full formal specification buy? A correct formal specification lifted Claude Opus 4.8 from 85 to 95 percent on real issues, in a 2026 study of 500 SWE-bench Verified issues with formally verified correctness. A structured natural-language specification did not remove the test-passing patches that admitted counterexamples. In that study, a quarter of test-passing patches admitted counterexamples.',
            claimId: 'agent_specs-24',
            check: { statement: 'In 2026, a structured natural-language specification removed the test-passing patches that admitted counterexamples, with Claude Opus 4.8.', verdict: 'False' },
            badge: 'Claude Opus 4.8, SWE-bench Verified, 2026',
            aside: {
                heading: 'The same problem before LLMs',
                text: 'Pre-LLM evidence agrees on the share of patches that pass the tests and are still wrong. Against formal specifications, about 59 percent of test-passing patches from seven repair tools were correct, in 2021.',
            },
        },
        {
            heading: 'A formal specification with a prose description against one without',
            text: 'Does a plain-language description on top of the formal one help? Given a formal specification, adding a natural-language description of the same task did not significantly improve verified code generation. A 2025 preprint found this with off-the-shelf LLMs that the row does not name, on 12,504 formal specifications in Dafny, Verus/Rust and Lean. It is one benchmark.',
            claimId: 'agent_specs-116',
            check: { statement: 'In a 2025 preprint, models not named, adding a natural-language description to a formal specification significantly improved verified code.', verdict: 'False' },
            badge: '2025 preprint, one benchmark, models not named',
            aside: {
                heading: 'The language mattered more',
                text: 'In the same preprint, success depended mostly on the language: 82 percent in Dafny, 44 percent in Verus and 27 percent in Lean.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Pre-conditions, post-conditions and undefined behavior written down before the tests: how many points did bug detection gain?',
                min: 0, max: 30, low: 9.8, high: 9.8, unit: ' points', claimId: 'agent_specs-43',
                reveal: '9.8 points, on production bugs at Google in 2026, with a model that the row does not name.',
            },
            {
                question: 'A correct formal specification on real issues: Claude Opus 4.8 started at 85 percent. Where did it end?',
                min: 0, max: 100, low: 95, high: 95, unit: '%', claimId: 'agent_specs-24',
                reveal: '95 percent, with Claude Opus 4.8 in a 2026 study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team hands a coding agent a structured natural-language specification and a test suite, and merges what passes. A colleague says that preconditions and postconditions add nothing. Another wants the agent to write its tests straight away, and a third plans to pad every formal specification with a long prose description of the same task. What do you do?',
        hook: true,
        options: [
            {
                text: 'Leave preconditions and postconditions out of the class-level specification, because they do not change the result.',
                claimId: 'agent_specs-117',
                feedback: 'The finding "Preconditions and postconditions in a class-level spec against none" rules this out.',
            },
            {
                text: 'Let the agent write its tests straight away, because writing the conditions down first changes nothing.',
                claimId: 'agent_specs-43',
                feedback: 'The finding "Contracts written down before the tests against tests written straight away" rules this out.',
            },
            {
                text: 'Keep the structured prose specification, because it already removes the patches that pass the tests and are still wrong.',
                claimId: 'agent_specs-24',
                feedback: 'The finding "A correct formal specification against a structured natural-language one" rules this out.',
            },
            {
                text: 'Add a long prose description to each formal specification, because it significantly improves verified code generation.',
                claimId: 'agent_specs-116',
                feedback: 'The finding "A formal specification with a prose description against one without" rules this out.',
            },
            {
                text: 'Write preconditions and postconditions into the specification, have the agent write down the conditions before its tests, and give it a correct formal specification where you can, without a prose copy of it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover acceptance criteria written as Gherkin scenarios.',
        seeLessonId: 'gherkin-scenarios-as-acceptance-criteria',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.gherkinScenariosAsAcceptanceCriteria = {
    id: 'gherkin-scenarios-as-acceptance-criteria',
    area: 'agent_specs',
    title: 'Gherkin scenarios as acceptance criteria',
    claimIds: ['agent_specs-118', 'agent_specs-119'],
    headings: {
        idea: 'Given a Scenario, Then What?',
        show: 'What the Scenarios Did',
        apply: 'Writing the Scenarios',
        close: 'Boss fight',
    },
    idea: 'Suppose that your product owner writes the acceptance criteria as Given, When, Then scenarios, and you hand them straight to a coding agent. The format reads like a test, so it feels like the agent cannot miss. Or you skip the product owner and let an agent ask its own questions instead. This lesson looks at Gherkin scenarios as acceptance criteria for generated software, in studies from 2024 and 2026.',
    show: {
        illustrative: false,
        alt: 'Acceptance criteria written as Gherkin user scenarios, completed with the end user, gave better generated software than questioning agents, plus 16.4 percent over the best existing method, with higher user satisfaction, in AgileGen, one author-built system from 2024 with GPT-era models that the row does not name. Coding agents given Gherkin scenarios with embedded JSON implemented simple API scenarios but failed on complex business logic, and the generated APIs carried security vulnerabilities and code-quality issues, in a 2026 pilot study with GPT-5, Claude Sonnet 4.5, Gemini 2.5 Pro and Grok Code Fast 1.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-804. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Gherkin scenarios completed with the end user against questioning agents', 'Better generated software, 16.4 percent over the best existing method, higher user satisfaction', 'AgileGen, 2024, GPT-era models not named'],
                ['Simple API scenarios against complex business logic', 'Simple scenarios worked, complex business logic failed, and the APIs carried vulnerabilities', '2026 pilot, GPT-5, Claude Sonnet 4.5, two more'],
            ],
            claimIds: ['agent_specs-118', 'agent_specs-119'],
        },
    },
    // QUIZ-804. From who completes the scenarios, to how far the scenarios carry the agent.
    findings: [
        {
            heading: 'Gherkin scenarios completed with the end user against questioning agents',
            text: 'Does writing the scenarios with the end user beat letting an agent ask? Acceptance criteria written as Gherkin user scenarios, completed with the end user, gave better generated software than questioning agents, plus 16.4 percent over the best existing method, with higher user satisfaction. AgileGen, a system published in TOSEM in 2024, found this with GPT-era models that the row does not name. It is one author-built system, tested against baselines.',
            claimId: 'agent_specs-118',
            check: { statement: 'In AgileGen, 2024, Gherkin scenarios completed with the end user beat questioning agents on generated software.', verdict: 'True' },
            badge: 'AgileGen, 2024, GPT-era models not named',
        },
        {
            heading: 'Simple API scenarios against complex business logic',
            text: 'So can the scenarios carry the whole job? Coding agents given Gherkin scenarios with embedded JSON implemented simple API scenarios but failed on complex business logic. The generated APIs also carried security vulnerabilities and code-quality issues. A 2026 pilot study found this with GPT-5, Claude Sonnet 4.5, Gemini 2.5 Pro and Grok Code Fast 1 on Java APIs.',
            claimId: 'agent_specs-119',
            check: { statement: 'In a 2026 pilot, coding agents given Gherkin scenarios handled complex business logic as well as simple API scenarios.', verdict: 'False' },
            badge: '2026 pilot, GPT-5, Claude Sonnet 4.5, two more',
            aside: {
                heading: 'Two variants, no comparison',
                text: 'The pilot ran two variants: the agents wrote their own tests, or they got a human test suite up front. The abstract does not compare the two.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Gherkin scenarios completed with the end user: how far ahead of the best existing method was the generated software?',
                min: 0, max: 50, low: 16.4, high: 16.4, unit: '%', claimId: 'agent_specs-118',
                reveal: '16.4 percent, in AgileGen, one 2024 system with models that the row does not name.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team plans to write the acceptance criteria for a new API as Gherkin scenarios. To save a meeting, one colleague wants an agent to ask its own questions instead of completing the scenarios with the end user. Another plans to hand the scenarios to a coding agent and merge the API, business logic included, with no security review. What do you do?',
        hook: true,
        options: [
            {
                text: 'Skip the end user and let a questioning agent gather the criteria, because it gives the same software.',
                claimId: 'agent_specs-118',
                feedback: 'The finding "Gherkin scenarios completed with the end user against questioning agents" rules this out.',
            },
            {
                text: 'Merge the generated API without a review, because Gherkin scenarios cover the complex business logic and the security.',
                claimId: 'agent_specs-119',
                feedback: 'The finding "Simple API scenarios against complex business logic" rules this out.',
            },
            {
                text: 'Complete the Gherkin scenarios with the end user, and then check the complex business logic, the security and the code quality of what the agent builds yourself.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a model that writes its own specification.',
        seeLessonId: 'a-model-writing-its-own-spec',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aModelWritingItsOwnSpec = {
    id: 'a-model-writing-its-own-spec',
    area: 'agent_specs',
    title: 'A model writing its own spec',
    claimIds: ['agent_specs-25', 'agent_specs-23', 'agent_specs-76', 'agent_specs-26'],
    headings: {
        idea: 'Can the Agent Write Its Own Spec?',
        show: 'How Well Models Wrote Specifications',
        apply: 'Writing the Spec',
        close: 'Boss fight',
    },
    idea: 'Suppose that you have learned that a specification helps an agent, and you are busy. Why not ask the agent to write the specification first, and then build to it? It saves you the dull part, and the agent has read the code, or so the thinking goes. This lesson looks at how well models write specifications, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'An agent that had to write its own specification gained nothing over an unaided baseline, only 56 percent of those specifications passed audit, and specification quality tracked the outcome, with Claude Opus 4.8 in 2026. Writing a specification is harder for a model than writing the code: the best of 15 models of 2026 passed 20.2 percent of repository-level executable specification tasks, and model-written formal specifications omitted input assumptions. Model-written postconditions are more often correct than complete, and the gap grows with repository dependencies and method complexity, for five 2026 models that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-804. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['An agent\'s own specification against an unaided baseline', 'No gain, 56 percent passed audit, and specification quality tracked the outcome', 'One 2026 study, Claude Opus 4.8'],
                ['Writing the specification against writing the code', 'The best of 15 models passed 20.2 percent of repository-level executable specification tasks', '15 models of 2026, not named'],
                ['Correct postconditions against complete postconditions', 'They held on correct code but missed many defective implementations', 'Five 2026 models not named, 420 tasks'],
            ],
            claimIds: ['agent_specs-25', 'agent_specs-23', 'agent_specs-76'],
        },
    },
    // QUIZ-804. From the reader's own case (the agent writes its own specification), to how hard specifications are for models, to the shape of the failure.
    findings: [
        {
            heading: 'An agent\'s own specification against an unaided baseline',
            text: 'What happens when the agent writes its own specification before it builds? An agent that had to write its own specification gained nothing over an unaided baseline, and only 56 percent of those specifications passed audit. Specification quality tracked the outcome: specifications failed audit on 92 percent of unresolved instances, against 51 percent of resolved ones. A 2026 study found this with Claude Opus 4.8, and the usual failure was a specification that constrained only part of the behavior.',
            claimId: 'agent_specs-25',
            check: { statement: 'In a 2026 study with Claude Opus 4.8, a self-written specification gave the agent a clear gain.', verdict: 'False' },
            badge: 'One 2026 study, Claude Opus 4.8',
            withMyth: true,
        },
        {
            heading: 'Writing the specification against writing the code',
            text: 'Is this one agent\'s problem, or are specifications hard for models in general? Writing a specification is harder for a model than writing the code. The best of 15 models of 2026 passed 20.2 percent of repository-level executable specification tasks on CodeSpecBench, and model-written formal specifications omitted input assumptions. The row does not name the 15 models.',
            claimId: 'agent_specs-23',
            check: { statement: 'In 2026, the best of 15 unnamed models passed 20.2 percent of repository-level executable specification tasks.', verdict: 'True' },
            badge: '15 models of 2026, not named',
            aside: {
                heading: 'Other specification tasks',
                text: 'On 581 Verus tasks in 2026, Gemini 3.1 Pro reached 77.8 percent, against 51.1 to 57.8 percent for other frontier models. An LLM judge missed 26 percent of the specification failures. Across 30 LLMs in 2026, at most 8.6 percent of natural-language-to-TLA+ specifications were semantically correct.',
            },
        },
        {
            heading: 'Correct postconditions against complete postconditions',
            text: 'What does a specification that constrains only part of the behavior look like? Model-written postconditions are more often correct than complete: they hold on correct code but miss many defective implementations. The gap grows with repository dependencies and method complexity. Five 2026 LLMs that the row does not name showed this on 420 Python and Java tasks from 121 projects, with completeness measured by defect discrimination. An older 2023 study, nl2postcond, found the postconditions of GPT-4-era models generally correct and able to discriminate some incorrect code.',
            claimId: 'agent_specs-76',
            check: { statement: 'In a 2026 study, models not named, model-written postconditions were more often complete than correct.', verdict: 'False' },
            badge: 'Five 2026 models not named, 420 tasks',
            aside: {
                heading: 'A perfect score on an unusable contract',
                text: 'A 2026 Lean study built a specification that scored 100 percent on positive test recall and negative test rejection while accepting 0 percent of required inputs. So a postcondition check can pass on an unusable input contract.',
            },
        },
    ],
    myth: {
        claimId: 'agent_specs-26',
        heading: 'The myth of the self-written spec',
        text: 'The belief goes like this: an agent can be trusted to write the specification it then builds to. We searched the research for this belief and found it contradicted. An agent-written specification gave Claude Opus 4.8 no gain in 2026, the best 2026 model passed a fifth of repository-level specification tasks, and model-written formal specifications omitted assumptions. A 2026 study of 30 LLMs concludes that they do not produce reliable TLA+ specifications without expert oversight.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Repository-level executable specification tasks: what share did the best of 15 models of 2026 pass?',
                min: 0, max: 100, low: 20.2, high: 20.2, unit: '%', claimId: 'agent_specs-23',
                reveal: '20.2 percent, for the best of 15 models of 2026 that the row does not name.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants to save time: the coding agent writes its own specification, then builds to it. A colleague says that a model writes a specification more easily than code, so nobody needs to read it. To check the specification, the team plans to run the model\'s postconditions against the code that it already knows is correct. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the agent write its specification first, because a self-written specification lifts it over no specification at all.',
                claimId: 'agent_specs-25',
                feedback: 'The finding "An agent\'s own specification against an unaided baseline" rules this out.',
            },
            {
                text: 'Skip the review of the model\'s specification, because a model writes a specification more easily than code.',
                claimId: 'agent_specs-23',
                feedback: 'The finding "Writing the specification against writing the code" rules this out.',
            },
            {
                text: 'Accept the postconditions once they hold on the correct code, because that shows that they are complete.',
                claimId: 'agent_specs-76',
                feedback: 'The finding "Correct postconditions against complete postconditions" rules this out.',
            },
            {
                text: 'Write the specification yourself or audit the model\'s draft, check that it constrains all of the behavior and states its input assumptions, and test its postconditions against defective code too.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how to review a requirements document.',
        seeLessonId: 'reviewing-a-requirements-document',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz804Lessons = [exports.formalContractsInTheSpec, exports.gherkinScenariosAsAcceptanceCriteria, exports.aModelWritingItsOwnSpec];
// ---- QUIZ-805: lessons 25 to 27, Drafting & Reviewing Specs. ----
exports.reviewingARequirementsDocument = {
    id: 'reviewing-a-requirements-document',
    area: 'agent_specs',
    title: 'Reviewing a requirements document',
    claimIds: ['agent_specs-64', 'agent_specs-65', 'agent_specs-27', 'agent_specs-67', 'agent_specs-80'],
    headings: {
        idea: 'Can a Model Do the Review?',
        show: 'What Each Review Found',
        apply: 'Running the Review',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team has a thick requirements document and a review meeting that nobody wants to sit through. Someone suggests that a model reads the document instead, since it never gets bored and it never skims page forty. The newest model just came out, so surely it reads best of all. This lesson looks at what models and agents find when they review a requirements document or a design proposal, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'An off-the-shelf LLM reviewing a requirements document finds about half of the issues that expert reviewers find, in four independent studies from 2024 to 2026. The issues that LLM requirement reviewers miss need engineering judgment or cross-referencing, with ten OpenAI and Anthropic models in 2026 and GPT-4 in 2024. The best agent, GPT-5.4, matched 44.4 percent of the critiques that maintainers raised in historical RFC reviews, in one 2026 benchmark. A newer or larger model is not reliably better at reviewing or writing specifications, in results from 2025 and 2026.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-805. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['An off-the-shelf model against expert reviewers of a requirements document', 'About half of the expert-identified issues found', 'Four studies, 2024 to 2026'],
                ['The issues a model reviewer misses against the ones it catches', 'Necessity and correctness issues almost always missed, and GPT-4 could not cross-reference', '2024 and 2026, GPT-4, and ten OpenAI and Anthropic models'],
                ['Agents reviewing a design proposal against the maintainers who reviewed it', 'The best, GPT-5.4, matched 44.4 percent of the critiques', 'One benchmark, 2026, GPT-5.4 best'],
                ['A newer or larger model against an older or smaller one', 'Not reliably better at reviewing or writing specifications', '2025 to 2026, DeepSeek r1, GPT-5 and others'],
            ],
            claimIds: ['agent_specs-64', 'agent_specs-65', 'agent_specs-27', 'agent_specs-67'],
        },
    },
    // QUIZ-805. From the reader's own case (a model reviews the document), to what it misses, to design proposals, to the choice of model.
    findings: [
        {
            heading: 'An off-the-shelf model against expert reviewers of a requirements document',
            text: 'How much of what an expert finds does the model find? An off-the-shelf LLM reviewing a requirements document finds about half of the issues that expert reviewers find. Four independent studies, from 2024 to 2026, found this. In 2026 the best of ten OpenAI and Anthropic models found a median 47 percent of expert-identified issues, with 11 percent false flags. In 2025 ChatGPT and Gemini reached half the effectiveness of human document review, and in 2024 GPT-4-Turbo reported few deficits that rarely matched the sample solution in a replicated inspection experiment.',
            claimId: 'agent_specs-64',
            check: { statement: 'In a 2026 study, the best of ten OpenAI and Anthropic models found most expert-identified issues.', verdict: 'False' },
            badge: 'Four studies, 2024 to 2026',
            withMyth: true,
            aside: {
                heading: 'Precision on one industrial document',
                text: 'Zero-shot GPT-4 on one industrial requirements document reached precision 0.39 on ambiguity and 0.43 on inconsistency. That study is from 2024.',
            },
        },
        {
            heading: 'The issues a model reviewer misses against the ones it catches',
            text: 'So which half slips past the model? The issues that LLM requirement reviewers miss are the ones that need engineering judgment or cross-referencing. Necessity and correctness issues were almost always missed, and GPT-4 could not cross-reference across a document. A 2026 study of ten OpenAI and Anthropic models and a 2024 study of zero-shot GPT-4 on one industrial requirements document found this. GPT-4 did best on incompleteness, with precision 0.61, and temperature changed the error profile only modestly.',
            claimId: 'agent_specs-65',
            check: { statement: 'In 2024, zero-shot GPT-4 cross-referenced requirements across one industrial document well.', verdict: 'False' },
            badge: '2024 and 2026, GPT-4 and ten more models',
        },
        {
            heading: 'Agents reviewing a design proposal against the maintainers who reviewed it',
            text: 'Does a design proposal fare any better than a requirements document? Agents find few of the deficiencies that expert reviewers find in a design proposal. The best, GPT-5.4, matched 44.4 percent of the critiques that maintainers raised in historical RFC reviews of Kubernetes, React, Rust, TVM and vLLM. This comes from one 2026 benchmark, without execution feedback. The about-half rate is not specific to RFCs, as the first finding showed for requirements documents.',
            claimId: 'agent_specs-27',
            check: { statement: 'In one 2026 benchmark, GPT-5.4 matched most critiques that maintainers raised in RFC reviews.', verdict: 'False' },
            badge: 'One benchmark, 2026, GPT-5.4 best',
        },
        {
            heading: 'A newer or larger model against an older or smaller one',
            text: 'So should you wait for the next model? A newer or larger model is not reliably better at reviewing or writing specifications. On requirement review in 2026, progress was non-monotonic across five generations of two model families. In natural-language-to-TLA+ translation across 30 LLMs in 2026, DeepSeek r1 8B beat its 70B variant, and code-specialized models underperformed. The user-story acceptance gap held regardless of model scale in 2025, and GPT-5 was less stable than GPT-5-mini as a story checker in 2026.',
            claimId: 'agent_specs-67',
            check: { statement: 'In a 2026 study across 30 LLMs, DeepSeek r1 8B beat its 70B variant.', verdict: 'True' },
            badge: '2025 to 2026, DeepSeek r1, GPT-5 and others',
        },
    ],
    myth: {
        claimId: 'agent_specs-80',
        heading: 'The myth of the model that takes over the review',
        text: 'The belief goes like this: an off-the-shelf LLM can take over the quality review of a requirements document. We searched the research for this belief and found it contradicted. A 2026 benchmark names the expectation that LLMs can absorb requirement quality assessment, and it finds that the best of ten models caught 47 percent of expert issues. A 2024 review documents renewed enthusiasm for LLMs in requirements engineering and scrutinizes it.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Agents reviewing historical RFCs against the maintainers who reviewed them: what share of the maintainers\' critiques did the best agent match?',
                min: 0, max: 100, low: 44.4, high: 44.4, unit: '%', claimId: 'agent_specs-27',
                reveal: '44.4 percent, by GPT-5.4, in one 2026 benchmark.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants to drop the expert review of its requirements documents and design proposals. The plan is to buy the newest, largest model and let it review every document alone, including whether each requirement is needed and whether the sections agree with each other. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the model take over the review, because it finds most of the issues that experts find.',
                claimId: 'agent_specs-64',
                feedback: 'The finding "An off-the-shelf model against expert reviewers of a requirements document" rules this out.',
            },
            {
                text: 'Trust the model on whether each requirement is needed and correct, and on whether the sections agree.',
                claimId: 'agent_specs-65',
                feedback: 'The finding "The issues a model reviewer misses against the ones it catches" rules this out.',
            },
            {
                text: 'Hand the design proposals to an agent as well, because agents catch most of the critiques that maintainers raise.',
                claimId: 'agent_specs-27',
                feedback: 'The finding "Agents reviewing a design proposal against the maintainers who reviewed it" rules this out.',
            },
            {
                text: 'Pay for the newest, largest model, because a newer or larger model reviews better.',
                claimId: 'agent_specs-67',
                feedback: 'The finding "A newer or larger model against an older or smaller one" rules this out.',
            },
            {
                text: 'Use the model as a first pass beside the expert review, give necessity, correctness and cross-section checks to a person, and pick the model by a trial on your own documents, not by its size or release date.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a model writes and checks individual user stories.',
        seeLessonId: 'checking-user-stories',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.checkingUserStories = {
    id: 'checking-user-stories',
    area: 'agent_specs',
    title: 'Checking user stories',
    claimIds: ['agent_specs-61', 'agent_specs-66', 'agent_specs-68'],
    headings: {
        idea: 'Can a Model Write and Grade the Backlog?',
        show: 'What Each Story Check Found',
        apply: 'Checking the Stories',
        close: 'Boss fight',
    },
    idea: 'Suppose that a product owner asks a model for fifty user stories before lunch, and gets them. Then the same owner asks a model to check the stories, and it hands back a neat score for each one. It looks like a backlog that writes and grades itself, which is suspiciously convenient. This lesson looks at how well models write and check user stories, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'LLM-written user stories match human-written ones on coverage and style, but they are less diverse, less often independent and unique, and meet the acceptance quality criteria less often, in a 2025 study of 10 LLMs that the row does not name and a 2026 study with three named models. On individual user stories, an LLM checker out-recalls the rule-based checker AQUSA but raises more false positives, in studies from 2025 and 2026. GPT-5.1 scoring user stories against INVEST agreed only moderately with experts, rank correlations of about 0.53 to 0.65, in one 2026 replication study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-805. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['LLM-written user stories against human-written ones', 'Same coverage and style, but less diverse, less often independent and unique, and below the acceptance criteria more often', 'Two studies, 2025 and 2026, mostly unnamed models'],
                ['An LLM story checker against a rule-based checker', 'Higher recall, more false positives, so neither suffices alone', 'Three studies, 2025 to 2026, GPT-5-mini, DeepSeek'],
                ['An LLM\'s INVEST scores against expert scores', 'Rank correlations of about 0.53 to 0.65, stricter on Independent and Small', 'One study, 2026, GPT-5.1'],
            ],
            claimIds: ['agent_specs-61', 'agent_specs-66', 'agent_specs-68'],
        },
    },
    // QUIZ-805. From the reader's own case (the model writes the stories), to a check of each story, to a score against INVEST.
    findings: [
        {
            heading: 'LLM-written user stories against human-written ones',
            text: 'Are the stories that a model writes as good as ours? LLM-written user stories match human-written ones on coverage and style, but they are less diverse, less often independent and unique, and meet the acceptance quality criteria less often, whatever the model\'s size. A 2025 study of 10 LLMs against domain experts and students emulating customer interviews found this, and the row does not name those models. A 2026 study with GPT-3.5 Turbo, Gemini 2.0 Flash and Mistral 7B on over 1,000 app reviews adds that LLM stories matched or beat humans on fluency and format.',
            claimId: 'agent_specs-61',
            check: { statement: 'In a 2025 study of 10 LLMs, models not named, the LLM stories were more diverse.', verdict: 'False' },
            badge: 'Two studies, 2025 and 2026, mostly unnamed models',
        },
        {
            heading: 'An LLM story checker against a rule-based checker',
            text: 'Then can a model check the stories one by one? On individual user stories, an LLM checker out-recalls a rule-based checker but raises more false positives, so neither suffices alone. In a 2026 study on 182 industrial stories, GPT-5-mini reached recall 0.81 against the best precision of 0.61 for AQUSA, the rule-based checker, while GPT-5 hallucinated and GPT-4 under-detected. In a 2025 study on 15 stories, DeepSeek reached recall 0.87 against AQUSA precision 0.87. A third study, from 2026, found LLM feedback on elicitation interview scripts broad but over-inclusive against human reviewers.',
            claimId: 'agent_specs-66',
            check: { statement: 'In a 2026 study, GPT-5-mini out-recalled the rule-based checker AQUSA on 182 industrial stories.', verdict: 'True' },
            badge: 'Three studies, 2025 to 2026, GPT-5-mini, DeepSeek',
        },
        {
            heading: 'An LLM\'s INVEST scores against expert scores',
            text: 'What about scoring each story against INVEST? An LLM scoring user stories against INVEST agrees only moderately with experts, with rank correlations of about 0.53 to 0.65, and it scores Independent and Small more strictly. One 2026 replication study found this with GPT-5.1 on 49 industrial stories. Agreement rose after an evaluate-improve-reevaluate cycle, with over 85 percent semantic agreement on most dimensions.',
            claimId: 'agent_specs-68',
            check: { statement: 'In one 2026 study, GPT-5.1 scored Independent and Small more leniently than the experts did.', verdict: 'False' },
            badge: 'One study, 2026, GPT-5.1',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'An LLM\'s INVEST scores against expert scores: what rank correlation with the experts did it reach?',
                min: 0, max: 1, low: 0.53, high: 0.65, unit: '', claimId: 'agent_specs-68',
                reveal: 'About 0.53 to 0.65, with GPT-5.1 in one 2026 study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team has a model draft the user stories for a new feature from interview notes. To check them, a colleague wants to drop the rule-based checker for an LLM checker, and to take the LLM\'s INVEST scores as the expert verdict. What do you do?',
        hook: true,
        options: [
            {
                text: 'Accept the drafted stories as they come, because LLM stories match human ones on coverage and style.',
                claimId: 'agent_specs-61',
                feedback: 'The finding "LLM-written user stories against human-written ones" rules this out.',
            },
            {
                text: 'Drop the rule-based checker, because the LLM checker finds more of the defects.',
                claimId: 'agent_specs-66',
                feedback: 'The finding "An LLM story checker against a rule-based checker" rules this out.',
            },
            {
                text: 'Take the LLM\'s INVEST scores as the expert verdict, with no expert read.',
                claimId: 'agent_specs-68',
                feedback: 'The finding "An LLM\'s INVEST scores against expert scores" rules this out.',
            },
            {
                text: 'Read the drafted stories for independence, uniqueness and acceptance criteria, run both checkers and sort their flags, and treat the INVEST scores as a first opinion for an expert.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a model drafts a requirements document.',
        seeLessonId: 'drafting-requirements-with-a-model',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.draftingRequirementsWithAModel = {
    id: 'drafting-requirements-with-a-model',
    area: 'agent_specs',
    title: 'Drafting requirements with a model',
    claimIds: ['agent_specs-62', 'agent_specs-63', 'agent_specs-72', 'agent_specs-78'],
    headings: {
        idea: 'What Is a Model Draft Worth?',
        show: 'What Each Model Draft Gave',
        apply: 'Drafting the Requirements',
        close: 'Boss fight',
    },
    idea: 'Suppose that you have a blank requirements template and a deadline on Friday. A model can fill the template in a minute, and it never complains about the section on non-functional requirements. The draft looks good, and that is exactly the part that should make you curious. This lesson looks at what a model draft of requirements, rewrites and design rationale is worth, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'A first-draft requirements document from an LLM is rated as good as, or better than, a junior or expert human draft, at a fraction of the time, with GPT-4, GPT-4o and others from 2023 to 2025. The quality of an LLM-drafted specification tracks the quality of what it drafts from, with GPT-4, Claude 3 and Gemini in 2026. LLM rewrites of requirement statements improve most of them, but not all, in two small 2026 studies, and the row does not name a model for either. LLM-written design rationale covers most of what experts argue, recall 0.63 to 0.72, but precision is about 0.27, and 1.6 to 3.2 percent of the extra arguments were misleading, with five LLMs in 2025 that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-805. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A model\'s first-draft requirements document against a human draft', 'Rated as good as, or better than, a junior or expert draft, at a fraction of the time', '2023 to 2025, GPT-4, GPT-4o and others'],
                ['A draft from detailed requirement descriptions against one from user stories alone', 'High-quality BDD scenarios from detailed descriptions, low-quality ones from user stories alone', 'Three studies, 2025 to 2026, GPT-4 and others'],
                ['A model\'s rewrite of a requirement statement against the original', '70 percent of rewrites improved the story, 10 percent made it worse', 'Two 2026 studies, the row names no model'],
                ['Model-written design rationale against expert rationale', 'Recall 0.63 to 0.72, precision about 0.27, and 1.6 to 3.2 percent of the extra arguments misleading', '2025, five models not named'],
            ],
            claimIds: ['agent_specs-62', 'agent_specs-63', 'agent_specs-72', 'agent_specs-78'],
        },
    },
    // QUIZ-805. From the reader's own case (a first draft), to what the draft depends on, to rewrites of statements, to rationale for a decision.
    findings: [
        {
            heading: 'A model\'s first-draft requirements document against a human draft',
            text: 'Is a model draft worth having at all? A first-draft requirements document from an LLM is rated as good as, or better than, a junior or expert human draft, at a fraction of the time. GPT-4 matched an entry-level engineer\'s requirements document in 2024, and a modular agent with GPT-4o, LLaMA 3 and DeepSeek-R1 beat entry-level engineers in 2025. An unnamed 2025 model scored 1.12 higher on alignment and 10.2 percent higher on completeness than a human expert at 720 times the speed, yet raters credited the better-aligned documents to the human. These are small or single systems, rated by people, not by downstream outcome, and an industrial 2025 report found that the drafts often needed human revision.',
            claimId: 'agent_specs-62',
            check: { statement: 'In a 2025 study, raters credited the better-aligned documents to the model, not the human expert.', verdict: 'False' },
            badge: '2023 to 2025, GPT-4, GPT-4o and others',
        },
        {
            heading: 'A draft from detailed requirement descriptions against one from user stories alone',
            text: 'So what decides how good the draft is? The quality of an LLM-drafted specification tracks the quality of what it drafts from. Detailed requirement descriptions gave high-quality BDD scenarios, while user stories alone gave low-quality ones, with GPT-4, Claude 3 and Gemini on 500 user stories from four proprietary products in 2026. In a second 2026 study, o3-mini and DeepSeek R1 requirement quality varied with the clarity of the issue title. In 2025, the functional design specifications of three LLMs depended highly on their inputs in an IT consultancy.',
            claimId: 'agent_specs-63',
            check: { statement: 'In a 2026 study, user stories alone gave GPT-4, Claude 3 and Gemini high-quality BDD scenarios.', verdict: 'False' },
            badge: 'Three studies, 2025 to 2026, GPT-4 and others',
        },
        {
            heading: 'A model\'s rewrite of a requirement statement against the original',
            text: 'Can the model at least polish the statements that you already have? LLM rewrites of requirement statements improve most of them, but not all. Stakeholders rated rewrites of their own statements higher on intent, readability and unambiguity, and in expert review 70 percent of rewrites improved the story while 10 percent made it worse. Two small 2026 studies found this, one with 26 participants and 130 self-rated statements, and one Spanish-language pipeline on 100 stories with 30 paired expert reviews. The abstract of the first study does not name the model, and the row does not name one for the second.',
            claimId: 'agent_specs-72',
            check: { statement: 'In a 2026 expert review, model not named in the row, 10 percent of model rewrites made the story worse.', verdict: 'True' },
            badge: 'Two 2026 studies, the row names no model',
            aside: {
                heading: 'Generated acceptance criteria',
                text: 'In the Spanish-language pipeline, the generated acceptance criteria were correct in 86.7 percent. That study was small too.',
            },
        },
        {
            heading: 'Model-written design rationale against expert rationale',
            text: 'How far up can the drafting go, all the way to the reasons behind an architecture decision? LLM-written design rationale for an architecture decision covers most of what experts argue, with recall of 0.63 to 0.72. But most of what it says is not in the expert rationale, with precision of about 0.27. Most of those extra arguments were helpful, and 1.6 to 3.2 percent were misleading. A 2025 study of five LLMs with zero-shot, chain-of-thought and agent strategies on 100 Stack Overflow and GitHub architecture problems found this, and the row does not name the models.',
            claimId: 'agent_specs-78',
            check: { statement: 'In a 2025 study, models not named, none of the extra arguments in model-written rationale misled.', verdict: 'False' },
            badge: '2025, five models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A model\'s rewrite of a requirement statement against the original: in expert review, what share of the rewrites improved the story?',
                min: 0, max: 100, low: 70, high: 70, unit: '%', claimId: 'agent_specs-72',
                reveal: '70 percent improved it, and 10 percent made it worse, in 2026 expert review, and the row does not name the model.',
            },
            {
                question: 'Model-written design rationale against expert rationale: what share of the extra arguments were misleading?',
                min: 0, max: 30, low: 1.6, high: 3.2, unit: '%', claimId: 'agent_specs-78',
                reveal: '1.6 to 3.2 percent, in a 2025 study of five LLMs that the row does not name.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team asks a model to draft its next requirements document from a list of bare user stories. The plan is to accept every statement that the model rewrites, and to paste the model\'s design rationale into the architecture decision record unread. One senior engineer would rather skip the model and write the whole draft by hand. What do you do?',
        hook: true,
        options: [
            {
                text: 'Write the whole draft by hand, because a model draft is rated below a junior engineer\'s draft.',
                claimId: 'agent_specs-62',
                feedback: 'The finding "A model\'s first-draft requirements document against a human draft" rules this out.',
            },
            {
                text: 'Give the model only the bare user stories, because it fills in the missing detail itself.',
                claimId: 'agent_specs-63',
                feedback: 'The finding "A draft from detailed requirement descriptions against one from user stories alone" rules this out.',
            },
            {
                text: 'Accept every rewritten statement, because a model rewrite never makes a statement worse.',
                claimId: 'agent_specs-72',
                feedback: 'The finding "A model\'s rewrite of a requirement statement against the original" rules this out.',
            },
            {
                text: 'Paste the rationale into the record unread, because none of its extra arguments mislead.',
                claimId: 'agent_specs-78',
                feedback: 'The finding "Model-written design rationale against expert rationale" rules this out.',
            },
            {
                text: 'Let the model draft from detailed requirement descriptions, read each rewrite and keep only the ones that improve the statement, and read the rationale for misleading arguments before it goes into the record.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a model elicits requirements in an interview.',
        seeLessonId: 'eliciting-requirements-with-a-model',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz805Lessons = [exports.reviewingARequirementsDocument, exports.checkingUserStories, exports.draftingRequirementsWithAModel];
// ---- QUIZ-806: lessons 28 and 29, Drafting & Reviewing Specs, and lesson 30, Spec-Driven Workflow. ----
exports.elicitingRequirementsWithAModel = {
    id: 'eliciting-requirements-with-a-model',
    area: 'agent_specs',
    title: 'Eliciting requirements with a model',
    claimIds: ['agent_specs-69', 'agent_specs-71', 'agent_specs-70'],
    headings: {
        idea: 'Can a Model Run the Interview?',
        show: 'What the Model Did in Elicitation',
        apply: 'Eliciting Requirements',
        close: 'Boss fight',
    },
    idea: 'Suppose that your product owner is busy, so someone suggests that a chatbot interviews the stakeholders instead. It never gets tired, it never forgets to take notes, and it never needs a meeting room. Or you keep the human interviews and ask a model to turn the transcripts into requirements. This lesson looks at what a model does well and badly in requirements elicitation, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'An LLM interviewer surfaces explicit requirements well but elicits fewer than half of the implicit requirements of a user, and its effective questions arrive late, in a 2026 study of seven LLMs that the row does not name, with simulated users. LLM-generated follow-up questions were no worse than human-written ones on clarity, relevance and informativeness, and beat them when guided by known interviewer-mistake types, in one 2025 study with GPT-4o. Elicitation from an interview transcript alone under-covers non-functional requirements, and adding the artifacts of an analogous system and a softgoal graph raised NFR F1 from 37 to 67 percent for ChatGPT-5 and from 33 to 62 percent for DeepSeek-V3, in small 2026 case studies.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-806. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['An LLM interviewer on explicit against implicit requirements', 'Explicit requirements surfaced well, fewer than half of the implicit ones, and effective questions came late', 'Seven models not named, simulated users, 2026'],
                ['Model follow-up questions against human-written ones', 'No worse on clarity, relevance and informativeness, and better when guided by interviewer-mistake types', 'One study, GPT-4o, 2025'],
                ['A transcript alone against a transcript with an analogous system', 'NFR F1 rose from 37 to 67 percent for ChatGPT-5 and from 33 to 62 percent for DeepSeek-V3', 'ChatGPT-5 and DeepSeek-V3, small case studies, 2026'],
            ],
            claimIds: ['agent_specs-69', 'agent_specs-71', 'agent_specs-70'],
        },
    },
    // QUIZ-806. From the reader's own case (the model runs the interview), to the smaller role of drafting follow-up questions, to the extraction from a transcript and what it misses.
    findings: [
        {
            heading: 'An LLM interviewer on explicit against implicit requirements',
            text: 'Can a model run the requirements interview for you? An LLM interviewer surfaces explicit requirements well, but it elicits fewer than half of the implicit requirements of a user, and its effective questions arrive late in the dialogue. A 2026 study found this with seven LLMs on 101 website elicitation scenarios and a validated simulated user, and the row does not name the models. A related 2026 agent from the same group gained 33 percent on implicit-requirement elicitation by following an experience ontology, and a 2025 interview bot made about as many interviewer errors as humans in 33 simulated interviews. Every one of these studies used simulated stakeholders, not real ones.',
            claimId: 'agent_specs-69',
            check: { statement: 'In a 2026 study of seven models not named, the LLM interviewer elicited most implicit requirements.', verdict: 'False' },
            badge: 'Seven models not named, simulated users, 2026',
        },
        {
            heading: 'Model follow-up questions against human-written ones',
            text: 'What if the model only drafts the follow-up questions for the interview? LLM-generated follow-up questions for an elicitation interview are no worse than human-written ones on clarity, relevance and informativeness. They beat the human-written ones when known types of interviewer mistake guide them. One 2025 study found this with GPT-4o in two controlled experiments.',
            claimId: 'agent_specs-71',
            check: { statement: 'In one 2025 study with GPT-4o, model follow-up questions were worse than human ones on clarity.', verdict: 'False' },
            badge: 'One study, GPT-4o, 2025',
        },
        {
            heading: 'A transcript alone against a transcript with an analogous system',
            text: 'What does a model miss when it works from the interview transcript alone? Elicitation from an interview transcript alone under-covers non-functional requirements. Adding the artifacts of an analogous system and a softgoal graph raised NFR F1 from 37 to 67 percent for ChatGPT-5 and from 33 to 62 percent for DeepSeek-V3. Four 2026 LLMs took part, among them Claude Sonnet 4.6, which reached full NFR recall, in small case studies from one research group, and the row does not name every model.',
            claimId: 'agent_specs-70',
            check: { statement: 'In 2026 case studies, adding the artifacts of an analogous system and a softgoal graph raised NFR F1 for ChatGPT-5.', verdict: 'True' },
            badge: 'ChatGPT-5 and DeepSeek-V3, small case studies, 2026',
            aside: {
                heading: 'Where the baseline came from',
                text: 'The transcript-only baseline method came from a 2025 study by the same research group, with ChatGPT-4 and DeepSeek-V3. That study found weak handling of ambiguity and categorization. The 37 and 33 percent start values are the 2026 results for ChatGPT-5 and DeepSeek-V3.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A transcript with an analogous system and a softgoal graph: from 37 percent, to what NFR F1 did ChatGPT-5 rise?',
                min: 0, max: 100, low: 67, high: 67, unit: '%', claimId: 'agent_specs-70',
                reveal: '67 percent, in small 2026 case studies.',
            },
            {
                question: 'The same addition for DeepSeek-V3: from 33 percent, to what NFR F1 did it rise?',
                min: 0, max: 100, low: 62, high: 62, unit: '%', claimId: 'agent_specs-70',
                reveal: '62 percent, in the same small 2026 case studies.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team wants a model to take over requirements elicitation for a new product. The plan is to let an LLM interviewer run the stakeholder sessions alone, to write every follow-up question by hand because a model writes worse ones, and to extract the requirements from the transcripts alone. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the LLM interviewer run the sessions alone, because it surfaces the implicit requirements as well as the explicit ones.',
                claimId: 'agent_specs-69',
                feedback: 'The finding "An LLM interviewer on explicit against implicit requirements" rules this out.',
            },
            {
                text: 'Write every follow-up question by hand, because the follow-up questions of a model are worse than human-written ones.',
                claimId: 'agent_specs-71',
                feedback: 'The finding "Model follow-up questions against human-written ones" rules this out.',
            },
            {
                text: 'Extract the requirements from the transcripts alone, because the non-functional requirements come through with the rest.',
                claimId: 'agent_specs-70',
                feedback: 'The finding "A transcript alone against a transcript with an analogous system" rules this out.',
            },
            {
                text: 'Let the model draft follow-up questions guided by known interviewer mistakes, keep a person on the implicit needs, and give the extraction the artifacts of an analogous system.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a requirement becomes a formal specification.',
        seeLessonId: 'from-requirements-to-formal-logic',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.fromRequirementsToFormalLogic = {
    id: 'from-requirements-to-formal-logic',
    area: 'agent_specs',
    title: 'From requirements to formal logic',
    claimIds: ['agent_specs-73', 'agent_specs-75', 'agent_specs-74', 'agent_specs-77'],
    headings: {
        idea: 'Can a Model Write the Formal Spec?',
        show: 'What Each Way of Formalizing Did',
        apply: 'Formalizing Requirements',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team builds software for a safety-critical device, and the auditor wants the requirements in a formal specification language. Nobody on the team enjoys writing TLA+, and a model writes code all day, so why not formal logic too? It sounds like a weekend saved. This lesson looks at how models translate requirements into formal specification languages, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'A general LLM translating natural-language requirements directly into a formal specification language is unreliable: across 30 LLMs that the row does not name, at most 8.6 percent of TLA+ specifications were semantically correct in 2026, and the gap is smaller for simpler logics. A small fine-tuned model matches or beats a large general model prompted with examples, such as fine-tuned T5 at 46.4 percent against 2 percent for few-shot GPT-3.5 in 2024. Splitting a requirement into small sub-specifications that a person checks one at a time gave 1.57 times the accuracy with up to 10.83 times less manual validation, in studies from 2024 to 2026. Disagreement between independent formalizations of one requirement is a usable ambiguity signal, in one 2026 study with the model not named, but agreement does not show that a requirement is clear.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-806. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Direct translation by general models into TLA+ and CTL', 'At most 8.6 percent of TLA+ specifications semantically correct, and a smaller gap for simpler logics', '30 models not named, 2026, and more'],
                ['A small fine-tuned model against a large prompted model', 'The fine-tuned model matched or beat the general model with examples', 'T5, Mistral and others, 2024 to 2026'],
                ['Small sub-specifications checked one at a time against whole requirements', '1.57 times the accuracy, with up to 10.83 times less manual validation', 'Three studies, 2024 to 2026, one with GPT-4o'],
                ['Disagreeing formalizations against agreeing ones', 'Disagreement flagged requirements with several readings, and agreement did not show clarity', 'One study, 2026, model not named'],
            ],
            claimIds: ['agent_specs-73', 'agent_specs-75', 'agent_specs-74', 'agent_specs-77'],
        },
    },
    // QUIZ-806. From the reader's own case (a general model translates directly), to a smaller model, to a person in the loop, to the limit of one check.
    findings: [
        {
            heading: 'Direct translation by general models into TLA+ and CTL',
            text: 'Can you ask a general model to write the formal specification straight from the requirement? A general LLM translating natural-language requirements directly into a formal specification language is unreliable. Across 30 LLMs, at most 8.6 percent of TLA+ specifications were semantically correct, in a 2026 study of 205 specifications, and the row does not name the models. In 2026, the best CTL method reached 47.6 percent strict accuracy, with errors in quantifiers and multi-clause scoping. A 2026 study of six LLMs on 15 requirements found practically useful NL-to-LTL performance, so the gap is smaller for simpler logics.',
            claimId: 'agent_specs-73',
            check: { statement: 'In a 2026 study of 30 models not named, most direct TLA+ translations were semantically correct.', verdict: 'False' },
            badge: '30 models not named, 2026, and more',
        },
        {
            heading: 'A small fine-tuned model against a large prompted model',
            text: 'So does a bigger general model do better at the translation? For translation into a formal specification language, a small fine-tuned model matches or beats a large general model prompted with examples. On NL-to-CTL in 2024, fine-tuned T5 reached 46.4 percent against 2 percent for few-shot GPT-3.5. In 2026, fine-tuned Mistral beat few-shot GPT-4 on strict CTL accuracy, and fine-tuned 3B to 7B models reached 0.84 semantic accuracy on ATL against 0.86 for the best few-shot proprietary model, which the row does not name.',
            claimId: 'agent_specs-75',
            check: { statement: 'In 2024, fine-tuned T5 beat few-shot GPT-3.5 on translation into CTL.', verdict: 'True' },
            badge: 'T5, Mistral and others, 2024 to 2026',
        },
        {
            heading: 'Small sub-specifications checked one at a time against whole requirements',
            text: 'What if a person checks the translation, one small piece at a time? Splitting a requirement into small sub-specifications that a person checks one at a time raises formalization accuracy and cuts validation effort. The row reports 1.57 times the accuracy with up to 10.83 times less manual validation. Its sources are a 2026 study on five safety-critical requirement datasets, Req2LTL at 88.4 percent semantic accuracy on aerospace requirements with GPT-4o in 2025, and SynthTL, which reduced oracle effort on the AMBA AHB protocol in 2024. Two of the three share an author, each tool is compared with its own baselines, and the row names a model only for Req2LTL.',
            claimId: 'agent_specs-74',
            check: { statement: 'In studies from 2024 to 2026, checking small sub-specifications one at a time raised the validation effort.', verdict: 'False' },
            badge: 'Three studies, 2024 to 2026, one with GPT-4o',
        },
        {
            heading: 'Disagreeing formalizations against agreeing ones',
            text: 'And how do you find the requirement that has more than one reading? Disagreement between independent formalizations of one requirement is a usable ambiguity signal. Requirements with several readings produced formalizations that an SMT solver proved inequivalent, in one 2026 study of medical-device safety requirements for hemodialysis, and the row does not name the model. In the same study, concrete SMT counterexamples raised verified accuracy from 55.4 to 98.5 percent. The signal works one way only: 2026 code models often collapse onto one wrong reading, so agreement between samples does not show that a requirement is clear.',
            claimId: 'agent_specs-77',
            check: { statement: 'In 2026 studies, agreement between formalizations or samples showed that a requirement was clear.', verdict: 'False' },
            badge: 'One study, 2026, model not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Direct translation into TLA+ across 30 LLMs: at most, what share of the specifications was semantically correct?',
                min: 0, max: 100, low: 8.6, high: 8.6, unit: '%', claimId: 'agent_specs-73',
                reveal: 'At most 8.6 percent, in a 2026 study of 30 models that the row does not name.',
            },
            {
                question: 'Small sub-specifications that a person checks one at a time: how many times the formalization accuracy?',
                min: 0, max: 5, low: 1.57, high: 1.57, unit: ' times', claimId: 'agent_specs-74',
                reveal: '1.57 times the accuracy, with up to 10.83 times less manual validation, in studies from 2024 to 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team must turn the natural-language requirements of a safety-critical device into a formal specification. The plan is to prompt the largest general model with a few examples, translate each requirement whole in one pass, check the result only at the end, and keep one formalization for each requirement. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the direct translation of the general model, because a strong model gets formal specifications right.',
                claimId: 'agent_specs-73',
                feedback: 'The finding "Direct translation by general models into TLA+ and CTL" rules this out.',
            },
            {
                text: 'Pay for the largest general model, because a small fine-tuned model cannot match it on this translation.',
                claimId: 'agent_specs-75',
                feedback: 'The finding "A small fine-tuned model against a large prompted model" rules this out.',
            },
            {
                text: 'Translate each requirement whole and check it at the end, because a split into small pieces only adds manual work.',
                claimId: 'agent_specs-74',
                feedback: 'The finding "Small sub-specifications checked one at a time against whole requirements" rules this out.',
            },
            {
                text: 'Keep one formalization for each requirement, because a comparison of independent formalizations tells you nothing about ambiguity.',
                claimId: 'agent_specs-77',
                feedback: 'The finding "Disagreeing formalizations against agreeing ones" rules this out.',
            },
            {
                text: 'Split each requirement into small sub-specifications that a person checks one at a time, try a small fine-tuned model, and compare independent formalizations to flag requirements with several readings.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how experienced developers use specifications in their work.',
        seeLessonId: 'how-experienced-developers-use-specs',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howExperiencedDevelopersUseSpecs = {
    id: 'how-experienced-developers-use-specs',
    area: 'agent_specs',
    title: 'How experienced developers use specs',
    claimIds: ['agent_specs-44', 'agent_specs-55', 'agent_specs-56'],
    headings: {
        idea: 'Do the Experts Press the Button and Walk Away?',
        show: 'What Practitioners Reported',
        apply: 'Working From Specs',
        close: 'Boss fight',
    },
    idea: 'Suppose that you read a launch post for a spec-driven tool, and the demo looks like magic. A developer writes a specification, presses a button, and goes for coffee while the agent builds the feature. You start to wonder whether the people who use these tools every day really work like that. This lesson looks at how experienced developers use specifications with agents, in qualitative studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Experienced developers do not hand off whole tasks: they keep control of design and planning and treat specifications as artifacts that they test and version alongside code, in qualitative studies from 2025 and 2026, and the row names no model. Practitioners apply spec-driven development selectively, mainly to new features, rather than to every change, in a 2026 interview and repository study and a 2026 practice report. Practitioners check the specification against the code mainly when a change is finished, not continuously, and the implementation detail in specifications helps agents, but the authors say that it may make the specifications decay, in the same 2026 study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-806. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Handing off the whole task against keeping design and planning', 'They kept design and planning, and tested and versioned the specifications with the code', 'Qualitative studies, 2025 to 2026, models not named'],
                ['New features against every change', 'Spec-driven development mainly for new features, not for every change', 'Interviews and repositories, 2026, no model named'],
                ['Checking at the end of a change against checking continuously', 'Checks mainly at the end of a change, and implementation detail that may make specifications decay', 'Same 2026 study, no model named'],
            ],
            claimIds: ['agent_specs-44', 'agent_specs-55', 'agent_specs-56'],
        },
    },
    // QUIZ-806. From the reader's own case (hand off the whole task), to which changes get a specification, to when the specification is checked and how it decays.
    findings: [
        {
            heading: 'Handing off the whole task against keeping design and planning',
            text: 'Do experienced developers hand a whole task to the agent and walk away? They do not: they keep control of design and planning, and they treat specifications as artifacts that they test and version alongside the code. Studies with 13 field observations and 99 surveys on 2025 agents, and with 20 interviews and 80 surveys across 12 organizations in 2026, found this, and the row names no model. A 2026 industry practice report adds that upstream errors in research and planning compound across later phases, and it recommends front-loaded human review. All of this is qualitative practitioner experience, without metrics.',
            claimId: 'agent_specs-44',
            check: { statement: 'In 2025 and 2026 studies, experienced developers handed whole tasks, design included, to the agent.', verdict: 'False' },
            badge: 'Qualitative studies, 2025 to 2026, models not named',
        },
        {
            heading: 'New features against every change',
            text: 'So do they write a specification for every change? Practitioners apply spec-driven development selectively, mainly to new features, rather than to every change. A 2026 study of 21 practitioner interviews, 8 of them with tool makers, plus Reddit threads and 266 repositories found this. A 2026 practice report on four projects, with a legacy case, also recommends starting with new features. Both are qualitative, and neither names a model.',
            claimId: 'agent_specs-55',
            check: { statement: 'In a 2026 study, practitioners applied spec-driven development to every change, not mainly to new features.', verdict: 'False' },
            badge: 'Interviews and repositories, 2026, no model named',
        },
        {
            heading: 'Checking at the end of a change against checking continuously',
            text: 'And once the code exists, when do they check it against the specification? Practitioners check the specification against the code mainly when a change is finished, not continuously. The implementation detail that they put in specifications helps agents, but the authors say that it may make the specifications decay. The same 2026 interview and repository study found this, and it is qualitative with no model named.',
            claimId: 'agent_specs-56',
            check: { statement: 'In a 2026 study, practitioners checked the specification against the code continuously during each change.', verdict: 'False' },
            badge: 'Same 2026 study, no model named',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your team started spec-driven work with a coding agent six months ago. The specifications of the oldest features no longer match the code, and nobody noticed until a release went wrong. Find what made the specifications fall out of date.',
        illustrative: true,
        clues: [
            { label: 'The run logs', text: 'The logs show that the agent read the current specification before each change.' },
            { label: 'The change list', text: 'The team wrote specifications only for new features, not for bug fixes or small changes.' },
            { label: 'The specification files', text: 'The specifications list class names, function signatures and file paths, and the team compared them with the code only when a change was finished.' },
            {
                label: 'The 2026 interview and repository study, on checks', claimId: 'agent_specs-56',
                text: 'In a 2026 study, practitioners checked specifications against code mainly when a change was finished, and the authors say that implementation detail may make specifications decay.',
            },
            {
                label: 'The 2026 interview and repository study, on changes', claimId: 'agent_specs-55',
                text: 'In the same 2026 study, practitioners applied spec-driven development mainly to new features, not to every change.',
            },
            {
                label: 'The 2025 and 2026 field studies', claimId: 'agent_specs-44',
                text: 'In studies from 2025 and 2026, experienced developers treated specifications as artifacts that they test and version alongside code.',
            },
        ],
        suspects: ['The agent ignored the specifications', 'The team wrote specifications for too many changes', 'Implementation detail in the specifications, checked only at the end of a change'],
        culprit: 2,
        solution: 'Implementation detail in the specifications, checked only at the end of a change. The run logs rule out an agent that ignored the specifications, and the change list shows specifications for new features only, which rules out too many specifications. In a 2026 study, practitioners checked specifications mainly when a change was finished, and the authors say that implementation detail may make specifications decay.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team starts spec-driven work with a coding agent. The lead plans to hand each whole task to the agent, design and planning included, and to require a full specification for every change, bug fixes too. The specifications will be packed with implementation detail and filed away once the agent starts. What do you do?',
        hook: true,
        options: [
            {
                text: 'Hand each whole task to the agent, design and planning included, because experienced developers work that way.',
                claimId: 'agent_specs-44',
                feedback: 'The finding "Handing off the whole task against keeping design and planning" rules this out.',
            },
            {
                text: 'Write a full specification for every change, bug fixes included, because practitioners apply spec-driven development to every change.',
                claimId: 'agent_specs-55',
                feedback: 'The finding "New features against every change" rules this out.',
            },
            {
                text: 'Pack each specification with implementation detail and never look at it again, because the detail only helps the agent.',
                claimId: 'agent_specs-56',
                feedback: 'The finding "Checking at the end of a change against checking continuously" rules this out.',
            },
            {
                text: 'Keep design and planning with the team, start with specifications for new features, test and version the specifications with the code, and check them against the code during each change, so that their implementation detail does not decay unseen.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover where spec-first work moves the effort.',
        seeLessonId: 'spec-first-moves-the-effort',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz806Lessons = [exports.elicitingRequirementsWithAModel, exports.fromRequirementsToFormalLogic, exports.howExperiencedDevelopersUseSpecs];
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
        seeLessonId: 'when-the-spec-and-the-code-drift',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz807Lessons = [exports.specFirstMovesTheEffort, exports.theModelBehindTheSpec, exports.oneSpecTwoAgents];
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
