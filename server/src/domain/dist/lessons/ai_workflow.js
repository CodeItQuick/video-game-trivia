"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz833Lessons = exports.howTheAssistantIsUsed = exports.theAssistantLearnersLikeBest = exports.whatStudentsKeepAfterwards = exports.quiz828Lessons = exports.fromTaskGainsToShippedWork = exports.whatDevelopersThinkTheyGained = exports.theSizeOfTheSpeedGain = void 0;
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
    // QUIZ-833. The next lesson, structure-around-the-tool, is in QUIZ-834, so the merge of that batch adds the seeLessonId (QUIZ-753-3).
    bossFight: {
        notCovered: 'This lesson does not cover the structure that a course builds around the tool, or the wording of prompts.',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz833Lessons = [exports.whatStudentsKeepAfterwards, exports.theAssistantLearnersLikeBest, exports.howTheAssistantIsUsed];
