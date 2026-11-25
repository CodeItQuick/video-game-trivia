"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz852Lessons = exports.falseAlarmsAndFilters = exports.aiReviewersOnRealPullRequests = exports.modelsJudgingCode = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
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
// ---- QUIZ-852: lessons 25 to 27, AI Reviewers. ----
exports.modelsJudgingCode = {
    id: 'models-judging-code',
    area: 'ai_code_review',
    title: 'Models judging code',
    claimIds: ['ai_code_review-110', 'ai_code_review-13', 'ai_code_review-48'],
    headings: {
        idea: 'Can a Model Grade the Code?',
        show: 'Which Side Did Better',
        apply: 'Setting Up a Model as Judge',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model writes a change, and you want a second model to say whether the change is correct before a person looks at it. That sounds like a cheap first pass. You give the judge the diff, you ask it to explain each defect and propose a fix, and you pick a judge from another model family to be safe. How far can you trust its verdict? This lesson looks at models that judge code, in studies from 2025 to 2026.',
    show: {
        illustrative: false,
        alt: 'Three cards. LLM reviewers judged generated code correct only about two times in three, and worse without the problem description: GPT-4o at 68.5 and Gemini 2.0 Flash at 63.9 percent on 492 generated code blocks in 2025. LLMs often misclassified correct code as defective, and prompts that require an explanation and a fix raised the misjudgment rate, for several 2025 models in one study. A reviewer from another model family was not significantly better than the same model in a fresh session, with three 2026 reviewer models.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of one row. Which side did better?',
            bins: ['The first one did better', 'The second one did better', 'Not significantly better'],
            // QUIZ-852. The recap after the findings, one card for each finding, in their order. The -110 card takes the form "B, against A" so that each bin gets a card (QUIZ-771-2). The -48 card takes its first clause (QUIZ-758-1).
            cards: [
                { label: 'Judging generated code: without the problem description, against with it', bin: 1, result: 'The judges did worse without the problem description. GPT-4o was at 68.5 and Gemini 2.0 Flash at 63.9 percent on 492 code blocks in 2025.' },
                { label: 'Judging correct code: a plain prompt, against a prompt that asks for an explanation and a fix', bin: 0, result: 'The prompt that asks for an explanation and a fix raised the misjudgment rate, for several 2025 models in one study.' },
                { label: 'Reviewing generated code: a reviewer from another model family, against the same model in a fresh session', bin: 2, result: 'The other family was not significantly better, in 900 review sessions with three 2026 reviewer models.' },
            ],
        },
    },
    // QUIZ-852. From the reader's own case (can a model grade the code at all), to what the prompt does to the verdict, to the choice of the reviewer model.
    findings: [
        {
            heading: 'A model verdict on generated code, with and without the problem description',
            text: 'How often does a model judge generated code correctly? LLM reviewers judge whether generated code is correct only about two times in three, and they do worse without the problem description. On 492 generated code blocks in 2025, GPT-4o was at 68.5 percent and Gemini 2.0 Flash at 63.9 percent. A second source in the row found that ChatGPT struggled to comment as a human reviewer would.',
            claimId: 'ai_code_review-110',
            check: { statement: 'In a 2025 study, GPT-4o judged the correctness of generated code at 68.5 percent.', verdict: 'True' },
            badge: 'GPT-4o and Gemini 2.0 Flash, 2025',
        },
        {
            heading: 'A plain prompt against a prompt for an explanation and a fix',
            text: 'Does a more demanding prompt make the judge more careful? LLMs asked whether code meets a natural-language requirement often misclassify correct code as defective. Prompts that require an explanation and a fix raise the misjudgment rate. The row is one study on widely used benchmarks with several 2025 models, and it does not name the models.',
            claimId: 'ai_code_review-13',
            check: { statement: 'In one study of several 2025 models, asking for an explanation and a fix lowered the misjudgment rate.', verdict: 'False' },
            badge: 'Several 2025 models, one study',
        },
        {
            heading: 'A reviewer from another model family against the same model in a fresh session',
            text: 'Does a judge from another model family catch more? A second model that reviews generated code helps only in some pairings. A reviewer from another model family was not significantly better than the same model in a fresh session, and a weaker reviewer lowered the pass rate of a stronger model. The row draws on 900 review sessions with three 2026 reviewer models from two developers, and on Claude and Codex on 116 LiveCodeBench tasks in 2026. The studies do not separate the strength of the reviewer from its model family.',
            claimId: 'ai_code_review-48',
            check: { statement: 'In 2026 studies, a reviewer from another model family was significantly better than a fresh same-model session.', verdict: 'False' },
            badge: 'Three 2026 reviewer models, Claude and Codex',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team plans a model judge for generated changes. The judge gets only the diff, and the prompt asks it to explain each defect and write a fix. The team picks a judge from another model family, because a different family must catch more. What do you do?',
        hook: true,
        options: [
            {
                text: 'Give the judge only the diff, because the code alone shows whether it is correct.',
                claimId: 'ai_code_review-110',
                feedback: 'The finding "A model verdict on generated code, with and without the problem description" rules this out.',
            },
            {
                text: 'Ask the judge to explain each defect and write a fix, so that its verdict is more careful.',
                claimId: 'ai_code_review-13',
                feedback: 'The finding "A plain prompt against a prompt for an explanation and a fix" rules this out.',
            },
            {
                text: 'Pick a judge from another model family, because a different family catches more.',
                claimId: 'ai_code_review-48',
                feedback: 'The finding "A reviewer from another model family against the same model in a fresh session" rules this out.',
            },
            {
                text: 'Give the judge the problem description, treat its verdict as one signal that a person checks, and test a reviewer pairing on your own code before you rely on it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a second model from another family catches what the first model missed, which the evidence leaves contested.',
        seeLessonId: 'ai-reviewers-on-real-pull-requests',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aiReviewersOnRealPullRequests = {
    id: 'ai-reviewers-on-real-pull-requests',
    area: 'ai_code_review',
    title: 'AI reviewers on real pull requests',
    claimIds: ['ai_code_review-114', 'ai_code_review-115'],
    headings: {
        idea: 'Can the Bot Take the First Review?',
        show: 'What AI Reviewers Find on Real Changes',
        apply: 'Using an AI Reviewer',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team adds an AI reviewer to every pull request. The vendor page shows a high score on a review benchmark, and the bot comments within a minute. Some of us start to merge when the bot is quiet, even on a large change. Is a quiet bot a clean change? This lesson looks at AI reviewers on real pull requests, in studies from 2025 to 2026.',
    show: {
        illustrative: false,
        alt: 'AI reviewers found a minority of the issues that human reviewers flag: eight frontier models found 15 to 31 percent on 350 annotated real pull requests in 2026, and more repository context made them worse. AI review quality collapsed as the diff grew: F1 fell from 0.657 on diffs under 10 lines to 0.043 on diffs over 150, and the best model scored 0.847 on injected bugs against 0.066 on real ones, for five 2026 models including Claude Sonnet 4.6 and GPT-5.4 mini, in one study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-852. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['AI reviewers against human reviewers', 'Found 15 to 31 percent of the issues that human reviewers flag, and more repository context made them worse', 'Eight frontier models on 350 pull requests (2026), models not named'],
                ['Small diffs against large ones, injected bugs against real ones', 'F1 fell from 0.657 under 10 lines to 0.043 over 150 lines, and 0.847 on injected bugs against 0.066 on real ones', 'Five 2026 models including Claude Sonnet 4.6 and GPT-5.4 mini, one study'],
            ],
            claimIds: ['ai_code_review-114', 'ai_code_review-115'],
        },
    },
    // QUIZ-852. From the reader's own case (what share of the issues the bot finds), to where its quality falls, and why a benchmark score overstates it.
    findings: [
        {
            heading: 'AI reviewers against human reviewers on real pull requests',
            text: 'How much of what a human reviewer flags does an AI reviewer find? AI reviewers find a minority of the issues that human reviewers flag. Eight frontier models found 15 to 31 percent on 350 annotated real pull requests in 2026, and more repository context made them worse. A second study of 1,000 verified pull requests in 2025 found that mainstream review tools and LLMs underperformed. The row does not name the models.',
            claimId: 'ai_code_review-114',
            check: { statement: 'In 2026, eight frontier models found most of the issues that human reviewers flagged.', verdict: 'False' },
            badge: 'Eight frontier models, 2026, not named',
        },
        {
            heading: 'Small diffs against large diffs, and injected bugs against real ones',
            text: 'Does the AI review hold up on a large change? AI review quality collapses as the diff grows. F1 fell from 0.657 on diffs under 10 lines to 0.043 on diffs over 150 lines. Synthetic bugs overstate the quality, and the best model scored 0.847 on injected bugs against 0.066 on real ones. The row is one study of five 2026 models, including Claude Sonnet 4.6 and GPT-5.4 mini, on 150 samples, and a third-party benchmark confirmed it.',
            claimId: 'ai_code_review-115',
            check: { statement: 'In one 2026 study, AI review F1 fell to 0.043 on diffs over 150 lines.', verdict: 'True' },
            badge: 'Five 2026 models, one study',
            aside: {
                heading: 'Performance bugs',
                text: 'The same study found that recall on performance bugs was near zero. That figure is for the five 2026 models of the study. The lesson on code that passes and runs slow covers how such code looks.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Eight frontier models reviewed 350 real pull requests in 2026: what percent of the issues that human reviewers flagged did they find?',
                min: 0, max: 100, low: 15, high: 31, unit: '%', claimId: 'ai_code_review-114',
                reveal: 'They found 15 to 31 percent, and the row does not name the models.',
            },
            {
                question: 'Five 2026 models reviewed diffs of different sizes in one study: what F1 did they score on diffs over 150 lines? (1 is perfect.)',
                min: 0, max: 1, low: 0.043, high: 0.043, unit: '', claimId: 'ai_code_review-115',
                reveal: 'F1 was 0.043 on diffs over 150 lines, against 0.657 on diffs under 10 lines.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team adds an AI reviewer to every pull request. The plan lets a quiet bot stand in for a human review, and it trusts the bot on large diffs because the vendor shows a high score on injected bugs. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the AI reviewer stand in for the human review, because it finds most of what a human flags.',
                claimId: 'ai_code_review-114',
                feedback: 'The finding "AI reviewers against human reviewers on real pull requests" rules this out.',
            },
            {
                text: 'Trust the AI review on a large diff, because the tool scored high on injected bugs.',
                claimId: 'ai_code_review-115',
                feedback: 'The finding "Small diffs against large diffs, and injected bugs against real ones" rules this out.',
            },
            {
                text: 'Keep the human review on every pull request, keep changes small, and read a quiet bot as no evidence that a change is clean.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the vulnerabilities that AI reviewers miss, which the security ledger grades, or how many of their reports are false alarms.',
        seeLessonId: 'false-alarms-and-filters',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.falseAlarmsAndFilters = {
    id: 'false-alarms-and-filters',
    area: 'ai_code_review',
    title: 'False alarms and filters',
    claimIds: ['ai_code_review-49', 'ai_code_review-97', 'ai_code_review-96'],
    headings: {
        idea: 'Do You Fix Every Bug the Bot Reports?',
        show: 'Raw Reports Against Filtered Ones',
        apply: 'Filtering the Reports',
        close: 'Boss fight',
    },
    idea: 'Suppose that an AI reviewer posts a list of defects on your pull request. Each report reads with confidence, and each one names a line. You can fix them all, ignore them all, or find a way to sort the real ones from the noise. Which one costs you less? This lesson looks at false alarms from AI reviewers, and at filters that teams put in front of them, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Defect reports from LLM reviewers carried many false alarms: about half of the bugs that Copilot code review raised in two professional space projects in 2026 were confirmed, and an adversarial pipeline with 2026 frontier models discarded about 80 percent of model-proposed defects. Combining an LLM with static analysis removed 94 to 98 percent of the false alarms of an enterprise analyzer at Tencent in 2026, with several 2025 models in one study. Industrial AI reviewers that filter their own comments, BitsAI-CR at ByteDance and RovoDev at Atlassian, reached about 75 percent precision, as reported by the teams that built them.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Tools, models and years'],
            // QUIZ-852. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Raw AI defect reports against confirmed bugs', 'About half of the bugs that Copilot review raised were confirmed, and a pipeline discarded about 80 percent of model-proposed defects', 'Copilot code review and 2026 frontier models'],
                ['A static analyzer alone against one with an LLM filter', 'Removed 94 to 98 percent of the false alarms, with high recall, at seconds and cents per alarm', 'Tencent, several 2025 models, one study (2026)'],
                ['Industrial reviewers that filter their own comments', 'About 75 percent precision, code changed after 38.7 percent of comments, about a third fewer human-written comments', 'BitsAI-CR (2025) and RovoDev (2026), reported by their builders'],
            ],
            claimIds: ['ai_code_review-49', 'ai_code_review-97', 'ai_code_review-96'],
        },
    },
    // QUIZ-852. From the reader's own case (raw reports from an AI reviewer), to a filter on a static analyzer, to reviewers that filter their own comments.
    findings: [
        {
            heading: 'Raw AI defect reports against confirmed bugs',
            text: 'How many of the defects that an AI reviewer reports are real? Defect reports from LLM reviewers carry many false alarms. About half of the bugs that Copilot code review raised in two professional space projects in 2026 were confirmed. An adversarial pipeline with 2026 frontier models discarded about 80 percent of the defects that the models proposed, over a 31-day campaign. A third source found that mainstream 2024 LLMs detected poorly whether an issue was present at all.',
            claimId: 'ai_code_review-49',
            check: { statement: 'In two 2026 projects, about half of the bugs that Copilot code review raised were confirmed.', verdict: 'True' },
            badge: 'Copilot review and 2026 frontier models',
        },
        {
            heading: 'A static analyzer alone against one with an LLM filter',
            text: 'Can a model sort the alarms of another tool? Combining an LLM with static analysis removed 94 to 98 percent of the false alarms of a static analyzer in industry, while it kept high recall. The cost was seconds and cents per alarm, and each false alarm had cost 10 to 20 minutes of manual inspection. The row is one study of 433 alarms from an enterprise analyzer at Tencent in 2026, with several 2025 models that it does not name.',
            claimId: 'ai_code_review-97',
            check: { statement: 'In one 2026 study at Tencent, an LLM removed 94 to 98 percent of static analyzer false alarms.', verdict: 'True' },
            badge: 'Tencent, several 2025 models, one study',
            aside: {
                heading: 'A second study of static warnings',
                text: 'The row also cites a 2024 study that inspected 9,547 static warnings with an LLM. It reports 81 percent precision and 94.6 percent recall. The row does not name the model of that study.',
            },
        },
        {
            heading: 'Industrial reviewers that filter their own comments',
            text: 'What does an AI reviewer that filters its own comments deliver? Industrial AI reviewers that filter their own comments for precision reached about 75 percent precision. Developers changed code after 38.7 percent of the comments, and the reviewers cut human-written comments by about a third. The row draws on BitsAI-CR at ByteDance in 2025 and RovoDev at Atlassian over one year in 2026, and the teams that built them reported both. The row does not name the models.',
            claimId: 'ai_code_review-96',
            check: { statement: 'Teams that built BitsAI-CR and RovoDev reported about 75 percent precision for their AI reviewers.', verdict: 'True' },
            badge: 'BitsAI-CR and RovoDev, reported by builders',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'An LLM sorted the alarms of an enterprise static analyzer at Tencent in 2026: what percent of the false alarms did it remove?',
                min: 0, max: 100, low: 94, high: 98, unit: '%', claimId: 'ai_code_review-97',
                reveal: 'It removed 94 to 98 percent of the false alarms, with several 2025 models in one study.',
            },
            {
                question: 'Industrial AI reviewers that filter their own comments, BitsAI-CR and RovoDev: after what percent of their comments did developers change the code?',
                min: 0, max: 100, low: 38.7, high: 38.7, unit: '%', claimId: 'ai_code_review-96',
                reveal: 'Developers changed code after 38.7 percent of the comments, as the teams that built the tools reported.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team gets defect reports from an AI reviewer and alarms from a static analyzer. The plan is to fix each AI report as a confirmed bug, to inspect each static alarm by hand, and to treat each comment of a filtered AI reviewer as correct. What do you do?',
        hook: true,
        options: [
            {
                text: 'Fix each defect that the AI reviewer reports, because each report is a confirmed bug.',
                claimId: 'ai_code_review-49',
                feedback: 'The finding "Raw AI defect reports against confirmed bugs" rules this out.',
            },
            {
                text: 'Inspect each static analyzer alarm by hand, because no model can sort the false ones out.',
                claimId: 'ai_code_review-97',
                feedback: 'The finding "A static analyzer alone against one with an LLM filter" rules this out.',
            },
            {
                text: 'Treat each comment of a filtered AI reviewer as correct, because the filter removes the false ones.',
                claimId: 'ai_code_review-96',
                feedback: 'The finding "Industrial reviewers that filter their own comments" rules this out.',
            },
            {
                text: 'Put a filter between the reports and the developers, and confirm each reported defect before you fix it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover which AI review comments lead developers to change the code, or the vulnerabilities that a reviewer misses, which the security ledger grades.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz852Lessons = [exports.modelsJudgingCode, exports.aiReviewersOnRealPullRequests, exports.falseAlarmsAndFilters];
