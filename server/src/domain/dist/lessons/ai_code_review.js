"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz846Lessons = exports.askingItToCheckItsOwnCode = exports.testsThatInheritTheBug = exports.passingTestsAreNotProof = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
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
// ---- QUIZ-846: lessons 7 to 9, Verification & Tests. ----
exports.passingTestsAreNotProof = {
    id: 'passing-tests-are-not-proof',
    area: 'ai_code_review',
    title: 'Passing tests are not proof',
    claimIds: ['ai_code_review-08', 'ai_code_review-104', 'ai_code_review-39'],
    headings: {
        idea: 'Is a Green Suite the Proof?',
        show: 'What a Pass Leaves Out',
        apply: 'Checking Beyond the Tests',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model writes a function, and every test passes. Many of us read a green suite as a sign that the work is done. But someone wrote those tests, and they check only what that someone thought of. How much does a pass tell you about generated code? This lesson looks at tests, and at checks beyond tests, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Benchmark tests overstate the correctness of LLM code: 80 times more tests cut pass rates by up to 28.9 percent and reordered the model ranking, for 26 models including GPT-4 in 2023. Verification beyond tests finds errors in generated code that its tests passed: formal verification refuted about a quarter of test-passing Claude Opus 4.8 patches on 500 SWE-bench Verified issues in 2026, and caught subtle errors that testing missed in LLM-generated CUDA kernels in 2025.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-846. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Benchmark tests against 80 times more tests', 'Pass rates fell by up to 28.9 percent, and the model ranking changed', '26 models including GPT-4, 2023'],
                ['Test-passing patches against formal verification', 'About a quarter of test-passing agent patches refuted, and subtle errors in GPU kernels caught that testing missed', 'Claude Opus 4.8 (2026), and CUDA kernels (2025) from models not named'],
            ],
            claimIds: ['ai_code_review-08', 'ai_code_review-104'],
        },
    },
    // QUIZ-846. From the reader's own case (the tests pass), to a check beyond the tests.
    findings: [
        {
            heading: 'Benchmark tests against 80 times more tests',
            text: 'When the tests pass, how much does that tell you? Benchmark tests overstate the correctness of LLM code. On 26 models in 2023, GPT-4 among them, 80 times more tests cut pass rates by up to 28.9 percent and reordered the model ranking. A second source found low branch coverage and mutation scores in the same benchmarks. A third found property tests failing 18 to 23 percent of solutions on StarCoder and CodeLlama.',
            claimId: 'ai_code_review-08',
            check: { statement: 'In 2023, 80 times more tests left the ranking of 26 models, GPT-4 among them, unchanged.', verdict: 'False' },
            badge: '26 models including GPT-4, 2023',
            withMyth: true,
        },
        {
            heading: 'Test-passing patches against formal verification',
            text: 'If more tests still miss errors, what finds them? Verification beyond tests finds errors in generated code that its tests passed. Formal verification refuted about a quarter of test-passing agent patches on real issues, with Claude Opus 4.8 on 500 SWE-bench Verified issues in 2026. It also caught subtle errors that testing missed in LLM-generated GPU kernels, in a 2025 study of CUDA kernels whose models the row does not name.',
            claimId: 'ai_code_review-104',
            check: { statement: 'In 2026, formal verification refuted about a quarter of the Claude Opus 4.8 patches that passed their tests.', verdict: 'True' },
            badge: 'Claude Opus 4.8, 2026, and 2025 kernels',
        },
    ],
    myth: {
        claimId: 'ai_code_review-39',
        heading: 'The myth of the passing test',
        text: 'The belief goes like this: if AI-generated code passes its tests, it is correct. We searched the research for this belief and found it contradicted. Benchmark tests miss wrong code at scale, and property tests fail solutions that unit tests pass. Tests written from faulty code also agree with the fault.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Benchmark tests against 80 times more tests, on 26 models including GPT-4 in 2023: by up to how many percent did the pass rates fall?',
                min: 0, max: 100, low: 28.9, high: 28.9, unit: '%', claimId: 'ai_code_review-08',
                reveal: 'The pass rates fell by up to 28.9 percent, and the model ranking changed.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'An agent wrote a patch for a real issue, and all of its tests pass. Your plan is to merge it on the green suite. You also plan to skip any other check, because a patch that passes its tests has no error left to find. What do you do?',
        hook: true,
        options: [
            {
                text: 'Merge it, because a green suite shows that the code is correct.',
                claimId: 'ai_code_review-08',
                feedback: 'The finding "Benchmark tests against 80 times more tests" rules this out.',
            },
            {
                text: 'Skip any check beyond the tests, because a test-passing patch has no error left to find.',
                claimId: 'ai_code_review-104',
                feedback: 'The finding "Test-passing patches against formal verification" rules this out.',
            },
            {
                text: 'Treat the green suite as a first check, and add more tests or a check beyond the tests before the merge.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover tests that a model writes from its own code, or test cases in the prompt, which the prompting ledger grades.',
        seeLessonId: 'tests-that-inherit-the-bug',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.testsThatInheritTheBug = {
    id: 'tests-that-inherit-the-bug',
    area: 'ai_code_review',
    title: 'Tests that inherit the bug',
    claimIds: ['ai_code_review-09', 'ai_code_review-69', 'ai_code_review-73'],
    headings: {
        idea: 'Is Agreement Good News?',
        show: 'What Generated Tests Check',
        apply: 'Checking the Generated Tests',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model writes a function, and then you ask it for the tests. It is fast, and the report looks good. The tests and the code agree on every case. Is that agreement good news? This lesson looks at tests that a model writes from code, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Tests that an LLM writes for faulty code inherit the fault, so the code and its tests agree on the wrong behavior, in sources from 2024 to 2026 with models that the row does not name and the Claude Code product. Tests an LLM generates for changed code keep asserting the old behavior: over 99 percent of the failing new tests passed on the original program, for eight models in one 2026 study. When the code under test may already be buggy, coverage and mutation scores of LLM-generated tests stop predicting whether the tests find the real bug, in a replication across many 2025 to 2026 models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-846. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Tests from faulty code against the fault', 'The code and its tests agree on the wrong behavior', 'Models not named, and the Claude Code product'],
                ['New tests for changed code against the old behavior', 'Over 99 percent of the failing new tests passed on the original program', 'Eight models, 2026, one study'],
                ['Coverage scores on buggy code against bug-free code', 'On code that may be buggy, coverage and mutation scores stop predicting whether the tests find the real bug', 'Many 2025 to 2026 models, not named'],
            ],
            claimIds: ['ai_code_review-09', 'ai_code_review-69', 'ai_code_review-73'],
        },
    },
    // QUIZ-846. From the reader's own case (tests written from the code), to code that changes, to the scores that grade the tests.
    findings: [
        {
            heading: 'Tests from faulty code against the fault',
            text: 'If the model writes the tests from the code, what do the tests check? Tests that an LLM writes for faulty code inherit the fault, so the code and its tests agree on the wrong behavior. Fault detection fell from 25 to 14 percent when tests followed faulty code in agentic workflows, and real-world bug detection fell 47 percent across 11 models. The row does not name these models. Five techniques and the Claude Code product produced incorrect or incomplete suites in 2025 to 2026.',
            claimId: 'ai_code_review-09',
            check: { statement: 'In the row, LLM tests written from faulty code agreed with the code on the wrong behavior.', verdict: 'True' },
            badge: 'Models not named, and Claude Code',
        },
        {
            heading: 'New tests for changed code against the old behavior',
            text: 'What happens when the code changes, and the model writes new tests for it? Tests an LLM generates for changed code keep asserting the old behavior. Under semantic-altering changes, over 99 percent of the failing new tests passed on the original program. One 2026 study measured eight models on 22,374 program variants, and the row does not name the models. Pass rates fell from 100 to 66 percent, and branch coverage fell from 76 to 60 percent.',
            claimId: 'ai_code_review-69',
            check: { statement: 'In one 2026 study of eight models, most failing new tests passed on the original program.', verdict: 'True' },
            badge: 'Eight models, 2026, one study',
        },
        {
            heading: 'Coverage scores on buggy code against bug-free code',
            text: 'Can coverage and mutation scores tell you whether the generated tests are good? When the code under test may already be buggy, the coverage and mutation scores of LLM-generated tests stop predicting whether the tests find the real bug. A replication measured many 2025 to 2026 models, and the row does not name them. In a regression setting with bug-free code, the same metrics stayed useful for comparing models. So the finding holds for code that may be buggy, not for a regression suite on bug-free code.',
            claimId: 'ai_code_review-73',
            check: { statement: 'In a 2025 to 2026 replication, coverage predicted bug finding on code that may be buggy.', verdict: 'False' },
            badge: 'Many 2025 to 2026 models, not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'New tests for changed code, in one 2026 study of eight models: over how many percent of the failing new tests passed on the original program?',
                min: 0, max: 100, low: 99, high: 99, unit: '%', claimId: 'ai_code_review-69',
                reveal: 'Over 99 percent of the failing new tests passed on the original program.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A model changed a function on purpose, and the code may already hold a bug. The model then wrote new tests from the code. Some new tests fail, and the report shows high coverage and a high mutation score. What do you do?',
        hook: true,
        options: [
            {
                text: 'Accept the tests that agree with the code, because code and tests that agree are correct.',
                claimId: 'ai_code_review-09',
                feedback: 'The finding "Tests from faulty code against the fault" rules this out.',
            },
            {
                text: 'Read each failing new test as a bug in the change, because new tests check the new behavior.',
                claimId: 'ai_code_review-69',
                feedback: 'The finding "New tests for changed code against the old behavior" rules this out.',
            },
            {
                text: 'Trust the high coverage and mutation scores to show that the tests find the bug.',
                claimId: 'ai_code_review-73',
                feedback: 'The finding "Coverage scores on buggy code against bug-free code" rules this out.',
            },
            {
                text: 'Check the expected behavior of each test against the spec, not the code, and read each failing test against the change.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover coverage against test strength in general, or test cases in the prompt, which the prompting ledger grades.',
        seeLessonId: 'asking-it-to-check-its-own-code',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.askingItToCheckItsOwnCode = {
    id: 'asking-it-to-check-its-own-code',
    area: 'ai_code_review',
    title: 'Asking it to check its own code',
    claimIds: ['ai_code_review-14', 'ai_code_review-10', 'ai_code_review-12', 'ai_code_review-40'],
    headings: {
        idea: 'Is a Second Look Free?',
        show: 'What Self-Review Finds and Fixes',
        apply: 'Giving It Feedback',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model writes a function, and you ask the same model to check it. It answers fast, and it sounds sure. A second look costs nothing, so it feels like a free review. Does that second look catch anything? This lesson looks at a model that checks and repairs its own code, in studies from 2023 to 2025.',
    show: {
        illustrative: false,
        alt: 'Open LLMs performed very poorly at finding errors in the C code they had just generated, yet fixed much of it once given failing tests or analyzer reports, for general-purpose open models in 2024. Prompted self-correction without external feedback does not reliably improve LLM output, while self-repair driven by reliable external feedback such as test results does, for GPT-3.5 and GPT-4 in 2023 and seven 2025 models. Logic errors are the hardest class to self-repair: about 45 percent of assertion failures were repaired, against much higher rates for syntax and name errors, for seven 2025 models in one preprint.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-846. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Its own review against failing tests', 'Very poor at finding errors in its own C code, yet fixed much of it with failing tests or analyzer reports', 'Open models, 2024, not named'],
                ['Asking it again against feedback from tests', 'No reliable gain from a plain prompt, and a gain from reliable outside feedback such as test results', 'GPT-3.5 and GPT-4 (2023), and seven 2025 models'],
                ['Logic errors against syntax and name errors', 'About 45 percent of assertion failures repaired, against much higher rates for syntax and name errors', 'Seven 2025 models, one preprint'],
            ],
            claimIds: ['ai_code_review-14', 'ai_code_review-10', 'ai_code_review-12'],
        },
    },
    // QUIZ-846. From the reader's own case (a review of its own code), to a fix with and without feedback, to the errors that feedback fixes least.
    findings: [
        {
            heading: 'Its own review against failing tests',
            text: 'What if you ask the model to review the code that it just wrote? Open LLMs performed very poorly at finding errors in the C code they had just generated. Once given failing tests or analyzer reports, they fixed much of it. The models were general-purpose open models in 2024, and the row does not name them. The detection result is the part that bears on a self-review.',
            claimId: 'ai_code_review-14',
            check: { statement: 'In 2024, open LLMs found most errors in the C code that they had just generated.', verdict: 'False' },
            badge: 'Open models not named, 2024, C code',
            withMyth: true,
        },
        {
            heading: 'Asking it again against feedback from tests',
            text: 'Can the model fix its code if you just ask it to try again? Prompted self-correction without external feedback does not reliably improve LLM output. Self-repair driven by reliable external feedback, such as test results, does. The row draws on a critical survey, on GPT-3.5 and GPT-4 on APPS in 2023, and on seven 2025 models: Llama 3 and 4, Qwen3 and Gemini 2.5. Those seven models gained 4.9 to 30 points from execution errors.',
            claimId: 'ai_code_review-10',
            check: { statement: 'In studies from 2023 to 2025, a plain prompt to self-correct, with no outside feedback, reliably improved the output.', verdict: 'False' },
            badge: 'GPT-3.5 and GPT-4 (2023), 2025 models',
        },
        {
            heading: 'Logic errors against syntax and name errors',
            text: 'If you give the model the test failures, which errors does it fix least? Logic errors are the hardest class for a model to self-repair. About 45 percent of assertion failures were repaired, against much higher rates for syntax and name errors. One preprint measured seven 2025 models on HumanEval and MBPP, and this row does not name them.',
            claimId: 'ai_code_review-12',
            check: { statement: 'In one 2025 preprint, models repaired about 45 percent of assertion failures.', verdict: 'True' },
            badge: 'Seven 2025 models, one preprint',
        },
    ],
    myth: {
        claimId: 'ai_code_review-40',
        heading: 'The myth of the self-review',
        text: 'The belief goes like this: asking the same model to review its own code catches its mistakes. We searched the research for this belief and found it contradicted. Prompted self-correction without external feedback is not shown to work, and models detect their own errors poorly. A binary self-gate drifted into rubber-stamping while correctness fell.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Self-repair of assertion failures, in one preprint on seven 2025 models: about how many percent were repaired?',
                min: 0, max: 100, low: 45, high: 45, unit: '%', claimId: 'ai_code_review-12',
                reveal: 'About 45 percent of the assertion failures were repaired, against much higher rates for syntax and name errors.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A model wrote a function, and you have no time to review it. Your plan is to ask the same model to review its code and fix what it finds, with no tests. If tests fail later, you plan to hand back the failures and expect every kind of error to clear. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ask the model to review the code that it just wrote, and trust its review.',
                claimId: 'ai_code_review-14',
                feedback: 'The finding "Its own review against failing tests" rules this out.',
            },
            {
                text: 'Ask it to correct its output with a plain prompt, with no test results.',
                claimId: 'ai_code_review-10',
                feedback: 'The finding "Asking it again against feedback from tests" rules this out.',
            },
            {
                text: 'Hand back the test failures, and expect a logic error to clear as easily as a syntax error.',
                claimId: 'ai_code_review-12',
                feedback: 'The finding "Logic errors against syntax and name errors" rules this out.',
            },
            {
                text: 'Run the tests, give the model the failures, and read each fix to a failed assertion yourself.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover self-correction outside code, which How LLMs Work teaches, or which kind of feedback fixes code best.',
        seeLessonId: 'checking-its-own-work',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz846Lessons = [exports.passingTestsAreNotProof, exports.testsThatInheritTheBug, exports.askingItToCheckItsOwnCode];
