"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz853Lessons = exports.whoReviewsAgentPullRequests = exports.aiSuggestionsAgainstHumanOnes = exports.commentsThatLeadToChange = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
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
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz853Lessons = [exports.commentsThatLeadToChange, exports.aiSuggestionsAgainstHumanOnes, exports.whoReviewsAgentPullRequests];
