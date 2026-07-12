"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorTesterQuestions = [
    {
        question: 'A teammate\'s test has fifteen lines of setup tangled with the actual check, and it\'s not obvious what\'s being verified. What is the Arrange-Act-Assert (AAA) pattern meant to fix here?',
        a: 'It enforces exactly one assertion per test method',
        b: 'It requires mocking every dependency before the test runs',
        c: 'It separates setup, execution, and verification into distinct, readable blocks',
        d: 'It groups the test into three sections, mostly for tidiness',
        e: 'It runs the three phases in parallel to speed up the suite',
        f: 'It replaces the need for descriptive test names since the structure explains itself',
        mmr: 250,
        tags: ['Unit Testing', 'Test Structure']
    },
    {
        question: 'A teammate calls this a "unit test": it spins up a real database, hits three internal services, and takes four seconds to run. What\'s actually true about it?',
        a: 'It doesn\'t count as a unit test because it\'s too slow — speed alone defines the category',
        b: 'It\'s a unit test as long as it eventually returns a pass/fail result',
        c: 'It\'s more accurately an integration test — real dependencies mean it isn\'t isolating a single unit',
        d: 'It blurs unit vs integration testing, though what matters is that it isn\'t isolated',
        e: 'It\'s fine to call it a unit test since it only touches services owned by the same team',
        f: 'It\'s a unit test because a human wrote assertions for it',
        mmr: 250,
        tags: ['Unit Testing', 'Fundamentals']
    },
    {
        question: 'Your test passes when run alone but fails when run right after test_create_user in the suite. What does that tell you?',
        a: 'The test runner has a bug and needs to be restarted',
        b: 'Nothing unusual — test order naturally affects results and can be ignored',
        c: 'The tests aren\'t independent — one leaks state into the other',
        d: 'A shared fixture or global variable is likely causing order-dependence',
        e: 'The failing test is simply flaky and should be retried automatically',
        f: 'The two tests must be testing the same function',
        mmr: 250,
        tags: ['Test Design', 'Fundamentals']
    },
    {
        question: 'Your manager says "we\'re at 95% coverage, so we\'re basically bug-free." What\'s the flaw in that statement?',
        a: 'The number is wrong — 95% coverage isn\'t achievable in real projects',
        b: 'Coverage tools always overstate the real percentage by a fixed margin',
        c: 'Coverage only shows which lines executed, not whether the assertions caught wrong behaviour',
        d: 'High coverage can hide weak tests that don\'t meaningfully check anything',
        e: '95% is too low — only 100% coverage prevents bugs',
        f: 'Coverage measures how many bugs were fixed during development',
        mmr: 250,
        tags: ['Code Coverage', 'Fundamentals']
    },
    {
        question: 'A test in your suite fails today, but nothing related to it changed, and the code it covers works fine in production. What most likely happened?',
        a: 'It\'s a false negative, since the code turned out to be fine',
        b: 'The CI server must be misconfigured and needs to be rebuilt',
        c: 'It\'s a false positive — failure reported despite correct code',
        d: 'It\'s most likely flaky — probably timing or environment, not a real defect',
        e: 'It\'s proof the test is no longer needed and can be deleted',
        f: 'It means the production environment is broken, not the test',
        mmr: 250,
        tags: ['Test Reliability', 'Fundamentals']
    },
    {
        question: 'You have a fixed testing budget for a new service. Where should most of it go, and why?',
        a: 'Split it evenly across unit, integration, and E2E tests',
        b: 'Mostly into E2E tests, since they best resemble real usage',
        c: 'Mostly unit tests — fast, cheap, and catch most bugs early',
        d: 'Mostly unit tests, with a smaller slice for integration coverage',
        e: 'Entirely into manual QA, since automation has diminishing returns',
        f: 'Mostly integration tests, since they need the least maintenance',
        mmr: 250,
        tags: ['Testing Pyramid', 'Test Strategy']
    },
    {
        question: 'A test breaks after you rename a private helper method, even though the feature it supports still works exactly the same. What does that suggest about the test?',
        a: 'The rename introduced an actual bug that needs fixing',
        b: 'Private methods should never be renamed once written',
        c: 'It\'s coupled to implementation details instead of observable behaviour',
        d: 'It\'s testing internals too closely, which will keep causing refactor friction',
        e: 'The test is just poorly named and needs a rename too',
        f: 'This is expected — all tests break on any code change',
        mmr: 250,
        tags: ['Test Design', 'Refactoring']
    },
    {
        question: 'What is a test fixture?',
        a: 'A report showing which lines of code were executed',
        b: 'A tool that automatically generates mock objects at runtime',
        c: 'A fixed, known state set up before each test runs',
        d: 'Data used to prep the system into a known state beforehand',
        e: 'A snapshot of the test\'s previous output, used for comparison',
        f: 'The final assertion at the end of a test',
        mmr: 250,
        tags: ['Test Structure', 'Fundamentals']
    },
    {
        question: 'A test method runs the code under test but never calls expect() or assert() anywhere. What\'s actually being verified?',
        a: 'That the function runs within its expected time budget',
        b: 'That the code compiles, which is the real purpose of a test',
        c: 'Nothing — without an assertion, the test can\'t ever fail',
        d: 'Almost nothing, though it would still catch an unhandled exception',
        e: 'Whatever the test\'s description says it verifies',
        f: 'That the function returns a non-null value automatically',
        mmr: 250,
        tags: ['Fundamentals', 'Assertions']
    },
    {
        question: 'Six months ago you fixed a bug where discount codes stacked incorrectly. Last week someone touched the pricing code and the same bug came back. What was missing?',
        a: 'Better code review — reviewers should have caught it by reading the diff',
        b: 'A faster CI pipeline so the bug was caught sooner',
        c: 'A regression test for that bug to catch the reintroduction immediately',
        d: 'A test locking in that fix, though coverage might have helped too',
        e: 'Nothing — bugs reappearing after fixes is normal and expected',
        f: 'A rollback plan for the pricing service',
        mmr: 250,
        tags: ['Test Strategy', 'Fundamentals']
    },
];
exports.default = juniorTesterQuestions;
