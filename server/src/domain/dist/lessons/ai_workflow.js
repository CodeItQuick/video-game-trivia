"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz836Lessons = exports.askingTheAiInsteadOfATeammate = exports.whereNovicesLookWithAiHelp = exports.toolsForANewCodebase = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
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
// ---- QUIZ-836: lessons 25 to 27, Comprehension & Onboarding. ----
exports.toolsForANewCodebase = {
    id: 'tools-for-a-new-codebase',
    area: 'ai_workflow',
    title: 'Tools for a new codebase',
    claimIds: ['ai_workflow-76', 'ai_workflow-117', 'ai_workflow-118'],
    headings: {
        idea: 'What Helps in a New Codebase?',
        show: 'What Each Tool Did for Newcomers',
        apply: 'Onboarding With AI Tools',
        close: 'Boss fight',
    },
    idea: 'Suppose that a new developer joins your open-source project next week, and the codebase has almost no documentation. The obvious plan is to hand them a general AI chat tool and let them ask it anything. A senior developer can also ask an AI to write tours of the code, which saves a week of writing that nobody wanted to do anyway. This lesson looks at the AI tools that help developers in a codebase that is new to them, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'An AI agent that traces program flow and returns annotated traces helped developers answer cross-codebase questions faster than a plain AI question-answering tool, and left them more familiar with the flow, in one 2025 lab study with a research tool on 2024 to 2025 models that the row does not name. A project-specific LLM question-answering tool helped developers new to an open-source project write better plans for real issues, in a 2025 case study and an experiment with 10 developers, with an author-built tool and a model that the row does not name. Developers who debugged an unfamiliar codebase with LLM-written code tours trusted the descriptions that they believed a human wrote more than the ones that they believed were AI-generated, in a 2026 think-aloud study of 26 developers, with open-weight LLMs that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-836. The recap after the findings, in their order, and each row carries the badge of its claim. The -117 row names no second side, so the recap is a table and not a lineup (QUIZ-836-2).
            rows: [
                ['A flow-tracing agent against a plain AI question tool', 'The agent helped developers answer cross-codebase questions faster, and left them more familiar with the flow', 'One lab study, 2025, models not named'],
                ['Newcomer plans with a project-specific question tool', 'The tool helped developers new to an open-source project write better plans for real issues', 'A 2025 case study and an experiment with 10 developers, model not named'],
                ['Tours believed human-written against tours believed AI-generated', 'Developers trusted the descriptions that they believed a human wrote more', '26 developers, 2026, a preprint, models not named'],
            ],
            claimIds: ['ai_workflow-76', 'ai_workflow-117', 'ai_workflow-118'],
        },
    },
    // QUIZ-836. From the reader's own case (a question that crosses the codebase), to the first issue, to the tour that someone hands the newcomer.
    findings: [
        {
            heading: 'A flow-tracing agent against a plain AI question tool',
            text: 'What helps when a question crosses the whole codebase? An AI agent that traces program flow and returns annotated traces helped developers answer cross-codebase questions faster than a plain AI question-answering tool. It also left them more familiar with the flow. One lab study in 2025 found this, with a research tool on 2024 to 2025 models, and the row does not name the models. The comparison is between two AI tools, not AI against none.',
            claimId: 'ai_workflow-76',
            check: { statement: 'In one 2025 lab study, a plain AI question tool beat a flow-tracing agent on cross-codebase questions.', verdict: 'False' },
            badge: 'One lab study, 2025, models not named',
        },
        {
            heading: 'Newcomer plans with a project-specific question tool',
            text: 'What about the first issue that a newcomer picks up? A project-specific LLM question-answering tool helped developers new to an open-source project write better plans for resolving real issues. A case study on two open-source projects and an experiment with 10 developers found this in 2025. The authors built the tool, and the row does not name the model. The sample is small.',
            claimId: 'ai_workflow-117',
            check: { statement: 'In a 2025 case study and experiment, a project-specific tool helped open-source newcomers write better plans.', verdict: 'True' },
            badge: 'Ten developers, 2025, author-built tool, model not named',
        },
        {
            heading: 'Tours believed human-written against tours believed AI-generated',
            text: 'And when an AI writes a tour of the code for the newcomer? Developers who debugged an unfamiliar codebase with LLM-written code tours trusted the descriptions that they believed a human wrote more than the ones that they believed were AI-generated. A think-aloud study of 26 developers in 2026 found this, with tours from open-weight LLMs on real Java bugs, and the row does not name the models. The study is a preprint. In the same study, LLM ratings of tour quality were unreliable.',
            claimId: 'ai_workflow-118',
            check: { statement: 'In a 2026 study of 26 developers, tours believed to be AI-generated got more trust.', verdict: 'False' },
            badge: '26 developers, 2026, a preprint, models not named',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A newcomer to your open-source project needs two days to answer how a request flows across the codebase, and still feels unsure of the flow. The project gave them three AI aids: a plain AI question-answering tool, a project-specific tool for planning issues, and AI-written code tours. Find the aid that a study found slower than a flow-tracing agent on such questions.',
        illustrative: true,
        clues: [
            { label: 'The planning tool', text: 'The newcomer used the planning tool only to plan an issue, and its log shows no use for the flow question.' },
            { label: 'The code tours', text: 'No code tour covers the request path, so the newcomer opened none of them for this question.' },
            {
                label: 'The 2025 lab study', claimId: 'ai_workflow-76',
                text: 'In one 2025 lab study, an AI agent that traced program flow helped developers answer cross-codebase questions faster than a plain AI question-answering tool, and left them more familiar with the flow.',
            },
        ],
        suspects: ['The plain AI question-answering tool', 'The project-specific planning tool', 'The AI-written code tours'],
        culprit: 0,
        solution: 'The plain AI question-answering tool. The newcomer used neither the planning tool nor a tour for the flow question, which rules both out. In one 2025 lab study, a flow-tracing agent helped developers answer cross-codebase questions faster than a plain AI question-answering tool, and left them more familiar with the flow. The study compared two AI tools, not AI against none.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A new developer joins your open-source project next week, on a codebase with almost no documentation. The plan gives them a general AI chat tool for every question, from how a request flows through the code to how to plan their first issue. A senior developer asks an AI to write tours of the code, and the plan expects the newcomer to trust them as much as tours that a person wrote. What do you do?',
        hook: true,
        options: [
            {
                text: 'Give the newcomer a plain AI question-answering tool for questions that cross the codebase, because any AI tool answers them as well.',
                claimId: 'ai_workflow-76',
                feedback: 'The finding "A flow-tracing agent against a plain AI question tool" rules this out.',
            },
            {
                text: 'Let the newcomer to the open-source project plan the first issue with no project-specific tool, because such a tool does not change the plan.',
                claimId: 'ai_workflow-117',
                feedback: 'The finding "Newcomer plans with a project-specific question tool" rules this out.',
            },
            {
                text: 'Expect the newcomer to trust a tour that they believe the AI wrote as much as one that they believe a person wrote.',
                claimId: 'ai_workflow-118',
                feedback: 'The finding "Tours believed human-written against tours believed AI-generated" rules this out.',
            },
            {
                text: 'Try a tool that traces the program flow and a project-specific question tool for the first issues, and expect the newcomer to weigh a tour by who they believe wrote it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how novices read and explain code with AI help.',
        seeLessonId: 'where-novices-look-with-ai-help',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whereNovicesLookWithAiHelp = {
    id: 'where-novices-look-with-ai-help',
    area: 'ai_workflow',
    title: 'Where novices look with AI help',
    claimIds: ['ai_workflow-45', 'ai_workflow-119', 'ai_workflow-120'],
    headings: {
        idea: 'Does More AI Help Mean More Learning?',
        show: 'What AI Help Changed for Novices',
        apply: 'Adding AI Help to a Course',
        close: 'Boss fight',
    },
    idea: 'Suppose that you teach a course for novice programmers, and next term AI help goes into three exercises. Students will get AI help on code summaries, on compiler errors and on the grading of their plain-English explanations. More help sounds like more learning, and the first results already show longer summaries. This lesson looks at what AI help changes in how novices read and explain code, in studies of novice programmers and students from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'AI help during code summarization changed where novices looked in the code and lengthened their summaries without changing summary quality, in one 2026 eye-tracking study of novice programmers with a model that the row does not name. ChatGPT-enhanced error feedback improved students\' understanding of compiler error messages and the precision of their fixes over seven weeks, in one 2026 controlled experiment in an undergraduate C and C++ course. When an LLM graded code explanations by generating code from them, some students stopped describing purpose and recited the code line by line, and some misconceptions were reinforced, in 177 attempts from 21 students in 2025, with an LLM that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-836. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Summaries with AI help against summaries without', 'AI help changed where novices looked, and made summaries longer with no change in quality', 'One eye-tracking study, 2026, model not named'],
                ['ChatGPT error feedback against a control group', 'Better understanding of compiler error messages and more precise fixes over seven weeks', 'One course experiment, 2026, ChatGPT, students'],
                ['An LLM grader that writes code from explanations', 'Some students recited the code line by line, and some misconceptions were reinforced', '21 students, 2025, LLM not named, small'],
            ],
            claimIds: ['ai_workflow-45', 'ai_workflow-119', 'ai_workflow-120'],
        },
    },
    // QUIZ-836. From the reader's own case (help while reading code), to help on an error, to help that grades the student.
    findings: [
        {
            heading: 'Summaries with AI help against summaries without',
            text: 'Where do novices look when AI helps them summarize code? AI help during code summarization changed where novice programmers looked in the code. It also made their summaries longer, and it did not change summary quality. One eye-tracking study of novice programmers in 2026 found this, and the row does not name the model. The least experienced novices asked for a summary outright instead of asking about the code.',
            claimId: 'ai_workflow-45',
            check: { statement: 'In one 2026 eye-tracking study, AI help raised the quality of novice code summaries.', verdict: 'False' },
            badge: 'One eye-tracking study, 2026, model not named',
        },
        {
            heading: 'ChatGPT error feedback against a control group',
            text: 'Can AI help a student read a compiler error? ChatGPT-enhanced error feedback improved students\' understanding of compiler error messages over seven weeks. It also improved the precision of their fixes. One controlled experiment in an undergraduate C and C++ course found this against a control group in 2026, and the row names ChatGPT but no model version. The students are learners, not professionals.',
            claimId: 'ai_workflow-119',
            check: { statement: 'In one 2026 course experiment, ChatGPT-enhanced error feedback improved the precision of student fixes.', verdict: 'True' },
            badge: 'One course experiment, 2026, ChatGPT, students',
        },
        {
            heading: 'An LLM grader that writes code from explanations',
            text: 'And what happens when an LLM grades the explanation of a student? When an LLM graded code explanations by generating code from them, some students stopped describing the purpose of the code. They recited the code line by line instead, and some misconceptions were reinforced. The study covered 177 attempts from 21 students on four explain-in-plain-English exercises in 2025, and the row does not name the LLM. The sample is small.',
            claimId: 'ai_workflow-120',
            check: { statement: 'In one 2025 study of 21 students, some students recited code line by line for an LLM grader.', verdict: 'True' },
            badge: '21 students, 2025, LLM not named, small',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'At the end of term, many answers to your plain-English explanation exercise recite the code line by line and say nothing about what it is for. This term, AI help went into three places: the code summaries, the compiler error feedback and the grading of the explanations. Find which change did it.',
        illustrative: true,
        clues: [
            { label: 'The summary exercise', text: 'The summaries that students wrote with AI help got longer, and they still describe what the code is for.' },
            { label: 'The error lab', text: 'The error feedback runs only on compiler errors in the lab, and the explanation exercise has no compile step.' },
            {
                label: 'The 2026 eye-tracking study', claimId: 'ai_workflow-45',
                text: 'In one 2026 eye-tracking study of novice programmers, AI help during code summarization changed where they looked and lengthened their summaries without changing summary quality.',
            },
            {
                label: 'The 2025 grading study', claimId: 'ai_workflow-120',
                text: 'In 177 attempts from 21 students in 2025, when an LLM graded code explanations by generating code from them, some students stopped describing purpose and recited the code line by line.',
            },
        ],
        suspects: ['The AI help on code summaries', 'The ChatGPT error feedback', 'The LLM grader that generates code from the explanations'],
        culprit: 2,
        solution: 'The LLM grader that generates code from the explanations. The summaries still describe what the code is for, which rules out the summary help, and the explanation exercise has no compile step, which rules out the error feedback. In one 2025 study of 21 students, when an LLM grader of this kind graded explanations, some students recited the code line by line.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your course for novice programmers adds AI help next term. Students get AI help on code summaries, and the plan counts the longer summaries as better ones. Compiler errors keep their plain messages, because the plan expects AI feedback to add nothing. An LLM grades the plain-English explanations by generating code from them, and nobody reads them after it. What do you do?',
        hook: true,
        options: [
            {
                text: 'Count the longer summaries that students write with AI help as better summaries.',
                claimId: 'ai_workflow-45',
                feedback: 'The finding "Summaries with AI help against summaries without" rules this out.',
            },
            {
                text: 'Keep the plain compiler error messages, because AI-enhanced feedback does not change what students understand.',
                claimId: 'ai_workflow-119',
                feedback: 'The finding "ChatGPT error feedback against a control group" rules this out.',
            },
            {
                text: 'Let an LLM that generates code from the explanations grade them, and read none of them afterwards.',
                claimId: 'ai_workflow-120',
                feedback: 'The finding "An LLM grader that writes code from explanations" rules this out.',
            },
            {
                text: 'Judge summaries by quality and not by length, try AI-enhanced error feedback, and have a person read the graded explanations for answers that recite the code.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the questions that developers take to the AI instead of a teammate.',
        seeLessonId: 'asking-the-ai-instead-of-a-teammate',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.askingTheAiInsteadOfATeammate = {
    id: 'asking-the-ai-instead-of-a-teammate',
    area: 'ai_workflow',
    title: 'Asking the AI instead of a teammate',
    claimIds: ['ai_workflow-42', 'ai_workflow-73', 'ai_workflow-72'],
    headings: {
        idea: 'Who Gets the Question Now?',
        show: 'What Moved to the AI',
        apply: 'Keeping the Team in the Loop',
        close: 'Boss fight',
    },
    idea: 'Suppose that the juniors on your team stopped asking the seniors questions in the team channel. The seniors call it a win, with fewer interruptions, and the AI answers at any hour without a sigh. Before the team celebrates, you want to know which questions moved and what went with them. This lesson looks at the questions that developers take to the AI instead of a teammate, and at how juniors choose AI help, in studies from 2025 to 2026, and interviews with 2023 ChatGPT and Copilot.',
    show: {
        illustrative: false,
        alt: 'Developers turned to generative AI instead of teammates for low-level technical questions, and still sought colleagues for context, mentorship and social connection, in experience sampling of 30 industrial developers and a survey of 131 more in 2025 to 2026, and 13 interviews in agile teams with 2023 ChatGPT and Copilot. Practitioners reported that consulting AI instead of colleagues weakens peer learning, mentoring and team communication, in three interview studies from 2025 to 2026 with ChatGPT-era and Copilot-era assistants, as perceptions and not measured outcomes. Junior developers chose between AI help and manual work by whether they could check the result, more than by deadline or task complexity, in 2026 interviews with 13 interns and junior developers, with assistants that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-836. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Low-level questions against context and mentorship', 'Low-level technical questions go to the AI, and context, mentorship and social connection still go to colleagues', 'Developer studies, 2025 to 2026, and interviews with 2023 ChatGPT and Copilot'],
                ['Questions to the AI against peer learning', 'Practitioners report weaker peer learning, mentoring and team communication', 'Three interview studies, 2025 to 2026, ChatGPT era'],
                ['Checking the result against the deadline', 'Juniors choose AI help by whether they can check the result, more than by deadline or task complexity', '13 juniors, 2026, a preprint, assistants not named'],
            ],
            claimIds: ['ai_workflow-42', 'ai_workflow-73', 'ai_workflow-72'],
        },
    },
    // QUIZ-836. From the reader's own case (which questions moved), to what the team reports losing, to how a junior decides.
    findings: [
        {
            heading: 'Low-level questions against context and mentorship',
            text: 'Which questions go to the AI and which go to a teammate? Developers turn to generative AI instead of teammates for low-level technical questions. They still go to colleagues for context, mentorship and social connection. Experience sampling of 30 industrial developers and a survey of 131 more found this in 2025 to 2026, and 13 interviews in agile teams with 2023 ChatGPT and Copilot found the shift changing the learning loop of the team. The row does not name the models.',
            claimId: 'ai_workflow-42',
            check: { statement: 'In studies from 2025 to 2026, developers stopped going to colleagues for mentorship.', verdict: 'False' },
            badge: 'Developer studies, 2025 to 2026, models not named',
        },
        {
            heading: 'Questions to the AI against peer learning',
            text: 'So what does the team lose when the questions go to the AI? Practitioners report that consulting AI instead of colleagues weakens peer learning, mentoring and team communication. Three interview studies from 2025 to 2026 found this, with 11 to 30 professionals each and ChatGPT-era and Copilot-era assistants, and the row does not name the models. These are perceptions, not measured outcomes.',
            claimId: 'ai_workflow-73',
            check: { statement: 'In three interview studies from 2025 to 2026, practitioners measured a fall in peer learning.', verdict: 'False' },
            badge: 'Three interview studies, 2025 to 2026, ChatGPT era',
        },
        {
            heading: 'Checking the result against the deadline',
            text: 'And how does a junior decide between the AI and their own hands? Junior developers choose between AI help and manual work by whether they can check the result, more than by deadline or task complexity. Interviews with 13 interns and junior developers in 2026 found this, and the row does not name the assistants. It is self-report from one small sample, in a preprint. The same participants felt more capable, yet less in ownership of the result.',
            claimId: 'ai_workflow-72',
            check: { statement: 'In 2026 interviews with 13 juniors, the deadline mattered most in the choice of AI help.', verdict: 'False' },
            badge: '13 juniors, 2026, preprint, assistants not named',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'The juniors on your team no longer ask the seniors how a library call works, and the team channel is quieter than last year. Find what explains the change.',
        illustrative: true,
        clues: [
            { label: 'The calendar', text: 'The juniors still book weekly time with the seniors to talk about the product and their careers.' },
            { label: 'The schedule', text: 'This quarter had no release deadline, and the workload was the same as last year.' },
            {
                label: 'The 2026 junior interviews', claimId: 'ai_workflow-72',
                text: 'In 2026 interviews with 13 interns and junior developers, they chose between AI help and manual work by whether they could check the result, more than by deadline or task complexity.',
            },
            {
                label: 'The developer studies', claimId: 'ai_workflow-42',
                text: 'In studies from 2025 to 2026, and interviews with 2023 ChatGPT and Copilot, developers turned to generative AI instead of teammates for low-level technical questions, and still sought colleagues for context, mentorship and social connection.',
            },
        ],
        suspects: ['The juniors stopped asking anyone for help', 'Low-level questions moved to the AI, and the rest still go to the seniors', 'A deadline crunch left no time for questions'],
        culprit: 1,
        solution: 'Low-level questions moved to the AI. The juniors still book time with the seniors, which rules out an end to all questions, and the quarter had no deadline, which rules out a crunch. In studies from 2025 to 2026, and interviews with 2023 ChatGPT and Copilot, developers took low-level technical questions to generative AI and still went to colleagues for context and mentorship.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team lead wants the juniors to ask the AI everything, from how a library call works to the context of the product and their career. The plan says that nobody on the team will report a loss in learning or mentoring. It also expects the juniors to use AI help on whichever tasks have the tightest deadline. What do you do?',
        hook: true,
        options: [
            {
                text: 'Send every question to the AI, context and mentoring included, because developers no longer want colleagues for them.',
                claimId: 'ai_workflow-42',
                feedback: 'The finding "Low-level questions against context and mentorship" rules this out.',
            },
            {
                text: 'Expect the team to report no loss in peer learning, mentoring or team communication when the questions go to the AI.',
                claimId: 'ai_workflow-73',
                feedback: 'The finding "Questions to the AI against peer learning" rules this out, because practitioners reported such a loss.',
            },
            {
                text: 'Expect the juniors to pick AI help by the deadline or the complexity of the task.',
                claimId: 'ai_workflow-72',
                feedback: 'The finding "Checking the result against the deadline" rules this out.',
            },
            {
                text: 'Let low-level questions go to the AI, keep time with colleagues for context and mentoring, watch peer learning, and ask juniors whether they can check the AI result.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-836. The next lesson, newcomers-juniors-and-agents, is in QUIZ-837, so the merge of that batch adds the seeLessonId (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover how AI agents change the work of newcomers and juniors.',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz836Lessons = [exports.toolsForANewCodebase, exports.whereNovicesLookWithAiHelp, exports.askingTheAiInsteadOfATeammate];
