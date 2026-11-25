"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz850Lessons = exports.cheaperToCheck = exports.explanationsAndSummaries = exports.whatAcceptanceMeasures = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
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
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz850Lessons = [exports.whatAcceptanceMeasures, exports.explanationsAndSummaries, exports.cheaperToCheck];
