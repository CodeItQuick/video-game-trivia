"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorTesterQuestions = [
    {
        setup: 'Three other teams depend on your service. You want breaking API changes caught before staging, without running their apps.',
        question: 'What should you reach for?',
        a: 'Stricter review',
        b: 'Full end-to-end',
        c: 'Contract testing',
        d: 'Schema validation',
        e: 'API versioning',
        f: 'Published changelog',
        mmr: 350,
        tags: ['Contract Testing', 'Test Strategy'],
        explanation: 'Contract testing records what each consumer actually relies on and checks your service against those ' +
            'recorded expectations inside your own pipeline, so a breaking change surfaces without running anyone ' +
            'else\'s application. It establishes syntactic compatibility between services that deploy independently, and ' +
            'it complements the other test levels rather than replacing them. Running all three consumer applications ' +
            'buys the same signal at far higher cost. Versioning and a changelog manage a break rather than detecting ' +
            'it, and review does not catch what nobody noticed.'
    },
    {
        setup: 'Your suite has 400 slow browser tests and 15 unit tests. Every release needs an hour of manual re-runs.',
        question: 'What is the strongest case for changing it?',
        a: 'Wrong ratio',
        b: 'Slow feedback',
        c: 'Lost trust',
        d: 'Ignored failures',
        e: 'Missing coverage',
        f: 'High maintenance',
        mmr: 350,
        tags: ['Test Strategy', 'Test Reliability'],
        explanation: 'The hour of manual re-runs is the tell: the team no longer believes a red result. Survey and interview ' +
            'work finds that developers who meet unreliable tests often become likelier to ignore genuine failures too, ' +
            'so a suite nobody trusts catches nothing regardless of what it covers. The feedback is slow and the ratio is ' +
            'unusual, but neither is why this suite has stopped working, and coverage is not what the manual re-runs are ' +
            'compensating for.'
    },
    {
        setup: 'Your suite has 95% line coverage. A bug slipped through a line a test ran but never checked.',
        question: 'What would have caught that gap?',
        a: 'Branch coverage',
        b: 'Repeated runs',
        c: 'Mutation testing',
        d: 'Checked coverage',
        e: 'Higher threshold',
        f: 'Assertion linting',
        mmr: 350,
        tags: ['Mutation Testing', 'Test Quality'],
        explanation: 'The bug slipped through a line the suite ran but never checked, so any measure that counts execution will ' +
            'keep reporting success. Even in mature suites a large share of covered code is observed by no test oracle, ' +
            'and that gap tracks with defects getting through. Mutation testing changes the code deliberately and asks ' +
            'whether a test fails, which measures checking rather than reaching, and it predicts real fault detection ' +
            'better than any coverage metric. Branch coverage still only counts execution, and raising the threshold ' +
            'multiplies the same blind spot.'
    },
    {
        setup: 'A teammate says exploratory testing is guesswork, and that pre-designed test cases always find more defects.',
        question: 'What did the controlled comparison find?',
        a: 'Markedly fewer',
        b: 'Slightly fewer',
        c: 'Equal or better',
        d: 'Equal but noisier',
        e: 'Far more',
        f: 'Slightly more',
        mmr: 350,
        tags: ['Exploratory Testing', 'Test Strategy'],
        explanation: 'Measured per session, exploratory testing detected defects at least as efficiently as testing driven by ' +
            'pre-designed cases, and it produced significantly fewer false defect reports. So the intuition that ' +
            'unscripted work finds less is the belief the measurement contradicts. The result is bounded, though: it was ' +
            'measured inside a session and says nothing about regression protection across a release, which is what ' +
            'pre-designed cases are actually kept for.'
    },
    {
        setup: 'A test asserts inside a .then() callback. The logs show that assertion failing, yet the test reports green.',
        question: 'What explains the green result?',
        a: 'Framework bug',
        b: 'Delayed reporting',
        c: 'Unawaited promise',
        d: 'Missing return',
        e: 'Silent timeout',
        f: 'Cached result',
        mmr: 350,
        tags: ['Async Testing', 'Test Reliability'],
        explanation: 'The test function returned before the callback ran, so the assertion failed after the runner had already ' +
            'recorded a pass and there was nothing left for it to fail. Returning or awaiting the promise ties the two ' +
            'together. Waiting on async work is one of the small set of causes that dominates flakiness across every ' +
            'ecosystem measured, and it dominates in JavaScript in particular. The framework and the assertion library ' +
            'are both working correctly here.'
    },
    {
        setup: 'Your team credits its quality gains to writing tests first, and wants to enforce that ordering everywhere.',
        question: 'What actually predicted the quality gains?',
        a: 'Test-first ordering',
        b: 'Suite size',
        c: 'Step granularity',
        d: 'Cycle length',
        e: 'Tool support',
        f: 'Team seniority',
        mmr: 350,
        tags: ['TDD', 'Test Strategy'],
        explanation: 'The benefits attributed to test-driven development do not come from the test-first ordering. What predicts ' +
            'quality and productivity is how finely and how uniformly the work is broken into steps, and sequencing does ' +
            'not. That was established against an iterative test-last baseline, so it says the granularity is the active ' +
            'ingredient rather than the order. Enforcing the ordering while leaving step size alone therefore buys the ' +
            'ritual without the effect.'
    },
    {
        setup: 'Two tests share a seeded test_user row. Whichever runs second fails, because the first one already changed it.',
        question: 'What removes the coupling?',
        a: 'Fixed ordering',
        b: 'Database reseed',
        c: 'Per-test data',
        d: 'Isolated fixtures',
        e: 'Longer timeouts',
        f: 'Serial execution',
        mmr: 350,
        tags: ['Test Data', 'Test Strategy'],
        explanation: 'Both tests reach for the same row and one of them changes it, so the result depends on which ran first. ' +
            'Giving each test its own data removes the sharing, which is the cause rather than a symptom. Test order ' +
            'dependency is one of the small set of causes that dominates flakiness across ecosystems. Pinning the order ' +
            'hides the coupling instead of removing it, reseeding the database repeats the same shared row, and a longer ' +
            'timeout addresses nothing here.'
    },
    {
        setup: 'You split the suite across eight machines. Three tests sharing one hardcoded temp file path now fail intermittently.',
        question: 'What is the fix?',
        a: 'Fewer workers',
        b: 'Longer timeouts',
        c: 'Unique paths',
        d: 'Per-worker scoping',
        e: 'Automatic retries',
        f: 'Different framework',
        mmr: 350,
        tags: ['CI', 'Test Strategy'],
        explanation: 'Running in parallel means those tests now overlap in time, and three of them write to one path, so they ' +
            'overwrite each other. Giving each test its own path removes the sharing. Concurrency is one of the small ' +
            'set of causes that dominates flakiness across ecosystems, and this is that cause in its plainest form. ' +
            'Dropping back to one worker hides it at the cost of the speed you wanted, a longer timeout does not stop a ' +
            'collision, and retrying only reruns the same race.'
    },
    {
        setup: 'A teammate points a test-generation tool at your service. The change takes line coverage from 48% to 91%.',
        question: 'What happens to bugs found?',
        a: 'Proportional rise',
        b: 'Slight rise',
        c: 'Unchanged count',
        d: 'Steep rise',
        e: 'Sharp drop',
        f: 'Slight drop',
        mmr: 350,
        tags: ['Test Generation', 'Test Quality'],
        explanation: 'Generated tests execute code, but with no maintained statement of what the result should be they pin ' +
            'whatever the code does today. Studies of automated generation find coverage rising by as much as three ' +
            'times with no increase in the bugs testers actually find. The number moves and the defect count does not, ' +
            'so the coverage gain here buys nothing on its own.'
    },
    {
        setup: 'Every functional test passes. In production the app falls over when 200 users hit it at once.',
        question: 'What did the suite never exercise?',
        a: 'Edge inputs',
        b: 'Error paths',
        c: 'Concurrent demand',
        d: 'Slow queries',
        e: 'Rare branches',
        f: 'Data volume',
        mmr: 350,
        tags: ['Performance Testing', 'Test Strategy'],
        explanation: 'Two hundred simultaneous users is a question about behaviour under demand: contention for connections, ' +
            'locks, memory and threads, none of which a test running on its own will ever meet. Every functional test ' +
            'in the suite exercises one request at a time, so more of them examines the same thing again. Edge inputs, ' +
            'error paths and rare branches are all real gaps, but none of them is what 200 concurrent users found.'
    },
];
exports.default = seniorTesterQuestions;
