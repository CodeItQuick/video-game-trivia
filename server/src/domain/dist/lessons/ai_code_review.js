"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz851Lessons = exports.startingFromAnAiReview = exports.settingUpTheReviewer = exports.whenASuggestionGetsUsed = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
// The lessons of Reviewing AI-Generated Code, in twelve batches (E59). The plan is
// docs/notes/2026-11-25-ai-code-review-lesson-plan.md. Each batch writes its
// lessons in its own marked section and exports its own array.
// ---- QUIZ-844: lessons 1 to 3, Generated Code Defects. ----
exports.recurringBugPatterns = {
    id: 'recurring-bug-patterns',
    area: 'ai_code_review',
    title: 'Recurring bug patterns',
    claimIds: ['ai_code_review-01', 'ai_code_review-111'],
    headings: {
        idea: 'Is Your Checklist Right for This Code?',
        show: 'What Goes Wrong in Generated Code',
        apply: 'Reviewing for the Patterns',
        close: 'Boss fight',
    },
    idea: 'Suppose that an AI assistant writes a pull request for your team, and you are the reviewer. The diff looks clean, the names are good, and the tests for the main path pass. Your review checklist was written for the bugs that people make. Is it the right checklist for this code? This lesson looks at the bugs that recur in generated code, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'Bugs in LLM-generated code fall into recurring patterns that differ from human bugs: the model misreads the prompt, misses corner cases, hallucinates objects, uses wrong attributes or leaves the generation incomplete. The row draws on Codex, CodeGen and PanGu-Coder from the 2022 era and on 2023 to 2024 models, and the categories recur across generations while their frequencies do not. Generated code commonly omits input validation and error handling: 35.2 percent of outputs were less robust than human code, in studies from 2023 to 2026 whose models the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-844. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Generated bugs against human bugs', 'Recurring patterns that differ from human bugs: a misread prompt, missed corner cases, hallucinated objects, wrong attributes and incomplete generation', 'Codex, CodeGen and PanGu-Coder (2022 era), and 2023 to 2024 models'],
                ['Generated code against human code on bad input', '35.2 percent of outputs less robust than human code, over 90 percent of those for a missing conditional check', 'Studies from 2023 to 2026, models not named'],
            ],
            claimIds: ['ai_code_review-01', 'ai_code_review-111'],
        },
    },
    // QUIZ-844. From the reader's own case (the kind of bug to look for), to the checks that generated code leaves out.
    findings: [
        {
            heading: 'Generated bugs against human bugs',
            text: 'What kind of bug do you look for in generated code? Bugs in LLM-generated code fall into recurring patterns that differ from human bugs. The model misreads the prompt, misses corner cases, hallucinates objects, uses wrong attributes or leaves the generation incomplete. The row draws on Codex, CodeGen and PanGu-Coder from the 2022 era, three closed and six open models from 2023 to 2024, and six 2023 to 2024 models on HumanEval. The categories recur across these generations, but their frequencies do not.',
            claimId: 'ai_code_review-01',
            check: { statement: 'In studies from 2022 to 2024, bugs in LLM-generated code matched the patterns of human bugs.', verdict: 'False' },
            badge: 'Models from 2022 to 2024, categories recur',
        },
        {
            heading: 'Generated code against human code on bad input',
            text: 'What does generated code do when the input is bad or a call fails? Generated code commonly omits input validation and error handling. In the row, 35.2 percent of outputs were less robust than human code, and a missing conditional check accounted for over 90 percent of those. Exception handling was often incomplete, wrong or a catch-all. The row draws on four code models on CoderEval in 2025, 86,726 failing samples from seven models in four languages in 2026, and 3,079 Java tasks in 2023, and it does not name the models.',
            claimId: 'ai_code_review-111',
            check: { statement: 'In the row, 35.2 percent of generated outputs were less robust than human code.', verdict: 'True' },
            badge: 'Studies from 2023 to 2026, models not named',
            aside: {
                heading: 'Robustness, not vulnerabilities',
                text: 'The outcome in this row is robustness, not a count of vulnerabilities. The security ledger grades the vulnerability outcome. This lesson states no finding on it.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Generated code against human code, in studies from 2023 to 2026: how many percent of the generated outputs were less robust?',
                min: 0, max: 100, low: 35.2, high: 35.2, unit: '%', claimId: 'ai_code_review-111',
                reveal: '35.2 percent of the outputs were less robust than human code. The row does not name the models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'An AI assistant wrote a pull request, and you review it. Your plan is to use the checklist that your team wrote for human bugs. The tests for the main path pass, so you plan to skip the input checks and the error paths. What do you do?',
        hook: true,
        options: [
            {
                text: 'Review the generated code with the checklist for human bugs, because a bug is a bug.',
                claimId: 'ai_code_review-01',
                feedback: 'The finding "Generated bugs against human bugs" rules this out.',
            },
            {
                text: 'Skip the input checks and the error paths, because the main path passes its tests.',
                claimId: 'ai_code_review-111',
                feedback: 'The finding "Generated code against human code on bad input" rules this out.',
            },
            {
                text: 'Add the recurring patterns of generated code to the checklist, and read each input check and error path.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover vulnerabilities in generated code, which the security ledger grades, or how many defects a team ships per line.',
        seeLessonId: 'invented-and-misused-apis',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.inventedAndMisusedApis = {
    id: 'invented-and-misused-apis',
    area: 'ai_code_review',
    title: 'Invented and misused APIs',
    claimIds: ['ai_code_review-02', 'ai_code_review-112', 'ai_code_review-04'],
    headings: {
        idea: 'Do You Look the Method Up?',
        show: 'Three Ways a Call Goes Wrong',
        apply: 'Checking the Calls',
        close: 'Boss fight',
    },
    idea: 'Suppose that a generated change calls a method that you do not know. The call reads well, the name fits, and the code around it looks like the code in a hundred tutorials. You can look the method up, or you can trust it and move on. This lesson looks at invented and misused APIs in generated code, in studies from 2022 to 2025.',
    show: {
        illustrative: false,
        alt: 'LLMs invent objects, APIs and facts that conflict with the project or the real library, an error class of its own beside logic errors, in studies of 2023 to 2025 models such as StarCoder-7B and Qwen2.5-Coder-7B. 62 percent of GPT-4 answers to real Stack Overflow questions on 18 Java APIs misused the API, in ways that leak resources or crash, with GPT-4 and other 2023 models. Codex produced known single-statement Java bugs verbatim about twice as often as the known correct statement, with Codex and similar 2022 models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-844. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Invented APIs against logic errors', 'Invented objects, APIs and facts that conflict with the project or the library, an error class of its own', 'Several 2023 to 2024 models, and StarCoder-7B, Qwen2.5-Coder-7B and Copilot (2024 to 2025)'],
                ['A real API against a misused one', '62 percent of GPT-4 answers on 18 Java APIs misused the API, in ways that leak resources or crash', 'GPT-4 and other 2023 models'],
                ['A familiar wrong line against the correct one', 'Known one-line bugs reproduced verbatim about twice as often as the correct statement', 'Codex and similar 2022 models, Java one-line bugs'],
            ],
            claimIds: ['ai_code_review-02', 'ai_code_review-112', 'ai_code_review-04'],
        },
    },
    // QUIZ-844. From the reader's own case (does the method exist), to a real API used wrong, to a familiar wrong line.
    findings: [
        {
            heading: 'Invented APIs against logic errors',
            text: 'Does the method that the code calls exist at all? LLMs hallucinate in code: they invent objects, APIs and facts that conflict with the project or the real library. This is an error class of its own, beside logic errors. The row draws on a taxonomy across several 2023 to 2024 models that it does not name, and on 6,701 annotated API misuses on StarCoder-7B, Qwen2.5-Coder-7B and the Copilot product from 2024 to 2025. It also draws on an earlier study of the hallucinated-object pattern.',
            claimId: 'ai_code_review-02',
            check: { statement: 'In studies from 2023 to 2025, invented APIs were one kind of logic error.', verdict: 'False' },
            badge: 'Several models, 2023 to 2025',
        },
        {
            heading: 'A real API against a misused one',
            text: 'If the API is real, is the call right? API misuse is common in generated code. 62 percent of GPT-4 answers to real Stack Overflow questions on 18 Java APIs misused the API, in ways that leak resources or crash. The row draws on GPT-4 and other 2023 models on 1,208 questions, and on 6,701 annotated misuses on three 2024 to 2025 models. This error is different from an invented API: the API exists, and the call uses it wrong.',
            claimId: 'ai_code_review-112',
            check: { statement: 'In 2023, 62 percent of GPT-4 answers on 18 Java APIs misused the API.', verdict: 'True' },
            badge: 'GPT-4 and other 2023 models',
        },
        {
            heading: 'A familiar wrong line against the correct one',
            text: 'What about a line that looks like code that you saw many times before? Codex produced known single-statement bugs verbatim about twice as often as the known correct statement. The test used Codex and similar 2022 models on the ManySStuBs4J corpus of Java one-line bugs. It shows that a model can reproduce a familiar wrong line. It gives no rate for current tools.',
            claimId: 'ai_code_review-04',
            check: { statement: 'In 2022, Codex produced known one-line Java bugs more often than the correct statement.', verdict: 'True' },
            badge: 'Codex and similar 2022 models, Java',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'GPT-4 answers to real Stack Overflow questions on 18 Java APIs, in 2023: how many percent misused the API?',
                min: 0, max: 100, low: 62, high: 62, unit: '%', claimId: 'ai_code_review-112',
                reveal: '62 percent misused the API, in ways that leak resources or crash.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A generated change calls three APIs. One method is new to you, one call uses a Java API that you know, and one line looks like code from a hundred tutorials. You have time to look up only what looks wrong. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the unknown method, because a model calls only methods that exist.',
                claimId: 'ai_code_review-02',
                feedback: 'The finding "Invented APIs against logic errors" rules this out.',
            },
            {
                text: 'Pass the call to the known Java API, because the API itself is real.',
                claimId: 'ai_code_review-112',
                feedback: 'The finding "A real API against a misused one" rules this out.',
            },
            {
                text: 'Pass the familiar line, because a line that you saw many times is correct.',
                claimId: 'ai_code_review-04',
                feedback: 'The finding "A familiar wrong line against the correct one" rules this out.',
            },
            {
                text: 'Look up each called API in the project and its documentation, and read familiar lines as closely as new ones.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how often a model invents a package or an API, which How LLMs Work teaches, or the security outcome of an API misuse.',
        seeLessonId: 'wrong-answers-that-run',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.wrongAnswersThatRun = {
    id: 'wrong-answers-that-run',
    area: 'ai_code_review',
    title: 'Wrong answers that run',
    claimIds: ['ai_code_review-63', 'ai_code_review-03'],
    headings: {
        idea: 'Is a Green Build Half the Review?',
        show: 'How Wrong Generated Code Looks',
        apply: 'Finding the Wrong Answer',
        close: 'Boss fight',
    },
    idea: 'Suppose that a generated function compiles, the build is green, and nothing crashes on the first run. Many of us take that as half of the review done. If something is wrong, we expect a typo that one fix can clear. This lesson looks at how generated code goes wrong when it runs, in studies from 2023 to 2024.',
    show: {
        illustrative: false,
        alt: 'Most incorrect generated programs run and return a wrong answer rather than failing to build: of 4,066 ChatGPT programs, 1,082 gave wrong output and 177 failed to compile or crashed, with ChatGPT (GPT-3.5) in 2023 on 2,033 tasks in Java and Python. Incorrect LLM code is usually a non-trivial error spread across several lines and locations, not a one-token slip, which makes it hard to locate, for six 2023 to 2024 models on HumanEval that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-844. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Wrong output against a failed build', 'Of 4,066 programs, 1,082 gave wrong output and 177 failed to compile or crashed', 'ChatGPT (GPT-3.5), 2023, Java and Python'],
                ['A spread-out error against a one-token slip', 'Usually a non-trivial error across several lines and locations, hard to locate', 'Six 2023 to 2024 models on HumanEval, not named'],
            ],
            claimIds: ['ai_code_review-63', 'ai_code_review-03'],
        },
    },
    // QUIZ-844. From the reader's own case (will the build catch it), to where the error sits when the program runs.
    findings: [
        {
            heading: 'Wrong output against a failed build',
            text: 'Will the compiler catch the wrong program for you? Most incorrect generated programs run and return a wrong answer rather than failing to build. Of 4,066 ChatGPT programs, 1,082 gave wrong output and 177 failed to compile or crashed. The programs came from ChatGPT (GPT-3.5) in 2023, on 2,033 tasks in Java and Python.',
            claimId: 'ai_code_review-63',
            check: { statement: 'In 2023, most incorrect GPT-3.5 programs failed to compile or crashed.', verdict: 'False' },
            badge: 'ChatGPT (GPT-3.5), 2023, Java and Python',
        },
        {
            heading: 'A spread-out error against a one-token slip',
            text: 'If the program runs and the answer is wrong, where is the error? Incorrect LLM code is usually a non-trivial error spread across several lines and locations, not a one-token slip, which makes it hard to locate. The row measured six 2023 to 2024 models on HumanEval, and it does not name them. A second source adds that generated code is shorter yet more complex than canonical solutions. These are benchmark tasks, not repositories.',
            claimId: 'ai_code_review-03',
            check: { statement: 'On HumanEval in 2023 to 2024, incorrect LLM code was usually a one-token slip.', verdict: 'False' },
            badge: 'Six 2023 to 2024 models, HumanEval',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Of 4,066 ChatGPT (GPT-3.5) programs in 2023, how many gave wrong output?',
                min: 0, max: 2000, low: 1082, high: 1082, unit: ' programs', claimId: 'ai_code_review-63',
                reveal: '1,082 programs gave wrong output, on tasks in Java and Python.',
            },
            {
                question: 'Of the same 4,066 programs, how many failed to compile or crashed?',
                min: 0, max: 2000, low: 177, high: 177, unit: ' programs', claimId: 'ai_code_review-63',
                reveal: '177 programs failed to compile or crashed, in the same 2023 sample.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A generated function compiles, and the build is green. Your plan is to merge it if it runs without a crash. If a test then fails, you plan to look for the one wrong token and fix it there. What do you do?',
        hook: true,
        options: [
            {
                text: 'Merge it, because code that compiles and runs without a crash is correct.',
                claimId: 'ai_code_review-63',
                feedback: 'The finding "Wrong output against a failed build" rules this out.',
            },
            {
                text: 'If a test fails, look for the one wrong token, and fix it in one place.',
                claimId: 'ai_code_review-03',
                feedback: 'The finding "A spread-out error against a one-token slip" rules this out.',
            },
            {
                text: 'Check the output against known answers before the merge, and read the whole function when a result is wrong.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how generated tests check such code, or the defect profile of generated code as a whole.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz844Lessons = [exports.recurringBugPatterns, exports.inventedAndMisusedApis, exports.wrongAnswersThatRun];
// ---- QUIZ-851: lessons 22 to 24, Trust & Acceptance and AI Reviewers. ----
exports.whenASuggestionGetsUsed = {
    id: 'when-a-suggestion-gets-used',
    area: 'ai_code_review',
    title: 'When a suggestion gets used',
    claimIds: ['ai_code_review-25', 'ai_code_review-84', 'ai_code_review-83'],
    headings: {
        idea: 'How Much of What It Shows Do You Use?',
        show: 'What Decides the Use of a Suggestion',
        apply: 'Reading the Use of Suggestions',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team turns on an inline AI assistant, and a manager asks how much of its code the team uses. The tool logs every suggestion that it shows. It can also pop up a suggestion at any moment, and it can attach a comment that explains the code. So how much of what it shows gets used, and what decides it? This lesson looks at when a suggestion gets used, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Most inline AI suggestions go unused: over 75 percent of the suggestions that a developer looks at are discarded, in eye tracking on 33 developers in 2025 to 2026. When a suggestion arrives decides whether it is used: proactive suggestions at workflow boundaries drew 52 percent engagement, and mid-task ones were dismissed 62 percent of the time, in a 2026 production IDE study and 2023 Copilot telemetry. AI-generated comments attached to a code suggestion raise how much of the code programmers adopt, whatever their expertise, in one 2025 study of 173 programmers on JavaScript tasks. The rows do not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sample and years'],
            // QUIZ-851. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Suggestions used against suggestions discarded', 'Over 75 percent of the inline suggestions that a developer looks at are discarded', 'Eye tracking on 33 developers, 2025 to 2026, models not named'],
                ['Workflow boundaries against the middle of a task', '52 percent engagement at workflow boundaries, and 62 percent of mid-task suggestions dismissed', '15 developers in a production IDE in 2026, and Copilot telemetry in 2023, models not named'],
                ['A suggestion with comments against one without', 'Comments raise how much of the code programmers adopt, whatever their expertise', 'One 2025 study, 173 programmers, JavaScript, model not named'],
            ],
            claimIds: ['ai_code_review-25', 'ai_code_review-84', 'ai_code_review-83'],
        },
    },
    // QUIZ-851. From the reader's own case (how much of what it shows gets used), to when a suggestion arrives, to what a comment on it changes.
    findings: [
        {
            heading: 'Suggestions used against suggestions discarded',
            text: 'How many of the suggestions that you look at do you use? Most inline AI suggestions go unused: over 75 percent of the suggestions that a developer looks at are discarded. The figure comes from eye tracking on 33 developers in 2025 to 2026. A survey of 410 developers adds that initial suggestions are not accepted at a high rate. The row does not name the tools or the models.',
            claimId: 'ai_code_review-25',
            check: { statement: 'In eye tracking from 2025 to 2026, developers used most of the inline AI suggestions that they looked at.', verdict: 'False' },
            badge: '33 developers, 2025 to 2026, models not named',
        },
        {
            heading: 'Workflow boundaries against the middle of a task',
            text: 'Does the moment that a suggestion arrives change whether you use it? When a suggestion arrives decides whether it is used. Proactive suggestions at workflow boundaries drew 52 percent engagement, and mid-task ones were dismissed 62 percent of the time. The row adds that hiding suggestions likely to be rejected saves verification time. It draws on 229 proactive interventions for 15 developers in a production IDE in 2026, and on Copilot telemetry from 535 programmers in 2023, and it does not name the models.',
            claimId: 'ai_code_review-84',
            check: { statement: 'In the row from a 2026 IDE study and 2023 Copilot telemetry, 62 percent of mid-task suggestions were dismissed.', verdict: 'True' },
            badge: '2026 IDE, 2023 Copilot, models not named',
        },
        {
            heading: 'A suggestion with comments against one without',
            text: 'Does a comment on a suggestion change how much of it you take? AI-generated comments attached to a code suggestion raise how much of the code programmers adopt, whatever their expertise. One study found this with 173 programmers on function-level JavaScript tasks in 2025. It measured adoption by code similarity, so it counts how much code was taken, not whether that code was right. The row does not name the model.',
            claimId: 'ai_code_review-83',
            check: { statement: 'In one 2025 study of 173 programmers, comments on a suggestion raised adoption only for novices.', verdict: 'False' },
            badge: 'One 2025 JavaScript study, model not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Inline AI suggestions that a developer looked at, in eye tracking on 33 developers in 2025 to 2026: over how many percent were discarded?',
                min: 0, max: 100, low: 75, high: 75, unit: '%', claimId: 'ai_code_review-25',
                reveal: 'Over 75 percent of the suggestions were discarded. The row does not name the models.',
            },
            {
                question: 'Proactive suggestions at workflow boundaries, in a row from a 2026 IDE study and 2023 Copilot telemetry: how many percent drew engagement?',
                min: 0, max: 100, low: 52, high: 52, unit: '%', claimId: 'ai_code_review-84',
                reveal: '52 percent of the suggestions at workflow boundaries drew engagement.',
            },
            {
                question: 'Proactive suggestions in the middle of a task, in the same row: how many percent were dismissed?',
                min: 0, max: 100, low: 62, high: 62, unit: '%', claimId: 'ai_code_review-84',
                reveal: '62 percent of the mid-task suggestions were dismissed.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team turns on an inline AI assistant. Your plan is to report each suggestion that it shows as help that the team used. You also plan to let it pop up suggestions in the middle of a task, and you expect its code comments to sway only the juniors. What do you do?',
        hook: true,
        options: [
            {
                text: 'Report each suggestion that the tool shows as code that the team used.',
                claimId: 'ai_code_review-25',
                feedback: 'The finding "Suggestions used against suggestions discarded" rules this out.',
            },
            {
                text: 'Let the tool pop up suggestions in the middle of a task, as soon as each one is ready.',
                claimId: 'ai_code_review-84',
                feedback: 'The finding "Workflow boundaries against the middle of a task" rules this out.',
            },
            {
                text: 'Expect the comments on a suggestion to sway only the juniors of the team.',
                claimId: 'ai_code_review-83',
                feedback: 'The finding "A suggestion with comments against one without" rules this out.',
            },
            {
                text: 'Count the suggestions that the team keeps, show suggestions at the breaks between tasks, and read a commented suggestion as closely as any other.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover trust in the assistant while you write code, which the AI-Assisted Workflow lessons teach, or the time that AI tools save.',
        seeLessonId: 'setting-up-the-reviewer',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.settingUpTheReviewer = {
    id: 'setting-up-the-reviewer',
    area: 'ai_code_review',
    title: 'Setting up the reviewer',
    claimIds: ['ai_code_review-38', 'ai_code_review-81', 'ai_code_review-85'],
    headings: {
        idea: 'Who Checks, and What Do They See First?',
        show: 'How the Set-Up Moved the Check',
        apply: 'Setting Up the Check',
        close: 'Boss fight',
    },
    idea: 'Suppose that you set up the step where your team checks the output of an AI. You choose who reviews, what the reviewer sees first, and how a new reviewer learns the tool. Each choice sounds like a detail of process. This lesson looks at three rows from 2021 to 2025 on how such a check is set up. All three measured non-code tasks, so they speak to the set-up of a review, not to code.',
    show: {
        illustrative: false,
        alt: 'Three cards. Reviewers who are skeptical of AI catch its errors more reliably, and requiring a correction for each flagged error made people accept more incorrect suggestions, with 2,784 participants on a 2025 annotation task, not code. Making people commit to their own judgment before they see the AI answer reduces overreliance more than an explanation does, and people rate those designs least favorably, on non-code decision tasks in 2021 and 2025. Showing people an AI\'s weaknesses early, by having them debug it first, lowered their reliance across the board instead of calibrating it, in one 2024 study of 234 participants on a non-code prediction task. The rows do not name the models.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card names a result and two sides. Which side does the study row name?',
            bins: ['The first side', 'The second side'],
            // QUIZ-851. The recap after the findings, one card for each finding, in their order. The -38 card takes its first clause (QUIZ-758-1). The -81 card takes the form "B, against A", so each bin gets a card (QUIZ-771-2).
            cards: [
                { label: 'Caught the AI\'s errors more reliably: skeptical reviewers, against less skeptical ones', bin: 0, result: 'Skeptical reviewers caught AI errors more reliably, with 2,784 participants on a 2025 annotation task, not code.' },
                { label: 'Cut overreliance more: an explanation, against a commitment to your own judgment first', bin: 1, result: 'A commitment to one\'s own judgment first cut overreliance more than an explanation, on non-code decision tasks in 2021 and 2025.' },
                { label: 'What debugging the AI first did to reliance: calibrated it, against lowered it across the board', bin: 1, result: 'Debugging the AI first lowered reliance across the board instead of calibrating it, in one 2024 study of 234 participants on a non-code prediction task.' },
            ],
        },
    },
    // QUIZ-851. From the reader's own case (who checks), to what the reviewer sees first, to how a new reviewer learns the tool.
    findings: [
        {
            heading: 'Skeptical reviewers, and a correction for each flag',
            text: 'Who should check the AI output? Reviewers who are skeptical of AI catch its errors more reliably. The same row finds that requiring a correction for each flagged error made people accept more incorrect suggestions. The study had 2,784 participants on an annotation task, not code, in 2025. It speaks to who reviews and how the review is set up, and the row does not name the model.',
            claimId: 'ai_code_review-38',
            check: { statement: 'On a 2025 annotation task, requiring a correction for each flagged error cut incorrect acceptances.', verdict: 'False' },
            badge: '2,784 people, 2025 annotation task, model not named',
        },
        {
            heading: 'Your own judgment first against an explanation',
            text: 'What should a reviewer see first? Making people commit to their own judgment before they see the AI answer reduces overreliance more than an explanation does. People rate those designs least favorably. The row draws on non-code decision tasks: 199 participants in 2021, and two studies of 264 and 210 participants in 2025. It speaks to how a review is set up, not to code specifically, and it does not name the models.',
            claimId: 'ai_code_review-81',
            check: { statement: 'On decision tasks in 2021 and 2025, people rated the commit-first designs most favorably.', verdict: 'False' },
            badge: 'Non-code tasks, 2021 and 2025, models not named',
        },
        {
            heading: 'Debugging the AI first against calibrated reliance',
            text: 'Can you teach reviewers when to trust the AI by showing its weak spots first? Showing people an AI\'s weaknesses early, by having them debug it first, lowered their reliance across the board instead of calibrating it. One study found this with 234 participants on a non-code prediction task in 2024, and the row does not name the model. In that study, reliance dropped across the board. It did not become sharper about when to trust the AI.',
            claimId: 'ai_code_review-85',
            check: { statement: 'In one 2024 prediction study, debugging the AI first calibrated reliance on it.', verdict: 'False' },
            badge: 'One 2024 non-code study, model not named',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'You set up the check of AI output for your team. Your plan is to put the people who trust the AI most on the check, and to show each reviewer the AI answer and its explanation first. New reviewers will debug the AI first, so that they learn when to trust it. What do you do?',
        hook: true,
        options: [
            {
                text: 'Put the people who trust the AI most on the check, because they know it best.',
                claimId: 'ai_code_review-38',
                feedback: 'The finding "Skeptical reviewers, and a correction for each flag" rules this out.',
            },
            {
                text: 'Show the AI answer and its explanation first, because an explanation cuts overreliance best.',
                claimId: 'ai_code_review-81',
                feedback: 'The finding "Your own judgment first against an explanation" rules this out.',
            },
            {
                text: 'Have new reviewers debug the AI first, so that they learn when to trust it.',
                claimId: 'ai_code_review-85',
                feedback: 'The finding "Debugging the AI first against calibrated reliance" rules this out.',
            },
            {
                text: 'Put skeptical reviewers on the check, and ask each one to record a judgment before the AI answer, even if the team likes that design less.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe, and the three rows measured non-code tasks.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a study of code review itself, because its three rows measured non-code tasks, or the security outcome of a review.',
        seeLessonId: 'starting-from-an-ai-review',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.startingFromAnAiReview = {
    id: 'starting-from-an-ai-review',
    area: 'ai_code_review',
    title: 'Starting from an AI review',
    claimIds: ['ai_code_review-15', 'ai_code_review-61', 'ai_code_review-27', 'ai_code_review-45'],
    headings: {
        idea: 'Does the AI Review Save You a Read?',
        show: 'What an AI Review Changed',
        apply: 'Placing the AI Review',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team adds an AI reviewer, and it posts its review before any person opens the pull request. The pitch is that it saves the human reviewer a first read. Its comments get resolved, and the dashboard looks good. Does the review get better, and does it get faster? This lesson looks at what happens when a review starts from an AI review, in studies from 2024 to 2025.',
    show: {
        illustrative: false,
        alt: 'Starting from an LLM review anchors human reviewers on the flagged locations: they found more low-severity issues, no more high-severity ones, saved no time and gained no confidence, with 29 professional developers and a 2024 LLM reviewer. Showing AI-suggested fixes to reviewers slowed reviews by over 5 percent in a randomized safety trial at Meta in 2025 with fine-tuned Llama models, and showing them only to authors removed the slowdown. In one industrial deployment, 73.8 percent of LLM review comments were resolved, yet the average pull request closure time rose from 5 hours 52 minutes to 8 hours 20 minutes, at one company with a 2024 tool built on Qodo PR Agent.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sample and years'],
            // QUIZ-851. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A review that starts from the AI against one that does not', 'Anchored on the flagged locations: more low-severity issues, no more high-severity ones, no time saved, no confidence gained', '29 professional developers, a 2024 LLM reviewer'],
                ['AI fixes shown to reviewers against shown to authors', 'Reviews over 5 percent slower when reviewers saw the fixes, and no slowdown when only authors saw them', 'One randomized trial at Meta, 2025, fine-tuned Llama models'],
                ['Resolved comments against closure time', '73.8 percent of comments resolved, and closure time up from 5 hours 52 minutes to 8 hours 20 minutes', '4,335 pull requests at one company, a 2024 tool built on Qodo PR Agent, model not named'],
            ],
            claimIds: ['ai_code_review-15', 'ai_code_review-61', 'ai_code_review-27'],
        },
    },
    // QUIZ-851. From the reader's own case (the reviewer who opens the AI review first), to who sees the AI fixes, to what a resolved comment says about speed.
    findings: [
        {
            heading: 'A review that starts from the AI against one that does not',
            text: 'What changes when a reviewer opens the AI review first? Starting from an LLM review anchors human reviewers on the flagged locations. They found more low-severity issues and no more high-severity ones, and they saved no time and gained no confidence. A controlled experiment found this with 29 professional developers, over 50 hours of recorded reviews and a 2024 LLM reviewer. The row found no study of an agent-era reviewer that reads the whole repository, so the finding stands for 2024 LLM reviewers.',
            claimId: 'ai_code_review-15',
            check: { statement: 'With a 2024 LLM reviewer, 29 developers who started from its review found more high-severity issues.', verdict: 'False' },
            badge: '29 professional developers, a 2024 LLM reviewer',
            withMyth: true,
        },
        {
            heading: 'AI fixes shown to reviewers against shown to authors',
            text: 'Who should see the fixes that the AI suggests? Showing AI-suggested fixes to reviewers slowed reviews by over 5 percent in a randomized safety trial, and showing them only to authors removed the slowdown. This was one randomized trial at Meta in 2025, with fine-tuned Llama models. Who sees the AI output decides its cost.',
            claimId: 'ai_code_review-61',
            check: { statement: 'In a 2025 Meta trial, showing AI fixes only to authors still slowed reviews.', verdict: 'False' },
            badge: 'One 2025 Meta trial, fine-tuned Llama models',
        },
        {
            heading: 'Resolved comments against closure time',
            text: 'If the team resolves most AI comments, do pull requests close faster? In one industrial deployment, 73.8 percent of LLM review comments were resolved. Yet the average pull request closure time rose from 5 hours 52 minutes to 8 hours 20 minutes. The deployment covered 4,335 pull requests in three projects at one company, with a 2024 tool built on Qodo PR Agent, and the row does not name the model. The trend varied by project.',
            claimId: 'ai_code_review-27',
            check: { statement: 'At one company, with a 2024 tool, pull requests closed faster after the LLM reviewer was deployed.', verdict: 'False' },
            badge: 'One company, 2024 Qodo-based tool, model not named',
        },
    ],
    myth: {
        claimId: 'ai_code_review-45',
        heading: 'The myth of the AI reviewer that raises quality',
        text: 'The belief goes like this: an AI code reviewer raises review quality. We searched the research for this belief and found it contradicted. Reviewers found no more high-severity issues, faster agent-era reviews did not improve quality, and agent-only review carried mostly low-signal comments.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A 2025 randomized trial at Meta showed AI-suggested fixes to the reviewers: by over how many percent did reviews slow?',
                min: 0, max: 50, low: 5, high: 5, unit: '%', claimId: 'ai_code_review-61',
                reveal: 'Reviews slowed by over 5 percent, with fine-tuned Llama models.',
            },
            {
                question: 'LLM review comments in one industrial deployment of a 2024 tool: how many percent were resolved?',
                min: 0, max: 100, low: 73.8, high: 73.8, unit: '%', claimId: 'ai_code_review-27',
                reveal: '73.8 percent of the comments were resolved, in 4,335 pull requests at one company.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team adds an AI reviewer that posts before any person reads the pull request. Your plan is to have reviewers start from its review, and to show its suggested fixes to the reviewers. You will report its resolved comments as proof of faster reviews. What do you do?',
        hook: true,
        options: [
            {
                text: 'Have reviewers start from the AI review, so that they find the serious issues sooner.',
                claimId: 'ai_code_review-15',
                feedback: 'The finding "A review that starts from the AI against one that does not" rules this out.',
            },
            {
                text: 'Show the AI-suggested fixes to the reviewers, because more context costs nothing.',
                claimId: 'ai_code_review-61',
                feedback: 'The finding "AI fixes shown to reviewers against shown to authors" rules this out.',
            },
            {
                text: 'Report a high share of resolved AI comments as proof that pull requests close faster.',
                claimId: 'ai_code_review-27',
                feedback: 'The finding "Resolved comments against closure time" rules this out.',
            },
            {
                text: 'Have reviewers form their own view before they read the AI review, show the AI fixes to the authors, and track closure time beside resolved comments.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not settle whether an AI reviewer shortens review in general, because the studies point both ways, and it does not cover AI reviewers that read the whole repository or the vulnerability outcome of a review.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz851Lessons = [exports.whenASuggestionGetsUsed, exports.settingUpTheReviewer, exports.startingFromAnAiReview];
