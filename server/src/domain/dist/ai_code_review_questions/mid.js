"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiCodeReviewMidQuestions = [
    {
        setup: 'A generated function fails one test. You expect a single wrong token and a one-minute fix.',
        question: 'What does incorrect LLM code usually contain instead?',
        a: 'One-character typos',
        b: 'Missing imports',
        c: 'Multi-line errors',
        e: 'Wrong indentation',
        mmr: 200,
        tags: ['Generated Code Defects', 'Error Shape'],
        explanation: 'An analysis of incorrect code from six models found errors that are usually non-trivial, span several ' +
            'lines and sit in various locations with various root causes. Generated code also tends to be shorter yet more ' +
            'complex than a canonical solution. Budget for reading the whole function against the requirement, not for ' +
            'hunting one typo.'
    },
    {
        setup: 'A study compared over 500,000 human-written and LLM-written Python and Java samples by defect type.',
        question: 'Which issue was more typical of the LLM samples?',
        a: 'Deep nesting',
        b: 'Long methods',
        c: 'Unused constructs',
        e: 'Legacy workarounds',
        mmr: 200,
        tags: ['Generated Code Defects', 'Defect Profile'],
        explanation: 'LLM-written code from ChatGPT, DeepSeek-Coder and Qwen-Coder was simpler and more repetitive, and more ' +
            'prone to unused constructs and hardcoded debugging. Human code concentrated the structural complexity and ' +
            'maintainability issues of mature codebases. The two profiles differ in kind, so a review checklist written for ' +
            'human mistakes points at the wrong places.'
    },
    {
        setup: 'You ask an LLM whether a function meets its written requirement, and to explain and fix any problem.',
        question: 'What does requesting the explanation and fix do to accuracy?',
        a: 'Improves it',
        b: 'Leaves it unchanged',
        c: 'Worsens it',
        e: 'Makes it random',
        mmr: 200,
        tags: ['AI Reviewers', 'Requirement Checks'],
        explanation: 'LLMs asked whether code meets a natural-language requirement often misclassify correct code as ' +
            'non-compliant, and prompts that require an explanation and a proposed correction raised the misjudgment rate. ' +
            'More detailed instructions made the reviewer less reliable, not more. Check the proposed fix against tests ' +
            'before you treat the verdict as evidence.'
    },
    {
        setup: 'An open model generated C code for a set of tasks. It was then asked to find errors in that code.',
        question: 'How well did it detect its own errors?',
        a: 'Near flawlessly',
        b: 'Better than tests',
        c: 'Very poorly',
        e: 'Like a human',
        mmr: 200,
        tags: ['Verification & Tests', 'Self-Review'],
        explanation: 'The models performed very poorly at detecting either errors or safety issues in the code they had ' +
            'generated. They were much better at fixing the code once they were handed failing tests or analyzer reports. ' +
            'Asking the author to review its own work skips the step that makes repair work: an external signal that ' +
            'something is wrong.'
    },
    {
        setup: 'Your team posts an LLM review on every pull request before a human reviewer opens it.',
        question: 'How many more high-severity issues did humans then catch?',
        a: 'Twice as many',
        b: 'A few more',
        c: 'About the same',
        e: 'Half as many',
        mmr: 200,
        tags: ['AI Reviewers', 'Anchoring'],
        explanation: 'In a controlled experiment with 29 professional developers, reviewers who started from an automated ' +
            'review found more low-severity issues and no more high-severity ones than a fully manual review. They focused ' +
            'on the locations the LLM flagged, saved no time and were no more confident. The AI review shaped where people ' +
            'looked rather than adding what they missed.'
    },
    {
        setup: 'Two pull requests each carry a wrong suggested revision. One edits a simple getter, the other a dense concurrency routine.',
        question: 'Where are reviewers likelier to accept the wrong revision?',
        a: 'The simple getter',
        b: 'Both equally likely',
        c: 'The concurrency routine',
        e: 'Neither of them',
        mmr: 200,
        tags: ['Human Review', 'Complexity'],
        explanation: 'In an experiment with 385 participants, higher code complexity significantly increased over-compliance, ' +
            'meaning reviewers accepted incorrect suggested revisions more often. Outside software, a systematic review ' +
            'ties automation bias to how hard the output is to verify. The hardest code to check is where a ready-made ' +
            'suggestion is most likely to be waved through.'
    },
    {
        setup: 'Reviewers saw one suggested revision. Some were told a human wrote it, and others were told an AI did.',
        question: 'How did the AI label change acceptance?',
        a: 'Much lower',
        b: 'Much higher',
        c: 'Stayed the same',
        e: 'Lower when wrong',
        mmr: 200,
        tags: ['Human Review', 'Provenance'],
        explanation: 'With correctness held fixed, the provenance label had no statistically supported effect on whether ' +
            'reviewers accepted the revision, and it did not change the effect of complexity either. Knowing that code is ' +
            'AI-generated did not make reviewers stricter. A label on a pull request is information, not a review practice.'
    },
    {
        setup: 'A review tool attaches a plain-language explanation to every AI-generated assertion it proposes.',
        question: 'What did explanations do to judging accuracy?',
        a: 'Raised it greatly',
        b: 'Raised it slightly',
        c: 'Negligible benefit',
        e: 'Removed all errors',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Explanations'],
        explanation: 'Explanations gave no overall accuracy benefit, and low-quality explanations lowered accuracy while they ' +
            'raised confidence. In a separate study, fully explained AI code reviews earned the most trust without earning ' +
            'the most agreement. Reviews of automation bias reach the same place: an explanation can make an output feel ' +
            'checked without anyone checking it.'
    },
    {
        setup: 'A developer accepts an AI suggestion, then keeps editing the same code for half an hour.',
        question: 'What share of accepted suggestions did developers keep?',
        a: 'About 95 percent',
        b: 'About 75 percent',
        c: 'About 52 percent',
        e: 'About 10 percent',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Trust Revision'],
        explanation: 'Developers often reversed their trust decisions after accepting, keeping only 52 percent of the original ' +
            'suggestions. They judged trustworthiness mainly by how comprehensible the code was and whether it looked ' +
            'correct, and acceptance also varied with their expertise in the language and the file they were in. An ' +
            'accept click is a provisional decision, not a verdict.'
    },
    {
        setup: 'Developers on your team both over-trust and under-trust AI code. You can change one thing in the tooling.',
        question: 'Which change reduced both kinds of misplaced reliance?',
        a: 'Model confidence scores',
        b: 'Longer AI explanations',
        c: 'Cheaper execution checks',
        e: 'AI provenance labels',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Validation Cost'],
        explanation: 'Live programming, which shows runtime values continuously, lowered the cost of validating AI programs ' +
            'by running them and reduced both over- and under-reliance. A test-driven workflow that clarified intent made ' +
            'programmers significantly more likely to evaluate AI code correctly, with less cognitive load. Making ' +
            'execution cheap beat adding more words.'
    },
    {
        setup: 'Four assistants wrote 100 real Java methods. Some methods called code in other classes, and others stood alone.',
        question: 'Where did the assistants fail most?',
        a: 'Standalone methods',
        b: 'Getter methods',
        c: 'Cross-class methods',
        e: 'Static methods',
        mmr: 200,
        tags: ['Generated Code Defects', 'Dependencies'],
        explanation: 'Copilot, Tabnine, ChatGPT and Bard in 2024 were far less effective when a method depended on code outside its own class. A study of nine 2023-24 models also found that real-project bugs are distributed differently from benchmark bugs. Review cross-class calls in generated code with extra care.'
    },
    {
        setup: 'GPT-4 answered 1,208 real Stack Overflow questions about 18 common Java APIs.',
        question: 'Roughly how many answers misused the API?',
        a: 'About 5 percent',
        b: 'About 20 percent',
        c: 'About 62 percent',
        e: 'About 99 percent',
        mmr: 200,
        tags: ['Generated Code Defects', 'API Misuse'],
        explanation: 'In this 2023 study, 62 percent of GPT-4\'s answers misused the API in ways that could leak resources or crash. A 2025 study annotated 6,701 misuses across three newer models. Misuse differs from an invented API: the call exists, and it is used wrongly.'
    },
    {
        setup: 'GPT-4 solutions passed every test on efficiency-critical problems. You compare their run time with expert solutions.',
        question: 'How did the generated code compare?',
        a: 'About as fast',
        b: 'Slightly faster',
        c: 'Three times slower',
        e: 'Ten times faster',
        mmr: 200,
        tags: ['Generated Code Defects', 'Runtime Efficiency'],
        explanation: 'On a 2024 benchmark, GPT-4 code averaged 3.12 times the execution time of the canonical expert solutions, and the most efficient model in a 2025 benchmark reached about 62 percent of expert efficiency. Against average human submissions, generated code can look fine. Passing tests says nothing about speed.'
    },
    {
        setup: 'You change what a function returns. You ask an LLM to write new tests for the changed code.',
        question: 'Where did the new tests point in a 2026 study?',
        a: 'The new behavior',
        b: 'Random behavior',
        c: 'The old behavior',
        e: 'No behavior',
        mmr: 200,
        tags: ['Verification & Tests', 'Regression Tests'],
        explanation: 'Across eight models and 22,374 program variants, over 99 percent of failing new tests passed on the original program while running the changed code. The tests followed the old behavior rather than the new semantics. Read generated tests against the intended change, not just against green runs.'
    },
    {
        setup: 'LLM-written tests look strong on a popular benchmark. You try them on real functions the models never saw.',
        question: 'How did the tests do on the unseen functions?',
        a: 'Equally well',
        b: 'Slightly better',
        c: 'Far worse',
        e: 'Perfectly',
        mmr: 200,
        tags: ['Verification & Tests', 'Benchmark Leakage'],
        explanation: 'Across 12 models in 2025, tests for unleaked real-world functions were about 41 percent accurate with a 40 percent mutation score, against 91.79 percent accuracy on a common benchmark. Familiar benchmark code flatters generated tests. Expect weaker tests on your own code.'
    },
    {
        setup: 'Agent patches for 500 real issues passed their test suites. Researchers then checked each patch with formal verification.',
        question: 'How many test-passing patches had counterexamples?',
        a: 'Almost none',
        b: 'About 5 percent',
        c: 'About a quarter',
        e: 'Nearly all',
        mmr: 200,
        tags: ['Verification & Tests', 'Formal Verification'],
        explanation: 'Formal verification refuted about a quarter of test-passing Claude Opus 4.8 patches in a 2026 study, and verification of 2025 generated GPU kernels caught subtle errors that testing missed. Tests sample behavior and proofs cover it. Passing tests leave room for real defects.'
    },
    {
        setup: 'Repeat reviewers handled agent pull requests for seven months. The pull requests did not get smaller over that time.',
        question: 'How did their approvals change?',
        a: 'Fell steadily',
        b: 'Stayed flat',
        c: 'Rose steadily',
        e: 'Varied randomly',
        mmr: 200,
        tags: ['Human Review', 'Habituation'],
        explanation: 'In a 2026 study of 400 repeat reviewers and 11,429 reviews of 2025 agent pull requests, approval rose from 30.1 to 36.8 percent while inline comments fell. The authors read this as habituation under workload rather than calibrated trust. Familiarity with agent output can quietly lower the bar.'
    },
    {
        setup: 'An agent\'s pull request description lists a fix. The diff does not contain it.',
        question: 'How did such pull requests fare in review?',
        a: 'Merged faster',
        b: 'Merged equally',
        c: 'Accepted less',
        e: 'Never noticed',
        mmr: 200,
        tags: ['Human Review', 'Description Mismatch'],
        explanation: 'In 23,247 pull requests from 2025 agents, those with a high mismatch between description and code were accepted 28.3 percent of the time against 80.0 percent, and took 3.5 times longer to merge. Claims of unimplemented changes were the most common mismatch. Read the diff, not the summary.'
    },
    {
        setup: 'Contributors with no prior ownership of the code opened AI-co-authored pull requests in open-source projects.',
        question: 'How were those pull requests usually merged?',
        a: 'After long debate',
        b: 'After two approvals',
        c: 'Without explicit review',
        e: 'After a revert',
        mmr: 200,
        tags: ['Human Review', 'Review Depth'],
        explanation: 'A 2026 study of AIDev with code ownership added found AI-co-authored pull requests merging faster with minimal feedback, and about 80 percent of those from non-owners merging without explicit review. An earlier analysis found most AI pull requests receiving no human review. Speed here reflects less review, not better code.'
    },
    {
        setup: 'You ask GPT-4 to summarize a function. Unknown to you, one line was changed to alter its behavior.',
        question: 'What did GPT-4 summaries tend to describe?',
        a: 'The changed line',
        b: 'The test cases',
        c: 'The intended behavior',
        e: 'The file history',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Code Summaries'],
        explanation: 'In 624 mutation and summary evaluations in 2026, GPT-4 summaries missed the injected behavior change on about half of real programs, describing what the code seemed meant to do. GPT-5.2 got 85.3 percent right. The gap narrows by generation and does not close.'
    },
    {
        setup: 'Developers hunted bugs with AI-written summaries beside the code. Some summaries were wrong.',
        question: 'What did a wrong summary do to bug detection?',
        a: 'Improved it',
        b: 'Left it unchanged',
        c: 'Degraded it',
        e: 'Doubled it',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Wrong Summaries'],
        explanation: 'In a 2026 controlled study with 47 participants, AI summaries generally helped with summarizing, but incorrect AI assistance substantially degraded bug detection. A reviewer who reads the summary first inherits its mistakes. Treat a summary as a claim to check.'
    },
    {
        setup: 'A proactive assistant offered code suggestions both mid-task and right after a commit.',
        question: 'Which suggestions did developers engage with more?',
        a: 'Mid-task ones',
        b: 'Random ones',
        c: 'Post-commit ones',
        e: 'Overnight ones',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Suggestion Timing'],
        explanation: 'In a 2026 field study of 229 interventions, suggestions at workflow boundaries such as post-commit drew 52 percent engagement, while mid-task ones were dismissed 62 percent of the time. Copilot telemetry in 2023 showed that hiding likely rejections saves verification time. When a suggestion arrives shapes whether it is read.'
    },
    {
        setup: 'Your AI reviewer handles small fixes well. Your team now sends it 200-line diffs.',
        question: 'What happened to AI review quality on large diffs?',
        a: 'Stayed stable',
        b: 'Improved slightly',
        c: 'Collapsed sharply',
        e: 'Became perfect',
        mmr: 200,
        tags: ['AI Reviewers', 'Diff Size'],
        explanation: 'In a 2026 study of five models, F1 fell from 0.657 on diffs under 10 lines to 0.043 on diffs over 150 lines. The best model scored far higher on injected bugs than on real ones. Large diffs need human review, or smaller diffs.'
    },
    {
        setup: 'Reviewers at Mozilla and Ubisoft saw LLM-generated review comments on their patches.',
        question: 'Which comment type did reviewers accept most?',
        a: 'Functional bugs',
        b: 'Security issues',
        c: 'Structural refactors',
        e: 'License notes',
        mmr: 200,
        tags: ['AI Reviewers', 'Comment Types'],
        explanation: 'In this 2024 study of 587 patch reviews, refactoring comments were accepted at about 18 percent against about 5 percent for functional comments, and only 7 to 8 percent of all generated comments were accepted. Accepted ones were as likely as human comments to lead to a revision.'
    },
    {
        setup: 'Codex writes a draft and a second model reviews it. You can pick a stronger or a weaker reviewer.',
        question: 'When did a second model help in 2026 studies?',
        a: 'Any second model',
        b: 'Same-family models',
        c: 'Stronger reviewers',
        e: 'Weaker reviewers',
        mmr: 200,
        tags: ['AI Reviewers', 'Cross-Model Review'],
        explanation: 'Claude reviewing Codex raised pass rates from 71.6 to 89.7 percent, while Codex reviewing Claude lowered them. Another 2026 study found a different-family reviewer no better than a fresh same-model session. The reviewer\'s strength decides, not just its family.'
    },
    {
        setup: 'You read 500 commits that reverted agent changes, to learn why they were undone.',
        question: 'Which causes led the list?',
        a: 'Typo errors',
        b: 'License problems',
        c: 'Side effects',
        e: 'Style changes',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Revert Causes'],
        explanation: 'Unintended side effects (22.3 percent) and overengineering (22.1 percent) led, ahead of functional incorrectness (17.7 percent), in 500 reverting commits from five 2025 agents. Agents struggle with scope more than with plain correctness.'
    },
    {
        setup: 'You track merged agent pull requests and human pull requests in the same repositories.',
        question: 'Which ones attract verified follow-up fixes more often?',
        a: 'Human ones',
        b: 'Neither one',
        c: 'Agent ones',
        e: 'Both equally',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Follow-Up Fixes'],
        explanation: 'Merged agent pull requests drew verified follow-up fixes at 1.62 times the odds of human ones in a 2026 study, and corrective work ran modestly higher in other studies of 2025 agents. A survival study found agent code modified less overall, so the gap is in corrections, and small.'
    },
    {
        setup: 'Less experienced developers used AI agents to open pull requests in open-source projects.',
        question: 'How did their pull requests compare with experienced developers\'?',
        a: 'Smaller, faster',
        b: 'About the same',
        c: 'Larger, slower',
        e: 'Rejected outright',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Contributor Experience'],
        explanation: 'In 22,953 pull requests from 2025, those from less experienced developers were larger, drew 4.52 times more review comments, were accepted 31 percent less often and stayed open 5.16 times longer. Generated volume shifts the checking onto reviewers.'
    },
];
exports.default = aiCodeReviewMidQuestions;
