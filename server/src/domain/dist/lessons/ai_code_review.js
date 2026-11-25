"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz848Lessons = exports.judgingGeneratedCode = exports.whatSwaysAReviewer = exports.howCloselyReviewersLook = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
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
    idea: 'Suppose that a teammate opens a pull request, and part of it came from an AI assistant. The author accepted each suggestion, and you approved the change after a read that felt careful, but a week later a bug turns up in the generated lines. How closely did anyone look at them? This lesson looks at how closely programmers look at generated code. It uses eye tracking studies from 2022 to 2025 and a review study from 2026.',
    show: {
        illustrative: false,
        alt: 'Programmers give model-generated code less visual attention than human code, and about half of inline suggestions are never looked at, in eye tracking of 21 participants with the Copilot product in 2022 and 33 participants with a 2025 suggestion tool. Without a label, developers often fail to recognize that code came from an LLM, and a provenance label raised their attention and workload rather than the thoroughness of their review, in eye tracking of 28 participants on Copilot code in 2024 and a 2026 review study. The rows do not name the models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Tools and years'],
            // QUIZ-848. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Generated code against human code, in eye tracking', 'Less visual attention to model-generated code, and about half of inline suggestions never looked at', 'Copilot (2022) and a suggestion tool (2025), models not named'],
                ['Code with a provenance label against code without one', 'Often not recognized as LLM code without a label. A label raised attention and workload, not thoroughness', 'Copilot (2024) and a 2026 review study, models not named'],
            ],
            claimIds: ['ai_code_review-16', 'ai_code_review-92'],
        },
    },
    // QUIZ-848. From the reader's own case (how much attention generated code gets), to what a provenance label changes.
    findings: [
        {
            heading: 'Generated code against human code, in eye tracking',
            text: 'How much of your attention does generated code get? Programmers give model-generated code less visual attention than human code, and about half of inline suggestions are never looked at. The row draws on eye tracking of 21 participants with the Copilot product in 2022, and of 33 participants with a 2025 suggestion tool. The two studies used two designs, and both point in one direction. The row does not name the models.',
            claimId: 'ai_code_review-16',
            check: { statement: 'In eye tracking studies from 2022 and 2025, programmers gave generated code more attention than human code.', verdict: 'False' },
            badge: 'Eye tracking, 2022 and 2025, models not named',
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
                text: 'In eye tracking with the Copilot product in 2022 and a suggestion tool in 2025, programmers gave model-generated code less visual attention than human code, and about half of inline suggestions were never looked at.',
            },
        ],
        suspects: ['The skill of the reviewer', 'The size of the change', 'Less attention on the generated lines than on the hand-written ones'],
        culprit: 2,
        solution: 'Less attention on the generated lines than on the hand-written ones. The reviewer found the same kind of bug in a hand-written change last month, which rules out skill, and the change was small, which rules out size. Every comment sits on a hand-written line. In eye tracking studies from 2022 and 2025, programmers gave model-generated code less visual attention, and about half of inline suggestions were never looked at.',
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
