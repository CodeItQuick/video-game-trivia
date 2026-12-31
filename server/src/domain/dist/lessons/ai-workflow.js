"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz839Lessons = exports.confidenceAndCriticalThinking = exports.handingTheThinkingToTheAi = exports.quiz838Lessons = exports.howAiCodeGetsChecked = exports.trustInTheAssistant = exports.whatAddsToTheLoad = exports.quiz837Lessons = exports.theVerificationLoad = exports.whereTheTimeGoes = exports.newcomersJuniorsAndAgents = exports.quiz836Lessons = exports.askingTheAiInsteadOfATeammate = exports.whereNovicesLookWithAiHelp = exports.toolsForANewCodebase = exports.quiz835Lessons = exports.explanationsThatDoMore = exports.aiExplanationsAsOnboarding = exports.fastWorkInCodeYouDoNotKnow = exports.quiz834Lessons = exports.aHumanPartnerOrAnAiPartner = exports.whatLearnersThinkTheyLearned = exports.structureAroundTheTool = exports.quiz833Lessons = exports.howTheAssistantIsUsed = exports.theAssistantLearnersLikeBest = exports.whatStudentsKeepAfterwards = exports.quiz832Lessons = exports.higherScoresWithoutMoreLearning = exports.nicheLanguagesAndOtherWork = exports.whatDevelopersWantToDelegate = exports.quiz831Lessons = exports.fasterAtWhatYouAlreadyKnow = exports.completionOrChat = exports.theTasksDevelopersHandOver = exports.quiz830Lessons = exports.whenTheTaskGetsHarder = exports.expertsOnCodeTheyKnow = exports.whoAdoptsTheToolAndWhy = exports.quiz829Lessons = exports.theTeamDecidesTheValue = exports.whyOneMeasureIsNotEnough = exports.countingOutputInTelemetry = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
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
    title: 'Did it save you time?',
    claimIds: ['ai_workflow-06', 'ai_workflow-26', 'ai_workflow-64', 'ai_workflow-07'],
    bet: { saidIn: 'Said at stand-up', belief: 'I\'m faster with AI. I can feel it.' },
    play: {
        toy: 'draw-your-guess',
        study: 'Sixteen experienced developers did 246 real tasks in projects they knew well, with early-2025 tools. Other people and newer tools may do better. The feeling still isn\'t a stopwatch.',
        claimId: 'ai_workflow-06',
        note: 'Only the dashed bar is made up. The other three are from the trial.',
    },
    decide: {
        who: 'Nadia',
        ask: 'The whole team says AI saves them an hour a day. Can I put that in the report?',
        job: {
            title: 'The same ten tasks',
            unit: 'faster with AI',
            before: { label: 'What the team felt', good: 9 },
            after: { label: 'What the clock said', good: 5 },
        },
        options: [
            {
                text: 'Time some tasks first, with it and without it.',
                reply: 'They felt faster on 9 of 10 tasks. The clock says 5. The report says 5 too.',
                right: true,
            },
            {
                text: 'Yes. They\'d know if it saved them time.',
                reply: 'My manager asked how we measured it. I said that we asked people, and that was the end of it.',
            },
            {
                text: 'Count the lines of code instead.',
                reply: 'They wrote a lot more code, and deleted a lot more of it too. I still don\'t know if they saved any time.',
            },
        ],
        walkedIn: 'I\'d feel it if it saved me time.',
        leaving: 'Feeling faster and being faster are two numbers. Time it.',
    },
    prove: ['ai_workflow-06'],
    headings: {
        idea: 'Did the Tool Pay Off?',
        show: 'What Developers Felt and What Was Measured',
        apply: 'Reporting the Gain',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team used an AI coding tool for a quarter, and now you must report whether it paid off. The quickest way is a survey: ask everyone how much faster they feel. The tool dashboard also shows a healthy acceptance rate, so the report almost writes itself. This lesson looks at what developers think they gained and what the measures show, in studies from 2022 to 2025.',
    show: {
        illustrative: false,
        alt: 'In one trial on early-2025 tools, developers forecast 24 percent faster, reported 20 percent faster afterwards, and were measured 19 percent slower, with models that the row does not name. Two years of IDE telemetry from 800 developers, with 2023 to 2025 in-IDE assistants, found that AI users produce substantially more code and delete significantly more of it, while their self-reports show little change. Perceived productivity follows accepted code and is highest among inexperienced users and those who skip tests, review and version control, in two studies: 868 scientists who program (2025) and a GitHub Copilot study (2022). In the Copilot study, the acceptance rate drove perceived productivity more than how long completions persisted.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-828. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The forecast speed-up against the measured one', 'Forecast 24 percent faster, reported 20 percent faster, measured 19 percent slower', 'One trial, early-2025 tools, models not named'],
                ['What telemetry counts against what developers report', 'More code produced and more code deleted, with little change in self-reports', '800 developers, 2023 to 2025 in-IDE assistants'],
                ['Accepted code against perceived productivity', 'Perceived productivity follows accepted code, and is highest among inexperienced users and those who skip tests, review and version control', '868 scientists who program, 2025, and a 2022 Copilot study (acceptance rate over persistence)'],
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
            text: 'Does a high acceptance rate at least show who gains? Perceived productivity with an AI assistant follows how much generated code is accepted. It is highest among inexperienced users and those who skip tests, review and version control. The row draws on a 2025 study of 868 scientists who program, mostly with general-purpose chat tools, and a 2022 GitHub Copilot study, and it does not name the models. In the Copilot study, the acceptance rate drove perceived productivity more than how long completions persisted.',
            claimId: 'ai_workflow-64',
            check: { statement: 'In the studies behind this row, perceived productivity was lowest among inexperienced users.', verdict: 'False' },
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
    order: ['bet', 'play', 'decide', 'close', 'sources'],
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
    bossFight: {
        notCovered: 'This lesson does not cover lines of code as a measure of AI impact, or how telemetry counts the output of developers.',
        seeLessonId: 'counting-output-in-telemetry',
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
    bossFight: {
        notCovered: 'This lesson does not cover the quality or the security of AI-written code, or who adopts the tool and why.',
        seeLessonId: 'who-adopts-the-tool-and-why',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz829Lessons = [exports.countingOutputInTelemetry, exports.whyOneMeasureIsNotEnough, exports.theTeamDecidesTheValue];
// ---- QUIZ-830: lessons 7 to 9, Productivity & Measurement and Task & Setting Fit. ----
exports.whoAdoptsTheToolAndWhy = {
    id: 'who-adopts-the-tool-and-why',
    area: 'ai_workflow',
    title: 'Who adopts the tool, and why',
    claimIds: ['ai_workflow-84', 'ai_workflow-99', 'ai_workflow-101', 'ai_workflow-103'],
    headings: {
        idea: 'Will the Engineers Pick It Up?',
        show: 'What Drove Adoption, and What Adopters Merged',
        apply: 'Running the Rollout',
        close: 'Boss fight',
    },
    idea: 'Suppose that your company buys an AI coding tool for every engineer, and you run the rollout. The tool works, so you expect the engineers to pick it up on their own. A memo goes out, the licences go live, and you sit back to wait for the gain. This lesson looks at who adopts the tool and why, and at who gains from it, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Early adoption of generative AI by software engineers was driven mainly by compatibility with existing workflows, in a 2023 survey of 100 and 183 engineers with ChatGPT-era tools. Trust followed output quality, functional value and goal maintenance, and trust with cognitive style predicted adoption intention and then reported use, in a 2025 survey of 238 developers at GitHub and Microsoft, tools not named. In an early-2026 rollout of Claude Code and GitHub Copilot CLI at Microsoft, first use spread mainly through social networks, retention followed coding activity more than demographics, and adopters merged about 24 percent more pull requests, in a preprint. In a 2024 IBM deployment of watsonx Code Assistant, developers often reported a net productivity increase, but not every user experienced the benefit.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-830. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Compatibility with the workflow against perceived usefulness', 'Compatibility with existing workflows drove early adoption more than perceived usefulness or social factors', 'Survey of 100 and 183 engineers, 2023, ChatGPT-era tools'],
                ['Trust in the output against adoption and use', 'Trust followed output quality, functional value and goal maintenance, and with cognitive style predicted adoption intention and reported use', '238 developers at GitHub and Microsoft, 2025, tools not named, self-report'],
                ['Social networks and coding activity against demographics', 'First use spread mainly through social networks, retention followed coding activity, and adopters merged about 24 percent more pull requests', 'Microsoft engineers, early 2026, Claude Code and GitHub Copilot CLI, a preprint'],
                ['Users who gained against users who did not', 'Developers often reported a net productivity increase, but not every user experienced the benefit', '669 IBM developers, 2024, watsonx Code Assistant, perceived'],
            ],
            claimIds: ['ai_workflow-84', 'ai_workflow-99', 'ai_workflow-101', 'ai_workflow-103'],
        },
    },
    // QUIZ-830. From the reader's own case (the first pick-up), to the trust that leads to use, to how use spreads and what it gives, to the limit that not every user gains.
    findings: [
        {
            heading: 'Compatibility with the workflow against perceived usefulness',
            text: 'What makes an engineer pick up the tool in the first place? Early adoption of generative AI by software engineers was driven mainly by compatibility with existing workflows, more than by perceived usefulness or social factors. A survey of 100 engineers built the model, and 183 more validated it with structural equation modeling, in 2023 with ChatGPT-era tools. The row does not name the models, and it covers early adoption only.',
            claimId: 'ai_workflow-84',
            check: { statement: 'In a 2023 survey of engineers, perceived usefulness drove early adoption more than compatibility with existing workflows.', verdict: 'False' },
            badge: '100 and 183 engineers, 2023, ChatGPT era',
        },
        {
            heading: 'Trust in the output against adoption and use',
            text: 'Does trust in the tool predict whether a developer means to use it? Developers\' trust in generative AI follows output quality, functional value and goal maintenance. Trust, together with cognitive style, predicts adoption intention and then reported use. A 2025 survey of 238 developers at GitHub and Microsoft found this with structural equation modeling, and the row does not name the tools. The data is self-report.',
            claimId: 'ai_workflow-99',
            check: { statement: 'In a 2025 survey of 238 developers, trust in generative AI followed output quality.', verdict: 'True' },
            badge: '238 developers, 2025, tools not named, self-report',
        },
        {
            heading: 'Social networks and coding activity against demographics',
            text: 'How does use spread through a large company, and how much did adopters merge? In a large rollout of command-line coding agents, first use spread mainly through social networks. Retention followed coding activity more than demographics, and adopters merged about 24 percent more pull requests. The rollout covered tens of thousands of Microsoft engineers over four months of early 2026, with Claude Code and GitHub Copilot CLI, and the row does not name the models. The source is a preprint, and merged pull requests are an output proxy.',
            claimId: 'ai_workflow-101',
            check: { statement: 'In an early-2026 rollout at Microsoft, first use of command-line coding agents spread mainly through social networks.', verdict: 'True' },
            badge: 'Microsoft engineers, early 2026, two CLI agents, preprint',
        },
        {
            heading: 'Users who gained against users who did not',
            text: 'Does every user gain once the tool is in place? In an enterprise deployment of an LLM code assistant, developers often reported a net productivity increase, but not every user experienced the benefit. Surveys of two cohorts of 669 IBM developers and 15 usability sessions found this, with watsonx Code Assistant in 2024. The row does not name the model, and the result is perceived productivity.',
            claimId: 'ai_workflow-103',
            check: { statement: 'In a 2024 IBM deployment of watsonx Code Assistant, every user reported a net productivity increase.', verdict: 'False' },
            badge: '669 IBM developers, 2024, watsonx Code Assistant',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Microsoft engineers who adopted command-line coding agents in early 2026: about how many percent more pull requests did they merge?',
                min: 0, max: 100, low: 24, high: 24, unit: '%', claimId: 'ai_workflow-101',
                reveal: 'About 24 percent more, in a rollout to tens of thousands of Microsoft engineers in early 2026, with Claude Code and GitHub Copilot CLI, a preprint.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company buys an AI coding tool for every engineer, and you run the rollout. The plan sells the tool on its usefulness in a memo, and leaves the current workflow as it is. Nobody checks whether the engineers trust what the tool writes. The plan expects demographics to show who keeps using the tool, and the memo to spread first use. It also expects every user to report a gain. What do you do?',
        hook: true,
        options: [
            {
                text: 'Sell the tool on its usefulness, and let the fit with the current workflow wait.',
                claimId: 'ai_workflow-84',
                feedback: 'The finding "Compatibility with the workflow against perceived usefulness" rules this out.',
            },
            {
                text: 'Push adoption with a launch campaign, and ignore whether the engineers trust the output.',
                claimId: 'ai_workflow-99',
                feedback: 'The finding "Trust in the output against adoption and use" rules this out.',
            },
            {
                text: 'Expect demographics, not coding activity, to show who keeps using the tool, and expect the memo alone to spread first use.',
                claimId: 'ai_workflow-101',
                feedback: 'The finding "Social networks and coding activity against demographics" rules this out.',
            },
            {
                text: 'Expect every user to report a gain once the tool is in place.',
                claimId: 'ai_workflow-103',
                feedback: 'The finding "Users who gained against users who did not" rules this out.',
            },
            {
                text: 'Fit the tool into the current workflow, let it spread through teammates, watch the quality of its output, and ask each user whether it helps them.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how coding agents behave, or the quality of the code that the tool writes.',
        seeLessonId: 'experts-on-code-they-know',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.expertsOnCodeTheyKnow = {
    id: 'experts-on-code-they-know',
    area: 'ai_workflow',
    title: 'Experts on code they know',
    claimIds: ['ai_workflow-03', 'ai_workflow-04', 'ai_workflow-48'],
    headings: {
        idea: 'Experience Plus AI, Twice as Fast?',
        show: 'Where the Gains Were Measured',
        apply: 'Planning for Your Own Codebase',
        close: 'Boss fight',
    },
    idea: 'Suppose that you know your codebase well, after years on a mature project. A vendor trial says that AI tools made developers much faster, so you expect the same speed-up. Experience plus AI sounds like the best of both worlds. This lesson looks at experts on code that they know, and at the tasks where the gains were measured, in studies from 2022 to 2025.',
    show: {
        illustrative: false,
        alt: 'Experienced developers on mature open-source projects they knew well were 19 percent slower with early-2025 AI tools, in a study of 16 developers and 246 randomized tasks with Cursor and Claude 3.5 and 3.7 Sonnet. In a cross-study comparison, measured speed-ups were largest on bounded greenfield tasks, 55.8 percent on a from-scratch HTTP server with 2022 Copilot, and smaller on complex enterprise tasks, about 21 percent with a wide interval with 2024 Google internal tools, and the two designs differ in more than task type. In one 2024 enterprise trial of 96 Google engineers, developers who spent more hours a day on code-related work gained more speed from AI.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-830. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Experienced developers on code they knew, with AI tools against without', '19 percent slower with AI tools', '16 developers, 246 randomized tasks, 2025, Cursor with Claude 3.5 and 3.7 Sonnet'],
                ['Bounded greenfield tasks against complex enterprise tasks', 'Largest speed-ups on greenfield tasks, smaller on enterprise tasks', 'Cross-study comparison, 2022 Copilot and 2024 Google internal tools'],
                ['More hours a day on code against fewer', 'Developers with more hours a day on code-related work gained more speed', 'One trial, 96 Google engineers, 2024 internal tools'],
            ],
            claimIds: ['ai_workflow-03', 'ai_workflow-04', 'ai_workflow-48'],
        },
    },
    // QUIZ-830. From the reader's own case (an expert on a known codebase), to the task type where gains were measured, to who gains more inside one enterprise trial.
    findings: [
        {
            heading: 'Experienced developers on code they knew, with AI tools against without',
            text: 'What happens when experts use the tool on code that they know well? Experienced developers who worked on mature open-source projects they knew well were 19 percent slower with early-2025 AI tools. A study of 16 developers and 246 randomized tasks found this, with Cursor and Claude 3.5 and 3.7 Sonnet, from February to June 2025. The row calls this setting the opposite of the greenfield tasks of the trials that found gains. A student study with 2023-era assistants also found that experienced participants could take longer.',
            claimId: 'ai_workflow-03',
            check: { statement: 'In a 2025 study with Claude 3.5 and 3.7 Sonnet, experienced developers on known projects were faster.', verdict: 'False' },
            badge: '16 developers, 2025, Claude 3.5 and 3.7 Sonnet',
        },
        {
            heading: 'Bounded greenfield tasks against complex enterprise tasks',
            text: 'So where were the large gains measured? Measured speed-ups are largest on bounded greenfield tasks and smaller on complex enterprise tasks. A cross-study comparison gives 55.8 percent on a from-scratch HTTP server with 2022 Copilot, and about 21 percent, with a wide interval, on an enterprise task with 2024 Google internal tools. The row does not name the models, and the two designs differ in more than task type.',
            claimId: 'ai_workflow-04',
            check: { statement: 'In a cross-study comparison, speed-ups were smaller on bounded greenfield tasks than on complex enterprise tasks.', verdict: 'False' },
            badge: 'Cross-study comparison, 2022 Copilot, 2024 Google tools',
        },
        {
            heading: 'More hours a day on code against fewer',
            text: 'Inside an enterprise, who gains more speed from AI? In an enterprise trial, developers who spent more hours a day on code-related work gained more speed from AI. The trial randomized 96 Google engineers on one enterprise task, with 2024 internal tools, and the row does not name the models. It is the same trial that gives the 21 percent with a wide interval.',
            claimId: 'ai_workflow-48',
            check: { statement: 'In a 2024 trial of 96 Google engineers, those with more daily hours on code-related work gained less speed.', verdict: 'False' },
            badge: 'One trial, 96 Google engineers, 2024 internal tools',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Experienced developers on mature open-source projects that they knew well used early-2025 AI tools. How many percent slower were they?',
                min: 0, max: 100, low: 19, high: 19, unit: '%', claimId: 'ai_workflow-03',
                reveal: '19 percent slower, in a 2025 study of 16 developers with Cursor and Claude 3.5 and 3.7 Sonnet.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team of experienced developers maintains a complex enterprise codebase, and also a mature open-source project that each member knows well. A vendor shows a trial in which developers built a small server from scratch much faster with AI, and your lead wants to plan on that gain. The lead also wants to give the tool first to the engineers who spend the fewest hours a day on code. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect your experienced developers to get faster on the mature open-source project that they already know.',
                claimId: 'ai_workflow-03',
                feedback: 'The finding "Experienced developers on code they knew, with AI tools against without" rules this out.',
            },
            {
                text: 'Plan your complex enterprise work on the gain from the from-scratch task.',
                claimId: 'ai_workflow-04',
                feedback: 'The finding "Bounded greenfield tasks against complex enterprise tasks" rules this out.',
            },
            {
                text: 'Give the tool first to the engineers who spend the fewest hours a day on code.',
                claimId: 'ai_workflow-48',
                feedback: 'The finding "More hours a day on code against fewer" rules this out.',
            },
            {
                text: 'Measure the speed on your own codebase before you plan on a gain, and expect it to differ by task and by developer.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the quality of the code that AI writes, or how the accuracy of the assistant changes as a task gets harder.',
        seeLessonId: 'when-the-task-gets-harder',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whenTheTaskGetsHarder = {
    id: 'when-the-task-gets-harder',
    area: 'ai_workflow',
    title: 'When the task gets harder',
    claimIds: ['ai_workflow-80', 'ai_workflow-23', 'ai_workflow-109'],
    headings: {
        idea: 'Hand It the Hard One Too?',
        show: 'Which Side Did Better',
        apply: 'Matching the Task to the Tool',
        close: 'Boss fight',
    },
    idea: 'Suppose that a chat assistant helped you all week on small fixes, and now a hard bug lands on your desk. It reaches into three other classes and needs a feel for the whole project. The assistant was right every time so far, so why not hand it this one too? This lesson looks at what happens to AI help as the task gets harder, in studies from 2023 to 2024.',
    show: {
        illustrative: false,
        alt: 'Three cards. ChatGPT helped most on simple, well-scoped issues and less on complex issues that need project-specific understanding, in 686 shared conversations with 2023 to 2024 ChatGPT. Assistant accuracy fell sharply on harder tasks: 2024 Copilot scored 89.3 percent on easy and 43.4 percent on hard LeetCode problems. Against Stack Overflow, ChatGPT gave better code on algorithmic and library tasks, in a small 2023 student study, a preprint, and Stack Overflow did better on debugging.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of one study. Which side did better?',
            bins: ['The first one did better', 'The second one did better'],
            // QUIZ-830. The recap after the findings, one card for each finding, in their order. Every row favors its first side, so the -23 card takes the form "B, against A" (QUIZ-771-2). The -109 card takes its first clause (QUIZ-758-1).
            cards: [
                { label: 'Help from ChatGPT: simple, well-scoped issues, against complex project-specific issues', bin: 0, result: 'ChatGPT helped most on simple, well-scoped issues, in 686 shared conversations with 2023 to 2024 ChatGPT.' },
                { label: 'Assistant accuracy: hard tasks, against easy tasks', bin: 1, result: 'Accuracy fell sharply on hard tasks: 89.3 percent on easy and 43.4 percent on hard LeetCode problems, with 2024 Copilot.' },
                { label: 'Code on algorithmic and library tasks: ChatGPT, against Stack Overflow', bin: 0, result: 'ChatGPT gave better code, in a small 2023 student study, a preprint. Stack Overflow did better on debugging.' },
            ],
        },
    },
    // QUIZ-830. From the reader's own case (a chat assistant on a real project), to how far accuracy falls with difficulty, to the task types where the old route did better.
    findings: [
        {
            heading: 'Simple, well-scoped issues against complex project-specific issues',
            text: 'Where does a chat assistant help on a real project? ChatGPT helps most with code generation and library recommendations on simple, well-scoped issues. It helps less on complex issues that need project-specific understanding. A study of 686 conversations that developers shared, with 2023 to 2024 ChatGPT, found this, and the row does not name the model. The study is observational and limited to the conversations that developers chose to share, and larger projects and experienced developers benefited more.',
            claimId: 'ai_workflow-80',
            check: { statement: 'In 686 shared conversations with 2023 to 2024 ChatGPT, it helped most on complex, project-specific issues.', verdict: 'False' },
            badge: '686 shared conversations, 2023 to 2024 ChatGPT',
        },
        {
            heading: 'Easy tasks against hard tasks, and code outside the class',
            text: 'How far does the accuracy fall as the task gets harder? AI assistant accuracy falls sharply as a task gets harder or depends on code outside the immediate class. Four 2023 assistants were tested on 100 real Java methods, and the row does not name the models. With 2024 Copilot on 2,033 LeetCode problems, accuracy was 89.3 percent on easy problems and 43.4 percent on hard ones.',
            claimId: 'ai_workflow-23',
            check: { statement: 'With 2024 Copilot on LeetCode problems, accuracy on hard problems matched accuracy on easy ones.', verdict: 'False' },
            badge: 'Four 2023 assistants and 2024 Copilot',
        },
        {
            heading: 'ChatGPT against Stack Overflow, by task type',
            text: 'Does a chat assistant beat the old route to an answer? Against Stack Overflow, ChatGPT gave better code on algorithmic and library tasks, and it was faster only on the algorithmic ones. Stack Overflow did better on debugging. An exploratory user study with two groups of students of similar ability found this with 2023 ChatGPT, and the row does not name the model. It is a small preprint, not randomized, and it measured students, not professional developers.',
            claimId: 'ai_workflow-109',
            check: { statement: 'In a 2023 student study, Stack Overflow did better than ChatGPT on debugging.', verdict: 'True' },
            badge: 'Students, 2023 ChatGPT, small preprint, not randomized',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team plans to hand a hard bug in a large legacy service to an AI chat assistant. The bug depends on code in several other classes and needs knowledge of the project. The plan expects the same accuracy as on the small fixes, and it drops Stack Overflow for debugging because the assistant writes better code. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect the chat assistant to help most on this complex issue that needs project-specific understanding.',
                claimId: 'ai_workflow-80',
                feedback: 'The finding "Simple, well-scoped issues against complex project-specific issues" rules this out.',
            },
            {
                text: 'Expect the same accuracy on a hard task that depends on other classes as on a small fix.',
                claimId: 'ai_workflow-23',
                feedback: 'The finding "Easy tasks against hard tasks, and code outside the class" rules this out.',
            },
            {
                text: 'Drop Stack Overflow for debugging, because ChatGPT gave better code on other tasks in a small 2023 student study.',
                claimId: 'ai_workflow-109',
                feedback: 'The finding "ChatGPT against Stack Overflow, by task type" rules this out, in a study that measured students.',
            },
            {
                text: 'Give the assistant the simple, well-scoped parts, keep other sources for the debugging, and check its work more closely as the task gets harder.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the quality or security of the code that the assistant writes, or which tasks developers hand over to the tool.',
        seeLessonId: 'the-tasks-developers-hand-over',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz830Lessons = [exports.whoAdoptsTheToolAndWhy, exports.expertsOnCodeTheyKnow, exports.whenTheTaskGetsHarder];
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
    bossFight: {
        notCovered: 'This lesson does not cover what developers say that they want to delegate to AI.',
        seeLessonId: 'what-developers-want-to-delegate',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz831Lessons = [exports.theTasksDevelopersHandOver, exports.completionOrChat, exports.fasterAtWhatYouAlreadyKnow];
// ---- QUIZ-832: lessons 13 to 15, Task & Setting Fit and Learning & Skill Formation. ----
exports.whatDevelopersWantToDelegate = {
    id: 'what-developers-want-to-delegate',
    area: 'ai_workflow',
    title: 'What developers want to delegate',
    claimIds: ['ai_workflow-51', 'ai_workflow-108', 'ai_workflow-97'],
    headings: {
        idea: 'Where Does the Team Start?',
        show: 'What Each Study Found',
        apply: 'Planning the Rollout',
        close: 'Boss fight',
    },
    idea: 'Suppose that your company just bought AI assistant seats for every developer, and you must decide where the team starts. The vendor demo writes a whole feature, so the obvious start is the feature code. Keep in mind that what developers want to hand over is a preference, not a measured gain. This lesson looks at what developers want to delegate, who sees the benefit and what stands in the way, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'In a survey of 481 programmers on 2023 assistants, developers most wanted to delegate writing tests and natural-language artifacts such as docstrings, and named trust, company policy and missing project context as reasons not to use an assistant. Among German software engineers in 2026, experience level moderated the perceived benefit of generative AI, organization size shaped tool choice and intensity of use, and limited awareness of project context was the largest barrier. For data scientists, in one 2025 study, the acceptance and usefulness of AI code recommendations differed significantly between descriptive and predictive tasks. None of the rows names the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-832. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The tasks developers want to hand over', 'Writing tests and natural-language artifacts such as docstrings. Trust, company policy and missing project context are reasons not to use an assistant', 'Survey of 481 programmers, 2023 assistants, preferences only'],
                ['Experience level, organization size and project context', 'Experience level moderated the perceived benefit, organization size shaped tool choice and intensity of use, and limited awareness of project context was the largest barrier', '18 interviews and 109 German developers, 2026, tools not named'],
                ['Descriptive tasks against predictive tasks in data science', 'The acceptance and usefulness of AI code recommendations differed significantly', 'One study, data scientists, 2025, model not named'],
            ],
            claimIds: ['ai_workflow-51', 'ai_workflow-108', 'ai_workflow-97'],
        },
    },
    // QUIZ-832. From the reader's own case (what developers want to hand over), to who sees the benefit and what blocks it, to the limit of one figure across a kind of work.
    findings: [
        {
            heading: 'The tasks developers want to hand over',
            text: 'Which tasks do developers want to hand to an assistant? Developers most want to delegate writing tests and natural-language artifacts such as docstrings to an AI assistant. They name trust, company policy and missing project context as reasons not to use one. A survey of 481 programmers on five activities found this with 2023 assistants, and the row does not name the models. These are preferences, not measured gains.',
            claimId: 'ai_workflow-51',
            check: { statement: 'In a survey of 481 programmers on 2023 assistants, writing tests was among the tasks they most wanted to delegate.', verdict: 'True' },
            badge: 'Survey on 2023 assistants, 481 programmers, preferences',
        },
        {
            heading: 'Experience level, organization size and project context',
            text: 'Does every developer see the same benefit? Among German software engineers, experience level moderated the perceived benefit of generative AI. Organization size shaped the choice of tool and the intensity of use. Limited awareness of project context was the largest barrier, which agrees with the survey above on missing project context. The study ran 18 interviews and a survey of 109 developers in 2026, and the row does not name the tools.',
            claimId: 'ai_workflow-108',
            check: { statement: 'In a 2026 study of German developers, limited awareness of project context was the largest barrier.', verdict: 'True' },
            badge: 'German developers, 2026, tools not named',
        },
        {
            heading: 'Descriptive tasks against predictive tasks in data science',
            text: 'Does one acceptance figure hold across a whole kind of work? For data scientists, the acceptance and usefulness of AI code recommendations differed significantly between descriptive and predictive tasks. Naming the data science step in the prompt also raised acceptance, and offering alternatives did not. One mixed-methods study with a research assistant interface found this in 2025, and the row does not name the model.',
            claimId: 'ai_workflow-97',
            check: { statement: 'In one 2025 study, data scientists accepted AI code recommendations at the same rate for descriptive and predictive tasks.', verdict: 'False' },
            badge: 'One study, data scientists, 2025, model not named',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your company approved an AI assistant for all code last quarter. The usage logs now show that the developers of the large legacy service barely use it for their feature work. Find the main reason.',
        illustrative: true,
        clues: [
            { label: 'The usage logs', text: 'The same developers use the assistant every day to write tests and docstrings.' },
            { label: 'The policy', text: 'The company policy approved the assistant for all code, the legacy service included, last quarter.' },
            { label: 'The team retro', text: 'In a retro, the developers said that the suggestions do not know the modules and conventions of the service.' },
            {
                label: 'The 2023 survey', claimId: 'ai_workflow-51',
                text: 'In a survey of 481 programmers on 2023 assistants, developers named trust, company policy and missing project context as reasons not to use an assistant.',
            },
            {
                label: 'The 2026 study', claimId: 'ai_workflow-108',
                text: 'In a 2026 study of German software engineers, limited awareness of project context was the largest barrier.',
            },
        ],
        suspects: ['The developers want no AI help at all', 'Company policy forbids the tool', 'The tool lacks the context of the project'],
        culprit: 2,
        solution: 'The tool lacks the context of the project. The daily use for tests and docstrings rules out a dislike of all AI help, and the approved policy rules out the policy. The developers say that the suggestions do not know the service, and in the 2026 study of German software engineers, limited awareness of project context was the largest barrier.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You lead the rollout of an AI assistant. The plan assumes that developers most want to hand over feature code, so it starts there. It expects the same perceived benefit at every experience level. For the data science team, it reports one acceptance figure across all of their tasks. What do you do?',
        hook: true,
        options: [
            {
                text: 'Assume that developers most want to hand over feature code.',
                claimId: 'ai_workflow-51',
                feedback: 'The finding "The tasks developers want to hand over" rules this out: the preference it reports is for tests and docstrings.',
            },
            {
                text: 'Expect the same perceived benefit at every experience level.',
                claimId: 'ai_workflow-108',
                feedback: 'The finding "Experience level, organization size and project context" rules this out.',
            },
            {
                text: 'Judge the tool for the data science team by one acceptance figure across all of their tasks.',
                claimId: 'ai_workflow-97',
                feedback: 'The finding "Descriptive tasks against predictive tasks in data science" rules this out.',
            },
            {
                text: 'Start with the tasks that developers want to hand over, give the tool the context of the project, and look at the benefit by experience level and by task type.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover where developers find the most value from the tool, or how AI help fares in niche languages.',
        seeLessonId: 'niche-languages-and-other-work',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.nicheLanguagesAndOtherWork = {
    id: 'niche-languages-and-other-work',
    area: 'ai_workflow',
    title: 'Niche languages and other work',
    claimIds: ['ai_workflow-68', 'ai_workflow-110', 'ai_workflow-69', 'ai_workflow-106'],
    headings: {
        idea: 'Does AI Help Reach Your Corner of the Work?',
        show: 'Which Side Did Better',
        apply: 'Planning Beyond the Mainstream',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team does not write the popular languages that every AI demo uses. You maintain a product in a niche modeling language, you migrate an old Java service to Python, and you write the requirements for the next release. Will an AI assistant help with any of that, or only with mainstream web code? This lesson looks at how AI help fits niche languages, translation and requirements work, in studies from 2021 to 2026.',
    show: {
        illustrative: false,
        alt: 'AI coding help succeeded far more often in mainstream languages and frameworks than in niche ones, in a 2025 model experiment, models not named. A 2024 Copilot field evaluation agrees, where C and C++ work lagged. In a niche agent-based modeling language, experts reported more benefit from an LLM assistant than novices, in 30 interviews in 2024 with GPT-era models. Even imperfect AI translations helped engineers translate Java to Python with fewer errors than working alone, in one study of 32 engineers with a 2021 code translation model. Generative AI cut task time for requirements engineering professionals at every complexity level, with 41 professionals at one company, 2026, tool not named, not randomized.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on the measure that it names first. Which side did better?',
            bins: ['The first side did better', 'The second side did better'],
            // QUIZ-832. The recap after the findings, one card for each finding, in their order. Every row favors one side, so the -110 card takes the form "B, against A" (QUIZ-771-2).
            cards: [
                { label: 'Success of AI coding help: mainstream languages and frameworks, against niche ones', bin: 0, result: 'Mainstream languages and frameworks succeeded far more often, in a 2025 model experiment, models not named. A 2024 Copilot field evaluation agrees, where C and C++ work lagged.' },
                { label: 'Reported benefit from an LLM assistant in a niche language: novices, against experts', bin: 1, result: 'Experts reported more benefit and were more willing to adopt it, in 30 interviews in 2024, GPT-era models, perceived benefit only.' },
                { label: 'Errors in Java to Python translation: engineers with imperfect AI translations, against engineers alone', bin: 0, result: 'The engineers with imperfect AI translations made fewer errors, in one study of 32 engineers with a 2021 code translation model.' },
                { label: 'Task time in requirements engineering: with generative AI, against without', bin: 0, result: 'Generative AI cut task time at every complexity level, with 41 professionals at one company, 2026, tool not named, not randomized.' },
            ],
        },
    },
    // QUIZ-832. From the reader's own case (a language that is not mainstream), to who gains in it, to help that is not perfect, to work beyond code.
    findings: [
        {
            heading: 'Mainstream languages and frameworks against niche ones',
            text: 'Does AI coding help work as well in your language as in the popular ones? AI coding help succeeds far more often in mainstream languages and frameworks than in niche ones. A model experiment with thousands of algorithmic tasks and hundreds of framework-selection tasks found this with 2025 models, and it is not a developer study. The 2024 Copilot field evaluation agrees, where C and C++ work lagged. The row does not name the 2025 models.',
            claimId: 'ai_workflow-68',
            check: { statement: 'In a 2025 model experiment, AI coding help succeeded about as often in niche languages as in mainstream ones.', verdict: 'False' },
            badge: '2025 models not named, and 2024 Copilot',
        },
        {
            heading: 'Experts against novices in a niche language',
            text: 'Who gets the most from an assistant in a niche language? In a niche agent-based modeling language, experts reported more benefit from an LLM assistant than novices, and they were more willing to adopt it. The authors trace the gap to the knowledge that novices lack. The study ran 30 interviews in 2024 with users of ChatGPT and of a purpose-built NetLogo assistant, on GPT-era models that the row does not name. It measured perceived benefit only.',
            claimId: 'ai_workflow-110',
            check: { statement: 'In 30 interviews from 2024, novices reported more benefit from an LLM assistant than experts in a niche language.', verdict: 'False' },
            badge: '30 interviews, 2024, GPT-era models, perceived benefit',
        },
        {
            heading: 'Imperfect AI translations against working alone',
            text: 'What if the AI help is not good enough to trust as it is? Even imperfect AI translations helped engineers translate Java to Python with fewer errors than working alone. Several candidate translations changed the work more than better ones did. One study of 32 software engineers found this with a 2021 code translation model, before chat assistants, and the row does not name the model.',
            claimId: 'ai_workflow-69',
            check: { statement: 'In one study with a 2021 model, imperfect AI translations led engineers to more errors than working alone.', verdict: 'False' },
            badge: 'One study, 32 engineers, 2021 translation model',
        },
        {
            heading: 'Simple requirements tasks against complex ones',
            text: 'Does the help reach work beyond code, such as requirements? Generative AI cut task time for requirements engineering professionals at every complexity level. It raised requirements quality mainly on the simpler tasks. An online experiment with 41 requirements engineering professionals at one manufacturing company found this in 2026, and the row does not name the tool. The experiment was not randomized.',
            claimId: 'ai_workflow-106',
            check: { statement: 'In a 2026 experiment at one company, generative AI cut requirements task time only on the simpler tasks.', verdict: 'False' },
            badge: '41 professionals, one company, 2026, not randomized',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team maintains a product in a niche agent-based modeling language, migrates an old Java service to Python, and writes the requirements for the next release. The plan expects the same success from AI help in the niche language as in mainstream ones, and gives the assistant to the novices first. It holds back the AI translations until they are perfect, and uses generative AI only on the simple requirements tasks. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect AI coding help to succeed as often in the niche language as in mainstream ones.',
                claimId: 'ai_workflow-68',
                feedback: 'The finding "Mainstream languages and frameworks against niche ones" rules this out.',
            },
            {
                text: 'Give the niche-language assistant to the novices first, because they will report the most benefit from it.',
                claimId: 'ai_workflow-110',
                feedback: 'The finding "Experts against novices in a niche language" rules this out.',
            },
            {
                text: 'Hold back the AI translations until the model gets them right.',
                claimId: 'ai_workflow-69',
                feedback: 'The finding "Imperfect AI translations against working alone" rules this out.',
            },
            {
                text: 'Use generative AI only on the simple requirements tasks, because it saves time on nothing else.',
                claimId: 'ai_workflow-106',
                feedback: 'The finding "Simple requirements tasks against complex ones" rules this out.',
            },
            {
                text: 'Expect less from AI help in the niche language and let the experts lead there, use imperfect translations as drafts, and use generative AI on requirements tasks of every complexity, with a check on the quality of the complex ones.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the quality of AI-written code, or what AI help does to what learners learn.',
        seeLessonId: 'higher-scores-without-more-learning',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.higherScoresWithoutMoreLearning = {
    id: 'higher-scores-without-more-learning',
    area: 'ai_workflow',
    title: 'Higher scores without more learning',
    claimIds: ['ai_workflow-10', 'ai_workflow-11', 'ai_workflow-116', 'ai_workflow-15'],
    headings: {
        idea: 'Do Better Scores Mean More Learning?',
        show: 'Which Side Did Better',
        apply: 'Teaching With the Assistant',
        close: 'Boss fight',
    },
    idea: 'Suppose that you teach a programming course, and the students who use an AI assistant post the best exercise scores of the term. The gradebook looks great, and the students feel fast. But a score on an exercise and the knowledge in a head are two different things. This lesson looks at what AI help does to scores and to learning, in studies from 2023 to 2025 with students, novices and developers who learned a new library.',
    show: {
        illustrative: false,
        alt: 'AI assistance raised exercise scores while knowledge gain and comprehension did not go up, in a meta-analysis, a randomized trial with 275 students using 2024 to 2025 ChatGPT and a within-subjects study with 2025 Copilot. Developers who learned a new library with an AI assistant scored lower on conceptual understanding, code reading and debugging, with no significant average speed gain, in randomized experiments with a late-2025 chat assistant, model not named. Novices with ChatGPT finished more problems and wrote more advanced code, while novices without it gained significantly more on the post-test, in a randomized study of 30 sophomores at one rural university, July 2024, with ChatGPT that defaulted to GPT-4o.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares learners with AI help and learners without it, on the first measure that its study names. Which side did better?',
            bins: ['With AI help did better', 'Without AI help did better'],
            // QUIZ-832. The recap after the findings, one card for each finding, in their order. The -10 and -116 cards take their first clause (QUIZ-758-1), and each result gives the learning side.
            cards: [
                { label: 'Exercise scores: learners with AI help, against learners without', bin: 0, result: 'Exercise scores went up with AI help, while knowledge gain and comprehension did not, in studies with students, 2024 to 2025 ChatGPT and 2025 Copilot.' },
                { label: 'Conceptual understanding of a new library: developers with an AI assistant, against developers without', bin: 1, result: 'The developers with the assistant scored lower, with no significant average speed gain, in randomized experiments with a late-2025 assistant, model not named.' },
                { label: 'Problems finished: novices with ChatGPT, against novices without', bin: 0, result: 'Novices with ChatGPT finished more, while novices without it gained significantly more on the post-test, in a randomized study of 30 sophomores at one rural university, July 2024, GPT-4o.' },
            ],
        },
    },
    // QUIZ-832. From the reader's own case (the exercise scores), to learners who pick up a new library, to novices who finish more and learn less.
    findings: [
        {
            heading: 'Exercise scores against knowledge gain',
            text: 'Do higher exercise scores with AI help mean that the learners learned more? AI assistance raises task performance without raising learning: exercise scores go up while knowledge gain and comprehension do not. A meta-analysis of learning outcomes found g = 0.14, with an interval that crosses zero, and the row does not name its models. A randomized trial with 275 students who used 2024 to 2025 ChatGPT, and a within-subjects study with 2025 Copilot in an unfamiliar codebase, agree. These are educational and graduate settings, so the row infers skill growth on the job.',
            claimId: 'ai_workflow-10',
            check: { statement: 'In studies with students, AI assistance raised exercise scores and knowledge gain alike.', verdict: 'False' },
            badge: 'Students, 2024 to 2025 ChatGPT and 2025 Copilot',
            withMyth: true,
        },
        {
            heading: 'Learning a new library with an assistant against without one',
            text: 'What if the learners are developers who pick up a new library? Developers who learned a new library with an AI assistant scored lower on conceptual understanding, code reading and debugging. They also had no significant average speed gain. Randomized experiments on an asynchronous Python library found this with a late-2025 chat assistant, and the row does not name the model. A programming-education quasi-experiment with 2023 to 2024 ChatGPT also found weaker long-term knowledge transfer under heavy reliance.',
            claimId: 'ai_workflow-11',
            check: { statement: 'In randomized experiments with a late-2025 assistant, developers who learned a new library with it scored higher on debugging.', verdict: 'False' },
            badge: 'Randomized experiments, late-2025 assistant, model not named',
        },
        {
            heading: 'Novices with ChatGPT against novices without it',
            text: 'And the novices who finish more problems with the tool? Novices who solved programming problems with ChatGPT finished more and wrote more advanced code. Novices without it gained significantly more on the post-test. A randomized study with 30 sophomores at one rural university found this in July 2024, with ChatGPT that defaulted to GPT-4o. The study is small, and it agrees with the first finding.',
            claimId: 'ai_workflow-116',
            check: { statement: 'In a 2024 study of 30 sophomores, novices with ChatGPT gained more on the post-test.', verdict: 'False' },
            badge: '30 sophomores, July 2024, GPT-4o in ChatGPT',
        },
    ],
    myth: {
        claimId: 'ai_workflow-15',
        heading: 'The myth of the fast learner',
        text: 'The belief goes like this: finishing a task faster with AI shows that the developer has learned the material. We searched the research for this belief and found it contradicted. Speed and comprehension decoupled in a 2025 Copilot study. Exercise scores rose without knowledge gain with 2024 to 2025 ChatGPT, and learning a new library with a late-2025 assistant impaired understanding.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You teach a programming course. The plan grades learning by the exercise scores that the students reach with an AI assistant. In the final weeks, it teaches a new library through the assistant to save time. It also lets the novices solve all practice problems with ChatGPT, because they finish more with it. What do you do?',
        hook: true,
        options: [
            {
                text: 'Grade what the students learned by their exercise scores with AI help.',
                claimId: 'ai_workflow-10',
                feedback: 'The finding "Exercise scores against knowledge gain" rules this out.',
            },
            {
                text: 'Teach the new library through the assistant, to save time on it.',
                claimId: 'ai_workflow-11',
                feedback: 'The finding "Learning a new library with an assistant against without one" rules this out: developers who learned a new library with it scored lower, in randomized experiments.',
            },
            {
                text: 'Let the novices solve all practice problems with ChatGPT, because they finish more with it.',
                claimId: 'ai_workflow-116',
                feedback: 'The finding "Novices with ChatGPT against novices without it" rules this out.',
            },
            {
                text: 'Measure learning with a test that the students take without the assistant, and set some practice work that they do without it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what students keep weeks after a course, or on-the-job skill growth of professional developers.',
        seeLessonId: 'what-students-keep-afterwards',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz832Lessons = [exports.whatDevelopersWantToDelegate, exports.nicheLanguagesAndOtherWork, exports.higherScoresWithoutMoreLearning];
// ---- QUIZ-833: lessons 16 to 18, Learning & Skill Formation. ----
exports.whatStudentsKeepAfterwards = {
    id: 'what-students-keep-afterwards',
    area: 'ai_workflow',
    title: 'What students keep afterwards',
    claimIds: ['ai_workflow-33', 'ai_workflow-92', 'ai_workflow-112', 'ai_workflow-93'],
    headings: {
        idea: 'Do Better Marks Mean More Learning?',
        show: 'Which Side Was Higher',
        apply: 'Checking What Students Kept',
        close: 'Boss fight',
    },
    idea: 'Suppose that you teach an introductory programming course, and this term the students may use a chat assistant. The marks on the weekly tasks go up, the class looks busier, and fewer students ask for help at the desk. It is tempting to call that more learning and go home early. This lesson looks at what students keep afterwards when they code with ChatGPT, in studies of students from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'In one 2026 study of 55 undergraduates, students with ChatGPT-4.5 scored 89 against 69 percent on introductory C tasks, against students with web search, but recalled less afterwards. In a first-year object-oriented course with 182 students and 2023 to 2024 ChatGPT, ChatGPT use on practical assignments made no significant difference to assignment grades or midterm results. Over seven weeks in 2025, ChatGPT support raised the motivation and engagement of 83 sophomores but made no difference to programming knowledge, and the row does not name the model. After ChatGPT arrived, in the semesters during 2023, presumed plagiarism in one introductory course rose, and final-exam losses stayed proportional to the amount plagiarized, in the ChatGPT 3.5 era.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on one measure. Which side was higher?',
            bins: ['The first one was higher', 'The second one was higher', 'No significant difference'],
            // QUIZ-833. The recap after the findings, one card for each finding, in their order. A row with two directions gets one card, for its first clause, and the first card takes the form "B, against A" so that no bin is empty (QUIZ-758-1, QUIZ-771-2).
            cards: [
                { label: 'Scores on the tasks: students with web search, against students with ChatGPT-4.5', bin: 1, result: 'Students with ChatGPT-4.5 scored 89 against 69 percent on the tasks, and recalled less afterwards, in one 2026 study of 55 undergraduates.' },
                { label: 'Assignment grades and midterm results: students who used ChatGPT, against students who did not', bin: 2, result: 'ChatGPT use made no significant difference, in one course with 182 students and 2023 to 2024 ChatGPT.' },
                { label: 'Motivation and engagement over seven weeks: students with ChatGPT support, against students without it', bin: 0, result: 'ChatGPT support raised them, and made no difference to programming knowledge, in a 2025 study of 83 sophomores.' },
                { label: 'Presumed plagiarism in one course: the semesters during 2023, against the semesters before ChatGPT', bin: 0, result: 'Presumed plagiarism rose and moved to ChatGPT, and the exam loss for each unit of it did not change, in the ChatGPT 3.5 era.' },
            ],
        },
    },
    // QUIZ-833. From the reader's own case (the task scores against recall), to the grades of a course, to motivation against knowledge, to the limit of copied work.
    findings: [
        {
            heading: 'Scores on the tasks against recall of the material',
            text: 'Does a higher score on the tasks mean that the student learned more? Students who coded with a chat assistant scored higher on the tasks, but recalled less of the material afterwards. In one 2026 study of 55 undergraduates, not professionals, on introductory C tasks, the students with ChatGPT-4.5 scored 89 percent against 69 percent with web search. Their recall was 41 against 53 percent at once and 39 against 52 percent after 48 hours, and they claimed 45 against 81 percent of the code as their own. A second 2026 study, with ChatGPT, found that the faster completion did not carry over to a retention test within a week.',
            claimId: 'ai_workflow-33',
            check: { statement: 'In one 2026 study, students with ChatGPT-4.5 recalled more of the material than students with web search.', verdict: 'False' },
            badge: '55 undergraduates, 2026, ChatGPT-4.5',
        },
        {
            heading: 'Students with ChatGPT against students without it, on grades',
            text: 'What about the grades of a whole course? In a first-year object-oriented programming course, ChatGPT use on practical assignments made no significant difference to assignment grades or midterm exam results. A controlled experiment with 182 students found this, with ChatGPT in 2023 to 2024, and the row does not name the model. It is one course, and the course measures were adapted for AI use.',
            claimId: 'ai_workflow-92',
            check: { statement: 'In one course with 2023 to 2024 ChatGPT, ChatGPT use raised midterm exam results significantly.', verdict: 'False' },
            badge: '182 students, one course, 2023 to 2024 ChatGPT',
        },
        {
            heading: 'Motivation and engagement against programming knowledge',
            text: 'Do students who enjoy the class more also learn more? Over seven weeks, ChatGPT support raised the motivation and engagement of programming students, but made no difference to their programming knowledge. A randomized study with 83 sophomores in three arms found this in 2025, and the row does not name the model. In that study, the addition of self-regulated learning strategies also raised self-efficacy.',
            claimId: 'ai_workflow-112',
            check: { statement: 'In a 2025 study, ChatGPT support raised motivation but made no difference to programming knowledge.', verdict: 'True' },
            badge: '83 sophomores, 2025, ChatGPT, model not named',
        },
        {
            heading: 'Copied work before ChatGPT against copied work after it',
            text: 'And what if a student copies the work from ChatGPT? After ChatGPT arrived, presumed plagiarism in an introductory programming course rose and moved from answer sites to ChatGPT. Final-exam losses stayed proportional to the amount plagiarized, and the loss for each unit of plagiarism did not change between semesters. One large course gave this result, compared across semesters before and during 2023, in the ChatGPT 3.5 era. The plagiarism is inferred from markers, not confirmed.',
            claimId: 'ai_workflow-93',
            check: { statement: 'In one course, each unit of copying in 2023 cost less on the final exam than in earlier semesters.', verdict: 'False' },
            badge: 'One course, 2023, ChatGPT 3.5 era',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'You teach an introductory programming course, and the students may now use ChatGPT on the tasks. The plan reads the higher task scores as learning, and expects ChatGPT to lift grades and midterm results. It takes the livelier class as proof of more knowledge, and assumes that each unit of copying in the 2023 semesters cost less on the final exam than in earlier semesters. What do you do?',
        hook: true,
        options: [
            {
                text: 'Judge what the students learned from their scores on the tasks that they did with the chat assistant.',
                claimId: 'ai_workflow-33',
                feedback: 'The finding "Scores on the tasks against recall of the material" rules this out.',
            },
            {
                text: 'Expect ChatGPT on the practical assignments to raise the assignment grades and the midterm results.',
                claimId: 'ai_workflow-92',
                feedback: 'The finding "Students with ChatGPT against students without it, on grades" rules this out.',
            },
            {
                text: 'Take the rise in motivation and engagement as proof that the students know more about programming.',
                claimId: 'ai_workflow-112',
                feedback: 'The finding "Motivation and engagement against programming knowledge" rules this out.',
            },
            {
                text: 'Assume that each unit of copying in the 2023 semesters cost less on the final exam than in earlier semesters.',
                claimId: 'ai_workflow-93',
                feedback: 'The finding "Copied work before ChatGPT against copied work after it" rules this out.',
            },
            {
                text: 'Check what the students recall without the assistant some days after the tasks, and do not read task scores, engagement or copied work as learning.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether practice with AI leaves learners worse off once the tool is withdrawn, which the research contests, or which assistant learners like best.',
        seeLessonId: 'the-assistant-learners-like-best',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.theAssistantLearnersLikeBest = {
    id: 'the-assistant-learners-like-best',
    area: 'ai_workflow',
    title: 'The assistant learners like best',
    claimIds: ['ai_workflow-34', 'ai_workflow-94', 'ai_workflow-37', 'ai_workflow-54'],
    headings: {
        idea: 'Should the Students Pick the Tool?',
        show: 'What Each Study Found',
        apply: 'Choosing the Tool for a Course',
        close: 'Boss fight',
    },
    idea: 'Suppose that you pick the AI tool for a programming course, and you run a quick poll of the students. One tool gives full solutions, the other gives only hints, and the poll is not close. The students love the tool with full solutions, use it every day, and their project scores look great. This lesson looks at the assistant that learners like best and what it does for them, in studies of students from 2021 to 2025.',
    show: {
        illustrative: false,
        alt: 'In one three-arm randomized trial with 275 CS1 students in 2024 to 2025, learners rated ChatGPT, which gives full solutions, easier and more helpful than a hint-only tutor, and neither produced more learning than no AI. In surveys of 231 students in 2023 to 2024 and 855 students in 2025, how often students reported chatbot use did not predict better course results, and the link was negative or absent, and the rows do not name the tools. In one engineering course, after generative AI became available, project scores rose and bunched near the top, so the same rubric told students apart less well, 2021 to 2022 against 2023 to 2025, and the rows do not name the tools.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-833. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The tool that learners prefer against the tool that teaches more', 'Learners rated the full-solution assistant easier and more helpful, and neither tool produced more learning than no AI', 'One trial, 2024 to 2025, ChatGPT'],
                ['How often students use a chatbot against their course results', 'More reported use did not predict better results, and the link was negative or absent', 'Two surveys, 2023 to 2025, tools not named'],
                ['Project scores before the tools against after them', 'Scores rose and bunched near the top, so the same rubric told students apart less well', 'One course, 2021 to 2025, tools not named'],
            ],
            claimIds: ['ai_workflow-34', 'ai_workflow-94', 'ai_workflow-37'],
        },
    },
    // QUIZ-833. From the reader's own case (the poll of preference), to the amount of use, to the limit of the scores that the course reads.
    findings: [
        {
            heading: 'The tool that learners prefer against the tool that teaches more',
            text: 'Does the tool that students like best also teach them most? Learners rate an assistant that gives full solutions as easier and more helpful than a hint-only tutor, although neither one produces more learning than no AI. One three-arm randomized trial with 275 CS1 students found this in 2024 to 2025, with ChatGPT against a scaffolded tutor that withholds solutions. Only the hint-only tutor raised intrinsic motivation, and the authors call the preference a comfort trap. The row does not name the model behind ChatGPT.',
            claimId: 'ai_workflow-34',
            check: { statement: 'In one 2024 to 2025 trial, the full-solution assistant produced more learning than no AI.', verdict: 'False' },
            badge: 'One trial, 2024 to 2025, ChatGPT',
            withMyth: true,
        },
        {
            heading: 'How often students use a chatbot against their course results',
            text: 'If the favorite tool does not show who learns, does the amount of use show it? How often students report using an AI chatbot does not predict better programming course results, and the link is negative or absent. A survey of 231 students in an object-oriented course found a negative correlation, with chatbots in 2023 to 2024. In a mandatory course of 855 students in 2025, usage and perceptions explained under 1 percent of final scores. Both surveys are cross-sectional and self-reported, so weaker students may simply use more, and the row does not name the tools.',
            claimId: 'ai_workflow-94',
            check: { statement: 'In two surveys from 2023 to 2025, students who reported more chatbot use got better results.', verdict: 'False' },
            badge: 'Two surveys, 2023 to 2025, tools not named',
        },
        {
            heading: 'Project scores before the tools against after them',
            text: 'Can the project scores at least tell the students apart? After generative AI became available, programming project scores rose and bunched near the top, so the same rubric told students apart less well. One retrospective comparison of an engineering course found this, 2021 to 2022 against 2023 to 2025, and the row does not name the tools. It is descriptive, with no control for other changes between terms. The trial of the first finding also found that performance no longer tracked understanding.',
            claimId: 'ai_workflow-37',
            check: { statement: 'In one course, after generative AI arrived, the same rubric told students apart better.', verdict: 'False' },
            badge: 'One course, 2021 to 2025, tools not named',
        },
    ],
    myth: {
        claimId: 'ai_workflow-54',
        heading: 'The myth of the most helpful tutor',
        text: 'The belief goes like this: the AI assistant that learners find most helpful is the one that teaches them most. We searched the research for this belief and found it contradicted. Students rated unrestricted ChatGPT easier and more helpful than a hint-only tutor, and neither raised learning. High-school students who expected ChatGPT to help reported that it fell short, and the ChatGPT group scored lower on learning achievement than the conventional group. The studies used ChatGPT from 2023 to 2025.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your course ran two sections of CS1 last term. Section A used an assistant that gives full solutions, and section B used a tutor that gives only hints. Section A rated its tool far more helpful, and the course lead now wants that tool for everyone. Find why section A preferred its tool.',
        illustrative: true,
        clues: [
            { label: 'The final exam', text: 'Both sections scored about the same on the final exam as last year\'s section, which had no AI.' },
            { label: 'The usage logs', text: 'Section A opened its tool about twice as often as section B.' },
            {
                label: 'The 2023 to 2025 chatbot surveys', claimId: 'ai_workflow-94',
                text: 'How often students reported using an AI chatbot did not predict better course results, and the link was negative or absent.',
            },
            {
                label: 'The 2024 to 2025 CS1 trial', claimId: 'ai_workflow-34',
                text: 'Learners rated an assistant that gives full solutions easier and more helpful than a hint-only tutor, and neither produced more learning than no AI.',
            },
        ],
        suspects: ['The full-solution tool taught section A more', 'Section A used its tool more, and more use gave better results', 'Learners rate a tool that gives full solutions as easier and more helpful'],
        culprit: 2,
        solution: 'Learners rate a tool that gives full solutions as easier and more helpful. The final exam rules out more learning and better results, and in the chatbot surveys, reported use did not predict better results. In one 2024 to 2025 trial, learners rated a full-solution assistant easier and more helpful than a hint-only tutor, and neither produced more learning than no AI.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You choose the AI tool for a programming course. The plan picks the tool that the students rate most helpful, and praises the students who use the chatbot most. It judges the result by the project scores, under the same rubric as before the tools arrived. What do you do?',
        hook: true,
        options: [
            {
                text: 'Pick the assistant that the students rate most helpful, because that one teaches them most.',
                claimId: 'ai_workflow-34',
                feedback: 'The finding "The tool that learners prefer against the tool that teaches more" rules this out.',
            },
            {
                text: 'Read how often each student says that they use the chatbot as a sign of good course results.',
                claimId: 'ai_workflow-94',
                feedback: 'The finding "How often students use a chatbot against their course results" rules this out.',
            },
            {
                text: 'Judge the tool by the project scores, under the same rubric as before the tools arrived.',
                claimId: 'ai_workflow-37',
                feedback: 'The finding "Project scores before the tools against after them" rules this out.',
            },
            {
                text: 'Choose the tool by a measure of what the students learned, not by their ratings or their use, and check that the rubric still tells the students apart.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how the way that a learner uses the assistant changes what the learner keeps.',
        seeLessonId: 'how-the-assistant-is-used',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.howTheAssistantIsUsed = {
    id: 'how-the-assistant-is-used',
    area: 'ai_workflow',
    title: 'How the assistant is used',
    claimIds: ['ai_workflow-14', 'ai_workflow-113', 'ai_workflow-115', 'ai_workflow-111'],
    headings: {
        idea: 'Is Access the Whole Question?',
        show: 'Which Side Did Better',
        apply: 'Shaping the Use',
        close: 'Boss fight',
    },
    idea: 'Suppose that your course gives every student an AI assistant, and the staff room argues about access. One side wants the tool switched off, and the other side wants it on for everyone, all day. Both sides take for granted that the presence of the tool decides what the students learn. This lesson looks at how the assistant is used, and at what guidance and exercises do to that use, in studies of learners from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'In late-2025 randomized experiments, three of six interaction patterns preserved learning, and the row does not name the models. A GPT-4 tutor prompted to withhold answers largely removed the harm of plain chat, and the row gives no year for that result. In a 2024 study of 30 college students, students with guiding prompts for ChatGPT wrote and debugged code themselves, while unguided students pasted their code into ChatGPT. In 2023 to 2024 studies with GPT-era models, structured guidance cut random queries and the pasting of whole assignment questions, and direct LLM answers improved performance only marginally. In a 2025 quasi-experiment, students who taught a ChatGPT agent as a tutee gained more programming knowledge, and their error-correction skill did not improve.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on one measure. Which side did better?',
            bins: ['The first one did better', 'The second one did better'],
            // QUIZ-833. The recap after the findings, one card for each finding, in their order. Every row points the same way, so the third card takes the form "B, against A" (QUIZ-771-2). The last row has two directions, so its card takes the first clause (QUIZ-758-1).
            cards: [
                { label: 'Learning kept: a GPT-4 tutor prompted to withhold answers, against plain chat', bin: 0, result: 'The tutor largely removed the harm of plain chat. The row gives no year for this result.' },
                { label: 'Writing and debugging code themselves: students with guiding prompts for ChatGPT, against unguided students', bin: 0, result: 'Guided students wrote and debugged code themselves, and unguided students pasted their code into ChatGPT, in a 2024 study of 30 college students.' },
                { label: 'Fewer random queries and pasted assignment questions: students without structured guidance, against students with it', bin: 1, result: 'Structured guidance cut random queries and the pasting of whole questions, in 2023 to 2024 studies with GPT-era models.' },
                { label: 'Programming knowledge: students who taught a ChatGPT tutee, against the comparison group', bin: 0, result: 'They gained more programming knowledge, and their error-correction skill did not improve, in a 2025 quasi-experiment.' },
            ],
        },
    },
    // QUIZ-833. From the reader's own case (access against use), to guiding prompts, to wider guidance, to the limit of a teach-the-AI exercise.
    findings: [
        {
            heading: 'How the assistant is used against whether it is used',
            text: 'Does it matter whether the assistant is there, or how the students use it? How the assistant is used, not whether it is used, decides whether learning survives. Randomized experiments in late 2025 found three of six interaction patterns preserving learning through cognitive engagement, and the row does not name the models. A GPT-4 tutor prompted to withhold answers largely removed the harm of plain chat.',
            claimId: 'ai_workflow-14',
            check: { statement: 'In late-2025 experiments, every pattern of use preserved learning equally.', verdict: 'False' },
            badge: 'Late-2025 experiments, models not named',
        },
        {
            heading: 'Students with guiding prompts against unguided students',
            text: 'So can a course steer that use? Students given guiding prompts for ChatGPT wrote and debugged code themselves and asked more complex questions. Unguided students pasted their code into ChatGPT and asked new questions there. A randomized study with 30 college students found this in 2024, and the row does not name the model. The study is small.',
            claimId: 'ai_workflow-113',
            check: { statement: 'In a 2024 study, unguided students pasted their code into ChatGPT.', verdict: 'True' },
            badge: '30 college students, 2024, ChatGPT, small',
        },
        {
            heading: 'Structured guidance on LLM use, and direct LLM answers',
            text: 'Does guidance on how to use the tool change more than the questions? Structured guidance on how to use an LLM cut students\' random queries and the pasting of whole assignment questions. Direct LLM answers improved performance only marginally. The row draws on a classroom study with 145 undergraduates and a controlled experiment with 356 online participants, 2023 to 2024, with GPT-era models that the row does not name.',
            claimId: 'ai_workflow-115',
            check: { statement: 'In 2023 to 2024 studies, direct LLM answers improved performance a lot.', verdict: 'False' },
            badge: '145 and 356 participants, 2023 to 2024, GPT-era',
        },
        {
            heading: 'Teaching a ChatGPT tutee against error-correction skill',
            text: 'What if the student teaches the AI instead? Students who taught a ChatGPT agent as a tutee gained more programming knowledge and wrote more readable code. Their error-correction skill did not improve. A quasi-experiment in a programming course found this in 2025, and the row does not name the model. The authors link the missing error-correction gain to ChatGPT writing correct code.',
            claimId: 'ai_workflow-111',
            check: { statement: 'In a 2025 course, teaching a ChatGPT tutee improved error-correction skill.', verdict: 'False' },
            badge: 'One quasi-experiment, 2025, ChatGPT as a tutee',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'You add an AI assistant to a programming course. The plan gives open access to plain chat with no guidance, because access alone decides what the students learn. It expects direct answers from the tool to lift performance a lot, and it counts on a teach-the-AI exercise to build error correction. What do you do?',
        hook: true,
        options: [
            {
                text: 'Give open access to plain chat and ignore how the students use it, because access alone decides learning.',
                claimId: 'ai_workflow-14',
                feedback: 'The finding "How the assistant is used against whether it is used" rules this out.',
            },
            {
                text: 'Give no guiding prompts, because the students will write and debug the code themselves anyway.',
                claimId: 'ai_workflow-113',
                feedback: 'The finding "Students with guiding prompts against unguided students" rules this out.',
            },
            {
                text: 'Skip guidance on how to use the LLM, and expect its direct answers to raise performance a lot.',
                claimId: 'ai_workflow-115',
                feedback: 'The finding "Structured guidance on LLM use, and direct LLM answers" rules this out.',
            },
            {
                text: 'Count on the students who teach a ChatGPT agent to improve their error correction too.',
                claimId: 'ai_workflow-111',
                feedback: 'The finding "Teaching a ChatGPT tutee against error-correction skill" rules this out.',
            },
            {
                text: 'Give guidance and prompts that keep the students writing and debugging the code themselves, and train error correction in exercises of its own.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the structure that a course builds around the tool, or the wording of prompts.',
        seeLessonId: 'structure-around-the-tool',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz833Lessons = [exports.whatStudentsKeepAfterwards, exports.theAssistantLearnersLikeBest, exports.howTheAssistantIsUsed];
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
    bossFight: {
        notCovered: 'This lesson does not cover how developers at work scrutinize an AI pair, or a human peer added to a human-AI pair.',
        seeLessonId: 'fast-work-in-code-you-do-not-know',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz834Lessons = [exports.structureAroundTheTool, exports.whatLearnersThinkTheyLearned, exports.aHumanPartnerOrAnAiPartner];
// ---- QUIZ-835: lessons 22 to 24, Comprehension & Onboarding. ----
exports.fastWorkInCodeYouDoNotKnow = {
    id: 'fast-work-in-code-you-do-not-know',
    area: 'ai_workflow',
    title: 'Fast work in code you do not know',
    claimIds: ['ai_workflow-12', 'ai_workflow-17', 'ai_workflow-78'],
    headings: {
        idea: 'Does Fast Work Mean You Know the Code?',
        show: 'Speed and Understanding in Each Study',
        apply: 'Checking What the Newcomer Understands',
        close: 'Boss fight',
    },
    idea: 'Suppose that a new hire joins your team and picks up a feature in a legacy web application that nobody knows well. With an AI assistant, the feature lands in record time, and the pull request looks clean. Everyone agrees that the onboarding went well. But does fast work in code that you do not know mean that you now know the code? This lesson looks at speed and understanding in unfamiliar code, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'Developers who used an assistant were less able to explain the code that they had just produced, by 12.5 percent on technical questions, while task completeness more than doubled, in a study of 69 students and professionals with a 2024 to 2025 Copilot-class assistant. In an unfamiliar codebase, an AI assistant sped up feature work without improving understanding of the code, in two small student studies with 2024 to 2025 Copilot. Programmers often could not understand, edit or debug the snippets that Copilot generated, and most still preferred to use it, in a within-subjects study of 24 participants with 2022 Copilot.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-835. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Task completeness against explaining the code afterwards', 'Task completeness more than doubled, and assistant users were 12.5 percent less able to explain the code on technical questions', '69 participants, 2024 to 2025 Copilot-class assistant'],
                ['Feature speed against understanding in an unfamiliar codebase', 'Faster feature work, with no better understanding of the code', 'Two small student studies, 2024 to 2025 Copilot'],
                ['Preferring Copilot against understanding its snippets', 'Programmers often could not understand, edit or debug the snippets, and most still preferred to use Copilot', '24 participants, 2022 Copilot'],
            ],
            claimIds: ['ai_workflow-12', 'ai_workflow-17', 'ai_workflow-78'],
        },
    },
    // QUIZ-835. From the reader's own case (code that they just produced), to feature work in a codebase that they do not know, to the snippets that they cannot fix.
    findings: [
        {
            heading: 'Task completeness against explaining the code afterwards',
            text: 'Can you explain the code that you just produced with an assistant? Developers who used an assistant were less able to explain it, by 12.5 percent on technical questions, while their task completeness more than doubled. The study had 69 participants, students and professionals, with a 2024 to 2025 Copilot-class assistant, and the row does not name the model. A second study of 21 developers on change tasks in 2025 to 2026 found the AI-steered developers fastest and least comprehending.',
            claimId: 'ai_workflow-12',
            check: { statement: 'In a 2024 to 2025 study of 69 participants, assistant users explained their own code better on technical questions.', verdict: 'False' },
            badge: '69 participants, Copilot-class assistant, 2024 to 2025',
        },
        {
            heading: 'Feature speed against understanding in an unfamiliar codebase',
            text: 'Does the speed in an unfamiliar codebase at least come with understanding? In an unfamiliar codebase, an AI assistant sped up feature work without improving understanding of the code. Two small studies with 2024 to 2025 Copilot found this, and the row does not name the model. Undergraduates were 34.9 percent faster on a legacy web application, and graduate students were faster with no comprehension gain. Both samples are students, which the row calls the onboarding population of this claim.',
            claimId: 'ai_workflow-17',
            check: { statement: 'In two small student studies with 2024 to 2025 Copilot, faster feature work came with better understanding.', verdict: 'False' },
            badge: 'Two small student studies, 2024 to 2025 Copilot',
        },
        {
            heading: 'Preferring Copilot against understanding its snippets',
            text: 'If you could not follow a generated snippet, would you still want the tool? Programmers often could not understand, edit or debug the snippets that Copilot generated, and this hindered their task solving. Most of them still preferred to use it. A within-subjects study with 24 participants and 2022 Copilot found this, and the row does not name the model. In this study, Copilot did not improve completion time or success rate, and the row calls the study small and an early generation.',
            claimId: 'ai_workflow-78',
            check: { statement: 'In a 2022 study of 24 participants, most programmers still preferred to use Copilot.', verdict: 'True' },
            badge: '24 participants, 2022 Copilot, early generation',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Developers who used an assistant answered technical questions about the code that they had just produced. By how many percent were they less able to explain it?',
                min: 0, max: 100, low: 12.5, high: 12.5, unit: '%', claimId: 'ai_workflow-12',
                reveal: 'By 12.5 percent, in a study of 69 students and professionals with a 2024 to 2025 Copilot-class assistant.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A new hire picks up a feature in a legacy web application that nobody on the team knows well. With an AI assistant, the feature ships fast, so the plan treats the onboarding as done. The plan also takes the completed tasks as proof that the new hire can explain the code, and expects the new hire to fix any generated snippet that breaks. What do you do?',
        hook: true,
        options: [
            {
                text: 'Take the completed tasks as proof that the new hire can explain the code that they produced.',
                claimId: 'ai_workflow-12',
                feedback: 'The finding "Task completeness against explaining the code afterwards" rules this out.',
            },
            {
                text: 'Expect the assistant to speed up the feature work and teach the codebase at the same time.',
                claimId: 'ai_workflow-17',
                feedback: 'The finding "Feature speed against understanding in an unfamiliar codebase" rules this out.',
            },
            {
                text: 'Assume that a developer who prefers Copilot can edit and debug the snippets that it writes.',
                claimId: 'ai_workflow-78',
                feedback: 'The finding "Preferring Copilot against understanding its snippets" rules this out.',
            },
            {
                text: 'Let the assistant speed up the work, and check understanding on its own: ask the new hire to explain, edit and debug the code.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    // QUIZ-835. The plan Overlap link wins over the chain to lesson 23 (QUIZ-760-3).
    bossFight: {
        notCovered: 'This lesson does not cover how well novices understood code that they built by vibe coding, or AI explanations as onboarding material.',
        seeLessonId: 'cannot-read-cannot-check',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aiExplanationsAsOnboarding = {
    id: 'ai-explanations-as-onboarding',
    area: 'ai_workflow',
    title: 'AI explanations as onboarding',
    claimIds: ['ai_workflow-18', 'ai_workflow-74', 'ai_workflow-122', 'ai_workflow-79'],
    headings: {
        idea: 'Can the Assistant Replace the Onboarding Guide?',
        show: 'Ratings Against Outcomes',
        apply: 'Onboarding With AI Explanations',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team must onboard a new developer to a large legacy system, and the onboarding guide is years out of date. An AI chat assistant can explain any file on request, at any hour, with endless patience. It is tempting to drop the guide and let the assistant do the teaching. This lesson looks at AI explanations of code as onboarding material, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'Each card names a test of AI code explanations, and sorts it by whether readers rated the explanation well or it fell short on the outcome. AI explanations alone, against expert-curated material, fell short on quiz comprehension in one industrial study of 2025 to 2026. LLM-written explanations were rated easier to understand and more accurate than explanations by students, in one 2023 course with GPT-3. Most students rated LLM explanations in a course e-book helpful, in one 2022 course with GPT-3. ChatGPT conversations that asked for code explanations were among the least helpful for resolving the issue, in 686 conversations from 2023 to 2024.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card names a test of AI code explanations. Did readers rate the explanation well, or did it fall short on the outcome?',
            bins: ['Readers rated it well', 'It fell short on the outcome'],
            // QUIZ-835. The recap after the findings, one card for each finding, in their order. The bins split ratings from outcomes, which each row states.
            cards: [
                { label: 'Quiz comprehension in onboarding: AI explanations alone, against expert-curated material', bin: 1, result: 'Expert-curated material produced better comprehension, in one industrial study of 2025 to 2026. The row does not name the models.' },
                { label: 'Student ratings: LLM-written explanations, against explanations by students', bin: 0, result: 'Rated easier to understand and more accurate, in one 2023 course with GPT-3.' },
                { label: 'Student ratings of helpfulness: LLM explanations in a course e-book', bin: 0, result: 'Most students rated them helpful, in one 2022 course with GPT-3. The row grades perceived help.' },
                { label: 'Resolving the issue: explanation requests, against other ChatGPT conversations shared in issues', bin: 1, result: 'Among the least helpful, in 686 conversations from 2023 to 2024.' },
            ],
        },
    },
    // QUIZ-835. From the reader's own case (the onboarding material), to how readers rate the explanations, to what happens in real issue threads.
    findings: [
        {
            heading: 'AI explanations alone against expert-curated material',
            text: 'Can AI-generated explanations replace the material that experts put together? AI-generated explanations alone are a weak onboarding aid, and expert-curated material produces better comprehension. One industrial study on a 30,000-line legacy system in 2025 to 2026 measured this with quizzes. A systematic review of 31 studies, with 2022 to 2024 models, found AI code explanations often inaccurate or unclear. The row does not name the models.',
            claimId: 'ai_workflow-18',
            check: { statement: 'In one 2025 to 2026 industrial study, expert-curated material gave better comprehension than AI explanations alone.', verdict: 'True' },
            badge: 'Industrial study, 2025 to 2026, models not named',
        },
        {
            heading: 'LLM-written explanations against explanations by students',
            text: 'So are the AI explanations bad, or only not enough? LLM-written code explanations were rated easier to understand and more accurate than explanations written by students. One course of about 1,000 students in 2023 found this, with GPT-3 and short introductory snippets. The students rated the explanations, so the row does not measure what a reader learned.',
            claimId: 'ai_workflow-74',
            check: { statement: 'In a 2023 course with GPT-3, students rated explanations by students as more accurate than LLM ones.', verdict: 'False' },
            badge: 'One course, about 1,000 students, 2023, GPT-3',
        },
        {
            heading: 'Helpfulness ratings against use across snippets',
            text: 'Do students who like the explanations use them for every snippet? Most students rated LLM-generated code explanations in a course e-book helpful. How much they used them varied with code complexity, snippet length and explanation type. The data came from one web development course in 2022, with GPT-3 explanations and utility ratings from students. The row grades perceived help, not measured comprehension.',
            claimId: 'ai_workflow-122',
            check: { statement: 'In one 2022 web development course, most students rated the GPT-3 explanations helpful.', verdict: 'True' },
            badge: 'One web development course, 2022, GPT-3',
        },
        {
            heading: 'Explanation requests against other ChatGPT conversations in issues',
            text: 'What happens when developers ask ChatGPT to explain code in a real project? In real issue threads, ChatGPT conversations that asked for code explanations were among the least helpful for resolving the issue. The study read 686 developer conversations with ChatGPT shared in GitHub issues, from 2023 to 2024, and judged helpfulness from the issue thread. Only 62 percent of all the conversations helped. The row does not name the model.',
            claimId: 'ai_workflow-79',
            check: { statement: 'In 686 ChatGPT conversations from 2023 to 2024 in GitHub issues, explanation requests were among the most helpful.', verdict: 'False' },
            badge: '686 shared conversations, 2023 to 2024 ChatGPT',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team must onboard a new developer to a large legacy system, and the plan drops the expert-written guide for an AI chat assistant. A colleague wants to ban AI explanations, because students write better ones. The new developer says that the explanations feel helpful, so the plan expects them to use the explanations the same way for every snippet. When an issue stalls, the plan asks ChatGPT to explain the code in the thread. What do you do?',
        hook: true,
        options: [
            {
                text: 'Replace the expert-curated onboarding material with AI explanations alone.',
                claimId: 'ai_workflow-18',
                feedback: 'The finding "AI explanations alone against expert-curated material" rules this out.',
            },
            {
                text: 'Ban LLM explanations, because explanations by students are clearer and more accurate.',
                claimId: 'ai_workflow-74',
                feedback: 'The finding "LLM-written explanations against explanations by students" rules this out.',
            },
            {
                text: 'Expect the new developer to use the AI explanations the same way for every snippet.',
                claimId: 'ai_workflow-122',
                feedback: 'The finding "Helpfulness ratings against use across snippets" rules this out.',
            },
            {
                text: 'Ask ChatGPT to explain the code whenever an issue stalls, and expect that to resolve the issue.',
                claimId: 'ai_workflow-79',
                feedback: 'The finding "Explanation requests against other ChatGPT conversations in issues" rules this out.',
            },
            {
                text: 'Keep the expert-curated material as the base, add AI explanations next to it, and test understanding with a quiz or a task, not a rating.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover explanation tools that add expert context, several angles or a map of the code.',
        seeLessonId: 'explanations-that-do-more',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.explanationsThatDoMore = {
    id: 'explanations-that-do-more',
    area: 'ai_workflow',
    title: 'Explanations that do more',
    claimIds: ['ai_workflow-43', 'ai_workflow-121', 'ai_workflow-75', 'ai_workflow-44'],
    headings: {
        idea: 'What Does a Better Explanation Look Like?',
        show: 'What Each Kind of Explanation Added',
        apply: 'Building Better Explanations',
        close: 'Boss fight',
    },
    idea: 'Suppose that a plain chat assistant explains code to your newcomers, and the results are fine but not great. You could give up on AI explanations, or you could ask what a better explanation looks like. Some tools add expert context, some give several explanations at once, and some draw a map of the code. This lesson looks at explanations that do more than one plain answer, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'An LLM explanation tool helped with code-understanding tasks more than web search, and the benefit differed between students and professionals, on short tasks, in a 2023 study of 32 participants with a GPT-3.5-turbo plugin and a 2026 study of intro-programming students. Several LLM explanations that each stress a different aspect of a program raised open-ended comprehension accuracy by about 7.7 percent over one generic explanation, with no rise in cognitive load, in a randomized 2026 preprint with 971 first-year computing students. Code comments from an LLM guided by expert context improved developer comprehension by up to 13 percent, in one 2025 study on C and C++ files. Pairing LLM explanations with an interactive visual map of the code improved comprehension over a chat-only assistant, in two studies of author-built tools from 2025 and 2026, with 16 and 15 participants.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-835. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['An LLM explanation tool against web search', 'The tool helped more with code-understanding tasks, and the benefit differed between students and professionals', '32 participants, GPT-3.5-turbo, 2023, and students, 2026'],
                ['Several focused explanations against one generic explanation', 'Open-ended comprehension accuracy rose by about 7.7 percent, with no rise in cognitive load', '971 first-year students, 2026 preprint, model not named'],
                ['Comments guided by expert context', 'Developer comprehension improved by up to 13 percent. Developers preferred the guided comments to plain ChatGPT comments for most snippets.', 'One study, C and C++, 2025, 2024 LLMs'],
                ['LLM explanations with a visual code map against chat only', 'Comprehension improved over a chat-only assistant', '2025 and 2026, author-built tools, models not named'],
            ],
            claimIds: ['ai_workflow-43', 'ai_workflow-121', 'ai_workflow-75', 'ai_workflow-44'],
        },
    },
    // QUIZ-835. From the reader's own case (a tool against web search), to the smallest change (more explanations), to expert context, to the largest change (a map of the code).
    findings: [
        {
            heading: 'An LLM explanation tool against web search',
            text: 'Is an LLM explanation tool better than the search engine that you use today? An LLM explanation tool helps developers with code-understanding tasks more than web search, and the benefit differs between students and professionals. One study gave 32 participants an in-IDE GPT-3.5-turbo plugin in 2023. A second study in 2026 let intro-programming students use LLMs freely, with models that the row does not name, and their comprehension scores and confidence rose. Both studies used short tasks.',
            claimId: 'ai_workflow-43',
            check: { statement: 'In a 2023 study with a GPT-3.5-turbo plugin, web search helped more with code understanding.', verdict: 'False' },
            badge: '32 participants, GPT-3.5-turbo, 2023, and students, 2026',
        },
        {
            heading: 'Several focused explanations against one generic explanation',
            text: 'Does one explanation for each snippet do the job, or do more angles help? Several LLM explanations that each stress a different aspect of a program raised the open-ended comprehension accuracy of students by about 7.7 percent over one generic LLM explanation. Cognitive load did not rise. A randomized study with 971 first-year computing students found this in 2026, in a preprint, and the row does not name the model. The comparison is between two kinds of LLM explanation, not against none.',
            claimId: 'ai_workflow-121',
            check: { statement: 'In a 2026 study of 971 first-year students, several explanations raised cognitive load.', verdict: 'False' },
            badge: '971 first-year students, 2026 preprint, model not named',
        },
        {
            heading: 'Comments guided by expert context',
            text: 'What if the explanation sits in the code as a comment? Code comments generated by an LLM guided by expert context improved developer comprehension by up to 13 percent. Developers preferred them to plain ChatGPT comments for most snippets. One study on C and C++ files with a human-subject evaluation found this in 2025, with a pipeline built on 2024 LLMs that the row does not name. The gain belongs to the guided pipeline, not to an unguided chat assistant.',
            claimId: 'ai_workflow-75',
            check: { statement: 'In one 2025 study on C and C++ files, developers preferred plain ChatGPT comments for most snippets.', verdict: 'False' },
            badge: 'One study, C and C++, 2025, 2024 LLMs',
        },
        {
            heading: 'LLM explanations with a visual code map against chat only',
            text: 'Does a picture of the code add anything to the words? Pairing LLM explanations with an interactive visual map of the code improves comprehension over a chat-only assistant. A within-subjects study with 16 participants in 2026 compared it with a widely used chat assistant. In a 2025 user study with 15 developers, a hierarchical code map cut reliance on reading LLM responses by 79 percent. Both tools are author-built, and the models are not named.',
            claimId: 'ai_workflow-44',
            check: { statement: 'In a 2026 study of 16 participants, a visual code map with LLM explanations improved comprehension over chat alone.', verdict: 'True' },
            badge: '2025 and 2026, author-built tools, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Students got several LLM explanations, each on a different aspect of a program, in place of one generic explanation. By about how many percent did their open-ended comprehension accuracy rise?',
                min: 0, max: 50, low: 7.7, high: 7.7, unit: '%', claimId: 'ai_workflow-121',
                reveal: 'By about 7.7 percent in open-ended comprehension accuracy, in a randomized 2026 preprint with 971 first-year computing students. The row does not name the model.',
            },
            {
                question: 'Code comments came from an LLM guided by expert context. By up to how many percent did developer comprehension improve?',
                min: 0, max: 50, low: 13, high: 13, unit: '%', claimId: 'ai_workflow-75',
                reveal: 'By up to 13 percent, in one 2025 study on C and C++ files, with a pipeline built on 2024 LLMs.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team writes the help on short code-understanding tasks for newcomers to a C and C++ codebase, from first-year computing students on placement to new hires. The plan sends them to web search, not to an LLM tool. Where they do use an LLM, the plan gives one generic explanation for each snippet, to keep the load low, and adds plain ChatGPT comments with no project context. A colleague says that a map of the code adds nothing when a chat can answer. What do you do?',
        hook: true,
        options: [
            {
                text: 'Send the newcomers to web search in place of an LLM explanation tool.',
                claimId: 'ai_workflow-43',
                feedback: 'The finding "An LLM explanation tool against web search" rules this out.',
            },
            {
                text: 'Give the students one generic explanation for each snippet, because several explanations will overload them.',
                claimId: 'ai_workflow-121',
                feedback: 'The finding "Several focused explanations against one generic explanation" rules this out.',
            },
            {
                text: 'Add plain ChatGPT comments with no expert context to the code.',
                claimId: 'ai_workflow-75',
                feedback: 'The finding "Comments guided by expert context" rules this out.',
            },
            {
                text: 'Keep the assistant to chat only, with no visual map of the code.',
                claimId: 'ai_workflow-44',
                feedback: 'The finding "LLM explanations with a visual code map against chat only" rules this out.',
            },
            {
                text: 'Give newcomers an LLM explanation tool with expert context, several focused explanations and a map of the code, and check what they understood.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the other tools for a new codebase, or where novices look when they read code with AI help.',
        seeLessonId: 'tools-for-a-new-codebase',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz835Lessons = [exports.fastWorkInCodeYouDoNotKnow, exports.aiExplanationsAsOnboarding, exports.explanationsThatDoMore];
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
    bossFight: {
        notCovered: 'This lesson does not cover how AI agents change the work of newcomers and juniors.',
        seeLessonId: 'newcomers-juniors-and-agents',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz836Lessons = [exports.toolsForANewCodebase, exports.whereNovicesLookWithAiHelp, exports.askingTheAiInsteadOfATeammate];
// ---- QUIZ-837: lessons 28 to 30, Comprehension & Onboarding and Workload & Reliance. ----
exports.newcomersJuniorsAndAgents = {
    id: 'newcomers-juniors-and-agents',
    area: 'ai_workflow',
    title: 'Newcomers, juniors and agents',
    claimIds: ['ai_workflow-19', 'ai_workflow-77', 'ai_workflow-20'],
    headings: {
        idea: 'Who Takes the Easy Issues Now?',
        show: 'What Each Row Found',
        apply: 'Keeping Room for Newcomers',
        close: 'Boss fight',
    },
    idea: 'Suppose that your open-source project plans to adopt an AI coding agent, and a maintainer worries about the people who send their first pull request. If the agent fixes the easy issues, where do the next contributors start? Inside your company, a team lead asks the same question about the junior developers. This lesson looks at what happens to newcomers and juniors when generative AI joins the work, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Open-source projects that adopted an AI coding agent showed no significant decline in newcomer inflow, onboarding or retention, in one difference-in-differences study of 603 established projects against matched controls, with agents such as Cursor and Claude Code from 2025 to 2026. Juniors and seniors describe generative AI absorbing entry-level tasks into senior-plus-AI workflows, which removes the productive struggle that juniors learned from, in two 2026 interview studies, perceptions only, assistants not named.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card names one outcome for newcomers or juniors. What did the row find?',
            bins: ['No significant decline', 'Described as a loss for juniors'],
            // QUIZ-837. The recap after the findings, one card for each finding, in their order. The two rows measure different kinds of outcome, so each bin states one row (QUIZ-758-1).
            cards: [
                { label: 'Newcomer inflow, onboarding and retention: open-source projects that adopted an AI coding agent, against matched controls', bin: 0, result: 'No significant decline, in one 2025 to 2026 study of 603 established projects, with agents such as Cursor and Claude Code.' },
                { label: 'The productive struggle of juniors: entry-level tasks absorbed into senior-plus-AI workflows', bin: 1, result: 'Juniors and seniors described the struggle that juniors learned from as removed, in two 2026 interview studies, perceptions only.' },
            ],
        },
    },
    // QUIZ-837. From the reader's own case (the open-source project that adopts an agent), to the juniors inside a company.
    findings: [
        {
            heading: 'Projects that adopted an AI coding agent against matched controls',
            text: 'Do newcomers stop arriving when a project adopts an agent? Open-source projects that adopted an AI coding agent showed no significant decline in newcomer inflow, onboarding or retention. One difference-in-differences study of 603 adopters against matched controls found this, with agents such as Cursor and Claude Code from 2025 to 2026. The row does not name the models, and it covers established projects only.',
            claimId: 'ai_workflow-19',
            check: { statement: 'In one 2025 to 2026 study, open-source projects that adopted an AI coding agent lost newcomers significantly.', verdict: 'False' },
            badge: 'One study, 2025 to 2026, Cursor and others',
            withMyth: true,
        },
        {
            heading: 'Juniors and seniors on entry-level tasks and generative AI',
            text: 'What about the juniors inside a company? Juniors and seniors describe generative AI absorbing entry-level tasks into senior-plus-AI workflows. In their account, this removes the productive struggle that juniors learned from. Fourteen interviews with juniors and seniors in South Korea in 2026, a preprint, and a 2026 interview study of 13 juniors name the same paradox. These are perceptions only, and the rows do not name the assistants.',
            claimId: 'ai_workflow-77',
            check: { statement: 'In 2026 interviews, juniors and seniors described generative AI absorbing entry-level tasks into senior-plus-AI workflows.', verdict: 'True' },
            badge: 'Two 2026 interview studies, assistants not named',
        },
    ],
    myth: {
        claimId: 'ai_workflow-20',
        heading: 'The myth of the crowded-out newcomer',
        text: 'The belief goes like this: AI coding agents crowd newcomers out of open-source projects. We searched the research for this belief and found it contradicted by a causal study on 2025 to 2026 agents. The source names the belief as a growing concern before it tests it.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your established open-source project and your company team both consider an AI coding agent. A maintainer wants to refuse the agent, because it will crowd newcomers out of the project. A team lead wants seniors with the agent to take every entry-level task, so that the juniors are spared the struggle, although juniors and seniors in interviews describe the struggle as how juniors learn. What do you do?',
        hook: true,
        options: [
            {
                text: 'Refuse the agent in the project, because it will drive newcomers away.',
                claimId: 'ai_workflow-19',
                feedback: 'The finding "Projects that adopted an AI coding agent against matched controls" rules this out.',
            },
            {
                text: 'Give every entry-level task to the seniors and the agent, so that the juniors are spared the struggle.',
                claimId: 'ai_workflow-77',
                feedback: 'In the finding "Juniors and seniors on entry-level tasks and generative AI", juniors and seniors describe this struggle as what juniors learned from. That is their perception, not a measure.',
            },
            {
                text: 'Adopt the agent where it helps, watch the newcomer numbers, and keep some entry-level tasks for the juniors to learn from.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how an agent behaves in a project, or how long juniors take to reach competency.',
        seeLessonId: 'where-the-time-goes',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whereTheTimeGoes = {
    id: 'where-the-time-goes',
    area: 'ai_workflow',
    title: 'Where the time goes',
    claimIds: ['ai_workflow-08', 'ai_workflow-65', 'ai_workflow-88'],
    headings: {
        idea: 'Where Did the Saved Time Go?',
        show: 'How the Time Shifted',
        apply: 'Planning the Week',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team took up an AI assistant last year, and your manager asks where the saved time went. The tickets close a little faster, but the calendar looks as full as before. Somebody suggests that the team now spends its days reading code that it did not write. This lesson looks at how the time of developers shifts with AI help, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'With AI assistants, developer time shifts from writing code toward reviewing, verifying and correcting AI output: a 2022 Copilot study found more time reviewing than writing, and in a 2025 to 2026 cohort of 95 engineers, 82 percent reported less time writing code, models not named. Across four companies with a control group, Copilot users cut the share of time spent coding by about 3 percent on average, with ticket size down 16 percent and cycle time down 8 percent, and the benefit varied by company, with 2023 to 2024 Copilot. Professionals who use generative AI report that freed time is partly absorbed by rising expectations and by learning and verification overheads, leaving them faster but not freer, in 21 interviews in Romania in 2026, tools not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-837. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Writing code against reviewing AI output', 'Time shifts from writing code toward reviewing, verifying and correcting AI output', '2022 Copilot study, and 95 engineers, 2025 to 2026, models not named'],
                ['Copilot users against a control group in four companies', 'The share of time spent coding fell about 3 percent on average, ticket size 16 percent and cycle time 8 percent, and the benefit varied by company', 'Four companies, 2023 to 2024 Copilot'],
                ['Freed time against rising expectations', 'Freed time is partly absorbed by rising expectations and by learning and verification overheads, faster but not freer', '21 interviews, Romania, 2026, tools not named'],
            ],
            claimIds: ['ai_workflow-08', 'ai_workflow-65', 'ai_workflow-88'],
        },
    },
    // QUIZ-837. From the reader's own case (the shape of the working day), to the measured size of the shift, to where the freed time goes.
    findings: [
        {
            heading: 'Writing code against reviewing AI output',
            text: 'Where does the working day go once the assistant writes part of the code? With AI assistants, developer time shifts from writing code toward reviewing, verifying and correcting AI output. A 2022 Copilot study found more time spent reviewing than writing. In a longitudinal cohort of 95 engineers from 2025 to 2026, 82 percent reported less time writing code and a shift from creation to verification. The row does not name the models.',
            claimId: 'ai_workflow-08',
            check: { statement: 'In a 2025 to 2026 cohort of 95 engineers, most reported more time writing code.', verdict: 'False' },
            badge: '2022 Copilot, 2025 to 2026, others not named',
        },
        {
            heading: 'Copilot users against a control group in four companies',
            text: 'How large is the shift when you measure it? Across four companies, Copilot users cut the share of time spent coding by about 3 percent on average. Ticket size fell 16 percent and cycle time fell 8 percent, and the benefit varied by company. Engineering-platform data with a control group gave this result, with Copilot from 2023 to 2024, and the row does not name the model.',
            claimId: 'ai_workflow-65',
            check: { statement: 'In four companies with 2023 to 2024 Copilot, the benefit was the same in each company.', verdict: 'False' },
            badge: 'Four companies, control group, 2023 to 2024 Copilot',
            aside: {
                heading: 'One company of the four',
                text: 'One of the four companies moved up to 17 percent of effort from maintenance to product work. That figure is the top of one company, not the average of the four. The benefit of the tool varied by company.',
            },
        },
        {
            heading: 'Freed time against rising expectations',
            text: 'So does the saved time come back to you? Professionals who use generative AI report that freed time is partly absorbed by rising expectations and by learning and verification overheads. That leaves them faster but not freer, by their own report. The study ran 21 interviews with experienced AI users and developers in Romania in 2026, and the row does not name the tools. It is qualitative, so it gives what people report, not a size.',
            claimId: 'ai_workflow-88',
            check: { statement: 'In 21 interviews in 2026, professionals reported that rising expectations absorbed part of their freed time.', verdict: 'True' },
            badge: '21 interviews, Romania, 2026, tools not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Copilot users in four companies, against a control group: by about how many percent did they cut the share of time spent coding?',
                min: 0, max: 50, low: 3, high: 3, unit: '%', claimId: 'ai_workflow-65',
                reveal: 'By about 3 percent on average, with 2023 to 2024 Copilot, and the benefit varied by company.',
            },
            {
                question: 'In the same four companies, by how many percent did cycle time fall?',
                min: 0, max: 50, low: 8, high: 8, unit: '%', claimId: 'ai_workflow-65',
                reveal: 'By 8 percent, and ticket size fell 16 percent.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team took up an AI assistant, and your manager plans the next quarter on the time that it saved. The plan keeps code review at its old share of the week, because the assistant only speeds up writing. It assumes a large cut in coding time that holds in every company, and it fills every saved hour with new feature work, although professionals in interviews report that learning and verification overheads absorb part of the freed time. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep review and verification at their old share of the week, because AI help only speeds up writing.',
                claimId: 'ai_workflow-08',
                feedback: 'The finding "Writing code against reviewing AI output" rules this out.',
            },
            {
                text: 'Plan on a large cut in coding time that is the same in every company.',
                claimId: 'ai_workflow-65',
                feedback: 'The finding "Copilot users against a control group in four companies" rules this out.',
            },
            {
                text: 'Fill every saved hour with new feature work, and plan no time for learning or for checking AI output.',
                claimId: 'ai_workflow-88',
                feedback: 'In the finding "Freed time against rising expectations", professionals report that learning and verification overheads absorb part of the freed time. That is their report, not a measure.',
            },
            {
                text: 'Plan more time for review and verification, measure the shift in your own teams, and keep time for learning before you raise the targets.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the stress and fatigue that the verification load brings, or the quality of AI-written code.',
        seeLessonId: 'the-verification-load',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.theVerificationLoad = {
    id: 'the-verification-load',
    area: 'ai_workflow',
    title: 'The verification load',
    claimIds: ['ai_workflow-40', 'ai_workflow-09', 'ai_workflow-41'],
    headings: {
        idea: 'Is the Speed Free?',
        show: 'What the Load Did',
        apply: 'Carrying the Load',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team finishes tasks faster with an AI assistant, and yet the developers look more tired at the end of each week. The dashboards say that everything goes well, so the complaints sound like noise. Is the speed free, or does someone pay for it later? This lesson looks at the verification load that comes with AI help, and at stress and burnout, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Frequent AI users report faster task completion and more output, offset by a heavier code review load and persistent verification effort, while collaboration does not change, in two 2025 self-report studies, tools not named. AI assistance cuts task time while a verification load builds up and raises stress and fatigue across tasks, by a row with two sources and a model that it does not name: in one controlled study of 60 participants, 2025 to 2026, a verification-load index partly mediated rising stress. Adopting generative AI raises developer burnout through added job demands, and job resources and organizational support buffer the effect, in two cross-sectional 2025 surveys, tools not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-837. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Faster tasks against a heavier review load', 'Faster task completion and more output, offset by a heavier code review load and persistent verification effort, with no change in collaboration', 'Two 2025 studies, self-report, tools not named'],
                ['Less task time against a rising verification load', 'Task time fell while a verification load built up and raised stress and fatigue. In one controlled study of 60 participants, a verification-load index partly mediated rising stress', 'Controlled study 2025 to 2026, survey, model not named'],
                ['AI adoption against burnout, with and without support', 'Adoption raised burnout through added job demands, and job resources and organizational support buffered the effect', 'Two 2025 surveys, cross-sectional, tools not named'],
            ],
            claimIds: ['ai_workflow-40', 'ai_workflow-09', 'ai_workflow-41'],
        },
    },
    // QUIZ-837. From the reader's own case (what frequent users report), to the controlled study of the load, to burnout and what buffers it.
    findings: [
        {
            heading: 'Faster tasks against a heavier review load',
            text: 'What do frequent AI users say about their own work? Frequent AI users report faster task completion and more output, offset by a heavier code review load and persistent verification effort, while collaboration does not change. Two 2025 self-report sources back this, and the row does not name the tools. A survey of 415 practitioners on the SPACE framework is one. A Microsoft mixed-methods study of more than 500 developers found less evidence of impact on collaboration than on efficiency and satisfaction.',
            claimId: 'ai_workflow-40',
            check: { statement: 'In two 2025 self-report studies, frequent AI users reported a lighter code review load.', verdict: 'False' },
            badge: 'Two 2025 studies, self-report, tools not named',
        },
        {
            heading: 'Less task time against a rising verification load',
            text: 'Does the verification work only cost time, or does it also wear people down? AI assistance cuts task time while a verification load builds up and raises stress and fatigue across tasks. One controlled study of 60 participants with a single fixed 2025 to 2026 model found 22 percent less time, and a verification-load index partly mediated the rising stress. The row does not name the model. A longitudinal survey found flow and cognitive load eroding while perceived productivity held.',
            claimId: 'ai_workflow-09',
            check: { statement: 'In one 2025 to 2026 controlled study, a verification-load index partly mediated rising stress.', verdict: 'True' },
            badge: 'Controlled study 2025 to 2026, survey, model unnamed',
        },
        {
            heading: 'AI adoption against burnout, with and without support',
            text: 'Where does the load lead over a longer time? Adopting generative AI raises developer burnout through added job demands, and job resources and organizational support buffer the effect. Two 2025 cross-sectional surveys back this: 442 developers with structural equation modeling, and 683 technology professionals aged 21 to 35, in whom AI use raised technology stress, then burnout, then turnover intention. The row does not name the tools.',
            claimId: 'ai_workflow-41',
            check: { statement: 'In two 2025 surveys, job resources made the burnout effect of AI adoption stronger.', verdict: 'False' },
            badge: 'Two 2025 surveys, cross-sectional, tools not named',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your team adopted an AI assistant three months ago. Tasks close faster, but more developers say that they feel stressed and tired by the end of the week. Find what changed.',
        illustrative: true,
        clues: [
            { label: 'The task times', text: 'Tasks close faster than before the assistant, so the work on each task is shorter, not longer.' },
            { label: 'The team work', text: 'The team pairs, meets and reviews together as often as it did before the assistant.' },
            { label: 'The review queue', text: 'Each developer now checks every AI change line by line, and the review queue grew each month.' },
            {
                label: 'The 2025 to 2026 controlled study', claimId: 'ai_workflow-09',
                text: 'In one controlled study, AI assistance cut task time, and a verification-load index partly mediated rising stress.',
            },
            {
                label: 'The 2025 studies of frequent users', claimId: 'ai_workflow-40',
                text: 'Frequent AI users reported a heavier code review load and persistent verification effort, while collaboration did not change.',
            },
        ],
        suspects: ['Longer tasks', 'A change in how the team works together', 'The load of checking AI output'],
        culprit: 2,
        solution: 'The load of checking AI output. Tasks close faster, which rules out longer tasks, and the team works together as before, which rules out a change in collaboration. In one controlled study, the verification load partly mediated rising stress.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company rolls out an AI assistant to every team. The plan counts each hour saved on tasks as free time, keeps the code review effort as it is, and raises the targets with no added support. Its author says that faster work can only lower the pressure on the team. What do you do?',
        hook: true,
        options: [
            {
                text: 'Plan no extra code review effort, because frequent AI users report only gains.',
                claimId: 'ai_workflow-40',
                feedback: 'The finding "Faster tasks against a heavier review load" rules this out.',
            },
            {
                text: 'Count each hour saved on tasks as free time, with no cost in checking AI output.',
                claimId: 'ai_workflow-09',
                feedback: 'The finding "Less task time against a rising verification load" rules this out.',
            },
            {
                text: 'Raise the demands with no added resources or support, because AI adoption has no link to burnout.',
                claimId: 'ai_workflow-41',
                feedback: 'The finding "AI adoption against burnout, with and without support" rules this out.',
            },
            {
                text: 'Budget time for review and verification, watch for stress and fatigue, and pair the rollout with job resources and organizational support.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the review of AI output as a review task, or what else adds to the verification load.',
        seeLessonId: 'what-adds-to-the-load',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz837Lessons = [exports.newcomersJuniorsAndAgents, exports.whereTheTimeGoes, exports.theVerificationLoad];
// ---- QUIZ-838: lessons 31 to 33, Workload & Reliance. ----
exports.whatAddsToTheLoad = {
    id: 'what-adds-to-the-load',
    area: 'ai_workflow',
    title: 'What adds to the load',
    claimIds: ['ai_workflow-39', 'ai_workflow-95', 'ai_workflow-96'],
    headings: {
        idea: 'Who Carries the Extra Work?',
        show: 'Where the Load Came From',
        apply: 'Planning for the Load',
        close: 'Boss fight',
    },
    idea: 'Suppose that your open-source project turns on an AI coding assistant for every contributor. The maintainers expect a lighter load, and a new agent even offers help before anyone asks for it. A release deadline is close, so you also want to know how much of the work goes to the AI. This lesson looks at what adds to the load of developers who work with AI tools, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'After GitHub Copilot arrived in open-source projects, core developers reviewed 6.5 percent more code and their own original code output fell 19 percent, in one panel study, a 2025 preprint. A proactive AI agent that starts helping from editor activity raised efficiency over prompt-only help but disrupted the workflow, and showing the agent\'s presence and context reduced the disruption, in a 2025 study with 18 participants and a model that the row does not name. Time pressure raised how much programming work developers offloaded to AI by 43 percent, a rise that usage counts and self-reports did not detect, in one study with 40 developers, a 2026 preprint with AI tools not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-838. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Core developers before and after Copilot arrived', 'Core developers reviewed 6.5 percent more code, and their own original code output fell 19 percent', 'One panel study, 2025 preprint, Copilot'],
                ['A proactive agent against prompt-only help', 'Higher efficiency and a disrupted workflow. Showing the presence and context of the agent reduced the disruption', '18 participants, 2025, model not named'],
                ['Time pressure against no time pressure', 'Offloaded work rose 43 percent, and usage counts and self-reports did not detect the rise', '40 developers, 2026 preprint, tools not named'],
            ],
            claimIds: ['ai_workflow-39', 'ai_workflow-95', 'ai_workflow-96'],
        },
    },
    // QUIZ-838. From the reader's own case (the maintainers of a project), to an agent that adds interruptions, to the offloaded work that nobody sees.
    findings: [
        {
            heading: 'Core developers before and after Copilot arrived',
            text: 'What happens to the core developers of a project after GitHub Copilot arrives? After GitHub Copilot arrived in open-source projects, core developers reviewed 6.5 percent more code. Their own original code output fell 19 percent. One panel study of open-source projects around the Copilot launch found this in a 2025 preprint, and the row does not name the model.',
            claimId: 'ai_workflow-39',
            check: { statement: 'In one 2025 preprint, the original code output of core developers rose after Copilot arrived.', verdict: 'False' },
            badge: 'One panel study, 2025 preprint, Copilot',
        },
        {
            heading: 'A proactive agent against prompt-only help',
            text: 'What if the assistant does not wait for a prompt? A proactive AI agent that starts helping from editor activity raised efficiency over prompt-only help, but it disrupted the workflow. Showing the agent\'s presence and context reduced the disruption. A within-subjects study with 18 participants found this in 2025, with an LLM design probe, and the row does not name the model. The study was small and short.',
            claimId: 'ai_workflow-95',
            check: { statement: 'In one 2025 study, showing the presence and context of a proactive agent reduced the disruption.', verdict: 'True' },
            badge: '18 participants, 2025, model not named',
        },
        {
            heading: 'Time pressure against no time pressure',
            text: 'And when the deadline gets close, how much of the work goes to the AI? Time pressure raised how much programming work developers offloaded to AI by 43 percent. Usage counts and self-reports did not detect the rise. One controlled study with 40 developers found this with a counterfactual measure of offloaded steps, in a 2026 preprint, and the row does not name the AI tools.',
            claimId: 'ai_workflow-96',
            check: { statement: 'In one 2026 preprint, usage counts detected the rise in offloaded work under time pressure.', verdict: 'False' },
            badge: '40 developers, 2026 preprint, tools not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'After GitHub Copilot arrived in open-source projects, core developers reviewed 6.5 percent more code. By how many percent did their own original code output fall?',
                min: 0, max: 100, low: 19, high: 19, unit: '%', claimId: 'ai_workflow-39',
                reveal: 'By 19 percent, in one panel study of open-source projects, a 2025 preprint.',
            },
            {
                question: 'Developers worked under time pressure with AI tools. By how many percent did the programming work that they offloaded to AI rise?',
                min: 0, max: 100, low: 43, high: 43, unit: '%', claimId: 'ai_workflow-96',
                reveal: 'By 43 percent, in one controlled study with 40 developers, a 2026 preprint, AI tools not named.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your open-source project turns on an AI coding assistant for every contributor. The plan expects the core developers to write as much original code as before. A new agent will start to help from editor activity, with no sign of when it acts or what it reads. During the release crunch, usage counts and a survey will show how much work goes to the AI. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the original code targets of the core developers as they are, because the assistant takes work off them.',
                claimId: 'ai_workflow-39',
                feedback: 'The finding "Core developers before and after Copilot arrived" rules this out.',
            },
            {
                text: 'Run the proactive agent with no sign of its presence or context, because it raises efficiency.',
                claimId: 'ai_workflow-95',
                feedback: 'The finding "A proactive agent against prompt-only help" rules this out.',
            },
            {
                text: 'Track how much work goes to the AI during the crunch with usage counts and a survey.',
                claimId: 'ai_workflow-96',
                feedback: 'The finding "Time pressure against no time pressure" rules this out.',
            },
            {
                text: 'Plan more review time for the core developers, show when the agent acts and what it reads, and do not trust usage counts or self-reports to show offloading under a deadline.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the rework, technical debt or quality of AI-written code.',
        seeLessonId: 'trust-in-the-assistant',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.trustInTheAssistant = {
    id: 'trust-in-the-assistant',
    area: 'ai_workflow',
    title: 'Trust in the assistant',
    claimIds: ['ai_workflow-16', 'ai_workflow-124', 'ai_workflow-29', 'ai_workflow-123'],
    headings: {
        idea: 'Should the Interns Trust the Assistant More?',
        show: 'How Trust Moved',
        apply: 'Working With Trust',
        close: 'Boss fight',
    },
    idea: 'Suppose that your company puts a group of student interns on a legacy code base, next to its own developers, and everyone gets an AI coding assistant. One manager takes the high trust of the interns in the assistant as a sign that they judge its help well. Another manager plans a trust survey to tell who leans on the tool. This lesson looks at trust in the assistant, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Each card compares two sides on one measure. In a study of 432 undergraduates with a 2025 to 2026 chatbot, higher trust went with worse discrimination between correct and incorrect suggestions. Students\' trust in Copilot rose over ten days of work on a legacy code base, in 71 students with 2025 GitHub Copilot. Sustained use did not change how trustworthy developers found the generated code, in one trial at a large company with 2024 tools. For novices under time pressure, trust did not predict how much they followed the AI tool, in 27 novices, a 2026 preprint with tools that the row does not name.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on one measure. Which side scored higher?',
            bins: ['The first side scored higher', 'The second side scored higher', 'Neither side scored higher'],
            // QUIZ-838. The recap after the findings, one card for each finding, in their order. The -123 card takes its first clause (QUIZ-758-1).
            cards: [
                { label: 'Telling correct suggestions from incorrect ones: students with higher trust, against students with lower trust', bin: 1, result: 'Higher trust went with worse discrimination, so more wrong suggestions were accepted, in 432 undergraduates with a 2025 to 2026 chatbot.' },
                { label: 'Trust in Copilot: students after ten days, against the same students after one hour', bin: 0, result: 'Trust rose over ten days of work on a legacy code base, in 71 students with 2025 GitHub Copilot.' },
                { label: 'How trustworthy developers find the generated code over three weeks of sustained use', bin: 2, result: 'Sustained use did not change it, in one trial at a large company with 2024 tools.' },
                { label: 'How much novices followed the AI tool: novices with higher trust, against novices with lower trust', bin: 2, result: 'Trust did not predict how much they followed it, in 27 novices under time pressure, a 2026 preprint with tools that the row does not name.' },
            ],
        },
    },
    // QUIZ-838. From the reader's own case (more trust), to how trust moves in students and in a company, to what trust does not predict.
    findings: [
        {
            heading: 'Students with higher trust against students with lower trust',
            text: 'Is more trust in the assistant a good thing? In a study of 432 undergraduates with a 2025 to 2026 chatbot, higher trust went with worse discrimination between correct and incorrect suggestions, so more wrong suggestions were accepted. The chatbot carried planted errors, and the row does not name the model. In the 2023 to 2024 class, 92 percent of students shown an incorrect answer got the question wrong. These were students, not professionals.',
            claimId: 'ai_workflow-16',
            check: { statement: 'In studies of undergraduates from 2023 to 2026, higher trust went with better discrimination.', verdict: 'False' },
            badge: 'Students, 2023 to 2026, not professionals',
        },
        {
            heading: 'Students after ten days against after one hour',
            text: 'Does trust change as students keep working with the tool? Students\' trust in Copilot rose over ten days of work on a legacy code base. Incorrect suggestions were their main reason for trusting it less. A survey of 71 upper-division students after one hour and after ten days found this with 2025 GitHub Copilot, and the row does not name the model. The students were about to enter the workforce.',
            claimId: 'ai_workflow-124',
            check: { statement: 'In a 2025 survey of 71 students, trust in Copilot fell over ten days.', verdict: 'False' },
            badge: '71 students, 2025 GitHub Copilot',
        },
        {
            heading: 'Developers over three weeks of use',
            text: 'Do weeks of use make developers at work trust the generated code more? Sustained use of AI coding tools raises how useful and enjoyable developers find them, but it does not change how trustworthy they find the generated code. One randomized trial with a three-week diary study at a large company found this with 2024 tools, and the row does not name the model. The student finding measured ten days on a legacy code base, and this one measured three weeks in a company.',
            claimId: 'ai_workflow-29',
            check: { statement: 'In one 2024 trial at a large company, weeks of use made developers trust the generated code more.', verdict: 'False' },
            badge: 'One trial, one company, 2024 tools',
        },
        {
            heading: 'Novices with higher trust against novices with lower trust',
            text: 'Can a trust survey tell you who follows the tool? For novices programming under time pressure, trust in the AI tool did not predict how much they followed it. Following it went with stronger performance, and stronger performance raised trust. A preprint study of 27 novice programmers at two sites found this in 2026, with AI-driven development environments that the row does not name. The sample was small.',
            claimId: 'ai_workflow-123',
            check: { statement: 'In one 2026 preprint, under time pressure, the trust of novices predicted how much they followed the AI tool.', verdict: 'False' },
            badge: '27 novices, 2026 preprint, tools not named',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company puts student interns on a legacy code base, next to its own developers, and gives everyone an AI coding assistant. The interns work to a tight deadline. One manager takes the high trust of the interns in the assistant as a sign that they judge its suggestions well. The plan reads the trust of the interns after their first hour as fixed, and it expects weeks of use to make the developers trust the generated code more. A trust survey will tell who follows the tool. What do you do?',
        hook: true,
        options: [
            {
                text: 'Take the high trust of the interns in the assistant as a sign that they judge its suggestions well.',
                claimId: 'ai_workflow-16',
                feedback: 'The finding "Students with higher trust against students with lower trust" rules this out.',
            },
            {
                text: 'Judge the trust of the interns in the assistant by a survey after their first hour.',
                claimId: 'ai_workflow-124',
                feedback: 'The finding "Students after ten days against after one hour" rules this out.',
            },
            {
                text: 'Expect weeks of use to make the developers trust the generated code more.',
                claimId: 'ai_workflow-29',
                feedback: 'The finding "Developers over three weeks of use" rules this out.',
            },
            {
                text: 'Use the trust survey to tell which novices follow the tool.',
                claimId: 'ai_workflow-123',
                feedback: 'The finding "Novices with higher trust against novices with lower trust" rules this out.',
            },
            {
                text: 'Teach the interns to tell correct suggestions from incorrect ones, measure trust over days and weeks, and watch how people use the tool instead of asking how much they trust it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover trust as a review decision on AI output, or the acceptance of suggestions in pull requests.',
        seeLessonId: 'how-ai-code-gets-checked',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howAiCodeGetsChecked = {
    id: 'how-ai-code-gets-checked',
    area: 'ai_workflow',
    title: 'How AI code gets checked',
    claimIds: ['ai_workflow-62', 'ai_workflow-63', 'ai_workflow-59', 'ai_workflow-61'],
    headings: {
        idea: 'Who Checks the AI Code?',
        show: 'How Each Group Checked',
        apply: 'Checking AI Code',
        close: 'Boss fight',
    },
    idea: 'Suppose that you lead a university research group, and its members, from students to staff, write analysis code with an AI assistant. Everyone says that they check the AI code, and everyone feels confident about it. The group also wants to replace human pair programming with an AI pair programmer, to save time. This lesson looks at how AI-written code gets checked, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'When researchers checked AI-written code, most simply ran it, automated tests and review by another person were rare, and less experienced programmers trusted the AI more than themselves, in 527 free-text accounts from a 2025 survey of researchers who code. Students who believed that further checking of AI code was unnecessary checked it line by line less and practised less without AI, and the number of tasks they handed to AI said nothing about their checking, in 294 students at one university in 2026, self-reported. Developers accepted an AI pair programmer\'s suggestions with less scrutiny than a human partner\'s, while knowledge transfer happened about as often, in one 2025 study with GitHub Copilot on one task.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-838. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Running the code against tests and a second reader', 'Most researchers simply ran the code, tests and review by another person were rare, and less experienced programmers trusted the AI more than themselves', '527 accounts, 2025 survey, tools not named'],
                ['Students who see no need to check against the rest', 'They checked line by line less and practised less without AI, and the number of tasks handed to AI said nothing about their checking', '294 students, 2026, self-reported, tools not named'],
                ['An AI pair programmer against a human partner', 'Less scrutiny of the AI suggestions, and knowledge transfer about as often', 'One study, 2025, GitHub Copilot, one task'],
            ],
            claimIds: ['ai_workflow-62', 'ai_workflow-63', 'ai_workflow-59'],
        },
    },
    // QUIZ-838. From the reader's own case (how people check when nobody tells them), to what goes with less checking, to the partner who checks.
    findings: [
        {
            heading: 'Running the code against tests and a second reader',
            text: 'How do people check AI-written code when nobody tells them how? When researchers check AI-written code, most simply run it, and automated tests and review by another person are rare. Less experienced programmers trust the AI more than themselves. A 2025 survey of researchers who code, mostly at US universities, gave 527 free-text accounts, and the row does not name the AI tools. Use cases and checks varied little with experience, but confidence did, and these were not professional software teams.',
            claimId: 'ai_workflow-62',
            check: { statement: 'In a 2025 survey of researchers who code, most checked AI-written code with automated tests.', verdict: 'False' },
            badge: '527 accounts, 2025 survey, tools not named',
        },
        {
            heading: 'Students who see no need to check against the rest',
            text: 'Does the amount that a student hands to the AI tell you how well they check? Students who believe that further checking of AI code is unnecessary check it line by line less, and they practise less without AI. The number of tasks that they hand to AI says nothing about their checking. A 2026 study of 294 computer-science students at one university found this, with robustness checks and 11 interviews, and the row does not name the AI tools. The data are cross-sectional and self-reported.',
            claimId: 'ai_workflow-63',
            check: { statement: 'In a 2026 study of 294 students, the number of tasks handed to AI predicted their checking.', verdict: 'False' },
            badge: '294 students, 2026, self-reported, tools not named',
            withMyth: true,
        },
        {
            heading: 'An AI pair programmer against a human partner',
            text: 'Can an AI pair programmer take the place of the human partner who checks your work? Developers accept an AI pair programmer\'s suggestions with less scrutiny than a human partner\'s. Knowledge transfer happens about as often. One 2025 study compared developer pairs without AI against single developers with GitHub Copilot on one task, and the row does not name the model. It measured reliance while authoring, not a review task.',
            claimId: 'ai_workflow-59',
            check: { statement: 'In one 2025 study, developers scrutinized Copilot suggestions less than the suggestions of a human partner.', verdict: 'True' },
            badge: 'One study, 2025, GitHub Copilot, one task',
        },
    ],
    myth: {
        claimId: 'ai_workflow-61',
        heading: 'The myth of the confident check',
        text: 'The belief goes like this: a developer\'s confidence in how well they checked AI-written code reflects how well it was checked. We searched the research for this belief and found it contradicted. Among 527 researchers who code, confidence in their evaluation tracked trust in the tool and in themselves, not the check they used. Among 294 students, interviews showed checking that differed from the self-reported practice, including checks handed to another AI. The studies used 2025 to 2026 assistants.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A student team in your group hands in AI-written analysis code, and the code gives wrong results. Every member says in the survey that they checked it. Find what most likely went with the weaker checking.',
        illustrative: true,
        clues: [
            { label: 'The task count', text: 'The team handed about as many tasks to the AI as the other teams, whose code gave the right results.' },
            { label: 'The deadline', text: 'The team finished a week before the deadline, and its logs show no rush at the end.' },
            { label: 'The survey', text: 'In the survey, each member of the team said that further checking of AI code was unnecessary once the code ran.' },
            {
                label: 'The 2026 student study', claimId: 'ai_workflow-63',
                text: 'In a 2026 study of 294 computer-science students, students who believed that further checking of AI code was unnecessary checked it line by line less, and the number of tasks handed to AI said nothing about their checking.',
            },
        ],
        suspects: ['Too many tasks handed to the AI', 'Too little time before the deadline', 'The belief that further checking was unnecessary'],
        culprit: 2,
        solution: 'The belief that further checking was unnecessary. The team handed as many tasks to the AI as the teams with right results, and in one 2026 study the number of tasks said nothing about checking. The early finish rules out the deadline. In that study, students who believed that further checking was unnecessary checked line by line less, though the data were cross-sectional and self-reported.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your research group writes analysis code with an AI assistant. The plan leaves the least experienced members to judge AI code alone, and it rates how well each student checks by how many tasks they hand to the AI. To save time, an AI pair programmer will replace the human partner in pair programming. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the least experienced members judge AI code alone, because they trust their own judgment most.',
                claimId: 'ai_workflow-62',
                feedback: 'The finding "Running the code against tests and a second reader" rules this out.',
            },
            {
                text: 'Rate how well each student checks AI code by how many tasks they hand to the AI.',
                claimId: 'ai_workflow-63',
                feedback: 'The finding "Students who see no need to check against the rest" rules this out.',
            },
            {
                text: 'Replace the human partner with an AI pair programmer, and expect the same scrutiny of each suggestion.',
                claimId: 'ai_workflow-59',
                feedback: 'The finding "An AI pair programmer against a human partner" rules this out.',
            },
            {
                text: 'Add tests and a second reader for AI-written code, support the least experienced members in their checks, ask each student how they check, and keep a human partner where scrutiny matters.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the review of AI output as a review task, or the security of generated code.',
        seeLessonId: 'handing-the-thinking-to-the-ai',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz838Lessons = [exports.whatAddsToTheLoad, exports.trustInTheAssistant, exports.howAiCodeGetsChecked];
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
