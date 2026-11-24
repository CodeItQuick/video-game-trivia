"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz835Lessons = exports.explanationsThatDoMore = exports.aiExplanationsAsOnboarding = exports.fastWorkInCodeYouDoNotKnow = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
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
    // QUIZ-835. The next lesson, tools-for-a-new-codebase, is in QUIZ-836, so the merge of that batch adds the seeLessonId (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover the other tools for a new codebase, or where novices look when they read code with AI help.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz835Lessons = [exports.fastWorkInCodeYouDoNotKnow, exports.aiExplanationsAsOnboarding, exports.explanationsThatDoMore];
