"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz804Lessons = exports.aModelWritingItsOwnSpec = exports.gherkinScenariosAsAcceptanceCriteria = exports.formalContractsInTheSpec = exports.quiz797Lessons = exports.theRightDetailNotMoreDetail = exports.theShapeOfASpec = exports.whatAnIssueNeedsForAnAgent = void 0;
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
    // QUIZ-804. No seeLessonId: the next lesson, reviewing-a-requirements-document, is in QUIZ-805 and does not exist in this batch (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover how to review a requirements document.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz804Lessons = [exports.formalContractsInTheSpec, exports.gherkinScenariosAsAcceptanceCriteria, exports.aModelWritingItsOwnSpec];
