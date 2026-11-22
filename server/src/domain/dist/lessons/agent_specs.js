"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz805Lessons = exports.draftingRequirementsWithAModel = exports.checkingUserStories = exports.reviewingARequirementsDocument = exports.quiz797Lessons = exports.theRightDetailNotMoreDetail = exports.theShapeOfASpec = exports.whatAnIssueNeedsForAnAgent = void 0;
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
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz805Lessons = [exports.reviewingARequirementsDocument, exports.checkingUserStories, exports.draftingRequirementsWithAModel];
