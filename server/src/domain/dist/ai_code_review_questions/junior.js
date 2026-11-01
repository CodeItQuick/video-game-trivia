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
    {
        setup: 'A generated Java line looks exactly like code you have seen many times before.',
        question: 'What did a Codex study suggest about such familiar lines?',
        a: 'Always correct',
        b: 'Never generated',
        c: 'Possibly buggy',
        e: 'Rarely compiled',
        mmr: 100,
        tags: ['Generated Code Defects', 'Familiar Lines'],
        explanation: 'Codex and similar 2022 models produced known single-statement Java bugs verbatim about twice as often as the known fix. A model learns from public code, bugs included. Familiar code earns the same scrutiny as strange code. The figure belongs to one model generation; the lesson transfers.'
    },
    {
        setup: 'A teammate merges a generated file reader. It works until a file is missing.',
        question: 'Which weakness does this most likely show?',
        a: 'Slow loops',
        b: 'Bad naming',
        c: 'Absent guards',
        e: 'Extra logging',
        mmr: 100,
        tags: ['Generated Code Defects', 'Error Handling'],
        explanation: 'Across 2023-26 code models, missing conditional checks caused over 90 percent of the robustness gaps in generated code, and exception handling was often incomplete or a catch-all. A file that is not there is exactly the input a happy-path demo never tries.'
    },
    {
        setup: 'You ask an assistant for a hard dynamic-programming solution and an easy string helper.',
        question: 'Which one needs the closer review?',
        a: 'The string helper',
        b: 'Both equally',
        c: 'The hard solution',
        e: 'Neither one',
        mmr: 100,
        tags: ['Generated Code Defects', 'Hard Problems'],
        explanation: 'Correctness of generated code falls steeply with difficulty: Copilot\'s suggestions were accepted on 89.3 percent of easy LeetCode problems against 43.4 percent of hard ones in 2024-25, and ChatGPT and five completion tools showed the same pattern. Spend review time where the task is hard.'
    },
    {
        setup: 'A generated test class fails to build. The errors name helper classes your project never had.',
        question: 'What most likely caused these build errors?',
        a: 'Stale cache',
        b: 'Wrong compiler',
        c: 'Invented symbols',
        e: 'Network outage',
        mmr: 100,
        tags: ['Verification & Tests', 'Invented Symbols'],
        explanation: 'A 2026 study of 216,300 tests from GPT-3.5 to Mixtral found compile failures up to 86 percent at class level, mostly from symbols, APIs and dependencies the model made up. ChatGPT tests in 2024 also failed often on incorrect assertions. The model writes the project it imagines.'
    },
    {
        setup: 'Every test passes on an agent\'s patch. A colleague wants one more check before merging.',
        question: 'What did formal verification find in such patches?',
        a: 'Nothing new',
        b: 'Only style issues',
        c: 'Real counterexamples',
        e: 'Only slow code',
        mmr: 100,
        tags: ['Verification & Tests', 'Proof Gap'],
        explanation: 'In 2026, formal verification refuted about a quarter of test-passing Claude Opus 4.8 patches on 500 real issues, and verification of 2025 GPU kernels caught errors that testing missed. Tests check the cases someone thought of; a counterexample is a case nobody did.'
    },
    {
        setup: 'Your tool generates new unit tests for an existing class. You can keep all of them, or filter them.',
        question: 'What did Meta keep after filtering?',
        a: 'Nearly all',
        b: 'About half',
        c: 'About a quarter',
        e: 'None at all',
        mmr: 100,
        tags: ['Verification & Tests', 'Test Filters'],
        explanation: 'TestGen-LLM at Meta in 2024 found 75 percent of generated tests built, 57 percent passed reliably and only 25 percent raised coverage. Engineers accepted 73 percent of what survived the filters. Most generated tests add nothing until something checks them.'
    },
    {
        setup: 'You believe you read Copilot\'s code as closely as a colleague\'s code.',
        question: 'What did eye tracking find about model-written code?',
        a: 'Read more closely',
        b: 'Read the same',
        c: 'Read less closely',
        e: 'Read twice over',
        mmr: 100,
        tags: ['Human Review', 'Visual Attention'],
        explanation: 'Eye tracking on Copilot users in 2022 found less visual attention on model-generated code than on human code, and a 2025 study found about half of inline suggestions never looked at. The careful reading people believe they do is not what their eyes do.'
    },
    {
        setup: 'An agent\'s pull request says it added input validation. You are about to approve it.',
        question: 'What should you verify before approving?',
        a: 'The commit time',
        b: 'The agent\'s name',
        c: 'The diff itself',
        e: 'The branch name',
        mmr: 100,
        tags: ['Human Review', 'Description Claims'],
        explanation: 'In 23,247 pull requests from 2025 agents, the most common mismatch between description and code was a description claiming changes that were not implemented, and such pull requests were accepted far less often. The description is a claim about the diff, so read the diff.'
    },
    {
        setup: 'A reviewer has approved agent pull requests for six months. The changes have not become easier.',
        question: 'What tends to happen to their inline comments?',
        a: 'They increase',
        b: 'They stay steady',
        c: 'They decrease',
        e: 'They disappear',
        mmr: 100,
        tags: ['Human Review', 'Approval Drift'],
        explanation: 'Among 400 repeat reviewers of 2025 agent pull requests, approval rose from 30.1 to 36.8 percent and inline comment volume fell by 22 percent over seven months, while pull request size stayed flat. The authors read it as habituation under workload. Watch your own drift.'
    },
    {
        setup: 'You glance at an inline suggestion and decide in a second whether to keep it.',
        question: 'What do developers do with most suggestions they view?',
        a: 'Accept them',
        b: 'Edit them',
        c: 'Discard them',
        e: 'Report them',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Discarded Suggestions'],
        explanation: 'Eye tracking on 33 developers in 2025-26 found over 75 percent of the suggestions they looked at went unused, and a 2023 survey of 410 developers found initial suggestions not accepted at a high rate. Discarding is the normal outcome, and fast judgment is the skill.'
    },
    {
        setup: 'You review code with an AI summary beside it. The summary is subtly wrong.',
        question: 'What happens to your chance of spotting the bug?',
        a: 'It rises',
        b: 'It stays',
        c: 'It falls',
        e: 'It doubles',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Summary Errors'],
        explanation: 'A 2026 controlled study with 47 participants found incorrect AI summaries substantially degraded bug detection, even though correct ones helped summarizing. The summary steers where you look. Read the code before the summary when hunting bugs.'
    },
    {
        setup: 'Your assistant pops up suggestions in the middle of every edit. You dismiss most of them.',
        question: 'When were suggestions engaged with most in a field study?',
        a: 'Mid-edit',
        b: 'Mid-sentence',
        c: 'Post-commit',
        e: 'Pre-lunch',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Interruptions'],
        explanation: 'A 2026 field study of 229 proactive suggestions found 52 percent engagement at workflow boundaries such as post-commit, while 62 percent of mid-task suggestions were dismissed. Timing shapes attention, and attention shapes review.'
    },
    {
        setup: 'Your AI review bot can post short comments with a code fix, or long explanations.',
        question: 'Which kind do developers act on more?',
        a: 'Long essays',
        b: 'Severity tags',
        c: 'Short fixes',
        e: 'Emoji votes',
        mmr: 100,
        tags: ['AI Reviewers', 'Actionable Comments'],
        explanation: 'Across 22,000 comments from 16 review actions and 54,791 comments from five 2025 agents, concise comments carrying an inline code suggestion were acted on, and long, complex ones were not. The form of the comment decides whether it does anything.'
    },
    {
        setup: 'A team trials an LLM that drafts review comments on every patch. You track how many reviewers keep.',
        question: 'Roughly what share of drafted comments were accepted?',
        a: 'About 80 percent',
        b: 'About 50 percent',
        c: 'About 8 percent',
        e: 'About 95 percent',
        mmr: 100,
        tags: ['AI Reviewers', 'Accepted Comments'],
        explanation: 'At Mozilla and Ubisoft in 2024, reviewers accepted 8.1 and 7.2 percent of LLM-drafted comments, with refactoring comments accepted far more than functional ones. Accepted comments were as likely as human ones to lead to a revision. Most drafts are noise.'
    },
    {
        setup: 'A review bot posts twenty comments on one agent pull request.',
        question: 'What tends to come with that many bot comments?',
        a: 'Faster merging',
        b: 'Higher relevance',
        c: 'Longer resolution',
        e: 'Fewer bugs',
        mmr: 100,
        tags: ['AI Reviewers', 'Bot Noise'],
        explanation: 'In 7,416 bot comments on 4,532 AIDev pull requests in 2026, higher bot comment volume went with longer resolution and lower average relevance. More comments dilute the ones that matter.'
    },
    {
        setup: 'You can ask an agent for one large pull request or several small ones.',
        question: 'Which shape merges more often?',
        a: 'One large one',
        b: 'No difference',
        c: 'Several small ones',
        e: 'Neither shape',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Change Size'],
        explanation: 'Studies of 2025 agent pull requests on AIDev found small pull requests with engaged, quick reviewers more likely to integrate, and larger change sizes lowering the odds of a merge. Size is one of the few things you control.'
    },
    {
        setup: 'A maintainer asks an agent\'s pull request for a different approach. The agent gets no further guidance.',
        question: 'What often happens to such pull requests?',
        a: 'Merged at once',
        b: 'Fully rewritten',
        c: 'Left abandoned',
        e: 'Auto-approved',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Iteration'],
        explanation: 'In 33,707 AIDev pull requests, 28.3 percent merged at once, while many stalled and were abandoned when feedback was subjective. Agent-only reviewed pull requests were also abandoned more often. Agents drop out where judgment is needed.'
    },
    {
        setup: 'Your repository merges agent and human pull requests at the same rate. You compare what happens next.',
        question: 'Which ones need verified fixes more often afterward?',
        a: 'Human ones',
        b: 'Neither kind',
        c: 'Agent ones',
        e: 'Both equally',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'After the Merge'],
        explanation: 'Merged agent pull requests drew verified follow-up fixes at 1.62 times the odds of human ones in 2026, and other studies of 2025 agents found modestly higher corrective work. The gap is small but consistent: merge is not the finish line.'
    },
    {
        setup: 'A generated snippet calls a method that sounds right for the library. Your editor shows no documentation for it.',
        question: 'What is the likeliest explanation?',
        a: 'Hidden feature',
        b: 'Editor bug',
        c: 'Invented method',
        e: 'Network delay',
        mmr: 100,
        tags: ['Generated Code Defects', 'Invented Methods'],
        explanation: 'Studies across 2023-25 models treat hallucination as its own error class: the model invents objects, APIs or parameters that conflict with the real library. A 2025 study annotated 6,701 API misuses on StarCoder, Qwen2.5-Coder and Copilot. A plausible name is not evidence that the method exists.'
    },
    {
        setup: 'You review a long generated script. It prints internal values in several places.',
        question: 'Which defect does this match for LLM code?',
        a: 'Deep inheritance',
        b: 'Legacy patches',
        c: 'Hardcoded debugging',
        e: 'Global locks',
        mmr: 100,
        tags: ['Generated Code Defects', 'Leftover Debugging'],
        explanation: 'Large comparisons of ChatGPT, DeepSeek-Coder and Qwen-Coder code against human code in 2024-26 found LLM code more prone to unused constructs and hardcoded debugging, while human code concentrated maintainability issues. Leftover prints are part of the generated profile.'
    },
    {
        setup: 'You sample three generated solutions to one task, and all three pass the tests.',
        question: 'Are they equally safe to deploy?',
        a: 'Always yes',
        b: 'Usually yes',
        c: 'Not necessarily',
        e: 'Never tested',
        mmr: 100,
        tags: ['Generated Code Defects', 'Passing Candidates'],
        explanation: 'A 2026 study found correct solutions from the same model to the same task differing widely in runtime memory behavior, with the spread growing at higher temperatures. Passing the same tests does not make two programs behave alike in production.'
    },
    {
        setup: 'An assistant writes code with a hidden bug, then writes the tests for it.',
        question: 'What do the tests usually do with the bug?',
        a: 'Catch it',
        b: 'Skip it',
        c: 'Agree with it',
        e: 'Crash on it',
        mmr: 100,
        tags: ['Verification & Tests', 'Faulty Code Tests'],
        explanation: 'Tests a model writes from faulty code inherit the fault. In 2025-26 studies fault detection fell from 25 to 14 percent when tests followed faulty code, and bug detection fell 47 percent across 11 models. Code and tests then agree on the wrong behavior.'
    },
    {
        setup: 'Your prompt says: check your code and fix any mistakes. You give no tests or errors.',
        question: 'What does the research say this reliably achieves?',
        a: 'Most fixes',
        b: 'All fixes',
        c: 'Nothing reliable',
        e: 'Every crash',
        mmr: 100,
        tags: ['Verification & Tests', 'Self-Correction'],
        explanation: 'A critical 2024 survey found no evidence that models reliably correct themselves from prompted self-feedback, while self-repair from reliable external feedback such as test results works; 2025 models gained up to 30 points that way. Give the model a real signal.'
    },
    {
        setup: 'A model passes 90 percent of a benchmark whose tasks each have only a few tests.',
        question: 'What would many more tests likely show?',
        a: 'Higher scores',
        b: 'Equal scores',
        c: 'Lower scores',
        e: 'No change',
        mmr: 100,
        tags: ['Verification & Tests', 'Thin Test Suites'],
        explanation: 'With 80 times more tests, pass rates of 26 models including GPT-4 fell by up to 28.9 percent in 2023, and property tests later failed 18 to 23 percent of solutions on StarCoder and CodeLlama. Few tests let wrong code through.'
    },
    {
        setup: 'Two wrong AI suggestions wait in review. One touches simple code, the other dense code.',
        question: 'Which wrong suggestion is likelier to be accepted?',
        a: 'The simple one',
        b: 'Neither one',
        c: 'The dense one',
        e: 'Both equally',
        mmr: 100,
        tags: ['Human Review', 'Complex Code'],
        explanation: 'In a 2026 experiment with 385 participants, higher code complexity significantly raised acceptance of incorrect suggested revisions. A review of automation bias outside software ties it to how hard output is to verify. Hard code is where wrong suggestions slip through.'
    },
    {
        setup: 'Your team asks whether human review still adds anything once an AI reviewer comments.',
        question: 'What did humans add that AI agents did not?',
        a: 'Style fixes',
        b: 'Typo catches',
        c: 'Shared understanding',
        e: 'Lint rules',
        mmr: 100,
        tags: ['Human Review', 'Human Reviewers'],
        explanation: 'Across 278,790 review conversations in 300 projects in 2025-26, human reviewers gave feedback on understanding, testing and knowledge transfer that agents did not, and exchanged 11.8 percent more rounds on AI-generated code.'
    },
    {
        setup: 'AI-co-authored pull requests in an open-source project merge faster than human ones.',
        question: 'What usually explains the speed?',
        a: 'Better tests',
        b: 'Smaller teams',
        c: 'Less feedback',
        e: 'Faster CI',
        mmr: 100,
        tags: ['Human Review', 'Quick Merges'],
        explanation: 'A 2026 study found AI-co-authored pull requests merging faster with minimal feedback, and about 80 percent of those from contributors without prior ownership merging with no explicit review. Fast merges here mean thin review.'
    },
    {
        setup: 'Your assistant adds a friendly explanation to every suggestion. You feel more sure of each one.',
        question: 'How much did explanations help you judge correctly?',
        a: 'Greatly',
        b: 'Moderately',
        c: 'Barely',
        e: 'Completely',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Explanations'],
        explanation: 'In a 2026 study of LLM-generated assertions, explanations gave no overall accuracy benefit, and poor ones raised confidence while lowering accuracy. Another 2026 study found full explanations earning the most trust without the most agreement. Feeling sure is not being right.'
    },
    {
        setup: 'Two volunteers will check AI-flagged errors. One trusts AI tools, the other doubts them.',
        question: 'Who is likelier to catch the AI\'s mistakes?',
        a: 'The trusting one',
        b: 'Neither one',
        c: 'The doubting one',
        e: 'Both equally',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Skeptical Reviewers'],
        explanation: 'In a 2025 study of 2,784 participants on an annotation task, skeptics detected AI errors more reliably, and those favorable to automation over-relied on it. The task was not code. It suggests who should do the checking.'
    },
    {
        setup: 'You ask an LLM to describe a function that contains a subtle off-by-one bug.',
        question: 'What will its summary most likely describe?',
        a: 'The bug',
        b: 'The tests',
        c: 'The intended behavior',
        e: 'The commit log',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Intent Versus Behavior'],
        explanation: 'A 2026 mutation study found GPT-4 summaries describing what code seemed meant to do and missing injected behavior changes on about half of real programs. GPT-5.2 did much better, at 85.3 percent. A summary is evidence about intent, not behavior.'
    },
    {
        setup: 'An AI review lists five spots in your diff. A human reviewer reads it before starting.',
        question: 'Where does the human tend to look next?',
        a: 'The whole diff',
        b: 'The test files',
        c: 'The flagged spots',
        e: 'The commit log',
        mmr: 100,
        tags: ['AI Reviewers', 'Anchoring'],
        explanation: 'In a 2024 controlled experiment with 29 professionals, reviewers who started from an LLM review focused on the flagged locations, found more low-severity issues and no more high-severity ones, and saved no time. The AI review steers attention.'
    },
    {
        setup: 'An AI review agent proposes a code change. The author decides not to use it.',
        question: 'What is the most common reason in large studies?',
        a: 'Merge conflict',
        b: 'Lost comment',
        c: 'Incorrect suggestion',
        e: 'Bad formatting',
        mmr: 100,
        tags: ['AI Reviewers', 'Wrong Suggestions'],
        explanation: 'Over half of unadopted AI agent suggestions in 278,790 conversations were incorrect or fixed another way in 2025-26, and incorrect suggestions were the leading reason agent comments stayed unresolved. Adopted ones added more complexity.'
    },
    {
        setup: 'Your static analyzer reports 400 warnings, most of them false. A teammate proposes LLM triage.',
        question: 'What did LLM triage do at Tencent?',
        a: 'Missed most bugs',
        b: 'Cost too much',
        c: 'Removed false alarms',
        e: 'Added new warnings',
        mmr: 100,
        tags: ['AI Reviewers', 'Warning Triage'],
        explanation: 'In 2026 at Tencent, hybrid LLM and static analysis eliminated 94 to 98 percent of false positives with high recall, at seconds and cents per alarm. A 2024 study reported 81 percent precision on 9,547 warnings. Triage is a good fit for LLMs.'
    },
    {
        setup: 'You assume every AI-generated pull request on GitHub gets a human review before merge.',
        question: 'What did analyses of the AIDev dataset find?',
        a: 'Two reviews each',
        b: 'One review each',
        c: 'Mostly no review',
        e: 'Three reviews each',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Review Coverage'],
        explanation: 'Analyses of the AIDev dataset of 2024-25 agents found most AI-generated pull requests receiving no review, with reviews they got dominated by AI agents; one found 75.8 percent without a recorded human review. Human oversight is rarer than assumed.'
    },
    {
        setup: 'An agent\'s merge rate is much higher in small hobby repositories than in popular ones.',
        question: 'What does that difference mostly reflect?',
        a: 'Agent skill',
        b: 'Code length',
        c: 'Repository standards',
        e: 'Commit time',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Popular Repositories'],
        explanation: 'Across 2.7 million agent pull requests in 2026, merge rates fell from 91.58 percent in repositories without stars to 60.05 percent in those with a thousand or more, inside every agent. A merge rate describes the repository as much as the agent.'
    },
    {
        setup: 'A new developer uses a coding agent to open a large pull request.',
        question: 'Compared with experienced developers\' pull requests, what happens?',
        a: 'Merged sooner',
        b: 'Reviewed less',
        c: 'Accepted less',
        e: 'Reverted never',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Novice Pull Requests'],
        explanation: 'In 22,953 pull requests from 2025, those from less experienced developers drew 4.52 times more review comments, were accepted 31 percent less often and stayed open 5.16 times longer. The agent writes; the reviewer pays.'
    },
    {
        setup: 'You have one hour to review ten generated functions. Two solve hard problems, eight solve easy ones.',
        question: 'Where should most of the hour go?',
        a: 'Easy functions',
        b: 'Equal split',
        c: 'Hard functions',
        e: 'Longest names',
        mmr: 100,
        tags: ['Generated Code Defects', 'Effort Allocation'],
        explanation: 'Copilot\'s suggestions were accepted on 89.3 percent of easy LeetCode problems and 43.4 percent of hard ones in 2024-25, and other tools from 2023 to 2026 showed the same slope. Wrong generated code concentrates where the problem is hard.'
    },
    {
        setup: 'A generated method uses a real library call. You confirmed the method exists.',
        question: 'What could still be wrong with the call?',
        a: 'Its spelling',
        b: 'Its color',
        c: 'Its usage',
        e: 'Its age',
        mmr: 100,
        tags: ['Generated Code Defects', 'Library Calls'],
        explanation: 'In 2023, 62 percent of GPT-4 answers to Stack Overflow questions on 18 Java APIs misused the API, for example leaking resources, and a 2025 study annotated 6,701 misuses on newer models. A real method can still be called the wrong way.'
    },
    {
        setup: 'A generated module declares variables and imports it never uses.',
        question: 'How typical is this of LLM-written code?',
        a: 'Very rare',
        b: 'Human only',
        c: 'Fairly typical',
        e: 'Never seen',
        mmr: 100,
        tags: ['Generated Code Defects', 'Unused Code'],
        explanation: 'Comparisons of over 500,000 samples from ChatGPT, DeepSeek-Coder and Qwen-Coder in 2024-26 found LLM code more prone to unused constructs and hardcoded debugging than human code. Clean up the leftovers in review.'
    },
    {
        setup: 'Generated tests looked strong on a famous benchmark. You run the generator on your own new functions.',
        question: 'What should you expect from the tests?',
        a: 'Stronger tests',
        b: 'Same strength',
        c: 'Weaker tests',
        e: 'No tests',
        mmr: 100,
        tags: ['Verification & Tests', 'Unfamiliar Code'],
        explanation: 'Tests from 12 models in 2025 were about 41 percent accurate with a 40 percent mutation score on leakage-free real functions, against 91.79 percent accuracy on TestEval. Your code is unfamiliar to the model, and the tests show it.'
    },
    {
        setup: 'An agent fixes errors from running the code in a loop. Some bugs are logic mistakes.',
        question: 'How well does the loop repair logic mistakes?',
        a: 'Almost always',
        b: 'Every time',
        c: 'Under half',
        e: 'Never needed',
        mmr: 100,
        tags: ['Verification & Tests', 'Logic Bugs'],
        explanation: 'Across seven 2025 models, iterative self-repair fixed assertion failures, which are logic mistakes, about 45 percent of the time, against much higher rates for syntax and name errors. Logic bugs survive the loop.'
    },
    {
        setup: 'Before running any tests, you ask the model that wrote some C code to list its bugs.',
        question: 'How useful is that list likely to be?',
        a: 'Very useful',
        b: 'Fully complete',
        c: 'Barely useful',
        e: 'Perfectly accurate',
        mmr: 100,
        tags: ['Verification & Tests', 'Model Self-Check'],
        explanation: 'General-purpose open models in 2024 performed very poorly at detecting errors in their own C code, yet fixed much of it once given failing tests or analyzer reports. The tests are the useful part.'
    },
    {
        setup: 'A reviewer asks who will maintain an AI-written change after it merges. Nobody answers.',
        question: 'What did surveyed reviewers say this does?',
        a: 'Speeds review',
        b: 'Changes nothing',
        c: 'Raises cost',
        e: 'Removes review',
        mmr: 100,
        tags: ['Human Review', 'Who Answers'],
        explanation: 'A 2026 survey of 239 practitioners found review effort conditional on an accountable contribution: bounded scope, rationale, validation beyond CI and an owner after merge. A 2025 study found LLM review weakening peer accountability. Missing ownership is debt the reviewer pays.'
    },
    {
        setup: 'Agent pull requests in a large dataset carried more duplicated code than human ones.',
        question: 'How did reviewers feel about them?',
        a: 'More negative',
        b: 'More cautious',
        c: 'More positive',
        e: 'More confused',
        mmr: 100,
        tags: ['Human Review', 'Reviewer Mood'],
        explanation: 'A 2026 study of 2025 agent pull requests found more redundancy and missed reuse, alongside more neutral or positive reviewer sentiment than toward human ones. Plausible-looking code draws a warmer review than it earns.'
    },
    {
        setup: 'Your team adds an AI badge to every generated revision. A colleague expects stricter reviews.',
        question: 'What did an experiment find for acceptance rates?',
        a: 'Much stricter',
        b: 'Much looser',
        c: 'Unchanged rates',
        e: 'Random rates',
        mmr: 100,
        tags: ['Human Review', 'AI Badges'],
        explanation: 'With correctness held fixed, the AI provenance label had no supported effect on acceptance in a 2026 experiment with 385 participants. Labels can change where eyes go, but not the decision. Stricter review needs a process, not a badge.'
    },
    {
        setup: 'Your review tool can show the AI\'s verdict at once, or after you record your own.',
        question: 'Which order reduced overreliance in experiments?',
        a: 'AI first',
        b: 'Side by side',
        c: 'Yours first',
        e: 'AI only',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Decide First'],
        explanation: 'Committing to your own judgment before seeing the AI answer reduced overreliance more than explanations in 2021 and 2025 experiments on non-code tasks, though participants liked it least. Form your view, then compare.'
    },
    {
        setup: 'A vendor says developers accept 40 percent of its suggestions, so they must be good.',
        question: 'What does acceptance rate measure poorly?',
        a: 'Usage volume',
        b: 'Click counts',
        c: 'Suggestion quality',
        e: 'Session length',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Acceptance Numbers'],
        explanation: 'Copilot telemetry from 535 programmers in 2023 showed that optimizing for acceptance lowered suggestion quality, and a 2025 critical review warns against equating acceptance with trust. Acceptance measures what was taken, not what was right.'
    },
    {
        setup: 'Your assistant can show a long explanation, or a quick way to run the suggestion.',
        question: 'Which better prevents accepting wrong answers?',
        a: 'Long explanation',
        b: 'Bold formatting',
        c: 'Quick running',
        e: 'Longer delay',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Easier Checking'],
        explanation: 'Five 2022 studies with 731 participants found overreliance fell when checking the AI answer got cheaper, and code studies in 2023 found live runtime values reducing misplaced reliance. Cheap checking beats more words.'
    },
    {
        setup: 'You ask a second, weaker model to review code that a stronger model wrote.',
        question: 'What might that review do to correctness?',
        a: 'Always improve',
        b: 'Never change',
        c: 'Possibly lower',
        e: 'Double it',
        mmr: 100,
        tags: ['AI Reviewers', 'Second Opinion'],
        explanation: 'In 2026, Codex reviewing Claude drafts lowered the pass rate from 91.4 to 82.8 percent, while Claude reviewing Codex raised it from 71.6 to 89.7. A weaker reviewer can talk a strong model out of correct code.'
    },
    {
        setup: 'Reviewers at a large company saw AI-suggested fixes beside each comment.',
        question: 'What happened to review time?',
        a: 'It fell',
        b: 'It held',
        c: 'It rose',
        e: 'It halved',
        mmr: 100,
        tags: ['AI Reviewers', 'Reviewer Screens'],
        explanation: 'In a 2025 randomized safety trial at Meta, showing AI patch suggestions to reviewers made reviews over 5 percent slower, and showing them only to authors removed the slowdown. Placement decides the cost.'
    },
    {
        setup: 'Engineers mark each review-bot comment fixed or won\'t fix. You use the labels to grade the bot.',
        question: 'What else do those labels reflect?',
        a: 'Nothing else',
        b: 'Model size',
        c: 'Team workload',
        e: 'Comment font',
        mmr: 100,
        tags: ['AI Reviewers', 'Fixed Labels'],
        explanation: 'At Beko in 2026, labels on 2,604 bot comments reflected workflow pressure and priorities as much as comment quality, and LLM judges agreed with them only 0.44 to 0.62 of the time. Labels measure the team too.'
    },
    {
        setup: 'Your company wants AI tools to double the pull requests each engineer merges.',
        question: 'What happened to each reviewer\'s load when that worked?',
        a: 'Halved',
        b: 'Unchanged',
        c: 'Doubled',
        e: 'Vanished',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Throughput Mandate'],
        explanation: 'In one company with 802 developers in 2024-26, merged pull requests per engineer doubled, per-reviewer load roughly doubled, and automated review overtook human review, while merge and revert rates held. Review capacity is the bottleneck.'
    },
    {
        setup: 'An agent was asked to fix one bug and also rewrote a module nobody asked about. It got reverted.',
        question: 'Which revert cause does this match?',
        a: 'Typo error',
        b: 'License issue',
        c: 'Excess scope',
        e: 'Merge timing',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Scope Creep'],
        explanation: 'Overengineering (22.1 percent) and unintended side effects (22.3 percent) led the causes in 500 reverting commits from five 2025 agents, ahead of functional incorrectness. Scope control is part of review.'
    },
    {
        setup: 'A maintainer rejects an agent pull request with one short note.',
        question: 'What reason would that note most likely give?',
        a: 'Wrong license',
        b: 'Bad emoji',
        c: 'Incomplete implementation',
        e: 'Late hour',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Incomplete Work'],
        explanation: 'Rejected agent pull requests from 2025 agents failed mostly through incomplete implementation, specification mismatch and inadequate tests, in predictable patterns. Check that the whole request is done before opening one.'
    },
    {
        setup: 'Your generated script runs without a single error and prints a result.',
        question: 'What does the clean run tell you about correctness?',
        a: 'Fully proven',
        b: 'Mostly proven',
        c: 'Very little',
        e: 'Everything needed',
        mmr: 100,
        tags: ['Generated Code Defects', 'Clean Runs'],
        explanation: 'Of 4,066 ChatGPT (GPT-3.5) programs in 2023, 1,082 ran and returned the wrong output while only 177 failed to compile or crashed. Most wrong generated code runs cleanly. Check the result against what you expected.'
    },
    {
        setup: 'An assistant breezes through simple utility functions. Tomorrow you will ask it for a tricky graph algorithm.',
        question: 'What should you expect from its accuracy?',
        a: 'About the same',
        b: 'Even higher',
        c: 'Noticeably lower',
        e: 'Exactly perfect',
        mmr: 100,
        tags: ['Generated Code Defects', 'Harder Tasks'],
        explanation: 'Copilot\'s suggestions were accepted on 89.3 percent of easy LeetCode problems and 43.4 percent of hard ones in 2024-25, and other tools showed the same drop from 2023 to 2026. Success on easy code does not carry over.'
    },
    {
        setup: 'You change a function on purpose, then ask an LLM for tests of the new version.',
        question: 'What should you check in those tests?',
        a: 'Their speed',
        b: 'Their names',
        c: 'Their expectations',
        e: 'Their length',
        mmr: 100,
        tags: ['Verification & Tests', 'Changed Behavior'],
        explanation: 'In 2026, over 99 percent of failing tests that eight models generated for semantically changed code passed on the original program. Generated tests often expect the old behavior. Check what each test expects.'
    },
    {
        setup: 'A tool shows which planted bugs your generated tests failed to catch.',
        question: 'What should you do with that list?',
        a: 'Ignore it',
        b: 'Delete it',
        c: 'Feed it',
        e: 'Archive it',
        mmr: 100,
        tags: ['Verification & Tests', 'Missed Bugs'],
        explanation: 'Feeding surviving mutants back to the model caught up to 28 percent more faulty snippets in 2023, beat vanilla prompting in 2025, and produced tests Meta engineers accepted 73 percent of the time. The list of misses is the best prompt.'
    },
    {
        setup: 'Most pull requests on your team now come from an agent.',
        question: 'What kind of review talk tends to shrink?',
        a: 'Analytic talk',
        b: 'Bot comments',
        c: 'Social feedback',
        e: 'Diff size',
        mmr: 100,
        tags: ['Human Review', 'Mentoring Loss'],
        explanation: 'Reviews of 2025 agent pull requests in 40,214 pull requests were more analytic and less social, with proportionally more bot comments, while human pull requests drew more elaborative feedback. The teaching side of review shrinks.'
    },
    {
        setup: 'A wrong AI revision sits in a complex function you barely understand.',
        question: 'How does the complexity affect your chance of accepting it?',
        a: 'Lowers it',
        b: 'No effect',
        c: 'Raises it',
        e: 'Removes it',
        mmr: 100,
        tags: ['Human Review', 'Hard Code'],
        explanation: 'Higher code complexity significantly increased acceptance of incorrect revisions in a 2026 experiment with 385 participants. When code is hard to check, ready-made suggestions get waved through more often.'
    },
    {
        setup: 'A tool predicts whether you will accept a completion before generating it.',
        question: 'What does it mostly use to predict?',
        a: 'Code quality',
        b: 'Test results',
        c: 'Your behavior',
        e: 'Bug counts',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Accept Prediction'],
        explanation: 'Filters using only editor telemetry, such as typing and navigation, predicted acceptance well in 2025-26 and nearly doubled acceptance from 18.4 to 34.2 percent. Acceptance reflects the developer\'s state as much as the code.'
    },
    {
        setup: 'Two AI solutions are identical, but one has helpful comments on every line.',
        question: 'Which one will programmers adopt more of?',
        a: 'The bare one',
        b: 'Neither one',
        c: 'The commented one',
        e: 'Both equally',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Commented Code'],
        explanation: 'In 2025, AI-written comments significantly raised how much of the generated code 173 programmers adopted, regardless of expertise. Comments make code look trustworthy. Read the code, not the narration.'
    },
    {
        setup: 'You are unsure whether an AI-generated function is right. You can read it again or run it.',
        question: 'Which choice best calibrates your trust?',
        a: 'Reread it',
        b: 'Ask again',
        c: 'Run it',
        e: 'Rename it',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Running Code'],
        explanation: 'Making AI code cheaper to validate by running it, with live values or intent-clarifying tests, reduced over- and under-reliance and improved correct evaluation in 2023-24 studies. Execution is the cheapest honest check.'
    },
    {
        setup: 'A study measured age, background and AI attitude in people checking AI errors.',
        question: 'Which factor best predicted catching errors?',
        a: 'Age',
        b: 'Gender',
        c: 'Skepticism',
        e: 'Education',
        mmr: 100,
        tags: ['Trust & Acceptance', 'Attitude Effects'],
        explanation: 'In a 2025 study of 2,784 participants on an annotation task, attitude toward AI was the strongest predictor of performance, above demographics: skeptics detected errors more reliably. The task was not code.'
    },
    {
        setup: 'Developers resolved about three in four comments from a new AI reviewer.',
        question: 'Did pull requests close faster on average?',
        a: 'Much faster',
        b: 'Slightly faster',
        c: 'Actually slower',
        e: 'Same speed',
        mmr: 100,
        tags: ['AI Reviewers', 'Resolved Comments'],
        explanation: 'In a 2024 industrial deployment, 73.8 percent of LLM review comments were resolved, yet average pull request closure time rose from 5 hours 52 minutes to 8 hours 20 minutes. Faulty and irrelevant comments add work.'
    },
    {
        setup: 'Some agent pull requests got reviews only from AI review agents.',
        question: 'How did their merge rate compare with human-reviewed ones?',
        a: 'Higher',
        b: 'Equal',
        c: 'Lower',
        e: 'Perfect',
        mmr: 100,
        tags: ['AI Reviewers', 'Review Agents Alone'],
        explanation: 'Agent-only reviewed pull requests merged at 45.2 percent against 68.37 percent for human-only review on 2025 AIDev data, and were abandoned more often. Most review agents had low signal ratios.'
    },
    {
        setup: 'An LLM says your generated function is correct.',
        question: 'How much should that verdict count?',
        a: 'Fully trusted',
        b: 'Mostly trusted',
        c: 'Hint only',
        e: 'Final answer',
        mmr: 100,
        tags: ['AI Reviewers', 'LLM Verdicts'],
        explanation: 'GPT-4o and Gemini 2.0 Flash judged correctness right 68.5 and 63.9 percent of the time on 492 generated code blocks in 2025, worse without the problem description. A verdict that is wrong one time in three is a hint.'
    },
    {
        setup: 'A teammate prefers LLM review comments to comments from colleagues.',
        question: 'What do engineers report LLM comments cost less of?',
        a: 'Reading time',
        b: 'Mental effort',
        c: 'Emotional effort',
        e: 'Detail level',
        mmr: 100,
        tags: ['AI Reviewers', 'Less Stress'],
        explanation: 'Interviews with 20 engineers in 2025 found LLM feedback lower in emotional cost than peer feedback, but its excess detail raised cognitive load, and adoption hinged on trust and context. Easier to hear, harder to process.'
    },
    {
        setup: 'You want to know at creation whether an agent pull request will need heavy review.',
        question: 'Which signal helps predict that?',
        a: 'Agent brand',
        b: 'Weekday',
        c: 'Patch size',
        e: 'Author age',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Early Signals'],
        explanation: 'In 33,707 AIDev pull requests, patch size and file types predicted the expensive review tail at AUC 0.96, and acceptance was predictable from description and metadata. Agent identity added little in another study.'
    },
    {
        setup: 'Less experienced developers open pull requests with agents. Experienced ones do too.',
        question: 'Whose pull requests are larger?',
        a: 'Experienced developers',
        b: 'Neither group',
        c: 'Newer developers',
        e: 'Both equally',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Bigger Requests'],
        explanation: 'In 22,953 pull requests from 2025, those from less experienced developers had 2.15 times more commits and 1.47 times more files changed, drew 4.52 times more review comments and were accepted 31 percent less often.'
    },
    {
        setup: 'An agent opened its pull request from yesterday\'s main branch. Today main has moved.',
        question: 'What problem is common for such pull requests?',
        a: 'License errors',
        b: 'Lost commits',
        c: 'Merge conflicts',
        e: 'Wrong author',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Branch Drift'],
        explanation: 'Merge simulation of over 107,000 agent pull requests from 2025-26 found 27.67 percent conflicting with their target branch. Agents work from a snapshot. Rebase before review.'
    },
    {
        setup: 'You look at reviews on AI-generated pull requests in a large GitHub dataset.',
        question: 'Who left most of those reviews?',
        a: 'Human maintainers',
        b: 'First-time contributors',
        c: 'AI agents',
        e: 'Project founders',
        mmr: 100,
        tags: ['Pull Request Outcomes', 'Who Reviews'],
        explanation: 'Reviews of AI-generated pull requests in the 2024-25 AIDev dataset were dominated by AI agents, most pull requests had no review at all, and 75.8 percent lacked a recorded human review. Count humans, not reviews.'
    },
];
exports.default = aiCodeReviewJuniorQuestions;
