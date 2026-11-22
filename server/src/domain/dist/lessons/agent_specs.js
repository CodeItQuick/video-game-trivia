"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz803Lessons = exports.testsAsTheSpecification = exports.theRegressionSuiteAsDone = exports.tellingTheAgentToWriteTests = exports.quiz797Lessons = exports.theRightDetailNotMoreDetail = exports.theShapeOfASpec = exports.whatAnIssueNeedsForAnAgent = void 0;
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
    // QUIZ-803. No seeLessonId: the next lesson of the group, formal-contracts-in-the-spec, comes in QUIZ-804 (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover formal contracts written into the specification.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz803Lessons = [exports.tellingTheAgentToWriteTests, exports.theRegressionSuiteAsDone, exports.testsAsTheSpecification];
