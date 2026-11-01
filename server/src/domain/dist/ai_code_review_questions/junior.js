"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiCodeReviewJuniorQuestions = [
    {
        setup: 'A model-written function passes the one happy-path test that came with it.',
        question: 'Which bug class do generated functions most often hide?',
        a: 'Syntax errors',
        b: 'Compiler warnings',
        c: 'Missing corner cases',
        e: 'Formatting drift',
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
    }
];
exports.default = aiCodeReviewJuniorQuestions;
