"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiCodeReviewJuniorQuestions = [
    {
        setup: 'A model-written function passes the one happy-path test that came with it.',
        question: 'Which bug class do generated functions most often hide?',
        a: 'Plain syntax errors',
        b: 'Noisy compiler warnings',
        c: 'Unhandled corner cases',
        e: 'Minor formatting drift',
        mmr: 100,
        tags: ['Generated Code Defects', 'Corner Cases'],
        explanation: 'Taxonomies of bugs in LLM-generated code keep finding the same patterns across model generations: the ' +
            'model misreads the prompt, misses a corner case, invents an object or attribute, or stops short. A happy-path ' +
            'test exercises none of those. Syntax errors and warnings fail loudly at build time, and formatting has no ' +
            'effect on behavior, so the probe belongs on the edge inputs.'
    },
    {
        setup: 'An assistant\'s patch calls client.fetchAllPaged(), which nobody on the team knows. The unit tests mock the client and pass.',
        question: 'What do you do first about that call?',
        a: 'Rerun the tests',
        b: 'Add a comment',
        c: 'Check it exists',
        e: 'Rewrite the caller',
        mmr: 100,
        tags: ['Generated Code Defects', 'Hallucinated APIs'],
        explanation: 'LLMs hallucinate in code: they produce calls to methods, parameters and objects that do not exist in ' +
            'the real library, and studies treat this as its own error class beside plain logic errors. A mocked client ' +
            'accepts any method name, so rerunning the tests proves nothing. Confirm that the method exists in the version ' +
            'you depend on before you spend time on anything else.'
    },
    {
        setup: 'Researchers compared Codex output against known one-line Java bugs and their known fixes.',
        question: 'How often did it reproduce the bug, against the fix?',
        a: 'About half',
        b: 'About equal',
        c: 'About double',
        e: 'About tenfold',
        mmr: 100,
        tags: ['Generated Code Defects', 'Familiar Mistakes'],
        explanation: 'Codex, a 2022 model trained on public code, produced the known buggy line verbatim about twice as often ' +
            'as the known correct one. A model learns from code that contains bugs, so a familiar-looking line is not ' +
            'evidence that it is right. The figure is for one model generation and one corpus, and the lesson that ' +
            'transfers is to read plausible code as critically as strange code.'
    },
    {
        setup: 'Your team picks a code model by its HumanEval pass rate. Researchers reran the benchmark with 80 times more tests.',
        question: 'What happened to the measured pass rates?',
        a: 'Stayed the same',
        b: 'Rose slightly',
        c: 'Fell substantially',
        e: 'Became random',
        mmr: 100,
        tags: ['Verification & Tests', 'Benchmark Tests'],
        explanation: 'With 80 times more tests, pass rates across 26 models fell by up to 28.9 percent, and some models changed ' +
            'places in the ranking. Other studies find low branch coverage and weak mutation scores in the same benchmarks, ' +
            'and property-based tests fail solutions that the unit tests passed. Passing a thin test suite is not the same ' +
            'as being correct.'
    },
    {
        setup: 'You ask an assistant to write tests for a function it just generated. The function has a subtle bug.',
        question: 'What do the generated tests tend to do?',
        a: 'Expose the bug',
        b: 'Fail at random',
        c: 'Encode the bug',
        e: 'Crash on import',
        mmr: 100,
        tags: ['Verification & Tests', 'Generated Tests'],
        explanation: 'Tests that a model writes from faulty code inherit the fault: they assert what the code does, not what ' +
            'it should do, so the code and its tests agree on the wrong behavior. In one study fault detection fell from 25 ' +
            'to 14 percent when tests were generated after faulty code, and another measured 47 percent worse bug detection ' +
            'on real projects. Write or check the expected values from the requirement.'
    },
    {
        setup: 'You prompt an agent to review and fix its own new function. It gets no tests or error output.',
        question: 'What does this self-review step reliably achieve?',
        a: 'Most bugs fixed',
        b: 'All bugs fixed',
        c: 'No reliable gain',
        e: 'Every crash fixed',
        mmr: 100,
        tags: ['Verification & Tests', 'Self-Review'],
        explanation: 'A critical survey of self-correction found no work showing that a model reliably corrects itself from ' +
            'its own prompted feedback, outside tasks unusually suited to it. Self-repair does work when it has reliable ' +
            'external feedback such as failing tests or execution errors, and 2025 models gained up to 30 points that way. ' +
            'The missing ingredient here is the external signal, not a better review prompt.'
    },
    {
        setup: 'Eye-tracking studies compared how developers read Copilot-written code and human-written code.',
        question: 'How much visual attention did the model code get?',
        a: 'More scrutiny',
        b: 'Equal scrutiny',
        c: 'Less scrutiny',
        e: 'Line-by-line scrutiny',
        mmr: 100,
        tags: ['Human Review', 'Attention'],
        explanation: 'Programmers directed significantly less visual attention to model-generated code than to human code, ' +
            'and a later study found that about half of inline suggestions were never looked at. That is the opposite of ' +
            'the careful reading many developers believe they give AI code. Automation bias, trusting an automated output ' +
            'without checking it, shows up first as where the eyes do not go.'
    },
    {
        setup: 'In an experiment, 86 programmers judged LLM-generated assertions, some correct and some wrong.',
        question: 'How accurately did they judge the wrong ones?',
        a: 'About 90 percent',
        b: 'About 74 percent',
        c: 'About 49 percent',
        e: 'About 10 percent',
        mmr: 100,
        tags: ['Human Review', 'Overconfidence'],
        explanation: 'Programmers judged correct assertions with 74 percent accuracy and wrong ones with only 49 percent, no ' +
            'better than a coin, and they were just as confident in both. A wrong check that looks plausible is the case ' +
            'review exists for, and it is the case people handle worst. Confidence is not a signal you can use to decide ' +
            'when you are done.'
    },
    {
        setup: 'A developer adopts an AI coding assistant and logs where their time goes for six months.',
        question: 'Which activity grows its share of the log?',
        a: 'Writing new code',
        b: 'Planning meetings',
        c: 'Verifying output',
        e: 'Writing documentation',
        mmr: 100,
        tags: ['Human Review', 'Verification Work'],
        explanation: 'Telemetry from early Copilot use found developers spending more time reviewing suggestions than writing ' +
            'code, and a longitudinal cohort of engineers in 2025-26 reported less time writing and more time directing, ' +
            'evaluating and correcting AI output. The work does not disappear. It moves from authoring to verification, ' +
            'which is why review skill matters more with an assistant, not less.'
    },
    {
        setup: 'Eye tracking followed 33 developers through real tasks with inline AI suggestions turned on.',
        question: 'Of suggestions they looked at, how many went unused?',
        a: 'About 10 percent',
        b: 'About 25 percent',
        c: 'Over 75 percent',
        e: 'About 50 percent',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Suggestion Use'],
        explanation: 'About half of the suggestions were never looked at, and over 75 percent of the ones that were looked at ' +
            'were not used. Each one still cost a brief interruption. A large survey of developers likewise reports that ' +
            'initial suggestions are not accepted at a high rate. Most of what an assistant offers is discarded, so the ' +
            'skill is in judging quickly and well, not in accepting.'
    },
    {
        setup: 'Copilot solved LeetCode problems at three difficulty levels. You want to know where its suggestions hold up.',
        question: 'How did correctness change from easy to hard problems?',
        a: 'Stayed flat',
        b: 'Rose steadily',
        c: 'Roughly halved',
        e: 'Became perfect',
        mmr: 100,
        tags: ['Generated Code Defects', 'Task Difficulty'],
        explanation: 'Copilot\'s suggestions were accepted on 89.3 percent of easy LeetCode problems and only 43.4 percent of hard ones in a 2024-25 study of 2,033 problems. ChatGPT in 2023 and five completion tools in 2026 showed the same slope. The harder the task, the more of the generated code a reviewer must expect to be wrong.'
    },
    {
        setup: 'Of 4,066 programs that ChatGPT wrote in 2023, about a third were wrong. You assume a broken program fails to build.',
        question: 'How did most of the wrong programs actually fail?',
        a: 'Compile errors',
        b: 'Runtime crashes',
        c: 'Wrong output',
        e: 'Infinite loops',
        mmr: 100,
        tags: ['Generated Code Defects', 'Silent Failures'],
        explanation: 'Of the 4,066 ChatGPT (GPT-3.5) programs, 1,082 ran and returned the wrong output, while only 177 failed to compile or crashed. Most wrong generated code runs quietly and gives a plausible answer. A clean build and a clean run say little about whether the result is right.'
    },
    {
        setup: 'A generated parser works on every sample input you try. A teammate asks what to check before merging it.',
        question: 'Which gap do generated functions most often have?',
        a: 'Wrong indentation',
        b: 'Long names',
        c: 'Input validation',
        e: 'Extra comments',
        mmr: 100,
        tags: ['Generated Code Defects', 'Robustness'],
        explanation: 'Studies of 2023-26 code models found that 35.2 percent of generated outputs were less robust than human code, and over 90 percent of those gaps were a missing conditional check, often on the first line. Exception handling was frequently incomplete or a catch-all. Sample inputs rarely exercise the guard that is missing, so check what happens with bad input.'
    },
    {
        setup: 'An assistant generated unit tests that cover 80 percent of the lines. A teammate calls the code well tested.',
        question: 'What did mutation testing find in such suites?',
        a: 'Equally strong',
        b: 'Even stronger',
        c: 'Far weaker',
        e: 'Not measurable',
        mmr: 100,
        tags: ['Verification & Tests', 'Coverage'],
        explanation: 'Studies of 2024-26 models found LLM-generated tests reaching about 80 percent coverage with mutation scores around 35 percent, and one suite at 100 percent coverage killed only 4 percent of mutants. Coverage says which lines ran, not whether a wrong value would be caught. A high coverage number from generated tests is weak evidence on its own.'
    },
    {
        setup: 'You ask a model to write a test class for a large Java project. You plan to run it right away.',
        question: 'What is the most common first problem?',
        a: 'Slow execution',
        b: 'Duplicate names',
        c: 'Compile failures',
        e: 'Flaky timing',
        mmr: 100,
        tags: ['Verification & Tests', 'Generated Tests'],
        explanation: 'A large 2026 study of 216,300 tests from GPT-3.5, GPT-4, Mistral and Mixtral found class-level suites failing to compile at rates up to 86 percent, mostly because the model invented symbols, APIs and dependencies. Suites that did run still carried wrong assertions and test smells. Expect to fix the generated tests before they can tell you anything.'
    },
    {
        setup: 'Your linter flags dozens of warnings in a generated module. You can paste them back, or ask the model to recheck.',
        question: 'Which input cuts the warnings more?',
        a: 'A recheck prompt',
        b: 'A politeness prompt',
        c: 'The analyzer report',
        e: 'A longer prompt',
        mmr: 100,
        tags: ['Verification & Tests', 'Analyzer Feedback'],
        explanation: 'When GPT-4o was given static-analysis findings over ten rounds in 2025, readability violations fell from over 80 to 11 percent and reliability warnings from over 50 to 11 percent. Open 2024 models also fixed much of their C code once given analyzer reports. A model asked only to recheck itself has no such signal to act on.'
    },
    {
        setup: 'CS1 students read LLM-written Python functions and decided what each one did.',
        question: 'How often did they understand the generated code correctly?',
        a: 'About 90 percent',
        b: 'About 70 percent',
        c: 'About 33 percent',
        e: 'About 5 percent',
        mmr: 100,
        tags: ['Human Review', 'Beginner Review'],
        explanation: 'In a 2025 study, 32 CS1 students understood the generated implementation on only 32.5 percent of 160 tasks, and automation bias was one of the barriers they hit. A larger 2024 study of 120 beginners found the same trouble judging correctness. Reviewing generated code needs the reading skill that beginners have not built yet.'
    },
    {
        setup: 'Developers validated code in an eye-tracking lab. Some were told which parts Copilot wrote, and others were not.',
        question: 'What did the unlabelled group notice?',
        a: 'Always the origin',
        b: 'Usually the origin',
        c: 'Rarely the origin',
        e: 'Only comments',
        mmr: 100,
        tags: ['Human Review', 'Provenance'],
        explanation: 'In a 2024 study with 28 participants, developers who were not told often failed to identify which code came from the LLM. Knowing the provenance raised their search effort and workload. A 2026 study found that a label raised fixation time without making the review more thorough. Without a label, generated code looks like any other code.'
    },
    {
        setup: 'You open a rejected agent pull request to learn what went wrong. You look for the reviewer\'s comments.',
        question: 'What do most rejected agent pull requests contain?',
        a: 'Long debates',
        b: 'Detailed checklists',
        c: 'Silent closure',
        e: 'Security notes',
        mmr: 100,
        tags: ['Human Review', 'Silent Rejection'],
        explanation: 'A study of 12,433 agent pull requests from 2025 agents found 84.2 percent of the rejected ones closed without any inline reviewer feedback. Another study of 600 rejections named missing reviewer engagement as a rejection pattern in its own right. A rejection usually teaches the agent, and its user, nothing.'
    },
    {
        setup: 'A logging tool recorded how quickly students pressed Tab to accept AI completions. It also ran short attention checks.',
        question: 'Which students did better on the attention checks?',
        a: 'Fastest acceptors',
        b: 'Most frequent users',
        c: 'Longest dwellers',
        e: 'Newest students',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Fast Acceptance'],
        explanation: 'In a 2026 study, students who accepted completions more often did worse on attention checks, and longer dwell time on a suggestion went with better performance. The study shows an association, not a cause. Fast acceptance is a sign that a suggestion may not have been read.'
    },
    {
        setup: 'In an experiment, 173 programmers got an AI solution to refine. Half of the solutions carried AI-written comments.',
        question: 'What did the comments change?',
        a: 'Nothing measurable',
        b: 'Only novices\' choices',
        c: 'Adoption of code',
        e: 'Only reading speed',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Code Comments'],
        explanation: 'In this 2025 experiment, programmers adopted significantly more of the AI-generated JavaScript when it carried AI-written comments, whatever their expertise. Comments make code look explained and finished. They add persuasion, not proof that the code is right.'
    },
    {
        setup: 'A completion tool can highlight some tokens in each suggestion. Two designs were tested with 30 programmers.',
        question: 'Which highlighting actually helped them?',
        a: 'Least likely tokens',
        b: 'Longest tokens',
        c: 'Likely-edited tokens',
        e: 'Random tokens',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Uncertainty Highlights'],
        explanation: 'In a 2023 study, highlighting the tokens a programmer was likely to edit led to faster completion and more targeted edits. Highlighting the tokens the model was least sure of gave no benefit over no highlighting. The model\'s own probabilities do not show where its code is wrong.'
    },
    {
        setup: 'You ask GPT-4o to say whether each of 492 generated code blocks is correct. You give it the problem description.',
        question: 'How often was its verdict right?',
        a: 'Nearly always',
        b: 'Ninety percent',
        c: 'Two thirds',
        e: 'Ten percent',
        mmr: 100,
        tags: ['AI Reviewers', 'Correctness Judgment'],
        explanation: 'With problem descriptions, GPT-4o classified correctness right 68.5 percent of the time and Gemini 2.0 Flash 63.9 percent in a 2025 study, and both did worse without the description. Earlier work found ChatGPT struggling to comment as a human reviewer would. An LLM verdict on correctness is a hint, not a gate.'
    },
    {
        setup: 'Human reviewers flagged issues on 350 real pull requests. Eight frontier models then reviewed the same diffs.',
        question: 'What share of the human-flagged issues did models find?',
        a: 'Nearly all',
        b: 'About seventy percent',
        c: 'Under a third',
        e: 'None at all',
        mmr: 100,
        tags: ['AI Reviewers', 'Issue Recall'],
        explanation: 'On this 2026 benchmark, eight frontier models found only 15 to 31 percent of the issues human reviewers flagged, and adding more repository context made them worse. A 2025 benchmark of 1,000 pull requests also found review tools underperforming. An AI review that finds nothing has not shown that nothing is there.'
    },
    {
        setup: 'Copilot\'s code review flagged bugs in two professional projects. Engineers then checked each report.',
        question: 'About what share of the reported bugs were real?',
        a: 'Nearly all',
        b: 'About 90 percent',
        c: 'About half',
        e: 'Almost none',
        mmr: 100,
        tags: ['AI Reviewers', 'False Alarms'],
        explanation: 'In a 2026 study of Copilot code review on two space projects, about half of the bugs it raised were confirmed, and static analysis helped discard false alarms quickly. A 2026 multi-model pipeline discarded about 80 percent of model-proposed defects. Every AI-reported defect needs checking before anyone acts on it.'
    },
    {
        setup: 'Maintainers merged 475 Claude Code pull requests across 157 projects. You assume a merged change was finished.',
        question: 'What share of merged ones still needed more changes?',
        a: 'About 5 percent',
        b: 'About 15 percent',
        c: 'About 45 percent',
        e: 'About 90 percent',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Post-Merge Work'],
        explanation: 'Of the merged Claude Code pull requests in a 2025 study, 45.1 percent needed further changes, and a separate 2025 study found 15.4 percent of merged agentic pull requests needing explicit reviewer feedback or commits. A merge often marks the start of human work on agent code, not the end of it.'
    },
    {
        setup: 'You compare how often changes from different coding agents get reverted after they land.',
        question: 'What did revert studies find across agents?',
        a: 'Identical rates',
        b: 'Random noise',
        c: 'Large differences',
        e: 'No reverts',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Revert Rates'],
        explanation: 'In 33,580 pull requests from 2025 agents, reverting commits appeared in 0.7 percent of Codex pull requests and 7.6 percent of Copilot ones. Another study put Codex below the human revert rate and Devin above it. The agent matters, so a revert rate for one tool does not transfer to another.'
    },
    {
        setup: 'Researchers replayed the merges of about 107,000 agent pull requests against their target branches.',
        question: 'Roughly how many hit a textual merge conflict?',
        a: 'About 1 percent',
        b: 'About 5 percent',
        c: 'About 28 percent',
        e: 'About 75 percent',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Merge Conflicts'],
        explanation: 'Deterministic merge simulation of agent pull requests from 2025-26 found a conflict rate of 27.67 percent. Agents work from a snapshot of the branch, and the branch moves on. Plan for conflicts when many agent changes are open at once.'
    },
];
exports.default = aiCodeReviewJuniorQuestions;
