"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz830Lessons = exports.whenTheTaskGetsHarder = exports.expertsOnCodeTheyKnow = exports.whoAdoptsTheToolAndWhy = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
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
    // QUIZ-830. The next lesson, the-tasks-developers-hand-over, is in QUIZ-831, so the merge of that batch adds the seeLessonId (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover the quality or security of the code that the assistant writes, or which tasks developers hand over to the tool.',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz830Lessons = [exports.whoAdoptsTheToolAndWhy, exports.expertsOnCodeTheyKnow, exports.whenTheTaskGetsHarder];
