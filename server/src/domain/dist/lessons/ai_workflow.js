"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz839Lessons = exports.confidenceAndCriticalThinking = exports.handingTheThinkingToTheAi = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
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
// ---- QUIZ-839: lessons 34 to 35, Workload & Reliance. ----
exports.handingTheThinkingToTheAi = {
    id: 'handing-the-thinking-to-the-ai',
    area: 'ai_workflow',
    title: 'Handing the thinking to the AI',
    claimIds: ['ai_workflow-70', 'ai_workflow-125', 'ai_workflow-126'],
    headings: {
        idea: 'Does the Chat Only Type Faster?',
        show: 'Who Handed What to the AI',
        apply: 'Watching What Goes to the AI',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team now has an AI chat inside the IDE, and the lead says that nothing changed in how people work. The developers still read the code, find the bug and check the fix, and the chat only types faster. It is a comfortable story, and nobody has to change a process for it. This lesson looks at what developers and students hand to the AI, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'In real IDE chat sessions, developers handed diagnosis, comprehension and validation to the AI instead of engaging with the code directly, in 74,998 messages by 899 developers with Cursor and GitHub Copilot, 2025 to 2026, committed to public repositories, models not named. With AI help, students entered tasks through the AI first, copied its output across and debugged through the AI, while students without it relied on documentation, templates and trial and error, in a 2026 study of 157 undergraduates, assistants not named. Generative AI use by novice developers raised cognitive offloading without a significant direct effect on job satisfaction, in a 2026 survey of 96 working developers, tools not named.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on one measure. Which side handed more to the AI?',
            bins: ['The first side handed more to the AI', 'The second side handed more to the AI'],
            // QUIZ-839. The recap after the findings, one card for each finding, in their order. Every row points the same way, so the second card takes the form "B, against A" (QUIZ-771-2).
            cards: [
                { label: 'Diagnosis, comprehension and validation: what developers did in real IDE chat sessions, against engaging with the code directly', bin: 0, result: 'Developers handed these to the AI instead of engaging with the code directly, in sessions by 899 developers with Cursor and GitHub Copilot, 2025 to 2026, models not named.' },
                { label: 'The way into a task: undergraduates without AI help, against undergraduates with it', bin: 1, result: 'Students with AI help entered tasks through the AI first, and students without it relied on documentation, templates and trial and error, in one 2026 study, assistants not named.' },
                { label: 'Cognitive offloading: novice developers with more generative AI use, against those with less', bin: 0, result: 'Generative AI use raised cognitive offloading, with no significant direct effect on job satisfaction, in a 2026 survey of 96 novice developers, tools not named.' },
            ],
        },
    },
    // QUIZ-839. From the reader's own case (the IDE chat at work), to the same habit in students, to whether more AI use shows up in job satisfaction.
    findings: [
        {
            heading: 'Handing diagnosis to the AI, against working on the code directly',
            text: 'What do developers in fact do in an IDE chat? In real IDE chat sessions, developers hand diagnosis, comprehension and validation to the AI instead of engaging with the code directly. Then they refine the output step by step. The study read 74,998 messages from 11,579 sessions by 899 developers with Cursor and GitHub Copilot, committed to public repositories from 2025 to 2026, and the row does not name the models. The study is descriptive: it shows what the developers did.',
            claimId: 'ai_workflow-70',
            check: { statement: 'In one 2025 to 2026 study of Cursor and Copilot chat sessions, developers handed validation to the AI.', verdict: 'True' },
            badge: '899 developers, 2025 to 2026, models not named',
        },
        {
            heading: 'Students with AI help, against students without it',
            text: 'Does the habit start before the job? With AI help, students entered tasks through the AI first, copied its output across and debugged through the AI. Students without AI help relied on documentation, templates and trial and error. A survey of 157 undergraduates and a quasi-experiment with 20 of them found this in 2026, and the row does not name the LLM assistants. These are students, not professionals, but the result agrees with the IDE chat study.',
            claimId: 'ai_workflow-125',
            check: { statement: 'In a 2026 study, undergraduates without AI help relied on documentation, templates and trial and error.', verdict: 'True' },
            badge: '157 undergraduates, 2026, assistants not named',
        },
        {
            heading: 'Offloading against job satisfaction and critical thinking',
            text: 'Does more AI use show up in job satisfaction? Generative AI use by novice developers raised cognitive offloading, without a significant direct effect on job satisfaction. AI literacy strengthened the link between offloading and critical thinking. A survey of 96 working developers with under four years of experience found this in 2026, and the row does not name the tools. The survey is cross-sectional and self-reported.',
            claimId: 'ai_workflow-126',
            check: { statement: 'In a 2026 survey of novice developers, AI use had a significant direct effect on job satisfaction.', verdict: 'False' },
            badge: '96 novice developers, 2026, tools not named',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team has an AI chat inside the IDE, and the lead says that the developers still diagnose and check every change themselves. The team also mentors undergraduates on a course project, and expects them to start each task from the documentation. The plan expects the developers with under four years of experience who use the AI more to offload no more of their thinking, and watches job satisfaction to track it. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust that the developers diagnose and check the code themselves, and use the chat only to write it.',
                claimId: 'ai_workflow-70',
                feedback: 'The finding "Handing diagnosis to the AI, against working on the code directly" rules this out.',
            },
            {
                text: 'Expect the undergraduates with AI help to start each task from the documentation.',
                claimId: 'ai_workflow-125',
                feedback: 'The finding "Students with AI help, against students without it" rules this out.',
            },
            {
                text: 'Expect novice developers who use generative AI more to offload no more of their thinking.',
                claimId: 'ai_workflow-126',
                feedback: 'The finding "Offloading against job satisfaction and critical thinking" rules this out.',
            },
            {
                text: 'Ask developers and students to show their own diagnosis and checks, and do not read job satisfaction scores as a direct measure of how much they offload to the AI.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the plans and constraints that developers write for the AI, or how confidence in the AI relates to critical thinking.',
        seeLessonId: 'confidence-and-critical-thinking',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.confidenceAndCriticalThinking = {
    id: 'confidence-and-critical-thinking',
    area: 'ai_workflow',
    title: 'Confidence and critical thinking',
    claimIds: ['ai_workflow-127', 'ai_workflow-128', 'ai_workflow-60'],
    headings: {
        idea: 'Do Confident Users Check Harder?',
        show: 'Where the Thinking Went',
        apply: 'Keeping the Thinking Human',
        close: 'Boss fight',
    },
    idea: 'Suppose that your company rolls out a generative AI assistant, and a survey shows that the staff trust it a lot. The rollout team takes this as good news: confident users, they say, think hard about what the tool gives them. The students on the company course already use AI every day, so their experience will protect them too. This lesson looks at confidence, trust and critical thinking with generative AI, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Knowledge workers with more confidence in generative AI enacted less critical thinking on AI-assisted tasks, and those with more self-confidence enacted more, in a 2025 study of 319 knowledge workers, tools not named. STEM students who trusted generative AI and used it routinely reported lower cognitive engagement in coursework, and prior experience with AI did not protect them, in a 2026 study of 299 students, tools not named. Adding a human peer to a human-AI pair cut reliance on AI-generated code, in a 2026 within-subjects study with 20 participants, model not named.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on one measure. Which side was higher on it?',
            bins: ['The first side was higher', 'The second side was higher'],
            // QUIZ-839. The recap after the findings, one card for each finding, in their order. Each card names its measure first (QUIZ-761-2).
            cards: [
                { label: 'Critical thinking on AI-assisted tasks: knowledge workers with more confidence in generative AI, against those with less', bin: 1, result: 'More confidence in generative AI went with less critical thinking, in a 2025 study of 319 knowledge workers, tools not named.' },
                { label: 'Reported cognitive engagement in coursework: STEM students who trusted generative AI and used it routinely, against other STEM students', bin: 1, result: 'Trust and routine use went with lower reported engagement, and prior AI experience did not protect, in a 2026 study of 299 STEM students, tools not named.' },
                { label: 'Reliance on AI-generated code: a human-AI pair, against the same pair with a human peer added', bin: 0, result: 'Adding a human peer cut reliance on AI-generated code, in a 2026 within-subjects study with 20 participants, model not named.' },
            ],
        },
    },
    // QUIZ-839. From the reader's own case (confidence in the tool), to trust and experience in students, to one change that cut reliance.
    findings: [
        {
            heading: 'Confidence in the AI against confidence in yourself',
            text: 'Does confidence in the tool make people think more critically about its output? Knowledge workers with more confidence in generative AI enact less critical thinking on AI-assisted tasks. Those with more self-confidence enact more. A 2025 study of 319 knowledge workers with 936 examples found this, and the row does not name the generative AI tools. The sample is not developers only, and the data is self-report, so the row bounds reliance in general.',
            claimId: 'ai_workflow-127',
            check: { statement: 'In a 2025 study, knowledge workers with more confidence in generative AI enacted more critical thinking.', verdict: 'False' },
            badge: '319 knowledge workers, 2025, tools not named',
        },
        {
            heading: 'Trust and routine use against prior experience',
            text: 'Does experience with AI protect a student? STEM students who trusted generative AI and used it routinely reported lower cognitive engagement in coursework. Prior experience with AI did not protect them. Students with higher risk tolerance and self-efficacy were more affected. The 2026 study was cross-sectional, with 299 STEM students at five North American universities, and the row does not name the tools.',
            claimId: 'ai_workflow-128',
            check: { statement: 'In a 2026 study, prior experience with AI protected STEM students from lower cognitive engagement.', verdict: 'False' },
            badge: '299 STEM students, 2026, tools not named',
        },
        {
            heading: 'A human-AI pair against a pair with a human peer added',
            text: 'So what can you add to the work, if not more trust? Adding a human peer to a human-AI pair cut reliance on AI-generated code. It also raised collaborative learning and social presence. A within-subjects study with 20 participants found this in 2026, and the row does not name the model. The effect was strongest when the AI was shared, which raised the felt responsibility to understand a suggestion before using it.',
            claimId: 'ai_workflow-60',
            check: { statement: 'In a 2026 study with 20 participants, a human peer added to a human-AI pair cut reliance on AI-generated code.', verdict: 'True' },
            badge: '20 participants, 2026, model not named',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company rolls out a generative AI assistant to its knowledge workers and to the STEM students on its course. The rollout team reads high confidence in the tool as a sign that people think critically about its output. It expects the students with prior AI experience to stay engaged, and it drops human pairing in AI-assisted coding because each person now has an AI partner. What do you do?',
        hook: true,
        options: [
            {
                text: 'Read high confidence in the AI tool as a sign that people think critically about its output.',
                claimId: 'ai_workflow-127',
                feedback: 'The finding "Confidence in the AI against confidence in yourself" rules this out.',
            },
            {
                text: 'Count on prior experience with AI to keep the STEM students engaged in their coursework.',
                claimId: 'ai_workflow-128',
                feedback: 'The finding "Trust and routine use against prior experience" rules this out.',
            },
            {
                text: 'Drop human pairing in AI-assisted coding, because a human peer adds nothing to a human-AI pair.',
                claimId: 'ai_workflow-60',
                feedback: 'The finding "A human-AI pair against a pair with a human peer added" rules this out.',
            },
            {
                text: 'Expect less critical thinking where confidence in the AI is high, do not count on prior AI experience to keep students engaged, and keep a human peer in AI-assisted coding.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-839. The last lesson of the area, with no Overlap link, so it sets no seeLessonId (plan, links section).
    bossFight: {
        notCovered: 'This lesson does not cover the overconfidence of assistant users about the security of generated code, or trust in AI output as a review decision.',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz839Lessons = [exports.handingTheThinkingToTheAi, exports.confidenceAndCriticalThinking];
