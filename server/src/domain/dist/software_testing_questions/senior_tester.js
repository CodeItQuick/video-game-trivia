"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorTesterQuestions = [
    {
        question: 'Your team owns a service that three other teams depend on. You want to catch breaking API changes before they reach staging, without spinning up all three consumer applications every time. What should you reach for?',
        a: 'A stricter code review process for the API layer',
        b: 'Full end-to-end tests against all three consumers on every commit',
        c: 'Contract testing: checking that you still satisfy each consumer\'s published expectations',
        d: 'A versioned schema each consumer validates against in its own pipeline',
        e: 'API versioning, so breaking changes never technically break anyone',
        f: 'A changelog that consumers are expected to read before upgrading',
        mmr: 350,
        tags: ['Contract Testing', 'Test Strategy']
    },
    {
        question: 'Your suite has 400 slow, brittle browser tests and 15 unit tests. Every release needs an hour of manual re-runs before anything goes green. What\'s the strongest case for changing it?',
        a: 'The ratio is upside down, since most of a suite is supposed to be unit tests',
        b: 'Browser tests can only check appearance, never business logic',
        c: 'The team has learned to discount failures, so the suite has stopped telling anyone anything',
        d: 'Feedback lands long after the change that caused it is still fresh',
        e: 'Nothing is wrong, since end-to-end tests reflect real user behaviour best',
        f: 'Fifteen unit tests is too few to be worth the maintenance they cost',
        mmr: 350,
        tags: ['Test Strategy', 'Test Reliability']
    },
    {
        question: 'Your suite has 95% line coverage, meaning 95% of lines run at least once during the suite, yet a bug slipped through where a test ran the buggy line but never checked its result. What technique would have caught this gap?',
        a: 'Branch coverage, which counts each decision path rather than each line, would have caught it',
        b: 'Running the suite twice to check for random failures',
        c: 'Mutation testing: deliberately introducing bugs and seeing whether any test fails',
        d: 'Checked coverage, which counts only the executed lines an assertion actually observes',
        e: 'A stricter linter rule requiring assertions after every function call',
        f: 'Increasing the coverage threshold from 95% to 100%',
        mmr: 350,
        tags: ['Mutation Testing', 'Test Quality']
    },
    {
        question: 'Instead of writing individual test cases, you define a rule like "reversing a list twice always returns the original list" and let a framework throw hundreds of generated inputs at it. What\'s this approach called?',
        a: 'Snapshot testing, since it compares against expected output',
        b: 'Parameterized testing, since it runs the same test with different inputs',
        c: 'Property-based testing: checking that a stated rule holds across generated inputs',
        d: 'Fuzzing, if the framework is only throwing random inputs at it',
        e: 'Mutation testing, since it modifies inputs automatically',
        f: 'Load testing, since it generates a high volume of inputs',
        mmr: 350,
        tags: ['Property-Based Testing', 'Test Design']
    },
    {
        question: 'A test calls an async function, makes its assertion inside the .then() callback that runs once the work finishes, and reports green even on a run where the logs show that assertion failed. What\'s going on?',
        a: 'The test framework has a bug in how it displays logs',
        b: 'Assertions inside callbacks are reported one test late by most frameworks',
        c: 'The test finished before the async work, so the failure never landed',
        d: 'The promise is never awaited, so nothing links the assertion to the result',
        e: 'The assertion library itself is broken and needs to be reinstalled',
        f: 'This is expected behaviour and nothing is actually wrong',
        mmr: 350,
        tags: ['Async Testing', 'Test Reliability']
    },
    {
        question: 'You need to substitute a hardcoded new Date() call inside a legacy function so the test gets the same answer on every run, without changing what the function does. What are you looking for?',
        a: 'A code smell, since a hardcoded clock is a sign of rushed design',
        b: 'A mutation, since you\'re changing the function\'s behaviour',
        c: 'A seam: a place to alter behaviour without editing the code there',
        d: 'An injection point where the clock can be handed in from outside',
        e: 'A fixture, since it\'s setting up state for the test',
        f: 'A regression, since the function will behave differently after the change',
        mmr: 350,
        tags: ['Legacy Code', 'Test Design']
    },
    {
        question: 'Two tests in your suite share a seeded "test_user" row. Whichever test runs second keeps failing because the first one already modified that row. What\'s the actual problem?',
        a: 'The database itself is corrupted and needs to be reseeded',
        b: 'Test order is randomized, which is the wrong default for a shared database',
        c: 'The tests share mutable data instead of each getting its own state',
        d: 'Shared fixtures have coupled two tests that ought to be independent',
        e: 'The second test has a bug unrelated to the shared row',
        f: 'This only happens on the build server, never locally, so it\'s an environment issue',
        mmr: 350,
        tags: ['Test Data', 'Test Strategy']
    },
    {
        question: 'You split your suite across eight workers, separate machines each running part of it at the same time, and now three previously reliable tests fail intermittently. Each writes to the same hardcoded temp file path. What\'s the fix?',
        a: 'Reduce the workers back down to one and accept the slower suite',
        b: 'Increase the timeout on the three failing tests',
        c: 'Give each test its own unique path instead of sharing one file',
        d: 'Scope the file per worker, so parallel runs stop colliding',
        e: 'Nothing, since three failures out of many is an acceptable pass rate',
        f: 'Rewrite the three tests in a different testing framework',
        mmr: 350,
        tags: ['CI', 'Test Strategy']
    },
    {
        question: 'A teammate points a test-generation tool at your service and opens a change that takes line coverage from 48% to 91%. What should you expect it to have changed?',
        a: 'Fewer escaped bugs, roughly in proportion to the coverage gained',
        b: 'Nothing whatsoever, since generated tests never execute real code paths',
        c: 'More lines executed, and no more bugs caught than before',
        d: 'A larger number that tells you nothing new about the suite',
        e: 'The suite now clears the 80% bar, which is where a suite becomes adequate',
        f: 'Slower builds, which is the main cost of accepting a change like this',
        mmr: 350,
        tags: ['Test Generation', 'Test Quality']
    },
    {
        question: 'Every one of your functional tests, the ones checking that each feature does what it should, passes. Yet the app falls over the moment 200 users hit it at once in production. What kind of testing would have caught this before release?',
        a: 'More functional tests covering additional edge cases',
        b: 'Stricter code review of the endpoint that failed',
        c: 'Load testing: behaviour under realistic or peak demand',
        d: 'Something that exercises concurrency, which functional tests never do',
        e: 'Unit tests with a higher coverage percentage',
        f: 'Manual testing with more people clicking simultaneously',
        mmr: 350,
        tags: ['Performance Testing', 'Test Strategy']
    },
];
exports.default = seniorTesterQuestions;
