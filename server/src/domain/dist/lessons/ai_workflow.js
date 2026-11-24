"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz831Lessons = exports.fasterAtWhatYouAlreadyKnow = exports.completionOrChat = exports.theTasksDevelopersHandOver = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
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
// ---- QUIZ-831: lessons 10 to 12, Task & Setting Fit. ----
exports.theTasksDevelopersHandOver = {
    id: 'the-tasks-developers-hand-over',
    area: 'ai_workflow',
    title: 'The tasks developers hand over',
    claimIds: ['ai_workflow-24', 'ai_workflow-66', 'ai_workflow-107', 'ai_workflow-98'],
    headings: {
        idea: 'Where Do You Point the Tool First?',
        show: 'Which Kind of Work Came Out Ahead',
        apply: 'Choosing the First Tasks',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team gets an AI coding assistant, and the lead asks where to point it first. One developer says to start with the hardest work, because that is where the hours go. Another wants it on the security module, because a second pair of eyes never hurts. This lesson looks at the tasks that developers hand to AI and where they report the gains, in studies up to 2026.',
    show: {
        illustrative: false,
        alt: 'Developers found AI assistants most valuable on monotonous, repetitive and structured tasks, in a 2025 Copilot field study and a review of 39 studies to 2024. Reported time savings concentrate in documentation, autocompletion, boilerplate and test generation, and shrink on complex multi-file or proprietary work and on planning and requirements, at one company with Copilot in 2024 and in a 2026 survey of 65 developers. In a 2025 survey of 72 practitioners, documentation was rated the most reliable use and complex code generation and debugging the hardest. In 11 interviews in 2026, developers relied on AI mainly for low-complexity, low-accountability tasks and limited it in security-critical or system-defining work. All four are self-reports, and the rows do not name the models.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two kinds of work, by what developers reported. Which kind came out ahead on the measure that the card names?',
            bins: ['The first kind of work', 'The second kind of work'],
            // QUIZ-831. The recap after the findings, one card for each finding, in their order. Two cards take the form "B, against A", so each bin gets a card (QUIZ-771-2).
            cards: [
                { label: 'Reported value: monotonous, repetitive and structured tasks, against other tasks', bin: 0, result: 'Developers found AI assistants most valuable on monotonous, repetitive and structured tasks, in a 2025 Copilot field study and a review of 39 studies to 2024. These are reported gains, not measured speed.' },
                { label: 'Reported time savings: complex multi-file or proprietary work, against documentation and boilerplate', bin: 1, result: 'Reported savings concentrate in documentation, autocompletion, boilerplate and test generation, and shrink on complex multi-file or proprietary work, with GitHub Copilot at one company in 2024 and in a 2026 survey of 65 developers.' },
                { label: 'Practitioner ratings, most reliable against hardest: documentation, against complex code generation and debugging', bin: 0, result: 'Practitioners rated documentation the most reliable use and complex code generation and debugging the hardest, in a 2025 survey of 72 practitioners, tools not named.' },
                { label: 'Reliance on AI: security-critical or system-defining work, against low-complexity, low-accountability tasks', bin: 1, result: 'Developers relied on AI mainly for low-complexity, low-accountability tasks and limited it in security-critical or system-defining work, in 11 interviews in 2026, tools not named.' },
            ],
        },
    },
    // QUIZ-831. From the reader's own case (where developers find the tool useful), to where the time savings sit, to which uses they trust, to where they hold back on purpose.
    findings: [
        {
            heading: 'Monotonous and structured tasks against other tasks',
            text: 'Where do developers say that an AI assistant helps them most? In a 2025 Copilot field study and a systematic review of 39 studies to 2024, developers find AI assistants most valuable on monotonous, repetitive and structured tasks. The review lists the automation of trivial and repetitive tasks among the most reported gains. Both measure satisfaction and reported gains, not measured speed, and the row does not name the models.',
            claimId: 'ai_workflow-24',
            check: { statement: 'In a 2025 Copilot field study and a review to 2024, developers found AI most valuable on repetitive tasks.', verdict: 'True' },
            badge: 'Copilot study 2025, review to 2024, self-report',
        },
        {
            heading: 'Documentation and boilerplate against complex multi-file work',
            text: 'So where do the reported time savings sit? Reported AI time savings concentrate in documentation, autocompletion, boilerplate and test generation. They shrink on complex multi-file or proprietary work, and on planning and requirements. At one company in 2024, GitHub Copilot on large proprietary code bases gave reported savings of up to 50 percent on documentation, and it was weak on C and C++ across several files. In a 2026 survey of 65 developers with a review, more than 70 percent reported that they halved the time for boilerplate and documentation, and the row does not name the models.',
            claimId: 'ai_workflow-66',
            check: { statement: 'At one company in 2024, Copilot gave its largest reported savings on C and C++ work across several files.', verdict: 'False' },
            badge: 'Reported, GitHub Copilot one company 2024, survey 2026',
        },
        {
            heading: 'Documentation against complex code generation and debugging',
            text: 'Which uses do practitioners trust most? Practitioners rate documentation as the most reliable use of generative AI, and complex code generation and debugging as the hardest. The more proficient practitioners also use it for debugging and code review. A 2025 survey of 72 practitioners who use generative AI found this, in a preprint, and the row does not name the tools or the models. It is self-report.',
            claimId: 'ai_workflow-107',
            check: { statement: 'In a 2025 survey of 72 practitioners, tools not named, complex code generation was rated the most reliable use.', verdict: 'False' },
            badge: '72 practitioners, 2025 preprint, tools not named',
        },
        {
            heading: 'Low-accountability tasks against security-critical work',
            text: 'And where do developers hold back on purpose? Developers rely on AI mainly for low-complexity, low-accountability tasks. They deliberately limit it in security-critical or system-defining work, because they hold responsibility for correctness themselves. Eleven interviews with developers who work in teams found this in 2026, and the row does not name the tools. It is self-report, and it says nothing about what AI code does to security.',
            claimId: 'ai_workflow-98',
            check: { statement: 'In 11 interviews in 2026, tools not named, developers deliberately limited AI in security-critical work.', verdict: 'True' },
            badge: '11 interviews, 2026, tools not named',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team gets an AI coding assistant. The lead plans to skip the routine work and point it first at complex code generation and debugging in the large proprietary C++ code base, where the lead expects developers to report the largest time savings. The lead also expects the developers to hand the security module to it as readily as anything else. What do you do?',
        hook: true,
        options: [
            {
                text: 'Skip the monotonous and repetitive tasks, because developers find the assistant least useful there.',
                claimId: 'ai_workflow-24',
                feedback: 'The finding "Monotonous and structured tasks against other tasks" rules this out.',
            },
            {
                text: 'Expect developers to report the largest time savings on complex multi-file work in the proprietary code base.',
                claimId: 'ai_workflow-66',
                feedback: 'The finding "Documentation and boilerplate against complex multi-file work" rules this out.',
            },
            {
                text: 'Start with complex code generation and debugging, because practitioners rate them the most reliable uses.',
                claimId: 'ai_workflow-107',
                feedback: 'The finding "Documentation against complex code generation and debugging" rules this out.',
            },
            {
                text: 'Expect the developers to hand the security-critical module to the assistant as readily as routine tasks.',
                claimId: 'ai_workflow-98',
                feedback: 'The finding "Low-accountability tasks against security-critical work" rules this out.',
            },
            {
                text: 'Start with documentation, boilerplate and repetitive tasks, keep the security-critical and system-defining work with the developers, as the interviewed developers did, and measure the time on your own tasks.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the security of AI-written code, or which interaction mode, completion or chat, fits a task.',
        seeLessonId: 'completion-or-chat',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.completionOrChat = {
    id: 'completion-or-chat',
    area: 'ai_workflow',
    title: 'Completion or chat',
    claimIds: ['ai_workflow-50', 'ai_workflow-25', 'ai_workflow-105'],
    headings: {
        idea: 'Which Way of Asking Is Faster?',
        show: 'Which Side Came Out Ahead',
        apply: 'Choosing the Mode',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team argues about how to use its AI assistant. Half the team wants inline completion in the editor, the other half types every request into a chat window, and a few still search the web for each answer. Each side says that its way is faster for all work. This lesson looks at completion against chat, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'Both an autocomplete assistant and a chat assistant raised productivity on Python tasks over coding with a web browser alone, in one small study of 24 programmers with 2022 to 2023 Copilot autocomplete and a GPT-3 chat interface. The best interaction mode depends on task complexity: inline completion wins on simple work and chat on complex work, and mixing both in one task reduces the benefit, in a controlled study of 60 participants with one fixed 2025 to 2026 model that the row does not name, and a 2025 Copilot field study. Developer conversations with ChatGPT shared on GitHub are mostly one to three turns and serve implementation and maintenance far more than other activities, in 2,547 shared links from May 2023 to June 2024.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on the measure that it names. Which side came out ahead?',
            bins: ['The first side came out ahead', 'The second side came out ahead'],
            // QUIZ-831. The recap after the findings, one card for each finding, in their order. The -25 card takes its first clause in the form "B, against A" (QUIZ-758-1, QUIZ-771-2).
            cards: [
                { label: 'Productivity on Python tasks: an autocomplete or a chat assistant, against a web browser alone', bin: 0, result: 'Both assistants raised productivity over a web browser alone, in one small study of 24 programmers with 2022 to 2023 Copilot autocomplete and a GPT-3 chat interface.' },
                { label: 'Benefit on simple work: chat, against inline completion', bin: 1, result: 'Inline completion won on simple work and chat on complex work, in a controlled study of 60 participants with one fixed 2025 to 2026 model, and a 2025 Copilot field study.' },
                { label: 'Share of shared ChatGPT conversations: implementation and maintenance, against other activities', bin: 0, result: 'Shared conversations served implementation and maintenance far more than other activities, in 2,547 links from May 2023 to June 2024. Only shared conversations count.' },
            ],
        },
    },
    // QUIZ-831. From the reader's own case (does either assistant beat the browser), to which mode fits which task, to what chat use looks like when developers choose it.
    findings: [
        {
            heading: 'Autocomplete and chat assistants against a web browser alone',
            text: 'Does either kind of assistant help at all? Both an autocomplete assistant and a chat assistant raised productivity on Python tasks over coding with a web browser alone. Each one produced its own usage pattern. One small study of 24 programmers found this, with 2022 to 2023 Copilot autocomplete and a chat interface on GPT-3.',
            claimId: 'ai_workflow-50',
            check: { statement: 'In one small 2022 to 2023 study of 24 programmers, only the GPT-3 chat assistant beat a web browser alone.', verdict: 'False' },
            badge: '24 programmers, Copilot, GPT-3 chat, 2022 to 2023',
        },
        {
            heading: 'Inline completion against chat, by task complexity',
            text: 'So which mode do you pick for a task? The best interaction mode depends on task complexity: inline completion wins on simple work, and chat wins on complex work. Mixing both in one task reduces the benefit. A controlled study with 60 participants and one fixed model from 2025 to 2026 found this, with a 2025 Copilot field study, and the row does not name the model.',
            claimId: 'ai_workflow-25',
            check: { statement: 'In a 2025 to 2026 controlled study and a 2025 Copilot field study, chat won on simple work.', verdict: 'False' },
            badge: 'Unnamed model 2025 to 2026, Copilot study 2025',
        },
        {
            heading: 'Implementation and maintenance against other activities in shared chats',
            text: 'What does chat use look like when developers choose it themselves? Developer conversations with ChatGPT shared on GitHub are short and task-focused, mostly one to three turns. They serve implementation and maintenance far more than other activities, and code generation and code modification were the most common tasks. The study read 2,547 shared conversation links from May 2023 to June 2024, and the row does not name the model. It is observational, and it covers only the conversations that developers chose to share.',
            claimId: 'ai_workflow-105',
            check: { statement: 'In 2,547 shared ChatGPT conversations from 2023 to 2024, most ran to one to three turns.', verdict: 'True' },
            badge: '2,547 shared ChatGPT conversations, 2023 to 2024',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team sets one rule for its AI assistant. One colleague wants to keep the web browser alone, because an assistant adds nothing. Another wants chat for every task, simple or complex, with free switches to completion inside each task. The plan also budgets for long chat sessions of many turns about work other than the code. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the web browser alone, because an assistant adds nothing on coding tasks.',
                claimId: 'ai_workflow-50',
                feedback: 'The finding "Autocomplete and chat assistants against a web browser alone" rules this out.',
            },
            {
                text: 'Use chat for every task, and switch between completion and chat freely inside one task.',
                claimId: 'ai_workflow-25',
                feedback: 'The finding "Inline completion against chat, by task complexity" rules this out.',
            },
            {
                text: 'Expect the chats that developers share on GitHub to run long, over many turns, about work other than implementation.',
                claimId: 'ai_workflow-105',
                feedback: 'The finding "Implementation and maintenance against other activities in shared chats" rules this out.',
            },
            {
                text: 'Use inline completion for simple work and chat for complex work, keep to one mode inside a task, and expect the chats that developers share to be short and about the code.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why developers use an assistant, to go faster or to explore a solution.',
        seeLessonId: 'faster-at-what-you-already-know',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.fasterAtWhatYouAlreadyKnow = {
    id: 'faster-at-what-you-already-know',
    area: 'ai_workflow',
    title: 'Faster at what you already know',
    claimIds: ['ai_workflow-67', 'ai_workflow-71', 'ai_workflow-104'],
    headings: {
        idea: 'What Do You Ask the Tool To Do?',
        show: 'Which Use Came First',
        apply: 'Planning the Uses',
        close: 'Boss fight',
    },
    idea: 'Suppose that your manager reads that AI tools write code, and plans to give the tool new kinds of work. It will brainstorm the designs, gather the requirements with the client, and write code that ships as it is. The plan sounds bold, and it assumes that developers already use the tool this way. This lesson looks at what developers in fact use AI tools for, in studies from 2022 and 2023.',
    show: {
        illustrative: false,
        alt: 'Developers use a code assistant mostly to go faster on what they already know how to do, and much less to explore or brainstorm a solution, in a grounded theory of 20 programmers with 2022 Copilot and a 2023 survey of 410 developers. Professional engineers used ChatGPT more often for guidance on how to solve a task or to learn a topic than to generate ready-to-use code, in 24 professionals observed over one week in 2023. Early adopters used LLMs heavily for implementation and debugging and little for requirements gathering and collaborative work, and often discarded the generated code, in 16 interviews from early to mid 2023 with ChatGPT-era tools.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two uses of an AI tool. Which use did developers report more often?',
            bins: ['The first use', 'The second use'],
            // QUIZ-831. The recap after the findings, one card for each finding, in their order. The -71 card takes the form "B, against A", so each bin gets a card (QUIZ-771-2).
            cards: [
                { label: 'A code assistant: going faster on known work, against exploring a solution', bin: 0, result: 'Developers used the assistant mostly to go faster on what they already knew, in 20 programmers with 2022 Copilot and a 2023 survey of 410 developers.' },
                { label: 'ChatGPT at work: ready-to-use code, against guidance on how to solve a task', bin: 1, result: 'The engineers used ChatGPT more often for guidance or to learn a topic, in 24 professionals over one week in 2023.' },
                { label: 'Early LLM use: implementation and debugging, against requirements gathering', bin: 0, result: 'Early adopters used LLMs heavily for implementation and debugging and little for requirements gathering, in 16 interviews from 2023 with ChatGPT-era tools.' },
            ],
        },
    },
    // QUIZ-831. From the reader's own case (the code assistant in the editor), to chat at work, to where the tool sees little use and what happens to its code.
    findings: [
        {
            heading: 'Known work against exploration with a code assistant',
            text: 'What do you reach for the assistant to do? Developers use a code assistant mostly to go faster on what they already know how to do, and much less to explore or brainstorm a solution. A grounded theory of 20 programmers with 2022 Copilot found an acceleration mode and an exploration mode. In a 2023 survey of 410 developers, developers used assistants to save keystrokes, finish faster and recall syntax, and less to brainstorm. The row does not name the models.',
            claimId: 'ai_workflow-67',
            check: { statement: 'In a 2023 survey of 410 developers, assistants were used mostly to brainstorm.', verdict: 'False' },
            badge: 'Copilot 2022, survey of 410 in 2023',
        },
        {
            heading: 'Guidance against ready-to-use code from ChatGPT',
            text: 'Does a chat tool change that picture? Professional engineers use ChatGPT more often for guidance on how to solve a task, or to learn a topic, than to generate ready-to-use code. 24 professionals were observed over one week of their own work with ChatGPT in 2023, and the row does not name the model. The sample is small, and the period is short. This row measures a chat tool, and the finding before it measures a code assistant.',
            claimId: 'ai_workflow-71',
            check: { statement: 'Over one week in 2023, 24 professionals used ChatGPT mostly to generate ready-to-use code.', verdict: 'False' },
            badge: '24 professionals, one week, 2023 ChatGPT',
        },
        {
            heading: 'Implementation and debugging against requirements and collaborative work',
            text: 'Where does the tool see little use, and what happens to its code? Early adopters used LLMs heavily for implementation and debugging, and little for requirements gathering and collaborative work. They often discarded the generated code. Sixteen interviews with professionals who used LLM tools in early to mid 2023 found this, with ChatGPT-era tools, and the row does not name the models. It is self-report.',
            claimId: 'ai_workflow-104',
            check: { statement: 'In 16 interviews from 2023 with ChatGPT-era tools, early adopters used LLMs heavily for requirements gathering.', verdict: 'False' },
            badge: '16 interviews, 2023, ChatGPT-era tools',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your manager plans the rollout of an AI tool on three expectations. Developers will use the code assistant mostly to explore new designs. Engineers will use the chat tool mostly to produce code that ships as it is. The tool will also take over requirements gathering, and the team will keep the code that it generates. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect developers to use the code assistant mostly to explore and brainstorm new designs.',
                claimId: 'ai_workflow-67',
                feedback: 'The finding "Known work against exploration with a code assistant" rules this out.',
            },
            {
                text: 'Expect the engineers to use ChatGPT mostly to generate code that is ready to use.',
                claimId: 'ai_workflow-71',
                feedback: 'The finding "Guidance against ready-to-use code from ChatGPT" rules this out.',
            },
            {
                text: 'Expect heavy use of the LLM for requirements gathering, and expect the team to rarely discard the code that it generates.',
                claimId: 'ai_workflow-104',
                feedback: 'The finding "Implementation and debugging against requirements and collaborative work" rules this out.',
            },
            {
                text: 'Plan for the tool to speed up known work and to give guidance, keep requirements and collaborative work with the team, and expect developers to discard the generated code often.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-831. The next lesson, what-developers-want-to-delegate, is in QUIZ-832, so the merge of that batch adds the seeLessonId (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover what developers say that they want to delegate to AI.',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz831Lessons = [exports.theTasksDevelopersHandOver, exports.completionOrChat, exports.fasterAtWhatYouAlreadyKnow];
