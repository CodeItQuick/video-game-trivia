"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz854Lessons = exports.pullRequestsThatStall = exports.mergedIsNotCorrect = exports.whyAgentPullRequestsMerge = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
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
            check: { statement: 'In 2025 AIDev studies, agent pull requests merged more often than human ones in the same repositories.', verdict: 'False' },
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
            check: { statement: 'In 2025 studies, rejected agent pull requests mostly failed for random, one-off reasons.', verdict: 'False' },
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
            check: { statement: 'In 2025 studies, the merge of an agent pull request was predictable at creation.', verdict: 'True' },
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
            check: { statement: 'In 2025 studies, the merge outcome of an agent pull request measured whether its code was correct.', verdict: 'False' },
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
            check: { statement: 'In one 2025 AIDev study, AI-assisted pull requests from less experienced developers stayed open longer.', verdict: 'True' },
            badge: 'One study, 2025 agents, models not named',
        },
        {
            heading: 'Security-related agent pull requests against other agent pull requests',
            text: 'What if the agent pull request touches security? Agent pull requests that touch security merge less often and wait longer for review than other agent pull requests. Their rejection tracks complexity and verbosity rather than the security topic. One study found this in 1,293 confirmed security-related pull requests of 33,000 in AIDev, with 2025 agents.',
            claimId: 'ai_code_review-53',
            check: { statement: 'In one 2025 AIDev study, the rejection of security-related agent pull requests tracked their security topic.', verdict: 'False' },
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
                reveal: 'They stayed open 5.16 times longer, in the same 2025 study.',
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
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz854Lessons = [exports.whyAgentPullRequestsMerge, exports.mergedIsNotCorrect, exports.pullRequestsThatStall];
