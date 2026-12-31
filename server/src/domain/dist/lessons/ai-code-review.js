"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz855Lessons = exports.theCostAfterMerge = exports.revertsAndFollowUpFixes = exports.quiz854Lessons = exports.pullRequestsThatStall = exports.mergedIsNotCorrect = exports.whyAgentPullRequestsMerge = exports.quiz853Lessons = exports.whoReviewsAgentPullRequests = exports.aiSuggestionsAgainstHumanOnes = exports.commentsThatLeadToChange = exports.quiz852Lessons = exports.falseAlarmsAndFilters = exports.aiReviewersOnRealPullRequests = exports.modelsJudgingCode = exports.quiz851Lessons = exports.startingFromAnAiReview = exports.settingUpTheReviewer = exports.whenASuggestionGetsUsed = exports.quiz850Lessons = exports.cheaperToCheck = exports.explanationsAndSummaries = exports.whatAcceptanceMeasures = exports.quiz849Lessons = exports.whoStaysAccountable = exports.repeatReviewersAndOwnership = exports.reviewingAgentPullRequests = exports.quiz848Lessons = exports.judgingGeneratedCode = exports.whatSwaysAReviewer = exports.howCloselyReviewersLook = exports.quiz847Lessons = exports.generatedTestsThatDoNotRun = exports.coverageIsNotStrength = exports.feedbackThatFixes = exports.quiz846Lessons = exports.askingItToCheckItsOwnCode = exports.testsThatInheritTheBug = exports.passingTestsAreNotProof = exports.quiz845Lessons = exports.passingButSlow = exports.harderAndWiderTasks = exports.aDifferentDefectProfile = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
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
        seeLessonId: 'passing-tests-are-not-proof',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz845Lessons = [exports.aDifferentDefectProfile, exports.harderAndWiderTasks, exports.passingButSlow];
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
    idea: 'Suppose that a model writes a function, and then you ask it for the tests. It is fast, and the report looks good. The tests and the code agree on every case. Is that agreement good news? This lesson looks at tests that a model writes from code, in studies up to 2026.',
    show: {
        illustrative: false,
        alt: 'Tests that an LLM writes for faulty code inherit the fault, so the code and its tests agree on the wrong behavior. The row does not name most of the models. Claude Code and five techniques produced incorrect or incomplete suites in 2025 to 2026. Tests an LLM generates for changed code keep asserting the old behavior: over 99 percent of the failing new tests passed on the original program, for eight models in one 2026 study. When the code under test may already be buggy, coverage and mutation scores of LLM-generated tests stop predicting whether the tests find the real bug, in a replication across many 2025 to 2026 models.',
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
            text: 'Can coverage and mutation scores tell you whether the generated tests are good? When the code under test may already be buggy, the coverage and mutation scores of LLM-generated tests stop predicting whether the tests find the real bug. A replication measured many 2025 to 2026 models, and the row does not name them. In a regression setting with bug-free code, the same metrics stayed useful for comparing models.',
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
            text: 'If you give the model the test failures, which errors does it fix least? Logic errors are the hardest class for a model to self-repair. About 45 percent of assertion failures were repaired, against much higher rates for syntax and name errors. One preprint measured the same seven 2025 models on HumanEval and MBPP.',
            claimId: 'ai_code_review-12',
            check: { statement: 'In one preprint on seven 2025 models, about 45 percent of assertion failures were repaired.', verdict: 'True' },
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
        seeLessonId: 'how-closely-reviewers-look',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz847Lessons = [exports.feedbackThatFixes, exports.coverageIsNotStrength, exports.generatedTestsThatDoNotRun];
// ---- QUIZ-848: lessons 13 to 15, Human Review. ----
exports.howCloselyReviewersLook = {
    id: 'how-closely-reviewers-look',
    area: 'ai_code_review',
    title: 'How closely reviewers look',
    claimIds: ['ai_code_review-16', 'ai_code_review-92', 'ai_code_review-41'],
    headings: {
        idea: 'Did Anyone Read the Generated Lines?',
        show: 'Where the Attention Went',
        apply: 'Reading the Generated Lines',
        close: 'Boss fight',
    },
    idea: 'Suppose that a teammate opens a pull request, and part of it came from an AI assistant. The author accepted each suggestion, and you approved the change after a read that felt careful, but a week later a bug turns up in the generated lines. How closely did anyone look at them? This lesson looks at how closely programmers look at generated code. It uses eye tracking studies from 2022 to 2026 and a review study from 2026.',
    show: {
        illustrative: false,
        alt: 'Programmers give model-generated code less visual attention than human code, and about half of inline suggestions are never looked at, in eye tracking of 21 participants with the Copilot product in 2022 and 33 professional and student developers with an inline suggestion tool in a study published in 2026. Without a label, developers often fail to recognize that code came from an LLM, and a provenance label raised their attention and workload rather than the thoroughness of their review, in eye tracking of 28 participants on Copilot code in 2024 and a 2026 review study. The rows do not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Tools and years'],
            // QUIZ-848. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Generated code against human code, in eye tracking', 'Less visual attention to model-generated code, and about half of inline suggestions never looked at', 'Copilot (2022) and a suggestion tool (2026 study), models not named'],
                ['Code with a provenance label against code without one', 'Often not recognized as LLM code without a label. A label raised attention and workload, not thoroughness', 'Copilot (2024) and a 2026 review study, models not named'],
            ],
            claimIds: ['ai_code_review-16', 'ai_code_review-92'],
        },
    },
    // QUIZ-848. From the reader's own case (how much attention generated code gets), to what a provenance label changes.
    findings: [
        {
            heading: 'Generated code against human code, in eye tracking',
            text: 'How much of your attention does generated code get? Programmers give model-generated code less visual attention than human code, and about half of inline suggestions are never looked at. The row draws on eye tracking of 21 participants with the Copilot product in 2022, and of 33 professional and student developers with an inline suggestion tool in a study published in 2026. The two studies used two designs, and both point in one direction. The row does not name the models.',
            claimId: 'ai_code_review-16',
            check: { statement: 'In eye tracking studies from 2022 and 2026, programmers gave generated code more attention than human code.', verdict: 'False' },
            badge: 'Eye tracking, 2022 and 2026, models not named',
            withMyth: true,
        },
        {
            heading: 'Code with a provenance label against code without one',
            text: 'Do you know which code came from a model, and does a label help? Without a label, developers often fail to recognize that code came from an LLM. A provenance label raised their attention and workload rather than the thoroughness of their review. The row draws on eye tracking of 28 participants who validated Copilot code in 2024, where awareness also raised performance and search. It also draws on a Wizard-of-Oz review study in 2026, where thoroughness did not change but fixation time rose, and the row does not name the models.',
            claimId: 'ai_code_review-92',
            check: { statement: 'In a 2026 review study, a provenance label made reviews of generated code more thorough.', verdict: 'False' },
            badge: 'Copilot 2024, a 2026 study, models not named',
        },
    ],
    myth: {
        claimId: 'ai_code_review-41',
        heading: 'The myth of the careful read before acceptance',
        text: 'The belief goes like this: developers read AI-generated code carefully before accepting it. We searched the research for this belief and found it contradicted. Eye tracking in two generations of tools found less attention to model code, and half of the suggestions never looked at.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A pull request went through review last week, and now one of its helpers fails on an empty list. The change mixed lines that the author typed with lines that an inline assistant suggested. Find why the review missed the bug.',
        illustrative: true,
        clues: [
            { label: 'The reviewer', text: 'Last month, the same reviewer found a bug of the same kind in a hand-written change of the same size.' },
            { label: 'The size', text: 'The change was 40 lines, well under the limit that the team sets for one review.' },
            { label: 'The review comments', text: 'Every review comment sits on a hand-written line. The suggested lines, where the bug is, carry no comment, and the author accepted them as they came.' },
            {
                label: 'The eye tracking studies', claimId: 'ai_code_review-16',
                text: 'In eye tracking with the Copilot product in 2022 and a suggestion tool in a study published in 2026, programmers gave model-generated code less visual attention than human code, and about half of inline suggestions were never looked at.',
            },
        ],
        suspects: ['The skill of the reviewer', 'The size of the change', 'Less attention on the generated lines than on the hand-written ones'],
        culprit: 2,
        solution: 'Less attention on the generated lines than on the hand-written ones. The reviewer found the same kind of bug in a hand-written change last month, which rules out skill, and the change was small, which rules out size. Every comment sits on a hand-written line. In eye tracking studies from 2022 and 2026, programmers gave model-generated code less visual attention, and about half of inline suggestions were never looked at.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team merges pull requests that mix typed lines with lines from an inline assistant. The plan counts the acceptance of each suggestion by the author as a first read. To make reviews more thorough, it adds an AI-generated label to each such pull request. What do you do?',
        hook: true,
        options: [
            {
                text: 'Count each accepted suggestion as read, because the author accepted it.',
                claimId: 'ai_code_review-16',
                feedback: 'The finding "Generated code against human code, in eye tracking" rules this out.',
            },
            {
                text: 'Add the label, and expect it to make each review more thorough.',
                claimId: 'ai_code_review-92',
                feedback: 'The finding "Code with a provenance label against code without one" rules this out.',
            },
            {
                text: 'Read the generated lines on purpose, one by one, and do not count on a label to make the review thorough.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the vulnerabilities that reviewers miss, which the security ledger grades, or what makes a reviewer accept a wrong change.',
        seeLessonId: 'what-sways-a-reviewer',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatSwaysAReviewer = {
    id: 'what-sways-a-reviewer',
    area: 'ai_code_review',
    title: 'What sways a reviewer',
    claimIds: ['ai_code_review-17', 'ai_code_review-18'],
    headings: {
        idea: 'Is It the Code or the Label?',
        show: 'What Changed the Decision',
        apply: 'Setting Up the Review',
        close: 'Boss fight',
    },
    idea: 'Suppose that you review a revision that a tool suggested for a tangled function. The change is hard to follow, but it looks plausible, and the deadline is close. A label at the top says that an AI wrote it. Does the complexity of the code, or the label, change what you accept? This lesson looks at what swayed reviewers in a 2026 experiment.',
    show: {
        illustrative: false,
        alt: 'Two cards. Higher code complexity raised the rate at which reviewers accepted incorrect suggested revisions, in a between-subjects experiment with 385 participants in 2026. Labelling a suggested revision as AI-generated rather than human-written did not change how often reviewers accepted it, in the same experiment, with correctness held fixed. The row does not name the model.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of one 2026 experiment. Did reviewers accept the first side more?',
            bins: ['The first one was accepted more', 'Acceptance did not change'],
            // QUIZ-848. The recap after the findings, one card for each finding, in their order. The -18 row states no change, so it takes a bin of its own (QUIZ-758-1).
            cards: [
                { label: 'Incorrect revisions: in complex code, against in simple code', bin: 0, result: 'Higher complexity raised the acceptance of incorrect revisions, with 385 participants in 2026.' },
                { label: 'A revision labelled AI-generated, against the same revision labelled human-written', bin: 1, result: 'The label did not change how often reviewers accepted it, in the same 2026 experiment.' },
            ],
        },
    },
    // QUIZ-848. From the reader's own case (the code in front of the reviewer), to the label on top of it.
    findings: [
        {
            heading: 'Complex code against simple code, for incorrect revisions',
            text: 'Does the code itself change what a reviewer lets through? Higher code complexity raises the rate at which reviewers accept incorrect suggested revisions. A between-subjects experiment with 385 participants found this in 2026. A systematic review of 40 studies ties automation bias to verification complexity outside software. The experiment did not vary reviewer experience, so the finding holds across its sample only, and the row does not name a model.',
            claimId: 'ai_code_review-17',
            check: { statement: 'In a 2026 experiment with 385 participants, complex code raised the acceptance of incorrect revisions.', verdict: 'True' },
            badge: '385 participants, 2026, model not named',
        },
        {
            heading: 'A revision labelled AI-generated against one labelled human-written',
            text: 'Does a label that names the author change the decision? Labelling a suggested revision as AI-generated rather than human-written did not change how often reviewers accepted it. The same 385-participant experiment from 2026 varied the label and held correctness fixed. The row does not name the model behind the revisions.',
            claimId: 'ai_code_review-18',
            check: { statement: 'In a 2026 experiment, an AI-generated label lowered how often reviewers accepted a revision.', verdict: 'False' },
            badge: 'Same 2026 experiment, model not named',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team plans to send AI-suggested revisions through review. The plan puts the revisions in the most complex modules through the same quick read as the simple ones. To make reviewers reject more wrong revisions, it labels each one as AI-generated. What do you do?',
        hook: true,
        options: [
            {
                text: 'Give the revisions in complex code the same quick read as the simple ones.',
                claimId: 'ai_code_review-17',
                feedback: 'The finding "Complex code against simple code, for incorrect revisions" rules this out.',
            },
            {
                text: 'Label each revision as AI-generated, and expect reviewers to reject more of the wrong ones.',
                claimId: 'ai_code_review-18',
                feedback: 'The finding "A revision labelled AI-generated against one labelled human-written" rules this out.',
            },
            {
                text: 'Add checks for revisions in complex code, such as tests that run the change, and do not count on a label to change what reviewers accept.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether knowing that advice comes from an AI changes trust in other settings, which the ledger keeps contested, or how well programmers judge generated code.',
        seeLessonId: 'judging-generated-code',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.judgingGeneratedCode = {
    id: 'judging-generated-code',
    area: 'ai_code_review',
    title: 'Judging generated code',
    claimIds: ['ai_code_review-19', 'ai_code_review-93'],
    headings: {
        idea: 'Can You Tell by Reading It?',
        show: 'How Well People Judged',
        apply: 'Judging the Output',
        close: 'Boss fight',
    },
    idea: 'Suppose that an assistant generates a set of test assertions for your code. You read each one, decide whether it is right, and feel sure about each verdict. A new teammate in a first programming course reads generated code for the team too. How well do people judge generated code by reading it? This lesson looks at programmers and beginners who judged generated code, in studies from 2025 and 2026, and in a study of code from a 2023 model.',
    show: {
        illustrative: false,
        alt: 'Programmers judged incorrect LLM-generated assertions far worse than correct ones, 49 against 74 percent accuracy, with the same confidence in both, in a 2026 controlled experiment with 86 Python programmers. CS1 students understood the generated implementation on only 32.5 percent of tasks, and automation bias was one of the named barriers, in a 2025 study of 32 CS1 students and a study of 120 beginners on code from a 2023 model. The rows do not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'People and years'],
            // QUIZ-848. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Incorrect assertions against correct ones, in 2026', '49 against 74 percent accuracy, with the same confidence in both', '86 Python programmers, 2026, model not named'],
                ['Beginners against generated implementations', 'CS1 students understood the generated implementation on 32.5 percent of tasks, and automation bias was a named barrier', '32 CS1 students (2025) and 120 beginners (a 2023 model), students only'],
            ],
            claimIds: ['ai_code_review-19', 'ai_code_review-93'],
        },
    },
    // QUIZ-848. From the reader's own case (a programmer judging assertions), to a beginner judging generated code.
    findings: [
        {
            heading: 'Incorrect assertions against correct ones, in 2026',
            text: 'How well do programmers judge a generated assertion by reading it? Programmers judge incorrect LLM-generated assertions far worse than correct ones, 49 against 74 percent accuracy, with the same confidence in both. A controlled experiment with 86 Python programmers and a think-aloud follow-up found this in 2026. The row does not name the model that generated the assertions. These programmers judged assertions, not whole pull requests.',
            claimId: 'ai_code_review-19',
            check: { statement: 'In a 2026 experiment, 86 Python programmers felt less sure about incorrect generated assertions than correct ones.', verdict: 'False' },
            badge: '86 Python programmers, 2026, model not named',
        },
        {
            heading: 'Beginners against generated implementations',
            text: 'What about a beginner who reads generated code? Beginning programmers judge LLM-generated code poorly. CS1 students understood the generated implementation on only 32.5 percent of tasks, and automation bias was one of the named barriers. The row draws on 32 CS1 students on 160 tasks in 2025, and on 120 beginners who evaluated code from a 2023 model that the row does not name. These are students, not professional reviewers.',
            claimId: 'ai_code_review-93',
            check: { statement: 'In a 2025 study, CS1 students understood the generated implementation on most tasks.', verdict: 'False' },
            badge: 'Students, 2025, and beginners, 2023 model',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: '86 Python programmers judged LLM-generated assertions in 2026: how many percent accuracy did they reach on the incorrect assertions?',
                min: 0, max: 100, low: 49, high: 49, unit: '%', claimId: 'ai_code_review-19',
                reveal: '49 percent accuracy on the incorrect assertions. The row does not name the model.',
            },
            {
                question: 'The same 86 programmers, on the correct assertions: how many percent accuracy did they reach?',
                min: 0, max: 100, low: 74, high: 74, unit: '%', claimId: 'ai_code_review-19',
                reveal: '74 percent accuracy on the correct assertions, with the same confidence in both.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team asks an assistant for test assertions, and a reviewer keeps each one that looks right. The reviewer feels sure about each verdict. A summer intern in a first programming course gets to approve generated code alone. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep each assertion that the reviewer feels sure about, because a sure verdict is a right one.',
                claimId: 'ai_code_review-19',
                feedback: 'The finding "Incorrect assertions against correct ones, in 2026" rules this out.',
            },
            {
                text: 'Let the intern approve generated code alone, because the intern can read it.',
                claimId: 'ai_code_review-93',
                feedback: 'The finding "Beginners against generated implementations" rules this out, in studies of students.',
            },
            {
                text: 'Run the generated assertions against cases with known answers, and pair the intern with an experienced reviewer for generated code.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how vibe coders check code that they cannot read, which Vibe Coding teaches.',
        seeLessonId: 'cannot-read-cannot-check',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz848Lessons = [exports.howCloselyReviewersLook, exports.whatSwaysAReviewer, exports.judgingGeneratedCode];
// ---- QUIZ-849: lessons 16 to 18, Human Review. ----
exports.reviewingAgentPullRequests = {
    id: 'reviewing-agent-pull-requests',
    area: 'ai_code_review',
    title: 'Reviewing agent pull requests',
    claimIds: ['ai_code_review-07', 'ai_code_review-116', 'ai_code_review-30', 'ai_code_review-78'],
    headings: {
        idea: 'Does a Tidy Agent Pull Request Need Less From You?',
        show: 'How People Review Agent Pull Requests',
        apply: 'Reviewing the Agent Pull Request',
        close: 'Boss fight',
    },
    idea: 'Suppose that a coding agent opens a pull request on your project, and it lands in your queue. The diff is tidy, the description is polite, and the build is green. An AI reviewer already left its comments, so you plan a quick pass and an approval. Does a tidy agent pull request need less from you? This lesson looks at how people review agent pull requests, in studies of 2025 agents.',
    show: {
        illustrative: false,
        alt: 'Agent-authored pull requests miss reuse opportunities and carry more redundancy than human ones, while reviewers react to them with more neutral or positive sentiment, in one mining study on the AIDev dataset of 2025 agents. Reviews of agent pull requests are more analytic and less social than reviews of human ones, and draw proportionally more bot comments, in one study of 40,214 pull requests from five 2025 agents. Human reviewers give feedback that AI reviewers do not, on understanding, testing and knowledge transfer, and exchange 11.8 percent more rounds when reviewing AI-generated code, in two sources on 2025 agents.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Agents and sources'],
            // QUIZ-849. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Agent pull requests against human ones, in code and reaction', 'Less reuse and more redundancy, with a more neutral or positive reaction from reviewers', 'One mining study, AIDev, 2025 agents'],
                ['Reviews of agent pull requests against reviews of human ones', 'More analytic, less social, and proportionally more bot comments', 'One study, 40,214 pull requests, five 2025 agents'],
                ['Human reviewers against AI reviewers on AI-generated code', 'Human feedback on understanding, testing and knowledge transfer that AI reviewers do not give, and 11.8 percent more rounds', 'Two sources, 2025 agents'],
            ],
            claimIds: ['ai_code_review-07', 'ai_code_review-116', 'ai_code_review-30'],
        },
    },
    // QUIZ-849. From the reader's own case (the tidy diff and the reaction to it), to the shape of the review, to what a human reviewer adds.
    findings: [
        {
            heading: 'Agent pull requests against human ones, in code and reaction',
            text: 'Is a tidy agent pull request as lean as it looks? Agent-authored pull requests miss reuse opportunities and carry more redundancy than human ones. At the same time, reviewers react to them with more neutral or positive sentiment. One mining study on the AIDev dataset of 2025 agents found this. The row names the sentiment gap as the finding that a reviewer can act on.',
            claimId: 'ai_code_review-07',
            check: { statement: 'In one study of 2025 agents, agent pull requests carried less redundancy than human ones.', verdict: 'False' },
            badge: 'One mining study, AIDev, 2025 agents',
            withMyth: true,
        },
        {
            heading: 'Reviews of agent pull requests against reviews of human ones',
            text: 'Does the review itself change when an agent wrote the code? Reviews of agent pull requests are more analytic and less social than reviews of human ones. They also draw proportionally more bot comments. One study found this across 40,214 pull requests in 2,807 repositories, from five 2025 agents.',
            claimId: 'ai_code_review-116',
            check: { statement: 'In one study of five 2025 agents, reviews of agent pull requests were more social than reviews of human ones.', verdict: 'False' },
            badge: 'One study, five 2025 agents',
        },
        {
            heading: 'Human reviewers against AI reviewers on AI-generated code',
            text: 'If an AI reviewer already commented, what does a human reviewer add? Human reviewers give feedback that AI reviewers do not, on understanding, testing and knowledge transfer. They also exchange 11.8 percent more rounds when they review AI-generated code. The row draws on one source across 300 projects, and on the review themes of 19,450 comments on agent pull requests in another. Both sources cover 2025 agents.',
            claimId: 'ai_code_review-30',
            check: { statement: 'With 2025 agents, AI reviewers gave the same feedback on understanding, testing and knowledge transfer as human reviewers.', verdict: 'False' },
            badge: 'Two sources, 2025 agents',
        },
    ],
    myth: {
        claimId: 'ai_code_review-78',
        heading: 'The myth of the tidy change that needs less review',
        text: 'The belief goes like this: a tidy, plausible AI-generated change needs less review. We searched the research for this belief and found it contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively. Repeat reviewers approved more and commented less while the pull requests did not get easier. The sources were published in 2026.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Human reviewers on AI-generated code, with 2025 agents: how many percent more rounds did they exchange?',
                min: 0, max: 50, low: 11.8, high: 11.8, unit: '%', claimId: 'ai_code_review-30',
                reveal: 'Human reviewers exchanged 11.8 percent more rounds when they reviewed AI-generated code.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A coding agent opened a tidy pull request, and an AI reviewer already commented on it. Your plan is a quick pass and an approval, run the way you review a human pull request. You leave the questions on understanding and testing to the AI reviewer. What do you do?',
        hook: true,
        options: [
            {
                text: 'Approve it on a quick pass, because a tidy agent pull request carries no more redundancy than a human one.',
                claimId: 'ai_code_review-07',
                feedback: 'The finding "Agent pull requests against human ones, in code and reaction" rules this out.',
            },
            {
                text: 'Run the review as for a human pull request, and expect the same social talk and the same share of bot comments.',
                claimId: 'ai_code_review-116',
                feedback: 'The finding "Reviews of agent pull requests against reviews of human ones" rules this out.',
            },
            {
                text: 'Leave understanding, testing and knowledge transfer to the AI reviewer, because it covers what a human reviewer covers.',
                claimId: 'ai_code_review-30',
                feedback: 'The finding "Human reviewers against AI reviewers on AI-generated code" rules this out.',
            },
            {
                text: 'Read the agent pull request for reuse and redundancy, and keep a human review of understanding, testing and knowledge transfer.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how repeat reviewers change over time, or why agent pull requests merge or get rejected.',
        seeLessonId: 'repeat-reviewers-and-ownership',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.repeatReviewersAndOwnership = {
    id: 'repeat-reviewers-and-ownership',
    area: 'ai_code_review',
    title: 'Repeat reviewers and ownership',
    claimIds: ['ai_code_review-58', 'ai_code_review-59', 'ai_code_review-79'],
    headings: {
        idea: 'Did You Learn to Trust the Agent?',
        show: 'Who Reviews, and How Closely',
        apply: 'Keeping the Review Honest',
        close: 'Boss fight',
    },
    idea: 'Suppose that you reviewed agent pull requests every week for half a year. In the first month you read each diff line by line, and you left a long list of comments. Now you approve more of them, and you comment less. Is that because you learned to trust the agent, or because something else changed? This lesson looks at repeat reviewers and code ownership on agent pull requests, in studies of 2025 agents.',
    show: {
        illustrative: false,
        alt: 'Repeat reviewers approve agent pull requests more often and leave fewer inline comments as they gain experience with them, while the pull requests do not get smaller, in one within-reviewer preprint on 400 reviewers and 11,429 reviews of 2025 agents, where approval rose from 30.1 to 36.8 percent. AI-co-authored pull requests merge faster and with less feedback than human ones, and about 80 percent of those from contributors with no prior ownership merge without explicit review, on the AIDev dataset extended with code ownership, 2025 agents.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Agents and sources'],
            // QUIZ-849. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Repeat reviewers, early against later', 'More approvals and fewer inline comments with experience, while the pull requests do not get smaller', 'One preprint, 400 reviewers, 2025 agents'],
                ['AI-co-authored pull requests against human ones, by ownership', 'Faster merges with less feedback, and about 80 percent from contributors with no prior ownership merge without explicit review', 'AIDev with code ownership, 2025 agents'],
            ],
            claimIds: ['ai_code_review-58', 'ai_code_review-59'],
        },
    },
    // QUIZ-849. From the reader's own case (one reviewer over months), to the pull requests that no owner reviews.
    findings: [
        {
            heading: 'Repeat reviewers, early against later',
            text: 'What happens to a reviewer who sees agent pull requests again and again? Repeat reviewers approve agent pull requests more often and leave fewer inline comments as they gain experience with them. The pull requests do not get smaller over the same time. One within-reviewer preprint followed 400 reviewers and 11,429 reviews over seven months in the AIDev dataset of 2025 agents. Approval rose from 30.1 to 36.8 percent, while the approval of human pull requests fell.',
            claimId: 'ai_code_review-58',
            check: { statement: 'In one preprint on 2025 agents, the agent pull requests got smaller as reviewers approved more of them.', verdict: 'False' },
            badge: 'One preprint, 400 reviewers, 2025 agents',
            withMyth: true,
        },
        {
            heading: 'AI-co-authored pull requests against human ones, by ownership',
            text: 'Who checks an AI-co-authored pull request from someone who does not own the code? AI-co-authored pull requests merge faster and with less feedback than human ones. About 80 percent of those from contributors with no prior ownership merge without explicit review. The row draws on the AIDev dataset extended with code ownership, consistent with a second study, both on 2025 agents.',
            claimId: 'ai_code_review-59',
            check: { statement: 'With 2025 agents, most AI-co-authored pull requests from contributors with no prior ownership got an explicit review.', verdict: 'False' },
            badge: 'AIDev with code ownership, 2025 agents',
        },
    ],
    myth: {
        claimId: 'ai_code_review-79',
        heading: 'The myth of the reviewer who calibrates',
        text: 'The belief goes like this: reviewers calibrate their trust in agent pull requests as their experience with them grows. We searched the research for this belief and found it contradicted. Rising approval, fewer inline comments and longer queue times fit habituation under workload better than calibration. The source was published in 2026.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Over six months, the approval rate of your team on agent pull requests went up, and the inline comments went down. A teammate says that the agent got better and the team learned to trust it. Find the explanation that the clues leave standing.',
        illustrative: true,
        clues: [
            { label: 'The pull requests', text: 'The agent pull requests in the queue are the same size as six months ago, and they touch the same parts of the code.' },
            { label: 'The bug reports', text: 'The number of bugs found after merge in agent pull requests did not go down over the six months.' },
            {
                label: 'The 2026 preprint', claimId: 'ai_code_review-58',
                text: 'In a preprint on 2025 agents, 400 repeat reviewers approved agent pull requests more often and left fewer inline comments as they gained experience, while the pull requests did not get smaller.',
            },
        ],
        suspects: ['The agent pull requests got smaller', 'The agent got better, and the team learned to trust it', 'The reviewers approve more and comment less as they gain experience with agent pull requests'],
        culprit: 2,
        solution: 'The reviewers approve more and comment less as they gain experience with agent pull requests. The pull requests stayed the same size, which rules out smaller pull requests. The bugs found after merge did not go down, which rules out a better agent. In a preprint on 2025 agents, repeat reviewers approved more and left fewer inline comments while the pull requests did not get smaller.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team reviews agent pull requests every week. Your plan lets reviewers comment less on them as they gain experience with them. It also assumes that every AI-co-authored pull request gets an explicit review before it merges, whoever opens it. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let reviewers comment less over time, because the agent pull requests get smaller as the months pass.',
                claimId: 'ai_code_review-58',
                feedback: 'The finding "Repeat reviewers, early against later" rules this out.',
            },
            {
                text: 'Assume that each AI-co-authored pull request gets an explicit review, also from a contributor who does not own the code.',
                claimId: 'ai_code_review-59',
                feedback: 'The finding "AI-co-authored pull requests against human ones, by ownership" rules this out.',
            },
            {
                text: 'Ask a code owner for an explicit review of each AI-co-authored pull request, and watch the approval and comment rates of repeat reviewers.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover who stays accountable for an agent pull request after merge, or why agent pull requests get rejected.',
        seeLessonId: 'who-stays-accountable',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whoStaysAccountable = {
    id: 'who-stays-accountable',
    area: 'ai_code_review',
    title: 'Who stays accountable',
    claimIds: ['ai_code_review-51', 'ai_code_review-117', 'ai_code_review-94', 'ai_code_review-118', 'ai_code_review-80'],
    headings: {
        idea: 'Who Owns the Change After Merge?',
        show: 'Owners, Descriptions and Rejections',
        apply: 'Keeping a Human Accountable',
        close: 'Boss fight',
    },
    idea: 'Suppose that an agent opens a pull request with a long, confident description. It lists five changes, CI is green, and nobody on the team owns the files that it touches. You can merge it, ask questions, or close it with no comment. Who stays accountable for this change once it merges? This lesson looks at accountability, pull request descriptions and rejections, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Reviewers judge an AI-authored change by whether a human stays accountable for it, through bounded scope, a stated rationale, validation beyond CI and an owner after merge, in 2025 interviews and a 2026 survey, self-report. How an agent writes its pull request description is associated with how reviewers engage, how fast they respond and whether the pull request merges, for five 2025 agents. Descriptions that claim changes the diff does not contain are accepted far less often, 28.3 against 80.0 percent, in one study of five 2025 agents. Most rejected agent pull requests are closed without any inline reviewer feedback, 84.2 percent in one study of 2025 agents.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Population and year'],
            // QUIZ-849. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Accountable change against a change with no owner', 'Reviewers judge by bounded scope, a stated rationale, validation beyond CI and an owner after merge', 'Interviews 2025, survey 2026, self-report'],
                ['How the description is written, against how reviewers respond', 'Associated with engagement, response speed and the merge', 'AIDev, five 2025 agents'],
                ['Descriptions that claim changes the diff does not contain', 'Accepted 28.3 against 80.0 percent, and 3.5 times slower to merge', 'One study, five 2025 agents'],
                ['Rejected with inline feedback against rejected with none', '84.2 percent closed without inline feedback in one study, and missing engagement is a rejection pattern', 'Two sources, 2025 agents'],
            ],
            claimIds: ['ai_code_review-51', 'ai_code_review-117', 'ai_code_review-94', 'ai_code_review-118'],
        },
    },
    // QUIZ-849. From the reader's own case (accept the change or not), to the description, to the claims it makes, to the rejection.
    findings: [
        {
            heading: 'Accountable change against a change with no owner',
            text: 'What do reviewers look for before they accept an AI-authored change? Reviewers judge it by whether a human stays accountable for it: a bounded scope, a stated rationale, validation beyond CI and an owner after merge. The row adds that LLM review removes the reciprocity of peer accountability. It draws on 16 interviews and focus groups in 2025, and on a survey of 239 practitioners in 2026. This is self-report, not observed behavior.',
            claimId: 'ai_code_review-51',
            check: { statement: 'In 2025 interviews and a 2026 survey, reviewers judged an AI-authored change by CI results alone.', verdict: 'False' },
            badge: 'Interviews 2025, survey 2026, self-report',
            withMyth: true,
        },
        {
            heading: 'How the description is written, against how reviewers respond',
            text: 'Does the way an agent writes its description matter to the reviewer? How an agent writes its pull request description is associated with how reviewers engage, how fast they respond and whether the pull request merges. The row draws on AIDev pull requests from five 2025 agents, and on a study of description-to-diff inconsistency. It reports an association, not a cause.',
            claimId: 'ai_code_review-117',
            check: { statement: 'With five 2025 agents, how an agent wrote its description had no link to whether the pull request merged.', verdict: 'False' },
            badge: 'AIDev, five 2025 agents',
        },
        {
            heading: 'Descriptions that claim changes the diff does not contain',
            text: 'What if the description claims a change that the diff does not contain? Agent pull request descriptions sometimes do this, and such pull requests are accepted far less often: 28.3 against 80.0 percent, and 3.5 times slower to merge. One study found this in 23,247 agentic pull requests from five 2025 agents. Only 1.7 percent showed high inconsistency, and unimplemented claims were 45.4 percent of those.',
            claimId: 'ai_code_review-94',
            check: { statement: 'In one study of five 2025 agents, most descriptions claimed changes that the diff did not contain.', verdict: 'False' },
            badge: 'One study, five 2025 agents',
        },
        {
            heading: 'Rejected with inline feedback against rejected with none',
            text: 'When an agent pull request is rejected, does anyone say why in the code? Most rejected agent pull requests are closed without any inline reviewer feedback, 84.2 percent in one study. Missing reviewer engagement is itself a named rejection pattern. The row draws on 12,433 AIDev pull requests in one source and 600 analyzed rejections in another, both on 2025 agents.',
            claimId: 'ai_code_review-118',
            check: { statement: 'In one study of 2025 agents, most rejected agent pull requests got inline reviewer feedback.', verdict: 'False' },
            badge: 'Two sources, 2025 agents',
        },
    ],
    myth: {
        claimId: 'ai_code_review-80',
        heading: 'The myth of the rejection for AI authorship',
        text: 'The belief goes like this: maintainers reject agent pull requests because an AI wrote them. We searched the research for this belief and found it contradicted. Rejections follow incomplete implementation, inadequate tests and workflow constraints. Surveyed reviewers said that AI authorship was not a categorical rejection signal. The sources were published in 2026.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Agent pull requests whose description claimed changes that the diff did not contain, five 2025 agents: how many percent were accepted?',
                min: 0, max: 100, low: 28.3, high: 28.3, unit: '%', claimId: 'ai_code_review-94',
                reveal: '28.3 percent were accepted. The other agent pull requests were accepted at 80.0 percent.',
            },
            {
                question: 'Rejected agent pull requests, in one study of 2025 agents: how many percent were closed without any inline reviewer feedback?',
                min: 0, max: 100, low: 84.2, high: 84.2, unit: '%', claimId: 'ai_code_review-118',
                reveal: '84.2 percent were closed without any inline reviewer feedback.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'An agent opened a pull request with a long description that lists five changes, and CI is green. Nobody owns the files that it touches. Your team either skims agent descriptions as noise or takes their list of changes on trust. If the change is wrong, the plan is to close it with no comment. What do you do?',
        hook: true,
        options: [
            {
                text: 'Merge it on the green CI run, with no human owner for the change after merge.',
                claimId: 'ai_code_review-51',
                feedback: 'The finding "Accountable change against a change with no owner" rules this out.',
            },
            {
                text: 'Skim the description as noise, because how it is written has no link to how the review goes.',
                claimId: 'ai_code_review-117',
                feedback: 'The finding "How the description is written, against how reviewers respond" rules this out.',
            },
            {
                text: 'Take the list of changes in the description on trust, and do not check it against the diff.',
                claimId: 'ai_code_review-94',
                feedback: 'The finding "Descriptions that claim changes the diff does not contain" rules this out.',
            },
            {
                text: 'If the change is wrong, close it with no inline comment, because missing feedback is not a rejection pattern for agent pull requests.',
                claimId: 'ai_code_review-118',
                feedback: 'The finding "Rejected with inline feedback against rejected with none" rules this out.',
            },
            {
                text: 'Name a human owner and validate beyond CI, check each claim of the description against the diff, and leave inline feedback if you reject it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why agent pull requests merge, or what the acceptance of a suggestion measures.',
        seeLessonId: 'what-acceptance-measures',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz849Lessons = [exports.reviewingAgentPullRequests, exports.repeatReviewersAndOwnership, exports.whoStaysAccountable];
// ---- QUIZ-850: lessons 19 to 21, Trust & Acceptance. ----
exports.whatAcceptanceMeasures = {
    id: 'what-acceptance-measures',
    area: 'ai_code_review',
    title: 'What acceptance measures',
    claimIds: ['ai_code_review-21', 'ai_code_review-107', 'ai_code_review-108', 'ai_code_review-22', 'ai_code_review-44'],
    headings: {
        idea: 'What Does the Rate Say?',
        show: 'What Acceptance Tracks',
        apply: 'Reading the Acceptance Rate',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team rolls out an AI completion tool, and a dashboard shows the acceptance rate each week. The rate climbs, and the lead calls the tool a success. You review the code that people accepted, and you wonder what the number says about that code. This lesson looks at what an acceptance rate measures, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Acceptance of an AI suggestion is a poor measure of its quality or of trust, and when acceptance was the reward for showing suggestions, suggestion quality fell, in Copilot telemetry from 2023, a review of trust research and a study of ChatGPT snippets. Whether a developer accepts a completion is predictable before the code exists: a filter that never saw the code nearly doubled acceptance, from 18.4 to 34.2 percent, with 2025 to 2026 completion models that the row does not name. Fast acceptance went with less critical engagement in one 2026 study of students, an association only. Developers revise trust decisions after accepting and keep about half, in a survey and observation of developers, and a 2023 study of code completion.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Tools and years'],
            // QUIZ-850. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Acceptance against suggestion quality', 'A poor measure of quality or trust, and quality fell when acceptance was the reward', 'Copilot telemetry (2023), a review, ChatGPT snippets, models not named'],
                ['The developer against the code, as a predictor of acceptance', 'Predictable before the code exists: a filter that never saw the code took acceptance from 18.4 to 34.2 percent', '2025 to 2026 completion models, not named'],
                ['Fast acceptance against a longer look', 'More frequent accepts went with worse attention checks, an association only', 'Students, 2026, one study, tool not named'],
                ['The first accept against the later decision', 'Developers revise trust decisions after accepting, and keep about half', '29 and 10 developers, and 2023 code completion, models not named'],
            ],
            claimIds: ['ai_code_review-21', 'ai_code_review-107', 'ai_code_review-108', 'ai_code_review-22'],
        },
    },
    // QUIZ-850. From the reader's own case (the rate on the dashboard), to what predicts it, to what a fast accept shows, to the decision after the accept.
    findings: [
        {
            heading: 'Acceptance against suggestion quality',
            text: 'Is the acceptance rate a measure of how good the suggestions are? Acceptance of an AI suggestion is a poor measure of its quality or of trust. When acceptance was used as the reward for showing suggestions, suggestion quality fell. The row draws on Copilot telemetry from 535 programmers in 2023, a critical review of trust research, and 645 ChatGPT snippets whose integration followed contextual fit rather than correctness. It names the Copilot and ChatGPT products, not the models.',
            claimId: 'ai_code_review-21',
            check: { statement: 'In the studies behind this row, using acceptance as the reward raised suggestion quality.', verdict: 'False' },
            badge: '535 programmers on Copilot, 2023, and more',
            withMyth: true,
        },
        {
            heading: 'The developer against the code, as a predictor of acceptance',
            text: 'If the rate does not measure quality, what does it follow? Whether a developer accepts a completion is predictable from their behavior and history before the code exists. A filter that never saw the code nearly doubled acceptance, from 18.4 to 34.2 percent. The row draws on four months of naturalistic use, 66,329 industrial interactions and a two-month deployment, with 2025 to 2026 completion models that it does not name. So acceptance tracks the developer as much as the code.',
            claimId: 'ai_code_review-107',
            check: { statement: 'With 2025 to 2026 completion models, a filter that never saw the code nearly doubled acceptance.', verdict: 'True' },
            badge: '2025 to 2026 completion models, not named',
        },
        {
            heading: 'Fast acceptance against a longer look',
            text: 'What does a quick accept tell you about the person who made it? Fast acceptance goes with less critical engagement. Students who accepted completions more often did worse on attention checks, and longer dwell time went with better results. One 2026 study of students with a logged completion tool found this, and it shows an association only, not a cause. It measured students, not professional reviewers, and the row does not name the tool or the model.',
            claimId: 'ai_code_review-108',
            check: { statement: 'In one 2026 study, students who accepted completions more often did better on attention checks.', verdict: 'False' },
            badge: 'Students, 2026, one study, association only',
        },
        {
            heading: 'The first accept against the later decision',
            text: 'Is an accept the end of the decision? Developers revise trust decisions after accepting a suggestion, and they keep about half. Their acceptance depends on the suggestion, their own expertise in the language and the file that they are in. The row draws on a survey and observation with 29 and 10 developers, and on mixed methods on 2023 code completion, and it does not name the models.',
            claimId: 'ai_code_review-22',
            check: { statement: 'In the studies behind this row, developers kept every trust decision that they made at acceptance.', verdict: 'False' },
            badge: '29 and 10 developers, and 2023 completion',
        },
    ],
    myth: {
        claimId: 'ai_code_review-44',
        heading: 'The myth of the high acceptance rate',
        text: 'The belief goes like this: a high acceptance rate shows that AI suggestions are good. We searched the research for this belief and found it contradicted. Acceptance is not a trust or quality measure. When a system optimized for acceptance, quality went down.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'With 2025 to 2026 completion models, acceptance was 18.4 percent. A filter that never saw the code then chose which completions to show. How many percent were accepted with the filter?',
                min: 0, max: 100, low: 34.2, high: 34.2, unit: '%', claimId: 'ai_code_review-107',
                reveal: 'Acceptance rose to 34.2 percent, and the filter never saw the code. The row does not name the models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team judges its AI completion tool by the acceptance rate on a dashboard. The plan treats a high rate as good suggestions, and a rise in the rate as better code from the tool. It also counts a quick accept as a confident one, and each accept as the final decision. What do you do?',
        hook: true,
        options: [
            {
                text: 'Treat a high acceptance rate as a sign of good suggestions.',
                claimId: 'ai_code_review-21',
                feedback: 'The finding "Acceptance against suggestion quality" rules this out.',
            },
            {
                text: 'Credit a rise in acceptance to better code from the tool.',
                claimId: 'ai_code_review-107',
                feedback: 'The finding "The developer against the code, as a predictor of acceptance" rules this out.',
            },
            {
                text: 'Count a quick accept as a confident and careful one.',
                claimId: 'ai_code_review-108',
                feedback: 'The finding "Fast acceptance against a longer look" rules this out, in a study that measured students.',
            },
            {
                text: 'Treat each accept as the final trust decision on that code.',
                claimId: 'ai_code_review-22',
                feedback: 'The finding "The first accept against the later decision" rules this out.',
            },
            {
                text: 'Judge the suggestions by checks on the accepted code, not by the acceptance rate, and expect people to revisit what they accepted.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover trust in the assistant while you write code, which the AI workflow lessons teach, or the time that a tool saves.',
        seeLessonId: 'explanations-and-summaries',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.explanationsAndSummaries = {
    id: 'explanations-and-summaries',
    area: 'ai_code_review',
    title: 'Explanations and summaries',
    claimIds: ['ai_code_review-20', 'ai_code_review-76', 'ai_code_review-109', 'ai_code_review-43'],
    headings: {
        idea: 'Can the Summary Do the Reading?',
        show: 'Which Side Did Better',
        apply: 'Reading Past the Summary',
        close: 'Boss fight',
    },
    idea: 'Suppose that a generated change arrives with a tidy explanation and a summary of what the code does. The summary takes a minute to read, and the code takes twenty. It is tempting to let the summary do the reading for you. This lesson looks at what explanations and summaries of code do to a reviewer, in studies up to 2026.',
    show: {
        illustrative: false,
        alt: 'Three cards. A natural-language explanation gave no overall accuracy benefit when people judged AI output, in a 2026 study and other sources that do not name the models. GPT-4 summaries got less accurate as the code got more complex, in 2026 tests, and missed injected behavior changes on about half of real programs. An incorrect AI summary of code substantially worsened bug detection, in one 2026 study with 47 participants.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of one finding. Which side did better?',
            bins: ['The first one did better', 'The second one did better', 'The first one gave no overall gain'],
            // QUIZ-850. The recap after the findings, one card for each finding, in their order. The -20 row states no benefit, so it takes its own bin (QUIZ-758-1). The -76 card takes the form "B, against A" so that no bin is empty (QUIZ-771-2).
            cards: [
                { label: 'Judging AI output: with a natural-language explanation, against without one', bin: 2, result: 'The explanation gave no overall accuracy benefit, and a poor one raised confidence while it lowered accuracy. The row does not name the models.' },
                { label: 'GPT-4 summary accuracy: simpler programs, against more complex ones', bin: 0, result: 'Accuracy fell with complexity: 49.3 percent on real programs and 17.3 percent on multi-threaded ones, with GPT-4 in 2026 tests.' },
                { label: 'Bug detection: with an incorrect AI summary of the code, against without one', bin: 1, result: 'An incorrect summary substantially worsened bug detection, in one 2026 study with 47 participants.' },
            ],
        },
    },
    // QUIZ-850. From the reader's own case (an explanation beside the code), to what a summary describes, to the cost of a wrong summary.
    findings: [
        {
            heading: 'An explanation against no explanation',
            text: 'Does an explanation make AI output easier to judge? A natural-language explanation does not: it gave no overall accuracy benefit. A poor explanation raised confidence while it lowered accuracy. The row draws on a 2026 study of LLM-generated assertions, a study where 34 participants trusted fully explained AI reviews most without agreeing with them most, and a review of 35 studies on explanations and automation bias. The row does not name the models.',
            claimId: 'ai_code_review-20',
            check: { statement: 'In the studies behind this row, a natural-language explanation gave an overall accuracy benefit.', verdict: 'False' },
            badge: 'A 2026 study, 34 participants, a review',
            withMyth: true,
        },
        {
            heading: 'What the code does against what it seems meant to do',
            text: 'Can a summary tell you what the code does? LLM summaries of code describe what the code seems meant to do rather than what it does. GPT-4 summaries missed injected behavior changes on about half of real programs, and accuracy fell with complexity. In 624 mutation and summary evaluations in 2026, GPT-4 reached 49.3 percent on real programs and 17.3 percent on multi-threaded ones, and GPT-5.2 reached 85.3 percent. The gap narrows with the model generation, and it does not close.',
            claimId: 'ai_code_review-76',
            check: { statement: 'In 2026 tests, GPT-4 summaries missed injected behavior changes on about half of real programs.', verdict: 'True' },
            badge: 'GPT-4 and GPT-5.2, 2026',
        },
        {
            heading: 'An incorrect summary and bug detection',
            text: 'What if the summary is wrong? An incorrect AI summary of code substantially worsens a developer\'s bug detection, even though correct summaries help with summarizing. A controlled study with 47 participants on GitHub code in 2026 found this, and the row does not name the model. It is one study, and it agrees with the two findings before it.',
            claimId: 'ai_code_review-109',
            check: { statement: 'In one 2026 study, an incorrect AI summary of code improved a developer\'s bug detection.', verdict: 'False' },
            badge: 'One 2026 study, 47 participants',
        },
    ],
    myth: {
        claimId: 'ai_code_review-43',
        heading: 'The myth of the helpful explanation',
        text: 'The belief goes like this: an AI explanation of generated code helps a reviewer judge whether it is correct. We searched the research for this belief and found it contradicted. Explanations gave no accuracy benefit, and poor ones raised confidence. Full explanations raised trust without raising agreement.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A generated change arrives with an AI explanation and an LLM summary of the code. Your plan is to let the explanation guide your judgment, and to take the summary as a record of what the code does. You also plan to start your bug hunt from the summary. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the explanation guide your judgment, because it makes the output easier to judge.',
                claimId: 'ai_code_review-20',
                feedback: 'The finding "An explanation against no explanation" rules this out.',
            },
            {
                text: 'Take the summary as a record of what the code does.',
                claimId: 'ai_code_review-76',
                feedback: 'The finding "What the code does against what it seems meant to do" rules this out.',
            },
            {
                text: 'Start the bug hunt from the summary, and trust it where it reads clearly.',
                claimId: 'ai_code_review-109',
                feedback: 'The finding "An incorrect summary and bug detection" rules this out.',
            },
            {
                text: 'Read and run the code, and treat each explanation and summary as a claim to check against it.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover AI explanations as onboarding to a new codebase, which the AI workflow lessons teach, or how a cheaper check changes reliance.',
        seeLessonId: 'cheaper-to-check',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.cheaperToCheck = {
    id: 'cheaper-to-check',
    area: 'ai_code_review',
    title: 'Cheaper to check',
    claimIds: ['ai_code_review-74', 'ai_code_review-23', 'ai_code_review-82', 'ai_code_review-75'],
    headings: {
        idea: 'What If the Check Cost Less?',
        show: 'Which Side Did Better',
        apply: 'Making the Check Cheaper',
        close: 'Boss fight',
    },
    idea: 'Suppose that a reviewer must judge an AI suggestion, and the only way to check it is to read it line by line. The check is slow, so the reviewer starts to accept suggestions, or to throw them out, on a hunch. Your team wants to add an explanation, or to color the risky tokens. This lesson looks at what makes a check cheaper, in studies from 2022 to 2023.',
    show: {
        illustrative: false,
        alt: 'Three cards. Highlighting the tokens a programmer is likely to edit sped the review of a code completion, in one study with 30 programmers on a 2023 completion model. Making AI code cheaper to validate by execution, with live runtime values or tests, improved correct evaluation, with 2023 assistants that the row does not name. Overreliance on an AI answer fell when checking became cheaper, in 2022 maze tasks with a simulated AI.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of one finding. Which side did better?',
            bins: ['The first one did better', 'The second one did better'],
            // QUIZ-850. The recap after the findings, one card for each finding, in their order. Every row favors one aid, so the -74 card takes the form "B, against A" (QUIZ-771-2).
            cards: [
                { label: 'Review speed of a completion: no highlight, against a highlight of likely edits', bin: 1, result: 'Highlighting the tokens a programmer is likely to edit sped the review, in one study with 30 programmers on a 2023 completion model.' },
                { label: 'Correct evaluation of AI code: with live runtime values or tests, against without them', bin: 0, result: 'Validation by execution reduced over- and under-reliance and improved correct evaluation, with 2023 assistants.' },
                { label: 'Avoiding overreliance on an AI answer: a cheaper check, against a costlier one', bin: 0, result: 'Overreliance fell when checking became cheaper, in 2022 maze tasks with a simulated AI, not code.' },
            ],
        },
    },
    // QUIZ-850. From the smallest change (a highlight), to a check by execution, to the general rule on the cost of a check.
    findings: [
        {
            heading: 'Likely edits against the model\'s least-sure tokens',
            text: 'Which tokens should a highlight mark? Highlighting the tokens that a programmer is likely to edit speeds the review of a code completion. Highlighting the tokens that the model was least sure of gives no benefit. One mixed-methods study with 30 programmers on a 2023 completion model found this, and the row does not name the model.',
            claimId: 'ai_code_review-74',
            check: { statement: 'In one 2023 study, highlighting the model\'s least-sure tokens sped the review of a completion.', verdict: 'False' },
            badge: 'One study, 30 programmers, 2023 model',
            withMyth: true,
        },
        {
            heading: 'Code you can run against code you only read',
            text: 'Does it help to see the code run? Making AI code cheaper to validate by execution reduces over- and under-reliance and improves correct evaluation. The aids were live runtime values, or tests that clarify intent. The row draws on 17 participants with a 2023 assistant, and on 15 programmers with four 2023 models, and it does not name the models.',
            claimId: 'ai_code_review-23',
            check: { statement: 'With 2023 assistants, live runtime values or tests improved correct evaluation of AI code.', verdict: 'True' },
            badge: 'Two small 2023 samples, models not named',
        },
        {
            heading: 'A cheap check against a costly one',
            text: 'Why would an explanation help at all? Overreliance on an AI answer falls when checking the answer becomes cheaper, and it rises as the task gets harder. So an explanation helps only when it cuts the cost of verification. The row draws on five maze-task studies with 731 participants in 2022, with a simulated AI, in one paper. These are maze tasks, not code, and the row is consistent with the finding on code above.',
            claimId: 'ai_code_review-82',
            check: { statement: 'In 2022 maze tasks, overreliance on an AI answer rose as checking the answer became cheaper.', verdict: 'False' },
            badge: 'Maze tasks, 731 participants, 2022, simulated AI',
        },
    ],
    myth: {
        claimId: 'ai_code_review-75',
        heading: 'The myth of the model\'s own doubt',
        text: 'The belief goes like this: the model\'s own token probabilities show a reviewer where generated code is likely to be wrong. We searched the research for this belief and found it contradicted. The technique was proposed and shipped. Highlighting by generation probability did no better than no highlighting.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team reviews AI code completions and plans three aids. It will color the tokens that the model was least sure of, and review the code by reading it only. It will also add an explanation to each hard suggestion, with no change to the cost of the check. What do you do?',
        hook: true,
        options: [
            {
                text: 'Color the tokens that the model was least sure of.',
                claimId: 'ai_code_review-74',
                feedback: 'The finding "Likely edits against the model\'s least-sure tokens" rules this out.',
            },
            {
                text: 'Review the code by reading it, with no runtime values or tests.',
                claimId: 'ai_code_review-23',
                feedback: 'The finding "Code you can run against code you only read" rules this out.',
            },
            {
                text: 'Add an explanation that leaves the check as costly as before.',
                claimId: 'ai_code_review-82',
                feedback: 'The finding "A cheap check against a costly one" rules this out, in maze tasks with a simulated AI.',
            },
            {
                text: 'Make each check cheaper: show runtime values or tests, and highlight the tokens that a programmer is likely to edit.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover trust in an insecure AI suggestion after a warning, which the security ledger grades, or when a suggestion gets used.',
        seeLessonId: 'when-a-suggestion-gets-used',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz850Lessons = [exports.whatAcceptanceMeasures, exports.explanationsAndSummaries, exports.cheaperToCheck];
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
        alt: 'Most inline AI suggestions go unused: over 75 percent of the suggestions that a developer looks at are discarded, in eye tracking on 33 professional and student developers in a study published in 2026. When a suggestion arrives decides whether it is used: proactive suggestions at workflow boundaries drew 52 percent engagement, and mid-task ones were dismissed 62 percent of the time, in a 2026 production IDE study and 2023 Copilot telemetry. AI-generated comments attached to a code suggestion raise how much of the code programmers adopt, whatever their expertise, in one 2025 study of 173 programmers on JavaScript tasks. The rows do not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sample and years'],
            // QUIZ-851. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Suggestions used against suggestions discarded', 'Over 75 percent of the inline suggestions that a developer looks at are discarded', 'Eye tracking on 33 professional and student developers, 2026, models not named'],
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
            text: 'How many of the suggestions that you look at do you use? Most inline AI suggestions go unused: over 75 percent of the suggestions that a developer looks at are discarded. The figure comes from eye tracking on 33 professional and student developers in a study published in 2026. A survey of 410 developers adds that initial suggestions are not accepted at a high rate. The row does not name the tools or the models.',
            claimId: 'ai_code_review-25',
            check: { statement: 'In an eye tracking study published in 2026, developers used most of the inline AI suggestions that they looked at.', verdict: 'False' },
            badge: '33 professional and student developers, 2026',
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
                question: 'Inline AI suggestions that a developer looked at, in eye tracking on 33 professional and student developers in a study published in 2026: over how many percent were discarded?',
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
    title: 'Where a review makes you look',
    claimIds: ['ai_code_review-15', 'ai_code_review-61', 'ai_code_review-27', 'ai_code_review-45'],
    // QUIZ-1417. The lesson that the player plays. The pages that `order` leaves out stay here until QUIZ-1419.
    bet: { saidIn: 'Said before a merge', belief: 'I checked every line the AI flagged. We\'re good to merge.' },
    play: {
        toy: 'move-the-lens',
        study: 'When 29 professional developers started from an AI\'s review, they found more small problems, no more serious ones, and saved no time.',
        claimId: 'ai_code_review-15',
        note: 'The file is made up. The study used a 2024 AI reviewer.',
    },
    decide: {
        who: 'Tom',
        ask: 'The AI left six comments on Ana\'s payment change, and I\'ve fixed all six. Can I merge it?',
        job: {
            title: 'Ten payment changes',
            unit: 'merged clean',
            before: { label: 'Only the flags fixed', good: 6 },
            after: { label: 'The whole change read too', good: 9 },
        },
        options: [
            {
                text: 'Yes. Every comment is fixed.',
                reply: 'I merged it. Two customers were charged twice last night, and none of the six comments was about that line.',
            },
            {
                text: 'Not yet. Read the whole change yourself first.',
                reply: 'Found one. If the page reloads, it charges the card again. That line wasn\'t on the list.',
                right: true,
            },
            {
                text: 'Run the AI reviewer once more.',
                reply: 'Four new comments, all about names. Nobody has read the payment line yet.',
            },
        ],
        walkedIn: 'I checked everything it flagged, so it\'s fine.',
        leaving: 'Its list shows you where the AI looked. Read the rest yourself.',
    },
    prove: ['ai_code_review-15'],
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
        seeLessonId: 'models-judging-code',
    },
    order: ['bet', 'play', 'decide', 'close', 'sources'],
};
exports.quiz851Lessons = [exports.whenASuggestionGetsUsed, exports.settingUpTheReviewer, exports.startingFromAnAiReview];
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
        alt: 'Three cards. LLM reviewers judged correctly whether generated code was correct only about two times in three, and worse without the problem description. Overall, GPT-4o was at 68.5 and Gemini 2.0 Flash at 63.9 percent on 492 generated code blocks in 2025. LLMs often misclassified correct code as defective, and prompts that require an explanation and a fix raised the misjudgment rate, for several 2025 models in one study. A reviewer from another model family was not significantly better than the same model in a fresh session, with three 2026 reviewer models.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides of one row. Which side did better?',
            bins: ['The first one did better', 'The second one did better', 'Not significantly better'],
            // QUIZ-852. The recap after the findings, one card for each finding, in their order. The -110 card takes the form "B, against A" so that each bin gets a card (QUIZ-771-2). The -48 card takes its first clause (QUIZ-758-1).
            cards: [
                { label: 'Judging generated code: without the problem description, against with it', bin: 1, result: 'The judges did worse without the problem description. Overall, GPT-4o was at 68.5 and Gemini 2.0 Flash at 63.9 percent on 492 code blocks in 2025.' },
                { label: 'Judging correct code: a prompt without that requirement, against a prompt that asks for an explanation and a fix', bin: 0, result: 'The prompt that asks for an explanation and a fix raised the misjudgment rate, for several 2025 models in one study.' },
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
        notCovered: 'This lesson does not cover how AI reviewers do on real pull requests.',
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
                text: 'The row also reports that recall on performance bugs was near zero. The lesson on code that passes and runs slow covers how such code looks.',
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
            text: 'What does an AI reviewer that filters its own comments deliver? Industrial AI reviewers that filter their own comments for precision reached about 75 percent precision. The code changed after 38.7 percent of the comments, and the reviewers cut human-written comments by about a third. The row draws on BitsAI-CR at ByteDance in 2025 and RovoDev at Atlassian over one year in 2026, and the teams that built them reported both. The row does not name the models.',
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
                question: 'Two industrial AI reviewers that filter their own comments, BitsAI-CR and RovoDev, in one row: after what percent of the comments did the code change?',
                min: 0, max: 100, low: 38.7, high: 38.7, unit: '%', claimId: 'ai_code_review-96',
                reveal: 'The code changed after 38.7 percent of the comments.',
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
        seeLessonId: 'comments-that-lead-to-change',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz852Lessons = [exports.modelsJudgingCode, exports.aiReviewersOnRealPullRequests, exports.falseAlarmsAndFilters];
// ---- QUIZ-853: lessons 28 to 30, AI Reviewers and Pull Request Outcomes. ----
exports.commentsThatLeadToChange = {
    id: 'comments-that-lead-to-change',
    area: 'ai_code_review',
    title: 'Comments that lead to change',
    claimIds: ['ai_code_review-26', 'ai_code_review-95', 'ai_code_review-113', 'ai_code_review-98'],
    headings: {
        idea: 'Does the Bot Earn Its Place?',
        show: 'Which Bot Comments Lead to a Change',
        apply: 'Setting Up the Review Bot',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team adds an AI review bot to its pull requests, and the bot starts to post comments. Some comments get a code change, and many get a polite nod and nothing else. You want the bot to earn its place, so you plan how it writes and how you judge it. Which comments lead to a change, and how do you tell that the bot helps? This lesson looks at AI review comments, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Whether an AI review comment leads to a code change depends on its form: concise comments with an inline code suggestion are acted on, and long, complex ones are not, in 22,000 comments from 16 review actions and 54,791 comments from five 2025 agents. With RevMate at Mozilla and Ubisoft in 2024, generated comments about refactoring were accepted far more often than comments about functionality, about 18 against 5 percent, and few were accepted overall. On 4,532 AIDev agent pull requests in 2026, more review bot comments went with a longer time to resolve and a lower average relevance, as an association only. At Beko in 2026, whether developers acted on a bot comment reflected workflow pressure as much as comment quality, so resolution rates are a noisy measure of usefulness.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Tools and years'],
            // QUIZ-853. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Short comments with code against long ones', 'Concise comments with an inline code suggestion are acted on, and long, complex ones are not', '16 review actions and five 2025 agents, models not named'],
                ['Refactoring comments against functionality comments', 'About 18 against 5 percent accepted, and few accepted overall', 'RevMate at Mozilla and Ubisoft, 2024, one study'],
                ['Many bot comments against few, on agent pull requests', 'More comments went with a longer time to resolve and lower average relevance', 'AIDev, 2026, one study, association only'],
                ['Resolution rate against usefulness', 'Acting on a comment reflects workflow pressure as much as quality, so the rate is a noisy measure', 'Beko, 2026, one study, bot not named'],
            ],
            claimIds: ['ai_code_review-26', 'ai_code_review-95', 'ai_code_review-113', 'ai_code_review-98'],
        },
    },
    // QUIZ-853. From the reader's own case (the form of one comment), to its subject, to the number of comments, to the limits of the measure.
    findings: [
        {
            heading: 'Short comments with code against long ones',
            text: 'Which AI review comments get acted on? Whether an AI review comment leads to a code change depends on its form. Concise comments that carry an inline code suggestion are acted on, and long, complex ones are not. The row draws on 22,000 comments from 16 review actions, and on 54,791 comments from five 2025 agents. It does not name the models.',
            claimId: 'ai_code_review-26',
            check: { statement: 'In two studies of AI review comments, long and complex comments led to a code change most often.', verdict: 'False' },
            badge: '16 review actions, 2025 agents, models not named',
        },
        {
            heading: 'Refactoring comments against functionality comments',
            text: 'Does the subject of a comment matter as well? Generated review comments about refactoring are accepted far more often than comments about functionality, about 18 against 5 percent. Few generated comments are accepted overall. One study found this with the RevMate tool at Mozilla and Ubisoft, on 587 patch reviews in 2024, and the row does not name the model. The accepted comments were as likely as human comments to lead to a revision.',
            claimId: 'ai_code_review-95',
            check: { statement: 'In one 2024 study of RevMate, most generated review comments were accepted.', verdict: 'False' },
            badge: 'RevMate, 2024, one study, model not named',
        },
        {
            heading: 'Many bot comments against few, on agent pull requests',
            text: 'Is more feedback from the bot better? The more comments a review bot leaves on an agent pull request, the longer the pull request takes to resolve. The average relevance of the comments is also lower. One 2026 study found this in 7,416 reviewer-bot comments on 4,532 pull requests from the AIDev dataset, and the row does not name the bots or their models. The result is an association only, and comment quality itself showed no link to the outcome.',
            claimId: 'ai_code_review-113',
            check: { statement: 'In a 2026 AIDev study, more bot comments went with faster resolution of agent pull requests.', verdict: 'False' },
            badge: 'AIDev, 2026, one study, association only',
        },
        {
            heading: 'Resolution rate against usefulness',
            text: 'Can you judge the bot by how often developers resolve its comments? Whether developers act on a review bot\'s comment reflects workflow pressure as much as the quality of the comment. So resolution rates are a noisy measure of usefulness. One 2026 study at Beko used 2,604 labelled bot comments and a director interview, and the row does not name the bot or its model.',
            claimId: 'ai_code_review-98',
            check: { statement: 'At Beko in 2026, the resolution rate of bot comments was a clean measure of usefulness.', verdict: 'False' },
            badge: 'Beko, 2026, one study, bot not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Generated review comments about refactoring, with RevMate at Mozilla and Ubisoft in 2024: how many percent were accepted?',
                min: 0, max: 100, low: 18, high: 18, unit: '%', claimId: 'ai_code_review-95',
                reveal: 'About 18 percent of the refactoring comments were accepted.',
            },
            {
                question: 'In the same 2024 study, generated review comments about functionality: how many percent were accepted?',
                min: 0, max: 100, low: 5, high: 5, unit: '%', claimId: 'ai_code_review-95',
                reveal: 'About 5 percent of the functionality comments were accepted.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team adds an AI review bot to its pull requests. The plan is to let it write long, full comments, to judge it by its functionality comments, and to let it comment as often as it likes on agent pull requests. You plan to measure its value by the share of its comments that developers resolve. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the bot write long, full comments, so that each one explains its point in depth.',
                claimId: 'ai_code_review-26',
                feedback: 'The finding "Short comments with code against long ones" rules this out.',
            },
            {
                text: 'Judge the bot by its functionality comments, because developers accept those most often.',
                claimId: 'ai_code_review-95',
                feedback: 'The finding "Refactoring comments against functionality comments" rules this out.',
            },
            {
                text: 'Let the bot comment as often as it likes, because more comments help the pull request along.',
                claimId: 'ai_code_review-113',
                feedback: 'The finding "Many bot comments against few, on agent pull requests" rules this out.',
            },
            {
                text: 'Measure the value of the bot by the share of its comments that developers resolve.',
                claimId: 'ai_code_review-98',
                feedback: 'The finding "Resolution rate against usefulness" rules this out.',
            },
            {
                text: 'Ask for short comments with an inline code suggestion, keep the count low, and judge the bot by more than its resolution rate.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how often AI reviewer suggestions are adopted against human ones, or the false alarms of AI reviewers.',
        seeLessonId: 'ai-suggestions-against-human-ones',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aiSuggestionsAgainstHumanOnes = {
    id: 'ai-suggestions-against-human-ones',
    area: 'ai_code_review',
    title: 'AI suggestions against human ones',
    claimIds: ['ai_code_review-29', 'ai_code_review-50', 'ai_code_review-31', 'ai_code_review-46'],
    headings: {
        idea: 'A Colleague That Never Gets Tired?',
        show: 'AI Reviewers Against Human Reviewers',
        apply: 'Working With a Review Agent',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team now has two kinds of reviewer: colleagues and a code review agent. The agent never gets tired, never sighs at a long diff, and answers in seconds. It is tempting to treat its suggestions as you treat a colleague\'s, and to let it take the small pull requests alone. How do its suggestions compare with human ones? This lesson looks at AI suggestions against human ones, in studies from 2025 to 2026.',
    show: {
        illustrative: false,
        alt: 'In a 2026 study of 278,790 review conversations across 300 projects, suggestions from AI reviewers were adopted at a significantly lower rate than human suggestions, over half of the unadopted ones were incorrect or fixed another way, and adopted ones added more complexity and size. In 2025 interviews with 20 engineers about ChatGPT-4o reviews, engineers found LLM feedback less emotionally costly than peer feedback, but its excess detail raised their cognitive load, and they adopted it only as far as they trusted it and it had the context. On 3,109 AIDev pull requests from 2025 agents, pull requests reviewed only by code review agents merged at 45.2 percent against 68.37 percent for human-only review.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Data and years'],
            // QUIZ-853. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['AI reviewer suggestions against human reviewer suggestions', 'Adopted at a significantly lower rate, over half of the unadopted ones incorrect or fixed another way, adopted ones add complexity and size', '278,790 review conversations, 300 projects, 2026, models not named'],
                ['LLM feedback against peer feedback, as engineers tell it', 'Less emotionally costly, but excess detail raises cognitive load, and adopted only as far as trusted and given the context', '20 engineers, ChatGPT-4o, 2025, self-report'],
                ['Agent-only review against human-only review', '45.2 percent merged against 68.37 percent, and 12 of 13 agents had an average signal ratio below 60 percent', '3,109 AIDev pull requests, 2025 agents'],
            ],
            claimIds: ['ai_code_review-29', 'ai_code_review-50', 'ai_code_review-31'],
        },
    },
    // QUIZ-853. From the reader's own case (one suggestion), to how engineers take the feedback, to a pull request that only an agent reviews.
    findings: [
        {
            heading: 'AI reviewer suggestions against human reviewer suggestions',
            text: 'Does a suggestion from an AI reviewer land as often as one from a person? Suggestions from AI reviewers are adopted at a significantly lower rate than the suggestions of human reviewers. Over half of the unadopted ones are incorrect or fixed another way, and the adopted ones add more complexity and size. A 2026 study found this in 278,790 review conversations across 300 projects, and the row does not name the models. A second source adds that incorrect suggestions are the leading reason that the comments of 2025 agents stay unresolved.',
            claimId: 'ai_code_review-29',
            check: { statement: 'In a 2026 study, AI reviewer suggestions were adopted at a lower rate than human ones.', verdict: 'True' },
            badge: '2026 study, 300 projects, models not named',
        },
        {
            heading: 'LLM feedback against peer feedback, as engineers tell it',
            text: 'How do engineers take review feedback from an LLM? Engineers find LLM review feedback less emotionally costly than peer feedback. Its excess detail raises their cognitive load, and they adopt it only as far as they trust it and it has the context. Interviews with 20 engineers about ChatGPT-4o reviews found this, in two 2025 studies by the same authors, so the two are not independent. The finding is self-report.',
            claimId: 'ai_code_review-50',
            check: { statement: 'In 2025 interviews on ChatGPT-4o reviews, engineers said its extra detail lowered their cognitive load.', verdict: 'False' },
            badge: '20 engineers, ChatGPT-4o, 2025, self-report',
        },
        {
            heading: 'Agent-only review against human-only review',
            text: 'What happens when only an agent reviews the pull request? Pull requests reviewed only by code review agents merged at 45.2 percent, against 68.37 percent for human-only review. In the same data, 12 of 13 agents had an average signal ratio below 60 percent. The row draws on 3,109 pull requests from 2025 agents in the AIDev dataset, and it does not name the models.',
            claimId: 'ai_code_review-31',
            check: { statement: 'On 3,109 AIDev pull requests of 2025 agents, agent-only review merged more often than human-only review.', verdict: 'False' },
            badge: 'AIDev, 2025 agents, 3,109 pull requests',
            withMyth: true,
            aside: {
                heading: 'Not a random split',
                text: 'The pull requests did not go to agent-only review at random. Outside AIDev, one enterprise saw merge and revert rates hold steady as automated review overtook human review. Another source finds that agent review and merge trends flip under equally defensible analysis choices.',
            },
        },
    ],
    myth: {
        claimId: 'ai_code_review-46',
        heading: 'The myth of the hands-off review agent',
        text: 'The belief goes like this: code review agents can handle most pull requests without human involvement. We searched the research for this belief and found it contradicted. An industry claim of 80 percent is quoted in a 2026 study, and that study contradicts it with a 23-point lower merge rate and low-signal feedback. Another study finds AI suggestions adopted less and wrong more often than human ones.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Pull requests of 2025 agents in the AIDev dataset, reviewed only by code review agents: how many percent merged?',
                min: 0, max: 100, low: 45.2, high: 45.2, unit: '%', claimId: 'ai_code_review-31',
                reveal: '45.2 percent merged after agent-only review.',
            },
            {
                question: 'The same AIDev pull requests, reviewed only by humans: how many percent merged?',
                min: 0, max: 100, low: 68.37, high: 68.37, unit: '%', claimId: 'ai_code_review-31',
                reveal: '68.37 percent merged after human-only review.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team adds a code review agent beside its human reviewers. The plan is to adopt its suggestions as you adopt a colleague\'s, to ask it for the most detailed reviews it can write, and to let it review the small pull requests alone. What do you do?',
        hook: true,
        options: [
            {
                text: 'Adopt the agent\'s suggestions as you adopt a colleague\'s, because both are review suggestions.',
                claimId: 'ai_code_review-29',
                feedback: 'The finding "AI reviewer suggestions against human reviewer suggestions" rules this out.',
            },
            {
                text: 'Ask the agent for the most detailed reviews it can write, so that nothing is missed.',
                claimId: 'ai_code_review-50',
                feedback: 'The finding "LLM feedback against peer feedback, as engineers tell it" rules this out.',
            },
            {
                text: 'Let the agent review the small pull requests alone, with no human reviewer.',
                claimId: 'ai_code_review-31',
                feedback: 'The finding "Agent-only review against human-only review" argues against this. The comparison is not a random split.',
            },
            {
                text: 'Check each agent suggestion before you adopt it, give the agent the context of the change, and keep a human reviewer on each pull request.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover who reviews agent pull requests across a project, or why such pull requests merge.',
        seeLessonId: 'who-reviews-agent-pull-requests',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whoReviewsAgentPullRequests = {
    id: 'who-reviews-agent-pull-requests',
    area: 'ai_code_review',
    title: 'Who reviews agent pull requests',
    claimIds: ['ai_code_review-32', 'ai_code_review-60'],
    headings: {
        idea: 'Is a Merge Proof That Someone Looked?',
        show: 'Who Reviews Agent Pull Requests',
        apply: 'Planning the Review',
        close: 'Boss fight',
    },
    idea: 'Suppose that your project accepts pull requests from coding agents, and the list of merged changes grows every week. Each merged change went through review, or so everyone assumes. Nobody checks who the reviewer was, because a merge feels like proof that someone looked. Who reviews agent pull requests, and what happens to the reviewers when the count goes up? This lesson looks at the review of agent pull requests, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'On the AIDev dataset of 2024 to 2025 agents, most AI-generated pull requests received no human review, and the reviews they did receive were dominated by AI agents; one analysis found 75.8 percent without a recorded human review. At one company from 2024 to 2026, with 802 developers and 196,212 pull requests, an enterprise mandate doubled merged pull requests per engineer, roughly doubled each reviewer\'s load and moved most review to automation, while merge and revert rates held steady.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Data and years'],
            // QUIZ-853. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Human review against no human review, on AIDev', 'Most agent pull requests had no human review, and AI agents dominated the reviews they got', 'AIDev, 2024 to 2025 agents, three analyses'],
                ['Before and after an enterprise AI mandate', 'Merged pull requests per engineer doubled, reviewer load roughly doubled, most review moved to automation, merge and revert rates held steady', 'One company, 2024 to 2026, one study'],
            ],
            claimIds: ['ai_code_review-32', 'ai_code_review-60'],
        },
    },
    // QUIZ-853. From the reader's own case (an agent pull request in open source), to the reviewers of one company under a mandate.
    findings: [
        {
            heading: 'Human review against no human review, on AIDev',
            text: 'Who reviews an agent pull request in open source? Most AI-generated pull requests receive no human review, and the reviews that they do receive are dominated by AI agents. One analysis found 75.8 percent without a recorded human review. The row draws on three analyses of the AIDev dataset of 2024 to 2025 agents, which are not independent samples, and it does not name the models. Another study confirmed the pattern on AIDev with code ownership added.',
            claimId: 'ai_code_review-32',
            check: { statement: 'On AIDev, most pull requests from 2024 to 2025 agents had a human review.', verdict: 'False' },
            badge: 'AIDev, 2024 to 2025 agents, three analyses',
        },
        {
            heading: 'Before and after an enterprise AI mandate',
            text: 'What happens to the reviewers when a company pushes AI adoption? Under an enterprise mandate, AI adoption doubled the merged pull requests per engineer and roughly doubled the load of each reviewer. It moved most review to automation, while merge and revert rates held steady. One study found this at one company, with 802 developers and 196,212 pull requests from 2024 to 2026 and mixed model generations. It is the one result on agent pull requests outside open source in the ledger.',
            claimId: 'ai_code_review-60',
            check: { statement: 'At one company from 2024 to 2026, an AI mandate roughly doubled the load of each reviewer.', verdict: 'True' },
            badge: 'One company, 2024 to 2026, one study',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your company pushed AI adoption this year. The dashboard now shows that a person reviewed a smaller share of the pull requests than last year. Your manager asks why. Find the reason.',
        illustrative: true,
        clues: [
            {
                label: 'The pull request count', claimId: 'ai_code_review-60',
                text: 'In a company study from 2024 to 2026, an AI mandate doubled the merged pull requests per engineer.',
            },
            {
                label: 'The merge and revert rates', claimId: 'ai_code_review-60',
                text: 'In the same company study, merge and revert rates held steady.',
            },
            {
                label: 'The AIDev analyses', claimId: 'ai_code_review-32',
                text: 'On AIDev, most pull requests from 2024 to 2025 agents had no human review, and AI agents dominated the reviews that they got.',
            },
            {
                label: 'The review load', claimId: 'ai_code_review-60',
                text: 'In the company study, the load of each reviewer roughly doubled, and most review moved to automation.',
            },
        ],
        suspects: ['Fewer pull requests to review', 'Reviewers rejected more of the code', 'Most review moved to automation'],
        culprit: 2,
        solution: 'Most review moved to automation. The merged pull requests per engineer doubled, which argues against fewer pull requests, and merge and revert rates held steady, which argues against more rejections. In the company study, most review moved to automation, and on AIDev, AI agents dominated the reviews of agent pull requests.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company asks every engineer to use AI agents, and the agent pull requests start to arrive. The plan is to take each agent pull request as reviewed by a person. It also plans no extra review capacity, because the merge and revert rates look steady. What do you do?',
        hook: true,
        options: [
            {
                text: 'Take each agent pull request as reviewed by a person.',
                claimId: 'ai_code_review-32',
                feedback: 'The finding "Human review against no human review, on AIDev" rules this out.',
            },
            {
                text: 'Plan no extra review capacity, because the merge and revert rates look steady.',
                claimId: 'ai_code_review-60',
                feedback: 'The finding "Before and after an enterprise AI mandate" rules this out.',
            },
            {
                text: 'Record who reviewed each agent pull request, and plan reviewer capacity for the added load.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why agent pull requests merge, or whether a merged one is correct.',
        seeLessonId: 'why-agent-pull-requests-merge',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz853Lessons = [exports.commentsThatLeadToChange, exports.aiSuggestionsAgainstHumanOnes, exports.whoReviewsAgentPullRequests];
// ---- QUIZ-854: lessons 31 to 33, Pull Request Outcomes. ----
exports.whyAgentPullRequestsMerge = {
    id: 'why-agent-pull-requests-merge',
    area: 'ai_code_review',
    title: 'Why agent pull requests merge',
    claimIds: ['ai_code_review-33', 'ai_code_review-35', 'ai_code_review-36', 'ai_code_review-54'],
    headings: {
        idea: 'Which Agent Pull Requests Make It?',
        show: 'What Moves a Merge',
        apply: 'Reading the Odds of a Merge',
        close: 'Boss fight',
    },
    idea: 'Suppose that a coding agent opens pull requests in your repository, next to the ones that your team writes. Some of them merge, and some of them sit until somebody closes them. You want to know which ones will make it before you give an afternoon to a review. This lesson looks at why agent pull requests merge or do not merge, in studies of 2025 agents.',
    show: {
        illustrative: false,
        alt: 'Agent-authored pull requests merge less often than human ones in the same repositories, worst on bug-fix and performance tasks and best on documentation and CI, with Codex, Copilot, Cursor, Claude Code and Devin in 2025 on AIDev. Rejected agent pull requests fail in repetitive, predictable ways, mostly incomplete implementation, specification mismatch and inadequate tests, in 2025 samples whose models the row does not name. Small agent pull requests with engaged, quick reviewers are more likely to integrate, and large change sizes lower the odds of a merge, with 2025 agents on AIDev. Whether an agent pull request will merge can be predicted at creation from its description and metadata, and in one source of the row repository context was the strongest signal while agent identity added almost nothing.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card names a measure, then two sides. Which side came out ahead on that measure?',
            bins: ['The first side came out ahead', 'The second side came out ahead'],
            // QUIZ-854. The recap after the findings, one card for each finding, in their order. Measure first in each label (QUIZ-761-2). -35 and -54 have no second side in the claim, so -35 takes "other reasons" from its "mostly" and -54 takes the pair that its boundary measures (QUIZ-759-1).
            cards: [
                { label: 'Merge rate: agent pull requests, against human ones in the same repositories', bin: 1, result: 'Agent pull requests merged less often, worst on bug fixes and performance, with 2025 agents on AIDev.' },
                { label: 'Share of rejections: incomplete work, specification mismatch and inadequate tests, against other reasons', bin: 0, result: 'Most rejected agent pull requests failed for these reasons, in 2025 samples whose models the row does not name.' },
                { label: 'Odds of a merge: small pull requests with engaged, quick reviewers, against large ones', bin: 0, result: 'Small pull requests were more likely to integrate, and large change sizes lowered the odds, with 2025 agents on AIDev.' },
                { label: 'Signal for a merge forecast: repository context, against agent identity', bin: 0, result: 'The merge was predictable at creation. In one source, repository context was the strongest signal, and agent identity added almost nothing.' },
            ],
        },
    },
    // QUIZ-854. From the reader's own case (do agent pull requests merge at all), to why the rejected ones fail, to the size of the change, to a forecast at creation.
    findings: [
        {
            heading: 'Agent pull requests against human ones in the same repositories',
            text: 'Do agent pull requests merge as often as the ones that people write? Agent-authored pull requests merge less often than human ones in the same repositories. They do worst on bug-fix and performance tasks, and best on documentation and CI. The agents were Codex, Copilot, Cursor, Claude Code and Devin in 2025, and the row does not name the models behind these products. All three sources of the row use the AIDev dataset.',
            claimId: 'ai_code_review-33',
            check: { statement: 'In AIDev studies of 2025 agents, agent pull requests merged more often than human ones in the same repositories.', verdict: 'False' },
            badge: '2025 agents on AIDev, models not named',
            aside: {
                heading: 'Outside the AIDev Dataset',
                text: 'This row and the row on change size use the AIDev dataset. Outside AIDev, one enterprise saw merge and revert rates hold steady as automated review overtook human review. Another source finds that agent review and merge trends flip under equally defensible analysis choices. So these directions come from one dataset.',
            },
        },
        {
            heading: 'The reasons behind rejected agent pull requests',
            text: 'When an agent pull request is rejected, what went wrong? Rejected agent pull requests fail in repetitive, predictable ways. Most of them fail for an incomplete implementation, a mismatch with the specification or inadequate tests. The row draws on 1,779 rejected pull requests, 306 rejected fixes and 12,433 agent pull requests, all from 2025 agents that it does not name.',
            claimId: 'ai_code_review-35',
            check: { statement: 'In studies of 2025 agents, rejected agent pull requests mostly failed for random, one-off reasons.', verdict: 'False' },
            badge: '2025 agents, three samples, models not named',
        },
        {
            heading: 'Small agent pull requests against large ones',
            text: 'Does the size of the change matter to the merge? Small agent pull requests with engaged, quick reviewers are more likely to integrate, and large change sizes lower the odds of a merge. The row draws on a logistic regression, association rules and 33,000 pull requests, all on the AIDev dataset with 2025 agents. It does not name the agents or their models.',
            claimId: 'ai_code_review-36',
            check: { statement: 'On AIDev in 2025, large agent pull requests had higher odds of a merge than small ones.', verdict: 'False' },
            badge: '2025 agents, three analyses, models not named',
        },
        {
            heading: 'A merge forecast from the description and metadata',
            text: 'Can you tell at creation whether an agent pull request will merge? Whether it will merge can be predicted at creation from its description and metadata. The small, expensive tail of review effort can be predicted from patch size and file types. On 33,707 AIDev pull requests, a review-effort model reached an AUC of 0.96, and acceptance models in a second source scored above an F1 of 0.95. Comment counts and time to merge were only modestly predictable, and the row names 2025 agents but no models.',
            claimId: 'ai_code_review-54',
            check: { statement: 'In studies of 2025 agents, the merge of an agent pull request was predictable at creation.', verdict: 'True' },
            badge: '2025 agents, three sources, models not named',
            aside: {
                heading: 'Agent Identity Against Repository Context',
                text: 'A third source of the row predicts merges at 82 percent accuracy from 31,284 pull requests. In that source, the agent identity added almost nothing. The repository context was the strongest signal.',
            },
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'A coding agent opens pull requests in your repository. Your plan is to treat them like human pull requests on every task, and to close each rejected one as bad luck. One of them is large, and it can wait for a reviewer with time next week. You also plan to judge its chance of a merge only after the review ends. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect the agent pull requests to merge as often as human ones, whatever the task.',
                claimId: 'ai_code_review-33',
                feedback: 'The finding "Agent pull requests against human ones in the same repositories" rules this out.',
            },
            {
                text: 'Close each rejected agent pull request as bad luck, because one failure tells you nothing about the next.',
                claimId: 'ai_code_review-35',
                feedback: 'The finding "The reasons behind rejected agent pull requests" rules this out.',
            },
            {
                text: 'Let the large change wait for a slow reviewer, because size and review speed do not change the odds of a merge.',
                claimId: 'ai_code_review-36',
                feedback: 'The finding "Small agent pull requests against large ones" rules this out.',
            },
            {
                text: 'Wait for the review to end before you judge the chance of a merge, because nothing at creation predicts it.',
                claimId: 'ai_code_review-54',
                feedback: 'The finding "A merge forecast from the description and metadata" rules this out.',
            },
            {
                text: 'Check each agent pull request at creation for the common rejection reasons, keep it small, and give it a quick, engaged reviewer.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a merged agent pull request is correct.',
        seeLessonId: 'merged-is-not-correct',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.mergedIsNotCorrect = {
    id: 'merged-is-not-correct',
    area: 'ai_code_review',
    title: 'Merged is not correct',
    claimIds: ['ai_code_review-34', 'ai_code_review-52', 'ai_code_review-47'],
    headings: {
        idea: 'Is a Merge a Stamp of Approval?',
        show: 'What a Merge Leaves Open',
        apply: 'Checking After the Merge',
        close: 'Boss fight',
    },
    idea: 'Suppose that an agent pull request merged last week, and the ticket closed with it. Many of us read a merge as a stamp that says the code works. A reviewer looked, the checks passed, and the work is done. This lesson asks what a merge tells you about agent code, in studies of 2025 agents.',
    show: {
        illustrative: false,
        alt: 'A merge outcome does not measure whether agent code is correct: only 35.7 percent of rejections were clear agent failures, repository popularity moved the merge rate from 91.58 to 60.05 percent, and merged fixes often did not deliver, with 2025 agents that the row does not name. A merged agent pull request often still needed human work: 45.1 percent of merged Claude Code pull requests required further changes, and 15.4 percent of merged agentic pull requests needed explicit reviewer feedback or commits, in 2025.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Agents and years'],
            // QUIZ-854. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A merge outcome against a correct fix', '35.7 percent of rejections were clear agent failures, repository popularity moved the merge rate from 91.58 to 60.05 percent, and merged fixes often did not deliver', '2025 agents, models not named'],
                ['A merged agent pull request against finished work', '45.1 percent of merged Claude Code pull requests required further changes, and 15.4 percent of merged agentic pull requests needed explicit reviewer feedback or commits', 'Claude Code and other 2025 agents, models not named'],
            ],
            claimIds: ['ai_code_review-34', 'ai_code_review-52'],
        },
    },
    // QUIZ-854. From the reader's own case (does the merge prove the code), to the human work that a merged pull request still needs.
    findings: [
        {
            heading: 'A merge outcome against a correct fix',
            text: 'Does a merge tell you that the agent got the code right? A merge outcome does not measure whether agent code is correct. Only 35.7 percent of rejections were clear agent failures, and repository popularity moved the merge rate from 91.58 to 60.05 percent. Merged fixes often did not deliver. The row draws on 9,799 human-reviewed pull requests, 2.7 million pull requests and re-executed performance fixes, all from 2025 agents that it does not name.',
            claimId: 'ai_code_review-34',
            check: { statement: 'In studies of 2025 agents, the merge outcome of an agent pull request measured whether its code was correct.', verdict: 'False' },
            badge: '2025 agents, three samples, models not named',
            withMyth: true,
        },
        {
            heading: 'A merged agent pull request against finished work',
            text: 'Once it merges, is the work of the agent done? A merged agent pull request often still needed human work. 45.1 percent of merged Claude Code pull requests required further changes, in a sample of 567 Claude Code pull requests in 157 projects in 2025. Separately, 15.4 percent of merged agentic pull requests needed explicit reviewer feedback or commits, in 9,799 human-reviewed pull requests from 2025 agents. Claude Code is a product, and the row does not name the models.',
            claimId: 'ai_code_review-52',
            check: { statement: 'In 2025, 45.1 percent of merged Claude Code pull requests required further changes.', verdict: 'True' },
            badge: 'Claude Code and 2025 agents, models not named',
        },
    ],
    myth: {
        claimId: 'ai_code_review-47',
        heading: 'The myth of the merge as proof',
        text: 'The belief goes like this: a merged AI-generated pull request shows that its code is correct. We searched the research for this belief and found it contradicted. Merge tracks the repository\'s history with the agent, not the content of the fix. Integration follows contextual fit and maintainer trust.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Rejected agent pull requests in 2025 studies: how many percent of the rejections were clear agent failures?',
                min: 0, max: 100, low: 35.7, high: 35.7, unit: '%', claimId: 'ai_code_review-34',
                reveal: 'Only 35.7 percent of the rejections were clear agent failures. The row does not name the models.',
            },
            {
                question: 'Merged Claude Code pull requests in 2025: how many percent required further changes?',
                min: 0, max: 100, low: 45.1, high: 45.1, unit: '%', claimId: 'ai_code_review-52',
                reveal: '45.1 percent of the merged Claude Code pull requests required further changes, in 157 projects.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'An agent pull request merged last week, and the ticket closed with it. Your plan is to count the merge as proof that the fix works. You also plan to book no more human time for the change. What do you do?',
        hook: true,
        options: [
            {
                text: 'Count the merge as proof that the fix works, because the merge outcome measures whether the code is correct.',
                claimId: 'ai_code_review-34',
                feedback: 'The finding "A merge outcome against a correct fix" rules this out.',
            },
            {
                text: 'Book no more human time for the change, because a merged agent pull request is finished work.',
                claimId: 'ai_code_review-52',
                feedback: 'The finding "A merged agent pull request against finished work" rules this out.',
            },
            {
                text: 'Check the merged change against its goal, for example run the fix again, and keep reviewer time for follow-up changes.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why agent pull requests stall in review, or the reverts and costs that come after a merge.',
        seeLessonId: 'pull-requests-that-stall',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.pullRequestsThatStall = {
    id: 'pull-requests-that-stall',
    area: 'ai_code_review',
    title: 'Pull requests that stall',
    claimIds: ['ai_code_review-55', 'ai_code_review-57', 'ai_code_review-53'],
    headings: {
        idea: 'Who Is to Blame for the Stuck Pull Request?',
        show: 'Where Agent Pull Requests Get Stuck',
        apply: 'Keeping the Review Moving',
        close: 'Boss fight',
    },
    idea: 'Suppose that an agent pull request sits in review for a week, and the comments go back and forth. Nobody rejects it, and nobody merges it. You start to wonder if the agent, the reviewer or the change itself is to blame. This lesson looks at where agent and AI-assisted pull requests stall, in studies of 2025 agents on the AIDev dataset.',
    show: {
        illustrative: false,
        alt: 'Agent pull requests are often abandoned during review iteration: 28.3 percent merge at once, while many stall when the feedback is subjective, and agent-only reviewed pull requests are abandoned more often, with 2025 agents on AIDev. AI-assisted pull requests from less experienced developers are larger, draw 4.52 times more review comments, are accepted 31 percent less often and stay open 5.16 times longer than those from experienced developers, in one study of 2025 agents on AIDev. Agent pull requests that touch security merge less often and wait longer for review than other agent pull requests, and their rejection tracks complexity and verbosity rather than the security topic, in one study of 2025 agents.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Agents and years'],
            // QUIZ-854. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Agent pull requests that merge at once against ones that stall', '28.3 percent merge at once, many stall on subjective feedback, and agent-only reviewed pull requests are abandoned more often', '2025 agents on AIDev, models not named'],
                ['Less experienced developers against experienced ones', 'Larger pull requests, 4.52 times more review comments, accepted 31 percent less often, open 5.16 times longer', 'One study, 2025 agents on AIDev'],
                ['Security-related agent pull requests against other agent pull requests', 'Merge less often and wait longer for review, and rejection tracks complexity and verbosity, not the security topic', 'One study, 2025 agents on AIDev'],
            ],
            claimIds: ['ai_code_review-55', 'ai_code_review-57', 'ai_code_review-53'],
        },
    },
    // QUIZ-854. From the reader's own case (the pull request stuck in review), to who opened it, to what it touches.
    findings: [
        {
            heading: 'Agent pull requests that merge at once against ones that stall',
            text: 'Where does an agent pull request get stuck? Agent pull requests are often abandoned during review iteration. 28.3 percent merge at once, while many stall when the feedback is subjective. Agent pull requests with agent-only review are abandoned more often. The row draws on the AIDev dataset with 2025 agents, and it does not name the models.',
            claimId: 'ai_code_review-55',
            check: { statement: 'On AIDev in 2025, agent pull requests with agent-only review were abandoned less often.', verdict: 'False' },
            badge: '2025 agents on AIDev, models not named',
        },
        {
            heading: 'Less experienced developers against experienced ones',
            text: 'Does it matter who opens the AI-assisted pull request? AI-assisted pull requests from less experienced developers are larger, and they draw 4.52 times more review comments than those from experienced developers. They are accepted 31 percent less often, and they stay open 5.16 times longer. One study found this in 22,953 pull requests from 1,719 AIDev contributors with 2025 agents, and the row does not name the models.',
            claimId: 'ai_code_review-57',
            check: { statement: 'In one AIDev study of 2025 agents, AI-assisted pull requests from less experienced developers stayed open longer.', verdict: 'True' },
            badge: 'One study, 2025 agents, models not named',
        },
        {
            heading: 'Security-related agent pull requests against other agent pull requests',
            text: 'What if the agent pull request touches security? Agent pull requests that touch security merge less often and wait longer for review than other agent pull requests. Their rejection tracks complexity and verbosity rather than the security topic. One study found this in 1,293 confirmed security-related pull requests of 33,000 in AIDev, with 2025 agents.',
            claimId: 'ai_code_review-53',
            check: { statement: 'In one AIDev study of 2025 agents, the rejection of security-related agent pull requests tracked their security topic.', verdict: 'False' },
            badge: 'One study, 2025 agents, security pull requests',
            aside: {
                heading: 'Review and Merge, Not Vulnerabilities',
                text: 'The outcome in this row is the review and the merge, not a vulnerability. The security ledger grades the vulnerability outcome. This lesson states no finding on it.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'AI-assisted pull requests from less experienced developers, against experienced ones, on AIDev in 2025: how many times more review comments did they draw?',
                min: 0, max: 10, low: 4.52, high: 4.52, unit: ' times', claimId: 'ai_code_review-57',
                reveal: 'They drew 4.52 times more review comments, in one study of 22,953 pull requests.',
            },
            {
                question: 'In the same study, how many times longer did those pull requests stay open?',
                min: 0, max: 10, low: 5.16, high: 5.16, unit: ' times', claimId: 'ai_code_review-57',
                reveal: 'They stayed open 5.16 times longer, in the same study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Three agent and AI-assisted pull requests wait for your review. One is a large change from a less experienced developer, one touches authentication, and one got only an AI review. Your plan is to leave short, subjective comments and to treat all three alike. What do you do?',
        hook: true,
        options: [
            {
                text: 'Leave subjective comments such as "make it cleaner", and let the AI review stand as the only review.',
                claimId: 'ai_code_review-55',
                feedback: 'The finding "Agent pull requests that merge at once against ones that stall" rules this out.',
            },
            {
                text: 'Expect the large change from the less experienced developer to move as fast as the others.',
                claimId: 'ai_code_review-57',
                feedback: 'The finding "Less experienced developers against experienced ones" rules this out.',
            },
            {
                text: 'If the authentication change is rejected, blame its security topic, and leave its size and wording as they are.',
                claimId: 'ai_code_review-53',
                feedback: 'The finding "Security-related agent pull requests against other agent pull requests" rules this out.',
            },
            {
                text: 'Give concrete feedback, add a human reviewer, plan more review time for the less experienced developer, and ask for smaller, plainer changes.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover vulnerabilities in agent code, which the security ledger grades, or the reverts and follow-up fixes after a merge.',
        seeLessonId: 'reverts-and-follow-up-fixes',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz854Lessons = [exports.whyAgentPullRequestsMerge, exports.mergedIsNotCorrect, exports.pullRequestsThatStall];
// ---- QUIZ-855: lessons 34 to 35, Pull Request Outcomes. ----
exports.revertsAndFollowUpFixes = {
    id: 'reverts-and-follow-up-fixes',
    area: 'ai_code_review',
    title: 'Reverts and follow-up fixes',
    claimIds: ['ai_code_review-99', 'ai_code_review-100', 'ai_code_review-101'],
    headings: {
        idea: 'Is a Merged Agent Change Finished?',
        show: 'What Happens After an Agent Change Merges',
        apply: 'Planning for the Revert',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team merged a pull request from a coding agent last week. The tests passed, a reviewer approved it, and somebody closed the ticket with a small cheer. Is the change finished, or will somebody revert it or fix it next month? This lesson looks at the reverts and the follow-up fixes of agent pull requests, in studies of 2025 agents.',
    show: {
        illustrative: false,
        alt: 'How often agent changes are reverted depends on the agent: reverting commits appeared in 0.7 percent of Codex pull requests and 7.6 percent of Copilot ones, and one study put Codex below the human revert rate and Devin above it, in two studies of 2025 agents that count reverts differently. Agent changes are reverted mostly for unintended side effects and overengineering rather than for plain functional errors, in one study of 500 reverting commits from five 2025 agents. Merged agent code needs corrective fixes more often than human code, at 1.62 times the odds for verified follow-up fixes, with 2025 agents, and the effect is small. The rows do not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Agents and years'],
            // QUIZ-855. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['One agent against another on reverts', 'Reverting commits in 0.7 percent of Codex pull requests and 7.6 percent of Copilot ones, and one study put Codex below the human revert rate and Devin above it', '2025 agents, two studies, models not named'],
                ['Side effects against plain functional errors', 'Reverted mostly for unintended side effects and overengineering, not for plain functional errors: 22.3, 22.1 and 17.7 percent of 500 reverting commits', 'Five 2025 agents, one study, models not named'],
                ['Agent code against human code after merge', 'Verified follow-up fixes at 1.62 times the odds, and modestly higher corrective modification rates, a small effect', '2025 agents, three sources, models not named'],
            ],
            claimIds: ['ai_code_review-99', 'ai_code_review-100', 'ai_code_review-101'],
        },
    },
    // QUIZ-855. From the reader's own case (how often a change comes back), to why it comes back, to the fixes after a merge that stays.
    findings: [
        {
            heading: 'One agent against another on reverts',
            text: 'Does every agent get reverted at the same rate? How often agent changes are reverted depends on the agent. Reverting commits appeared in 0.7 percent of Codex pull requests and 7.6 percent of Copilot ones, and one study put Codex below the human revert rate and Devin above it. The row draws on 33,580 pull requests from the AIDev dataset and 37,623 provenance-labelled pull requests, all from 2025 agents, and it does not name the models. The two studies count reverts differently.',
            claimId: 'ai_code_review-99',
            check: { statement: 'In two studies of 2025 agents, each agent was reverted at about the same rate.', verdict: 'False' },
            badge: '2025 agents, two studies, models not named',
        },
        {
            heading: 'Side effects against plain functional errors',
            text: 'When somebody reverts an agent change, what went wrong? Agent changes are reverted mostly for unintended side effects and overengineering rather than for plain functional errors. The row gives 22.3, 22.1 and 17.7 percent of 500 reverting commits, but it does not say which reason has which share. The researchers analyzed the 500 reverting commits by hand, from five 2025 agents in one study, and the row does not name the models. The study gives the reasons for a revert, not how often an agent change is reverted.',
            claimId: 'ai_code_review-100',
            check: { statement: 'In one study of five 2025 agents, plain functional errors were the main reason for reverts.', verdict: 'False' },
            badge: 'Five 2025 agents, one study',
        },
        {
            heading: 'Agent code against human code after merge',
            text: 'If the change stays merged, does it need more work than human code? Merged agent code needs corrective fixes more often than human code. Verified follow-up fixes came at 1.62 times the odds, and corrective modification rates were modestly higher. The row draws on 6,774 merged agent pull requests, 182 repositories and over 200,000 code units, all from 2025 agents, and it does not name the models. One source finds agent code modified less overall, so the effect is in corrective work, and it is small.',
            claimId: 'ai_code_review-101',
            check: { statement: 'With 2025 agents, merged agent code needed corrective fixes more often than human code.', verdict: 'True' },
            badge: '2025 agents, three sources, a small effect',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Pull requests from the Codex agent, in the row\'s studies of 2025 agents: in how many percent did a reverting commit appear?',
                min: 0, max: 20, low: 0.7, high: 0.7, unit: '%', claimId: 'ai_code_review-99',
                reveal: 'Reverting commits appeared in 0.7 percent of Codex pull requests. The row does not name the models.',
            },
            {
                question: 'Pull requests from the Copilot agent, in the row\'s studies of 2025 agents: in how many percent did a reverting commit appear?',
                min: 0, max: 20, low: 7.6, high: 7.6, unit: '%', claimId: 'ai_code_review-99',
                reveal: 'Reverting commits appeared in 7.6 percent of Copilot pull requests. The two studies of the row count reverts differently.',
            },
            {
                question: 'Of 500 reverting commits from five 2025 agents, how many percent does the largest share of reasons in the row hold?',
                min: 0, max: 100, low: 22.3, high: 22.3, unit: '%', claimId: 'ai_code_review-100',
                reveal: '22.3 percent is the largest share that the row gives. Unintended side effects and overengineering lead, ahead of plain functional errors.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team uses several coding agents, and their pull requests merge each week. Your plan is to expect the same revert rate from each agent, and to read the diffs for functional errors only. You also plan to close each ticket at the merge. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect the same revert rate from each agent, because an agent is an agent.',
                claimId: 'ai_code_review-99',
                feedback: 'The finding "One agent against another on reverts" rules this out.',
            },
            {
                text: 'Read the agent diffs for functional errors only, because these cause most reverts.',
                claimId: 'ai_code_review-100',
                feedback: 'The finding "Side effects against plain functional errors" rules this out.',
            },
            {
                text: 'Close the ticket at the merge, because merged agent code needs no more fixes than human code.',
                claimId: 'ai_code_review-101',
                feedback: 'The finding "Agent code against human code after merge" rules this out.',
            },
            {
                text: 'Track the reverts of each agent, read each diff for side effects and overengineering, and plan time for fixes after the merge.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether agent code churns more over time, which the ledger does not settle, or how many defects a team ships per line.',
        seeLessonId: 'the-cost-after-merge',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.theCostAfterMerge = {
    id: 'the-cost-after-merge',
    area: 'ai_code_review',
    title: 'The cost after merge',
    claimIds: ['ai_code_review-103', 'ai_code_review-102'],
    headings: {
        idea: 'Is the Merge the Last Cost?',
        show: 'What an Agent Pull Request Costs Later',
        apply: 'Paying Less After the Merge',
        close: 'Boss fight',
    },
    idea: 'Suppose that agent pull requests arrive faster than your team can review them. One idea is to skip review on the small ones, and to merge each one when the agent says that it is ready. It looks like the fast path, and nobody likes a review queue. But what does it cost at the merge, and in the months after it? This lesson looks at the merge conflicts and the later maintenance of agent pull requests, in studies from 2025 to 2026.',
    show: {
        illustrative: false,
        alt: 'Agent pull requests run into textual merge conflicts often: 27.67 percent of 107,000 simulated merges conflicted, in one dataset study of 142,000 agentic pull requests from 2025 to 2026 agents. Projects that review less pay more maintenance on agent code later: each 10-point rise in a project\'s no-review rate went with about 6 percent more agent maintenance burden, in one 2026 study of 182 repositories with 2025 agents, as an association only. The rows do not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Agents and years'],
            // QUIZ-855. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Conflicts at the merge of agent pull requests', '27.67 percent of 107,000 simulated merges conflicted', '2025 to 2026 agents, one dataset study, models not named'],
                ['Low-review projects against reviewed ones', 'Each 10-point rise in the no-review rate went with about 6 percent more agent maintenance burden, an association only', '182 repositories in 2026, 2025 agents, one study, models not named'],
            ],
            claimIds: ['ai_code_review-103', 'ai_code_review-102'],
        },
    },
    // QUIZ-855. From the reader's own case (the merge itself), to the cost in the months after it.
    findings: [
        {
            heading: 'Conflicts at the merge of agent pull requests',
            text: 'Will an agent pull request merge cleanly into the current branch? Agent pull requests run into textual merge conflicts often. In a deterministic merge simulation, 27.67 percent of 107,000 simulated merges conflicted. The dataset held 142,000 agentic pull requests from 59,000 repositories, from 2025 to 2026 agents, and the row does not name the models. This is one dataset study, and its conflicts are textual conflicts in a simulation.',
            claimId: 'ai_code_review-103',
            check: { statement: 'In one dataset study of 2025 to 2026 agents, merge conflicts were rare for agent pull requests.', verdict: 'False' },
            badge: '2025 to 2026 agents, one dataset study',
        },
        {
            heading: 'Low-review projects against reviewed ones',
            text: 'Does review of agent code change what the project pays later? Projects that review less pay more maintenance on agent code later. Each 10-point rise in a project\'s no-review rate went with about 6 percent more agent maintenance burden. The study tracked 182 repositories after merge in 2026, with 2025 agents, and the row does not name the models. This is one study and an association only, so it does not show that review causes the lower burden.',
            claimId: 'ai_code_review-102',
            check: { statement: 'In one 2026 study, projects that reviewed less agent code paid less maintenance on it later.', verdict: 'False' },
            badge: '182 repositories, 2026, association only',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Of 107,000 simulated merges of agent pull requests, from 2025 to 2026 agents: how many percent conflicted?',
                min: 0, max: 100, low: 27.67, high: 27.67, unit: '%', claimId: 'ai_code_review-103',
                reveal: '27.67 percent of the simulated merges had a textual conflict. The row does not name the models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Agent pull requests arrive faster than your team can review them. Your plan is to skip review on the small ones. You also plan to merge each one when the agent says that it is ready, with no check against the current branch. What do you do?',
        hook: true,
        options: [
            {
                text: 'Merge each agent pull request when it is ready, because merge conflicts are rare.',
                claimId: 'ai_code_review-103',
                feedback: 'The finding "Conflicts at the merge of agent pull requests" rules this out.',
            },
            {
                text: 'Skip review on the small agent pull requests, because review has no tie to later maintenance.',
                claimId: 'ai_code_review-102',
                feedback: 'The finding "Low-review projects against reviewed ones" rules this out.',
            },
            {
                text: 'Keep review on agent pull requests, and check each one for conflicts against the current branch before the merge.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the repository quality costs of agents, which the Prompting ledger grades, or how many defects a team ships per line.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz855Lessons = [exports.revertsAndFollowUpFixes, exports.theCostAfterMerge];
