"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz845Lessons = exports.passingButSlow = exports.harderAndWiderTasks = exports.aDifferentDefectProfile = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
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
        seeLessonId: 'a-different-defect-profile',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz844Lessons = [exports.recurringBugPatterns, exports.inventedAndMisusedApis, exports.wrongAnswersThatRun];
// ---- QUIZ-845: lessons 4 to 6, Generated Code Defects. ----
exports.aDifferentDefectProfile = {
    id: 'a-different-defect-profile',
    area: 'ai_code_review',
    title: 'A different defect profile',
    claimIds: ['ai_code_review-05', 'ai_code_review-06'],
    headings: {
        idea: 'Does the Smell Get Cleaned Up Later?',
        show: 'Where Generated Code Goes Wrong',
        apply: 'Reviewing for the Profile',
        close: 'Boss fight',
    },
    idea: 'Suppose that you review generated code the way that you review the code of a colleague. You look for the long method, the tangled class and the name that lies. A static analyser flags a few smells, and you plan to clean them up in a later change. Does generated code fail where human code fails, and does the later change ever come? This lesson looks at the defect profile of generated code, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'LLM-generated code has a different defect profile from human code: simpler and more repetitive, with more unused constructs and hardcoded debugging, where human code concentrates maintainability issues, with ChatGPT, DeepSeek-Coder and Qwen-Coder from 2024 to 2026. More than 15 percent of commits from every studied AI coding assistant introduced at least one static-analysis issue, mostly code smells, and 22.7 percent of the introduced issues survived to the latest revision, for five assistants from 2024 to 2026 that the row does not name.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-845. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Generated defects against human defects', 'Simpler, more repetitive code, with more unused constructs and hardcoded debugging, where human code concentrates maintainability issues', 'ChatGPT, DeepSeek-Coder and Qwen-Coder, 2024 to 2026'],
                ['Cleaned up later against left in place', 'More than 15 percent of commits from every studied assistant introduced an analyser issue, and 22.7 percent of the issues survived', 'Five assistants, 2024 to 2026, not named'],
            ],
            claimIds: ['ai_code_review-05', 'ai_code_review-06'],
        },
    },
    // QUIZ-845. From the reader's own case (where to look in a generated change), to whether a flagged issue goes away.
    findings: [
        {
            heading: 'Generated defects against human defects',
            text: 'Where do you look first in a generated change? LLM-generated code has a different defect profile from human code. It is simpler and more repetitive, with more unused constructs and hardcoded debugging, where human code concentrates maintainability issues. The row draws on over 500,000 samples and 787,562 function pairs, from ChatGPT, DeepSeek-Coder and Qwen-Coder in 2024 to 2026. The two studies share authors, so they are not fully independent.',
            claimId: 'ai_code_review-05',
            check: { statement: 'In studies from 2024 to 2026, generated code concentrated maintainability issues, as human code did.', verdict: 'False' },
            badge: 'ChatGPT, DeepSeek-Coder, Qwen-Coder, 2024 to 2026',
        },
        {
            heading: 'Cleaned up later against left in place',
            text: 'If the analyser flags an issue in an AI commit, does a later commit remove it? More than 15 percent of commits from every studied AI coding assistant introduced at least one static-analysis issue, mostly code smells. 22.7 percent of the introduced issues survived to the latest revision. The row covers 302,600 verified AI-authored commits from 6,299 repositories and five assistants in 2024 to 2026, and it does not name the assistants or their models. The issues are analyser findings, not confirmed failures.',
            claimId: 'ai_code_review-06',
            check: { statement: 'In 2024 to 2026, 22.7 percent of the static-analysis issues that AI commits introduced survived to the latest revision.', verdict: 'True' },
            badge: 'Five assistants, 2024 to 2026, not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Static-analysis issues that AI commits introduced, in 2024 to 2026: how many percent survived to the latest revision?',
                min: 0, max: 100, low: 22.7, high: 22.7, unit: '%', claimId: 'ai_code_review-06',
                reveal: '22.7 percent of the introduced issues survived to the latest revision. The row does not name the assistants.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'An AI assistant wrote a pull request, and you review it. You plan to look for long methods and tangled classes, as in a human change. The analyser flags two code smells, and you plan to clean them up in a later change. What do you do?',
        hook: true,
        options: [
            {
                text: 'Look for the maintainability issues that human code concentrates, because generated code fails the same way.',
                claimId: 'ai_code_review-05',
                feedback: 'The finding "Generated defects against human defects" rules this out.',
            },
            {
                text: 'Merge now, and leave the flagged smells for a later change to clean up.',
                claimId: 'ai_code_review-06',
                feedback: 'The finding "Cleaned up later against left in place" rules out trust that a later change removes every flagged issue.',
            },
            {
                text: 'Look for repetition, unused constructs and leftover debugging code, and fix the flagged issues before the merge.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how many defects a team ships per line, which the code quality ledger grades, or whether generated code carries fewer defects than human code, where the evidence is contested.',
        seeLessonId: 'harder-and-wider-tasks',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.harderAndWiderTasks = {
    id: 'harder-and-wider-tasks',
    area: 'ai_code_review',
    title: 'Harder and wider tasks',
    claimIds: ['ai_code_review-62', 'ai_code_review-86', 'ai_code_review-64', 'ai_code_review-87'],
    headings: {
        idea: 'Does the Small Win Carry Over?',
        show: 'How Generated Code Holds Up as Tasks Grow',
        apply: 'Reviewing the Wide Change',
        close: 'Boss fight',
    },
    idea: 'Suppose that you tried an AI assistant on small, self-contained functions, and it did well. The next task is harder, and it touches several classes across the repository. Many of us expect the same result at the larger size, and we plan the same light review. Does the success carry over? This lesson looks at how generated code holds up as tasks get harder and wider, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'The correctness of generated code falls steeply with task difficulty: Copilot suggestions were accepted on 89.3 percent of easy LeetCode problems against 43.4 percent of hard ones, in 2024 to 2025. On repository-level tasks, even frontier models solve a minority: GPT-4 passed 20.73 percent of EvoCodeBench, GPT-5 passed 37.57 percent of masked-file reconstructions with full context, and the best model passed 45.6 percent of class-level tasks. Generated code fails far more often when the task depends on code outside the single class or function, for four tools in 2024 and nine 2023 to 2024 models. Class- and repository-level generation fails mostly through logic errors and dependency errors, 56.2 and 38.0 percent of 500 annotated class-level failures, in studies from 2024 to 2026.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-845. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Easy problems against hard problems', 'Suggestions accepted on 89.3 percent of easy LeetCode problems against 43.4 percent of hard ones', 'Copilot, 2024 to 2025, model not named'],
                ['Competition problems against repository tasks', 'GPT-4 passed 20.73 percent of EvoCodeBench. GPT-5 passed 37.57 percent of masked-file reconstructions with full context. The best model passed 45.6 percent of class-level tasks.', 'Models from 2024 to 2026, best model not named'],
                ['Code inside the function against code outside it', 'Fails far more often when the task depends on code outside the class or function', 'Four tools in 2024, nine 2023 to 2024 models'],
                ['Logic and dependency errors against syntax slips', '56.2 percent logic errors and 38.0 percent dependency errors, of 500 annotated class-level failures', 'Five frontier models, CodeGPT, CodeT5 and CodeLlama, 2024 to 2026'],
            ],
            claimIds: ['ai_code_review-62', 'ai_code_review-86', 'ai_code_review-64', 'ai_code_review-87'],
        },
    },
    // QUIZ-845. From the reader's own case (a harder task), to a wider task, to what the code depends on, to how it fails.
    findings: [
        {
            heading: 'Easy problems against hard problems',
            text: 'How much does the difficulty of the task matter? The correctness of generated code falls steeply with task difficulty: Copilot\'s suggestions were accepted on 89.3 percent of easy LeetCode problems against 43.4 percent of hard ones. That sample was 2,033 problems in four languages in 2024 to 2025, and the row does not name the model behind the Copilot product. The row also draws on ChatGPT (GPT-3.5) on 4,066 programs in 2023, and on five completion tools in 2026. These are competitive problems, not repository tasks.',
            claimId: 'ai_code_review-62',
            check: { statement: 'On LeetCode in 2024 to 2025, Copilot suggestions were accepted on about as many hard problems as easy ones.', verdict: 'False' },
            badge: 'Copilot on LeetCode, 2024 to 2025',
        },
        {
            heading: 'Competition problems against repository tasks',
            text: 'What happens when the task lives in a real repository? On repository-level tasks, even frontier models solve a minority. GPT-4 passed 20.73 percent of EvoCodeBench, GPT-5 passed 37.57 percent of masked-file reconstructions with full context, and the best model passed 45.6 percent of class-level tasks. The row draws on ten 2024 models, eight 2026 models, and five frontier models on code contributed after January 2025, and it does not name the best model. These are real repositories, not competition problems.',
            claimId: 'ai_code_review-86',
            check: { statement: 'On repository-level tasks in studies from 2024 to 2026, GPT-5 passed most masked-file reconstructions with full context.', verdict: 'False' },
            badge: 'GPT-4, GPT-5 and others, 2024 to 2026',
        },
        {
            heading: 'Code inside the function against code outside it',
            text: 'Does it matter what the new code calls? Generated code fails far more often when the task depends on code outside the single class or function. Bugs on real projects are also distributed differently from bugs on benchmarks. The row draws on Copilot, Tabnine, ChatGPT and Bard on 100 real Java methods in 2024, and on a real-world benchmark for nine 2023 to 2024 models. It names the four tools but not their models, and it does not name the nine models.',
            claimId: 'ai_code_review-64',
            check: { statement: 'In 2024, generated Java methods failed about as often when they depended on code outside the class.', verdict: 'False' },
            badge: 'Four tools and nine models, 2023 to 2024',
        },
        {
            heading: 'Logic and dependency errors against syntax slips',
            text: 'When a class-level task fails, what kind of error do you look for? Class- and repository-level generation fails mostly through logic errors and dependency errors, such as undefined variables and missing members. Of 500 annotated class-level failures, 56.2 percent were logic errors and 38.0 percent were dependency errors. The row draws on five frontier models in 2026, and on CodeGPT, CodeT5 and CodeLlama on 671 repositories in 2024. It does not name the five frontier models.',
            claimId: 'ai_code_review-87',
            check: { statement: 'In studies from 2024 to 2026, most of 500 class-level failures were logic or dependency errors.', verdict: 'True' },
            badge: 'Frontier models and code models, 2024 to 2026',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Copilot on 2,033 LeetCode problems in 2024 to 2025: on how many percent of the hard problems were its suggestions accepted?',
                min: 0, max: 100, low: 43.4, high: 43.4, unit: '%', claimId: 'ai_code_review-62',
                reveal: '43.4 percent of the hard problems, against 89.3 percent of the easy ones. The row does not name the model behind Copilot.',
            },
            {
                question: 'GPT-4 on the repository-level tasks of EvoCodeBench: how many percent did it pass?',
                min: 0, max: 100, low: 20.73, high: 20.73, unit: '%', claimId: 'ai_code_review-86',
                reveal: 'GPT-4 passed 20.73 percent. Even frontier models solved a minority of the repository-level tasks in the row.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'An AI assistant did well on small LeetCode-style functions in your trial. Now you hand it a hard change that spans several classes and calls code across the repository. You plan to review it as lightly as the small functions, and to scan only for typos. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect the same success on the hard change, because the assistant did well on the easy ones.',
                claimId: 'ai_code_review-62',
                feedback: 'The finding "Easy problems against hard problems" rules this out.',
            },
            {
                text: 'Trust a frontier model to finish the repository task on its first try.',
                claimId: 'ai_code_review-86',
                feedback: 'The finding "Competition problems against repository tasks" rules this out.',
            },
            {
                text: 'Read only the new methods, and skip their calls into the rest of the code.',
                claimId: 'ai_code_review-64',
                feedback: 'The finding "Code inside the function against code outside it" rules this out.',
            },
            {
                text: 'Scan the change for typos and syntax slips, because those are the usual failures.',
                claimId: 'ai_code_review-87',
                feedback: 'The finding "Logic and dependency errors against syntax slips" rules this out.',
            },
            {
                text: 'Expect a lower success rate on the wide change, and check its logic and each call into the rest of the repository.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the repository quality costs of agents, which the prompting ledger grades, or how to split a large task for an assistant.',
        seeLessonId: 'passing-but-slow',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.passingButSlow = {
    id: 'passing-but-slow',
    area: 'ai_code_review',
    title: 'Passing but slow',
    claimIds: ['ai_code_review-88', 'ai_code_review-90', 'ai_code_review-91'],
    headings: {
        idea: 'Is Passing Code Also Fast Code?',
        show: 'Speed, Memory and Performance Fixes',
        apply: 'Measuring Before the Merge',
        close: 'Boss fight',
    },
    idea: 'Suppose that a generated function passes every test in the suite, and the review is green. The function sits on a hot path, but no one asked how fast it runs. Is code that passes its tests also code that runs well? This lesson looks at the speed and memory of generated code, and at agent fixes for performance, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Generated code that passes its tests often runs far slower than an expert solution: GPT-4 code averaged 3.12 times the canonical execution time, and the most efficient model reached about 62 percent of expert efficiency, on competitive problems in studies from 2024 to 2025. Correct solutions from the same model to the same task can differ widely in memory behavior at runtime, and the spread grows with sampling temperature, in one study of several 2025 to 2026 models. On real performance work, LLM optimizations are volatile and lag human developers, and merged agent performance fixes often did not deliver, in 2025 and 2026.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Models and years'],
            // QUIZ-845. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Generated code against expert solutions on speed', 'GPT-4 code averaged 3.12 times the canonical execution time, and the most efficient model reached about 62 percent of expert efficiency', 'GPT-4 and others, 2024 to 2025, competitive problems'],
                ['One correct solution against another from the same model', 'Memory behavior can differ widely, and the spread grows with sampling temperature', 'One study, several 2025 to 2026 models'],
                ['LLM optimizations against human developers', 'Volatile and behind human developers, and merged agent performance fixes often did not deliver', 'Java tasks in 2025, agent fixes in 2026, not named'],
            ],
            claimIds: ['ai_code_review-88', 'ai_code_review-90', 'ai_code_review-91'],
        },
    },
    // QUIZ-845. From the reader's own case (passing code on a hot path), to a second sample, to asking a model for the fix.
    findings: [
        {
            heading: 'Generated code against expert solutions on speed',
            text: 'Your generated code passes its tests, but how fast does it run? Generated code that passes its tests often runs far slower than an expert solution. GPT-4 code averaged 3.12 times the canonical execution time, and the most efficient model reached about 62 percent of expert efficiency. The row draws on 42 models in 2024, 30 models against expert reference solutions in 2024, and multi-language models up to Qwen3 in 2025. It does not name the most efficient model, and the tasks are competitive problems.',
            claimId: 'ai_code_review-88',
            check: { statement: 'In studies from 2024 to 2025, passing GPT-4 code averaged 3.12 times the canonical execution time.', verdict: 'True' },
            badge: 'GPT-4 and others, 2024 to 2025',
        },
        {
            heading: 'One correct solution against another from the same model',
            text: 'If one generated solution runs well, will the next one from the same model do the same? Correct solutions from the same model to the same task can differ widely in memory behavior at runtime. The spread grows with sampling temperature, even as pass rates rise. The row is one study of several 2025 to 2026 models on BigOBench and CodeContests, and it does not name the models.',
            claimId: 'ai_code_review-90',
            check: { statement: 'In one 2025 to 2026 study, correct solutions from one model to one task used similar memory.', verdict: 'False' },
            badge: 'One study, several 2025 to 2026 models',
        },
        {
            heading: 'LLM optimizations against human developers',
            text: 'Can you hand the slow path to a model and ask it to make the code faster? On real performance work, LLM optimizations are volatile and lag human developers, because the models struggle to find the hotspot. Merged agent performance fixes also often did not deliver. The row draws on 65 performance tasks from open-source Java projects with JMH benchmarks in 2025, and on re-executed agent performance fixes in 2026. It does not name the models or the agents.',
            claimId: 'ai_code_review-91',
            check: { statement: 'On 65 Java performance tasks in 2025, LLM optimizations matched human developers.', verdict: 'False' },
            badge: 'Java tasks, agent fixes, 2025 to 2026',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'GPT-4 code that passed its tests, in studies from 2024 to 2025: how many times the canonical execution time did it average?',
                min: 0, max: 10, low: 3.12, high: 3.12, unit: ' times', claimId: 'ai_code_review-88',
                reveal: 'GPT-4 code averaged 3.12 times the canonical execution time, on competitive problems.',
            },
            {
                question: 'The most efficient model in the same row: about how many percent of expert efficiency did it reach?',
                min: 0, max: 100, low: 62, high: 62, unit: '%', claimId: 'ai_code_review-88',
                reveal: 'About 62 percent of expert efficiency. The row does not name that model.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A generated function on a hot path passes every test, and you plan to merge it with no benchmark. You plan to measure one generated version and to trust a regenerated one to behave the same. If the function turns out slow, you plan to ask an agent to optimize it and to merge the fix. What do you do?',
        hook: true,
        options: [
            {
                text: 'Merge it with no benchmark, because code that passes its tests runs well.',
                claimId: 'ai_code_review-88',
                feedback: 'The finding "Generated code against expert solutions on speed" rules this out.',
            },
            {
                text: 'Measure one generated version, and expect a regenerated one to use the same memory.',
                claimId: 'ai_code_review-90',
                feedback: 'The finding "One correct solution against another from the same model" rules this out.',
            },
            {
                text: 'Ask an agent to optimize the slow path, and merge its fix with no new measurement.',
                claimId: 'ai_code_review-91',
                feedback: 'The finding "LLM optimizations against human developers" rules this out.',
            },
            {
                text: 'Benchmark the generated code on the hot path before the merge, and measure again after each regenerated version or optimization.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether generated code runs slower than typical human code, where the evidence is contested.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz845Lessons = [exports.aDifferentDefectProfile, exports.harderAndWiderTasks, exports.passingButSlow];
