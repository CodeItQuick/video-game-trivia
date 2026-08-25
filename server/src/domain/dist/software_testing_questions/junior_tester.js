"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorTesterQuestions = [
    {
        question: 'A teammate\'s test has fifteen lines of setup tangled with the actual check, and it\'s not obvious what\'s being verified. What is the Arrange-Act-Assert (AAA) pattern meant to fix here?',
        a: 'It enforces exactly one check of a result per test method',
        b: 'It requires replacing every dependency with a stand-in first',
        c: 'It separates setup, execution, and verification into distinct, readable blocks',
        d: 'It groups the test into three sections, mostly for tidiness',
        e: 'It runs the three phases at the same time to save time',
        f: 'It replaces the need for descriptive test names since the structure explains itself',
        mmr: 250,
        tags: ['Unit Testing', 'Test Structure']
    },
    {
        question: 'A unit test is meant to check one piece of code on its own, with anything it depends on replaced by a stand-in. A teammate calls this a "unit test": it spins up a real database, hits three internal services, and takes four seconds to run. What\'s actually true about it?',
        a: 'It doesn\'t count as a unit test because it\'s too slow, since speed alone decides the category',
        b: 'It\'s a unit test as long as it eventually returns a pass/fail result',
        c: 'It\'s more accurately an integration test, since real dependencies mean it isn\'t isolating a single unit',
        d: 'It fails the isolation test, whatever label the team has put on it',
        e: 'It\'s fine to call it a unit test since it only touches services owned by the same team',
        f: 'It\'s a unit test because a human wrote assertions for it',
        mmr: 250,
        tags: ['Unit Testing', 'Fundamentals']
    },
    {
        question: 'Your test passes when run alone but fails when run right after test_create_user in the suite. What does that tell you?',
        a: 'The test runner has a bug and needs to be restarted',
        b: 'Test order affects results here, which is normal for a suite this size',
        c: 'The tests aren\'t independent, because one leaves behind data the other picks up',
        d: 'A shared fixture or global variable is causing the order-dependence',
        e: 'The failing test is simply flaky, meaning it fails at random, and should be retried automatically',
        f: 'The two tests must be testing the same function',
        mmr: 250,
        tags: ['Test Design', 'Fundamentals']
    },
    {
        question: 'Your manager says "we\'re at 95% coverage, so we\'re basically bug-free." What\'s the flaw in that statement?',
        a: 'The number is inflated, since coverage tools count generated code the team never wrote',
        b: 'Coverage tools overstate the real percentage by a predictable margin',
        c: 'Coverage shows which lines ran, not whether any check caught wrong behaviour',
        d: 'High coverage can hide weak tests that don\'t meaningfully check anything',
        e: '95% is too low, since the last 5% is where the defects concentrate',
        f: 'Coverage measures how many bugs were fixed during development',
        mmr: 250,
        tags: ['Code Coverage', 'Fundamentals']
    },
    {
        question: 'A test in your suite fails today, but nothing related to it changed, and the code it covers works fine in production. What most likely happened?',
        a: 'It\'s a false negative, since the code turned out to be fine',
        b: 'The build server that runs the suite on every change must be misconfigured and needs rebuilding',
        c: 'It\'s a false positive: a failure reported even though the code is correct',
        d: 'Flakiness, most likely from timing or the environment rather than a defect',
        e: 'It\'s proof the test is no longer needed and can be deleted',
        f: 'It means the production environment is broken, not the test',
        mmr: 250,
        tags: ['Test Reliability', 'Fundamentals']
    },
    {
        question: 'You have a fixed testing budget for a new service. Where should most of it go, and why?',
        a: 'Split it evenly across unit, integration, and end-to-end tests',
        b: 'Mostly into end-to-end tests, which drive the whole running system the way a user would, since they best resemble real usage',
        c: 'Mostly unit tests, which are fast, cheap, and catch most bugs early',
        d: 'Mostly unit tests, with a smaller slice for integration coverage',
        e: 'Entirely into manual checking by a person, since automation has diminishing returns',
        f: 'Mostly integration tests, since they need the least maintenance',
        mmr: 250,
        tags: ['Testing Pyramid', 'Test Strategy']
    },
    {
        question: 'A test breaks after you rename a private helper method, one nothing outside the class calls, even though the feature it supports behaves exactly the same from the outside. What does that suggest about the test?',
        a: 'The rename introduced an actual bug that needs fixing',
        b: 'Private methods should be renamed only alongside their callers',
        c: 'It\'s coupled to internals rather than to visible behaviour',
        d: 'It reaches past the public surface, which will keep causing refactor friction',
        e: 'The test is just poorly named and needs a rename too',
        f: 'This is expected whenever a helper has its own dedicated test',
        mmr: 250,
        tags: ['Test Design', 'Refactoring']
    },
    {
        question: 'What is a test fixture?',
        a: 'A report showing which lines of code were executed',
        b: 'A tool that generates stand-in objects automatically while the test runs',
        c: 'A fixed, known state set up before each test runs',
        d: 'Data used to prep the system into a known state beforehand',
        e: 'A saved copy of the test\'s previous output, kept for comparison',
        f: 'The final assertion at the end of a test',
        mmr: 250,
        tags: ['Test Structure', 'Fundamentals']
    },
    {
        question: 'A test method runs the code under test but never calls expect() or assert(), the statements that check a result. What\'s actually being verified?',
        a: 'That the function runs within its expected time budget',
        b: 'That the code compiles, which is the real purpose of a test',
        c: 'Nothing, since with no check the test can never fail',
        d: 'Almost nothing, though an exception would still fail it',
        e: 'Whatever the test\'s description says it verifies',
        f: 'That the function returns a non-null value automatically',
        mmr: 250,
        tags: ['Fundamentals', 'Assertions']
    },
    {
        question: 'Six months ago you fixed a bug where discount codes stacked incorrectly. Last week someone touched the pricing code and the same bug came back. What was missing?',
        a: 'Better code review, since reviewers should have caught it by reading the change',
        b: 'A faster automated build-and-test pipeline, so the bug surfaced sooner',
        c: 'A regression test covering that specific bug, run on every change',
        d: 'Something pinning that fix in place, never added at the time',
        e: 'Nothing, since bugs reappearing after fixes is normal and expected',
        f: 'A rollback plan for the pricing service',
        mmr: 250,
        tags: ['Test Strategy', 'Fundamentals']
    },
];
exports.default = juniorTesterQuestions;
