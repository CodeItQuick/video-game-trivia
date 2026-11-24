"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz838Lessons = exports.howAiCodeGetsChecked = exports.trustInTheAssistant = exports.whatAddsToTheLoad = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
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
        alt: 'Each card compares two sides on one measure. Across 432 undergraduates with a 2025 to 2026 chatbot and a 2023 to 2024 class with a GPT-based assistant, higher trust went with worse discrimination between correct and incorrect suggestions. Students\' trust in Copilot rose over ten days of work on a legacy code base, in 71 students with 2025 GitHub Copilot. Sustained use did not change how trustworthy developers found the generated code, in one trial at a large company with 2024 tools. For novices under time pressure, trust did not predict how much they followed the AI tool, in 27 novices, a 2026 preprint with tools that the row does not name.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on one measure. Which side scored higher?',
            bins: ['The first side scored higher', 'The second side scored higher', 'Neither side scored higher'],
            // QUIZ-838. The recap after the findings, one card for each finding, in their order. The -123 card takes its first clause (QUIZ-758-1).
            cards: [
                { label: 'Telling correct suggestions from incorrect ones: students with higher trust, against students with lower trust', bin: 1, result: 'Higher trust went with worse discrimination, so more wrong suggestions were accepted, across 432 undergraduates with a 2025 to 2026 chatbot and a 2023 to 2024 class with a GPT-based assistant.' },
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
            text: 'Is more trust in the assistant a good thing? Across 432 undergraduates with a 2025 to 2026 chatbot and a 2023 to 2024 class with a GPT-based assistant, higher trust went with worse discrimination between correct and incorrect suggestions, so more wrong suggestions were accepted. The chatbot carried planted errors, and the row does not name the model. In the 2023 to 2024 class, 92 percent of students shown an incorrect answer got the question wrong. These were students, not professionals.',
            claimId: 'ai_workflow-16',
            check: { statement: 'In studies of undergraduates from 2023 to 2026, higher trust went with better discrimination.', verdict: 'False' },
            badge: 'Undergraduates, 2023 to 2026, students not professionals',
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
    // QUIZ-838. The next lesson, handing-the-thinking-to-the-ai, is in QUIZ-839, so the merge of that batch adds the seeLessonId (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover the review of AI output as a review task, or the security of generated code.',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz838Lessons = [exports.whatAddsToTheLoad, exports.trustInTheAssistant, exports.howAiCodeGetsChecked];
