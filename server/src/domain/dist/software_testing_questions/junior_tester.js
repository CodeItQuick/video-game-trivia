"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorTesterQuestions = [
    {
        setup: 'A teammate\'s test has fifteen lines of setup tangled with the actual check. What is being verified is not obvious.',
        question: 'What does Arrange-Act-Assert fix here?',
        a: 'Assertion count',
        b: 'Dependency isolation',
        c: 'Phase boundaries',
        d: 'Section tidiness',
        e: 'Execution speed',
        f: 'Naming discipline',
        mmr: 250,
        tags: ['Unit Testing', 'Test Structure'],
        explanation: 'Arrange-Act-Assert names the three phases a test already has and puts a visible boundary between them, so a ' +
            'reader can find the check without untangling it from the setup. It says nothing about how many assertions a ' +
            'test may hold, it does not require stand-ins for dependencies, and the three phases run in sequence rather ' +
            'than at once.'
    },
    {
        setup: 'A teammate calls this a unit test: it starts a real database, calls three internal services and takes four seconds.',
        question: 'What is it actually?',
        a: 'Unit test',
        b: 'Smoke test',
        c: 'Integration test',
        d: 'System test',
        e: 'Contract test',
        f: 'Acceptance test',
        mmr: 250,
        tags: ['Unit Testing', 'Fundamentals'],
        explanation: 'A unit test is defined by isolation, not by speed and not by who owns the dependencies. This one starts a ' +
            'real database and calls three live services, so what it actually exercises is the wiring between components, ' +
            'which is an integration test. The four seconds is a symptom of that rather than the reason, and writing ' +
            'assertions does not make a test a unit test.'
    },
    {
        setup: 'Your test passes when you run it alone. In the suite it runs right after test_create_user, and there it fails.',
        question: 'What is the most likely cause?',
        a: 'Runner bug',
        b: 'Timing jitter',
        c: 'Leftover data',
        d: 'Overlapping assertions',
        e: 'Duplicate coverage',
        f: 'Missing dependency',
        mmr: 250,
        tags: ['Test Design', 'Fundamentals'],
        explanation: 'Passing alone and failing after another test is the signature of shared state: the first test leaves behind ' +
            'data, a file or a global value, and the second inherits it. The runner is doing what it was told. Retrying ' +
            'hides the problem rather than fixing it, and order dependence is a defect in the tests, not a normal ' +
            'property of a suite once it gets large.'
    },
    {
        setup: 'Your manager says the team is at 95% line coverage, so the code is basically bug-free.',
        question: 'What does that number actually count?',
        a: 'Defects prevented',
        b: 'Assertions written',
        c: 'Lines executed',
        d: 'Branches taken',
        e: 'Requirements met',
        f: 'Bugs fixed',
        mmr: 250,
        tags: ['Code Coverage', 'Fundamentals'],
        explanation: 'Coverage counts which lines the suite ran, and running a line proves nothing about whether the test checked ' +
            'the result. Measurements of mature suites find a large share of covered code that no check ever observes, ' +
            'and that gap tracks with defects getting through. Coverage tools do not systematically inflate the number, ' +
            'and they say nothing about bugs fixed.'
    },
    {
        setup: 'A test fails today. Nothing related to it changed, and the code it covers works fine in production.',
        question: 'What is that failure called?',
        a: 'False negative',
        b: 'Silent failure',
        c: 'False positive',
        d: 'Regression',
        e: 'Broken build',
        f: 'Escaped defect',
        mmr: 250,
        tags: ['Test Reliability', 'Fundamentals'],
        explanation: 'A test that fails while the code is correct is a false positive: the alarm is real, the defect is not. A ' +
            'false negative is the reverse, a test that passes while the code is broken. The build server is worth ' +
            'checking as a cause, but the question asks what the failure is, and one unexplained failure is not grounds ' +
            'for deleting a test.'
    },
    {
        setup: 'A teammate says your suite should be mostly unit tests, because that is the shape the test pyramid prescribes.',
        question: 'What do measured project suites show?',
        a: 'Close agreement',
        b: 'Gradual convergence',
        c: 'Rare agreement',
        d: 'Perfect inversion',
        e: 'Exact proportions',
        f: 'Universal adoption',
        mmr: 250,
        tags: ['Testing Pyramid', 'Test Strategy'],
        explanation: 'Studies of real projects find their suites do not hold the proportions the pyramid prescribes, and the ' +
            'practitioner literature has asked for models that fit what teams actually build. That does not make unit ' +
            'tests a bad buy. It makes the pyramid a rule of thumb for thinking about cost, rather than a shape your ' +
            'suite is failing to reach.'
    },
    {
        setup: 'You rename a private helper nothing outside the class calls. The feature behaves the same, but a test breaks.',
        question: 'What is that test bound to?',
        a: 'Public contract',
        b: 'Observable output',
        c: 'Internal structure',
        d: 'Naming convention',
        e: 'Runtime performance',
        f: 'Compiler warnings',
        mmr: 250,
        tags: ['Test Design', 'Refactoring'],
        explanation: 'The feature behaves exactly as before, so the only thing that changed is the shape of the code inside. A ' +
            'test that breaks on that is checking internals rather than what the code does, which makes every future ' +
            'cleanup cost more. There is no bug, since behaviour is unchanged, and renaming the test would not stop the ' +
            'same break happening next time.'
    },
    {
        setup: 'A test needs the system in a known condition before it acts, and your team calls that condition a fixture.',
        question: 'What is a fixture?',
        a: 'Coverage report',
        b: 'Generated double',
        c: 'Starting state',
        d: 'Saved output',
        e: 'Final assertion',
        f: 'Runner plugin',
        mmr: 250,
        tags: ['Test Structure', 'Fundamentals'],
        explanation: 'A fixture is the known starting state a test is handed: the rows, objects or configuration that exist before ' +
            'it acts. Coverage reports, stand-in generators and saved output for comparison are all real things, but each ' +
            'is a different tool, and the assertion comes at the end of a test rather than the beginning.'
    },
    {
        setup: 'A test method runs the code under test but never calls expect() or assert().',
        question: 'What can still fail it?',
        a: 'Wrong output',
        b: 'Slow execution',
        c: 'Thrown exception',
        d: 'Null return',
        e: 'Compile error',
        f: 'Missing description',
        mmr: 250,
        tags: ['Fundamentals', 'Assertions'],
        explanation: 'A test with no check has no way to report a wrong result, so the only thing that can fail it is the code ' +
            'throwing an exception. It verifies neither timing nor compilation, and the description says what somebody ' +
            'intended, not what the code checks.'
    },
    {
        setup: 'Six months ago you fixed a bug where discount codes stacked wrongly. Someone touched pricing and it came back.',
        question: 'What was missing?',
        a: 'Deeper review',
        b: 'Faster pipeline',
        c: 'Regression test',
        d: 'Rollback plan',
        e: 'Release checklist',
        f: 'Pairing session',
        mmr: 250,
        tags: ['Test Strategy', 'Fundamentals'],
        explanation: 'A regression test is written for one specific past bug and runs on every change, so the moment that ' +
            'behaviour comes back the suite says so. Review and a faster pipeline both help, but neither leaves anything ' +
            'behind that still remembers this bug six months later, and a rollback plan limits the damage rather than ' +
            'catching the cause.'
    },
];
exports.default = juniorTesterQuestions;
