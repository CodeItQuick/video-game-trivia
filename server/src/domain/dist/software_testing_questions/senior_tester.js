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
        tags: ['Contract Testing', 'Test Strategy'],
        explanation: 'Contract testing records what each consumer actually relies on and checks your service against those ' +
            'recorded expectations inside your own pipeline, so a breaking change surfaces without running anyone else\'s ' +
            'application. Full end-to-end tests against three consumers on every commit buy the same signal at far higher ' +
            'cost. Versioning and a changelog manage a break rather than detecting it, and review does not catch what ' +
            'nobody noticed.'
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
        tags: ['Test Strategy', 'Test Reliability'],
        explanation: 'The hour of manual re-runs is the tell: the team no longer believes a red result. Survey and interview work ' +
            'finds that developers who meet unreliable tests often become likelier to ignore genuine failures too, so a ' +
            'suite nobody trusts catches nothing regardless of what it covers. Browser tests can check business logic, an ' +
            'unusual ratio is not by itself an argument, and fifteen unit tests is a symptom rather than the problem.'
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
        tags: ['Mutation Testing', 'Test Quality'],
        explanation: 'The bug slipped through a line the suite ran but never checked, so any measure that counts execution will ' +
            'keep reporting success. Mutation testing changes the code deliberately and asks whether a test fails, which ' +
            'measures checking rather than reaching, and it predicts real fault detection better than coverage metrics ' +
            'do. Branch coverage still only counts execution, a rule about where assertions go does not check what they ' +
            'assert, and raising the threshold to 100% multiplies the same blind spot.'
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
        tags: ['Property-Based Testing', 'Test Design'],
        explanation: 'Property-based testing states a rule that should hold for every input and lets a framework generate inputs ' +
            'trying to break it. Parameterized testing runs a fixed list of cases you chose yourself. Snapshot testing ' +
            'compares against saved output, mutation testing changes the code rather than the inputs, and load testing ' +
            'measures behaviour under demand.'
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
        tags: ['Async Testing', 'Test Reliability'],
        explanation: 'The test function returned before the callback ran, so the assertion failed after the runner had already ' +
            'recorded a pass and there was nothing left for it to fail. Returning or awaiting the promise ties the two ' +
            'together. The framework and the assertion library are both working correctly, and a test reporting green ' +
            'while its own logs show a failure is not something to accept.'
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
        tags: ['Legacy Code', 'Test Design'],
        explanation: 'A seam is a point where behaviour can be changed without editing the code at that point, which is exactly ' +
            'what you need to feed a fixed time into a function you do not want to alter. A code smell is a judgement ' +
            'about the design, a fixture is the state a test starts from, and neither a mutation nor a regression ' +
            'describes finding a place to substitute.'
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
        tags: ['Test Data', 'Test Strategy'],
        explanation: 'Both tests reach for the same row and one of them changes it, so the result depends on which ran first. ' +
            'Tests that each set up their own data do not have that problem. The database is behaving correctly, ' +
            'randomised order exposes the coupling rather than causing it, and the second test is fine in isolation.'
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
        tags: ['CI', 'Test Strategy'],
        explanation: 'Running in parallel means those tests now overlap in time, and three of them write to one path, so they ' +
            'overwrite each other. Giving each test its own path removes the sharing, which is the actual cause. Dropping ' +
            'back to one worker hides it at the cost of the speed you wanted, a longer timeout does not stop a collision, ' +
            'and the framework is not implicated.'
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
        tags: ['Test Generation', 'Test Quality'],
        explanation: 'Generated tests execute code, but with no maintained statement of what the result should be they pin ' +
            'whatever the code does today. Studies of automated generation find coverage rising by as much as three times ' +
            'with no increase in the bugs testers actually find. The number moves, the defect count does not, and 80% is ' +
            'not a line past which a suite becomes adequate.'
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
        tags: ['Performance Testing', 'Test Strategy'],
        explanation: 'Two hundred simultaneous users is a question about behaviour under demand: contention for connections, ' +
            'locks, memory and threads, none of which a test running on its own will ever meet. Load testing puts the ' +
            'system under realistic or peak traffic before release. More functional tests, more coverage and a closer ' +
            'review all examine one request at a time, and a few people clicking together does not reach the load that ' +
            'broke it.'
    },
];
exports.default = seniorTesterQuestions;
