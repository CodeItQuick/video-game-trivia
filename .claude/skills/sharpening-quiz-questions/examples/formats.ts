// The worked examples of SKILL.md, as a file that the gates can read. QUIZ-1203.
//
// SKILL.md shows four of the five, and not the scenario question. The tests beside question-friction.mjs
// and short-form-stats.mjs run the gates on this file, and expect no flag and no
// warning. If you change an example in SKILL.md, change it here too.
//
// The three short-form questions are the Three-Shot Exemplars. They are quoted
// from the software testing bank. The standard question keys software_testing-16,
// and the scenario question keys software_testing-20.

export const formatExamples = [
    {
        setup: 'Your test passes when you run it alone. In the suite it runs right after test_create_user, and there it fails.',
        question: 'What is the most likely cause?',
        a: 'Runner bug',
        b: 'Timing jitter',
        c: 'Leftover data',
        e: 'Duplicate coverage',
    },
    {
        setup: 'A teammate says your suite should be mostly unit tests, because that is the shape the test pyramid prescribes.',
        question: 'What do measured project suites show?',
        a: 'Close agreement',
        b: 'Gradual convergence',
        c: 'Rare agreement',
        e: 'Exact proportions',
    },
    {
        setup: 'Your team believes it spends about half of its working time on testing.',
        question: 'What did measurement of real developers show?',
        a: 'About half',
        b: 'About three quarters',
        c: 'About a quarter',
        e: 'Nearly all',
    },
    {
        format: 'standard',
        setup: 'A flaky test passes and fails on the same code. Each night, your team can run a flaky-test detector on only one part of the suite.',
        question: 'Where does the detector find the most flaky tests?',
        a: 'The tests that run on the slowest build agents',
        b: 'The tests that are the oldest in the suite',
        c: 'The tests that a recent commit added or changed',
        e: 'The tests that cover the most code',
    },
    {
        format: 'scenario',
        setup: 'A flaky test passes and fails on the same code. Your Java service has 40 flaky tests. Last sprint, two developers fixed six of them one at a time, and each fix took a day. The failures often appear together in one nightly run. Your manager asks for a faster plan to fix the other 34.',
        question: 'Which plan does the research on flaky failures support?',
        a: 'Continue to fix each test alone, in order of failure count',
        b: 'Delete the flaky tests, and write each one again from nothing',
        c: 'Group the tests that fail together, and fix the cause of each group',
        e: 'Rerun each failed test three times, and report only a repeated failure',
    },
];
