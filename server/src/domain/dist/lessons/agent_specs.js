"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz806Lessons = exports.howExperiencedDevelopersUseSpecs = exports.fromRequirementsToFormalLogic = exports.elicitingRequirementsWithAModel = exports.quiz797Lessons = exports.theRightDetailNotMoreDetail = exports.theShapeOfASpec = exports.whatAnIssueNeedsForAnAgent = void 0;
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
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz806Lessons = [exports.elicitingRequirementsWithAModel, exports.fromRequirementsToFormalLogic, exports.howExperiencedDevelopersUseSpecs];
