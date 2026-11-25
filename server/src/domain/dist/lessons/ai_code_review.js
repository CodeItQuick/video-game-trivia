"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz855Lessons = exports.theCostAfterMerge = exports.revertsAndFollowUpFixes = exports.quiz844Lessons = exports.wrongAnswersThatRun = exports.inventedAndMisusedApis = exports.recurringBugPatterns = void 0;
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
            text: 'When somebody reverts an agent change, what went wrong? Agent changes are reverted mostly for unintended side effects and overengineering rather than for plain functional errors. The row gives 22.3, 22.1 and 17.7 percent of 500 reverting commits for these reasons. The researchers analyzed the 500 reverting commits by hand, from five 2025 agents in one study, and the row does not name the models. The study gives the reasons for a revert, not how often an agent change is reverted.',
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
