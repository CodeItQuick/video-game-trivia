"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz832Lessons = exports.higherScoresWithoutMoreLearning = exports.nicheLanguagesAndOtherWork = exports.whatDevelopersWantToDelegate = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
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
    // QUIZ-832. The next lesson, what-students-keep-afterwards, is in QUIZ-833, so the merge of that batch adds the seeLessonId (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover what students keep weeks after a course, or on-the-job skill growth of professional developers.',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz832Lessons = [exports.whatDevelopersWantToDelegate, exports.nicheLanguagesAndOtherWork, exports.higherScoresWithoutMoreLearning];
