"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz834Lessons = exports.aHumanPartnerOrAnAiPartner = exports.whatLearnersThinkTheyLearned = exports.structureAroundTheTool = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
// The lessons of AI-Assisted Workflow, in twelve batches (E58). The plan is
// docs/notes/2026-11-24-ai-workflow-lesson-plan.md. Each batch writes its
// lessons in its own marked section and exports its own array.
// ---- QUIZ-828: lessons 1 to 3, Productivity & Measurement. ----
exports.theSizeOfTheSpeedGain = {
    id: 'the-size-of-the-speed-gain',
    area: 'ai_workflow',
    title: 'The size of the speed gain',
    claimIds: ['ai_workflow-01', 'ai_workflow-49', 'ai_workflow-02'],
    headings: {
        idea: 'How Much Faster Does the Team Get?',
        show: 'What Each Study Measured',
        apply: 'Planning on the Gain',
        close: 'Boss fight',
    },
    idea: 'Suppose that your manager reads a headline about AI coding tools and asks you for one number: how much faster will the team get? It is a fair question, and every vendor has an answer ready. The trouble is that the studies do not agree on one number, and each one measured something different. This lesson looks at the size of the speed gain in trials and across studies, in research from 2019 to 2026.',
    show: {
        illustrative: false,
        alt: 'Access to an AI code completion tool increased completed tasks by 26.08 percent, pooled across three field randomized trials with 4,867 developers, with Copilot-era code completion from 2022 to 2023. On a feature task in an unfamiliar Java web application, AI assistance cut median completion time by 30.7 percent, and habitual AI users gained an estimated 55.9 percent, in a 2026 study of 151 participants with assistants such as Copilot and Cursor, not randomized. Across 23 studies from 2019 to 2025, the productivity effect was moderate, g = 0.33, larger in controlled experiments and smaller in open-source and enterprise settings.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-828. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Access to a completion tool against no access', 'Completed tasks rose by 26.08 percent, pooled across three field trials', 'Copilot-era completion, 2022 to 2023'],
                ['One feature task with AI help against one without', 'Median completion time fell by 30.7 percent, and habitual AI users gained an estimated 55.9 percent', '151 participants, 2026, Copilot and Cursor, not randomized'],
                ['Controlled experiments against open-source and enterprise settings', 'A moderate effect, g = 0.33, larger in controlled experiments and smaller in open-source and enterprise settings', '23 studies, 2019 to 2025, Codex to 2025 assistants'],
            ],
            claimIds: ['ai_workflow-01', 'ai_workflow-49', 'ai_workflow-02'],
        },
    },
    // QUIZ-828. From the reader's own case (the field trials behind the headline), to one task and the habits of its users, to the spread across studies.
    findings: [
        {
            heading: 'Access to a completion tool against no access',
            text: 'What happens to the work when developers get an AI code completion tool? Access to the tool increased completed tasks by 26.08 percent, pooled across three field randomized trials with 4,867 developers. The trials used Copilot-era code completion from 2022 to 2023, and the row does not name the model. The standard error was 10.3 points, and the results varied between the three firms.',
            claimId: 'ai_workflow-01',
            check: { statement: 'In three field trials of 2022 to 2023, access to a completion tool lowered completed tasks.', verdict: 'False' },
            badge: 'Three field trials, 2022 to 2023, Copilot era',
            aside: {
                heading: 'Two more trials',
                text: 'Two further randomized trials agree in direction. One found developers 55.8 percent faster on one greenfield task with 2022 Copilot. The other found about 21 percent on an enterprise task with Google internal tools in 2024.',
            },
        },
        {
            heading: 'One feature task with AI help against one without',
            text: 'How large is the gain on one real feature task? On a feature task in an unfamiliar Java web application, AI assistance cut median completion time by 30.7 percent. Habitual AI users gained an estimated 55.9 percent. The study ran in 2026 with 151 participants, 95 percent of them professional, and assistants such as Copilot and Cursor. Phase 1 of the study is observational, not randomized.',
            claimId: 'ai_workflow-49',
            check: { statement: 'In a 2026 study of 151 participants, habitual AI users gained an estimated 55.9 percent.', verdict: 'True' },
            badge: '151 participants, 2026, Copilot and Cursor, not randomized',
        },
        {
            heading: 'Controlled experiments against open-source and enterprise settings',
            text: 'So which number do you give your manager? Across studies, the productivity effect of AI coding assistance is moderate, g = 0.33, with substantial heterogeneity. The effect is larger in controlled experiments and smaller in open-source and enterprise settings. The meta-analysis covers 23 studies and 27 effect sizes from 2019 to 2025, so it mixes model generations from Codex to 2025 assistants. A systematic review counts 187 distinct productivity markers, which is why single numbers do not compare.',
            claimId: 'ai_workflow-02',
            check: { statement: 'A meta-analysis of studies from 2019 to 2025 found a larger effect in controlled experiments than in enterprise settings.', verdict: 'True' },
            badge: 'Meta-analysis of 23 studies, 2019 to 2025',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Access to an AI code completion tool, in three field trials: by how many percent did completed tasks rise?',
                min: 0, max: 100, low: 26.08, high: 26.08, unit: '%', claimId: 'ai_workflow-01',
                reveal: 'By 26.08 percent, pooled across three field trials of 2022 to 2023 with 4,867 developers.',
            },
            {
                question: 'A feature task in an unfamiliar Java web application: by how many percent did AI assistance cut the median completion time?',
                min: 0, max: 100, low: 30.7, high: 30.7, unit: '%', claimId: 'ai_workflow-49',
                reveal: 'By 30.7 percent, in a 2026 study of 151 participants with assistants such as Copilot and Cursor.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your manager plans next year on one number: the largest speed gain from a single controlled experiment. The plan applies that number to the open-source and enterprise work of the whole team, and to every developer alike. A colleague says that AI tools are hype, and that the plan needs no gain at all. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect no rise in completed tasks, because AI completion tools are hype.',
                claimId: 'ai_workflow-01',
                feedback: 'The finding "Access to a completion tool against no access" rules this out.',
            },
            {
                text: 'Expect the same time saving for every developer, whatever their habits with AI tools.',
                claimId: 'ai_workflow-49',
                feedback: 'The finding "One feature task with AI help against one without" rules this out.',
            },
            {
                text: 'Plan the open-source and enterprise work on the largest gain from one controlled experiment.',
                claimId: 'ai_workflow-02',
                feedback: 'The finding "Controlled experiments against open-source and enterprise settings" rules this out.',
            },
            {
                text: 'Plan for a moderate gain that changes with the setting and the developer, and measure it on your own work.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the quality or maintainability of AI-written code, or what developers believe that they gained.',
        seeLessonId: 'what-developers-think-they-gained',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatDevelopersThinkTheyGained = {
    id: 'what-developers-think-they-gained',
    area: 'ai_workflow',
    title: 'What developers think they gained',
    claimIds: ['ai_workflow-06', 'ai_workflow-26', 'ai_workflow-64', 'ai_workflow-07'],
    headings: {
        idea: 'Did the Tool Pay Off?',
        show: 'What Developers Felt and What Was Measured',
        apply: 'Reporting the Gain',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team used an AI coding tool for a quarter, and now you must report whether it paid off. The quickest way is a survey: ask everyone how much faster they feel. The tool dashboard also shows a healthy acceptance rate, so the report almost writes itself. This lesson looks at what developers think they gained and what the measures show, in studies from 2022 to 2025.',
    show: {
        illustrative: false,
        alt: 'In one trial on early-2025 tools, developers forecast 24 percent faster, reported 20 percent faster afterwards, and were measured 19 percent slower, with models that the row does not name. Two years of IDE telemetry from 800 developers, with 2023 to 2025 in-IDE assistants, found that AI users produce substantially more code and delete significantly more of it, while their self-reports show little change. Perceived productivity follows accepted code and is highest among inexperienced users and those who skip tests, review and version control, in a 2025 study of 868 scientists who program. A 2022 GitHub Copilot study found that the acceptance rate drove perceived productivity.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-828. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The forecast speed-up against the measured one', 'Forecast 24 percent faster, reported 20 percent faster, measured 19 percent slower', 'One trial, early-2025 tools, models not named'],
                ['What telemetry counts against what developers report', 'More code produced and more code deleted, with little change in self-reports', '800 developers, 2023 to 2025 in-IDE assistants'],
                ['Accepted code against perceived productivity', 'Perceived productivity follows accepted code, and is highest among inexperienced users and those who skip tests, review and version control', '868 scientists who program, 2025. The acceptance rate alone: a 2022 Copilot study'],
            ],
            claimIds: ['ai_workflow-06', 'ai_workflow-26', 'ai_workflow-64'],
        },
    },
    // QUIZ-828. From the reader's own case (the felt speed-up), to what the editor records, to what the felt gain follows.
    findings: [
        {
            heading: 'The forecast speed-up against the measured one',
            text: 'So how fast were the developers in fact? Self-estimated AI speed-up does not track the measured one. Developers forecast 24 percent faster, reported 20 percent faster afterwards, and were measured 19 percent slower, and experts forecast about 38 percent faster. One trial on early-2025 tools gives the direction, and the row does not name the models. A systematic review independently finds positive effects stronger in perceived findings than in objective ones, which supports the gap if not its size.',
            claimId: 'ai_workflow-06',
            check: { statement: 'In one trial on early-2025 tools, developers forecast a speed-up and were measured slower.', verdict: 'True' },
            badge: 'One trial, early-2025 tools, models not named',
            withMyth: true,
        },
        {
            heading: 'What telemetry counts against what developers report',
            text: 'If the feeling is a poor guide, what does the editor itself record? AI users produce substantially more code, and they also delete significantly more of it. Their self-reports show little change. Two years of IDE telemetry from 800 developers found this, with in-IDE assistants from 2023 to 2025 and a survey of 62, and the row does not name the models.',
            claimId: 'ai_workflow-26',
            check: { statement: 'In IDE telemetry from 2023 to 2025, AI users also deleted significantly more code.', verdict: 'True' },
            badge: '800 developers, 2023 to 2025 in-IDE assistants',
        },
        {
            heading: 'Accepted code against perceived productivity',
            text: 'Does a high acceptance rate at least show who gains? Perceived productivity with an AI assistant follows how much generated code is accepted. It is highest among inexperienced users and those who skip tests, review and version control. A 2025 study of 868 scientists who program, mostly with general-purpose chat tools, found this, and the row does not name the models. A GitHub Copilot study from 2022 also found that the acceptance rate drove perceived productivity more than how long completions persisted.',
            claimId: 'ai_workflow-64',
            check: { statement: 'In a 2025 study of scientists who program, perceived productivity was lowest among inexperienced users.', verdict: 'False' },
            badge: '868 scientists, 2025, and a 2022 Copilot study',
        },
    ],
    myth: {
        claimId: 'ai_workflow-07',
        heading: 'The myth of the felt speed-up',
        text: 'The belief goes like this: a developer can tell from experience how much an AI tool speeds them up. We searched the research for this belief and found it contradicted. The one trial that measured both the estimate and the outcome found developers wrong about the sign. A longitudinal cohort held steady at 84 percent reporting improvement while worsened developer experience nearly doubled. The contradiction holds across 2024 to 2026 assistants.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Developers in one trial forecast a speed-up from early-2025 AI tools before the tasks. How many percent faster did they forecast?',
                min: 0, max: 100, low: 24, high: 24, unit: '%', claimId: 'ai_workflow-06',
                reveal: '24 percent faster, in one trial on early-2025 tools.',
            },
            {
                question: 'After the tasks, the same developers reported their speed-up. How many percent faster did they report?',
                min: 0, max: 100, low: 20, high: 20, unit: '%', claimId: 'ai_workflow-06',
                reveal: '20 percent faster, by their own report. The finding shows what the trial measured.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team used an AI coding tool for a quarter, and you must report whether it paid off. The plan is a survey that asks each developer how much faster they feel, plus a count of the code that the AI users added. The developers who feel most productive will then coach the rest. What do you do?',
        hook: true,
        options: [
            {
                text: 'Report the speed-up that the developers estimate in the survey as the measured gain.',
                claimId: 'ai_workflow-06',
                feedback: 'The finding "The forecast speed-up against the measured one" rules this out.',
            },
            {
                text: 'Count the code that the AI users add, and leave out the code that they delete.',
                claimId: 'ai_workflow-26',
                feedback: 'The finding "What telemetry counts against what developers report" rules this out.',
            },
            {
                text: 'Let the developers who feel most productive set the way that the rest of the team works.',
                claimId: 'ai_workflow-64',
                feedback: 'The finding "Accepted code against perceived productivity" rules this out.',
            },
            {
                text: 'Measure the time on real tasks and the code that stays, and treat the survey as opinion and the acceptance rate as no measure of speed.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what the acceptance of a suggestion means as a review decision, or how a task gain changes on the way to shipped work.',
        seeLessonId: 'from-task-gains-to-shipped-work',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.fromTaskGainsToShippedWork = {
    id: 'from-task-gains-to-shipped-work',
    area: 'ai_workflow',
    title: 'From task gains to shipped work',
    claimIds: ['ai_workflow-30', 'ai_workflow-32', 'ai_workflow-86', 'ai_workflow-28'],
    headings: {
        idea: 'Do Faster Tasks Mean More Releases?',
        show: 'Where the Gain Went',
        apply: 'Tracking the Gain to Release',
        close: 'Boss fight',
    },
    idea: 'Suppose that a trial in your company showed a large speed gain on coding tasks, and the board now expects more releases. The logic looks simple: faster tasks mean more shipped work. The developers who took up the tool first also look like the busiest people in the commit log. This lesson looks at what happens to a task gain on the way to shipped work, in studies up to 2026.',
    show: {
        illustrative: false,
        alt: 'AI wrote about 29 percent of new US Python functions, and that went with a 3.6 percent rise in quarterly output, in one study of 30 million commits by 160,097 developers through 2024, with mixed tools that a classifier detected. A 180 percent increase in commits became 50 percent more projects and 30 percent more releases, in a matched event study of over 100,000 developers across generations of AI coding tools to 2026. In one public-sector agile organization, developers who adopted Copilot were more active by commit metrics than non-users before adoption, and their commit activity did not change significantly after it, with 2023 to 2025 Copilot.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-828. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Gains in trials against output across the population', 'AI wrote about 29 percent of new US Python functions, with a 3.6 percent rise in quarterly output', 'One study, 160,097 developers, through 2024'],
                ['Commits against projects and releases', '180 percent more commits became 50 percent more projects and 30 percent more releases', 'Over 100,000 developers, AI tools to 2026'],
                ['Adopters against non-users, before and after adoption', 'Adopters were more active before adoption, and their commit activity did not change significantly after it', 'One organization, 2023 to 2025 Copilot, small groups'],
            ],
            claimIds: ['ai_workflow-30', 'ai_workflow-32', 'ai_workflow-86'],
        },
    },
    // QUIZ-828. From the reader's own case (the trial gain against the population), to where the gain shrinks on the chain, to the limit of a user against non-user comparison.
    findings: [
        {
            heading: 'Gains in trials against output across the population',
            text: 'How much of a trial gain shows up across a whole population of developers? Population-level output gains are far smaller than trial gains. AI wrote about 29 percent of new US Python functions, and that went with a 3.6 percent rise in quarterly output. One study of 30 million commits by 160,097 developers through 2024 found this. It detected mixed tools with a classifier, and the row does not name the models.',
            claimId: 'ai_workflow-30',
            check: { statement: 'In one study through 2024, output gains across the population matched the gains of trials.', verdict: 'False' },
            badge: 'One study, 160,097 developers, through 2024',
            withMyth: true,
        },
        {
            heading: 'Commits against projects and releases',
            text: 'Where does the gain go between the commit and the release? Task-level gains attenuate sharply along the production chain. A 180 percent increase in commits becomes 50 percent more projects and 30 percent more releases. A matched event study of over 100,000 developers with usage telemetry found this, across generations of AI coding tools to 2026. The row calls this consistent with human review as the binding constraint.',
            claimId: 'ai_workflow-32',
            check: { statement: 'In one study of AI coding tools to 2026, a rise in commits became an equal rise in releases.', verdict: 'False' },
            badge: 'Over 100,000 developers, AI tools to 2026',
        },
        {
            heading: 'Adopters against non-users, before and after adoption',
            text: 'Can you measure the gain as the difference between users and non-users? Developers who adopted Copilot were more active by commit metrics than non-users before adoption. Their commit activity did not change significantly after it, while they reported higher productivity. One public-sector agile organization gave this result, with 26,317 commits from 25 users and 14 non-users over two years of 2023 to 2025 Copilot, and 13 interviews. The groups were small, and the selection effect shows why a comparison of users against non-users overstates the gain.',
            claimId: 'ai_workflow-86',
            check: { statement: 'In one organization, Copilot adopters were already more active by commit metrics before adoption.', verdict: 'True' },
            badge: 'One organization, 2023 to 2025 Copilot, small groups',
        },
    ],
    myth: {
        claimId: 'ai_workflow-28',
        heading: 'The myth of the faster job',
        text: 'The belief goes like this: code generation speeds up most of a developer\'s job. We searched the research for this belief and found it contradicted: developers spend about 14 percent of their time writing code. The sourcing is weak, one practitioner article.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'AI wrote about 29 percent of new US Python functions. By how many percent did quarterly output rise?',
                min: 0, max: 100, low: 3.6, high: 3.6, unit: '%', claimId: 'ai_workflow-30',
                reveal: 'By 3.6 percent, in one study of 30 million commits through 2024.',
            },
            {
                question: 'Commits rose by 180 percent with AI coding tools. By how many percent did releases rise?',
                min: 0, max: 200, low: 30, high: 30, unit: '%', claimId: 'ai_workflow-32',
                reveal: 'By 30 percent, in a matched event study of over 100,000 developers, with AI coding tools to 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A trial in your company showed a large speed gain on coding tasks. The board now expects a rise in releases of the same size, and the plan tracks it through the commit count. To prove the gain, the plan compares the developers who took up the tool with those who did not. What do you do?',
        hook: true,
        options: [
            {
                text: 'Promise the board a rise in shipped output as large as the trial gain.',
                claimId: 'ai_workflow-30',
                feedback: 'The finding "Gains in trials against output across the population" rules this out.',
            },
            {
                text: 'Report the rise in commits as the rise in releases.',
                claimId: 'ai_workflow-32',
                feedback: 'The finding "Commits against projects and releases" rules this out.',
            },
            {
                text: 'Report the difference between the developers who took up the tool and those who did not as the gain.',
                claimId: 'ai_workflow-86',
                feedback: 'The finding "Adopters against non-users, before and after adoption" rules this out.',
            },
            {
                text: 'Expect a smaller gain in shipped work than in the trial, track releases and not only commits, and compare the same developers before and after adoption.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-828. The next lesson, counting-output-in-telemetry, is in QUIZ-829, so the merge of that batch adds the seeLessonId (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover lines of code as a measure of AI impact, or how telemetry counts the output of developers.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz828Lessons = [exports.theSizeOfTheSpeedGain, exports.whatDevelopersThinkTheyGained, exports.fromTaskGainsToShippedWork];
// ---- QUIZ-834: lessons 19 to 21, Learning & Skill Formation. ----
exports.structureAroundTheTool = {
    id: 'structure-around-the-tool',
    area: 'ai_workflow',
    title: 'Structure around the tool',
    claimIds: ['ai_workflow-36', 'ai_workflow-89', 'ai_workflow-91', 'ai_workflow-38'],
    headings: {
        idea: 'What Goes Around the Chatbot?',
        show: 'What Each Structure Did',
        apply: 'Planning the Course',
        close: 'Boss fight',
    },
    idea: 'Suppose that you run a Python course for novices, and the department now allows an AI chatbot in every lab. The easy plan is to let the students use it as they like and see what happens. Your company also takes on early-career engineers this year, and it plans to hand them agentic coding assistants on day one. This lesson looks at the structure that courses and teams put around the tool, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'A structured teaching design around a generative AI tool produced better programming learning than open use of the same kind of tool, in two student studies of 2025 and 2026 that do not name the models. Process-oriented metacognitive prompts with AI help improved novices\' planning, debugging and task performance, in two randomized trials of 2026 in Python courses, with customized ChatGPT and an AI agent. A generative AI hint tool with graded scaffolds raised novices\' coding scores over teaching-assistant support, in one 2025 Python course study, with a purpose-built tool, model not named. Early-career engineers who adopted agentic coding assistants without structured mentorship took longer to reach competency than before AI, in one 2025 to 2026 quasi-experiment that does not name the tools.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on one outcome. Which side did better?',
            bins: ['The first one did better', 'The second one did better'],
            // QUIZ-834. The recap after the findings, one card for each finding, in their order. The -38 card takes its first clause (QUIZ-758-1).
            cards: [
                { label: 'Programming learning: a structured teaching design around the tool, against open use of the same kind of tool', bin: 0, result: 'The structured design did better, in two student studies of 2025 and 2026 that do not name the models.' },
                { label: 'Planning, debugging and task performance: AI help with metacognitive prompts, against a control', bin: 0, result: 'The prompts improved planning, debugging and task performance, in two randomized trials of 2026 with novices in Python courses, with customized ChatGPT and an unnamed AI agent.' },
                { label: 'Coding scores: graded AI hints, against teaching-assistant support', bin: 0, result: 'The hint tool raised coding scores, in one 2025 Python course study with a model that the row does not name.' },
                { label: 'Time to competency: new engineers with agentic assistants and no mentorship, against the pre-AI baseline', bin: 1, result: 'Without mentorship, the engineers took longer than the pre-AI baseline, in one 2025 to 2026 quasi-experiment that does not name the tools.' },
            ],
        },
    },
    // QUIZ-834. From the reader's own case (the course design), to a prompt added to the help, to a hint tool against human help, to new engineers at work.
    findings: [
        {
            heading: 'A structured teaching design against open use of the tool',
            text: 'Does it matter what the course builds around the chatbot? A structured teaching design around a generative AI tool produces better programming learning than open use of the same kind of tool. One 2025 study compared mind maps with a chatbot against a plain chatbot, with 111 seventh-grade students. A 2026 study ran a structured framework for seven weeks with 124 undergraduates, and the row gives Hedges g of 0.80 on higher-order thinking and 0.36 on programming logic. The row does not name the models.',
            claimId: 'ai_workflow-36',
            check: { statement: 'In two student studies of 2025 and 2026, open use of an AI tool beat a structured teaching design.', verdict: 'False' },
            badge: 'Two student studies, 2025–2026, models not named',
        },
        {
            heading: 'AI help with metacognitive prompts against a control',
            text: 'What if the help itself asks the learner to plan and check? Process-oriented metacognitive prompts delivered alongside AI help improved novices\' planning, debugging and task performance in Python courses. Two randomized trials in 2026 found this. In one, 40 students used customized ChatGPT with or without the prompts, and the row does not name the model. In the other, 122 undergraduates worked with an AI agent that prompted from their activity logs, against a control.',
            claimId: 'ai_workflow-89',
            check: { statement: 'In two 2026 trials, metacognitive prompts with AI help improved the debugging of novices in Python courses.', verdict: 'True' },
            badge: 'Two randomized trials, 2026, customized ChatGPT, agent',
        },
        {
            heading: 'Graded AI hints against teaching-assistant support',
            text: 'Can a hint tool stand in for a teaching assistant? A generative AI hint tool with graded scaffolds, from flowcharts to full solutions, raised novices\' coding scores over teaching-assistant support. Concept understanding was comparable, and extraneous cognitive load was lower. One controlled study in a Python course in 2025 found this with a purpose-built tool, and the row does not name the model. The comparison is against human assistance, not against no help.',
            claimId: 'ai_workflow-91',
            check: { statement: 'In one 2025 Python course study, graded AI hints raised coding scores over teaching-assistant support.', verdict: 'True' },
            badge: 'One controlled study, 2025, model not named',
        },
        {
            heading: 'New engineers with agentic assistants against the pre-AI baseline',
            text: 'What about new engineers at work, outside a course? Early-career engineers who adopted agentic coding assistants without structured mentorship took longer to reach competency than before AI. A structured mentorship program cut that time. One 14-month quasi-experiment in a 200-engineer organization from 2025 to 2026 found this, and the row does not name the tools. The study was not randomized, and the authors call the effect sizes preliminary.',
            claimId: 'ai_workflow-38',
            check: { statement: 'In one 2025 to 2026 study, new engineers without mentorship reached competency faster with agentic assistants.', verdict: 'False' },
            badge: 'One quasi-experiment, 2025 to 2026, tools not named',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'You run a Python course for novices, and your company also takes on early-career engineers this year. The plan gives the students open use of a chatbot, with no teaching design and no prompts to plan or check their work. It uses teaching assistants in place of an AI hint tool, and it gives the new engineers agentic assistants with no mentorship. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the students use the chatbot as they like, with no teaching design around it.',
                claimId: 'ai_workflow-36',
                feedback: 'The finding "A structured teaching design against open use of the tool" rules this out.',
            },
            {
                text: 'Leave out the prompts that ask the novices to plan and check their work.',
                claimId: 'ai_workflow-89',
                feedback: 'The finding "AI help with metacognitive prompts against a control" rules this out.',
            },
            {
                text: 'Use teaching-assistant support in place of a hint tool with graded scaffolds, to raise coding scores.',
                claimId: 'ai_workflow-91',
                feedback: 'The finding "Graded AI hints against teaching-assistant support" rules this out.',
            },
            {
                text: 'Give the new engineers agentic assistants and no structured mentorship.',
                claimId: 'ai_workflow-38',
                feedback: 'The finding "New engineers with agentic assistants against the pre-AI baseline" rules this out.',
            },
            {
                text: 'Put a structure around the tool: a teaching design, prompts to plan and check, graded hints, and mentorship for new engineers.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how one learner interacts with an AI tutor, or the wording of a prompt.',
        seeLessonId: 'what-learners-think-they-learned',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatLearnersThinkTheyLearned = {
    id: 'what-learners-think-they-learned',
    area: 'ai_workflow',
    title: 'What learners think they learned',
    claimIds: ['ai_workflow-53', 'ai_workflow-90', 'ai_workflow-114', 'ai_workflow-52'],
    headings: {
        idea: 'Did the Students Learn What They Think?',
        show: 'What Learners Believed and What Predicted Their Results',
        apply: 'Judging What Was Learned',
        close: 'Boss fight',
    },
    idea: 'Suppose that you teach an introductory programming course, and your students use an LLM every week. At the end of term, you want to know what they learned, and a short survey looks like the cheap way to find out. The students who like the tool most also look like the keenest learners. This lesson looks at what learners think they learned with an AI assistant, and at what predicts how well they use it, in studies from 2023 to 2024.',
    show: {
        illustrative: false,
        alt: 'Learners who use an LLM overestimate what it did for them, and struggling novices finish with an illusion of competence, in university coding classes and observed novice lab sessions, 2023 to 2024, models not named. Novices with higher self-efficacy, lower fear of failure or higher prior grades used AI less or later and rated it less useful, in one correlational 2024 study with ChatGPT-era tools. How well learners solve programming problems with ChatGPT depends on their AI literacy and their knowledge of the language, not on how much they intend to use it, in one 2024 quasi-experiment on Python graphing tasks, with ChatGPT.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-834. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['What learners think the LLM did against what it did', 'The self-perceived learning benefit exceeded the measured benefit, and struggling novices finished with an illusion of competence', 'University coding classes and observed novice lab sessions, 2023 to 2024'],
                ['Light AI users against heavy AI users in an introductory course', 'Novices with higher self-efficacy, lower fear of failure or higher prior grades used AI less or later and rated it less useful', 'One semester study, 2024, ChatGPT-era tools, correlational'],
                ['AI literacy and language knowledge against the intention to use', 'Problem solving with ChatGPT depended on AI literacy and knowledge of the language, not on the intention to use it', 'One quasi-experiment, 2024, ChatGPT, learners'],
            ],
            claimIds: ['ai_workflow-53', 'ai_workflow-90', 'ai_workflow-114'],
        },
    },
    // QUIZ-834. From the reader's own case (the self-report), to who uses the AI and how they rate it, to what decides the result.
    findings: [
        {
            heading: 'What learners think the LLM did against what it did',
            text: 'How far can you trust the learner\'s own sense of the gain? Learners who use an LLM overestimate what it did for them: the self-perceived learning benefit exceeds the measured benefit. Struggling novices finish with an illusion of competence. One paper with three studies in university coding classes, with 2023 to 2024 LLMs, and 21 observed lab sessions with novices, with 2023 generative AI tools, support this. These are students, not professionals, and the row does not name the models.',
            claimId: 'ai_workflow-53',
            check: { statement: 'In university coding classes, the self-perceived learning benefit of an LLM fell below the measured benefit.', verdict: 'False' },
            badge: 'Coding classes, 2023 to 2024 LLMs, students',
            withMyth: true,
        },
        {
            heading: 'Light AI users against heavy AI users in an introductory course',
            text: 'Who uses the AI most, and who rates it highest? Novices with higher self-efficacy, lower fear of failure or higher prior grades used AI less or later in problem solving, and rated it less useful. Their self-regulation strategies did not predict their AI use. One repeated-measures study across a semester of introductory programming found this in 2024, with ChatGPT-era tools, and the row does not name the models. The study is correlational, so the higher grades of light users likely reflect prior ability.',
            claimId: 'ai_workflow-90',
            check: { statement: 'In one 2024 course study, the self-regulation strategies of novices predicted their AI use.', verdict: 'False' },
            badge: 'One semester study, 2024, ChatGPT-era tools',
        },
        {
            heading: 'AI literacy and language knowledge against the intention to use',
            text: 'So what decides how well a learner solves problems with ChatGPT? How well learners solve programming problems with ChatGPT depends on their AI literacy and their knowledge of the programming language. It does not depend on how much they intend to use it. A quasi-experiment on Python graphing tasks in 2024 found this with ChatGPT, and the row does not name the model. These are learners, not professionals.',
            claimId: 'ai_workflow-114',
            check: { statement: 'In one 2024 study, how much learners intended to use ChatGPT decided how well they solved problems.', verdict: 'False' },
            badge: 'One quasi-experiment, 2024, ChatGPT, learners',
        },
    ],
    myth: {
        claimId: 'ai_workflow-52',
        heading: 'The myth of the reliable self-report',
        text: 'The belief goes like this: a learner\'s own sense of how much an AI assistant taught them is a reliable guide to what they learned. We searched the research for this belief and found it contradicted. In a paper with three studies of coding classes, the self-perceived learning benefit of an LLM exceeded the measured one, and struggling novices with 2023 generative AI finished with the belief that they had done better than they had. An operating-systems course found a calibration gap behind correct-looking code, and a semester-long grounded theory found readiness perceived above independent capability. The research covers 2023 to 2026 chat assistants.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Two students finish an introductory Python course that allowed ChatGPT. Student A used it from the first week, rated it very useful, and expects a top grade. Student B used it less and later, and rated it less useful, but B solved more of the final graphing tasks with ChatGPT. Find what explains the better result of B.',
        illustrative: true,
        clues: [
            { label: 'The start-of-term survey', text: 'At the start of term, A and B both said that they intended to use ChatGPT often.' },
            { label: 'The habits survey', text: 'A and B gave almost the same answers about their self-regulation strategies.' },
            { label: 'The prerequisite', text: 'B came into the course with higher grades in the prerequisite course, and scored higher on a short AI literacy quiz.' },
            {
                label: 'The 2024 ChatGPT study', claimId: 'ai_workflow-114',
                text: 'In one 2024 quasi-experiment on Python graphing tasks, how well learners solved problems with ChatGPT depended on their AI literacy and their knowledge of the language, not on how much they intended to use it.',
            },
            {
                label: 'The 2024 semester study', claimId: 'ai_workflow-90',
                text: 'In one 2024 study of an introductory course, novices with higher prior grades used AI less or later and rated it less useful, and their self-regulation strategies did not predict their AI use.',
            },
            {
                label: 'The coding class studies', claimId: 'ai_workflow-53',
                text: 'In university coding classes with 2023 to 2024 LLMs, the self-perceived learning benefit of the LLM exceeded the measured benefit.',
            },
        ],
        suspects: ['How much each student intended to use ChatGPT', 'Better self-regulation strategies', 'More knowledge of Python and more AI literacy'],
        culprit: 2,
        solution: 'More knowledge of Python and more AI literacy. Both students meant to use ChatGPT often, and the 2024 quasi-experiment found that the intention did not decide the result, which rules out the first suspect. Both gave the same answers about self-regulation, which rules out the second. In the same quasi-experiment, how well learners solved problems with ChatGPT depended on AI literacy and knowledge of the language. The high rating of A fits the coding class studies, where the self-perceived benefit exceeded the measured one.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You teach an introductory programming course in which the students use ChatGPT. To grade what they learned, you plan to ask each student how much the AI taught them. You also plan to push the students who rate the AI least useful to use it more, and to ask the whole class to commit to more use. What do you do?',
        hook: true,
        options: [
            {
                text: 'Grade what each student learned from their own rating of what the AI taught them.',
                claimId: 'ai_workflow-53',
                feedback: 'The finding "What learners think the LLM did against what it did" rules this out.',
            },
            {
                text: 'Treat the students who rate the AI least useful as the weakest in the class.',
                claimId: 'ai_workflow-90',
                feedback: 'The finding "Light AI users against heavy AI users in an introductory course" rules this out.',
            },
            {
                text: 'Raise problem solving with ChatGPT through a class commitment to use it more.',
                claimId: 'ai_workflow-114',
                feedback: 'The finding "AI literacy and language knowledge against the intention to use" rules this out.',
            },
            {
                text: 'Test what the students can do on their own, and teach the language and the AI literacy that their results with ChatGPT depend on.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether prior knowledge helps learners keep what they practiced with an assistant, which the research contests.',
        seeLessonId: 'a-human-partner-or-an-ai-partner',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.aHumanPartnerOrAnAiPartner = {
    id: 'a-human-partner-or-an-ai-partner',
    area: 'ai_workflow',
    title: 'A human partner or an AI partner',
    claimIds: ['ai_workflow-57', 'ai_workflow-58', 'ai_workflow-55', 'ai_workflow-56'],
    headings: {
        idea: 'Can the AI Be the Partner?',
        show: 'What Each Partner Did',
        apply: 'Staffing the Course',
        close: 'Boss fight',
    },
    idea: 'Suppose that your programming course is short of staff next term, and someone proposes a cheap fix: an AI assistant for everything. It can be the pair partner of each student, and it can write the feedback on lab work too. On paper, nobody has to wait for a human again. This lesson looks at a human partner against an AI partner, and at human feedback against AI feedback, in studies of students and novices from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Pairing with an AI assistant raised student performance and motivation over working alone, but gave less sense of collaboration and social presence than a human partner, with GPT-3.5 Turbo in 2023, Claude 3 Opus in 2024, and Copilot and ChatGPT. Novices who programmed with GitHub Copilot did better at first but lost more of that advantage on a retest a week later than novices who paired with a person, in one small 2026 study. Instructor feedback raised lab scores more than AI-generated feedback on the same rubric, in one randomized 2024 study in a Java course that does not name the LLM.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on one outcome. Which side did better?',
            bins: ['The first one did better', 'The second one did better'],
            // QUIZ-834. The recap after the findings, one card for each finding, in their order. The -57 card takes its first clause (QUIZ-758-1).
            cards: [
                { label: 'Student performance and motivation: pairing with an AI assistant, against working alone', bin: 0, result: 'Pairing with AI did better, in two student studies, one with GPT-3.5 Turbo in 2023 and Claude 3 Opus in 2024, one with Copilot and ChatGPT.' },
                { label: 'The advantage kept on a retest a week later: novices with Copilot, against novices with a human partner', bin: 1, result: 'The novices with a human partner kept more, in one small 2026 study with GitHub Copilot.' },
                { label: 'Lab scores: instructor feedback, against AI-generated feedback on the same rubric', bin: 0, result: 'Instructor feedback raised lab scores more, in one randomized 2024 study in a Java course, LLM not named.' },
            ],
        },
    },
    // QUIZ-834. From the reader's own case (an AI partner against no partner), to the AI partner against a human one, to the feedback on lab work.
    findings: [
        {
            heading: 'An AI pair partner against working alone',
            text: 'Is an AI partner better than no partner at all? Pairing with an AI assistant raised student performance and motivation over working alone, but gave less sense of collaboration and social presence than a human partner. The row draws on a study of 234 undergraduates over two years, with GPT-3.5 Turbo in 2023 and Claude 3 Opus in 2024 and no difference between the models, and a semester study of 39 students with Copilot and ChatGPT. In the semester study, pairs with AI scored highest and solo students with AI lowest. Students turned to the AI for syntax and to the human for ideas.',
            claimId: 'ai_workflow-57',
            check: { statement: 'In two student studies, pairing with an AI assistant lowered performance against working alone.', verdict: 'False' },
            badge: 'Students, GPT-3.5 Turbo, Claude 3 Opus, Copilot, ChatGPT',
            withMyth: true,
        },
        {
            heading: 'Copilot against a human partner, a week later',
            text: 'But does the early gain last? Novices who programmed with Copilot did better at first, but lost more of that advantage on a retest a week later than novices who paired with a person. The emotional effect of the human partner was also more positive. One study of 22 participants under time pressure found this in 2026 with GitHub Copilot, and the row does not name the model. It is a small study.',
            claimId: 'ai_workflow-58',
            check: { statement: 'In one small 2026 study, novices with Copilot kept more of their advantage a week later.', verdict: 'False' },
            badge: 'One small study, 2026, GitHub Copilot',
        },
        {
            heading: 'Instructor feedback against AI-generated feedback',
            text: 'What about the feedback on lab work? Instructor feedback on programming work raised lab scores more than AI-generated feedback on the same rubric, and students rated it more useful. The gains held after control for initial knowledge. One randomized study in a Java course found this in 2024, and the row does not name the LLM. These are students, not professionals.',
            claimId: 'ai_workflow-55',
            check: { statement: 'In one 2024 Java course study, AI feedback raised lab scores more than instructor feedback.', verdict: 'False' },
            badge: 'One randomized study, 2024, LLM not named',
        },
    ],
    myth: {
        claimId: 'ai_workflow-56',
        heading: 'The myth of the AI pair partner',
        text: 'The belief goes like this: an AI assistant can replace a human pair-programming partner. We searched the research for this belief and found it contradicted. Human pairs gave the most collaboration and social presence, and novices paired with Copilot lost more of their first advantage on a one-week retest. Developers also scrutinized the suggestions of Copilot less than those of a human partner. The research covers GPT-3.5 Turbo, Claude 3 Opus and Copilot, from 2023 to 2026.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your programming course for undergraduates is short of staff next term. One proposal drops pair work and the AI assistant, so that each student works alone. Another replaces each human pair partner with Copilot, because novices with it did better at first. A third replaces instructor feedback on lab work with AI-generated feedback on the same rubric. What do you do?',
        hook: true,
        options: [
            {
                text: 'Have each student work alone, with no AI assistant and no partner.',
                claimId: 'ai_workflow-57',
                feedback: 'The finding "An AI pair partner against working alone" rules this out.',
            },
            {
                text: 'Replace each human pair partner with Copilot, because novices with it do better at first.',
                claimId: 'ai_workflow-58',
                feedback: 'The finding "Copilot against a human partner, a week later" rules this out.',
            },
            {
                text: 'Replace instructor feedback on lab work with AI-generated feedback on the same rubric.',
                claimId: 'ai_workflow-55',
                feedback: 'The finding "Instructor feedback against AI-generated feedback" rules this out.',
            },
            {
                text: 'Give the students an AI assistant over work alone, but keep human pair partners and instructor feedback, and test again a week later.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-834. The next lesson, fast-work-in-code-you-do-not-know, is in QUIZ-835, so the merge of that batch adds the seeLessonId (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover how developers at work scrutinize an AI pair, or a human peer added to a human-AI pair.',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz834Lessons = [exports.structureAroundTheTool, exports.whatLearnersThinkTheyLearned, exports.aHumanPartnerOrAnAiPartner];
