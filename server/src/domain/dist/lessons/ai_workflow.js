"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz837Lessons = exports.theVerificationLoad = exports.whereTheTimeGoes = exports.newcomersJuniorsAndAgents = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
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
    // QUIZ-837. The next lesson, what-adds-to-the-load, is in QUIZ-838, so the merge of that batch adds the seeLessonId (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover the review of AI output as a review task, or what else adds to the verification load.',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz837Lessons = [exports.newcomersJuniorsAndAgents, exports.whereTheTimeGoes, exports.theVerificationLoad];
