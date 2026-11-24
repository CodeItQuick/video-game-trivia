"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz829Lessons = exports.theTeamDecidesTheValue = exports.whyOneMeasureIsNotEnough = exports.countingOutputInTelemetry = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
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
// ---- QUIZ-829: lessons 4 to 6, Productivity & Measurement. ----
exports.countingOutputInTelemetry = {
    id: 'counting-output-in-telemetry',
    area: 'ai_workflow',
    title: 'Counting output in telemetry',
    claimIds: ['ai_workflow-87', 'ai_workflow-81', 'ai_workflow-100'],
    headings: {
        idea: 'What Does the Dashboard Count?',
        show: 'What the Telemetry Showed',
        apply: 'Reading the Telemetry',
        close: 'Boss fight',
    },
    idea: 'Suppose that your platform team can pull the usage data of the AI tool and the pull request count of every engineer. Then the report looks easy: put the two side by side and read off the gain. The numbers on the dashboard look exact, and nobody has to fill in a survey. This lesson looks at what telemetry counts as output and what it leaves out, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'Within the same engineer, weeks of heavy Copilot use completed about 40 percent more pull requests than weeks without it at the same coding time, with diminishing returns at high use, in 43 weeks of telemetry from 16,223 Microsoft engineers with 2025 to 2026 GitHub Copilot, observational. In open-source projects, Copilot use raised project-level code contributions by 5.9 percent while coordination time rose 8 percent, with 2022 to 2023 Copilot, in a 2024 preprint. In one enterprise Copilot rollout, engineers reported more motivation and perceived skill and worked fewer hours, but monthly pull requests and lines of code did not rise significantly, in one company, published 2026.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-829. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Heavy-use weeks against weeks without the tool, for one engineer', 'About 40 percent more pull requests at the same coding time, with diminishing returns at high use', '16,223 Microsoft engineers, 2025 to 2026 Copilot, observational'],
                ['Code contributions against coordination time', 'Code contributions rose by 5.9 percent, and coordination time rose 8 percent', 'Open-source projects, 2022 to 2023 Copilot, a 2024 preprint'],
                ['Hours and motivation against monthly pull requests', 'More motivation and perceived skill and fewer hours, with no significant rise in monthly pull requests or lines of code', 'One company, GitHub Copilot, published 2026'],
            ],
            claimIds: ['ai_workflow-87', 'ai_workflow-81', 'ai_workflow-100'],
        },
    },
    // QUIZ-829. From the reader's own case (pull requests per engineer in telemetry), to the cost that the output count leaves out, to the limit of hours and surveys as a measure of throughput.
    findings: [
        {
            heading: 'Heavy-use weeks against weeks without the tool, for one engineer',
            text: 'How does the same engineer compare with the tool and without it? Within the same engineer, weeks of heavy Copilot use completed about 40 percent more pull requests than weeks without it, at the same coding time. The returns diminished at high use. The data are 43 weeks of telemetry from 16,223 Microsoft engineers with 2025 to 2026 GitHub Copilot, and the row does not name the model. The study is observational, a preprint from the parent company of the vendor, and a pull request is only a proxy for output.',
            claimId: 'ai_workflow-87',
            check: { statement: 'In 2025 to 2026 Microsoft telemetry, the pull request gain grew at the same rate at the highest use.', verdict: 'False' },
            badge: '16,223 Microsoft engineers, 2025 to 2026 Copilot, observational',
        },
        {
            heading: 'Code contributions against coordination time',
            text: 'What else rose along with the extra output? In open-source projects, Copilot use raised project-level code contributions by 5.9 percent, while coordination time rose 8 percent. Peripheral developers gained less output and more coordination time than core developers, and timely merges still rose overall. The data join GitHub Copilot usage data to public project data from 2022 to 2023, in a 2024 preprint, and the row does not name the model.',
            claimId: 'ai_workflow-81',
            check: { statement: 'In open-source projects with 2022 to 2023 Copilot, coordination time rose along with code contributions.', verdict: 'True' },
            badge: 'Open-source projects, 2022 to 2023 Copilot, preprint',
        },
        {
            heading: 'Hours and motivation against monthly pull requests',
            text: 'Do fewer hours and more motivated engineers mean more shipped work? In one enterprise Copilot rollout, engineers reported more motivation and perceived skill, and they worked fewer hours. Monthly pull requests and lines of code did not rise significantly, and the authors call this an efficiency-throughput gap. One field study at one company found it, with surveys, Copilot usage data and engineering metrics, published in 2026. The row names GitHub Copilot and does not name the model.',
            claimId: 'ai_workflow-100',
            check: { statement: 'In one company rollout of Copilot, monthly pull requests rose significantly as hours fell.', verdict: 'False' },
            badge: 'One company, GitHub Copilot, published 2026',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'The same engineer, in weeks of heavy Copilot use against weeks without it, at the same coding time: how many percent more pull requests?',
                min: 0, max: 100, low: 40, high: 40, unit: '%', claimId: 'ai_workflow-87',
                reveal: 'About 40 percent more, in 43 weeks of telemetry from 16,223 Microsoft engineers with 2025 to 2026 Copilot.',
            },
            {
                question: 'Copilot use in open-source projects: by how many percent did project-level code contributions rise?',
                min: 0, max: 100, low: 5.9, high: 5.9, unit: '%', claimId: 'ai_workflow-81',
                reveal: 'By 5.9 percent, with 2022 to 2023 Copilot, in a 2024 preprint.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your platform team plans to judge the AI tool from telemetry alone. The plan expects the pull request count to rise in step with use, however heavy the use. It counts the code contributions of each project but not the time that goes to coordination. It also treats fewer hours and better survey scores as proof of more shipped work. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect the pull request count to keep rising in step with use, however heavy the use.',
                claimId: 'ai_workflow-87',
                feedback: 'The finding "Heavy-use weeks against weeks without the tool, for one engineer" rules this out.',
            },
            {
                text: 'Count the code contributions of each project, and leave out the coordination time.',
                claimId: 'ai_workflow-81',
                feedback: 'The finding "Code contributions against coordination time" rules this out.',
            },
            {
                text: 'Take the fewer hours and the better survey scores as proof that throughput rose.',
                claimId: 'ai_workflow-100',
                feedback: 'The finding "Hours and motivation against monthly pull requests" rules this out.',
            },
            {
                text: 'Compare the same engineers over time, count the coordination time beside the output, and check throughput apart from the hours and the surveys.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the quality of the code in those pull requests, or why one measure alone cannot settle the gain.',
        seeLessonId: 'why-one-measure-is-not-enough',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whyOneMeasureIsNotEnough = {
    id: 'why-one-measure-is-not-enough',
    area: 'ai_workflow',
    title: 'Why one measure is not enough',
    claimIds: ['ai_workflow-46', 'ai_workflow-83', 'ai_workflow-102'],
    headings: {
        idea: 'One Number for the Board?',
        show: 'What Each Study Found About Measurement',
        apply: 'Measuring the Effect',
        close: 'Boss fight',
    },
    idea: 'Suppose that your company rolled out an AI assistant, and the board now wants to know whether it worked. The obvious move is one measure that everyone understands, such as a usefulness survey or a cycle-time chart. One number fits on one slide, and one slide is what the board reads. This lesson looks at why one measure is not enough, in studies and surveys from 2025.',
    show: {
        illustrative: false,
        alt: 'At one bank in 2025, developers disagreed on usefulness in 2,989 survey responses, and in 11 interviews they named long-term factors such as technical expertise and ownership of work, so the row concludes that the effect needs several measures. In a 2025 case study of seven European companies with ChatGPT-era and Copilot-era tools, organizations named the difficulty of measuring the positive impact of generative AI as a key adoption challenge. In a 2025 practitioner survey, practitioners reported cycle time, quality and productivity gains, objective measurement stayed rare, and organizations institutionalized tool access more than training or governance.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-829. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Survey answers against interviews, at one bank', 'Developers disagreed on usefulness in the survey, and named long-term factors such as expertise and ownership of work in interviews', 'One bank, 2025, assistants not named'],
                ['Adopting the tool against measuring its impact', 'Organizations named the difficulty of measuring the positive impact as a key adoption challenge', 'Seven European companies, 2025, ChatGPT and Copilot era'],
                ['Reported gains against objective measurement', 'Practitioners reported gains while objective measurement stayed rare, and organizations institutionalized tool access more than training or governance', 'Practitioner survey, 2025, preprint, tools not named'],
            ],
            claimIds: ['ai_workflow-46', 'ai_workflow-83', 'ai_workflow-102'],
        },
    },
    // QUIZ-829. From the reader's own case (one survey in one company), to the same difficulty across companies, to what organizations measure in practice.
    findings: [
        {
            heading: 'Survey answers against interviews, at one bank',
            text: 'What does one survey tell you about the effect? At one bank, developers disagreed on how useful the assistants were, in 2,989 survey responses. In 11 interviews, they named long-term factors such as technical expertise and ownership of work. The row concludes that the productivity effect of AI assistants needs several measures. The study ran in 2025, and the row does not name the assistants.',
            claimId: 'ai_workflow-46',
            check: { statement: 'In a 2025 study at one bank, developers agreed in the survey on how useful the assistants were.', verdict: 'False' },
            badge: 'One bank, 2025, assistants not named',
        },
        {
            heading: 'Adopting the tool against measuring its impact',
            text: 'Is the measurement hard only for your company? Software organizations that adopt generative AI name the difficulty of measuring its positive impact as a key adoption challenge. A multiple case study of seven European companies found this in 2025, with 15 interviews and longitudinal observation. The tools were of the ChatGPT era and the Copilot era, and the row does not name the models.',
            claimId: 'ai_workflow-83',
            check: { statement: 'In a 2025 case study of seven companies, measuring the positive impact was named a key adoption challenge.', verdict: 'True' },
            badge: 'Seven European companies, 2025, ChatGPT and Copilot era',
        },
        {
            heading: 'Reported gains against objective measurement',
            text: 'What do organizations measure in practice? Practitioners report cycle time, quality and productivity gains from generative AI, while objective measurement of productivity and quality stays rare. Organizations also institutionalize access to the tools more than training or governance. One practitioner survey found this in 2025, in a preprint, and the row does not name the tools. The abstract does not give the sample size.',
            claimId: 'ai_workflow-102',
            check: { statement: 'In a 2025 practitioner survey, objective measurement of productivity and quality was rare.', verdict: 'True' },
            badge: 'Practitioner survey, 2025, preprint, tools not named',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your company ran one survey on its AI assistant, and the answers came back split: some developers call the tool useful, and others do not. The board asks why the survey cannot say whether the tool paid off. Find the reason.',
        illustrative: true,
        clues: [
            { label: 'The response count', text: 'Almost every developer in the company answered the survey.' },
            { label: 'The tool', text: 'Every team uses the same assistant, at the same version.' },
            {
                label: 'The 2025 bank study', claimId: 'ai_workflow-46',
                text: 'At one bank in 2025, developers disagreed on usefulness in a survey, and in interviews they named long-term factors such as technical expertise and ownership of work.',
            },
            {
                label: 'The 2025 case study', claimId: 'ai_workflow-83',
                text: 'In a 2025 case study of seven European companies, organizations named the difficulty of measuring the positive impact of generative AI as a key adoption challenge.',
            },
        ],
        suspects: ['Too few answers', 'A different tool in each team', 'One measure for an effect that needs several'],
        culprit: 2,
        solution: 'One measure for an effect that needs several. Almost every developer answered, which rules out too few answers, and every team uses the same assistant, which rules out the tool. At one bank in 2025, developers disagreed in the survey and named long-term factors in interviews, so the effect needs several measures.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company rolled out an AI assistant, and the board wants one number. The plan is one usefulness survey, with its average as the effect. It plans no measurement work, because the positive impact will be easy to show. It also takes the gains that practitioners report as the measured cycle time and quality. What do you do?',
        hook: true,
        options: [
            {
                text: 'Run one usefulness survey, and report its average as the effect.',
                claimId: 'ai_workflow-46',
                feedback: 'The finding "Survey answers against interviews, at one bank" rules this out.',
            },
            {
                text: 'Plan no measurement work, because the positive impact will be easy to show.',
                claimId: 'ai_workflow-83',
                feedback: 'The finding "Adopting the tool against measuring its impact" rules this out.',
            },
            {
                text: 'Take the gains that practitioners report as the measured cycle time and quality.',
                claimId: 'ai_workflow-102',
                feedback: 'The finding "Reported gains against objective measurement" rules this out.',
            },
            {
                text: 'Plan several measures from the start, objective ones and interviews among them, and treat the measurement as part of the rollout.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how team adoption, support and peer learning decide the value that developers get from the tool.',
        seeLessonId: 'the-team-decides-the-value',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.theTeamDecidesTheValue = {
    id: 'the-team-decides-the-value',
    area: 'ai_workflow',
    title: 'The team decides the value',
    claimIds: ['ai_workflow-82', 'ai_workflow-47', 'ai_workflow-85', 'ai_workflow-27'],
    headings: {
        idea: 'Is the License Enough?',
        show: 'What Decided the Value',
        apply: 'Rolling Out the Tool',
        close: 'Boss fight',
    },
    idea: 'Suppose that your company just bought an AI coding license for every developer. The licenses are paid for, the tool is installed, and the gain should follow by itself. Nobody plans a change to how the teams work, because the tool is supposed to do the work. This lesson looks at what decides the value of the tool inside a team and across firms, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Uneven use of AI tools inside a team followed how each developer saw the tool and responded to early failures, and pressure for quick gains without time to learn undermined adoption, in 2025 paired interviews with 54 developers in 27 teams, qualitative. Team-level adoption, organizational support and peer learning decided how much value developers got from AI tools, in a 2025 Microsoft study with more than 500 survey responses and a 2026 survey of 412 professionals. Across firms, the productivity gain from AI pair coding depended on the AI capabilities of the firm: data, skills upgrade and AI governance, in a 2024 cross-sectional sample of global firms.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-829. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Frequent users against infrequent users, in one team', 'Use followed how each developer saw the tool and responded to early failures, and pressure for quick gains undermined adoption', '54 developers in 27 teams, 2025, qualitative, tools not named'],
                ['The tool alone against team adoption and support', 'Team-level adoption, organizational support and peer learning decided the value', 'A Microsoft study, 2025, and 412 professionals, 2026, tools not named'],
                ['Firms with more AI capabilities against firms with fewer', 'The gain from AI pair coding depended on data, skills upgrade and AI governance', 'Global firms, 2024, cross-sectional, tools not named'],
            ],
            claimIds: ['ai_workflow-82', 'ai_workflow-47', 'ai_workflow-85'],
        },
    },
    // QUIZ-829. From the reader's own case (two developers in one team), to the team and the organization, to the capabilities of the firm.
    findings: [
        {
            heading: 'Frequent users against infrequent users, in one team',
            text: 'Why does one developer on a team use the tool often while another uses it rarely? Uneven use of AI tools inside a team follows how each developer sees the tool and responds to early failures. Pressure for quick gains without time to learn undermines adoption. Paired interviews with 54 developers in 27 teams, one frequent and one infrequent user from each, found this in 2025. The study is qualitative, and the row does not name the tools.',
            claimId: 'ai_workflow-82',
            check: { statement: 'In 2025 interviews in 27 teams, pressure for quick gains without time to learn undermined adoption.', verdict: 'True' },
            badge: '27 teams, 2025, qualitative, tools not named',
        },
        {
            heading: 'The tool alone against team adoption and support',
            text: 'What decides the value for the team as a whole? Team-level adoption, organizational support and peer learning decide how much value developers get from AI tools. The row grades this from two sources: a 2025 Microsoft study with more than 500 survey responses, interviews and observation, and a 2026 survey of 412 professionals. In the survey, governance maturity was the key moderator, with a Delta R squared of 0.14. The tools are from 2024 to 2026, and the row does not name them.',
            claimId: 'ai_workflow-47',
            check: { statement: 'In a 2025 Microsoft study and a 2026 survey, the tool alone decided the value that developers got.', verdict: 'False' },
            badge: 'Microsoft study 2025, survey 2026, tools not named',
            withMyth: true,
        },
        {
            heading: 'Firms with more AI capabilities against firms with fewer',
            text: 'Does the firm around the team matter too? Across firms, the productivity gain from AI pair coding depends on the AI capabilities of the firm: data, skills upgrade and AI governance. A cross-sectional sample of global firms gave this result in 2024. The row does not name the tools.',
            claimId: 'ai_workflow-85',
            check: { statement: 'In a 2024 sample of global firms, the gain from AI pair coding depended on data, skills and governance.', verdict: 'True' },
            badge: 'Global firms, 2024, cross-sectional, tools not named',
        },
    ],
    myth: {
        claimId: 'ai_workflow-27',
        heading: 'The myth of the license that works without a workflow change',
        text: 'The belief goes like this: buying AI coding licenses delivers productivity gains without changes to the workflow. We searched the research for this belief and found it contradicted. A practitioner article names it a myth, and a meta-analysis finds enterprise gains smaller than lab gains. A Microsoft survey of more than 500 developers found the value depending on team adoption, organizational support and peer learning, and a survey of 412 professionals found governance maturity moderating the gain. The sources cover 2024 to 2026 assistants.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Two teams in your company got the same AI coding tool on the same day. Three months later, one team uses it every day and the other barely touches it. Find what sets the teams apart.',
        illustrative: true,
        clues: [
            { label: 'The tool', text: 'Both teams got the same tool at the same version, with a license for every developer.' },
            { label: 'The people', text: 'Both teams have the same mix of junior and senior developers.' },
            { label: 'The first month', text: 'The team that uses the tool shares tips in a weekly session, and its manager gave it a month to learn. The other team had a target of quick gains from the first week, and a few early failures put most of its developers off.' },
            {
                label: 'The 2025 interview study', claimId: 'ai_workflow-82',
                text: 'In 2025 interviews with 54 developers in 27 teams, uneven use followed how each developer saw the tool and responded to early failures, and pressure for quick gains without time to learn undermined adoption.',
            },
            {
                label: 'The 2025 and 2026 studies', claimId: 'ai_workflow-47',
                text: 'From a 2025 Microsoft study with more than 500 survey responses, interviews and observation, and a 2026 survey of 412 professionals: team-level adoption, organizational support and peer learning decide how much value developers get from AI tools.',
            },
        ],
        suspects: ['The tool or its licenses', 'The experience of the developers', 'How each team took up the tool, with support and time to learn'],
        culprit: 2,
        solution: 'How each team took up the tool, with support and time to learn. Both teams got the same tool and licenses, which rules out the tool, and both have the same mix of experience, which rules out the people. In a 2025 interview study, pressure for quick gains undermined adoption. A 2025 Microsoft study and a 2026 survey of 412 professionals give the row that team adoption, support and peer learning decide the value.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company bought an AI coding license for every developer. The plan hands out the licenses with no change to how the teams work, and it expects a visible gain in the first month. The budget for data, training and AI governance goes to the licenses instead. What do you do?',
        hook: true,
        options: [
            {
                text: 'Push for quick gains in the first month, and give the developers no time to learn the tool.',
                claimId: 'ai_workflow-82',
                feedback: 'The finding "Frequent users against infrequent users, in one team" rules this out.',
            },
            {
                text: 'Hand out the licenses, and expect the value with no team adoption, support or peer learning.',
                claimId: 'ai_workflow-47',
                feedback: 'The finding "The tool alone against team adoption and support" rules this out.',
            },
            {
                text: 'Move the budget for data, skills and AI governance to the licenses, because the tool carries the gain.',
                claimId: 'ai_workflow-85',
                feedback: 'The finding "Firms with more AI capabilities against firms with fewer" rules this out.',
            },
            {
                text: 'Roll the tool out as a team change, with time to learn, peer learning and support, and keep the work on data, skills and governance.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-829. The next lesson, who-adopts-the-tool-and-why, is in QUIZ-830, so the merge of that batch adds the seeLessonId (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover the quality or the security of AI-written code, or who adopts the tool and why.',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz829Lessons = [exports.countingOutputInTelemetry, exports.whyOneMeasureIsNotEnough, exports.theTeamDecidesTheValue];
