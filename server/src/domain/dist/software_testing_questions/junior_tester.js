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
        tags: ['Unit Testing', 'Test Structure'],
        explanation: 'Arrange-Act-Assert names the three phases a test already has and puts a visible boundary between them, so a ' +
            'reader can find the check without untangling it from the setup. It says nothing about how many assertions a ' +
            'test may hold, it does not require stand-ins for dependencies, and the three phases run in sequence rather ' +
            'than at once.'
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
        tags: ['Unit Testing', 'Fundamentals'],
        explanation: 'A unit test is defined by isolation, not by speed and not by who owns the dependencies. This one starts a ' +
            'real database and calls three live services, so what it actually exercises is the wiring between components, ' +
            'which is an integration test. The four seconds is a symptom of that rather than the reason, and writing ' +
            'assertions does not make a test a unit test.'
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
        tags: ['Test Design', 'Fundamentals'],
        explanation: 'Passing alone and failing after another test is the signature of shared state: the first test leaves behind ' +
            'data, a file or a global value, and the second inherits it. The runner is doing what it was told. Retrying ' +
            'hides the problem rather than fixing it, and order dependence is a defect in the tests, not a normal ' +
            'property of a suite once it gets large.'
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
        tags: ['Code Coverage', 'Fundamentals'],
        explanation: 'Coverage counts which lines the suite ran, and running a line proves nothing about whether the test checked ' +
            'the result. Measurements of mature suites find a large share of covered code that no check ever observes, ' +
            'and that gap tracks with defects getting through. Coverage tools do not systematically inflate the number, ' +
            'and they say nothing about bugs fixed.'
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
        tags: ['Test Reliability', 'Fundamentals'],
        explanation: 'A test that fails while the code is correct is a false positive: the alarm is real, the defect is not. A ' +
            'false negative is the reverse, a test that passes while the code is broken. The build server is worth ' +
            'checking as a cause, but the question asks what the failure is, and one unexplained failure is not grounds ' +
            'for deleting a test.'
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
        tags: ['Testing Pyramid', 'Test Strategy'],
        explanation: 'Unit tests catch the most defects per unit of time spent, because they are quick to write, quick to run and ' +
            'cheap to keep. End-to-end tests cost the most per bug found and break for reasons that have nothing to do ' +
            'with the code. Splitting the budget evenly ignores that difference in cost, and manual checking does not ' +
            'repeat itself on every change.'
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
        tags: ['Test Design', 'Refactoring'],
        explanation: 'The feature behaves exactly as before, so the only thing that changed is the shape of the code inside. A ' +
            'test that breaks on that is checking internals rather than what the code does, which makes every future ' +
            'cleanup cost more. There is no bug, since behaviour is unchanged, and renaming the test would not stop the ' +
            'same break happening next time.'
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
        tags: ['Test Structure', 'Fundamentals'],
        explanation: 'A fixture is the known starting state a test is handed: the rows, objects or configuration that exist before ' +
            'it acts. Coverage reports, stand-in generators and saved output for comparison are all real things, but each ' +
            'is a different tool, and the assertion comes at the end of a test rather than the beginning.'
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
        tags: ['Fundamentals', 'Assertions'],
        explanation: 'A test with no check has no way to report a wrong result, so the only thing that can fail it is the code ' +
            'throwing an exception. It verifies neither timing nor compilation, and the description says what somebody ' +
            'intended, not what the code checks.'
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
        tags: ['Test Strategy', 'Fundamentals'],
        explanation: 'A regression test is written for one specific past bug and runs on every change, so the moment that ' +
            'behaviour comes back the suite says so. Review and a faster pipeline both help, but neither leaves anything ' +
            'behind that still remembers this bug six months later, and a rollback plan limits the damage rather than ' +
            'catching the cause.'
    },
];
exports.default = juniorTesterQuestions;
