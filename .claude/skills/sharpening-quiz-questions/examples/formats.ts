// The worked examples of SKILL.md, as a file that the gates can read. QUIZ-1203.
//
// SKILL.md shows four of the five, and not the scenario question. The tests beside question-friction.mjs
// and short-form-stats.mjs run the gates on this file, and expect no flag and no
// warning. If you change an example in SKILL.md, change it here too.
//
// The three short-form questions are the Three-Shot Exemplars. The first is quoted from
// the software testing bank. The standard question can cite software_testing-16, and the
// scenario question software_testing-20. Each key follows from its setup. QUIZ-1326.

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
        setup: 'A test failed in one of 20 runs. After a fix it passes once, and a teammate calls it repaired.',
        question: 'What does the passing run give you?',
        a: 'Certain proof',
        b: 'Strong evidence',
        c: 'Weak evidence',
        e: 'Contrary evidence',
    },
    {
        setup: 'A fix for flaky tests takes 40 hours. Without it, each of your ten engineers loses one hour a week.',
        question: 'When does the fix pay for itself?',
        a: 'After one day',
        b: 'After one week',
        c: 'After one month',
        e: 'After one year',
    },
    {
        format: 'standard',
        setup: 'A flaky test passes and fails on the same code. Tonight you can check only 50 tests for that. Each test that existed last week passed its last 300 runs.',
        question: 'Which tests do you check first?',
        a: 'The tests that take the longest to run',
        b: 'The tests that cover the most code',
        c: 'The tests that changed or arrived this week',
        e: 'The tests that protect the payment page',
    },
    {
        format: 'scenario',
        setup: 'A flaky test passes and fails on the same code. Your Java service has 40 flaky tests. Last sprint, two developers fixed six of them one at a time, and each fix took a day. The failures often appear together in one nightly run. Your manager asks for a faster plan to fix the other 34.',
        question: 'Which plan do you give your manager?',
        a: 'Continue to fix each test alone, in order of failure count',
        b: 'Delete the flaky tests, and write each one again from nothing',
        c: 'Group the tests that fail together, and fix the cause of each group',
        e: 'Rerun each failed test three times, and report only a repeated failure',
    },
];
