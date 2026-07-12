"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorTesterQuestions = [
    {
        question: 'Your team owns a service that three other teams depend on. You want to catch breaking API changes before they reach staging, without spinning up all three consumers every time. What should you reach for?',
        a: 'A stricter code review process for the API layer',
        b: 'Full end-to-end tests against all three consumers on every commit',
        c: 'Contract testing — verifying you still satisfy each consumer\'s published expectations',
        d: 'Contract testing, though shared staging catches some of the same issues',
        e: 'API versioning, so breaking changes never technically break anyone',
        f: 'A changelog that consumers are expected to read before upgrading',
        mmr: 350,
        tags: ['Contract Testing', 'Test Strategy']
    },
    {
        question: 'Your suite has 400 slow, brittle browser tests and 15 unit tests. Releases require an hour of manual re-runs to get a clean pass. What\'s this pattern called, and what\'s wrong with it?',
        a: 'This is healthy — E2E tests best reflect real user behaviour',
        b: 'The testing trophy pattern, which is the recommended shape for most teams',
        c: 'The ice cream cone anti-pattern — an inverted, slow, flaky pyramid',
        d: 'A version of the ice cream cone problem, with flakiness the most urgent symptom',
        e: 'Nothing unusual — most mature suites end up this way eventually',
        f: 'A CI misconfiguration, unrelated to how the tests themselves are structured',
        mmr: 350,
        tags: ['Testing Pyramid', 'Test Strategy']
    },
    {
        question: 'Your suite has 95% line coverage, yet a bug slipped through where a test executed the buggy line but never checked its result. What technique would have caught this gap?',
        a: 'Branch coverage instead of line coverage would have caught it',
        b: 'Running the suite twice to check for flakiness',
        c: 'Mutation testing — inject bugs and see if any test fails',
        d: 'Mutation testing would likely surface it, though manual review might too',
        e: 'A stricter linter rule requiring assertions after every function call',
        f: 'Increasing the coverage threshold from 95% to 100%',
        mmr: 350,
        tags: ['Mutation Testing', 'Test Quality']
    },
    {
        question: 'Instead of writing individual test cases, you define a rule like "reversing a list twice always returns the original list" and let a framework throw hundreds of generated inputs at it. What\'s this approach called?',
        a: 'Snapshot testing, since it compares against expected output',
        b: 'Parameterized testing, since it runs the same test with different inputs',
        c: 'Property-based testing — checking invariants hold across generated inputs',
        d: 'A form of property-based testing, similar in spirit to fuzzing',
        e: 'Mutation testing, since it modifies inputs automatically',
        f: 'Load testing, since it generates a high volume of inputs',
        mmr: 350,
        tags: ['Property-Based Testing', 'Test Design']
    },
    {
        question: 'A test calls an async function, makes an assertion inside its .then() callback, and the test reports green — even on a run where the logs show the assertion actually failed. What\'s going on?',
        a: 'The test framework has a bug in how it displays logs',
        b: 'Assertions inside callbacks are ignored by every test framework',
        c: 'The test finished before the promise resolved, hiding the failure',
        d: 'The test isn\'t awaiting the async work properly, most likely',
        e: 'The assertion library itself is broken and needs to be reinstalled',
        f: 'This is expected behaviour and nothing is actually wrong',
        mmr: 350,
        tags: ['Async Testing', 'Test Reliability']
    },
    {
        question: 'You need to substitute a hardcoded new Date() call inside a legacy function so you can test it deterministically, without changing what the function does. What are you looking for?',
        a: 'A code smell, since hardcoded dates are always a sign of bad design',
        b: 'A mutation, since you\'re changing the function\'s behaviour',
        c: 'A seam — a place to alter behaviour without editing the code',
        d: 'Essentially a seam, though some just call it an injection point',
        e: 'A fixture, since it\'s setting up state for the test',
        f: 'A regression, since the function will behave differently after the change',
        mmr: 350,
        tags: ['Legacy Code', 'Test Design']
    },
    {
        question: 'Two tests in your suite share a seeded "test_user" row. Whichever test runs second keeps failing because the first one already modified that row. What\'s the actual problem?',
        a: 'The database itself is corrupted and needs to be reseeded',
        b: 'Test order is randomized and that\'s inherently a bad practice',
        c: 'The tests share mutable data instead of each getting isolated, independent state',
        d: 'Shared test data is causing coupling between two tests that should be independent',
        e: 'The second test has a bug unrelated to the shared row',
        f: 'This only happens in CI, never locally, so it\'s an environment issue',
        mmr: 350,
        tags: ['Test Data', 'Test Strategy']
    },
    {
        question: 'You split your suite across eight parallel CI workers and now three previously-reliable tests fail intermittently, each writing to the same hardcoded temp file path. What\'s the fix?',
        a: 'Reduce parallel workers back down to one and accept the slower suite',
        b: 'Increase the timeout on the three failing tests',
        c: 'Give each test its own unique path instead of sharing one file',
        d: 'Isolate the shared file per test, though fewer workers would mask it',
        e: 'Nothing — three failures out of many is an acceptable pass rate',
        f: 'Rewrite the three tests in a different testing framework',
        mmr: 350,
        tags: ['CI', 'Test Strategy']
    },
    {
        question: 'Your team wants full E2E coverage of every user flow, including rare edge cases, and the suite now takes six hours to run. What\'s the actual trade-off being made here?',
        a: 'There\'s no real trade-off — more E2E coverage is strictly better',
        b: 'The trade-off is only about server cost, not test quality',
        c: 'Realism and confidence, traded against slow, expensive, and often flaky feedback',
        d: 'More confidence per flow, at the cost of a much slower suite',
        e: 'E2E tests can\'t cover edge cases at all, so the effort is wasted',
        f: 'This is purely a tooling limitation that faster hardware would fix',
        mmr: 350,
        tags: ['End-to-End Testing', 'Test Strategy']
    },
    {
        question: 'Every one of your functional tests passes, yet the app falls over the moment 200 users hit it at once in production. What kind of testing would have caught this before release?',
        a: 'More functional tests covering additional edge cases',
        b: 'Stricter code review of the endpoint that failed',
        c: 'Load testing — behaviour under realistic or peak demand',
        d: 'Load-related testing, though the specific limit still needed testing',
        e: 'Unit tests with a higher coverage percentage',
        f: 'Manual QA testing with more testers clicking simultaneously',
        mmr: 350,
        tags: ['Performance Testing', 'Test Strategy']
    },
];
exports.default = seniorTesterQuestions;
