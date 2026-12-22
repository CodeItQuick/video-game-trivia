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
    {
        setup: 'A generated function fails one test. You plan to look for a single bad token.',
        question: 'Where do errors in LLM code usually sit?',
        a: 'One token',
        b: 'One import',
        c: 'Several lines',
        e: 'The comments',
        mmr: 200,
        tags: ['Generated Code Defects', 'Error Spread'],
        explanation: 'An analysis of incorrect code from six 2023-24 models found errors usually non-trivial, spanning several lines and locations, and generated code was shorter yet more complex than canonical solutions. Read the whole function against the requirement.'
    },
    {
        setup: 'A generated program builds, runs and prints a number. You have not checked the number.',
        question: 'How do most wrong generated programs fail?',
        a: 'They crash',
        b: 'They hang',
        c: 'They mislead',
        e: 'They warn',
        mmr: 200,
        tags: ['Generated Code Defects', 'Plausible Output'],
        explanation: 'Of 4,066 ChatGPT (GPT-3.5) programs in 2023, 1,082 ran and returned wrong output, against 177 that failed to compile or crashed. Most wrong generated code produces a plausible answer. Check the answer, not just the run.'
    },
    {
        setup: 'A generated method opens a database connection and returns. It compiles, and the call exists.',
        question: 'Which defect class should you still check?',
        a: 'Invented API',
        b: 'Syntax error',
        c: 'API misuse',
        e: 'Wrong language',
        mmr: 200,
        tags: ['Generated Code Defects', 'Resource Leaks'],
        explanation: 'In 2023, 62 percent of GPT-4 answers to real Stack Overflow questions on 18 Java APIs misused the API in ways that leak resources or crash, and a 2025 study annotated 6,701 misuses. A real API used wrongly is a different defect from an invented one.'
    },
    {
        setup: 'GPT-4 repairs its own code after failing tests. You can change who writes the feedback.',
        question: 'Which feedback unlocked gains its own feedback did not?',
        a: 'Its own critique',
        b: 'A random hint',
        c: 'An expert human',
        e: 'A longer prompt',
        mmr: 200,
        tags: ['Verification & Tests', 'Feedback Source'],
        explanation: 'In 2023, feedback from expert human programmers on GPT-4 programs, and from GPT-4 on GPT-3.5 programs, unlocked repair gains the model\'s own feedback did not, and 2025 work found self-generated tests biasing repair. The critic\'s quality limits the fix.'
    },
    {
        setup: 'A teammate says an AI test suite at full line coverage proves the code is safe.',
        question: 'What can such a suite\'s mutation score look like?',
        a: 'Also complete',
        b: 'Near complete',
        c: 'Very low',
        e: 'Not defined',
        mmr: 200,
        tags: ['Verification & Tests', 'Mutation Score'],
        explanation: 'In 2025 one LLM-generated suite at 100 percent coverage killed 4 percent of mutants, and other 2024-26 studies found about 80 percent coverage beside about 35 percent mutation score. Coverage counts executed lines; mutation score counts caught bugs.'
    },
    {
        setup: 'You compare two test generators by mutation score. The code under test may already be wrong.',
        question: 'How much should the score guide your choice?',
        a: 'Fully',
        b: 'Mostly',
        c: 'Little',
        e: 'Inversely',
        mmr: 200,
        tags: ['Verification & Tests', 'Buggy Code Under Test'],
        explanation: 'A 2026 replication found that when the code under test may already be buggy, coverage and mutation scores of LLM-generated tests stopped predicting whether they found the real bug. In regression settings with bug-free code they stayed useful for comparing models.'
    },
    {
        setup: 'Your platform marks AI-suggested revisions with an AI badge, hoping reviewers will be stricter.',
        question: 'What did a 385-person experiment find for acceptance?',
        a: 'Much stricter',
        b: 'Much looser',
        c: 'Essentially unchanged',
        e: 'Randomly changed',
        mmr: 200,
        tags: ['Human Review', 'Labels'],
        explanation: 'In a 2026 experiment with correctness held fixed, the AI provenance label had no supported effect on whether reviewers accepted a revision. Other work found a label raised fixation time without raising thoroughness. A badge is information, not a review practice.'
    },
    {
        setup: 'Generated and hand-written code are mixed in one file with no markers.',
        question: 'How well can developers tell which is which?',
        a: 'Very well',
        b: 'Perfectly',
        c: 'Often not',
        e: 'By style alone',
        mmr: 200,
        tags: ['Human Review', 'Unlabelled Code'],
        explanation: 'In a 2024 eye-tracking study with 28 participants validating Copilot code, developers often failed to identify the LLM origin without being told. Awareness raised their search and performance. Without provenance, reviewers cannot adjust where they look.'
    },
    {
        setup: 'Two agents open similar pull requests with very differently written descriptions.',
        question: 'What did a 2026 study link description style to?',
        a: 'Nothing measurable',
        b: 'Only CI time',
        c: 'Reviewer response',
        e: 'Only file count',
        mmr: 200,
        tags: ['Human Review', 'Agent Writing'],
        explanation: 'Across five 2025 agents, pull request description style was associated with reviewer engagement, response time and merge outcome, and descriptions claiming unimplemented changes were accepted far less. How an agent writes shapes how it is reviewed.'
    },
    {
        setup: 'You staff a team to check AI-flagged errors. Some members are AI enthusiasts and some are skeptics.',
        question: 'Who caught the AI\'s errors more reliably?',
        a: 'The enthusiasts',
        b: 'The newest',
        c: 'The skeptics',
        e: 'The oldest',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Reviewer Attitude'],
        explanation: 'In a 2025 study of 2,784 participants on an annotation task, attitude toward AI predicted performance above demographics: skeptics detected errors more reliably and enthusiasts over-relied. The task was not code, so treat it as a lesson about review staffing.'
    },
    {
        setup: 'Your completion tool can highlight parts of a suggestion to guide the reader.',
        question: 'Which highlights sped up programmers in 2023?',
        a: 'Low-probability tokens',
        b: 'Random tokens',
        c: 'Predicted edits',
        e: 'Long tokens',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Edit Prediction'],
        explanation: 'Highlighting tokens a programmer was predicted to edit gave faster completion and more targeted edits for 30 programmers in 2023, while highlighting low-probability tokens gave no benefit. Point reviewers at what people actually change.'
    },
    {
        setup: 'A model predicts acceptance of a completion before any code is generated.',
        question: 'What does that tell you about acceptance rates?',
        a: 'Measure correctness',
        b: 'Measure speed',
        c: 'Track developers',
        e: 'Track models',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Acceptance Prediction'],
        explanation: 'In 2025-26, filters using only editor telemetry predicted acceptance well, and one nearly doubled acceptance from 18.4 to 34.2 percent without seeing code. If acceptance is predictable without the code, it cannot be a measure of the code.'
    },
    {
        setup: 'You ask an LLM to confirm a correct function meets its written requirement.',
        question: 'What error did LLMs often make here?',
        a: 'Approving bad code',
        b: 'Ignoring the spec',
        c: 'Rejecting good code',
        e: 'Rewriting the spec',
        mmr: 200,
        tags: ['AI Reviewers', 'Requirement Checks'],
        explanation: 'LLMs in 2025 often misclassified correct code as not meeting the requirement, and prompts asking for an explanation and a fix raised the misjudgment rate. A rejection from an LLM reviewer needs checking as much as an approval.'
    },
    {
        setup: 'Developers resolved most comments from a new LLM reviewer. Leadership expects faster pull requests.',
        question: 'What happened to average closure time in that deployment?',
        a: 'Fell sharply',
        b: 'Stayed flat',
        c: 'Rose noticeably',
        e: 'Fell slightly',
        mmr: 200,
        tags: ['AI Reviewers', 'Closure Time'],
        explanation: 'In one 2024 industrial deployment, developers resolved 73.8 percent of LLM comments, yet average closure time rose from 5 hours 52 minutes to 8 hours 20 minutes. Faulty and irrelevant comments cost time. Resolved is not the same as faster.'
    },
    {
        setup: 'An in-house LLM reviewer filters its own comments for precision before posting.',
        question: 'What precision did one such reviewer report?',
        a: 'About 10 percent',
        b: 'About 30 percent',
        c: 'About 75 percent',
        e: 'About 99 percent',
        mmr: 200,
        tags: ['AI Reviewers', 'Filtered Reviewers'],
        explanation: 'BitsAI-CR at ByteDance reported about 75 percent precision in 2025, and RovoDev at Atlassian reported 38.7 percent of comments leading to code changes in 2026. Both figures come from the teams that built the tools, and both depend on filtering out most drafts.'
    },
    {
        setup: 'You read why rejected agent pull requests failed, to brief your agent users.',
        question: 'What did rejection taxonomies find most often?',
        a: 'Rare edge cases',
        b: 'Random failures',
        c: 'Incomplete work',
        e: 'Style disputes',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Rejection Patterns'],
        explanation: 'Rejected agent pull requests from 2025 agents failed in repetitive, predictable ways, led by incomplete implementation, specification mismatch and inadequate tests. Human rejections spread across more context-specific reasons. Predictable failures suit a checklist.'
    },
    {
        setup: 'Maintainers merged most Claude Code pull requests in 157 projects.',
        question: 'How many merged ones went in without any changes?',
        a: 'Nearly all',
        b: 'About 90 percent',
        c: 'About 55 percent',
        e: 'About 10 percent',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Merged but Edited'],
        explanation: 'Of merged Claude Code pull requests in 2025, 54.9 percent went in without modification and 45.1 percent needed further changes, and another study found 15.4 percent of merged agent pull requests needing explicit reviewer work. A merge often includes human repair.'
    },
    {
        setup: 'Your team picks a coding agent partly on how rarely its changes get reverted.',
        question: 'How large did revert rates vary across agents?',
        a: 'Not at all',
        b: 'Within a point',
        c: 'Several times over',
        e: 'A hundred times',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Agent Differences'],
        explanation: 'Reverting commits appeared in 0.7 percent of Codex pull requests and 7.6 percent of Copilot ones among 33,580 from 2025 agents, and another study put Codex below the human revert rate and Devin above it. Revert rates are agent-specific.'
    },
    {
        setup: 'A generated function solves a slightly different problem than the one you asked for.',
        question: 'Which bug pattern from LLM taxonomies is this?',
        a: 'Syntax error',
        b: 'Type mismatch',
        c: 'Misread prompt',
        e: 'Merge conflict',
        mmr: 200,
        tags: ['Generated Code Defects', 'Misread Prompts'],
        explanation: 'Taxonomies of bugs in code from Codex, CodeGen and PanGu-Coder in 2022, and from nine 2023-24 models, list misinterpreting the prompt among recurring patterns beside missed corner cases and hallucinated objects. Check the code against the request, not just the tests.'
    },
    {
        setup: 'You ask an LLM to make a slow production endpoint faster.',
        question: 'Where did LLMs struggle most in real performance tasks?',
        a: 'Writing syntax',
        b: 'Naming variables',
        c: 'Finding hotspots',
        e: 'Adding comments',
        mmr: 200,
        tags: ['Generated Code Defects', 'Hotspot Finding'],
        explanation: 'On 65 real Java performance tasks in 2025, LLM solutions were volatile and lagged human developers, and the main limitation was pinpointing the hotspot. Merged agent performance fixes in 2026 often failed to deliver. Profile first, then ask.'
    },
    {
        setup: 'GPT-5 reconstructed a missing file in real repositories with the full codebase in context.',
        question: 'Roughly what share did it pass?',
        a: 'About 90 percent',
        b: 'About 70 percent',
        c: 'About 38 percent',
        e: 'About 5 percent',
        mmr: 200,
        tags: ['Generated Code Defects', 'Masked Files'],
        explanation: 'GPT-5 passed 37.57 percent of masked-file reconstructions under strict tests in 2026, GPT-4 passed 20.73 percent of EvoCodeBench in 2024, and the best model passed 45.6 percent of class-level tasks. Repository work stays hard even for frontier models.'
    },
    {
        setup: 'An open model wrote C code, then was asked to point out errors in that code.',
        question: 'How well did it find them?',
        a: 'Very well',
        b: 'Fairly well',
        c: 'Very poorly',
        e: 'Perfectly',
        mmr: 200,
        tags: ['Verification & Tests', 'Own Errors'],
        explanation: 'General-purpose open models in 2024 performed very poorly at detecting errors and safety issues in their own C code, yet fixed much of it once handed failing tests or analyzer reports. Detection is the weak step, so supply it from outside.'
    },
    {
        setup: 'An agent repairs code from test failures. Syntax and name errors vanish fast, one failure remains.',
        question: 'Which error type is likely left?',
        a: 'Syntax error',
        b: 'Import error',
        c: 'Assertion failure',
        e: 'Name error',
        mmr: 200,
        tags: ['Verification & Tests', 'Assertion Failures'],
        explanation: 'Across seven 2025 models, iterative self-repair fixed assertion failures, the logic mistakes, only about 45 percent of the time, against much higher rates for syntax and name errors. What remains is the bug a human must read for.'
    },
    {
        setup: 'Your generated tests let several planted bugs survive. You can tell the model which ones.',
        question: 'What does that feedback tend to do?',
        a: 'Nothing measurable',
        b: 'Fewer bugs caught',
        c: 'More bugs caught',
        e: 'Slower builds',
        mmr: 200,
        tags: ['Verification & Tests', 'Surviving Mutants'],
        explanation: 'Feeding surviving mutants back to the model caught up to 28 percent more faulty snippets in 2023 and beat vanilla prompting in 2025, and Meta engineers accepted 73 percent of mutation-guided tests in 2025. Specific misses make specific tests.'
    },
    {
        setup: 'An agent pull request reimplements a helper your repository already has. Reviewers approve it warmly.',
        question: 'What does this pattern illustrate?',
        a: 'Careful review',
        b: 'Rare accident',
        c: 'Plausibility bias',
        e: 'Good reuse',
        mmr: 200,
        tags: ['Human Review', 'Missed Reuse'],
        explanation: 'A 2026 study of 2025 agent pull requests found more redundancy and missed reuse, yet more neutral or positive reviewer sentiment than toward human ones. The authors read it as surface plausibility masking debt. Tidy code still needs a reuse check.'
    },
    {
        setup: 'A junior developer is asked to approve generated Python they did not write.',
        question: 'How well do beginners understand such code?',
        a: 'Very well',
        b: 'As seniors',
        c: 'Often poorly',
        e: 'Always perfectly',
        mmr: 200,
        tags: ['Human Review', 'Junior Reviewers'],
        explanation: 'In 2025, 32 CS1 students understood generated implementations on 32.5 percent of 160 tasks, and a 2024 study of 120 beginners found the same struggles, with automation bias a named barrier. Pair beginners with tests, not just approval rights.'
    },
    {
        setup: 'You want to learn why maintainers reject agent pull requests in your ecosystem.',
        question: 'What will most rejected pull requests tell you directly?',
        a: 'Clear reasons',
        b: 'Long threads',
        c: 'Very little',
        e: 'Formal reviews',
        mmr: 200,
        tags: ['Human Review', 'Silent Closures'],
        explanation: '84.2 percent of rejected agent pull requests from 2025 agents closed without inline feedback, and lack of meaningful reviewer engagement was itself a rejection pattern in 600 analyzed cases. You must infer most reasons yourself.'
    },
    {
        setup: 'You log how long students look at each AI completion before accepting it.',
        question: 'Which pattern went with better attention-check scores?',
        a: 'Faster accepts',
        b: 'More accepts',
        c: 'Longer dwell',
        e: 'Fewer edits',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Dwell Time'],
        explanation: 'In a 2026 study, higher tab-accept rates went with worse attention-check performance, and longer dwell time went with better. It is an association. Slowing down at the accept key is a cheap habit.'
    },
    {
        setup: 'Developers both over-trust and under-trust AI code. You can show runtime values as they type.',
        question: 'What did live programming do to reliance?',
        a: 'Raised overreliance',
        b: 'Raised underreliance',
        c: 'Reduced both',
        e: 'Changed neither',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Live Values'],
        explanation: 'In a 2023 study with 17 participants, live programming lowered the cost of validating AI programs by running them and reduced both over- and under-reliance; a test-driven workflow did the same for 15 programmers. Cheap execution calibrates trust.'
    },
    {
        setup: 'You add explanations to AI answers, but reviewers still accept wrong ones.',
        question: 'What must an explanation do to reduce overreliance?',
        a: 'Sound confident',
        b: 'Run longer',
        c: 'Ease checking',
        e: 'Use jargon',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Checking Cost'],
        explanation: 'Five 2022 studies with 731 participants found overreliance fell only when checking the AI\'s answer became cheaper, and rose with task difficulty. An explanation that does not lower the cost of verification does not help.'
    },
    {
        setup: 'Your AI reviewer reports ten bugs on a release branch. You must decide what to do.',
        question: 'What share should you expect to be real?',
        a: 'All of them',
        b: 'Nine of them',
        c: 'About half',
        e: 'None of them',
        mmr: 200,
        tags: ['AI Reviewers', 'Confirmation Rate'],
        explanation: 'In 2026, about half of the bugs Copilot code review raised in two professional projects were confirmed, and a multi-model campaign discarded about 80 percent of proposed defects. Mainstream 2024 LLMs detected poorly whether an issue existed at all. Verify before acting.'
    },
    {
        setup: 'You ask an LLM to judge generated code correct or not, without giving it the task description.',
        question: 'What happens to its accuracy?',
        a: 'It improves',
        b: 'It holds',
        c: 'It drops',
        e: 'It doubles',
        mmr: 200,
        tags: ['AI Reviewers', 'Missing Context'],
        explanation: 'With problem descriptions, GPT-4o and Gemini 2.0 Flash classified correctness right 68.5 and 63.9 percent of the time in 2025, and both did worse without them. An LLM reviewer judges against the spec it is given.'
    },
    {
        setup: 'You audit comments from 13 code review agents on agent pull requests.',
        question: 'How many agents averaged above 60 percent signal?',
        a: 'All thirteen',
        b: 'Ten of them',
        c: 'Just one',
        e: 'None at all',
        mmr: 200,
        tags: ['AI Reviewers', 'Signal Ratio'],
        explanation: 'On 2025 AIDev data, 12 of 13 code review agents had an average signal ratio below 60 percent, and agent-only reviewed pull requests merged at 45.2 against 68.37 percent with human review. Most review-agent output was noise.'
    },
    {
        setup: 'Two projects merge agent changes. One reviews almost all of them, the other few.',
        question: 'Which one carries more later maintenance on agent code?',
        a: 'The reviewing one',
        b: 'Neither one',
        c: 'The non-reviewing one',
        e: 'Both equally',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Review Rates'],
        explanation: 'Across 182 repositories in 2026, each 10-point rise in the no-review rate went with about 6 percent more agent maintenance burden. The study shows association, not cause, but skipped review comes back as later fixes.'
    },
    {
        setup: 'Five agents open pull requests against the same busy branch on one morning.',
        question: 'Roughly how often did agent pull requests hit merge conflicts?',
        a: 'About 2 percent',
        b: 'About 10 percent',
        c: 'About 28 percent',
        e: 'About 80 percent',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Parallel Agents'],
        explanation: 'Merge simulation of over 107,000 agent pull requests from 2025-26 found a 27.67 percent conflict rate. Agents branch from a snapshot and the target moves. Serialize or rebase agent work on busy branches.'
    },
    {
        setup: 'An agent opens a pull request labelled as security hardening.',
        question: 'How do such agent pull requests usually fare?',
        a: 'Merged faster',
        b: 'Merged equally',
        c: 'Reviewed longer',
        e: 'Merged unread',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Security Labels'],
        explanation: 'Among 33,000 AIDev pull requests from 2025 agents, security-related ones merged less often and waited longer for review, and rejection tracked complexity and verbosity rather than the topic. Heightened scrutiny shows up as latency.'
    },
    {
        setup: 'An agent generates a whole class with several cooperating methods. Some methods fail.',
        question: 'Which failure type dominated such classes?',
        a: 'Syntax',
        b: 'Formatting',
        c: 'Logic',
        e: 'Licensing',
        mmr: 200,
        tags: ['Generated Code Defects', 'Class-Level Bugs'],
        explanation: 'Of 500 annotated class-level failures from frontier models in 2026, 56.2 percent were logic errors and 38.0 percent dependency errors, and repository-level code from 2024 models had undefined variables and missing members. Cross-method coordination is the weak point.'
    },
    {
        setup: 'You raise the sampling temperature and pass rates go up slightly.',
        question: 'What else rose with temperature in a 2026 study?',
        a: 'Code comments',
        b: 'Test speed',
        c: 'Memory variability',
        e: 'Type safety',
        mmr: 200,
        tags: ['Generated Code Defects', 'Temperature Effects'],
        explanation: 'A 2026 study on BigOBench and CodeContests found runtime memory behavior diverging more across correct solutions at higher temperatures, even as pass@1 improved. A better pass rate can hide less predictable programs.'
    },
    {
        setup: 'Your bug tracker for generated code has one category: logic error.',
        question: 'Which separate class do studies say it misses?',
        a: 'Cosmetic issues',
        b: 'Typing speed',
        c: 'Hallucinated APIs',
        e: 'Merge timing',
        mmr: 200,
        tags: ['Generated Code Defects', 'Error Classes'],
        explanation: 'Thematic and annotation studies across 2023-25 models find hallucination, inventing objects, APIs or facts that conflict with the project or library, as its own error class beside logic errors. Track it separately so you can check for it.'
    },
    {
        setup: 'A correct formal specification is available for each issue an agent fixes.',
        question: 'How much did such specifications lift resolution?',
        a: 'Not at all',
        b: 'Two points',
        c: 'Ten points',
        e: 'Fifty points',
        mmr: 200,
        tags: ['Verification & Tests', 'Formal Specs'],
        explanation: 'With Claude Opus 4.8 on 500 real issues in 2026, a correct formal specification lifted resolution from 85 to 95 percent, while an agent that wrote its own gained nothing. The specification is the hard part.'
    },
    {
        setup: 'One model writes a feature and its unit tests in a single pass. All tests pass.',
        question: 'Why is the green result weak evidence?',
        a: 'Slow runner',
        b: 'Old library',
        c: 'Shared mistakes',
        e: 'Short names',
        mmr: 200,
        tags: ['Verification & Tests', 'Coupled Generation'],
        explanation: 'When tests follow faulty code from the same model, faults are copied into the assertions: fault detection fell from 25 to 14 percent in 2026, and bug detection fell 47 percent across 11 models. Green can mean both are wrong the same way.'
    },
    {
        setup: 'Your generated code fails the linter with dozens of findings.',
        question: 'What is the most effective next step?',
        a: 'Ignore findings',
        b: 'Disable linter',
        c: 'Return findings',
        e: 'Rewrite manually',
        mmr: 200,
        tags: ['Verification & Tests', 'Linter Loop'],
        explanation: 'Feeding analyzer findings back to GPT-4o in 2025 cut readability violations from over 80 to 11 percent and reliability warnings from over 50 to 11 percent in ten rounds. Open 2024 models also fixed much from analyzer reports.'
    },
    {
        setup: 'You compare review threads on agent pull requests with those on human ones.',
        question: 'Which kind draws more bot comments?',
        a: 'Human ones',
        b: 'Neither kind',
        c: 'Agent ones',
        e: 'Both equally',
        mmr: 200,
        tags: ['Human Review', 'Bot-Heavy Reviews'],
        explanation: 'Reviews of 33,596 pull requests from five 2025 agents drew proportionally more bot comments and more analytic, less social communication than reviews of 6,618 human ones. Agent pull requests get more machine review and less mentoring.'
    },
    {
        setup: 'A wrong suggestion sits in an intricate concurrency routine. Another sits in a short getter.',
        question: 'Which is more likely to slip through review?',
        a: 'The getter one',
        b: 'Neither one',
        c: 'The concurrency one',
        e: 'Both alike',
        mmr: 200,
        tags: ['Human Review', 'Verification Load'],
        explanation: 'Higher code complexity significantly increased acceptance of incorrect revisions in a 2026 experiment with 385 participants, and automation bias rises with verification difficulty outside software too. Spend scrutiny where checking is hardest.'
    },
    {
        setup: 'Programmers judge whether LLM-written assertions are right. Some assertions are wrong.',
        question: 'How accurate were judgments of the wrong ones?',
        a: 'About 90 percent',
        b: 'About 74 percent',
        c: 'About half',
        e: 'About zero',
        mmr: 200,
        tags: ['Human Review', 'Wrong Assertions'],
        explanation: 'Programmers judged correct assertions at 74 percent and incorrect ones at 49 percent, with equal confidence, in a 2026 experiment with 86 programmers. Wrong checks look right more often than right ones look wrong.'
    },
    {
        setup: 'Before rollout, users debugged the AI\'s errors to learn when to trust it.',
        question: 'How did their reliance change?',
        a: 'Better calibrated',
        b: 'Sharply higher',
        c: 'Lower overall',
        e: 'Fully unchanged',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Debugging Exercise'],
        explanation: 'A 2024 study with 234 participants on a non-code task found debugging the AI first lowered reliance across the board instead of calibrating it, so good advice was rejected too. Exposure to weaknesses alone does not teach discrimination.'
    },
    {
        setup: 'Reviewers saw AI code reviews with full explanations, short feedback, or nothing.',
        question: 'Which version earned the most trust?',
        a: 'No explanations',
        b: 'Short feedback',
        c: 'Full explanations',
        e: 'Random mix',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Trust Versus Agreement'],
        explanation: 'In a 2026 study with 34 participants, fully explained AI reviews earned the most trust but not the most agreement, which went to short feedback. A 2026 assertion study found poor explanations raised confidence and lowered accuracy.'
    },
    {
        setup: 'Eye tracking followed 33 developers using inline suggestions in real tasks.',
        question: 'What happened to most suggestions they looked at?',
        a: 'Accepted',
        b: 'Edited',
        c: 'Discarded',
        e: 'Copied',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Viewed Suggestions'],
        explanation: 'Over 75 percent of looked-at suggestions went unused in a 2025-26 study, and about half were never looked at at all. A 2023 survey also found initial suggestions rarely accepted. Rejection is the usual answer.'
    },
    {
        setup: 'You switch your team\'s first-pass review from peers to an LLM reviewer.',
        question: 'What tends to rise for the engineers?',
        a: 'Emotional cost',
        b: 'Social tension',
        c: 'Cognitive load',
        e: 'Peer conflict',
        mmr: 200,
        tags: ['AI Reviewers', 'Cognitive Load'],
        explanation: 'Interviews with 20 engineers in 2025 found LLM feedback lower in emotional cost than peer feedback but higher in cognitive load from excess detail, with adoption limited by trust and context. Two studies, same authors.'
    },
    {
        setup: 'Each false static-analysis alarm costs your team about 15 minutes to dismiss.',
        question: 'What can an LLM plus static analysis remove?',
        a: 'Few alarms',
        b: 'True bugs',
        c: 'False alarms',
        e: 'No alarms',
        mmr: 200,
        tags: ['AI Reviewers', 'Analyzer Noise'],
        explanation: 'At Tencent in 2026, combining LLMs with static analysis removed 94 to 98 percent of false positives with high recall, at seconds and cents per alarm, against 10 to 20 minutes of manual inspection. A 2024 study found 81 percent precision on 9,547 warnings.'
    },
    {
        setup: 'Frontier models reviewed 350 pull requests that humans had already reviewed.',
        question: 'How did their recall compare with the human reviewers?',
        a: 'Far higher',
        b: 'About equal',
        c: 'Far lower',
        e: 'Slightly higher',
        mmr: 200,
        tags: ['AI Reviewers', 'Human Benchmark'],
        explanation: 'Eight frontier models found only 15 to 31 percent of human-flagged issues in 2026, and every model got worse with more context. A 2025 benchmark of 1,000 pull requests also found review tools underperforming. AI review is not yet a replacement.'
    },
    {
        setup: 'You compare merged agent and human pull requests in the same projects over months.',
        question: 'How much likelier did agent merges need a fix?',
        a: 'Half as likely',
        b: 'Equally likely',
        c: 'Moderately likelier',
        e: 'Ten times likelier',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Fix Odds'],
        explanation: 'Merged agent pull requests attracted verified follow-up fixes at 1.62 times the odds of human ones in 2026, and 69.6 percent of those fixes came from the same agent. Corrective work ran modestly higher in other studies too.'
    },
    {
        setup: 'A report says agents are closely supervised because their pull requests show many reviews.',
        question: 'What did a mining study warn about such counts?',
        a: 'Fully accurate',
        b: 'Undercounted',
        c: 'AI-dominated',
        e: 'Duplicated',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Oversight Claims'],
        explanation: 'Analyses of AIDev pull requests from 2024-25 agents found reviews of AI pull requests dominated by AI agents, with human involvement often reduced to steering, and 75.8 percent without a recorded human review. Counts overstate oversight.'
    },
    {
        setup: 'Two agent pull requests are the same size. One gets a quick, engaged reviewer.',
        question: 'Which one is likelier to integrate?',
        a: 'The slow one',
        b: 'Neither one',
        c: 'The quick one',
        e: 'Both equally',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Reviewer Speed'],
        explanation: 'Reviewer engagement had the strongest association with integration of 2025 agent pull requests, and small pull requests with quick reviewers merged more. Larger changes and force pushes lowered the odds.'
    },
    {
        setup: 'A code review finds a generated call that opens a stream and never closes it.',
        question: 'Which defect class is this?',
        a: 'Invented API',
        b: 'Syntax slip',
        c: 'API misuse',
        e: 'Style issue',
        mmr: 200,
        tags: ['Generated Code Defects', 'Misused Calls'],
        explanation: 'In 2023, 62 percent of GPT-4 answers on 18 Java APIs misused the API in ways that leak resources or crash, and a 2025 study annotated 6,701 misuses. The API exists; the usage is wrong.'
    },
    {
        format: 'standard',
        setup: 'A study ran static analysis on commits that AI coding assistants wrote. For each of five assistants, more than 15 percent of the commits introduced at least one issue. Your manager reads only this result and says: "The assistants make our code worse than before."',
        question: 'Which number do you need first to test this statement?',
        a: 'The share of these issues that cause a failure in production',
        b: 'The share of these commits that come from your own assistant',
        c: 'The share of commits by people that introduce such an issue',
        e: 'The share of these issues that a later commit removes',
        mmr: 200,
        tags: ['Generated Code Defects', 'Smell Rates'],
        explanation: 'The words "worse than before" compare two states, and the result gives a number for only one of them. ' +
            'Without the share for commits that people wrote, 15 percent can be higher, equal or lower than before. The ' +
            'share of issues that cause a failure says how serious the issues are, but it also describes only the AI ' +
            'commits. The study covered 302,600 AI-authored commits from 2024 to 2026. Most of the issues were code ' +
            'smells, and 22.7 percent of the issues stayed in the latest revision. They are findings of an analyzer, and ' +
            'not confirmed failures. The result is a good reason to analyze AI commits. Before you blame a tool for a ' +
            'rate, measure the same rate without the tool.',
        intent: {
            learningObjective: 'Recognize that the rate of static-analysis issues in AI-authored commits needs a baseline before it supports a comparison.',
            assessmentType: 'evidence-interpretation',
            intendedAudience: 'a mid-level developer',
            requiredKnowledge: ['what static analysis is'],
            essentialContext: ['the study result covers only AI-authored commits', 'more than 15 percent of the commits of each assistant introduced an issue', 'the manager compares the code with the code from before the assistants'],
            misconceptionTested: 'a high rate of issues in AI-authored commits shows that the assistants made the code worse',
            evidenceClaimIds: ['ai_code_review-06'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'The seriousness of the issues shows if the code became worse.',
                    whyPlausible: 'Many findings of an analyzer never cause a failure.',
                    whyIncorrect: 'The number describes only the AI commits, so it gives no comparison with the code from before.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'The result does not apply until the team knows how much of the data is from its own assistant.',
                    whyPlausible: 'Assistants do differ, and a team cares about its own tool.',
                    whyIncorrect: 'The result holds for each of the five assistants, and the number gives no comparison with the code from before.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'Issues that stay in the code show that the assistants made it worse.',
                    whyPlausible: 'An issue that is soon removed does cost less.',
                    whyIncorrect: 'People also leave issues in the code, and the number does not say how many.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'Your pipeline samples several generated solutions and ships whichever passes first.',
        question: 'What risk does this ignore?',
        a: 'Slow tests',
        b: 'Missing tests',
        c: 'Runtime divergence',
        e: 'License drift',
        mmr: 200,
        tags: ['Generated Code Defects', 'Candidate Choice'],
        explanation: 'Correct solutions from the same model to the same task differed widely in runtime memory behavior in a 2026 study, more so at higher temperatures. Two passing candidates can behave very differently in production.'
    },
    {
        setup: 'A model generates a full test class for a legacy module.',
        question: 'What fails most often before any test runs?',
        a: 'Test naming',
        b: 'Test order',
        c: 'Test compilation',
        e: 'Test assertions',
        mmr: 200,
        tags: ['Verification & Tests', 'Test Compilation'],
        explanation: 'Up to 86 percent of class-level suites from GPT-3.5, GPT-4, Mistral and Mixtral failed to compile in a 2026 study of 216,300 tests, mostly from invented symbols and dependencies. Building the tests is the first hurdle.'
    },
    {
        setup: 'Generated tests built fine. You now check whether each one passes reliably.',
        question: 'What share passed reliably at Meta?',
        a: 'About 98 percent',
        b: 'About 90 percent',
        c: 'About 57 percent',
        e: 'About 10 percent',
        mmr: 200,
        tags: ['Verification & Tests', 'Reliable Passing'],
        explanation: 'TestGen-LLM at Meta in 2024 found 75 percent built, 57 percent passed reliably and 25 percent raised coverage. Flaky generated tests are common, so filter for repeatable passes.'
    },
    {
        setup: 'A teammate says a patch that passes 300 tests cannot be wrong.',
        question: 'What did formal checks of passing agent patches find?',
        a: 'No problems',
        b: 'Rare typos',
        c: 'Frequent counterexamples',
        e: 'Only style',
        mmr: 200,
        tags: ['Verification & Tests', 'Counterexamples'],
        explanation: 'Formal verification refuted about a quarter of test-passing Claude Opus 4.8 patches on 500 real issues in 2026, and found GPU kernel errors that tests missed in 2025. Many tests are still a sample.'
    },
    {
        setup: 'Your agent has a step where the model reviews its own output with no tests.',
        question: 'What does that step reliably add?',
        a: 'Most fixes',
        b: 'Every fix',
        c: 'Little proven',
        e: 'All crashes',
        mmr: 200,
        tags: ['Verification & Tests', 'Review Prompts'],
        explanation: 'Prompted self-correction without external feedback is not shown to work reliably, per a 2024 critical survey, while 2025 models gained up to 30 points from execution errors. Replace the self-review with a test run.'
    },
    {
        setup: 'Engineers reviewed code in peer sessions and in LLM-assisted sessions.',
        question: 'What did the LLM sessions disrupt?',
        a: 'Typing speed',
        b: 'Tool setup',
        c: 'Shared accountability',
        e: 'Code style',
        mmr: 200,
        tags: ['Human Review', 'Peer Accountability'],
        explanation: 'A 2025 study with 16 interviews and focus groups found LLM-assisted review disrupting the reciprocity of accountability, since one cannot be accountable to an LLM, and a 2026 survey found reviewers wanting a human owner.'
    },
    {
        setup: 'An agent pull request is closed. You check the thread for reasons.',
        question: 'What will you most likely find?',
        a: 'A long debate',
        b: 'A full review',
        c: 'A silent closure',
        e: 'A design doc',
        mmr: 200,
        tags: ['Human Review', 'Closed Quietly'],
        explanation: '84.2 percent of rejected agent pull requests from 2025 agents closed without inline reviewer feedback, and missing reviewer engagement was a named rejection pattern in 600 analyzed cases. Silence is the norm.'
    },
    {
        setup: 'Leadership asks what human review adds beside an AI review agent.',
        question: 'Which contribution did agents lack?',
        a: 'Lint warnings',
        b: 'Formatting fixes',
        c: 'Knowledge transfer',
        e: 'Typo spotting',
        mmr: 200,
        tags: ['Human Review', 'Knowledge Transfer'],
        explanation: 'In 278,790 review conversations from 2025-26, human reviewers gave feedback on understanding, testing and knowledge transfer that agents did not, and exchanged more rounds on AI-generated code.'
    },
    {
        setup: 'Reviewers dislike a screen that hides the AI verdict until they record their own.',
        question: 'What did experiments find about such designs?',
        a: 'Most liked',
        b: 'No effect',
        c: 'Least overreliance',
        e: 'More errors',
        mmr: 200,
        tags: ['Trust & Acceptance', 'Unpopular Designs'],
        explanation: 'Cognitive forcing designs reduced overreliance most in 2021 and 2025 experiments with 199 to 264 participants, and were rated least favorably. The tasks were not code. Effective and liked are different measures.'
    },
    {
        setup: 'Your AI reviewer\'s comments rarely lead to code changes.',
        question: 'Which change to its comments should help most?',
        a: 'Longer text',
        b: 'More tags',
        c: 'Inline code',
        e: 'Bold headers',
        mmr: 200,
        tags: ['AI Reviewers', 'Inline Suggestions'],
        explanation: 'An inline code suggestion was the strongest predictor of resolution across 54,791 comments from five 2025 agents, and concise comments with snippets led to changes across 16 review actions. Long, complex comments were ignored.'
    },
    {
        setup: 'An AI review agent\'s code suggestion was adopted into the codebase.',
        question: 'What did adopted AI suggestions add compared with human ones?',
        a: 'Less code',
        b: 'Fewer branches',
        c: 'More complexity',
        e: 'Better names',
        mmr: 200,
        tags: ['AI Reviewers', 'Complexity Added'],
        explanation: 'In 278,790 conversations from 2025-26, adopted AI agent suggestions added significantly more complexity and code size than human ones, and AI suggestions were adopted less often overall. Review the reviewer\'s code.'
    },
    {
        setup: 'An AI reviewer scores well on injected bugs in a vendor demo.',
        question: 'How did one model\'s F1 change on real bug-fix diffs?',
        a: 'Rose sharply',
        b: 'Held steady',
        c: 'Collapsed sharply',
        e: 'Nearly doubled',
        mmr: 200,
        tags: ['AI Reviewers', 'Real Bugs'],
        explanation: 'In 2026 the best of five models scored F1 0.847 on injected bugs and 0.066 on real ones, and F1 fell with diff size. Synthetic evaluation overstated capability by about 92 percent.'
    },
    {
        setup: 'Maintainers report agent pull requests that simply stop responding mid-review.',
        question: 'When does that abandonment most often happen?',
        a: 'Before CI',
        b: 'After merge',
        c: 'After critique',
        e: 'At creation',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Ghosted Requests'],
        explanation: 'In 33,707 AIDev pull requests, agents handled narrow automation well, but many pull requests were abandoned when feedback was subjective, and agent-only reviewed ones were abandoned more. Design feedback is where agents stall.'
    },
    {
        setup: 'An enterprise doubled throughput with AI tools. You ask about stability.',
        question: 'What happened to merge and revert rates?',
        a: 'Both fell',
        b: 'Both tripled',
        c: 'Both held',
        e: 'Both vanished',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Revert Rates'],
        explanation: 'Across 802 developers and 196,212 pull requests from 2024-26, merge and revert rates held steady while throughput doubled and automated review overtook human review. One company, so treat it as one data point.'
    },
    {
        setup: 'A team argues that small agent changes can merge without review.',
        question: 'What did a 2026 study link to skipping review?',
        a: 'Fewer fixes',
        b: 'No effect',
        c: 'More maintenance',
        e: 'Faster agents',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Review Skipping'],
        explanation: 'Across 182 repositories, each 10-point rise in a project\'s no-review rate went with about 6 percent more maintenance burden on agent code. An association, but review skipped now shows up as fixes later.'
    },
    {
        setup: 'Security-related agent pull requests got slower reviews than other agent pull requests.',
        question: 'What tracked their rejection most?',
        a: 'Security topic',
        b: 'Agent brand',
        c: 'Change complexity',
        e: 'Time zone',
        mmr: 200,
        tags: ['Pull Request Outcomes', 'Scrutiny Signals'],
        explanation: 'Among 1,293 security-related AIDev pull requests from 2025 agents, rejection was more strongly associated with complexity and verbosity than with the security topic. Keep sensitive changes small and plain.'
    },
];
exports.default = aiCodeReviewMidQuestions;
