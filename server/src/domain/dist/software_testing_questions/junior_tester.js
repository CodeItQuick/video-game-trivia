"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorTesterQuestions = [
    {
        question: 'What is the primary purpose of the Arrange-Act-Assert (AAA) pattern in a unit test?',
        a: 'To make tests run in parallel automatically',
        b: 'To ensure tests are written before the production code',
        c: 'To structure a test into clear setup, execution, and verification phases so it stays readable and easy to debug when it fails',
        d: 'To separate the setup and verification steps from the action being tested, so each test method stays focused on one behaviour',
        e: 'To automatically generate test data using property-based techniques',
        f: 'To measure how much of the codebase a test exercises',
        mmr: 250,
        tags: ['Unit Testing', 'Test Structure']
    },
    {
        question: 'What best describes a unit test?',
        a: 'A test that verifies the entire application works end-to-end through the UI',
        b: 'A test that requires a live database connection to run',
        c: 'A test that verifies a single, isolated piece of logic (like a function or method), typically with its dependencies replaced so only that unit is being exercised',
        d: 'A test that checks a small piece of logic in isolation, run quickly and frequently as code changes',
        e: 'A test written by QA engineers instead of developers',
        f: 'A test that only runs during the CI pipeline',
        mmr: 250,
        tags: ['Unit Testing', 'Fundamentals']
    },
    {
        question: 'Why is test independence (tests not depending on execution order or shared mutable state) important?',
        a: 'It makes the test suite run slower but more thoroughly',
        b: 'It is only a concern for integration tests, not unit tests',
        c: 'It ensures a test\'s pass/fail result is deterministic and does not depend on which other tests ran before it, preventing hidden coupling and order-dependent flakiness',
        d: 'It lets tests be run in any order or in parallel without one test\'s leftover state affecting another\'s result',
        e: 'It guarantees 100% code coverage',
        f: 'It is required by most CI providers as a hard technical constraint, but has no effect on correctness',
        mmr: 250,
        tags: ['Test Design', 'Fundamentals']
    },
    {
        question: 'What does code coverage actually measure?',
        a: 'The percentage of bugs that testing has caught before release',
        b: 'The overall quality and correctness of the test assertions',
        c: 'The percentage of production code lines or branches that were executed at least once while running the test suite',
        d: 'How much of the code ran during testing — a useful signal for finding untested code, but it says nothing about whether the right things were actually asserted',
        e: 'The number of test cases divided by the number of functions in the codebase',
        f: 'The percentage of requirements from the spec that have a corresponding test',
        mmr: 250,
        tags: ['Code Coverage', 'Fundamentals']
    },
    {
        question: 'In testing, what is a "false positive" test result?',
        a: 'A test that takes longer than expected to run',
        b: 'A test that correctly fails because the code under test is broken',
        c: 'A test that reports a failure even though the code under test is actually working correctly — usually caused by a flaky or badly written test rather than a real bug',
        d: 'A test that fails intermittently for reasons unrelated to the actual correctness of the code, such as timing or environment issues',
        e: 'A test that passes even though the feature it covers is broken',
        f: 'A test that was skipped instead of executed',
        mmr: 250,
        tags: ['Test Reliability', 'Fundamentals']
    },
    {
        question: 'What does the "testing pyramid" recommend about the relative proportions of test types?',
        a: 'Equal numbers of unit, integration, and end-to-end tests for balanced coverage',
        b: 'Mostly end-to-end tests since they most closely resemble real user behaviour',
        c: 'Many fast, cheap unit tests at the base, fewer integration tests in the middle, and a small number of slow, expensive end-to-end tests at the top',
        d: 'A large base of fast unit tests, with progressively fewer and slower tests as you move toward full end-to-end coverage',
        e: 'No unit tests at all — integration tests are sufficient because they cover more code per test',
        f: 'Only end-to-end tests, since they are the only tests that catch real user-facing bugs',
        mmr: 250,
        tags: ['Testing Pyramid', 'Test Strategy']
    },
    {
        question: 'Why is it generally discouraged to write unit tests that assert on a function\'s internal implementation details rather than its observable behaviour?',
        a: 'Implementation details cannot be accessed from outside a module, so such tests would not compile',
        b: 'It makes tests run more slowly because internal state must be exposed publicly',
        c: 'It makes the test suite brittle — refactoring the internals without changing behaviour breaks tests that shouldn\'t have broken, discouraging safe refactoring',
        d: 'It couples the test to internals, so an internal-only change can break the test even though the code\'s actual behaviour is unchanged',
        e: 'It is only a problem in dynamically typed languages',
        f: 'It has no real downside, only a stylistic preference',
        mmr: 250,
        tags: ['Test Design', 'Refactoring']
    },
    {
        question: 'What is a test fixture?',
        a: 'A tool that automatically generates mock objects at runtime',
        b: 'A report showing which lines of code were covered by tests',
        c: 'A fixed, known state or set of objects/data established before a test runs so the test has a consistent baseline to execute against',
        d: 'Data or setup used to put the system into a known state before each test runs',
        e: 'A CI configuration file that defines which tests to run',
        f: 'The final assertion at the end of a test',
        mmr: 250,
        tags: ['Test Structure', 'Fundamentals']
    },
    {
        question: 'What is the main purpose of an assertion in a test?',
        a: 'To log diagnostic output for debugging failed builds',
        b: 'To set up the initial state needed before executing the code under test',
        c: 'To verify that an actual result produced by the code under test matches an expected result, causing the test to fail if it does not',
        d: 'To check that a value matches what was expected and report the test as failed if it does not',
        e: 'To mark a test as intentionally skipped',
        f: 'To measure the execution time of the code under test',
        mmr: 250,
        tags: ['Fundamentals', 'Assertions']
    },
    {
        question: 'What is a regression test?',
        a: 'A test that only runs once, immediately after a feature is first built',
        b: 'A test that checks performance has not degraded over time',
        c: 'A test written to verify that a specific bug, once fixed, does not reappear as the codebase continues to change',
        d: 'A test that is re-run after code changes to confirm existing functionality still behaves as it did before',
        e: 'A test that is expected to fail until the corresponding feature is implemented',
        f: 'A test that only applies to database schema changes',
        mmr: 250,
        tags: ['Test Strategy', 'Fundamentals']
    },
];
exports.default = juniorTesterQuestions;
