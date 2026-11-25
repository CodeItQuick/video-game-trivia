"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz849Lessons = exports.whoStaysAccountable = exports.repeatReviewersAndOwnership = exports.reviewingAgentPullRequests = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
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
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz849Lessons = [exports.reviewingAgentPullRequests, exports.repeatReviewersAndOwnership, exports.whoStaysAccountable];
