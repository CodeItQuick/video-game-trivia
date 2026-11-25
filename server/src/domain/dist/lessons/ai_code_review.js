"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz847Lessons = exports.generatedTestsThatDoNotRun = exports.coverageIsNotStrength = exports.feedbackThatFixes = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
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
// ---- QUIZ-847: lessons 10 to 12, Verification & Tests. ----
exports.feedbackThatFixes = {
    id: 'feedback-that-fixes',
    area: 'ai_code_review',
    title: 'Feedback that fixes',
    claimIds: ['ai_code_review-11', 'ai_code_review-66', 'ai_code_review-105'],
    headings: {
        idea: 'Does the Kind of Feedback Change the Fix?',
        show: 'Where the Feedback Comes From',
        apply: 'Choosing the Feedback',
        close: 'Boss fight',
    },
    idea: 'Suppose that a generated function fails, and you send it back to the model for a fix. The easy feedback is the model\'s own: ask it what went wrong, or let it write tests and repair against them. Other feedback takes more work, from an analyzer, a person or a written specification. Does the kind of feedback change the fix? This lesson looks at feedback for generated code, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Self-repair is limited by the quality of its feedback: feedback from a stronger model or an expert human unlocked gains that the model\'s own feedback did not, for GPT-3.5 and GPT-4 in 2023, and self-generated tests biased the repair on self-contained Python tasks, in a 2025 study whose models the row does not name. Feeding static-analysis findings back to GPT-4o in 2025 cut readability violations from over 80 to 11 percent and reliability warnings from over 50 to 11 percent in ten rounds. In one 2026 study of Claude Opus 4.8 on 500 real issues, a correct formal specification lifted resolution from 85 to 95 percent, while an agent that wrote its own gained nothing and only 56 percent of its specifications passed audit.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-847. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Its own feedback against feedback from outside', 'Feedback from a stronger model or an expert human unlocked gains that its own feedback did not, and self-generated tests biased the repair on self-contained Python tasks', 'GPT-3.5 and GPT-4 (2023), and a 2025 study, models not named'],
                ['Analyzer warnings before and after ten rounds of feedback', 'Readability violations from over 80 to 11 percent, and reliability warnings from over 50 to 11 percent', 'GPT-4o (2025), and open models on C code (2024)'],
                ['A correct specification against one the agent wrote', 'A correct formal specification lifted resolution from 85 to 95 percent, the agent\'s own gained nothing, and 56 percent of its own passed audit', 'Claude Opus 4.8, 2026, one study'],
            ],
            claimIds: ['ai_code_review-11', 'ai_code_review-66', 'ai_code_review-105'],
        },
    },
    // QUIZ-847. From the reader's own case (the model's own feedback), to an analyzer report, to a specification and its author.
    findings: [
        {
            heading: 'Its own feedback against feedback from outside',
            text: 'Does the model\'s own feedback fix the code as well as feedback from outside it? Self-repair is limited by the quality of its feedback. Feedback from a stronger model or an expert human unlocked gains that the model\'s own feedback did not, for GPT-3.5 and GPT-4 in 2023. Self-generated tests also bias the repair, in a 2025 study on self-contained Python tasks whose models the row does not name.',
            claimId: 'ai_code_review-11',
            check: { statement: 'In 2023, feedback from an expert human helped GPT-3.5 and GPT-4 repair code more than their own feedback.', verdict: 'True' },
            badge: 'GPT-3.5 and GPT-4, 2023, and a 2025 study',
        },
        {
            heading: 'Analyzer warnings before and after ten rounds of feedback',
            text: 'What if the feedback is a static analyzer report? Feeding static-analysis findings back to the model sharply cuts the analyzer warnings in its code. With GPT-4o on PythonSecurityEval in 2025, readability violations fell from over 80 to 11 percent, and reliability warnings fell from over 50 to 11 percent, in ten rounds. In 2024, open models also fixed much of their C code from analyzer reports.',
            claimId: 'ai_code_review-66',
            check: { statement: 'In 2025, analyzer feedback cut GPT-4o readability violations from over 80 to 11 percent in ten rounds.', verdict: 'True' },
            badge: 'GPT-4o, 2025, and open models, 2024',
            aside: {
                heading: 'Warnings, not failures',
                text: 'The outcome in this row is a count of analyzer findings, not confirmed failures. PythonSecurityEval is the name of the benchmark, and the row counts readability and reliability warnings, not vulnerabilities. The row gives no figure for whether the code then gave the right output.',
            },
        },
        {
            heading: 'A correct specification against one the agent wrote',
            text: 'What if the feedback is a specification that the code must meet? A specification is only as useful as its author. A correct formal specification lifted resolution from 85 to 95 percent, while an agent that wrote its own gained nothing. Only 56 percent of the agent\'s own specifications passed audit, and the usual failure was a specification that constrained only part of the behavior. This is one study, of Claude Opus 4.8 on 500 real issues in 2026.',
            claimId: 'ai_code_review-105',
            check: { statement: 'In one 2026 study, an agent on Claude Opus 4.8 gained nothing from formal specifications that it wrote itself.', verdict: 'True' },
            badge: 'Claude Opus 4.8, 2026, one study',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'GPT-4o code on PythonSecurityEval in 2025 started with over 80 percent readability violations. After ten rounds of analyzer feedback, how many percent were left?',
                min: 0, max: 100, low: 11, high: 11, unit: '%', claimId: 'ai_code_review-66',
                reveal: '11 percent were left after ten rounds, from over 80 percent at the start.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A generated function fails its tests, and you send it back to the model for a fix. Your plan is to ask the model what went wrong, and to let it write new tests to repair against. Your team also runs a static analyzer, and you have time to write a formal specification. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the model critique its own code and repair against tests that it writes, because it knows its code best.',
                claimId: 'ai_code_review-11',
                feedback: 'The finding "Its own feedback against feedback from outside" rules this out.',
            },
            {
                text: 'Leave the analyzer report out of the prompt, because analyzer warnings do not change what the model writes.',
                claimId: 'ai_code_review-66',
                feedback: 'The finding "Analyzer warnings before and after ten rounds of feedback" rules this out.',
            },
            {
                text: 'Let the agent write its own formal specification and repair against it, because any specification helps.',
                claimId: 'ai_code_review-105',
                feedback: 'The finding "A correct specification against one the agent wrote" rules this out.',
            },
            {
                text: 'Feed back what comes from outside the model: the analyzer report, a person\'s review, and a specification that you know is correct.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover self-correction with no outside feedback, which the lesson on asking a model to check its own code teaches, or the vulnerability outcome of generated code, which the security ledger grades.',
        seeLessonId: 'coverage-is-not-strength',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.coverageIsNotStrength = {
    id: 'coverage-is-not-strength',
    area: 'ai_code_review',
    title: 'Coverage is not strength',
    claimIds: ['ai_code_review-67', 'ai_code_review-70', 'ai_code_review-72', 'ai_code_review-68'],
    headings: {
        idea: 'Is a Green Coverage Report Enough?',
        show: 'How Strong Generated Tests Are',
        apply: 'Testing the Tests',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model writes the unit tests for a new module, and the coverage report comes back green. Most lines run under a test, so the suite looks done. You still have a review to do, and coverage is the number on the screen. How much does that number tell you? This lesson looks at the strength of generated tests, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'LLM-generated unit tests reach high coverage with much lower mutation scores: about 80 percent coverage against about 35 percent mutation score, and one suite at 100 percent coverage killed 4 percent of mutants, with several 2024 to 2026 models that the row does not name. On 3,909 real-world Python functions whose tests have not leaked into training data, tests from 12 models in 2025 were about 41 percent accurate with a 40 percent mutation score, against 91.79 percent accuracy on TestEval, in one benchmark study. Feeding surviving mutants back to the model detected up to 28 percent more faulty snippets with Codex-era and 2025 models, and engineers at Meta accepted 73 percent of mutation-guided tests in 2025.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-847. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Coverage against mutation score', 'About 80 percent coverage against about 35 percent mutation score, and one suite at 100 percent coverage killed 4 percent of mutants', 'Several 2024 to 2026 models, not named'],
                ['Benchmark functions against real-world functions', 'About 41 percent accurate with a 40 percent mutation score on real-world functions, against 91.79 percent accuracy on TestEval', '12 models, 2025, one benchmark study'],
                ['Tests with and without surviving mutants fed back', 'Up to 28 percent more faulty snippets detected, and 73 percent of mutation-guided tests accepted at Meta', 'Codex-era and 2025 models, and Meta (2025)'],
            ],
            claimIds: ['ai_code_review-67', 'ai_code_review-70', 'ai_code_review-72'],
        },
    },
    // QUIZ-847. From the reader's own case (the coverage report), to real-world code against a benchmark, to the fix.
    findings: [
        {
            heading: 'Coverage against mutation score',
            text: 'Does high coverage mean that the tests catch faults? LLM-generated unit tests reach high coverage with much lower mutation scores. The row gives about 80 percent coverage against about 35 percent mutation score, and one suite at 100 percent coverage killed 4 percent of mutants. A mutation score is the share of planted faults, or mutants, that the tests catch. The row draws on several 2024 to 2026 models that it does not name.',
            claimId: 'ai_code_review-67',
            check: { statement: 'In studies from 2024 to 2026, LLM-generated tests with high coverage had much lower mutation scores.', verdict: 'True' },
            badge: 'Several 2024 to 2026 models, not named',
            withMyth: true,
        },
        {
            heading: 'Benchmark functions against real-world functions',
            text: 'Will the tests be as strong on your code as on a benchmark? On real-world functions whose tests have not leaked into training data, LLM-generated tests are far weaker than on common benchmarks. Across 12 models in 2025, the tests were about 41 percent accurate with a 40 percent mutation score, on 3,909 Python functions. The row sets this against 91.79 percent accuracy on the TestEval benchmark. This is one benchmark study, and the row does not name the 12 models.',
            claimId: 'ai_code_review-70',
            check: { statement: 'In one 2025 study of 12 models, generated tests for real-world Python functions were about 41 percent accurate.', verdict: 'True' },
            badge: '12 models, 2025, one benchmark study',
        },
        {
            heading: 'Tests with and without surviving mutants fed back',
            text: 'How do you make generated tests stronger? Feeding surviving mutants back to the model makes its generated tests catch more faults. Up to 28 percent more faulty snippets were detected, with Codex-era and 2025 models. In an industrial deployment on 10,795 Kotlin classes in 2025, engineers at Meta accepted 73 percent of the mutation-guided tests.',
            claimId: 'ai_code_review-72',
            check: { statement: 'In studies of Codex-era and 2025 models, mutation feedback helped generated tests detect up to 28 percent more faulty snippets.', verdict: 'True' },
            badge: 'Codex-era and 2025 models, and Meta, 2025',
        },
    ],
    myth: {
        claimId: 'ai_code_review-68',
        heading: 'The myth of the covered code',
        text: 'The belief goes like this: high coverage from AI-generated tests shows that the code is well tested. We searched the research for this belief and found it contradicted. The studies name coverage as the metric that the field over-weights. Then they measure suites with high coverage and low mutation scores.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'LLM-generated unit tests with about 80 percent coverage, in studies from 2024 to 2026: about how many percent mutation score did they reach?',
                min: 0, max: 100, low: 35, high: 35, unit: '%', claimId: 'ai_code_review-67',
                reveal: 'About 35 percent mutation score, against about 80 percent coverage. The row does not name the models.',
            },
            {
                question: 'One generated suite in the same row reached 100 percent coverage. How many percent of the mutants did it kill?',
                min: 0, max: 100, low: 4, high: 4, unit: '%', claimId: 'ai_code_review-67',
                reveal: 'It killed 4 percent of the mutants, in the same 2024 to 2026 row.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A model wrote the unit tests for a new module, and the coverage report is green. The vendor says that the model scores high on a test-generation benchmark. If you want a stronger suite, your plan is to ask the model for more tests. What do you do?',
        hook: true,
        options: [
            {
                text: 'Accept the suite, because high coverage shows that the code is well tested.',
                claimId: 'ai_code_review-67',
                feedback: 'The finding "Coverage against mutation score" rules this out.',
            },
            {
                text: 'Expect the same test quality on your own code as on the benchmark.',
                claimId: 'ai_code_review-70',
                feedback: 'The finding "Benchmark functions against real-world functions" rules this out.',
            },
            {
                text: 'Ask the model for more tests to raise coverage, with no word on which mutants survive.',
                claimId: 'ai_code_review-72',
                feedback: 'The finding "Tests with and without surviving mutants fed back" rules this out.',
            },
            {
                text: 'Run mutation testing on the generated suite, and feed the surviving mutants back to the model for more tests.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the same coverage gap for test generators from before LLMs, which the software testing ledger grades, or generated tests that fail to build.',
        seeLessonId: 'generated-tests-that-do-not-run',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.generatedTestsThatDoNotRun = {
    id: 'generated-tests-that-do-not-run',
    area: 'ai_code_review',
    title: 'Generated tests that do not run',
    claimIds: ['ai_code_review-71', 'ai_code_review-106'],
    headings: {
        idea: 'How Many of the Tests Will Run?',
        show: 'What Is Left of a Generated Suite',
        apply: 'Keeping the Tests That Count',
        close: 'Boss fight',
    },
    idea: 'Suppose that you ask a model for a test suite for a class, and it writes dozens of tests in a minute. That is a lot of tests for very little work. Before they protect anything, they must build and run. How many of them will? This lesson looks at generated tests that do not compile, do not pass or add nothing, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'LLM-generated test suites often fail to compile because the model invents symbols, APIs and dependencies, at up to 86 percent of class-level suites, and suites that pass still carry wrong assertions and test smells, in a study published in 2026 of 216,300 tests from GPT-3.5, GPT-4, Mistral 7B and Mixtral 8x7B, and a 2024 study of ChatGPT. Gating generated tests on build, repeatable pass and added coverage left a minority worth keeping: 75 percent built, 57 percent passed reliably and 25 percent raised coverage, and engineers accepted 73 percent of what survived, for TestGen-LLM at Meta in 2024, one industrial deployment.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-847. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Generated suites that compile against suites that do not', 'Up to 86 percent of class-level suites failed to compile, and passing suites still carried wrong assertions and test smells', 'GPT-3.5, GPT-4, Mistral 7B and Mixtral 8x7B (study published 2026), and ChatGPT (2024)'],
                ['Tests that built against tests worth keeping', '75 percent built, 57 percent passed reliably, 25 percent raised coverage, and 73 percent of the survivors were accepted', 'TestGen-LLM at Meta, 2024, one deployment, model not named'],
            ],
            claimIds: ['ai_code_review-71', 'ai_code_review-106'],
        },
    },
    // QUIZ-847. From the reader's own case (does the suite compile), to the gates that leave the tests worth keeping.
    findings: [
        {
            heading: 'Generated suites that compile against suites that do not',
            text: 'Will the generated suite even compile? LLM-generated test suites often fail to compile because the model invents symbols, APIs and dependencies. In the row, up to 86 percent of class-level suites failed to compile. The row draws on 216,300 tests from GPT-3.5, GPT-4, Mistral 7B and Mixtral 8x7B, in a study published in 2026, and on ChatGPT in 2024. Suites that pass still carry wrong assertions and test smells, and in the 2024 ChatGPT study most execution failures came from incorrect assertions.',
            claimId: 'ai_code_review-71',
            check: { statement: 'In studies from 2024 to 2026, generated test suites that passed still carried wrong assertions.', verdict: 'True' },
            badge: 'Four models (2026 study) and ChatGPT, 2024',
        },
        {
            heading: 'Tests that built against tests worth keeping',
            text: 'If some tests build, are they worth keeping? Gating generated tests on build, repeatable pass and added coverage leaves a minority worth keeping. Of the generated tests, 75 percent built, 57 percent passed reliably and 25 percent raised coverage. Engineers accepted 73 percent of what survived the gates. This is one industrial deployment of TestGen-LLM on Instagram and Facebook code at Meta in 2024, and the row does not name the model.',
            claimId: 'ai_code_review-106',
            check: { statement: 'At Meta in 2024, most TestGen-LLM tests that built also raised coverage.', verdict: 'False' },
            badge: 'TestGen-LLM at Meta, 2024, one deployment',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'LLM-generated class-level test suites, in studies from 2024 to 2026: up to how many percent failed to compile?',
                min: 0, max: 100, low: 86, high: 86, unit: '%', claimId: 'ai_code_review-71',
                reveal: 'Up to 86 percent failed to compile, because the model invented symbols, APIs and dependencies.',
            },
            {
                question: 'TestGen-LLM tests at Meta in 2024 went through gates on build, repeatable pass and added coverage. How many percent raised coverage?',
                min: 0, max: 100, low: 25, high: 25, unit: '%', claimId: 'ai_code_review-106',
                reveal: '25 percent raised coverage, against 75 percent that built and 57 percent that passed reliably.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A model wrote a test suite for a class in a minute. Your plan is to keep every test that compiles, and to merge the suite once it passes. You do not plan to read the assertions. What do you do?',
        hook: true,
        options: [
            {
                text: 'Merge the suite once it passes, because a passing test checks the right thing.',
                claimId: 'ai_code_review-71',
                feedback: 'The finding "Generated suites that compile against suites that do not" rules this out.',
            },
            {
                text: 'Keep every generated test that builds, because each one adds to the suite.',
                claimId: 'ai_code_review-106',
                feedback: 'The finding "Tests that built against tests worth keeping" rules this out.',
            },
            {
                text: 'Gate each generated test on a build, repeated passes and added coverage, and read the assertions of the tests that you keep.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover test cases in the prompt, which the prompting ledger grades, or how closely people review generated code.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz847Lessons = [exports.feedbackThatFixes, exports.coverageIsNotStrength, exports.generatedTestsThatDoNotRun];
