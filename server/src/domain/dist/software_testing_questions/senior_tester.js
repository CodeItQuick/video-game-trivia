"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorTesterQuestions = [
    {
        question: 'What problem does contract testing primarily solve for systems built from independently deployed services?',
        a: 'It replaces the need for unit tests within each service',
        b: 'It measures the network latency between two services in production',
        c: 'It verifies that a consumer\'s expectations of a provider\'s API (request/response shape and behaviour) are honoured, catching breaking changes without requiring a full end-to-end integration environment',
        d: 'It checks that a service and its consumer agree on the shape of the API they share, without needing to spin up the whole system',
        e: 'It is only applicable to synchronous REST APIs, never message queues or events',
        f: 'It automatically generates API documentation from test runs',
        mmr: 350,
        tags: ['Contract Testing', 'Test Strategy']
    },
    {
        question: 'What is the "ice cream cone" anti-pattern in test suite composition?',
        a: 'Having too many unit tests relative to integration tests',
        b: 'Writing tests only for happy-path scenarios and ignoring edge cases',
        c: 'An inverted testing pyramid where the suite is dominated by slow, brittle end-to-end/manual tests with very few fast unit tests underneath, making the suite slow, flaky, and expensive to maintain',
        d: 'A test suite with too many end-to-end tests and too few unit tests, making it slow and flaky to run',
        e: 'Running all tests in a single giant test file instead of splitting them up',
        f: 'Testing the UI layer before the backend logic has been implemented',
        mmr: 350,
        tags: ['Testing Pyramid', 'Test Strategy']
    },
    {
        question: 'What does mutation testing measure that plain code coverage cannot?',
        a: 'The number of git commits that touched a given file',
        b: 'How fast the test suite executes compared to a baseline',
        c: 'The effectiveness of the test suite\'s assertions by injecting small deliberate bugs ("mutants") into the code and checking whether existing tests fail — surviving mutants reveal gaps that coverage percentage alone would hide',
        d: 'Whether tests actually catch bugs, by introducing small faults into the code and checking if any test fails as a result',
        e: 'The number of dependencies a module has',
        f: 'The percentage of TODO comments remaining in the codebase',
        mmr: 350,
        tags: ['Mutation Testing', 'Test Quality']
    },
    {
        question: 'What is the core idea behind property-based testing?',
        a: 'Testing that a class correctly implements a given interface\'s method signatures',
        b: 'Manually writing hundreds of example-based test cases to maximize coverage',
        c: 'Defining general properties or invariants that should hold for all valid inputs, then having the framework automatically generate many varied (including edge-case) inputs to check those properties hold, rather than hand-picking individual examples',
        d: 'Letting a framework generate random or varied inputs and checking that a general property always holds, instead of asserting on fixed hand-picked examples',
        e: 'Testing only the public properties (fields) of an object, not its methods',
        f: 'A synonym for snapshot testing used in functional programming communities',
        mmr: 350,
        tags: ['Property-Based Testing', 'Test Design']
    },
    {
        question: 'What is a common pitfall when testing asynchronous code (promises, callbacks, event-driven flows)?',
        a: 'Async code cannot be unit tested at all and requires end-to-end tests',
        b: 'Assertions inside async callbacks always run synchronously with the rest of the test',
        c: 'The test can finish and report a false pass before the asynchronous operation actually completes, because the test runner didn\'t wait for the async work, masking real assertion failures inside the callback',
        d: 'The test may complete before the async operation resolves, so failures inside the callback go unnoticed unless the test explicitly awaits or signals completion',
        e: 'Async tests always run slower than synchronous tests by a fixed multiplier',
        f: 'Mocking is not possible for asynchronous dependencies',
        mmr: 350,
        tags: ['Async Testing', 'Test Reliability']
    },
    {
        question: 'In Michael Feathers\' legacy code terminology, what is a "seam"?',
        a: 'A boundary between two microservices in a distributed architecture',
        b: 'A section of code marked with a TODO comment for future refactoring',
        c: 'A place in the code where you can alter behaviour without editing that code in place — typically by introducing a point where a dependency can be substituted — enabling a class to be brought under test',
        d: 'A place in the code where a dependency can be swapped out, making it possible to insert a test double and get the code under test',
        e: 'The line in a diff where a merge conflict occurred',
        f: 'A deprecated API that is scheduled for removal',
        mmr: 350,
        tags: ['Legacy Code', 'Test Design']
    },
    {
        question: 'What is a key concern in managing test data for a growing test suite?',
        a: 'Test data should always be identical across every test to maximize reuse',
        b: 'Test data only matters for end-to-end tests, not unit or integration tests',
        c: 'Test data needs to be isolated per test (or reset between tests) and realistic enough to catch bugs, while avoiding brittle shared fixtures that create hidden coupling between unrelated tests',
        d: 'Shared test data should be reset or isolated between tests to avoid one test\'s data affecting another test\'s outcome',
        e: 'Test data management is solved entirely by increasing code coverage',
        f: 'Production data should always be copied directly into test environments for realism',
        mmr: 350,
        tags: ['Test Data', 'Test Strategy']
    },
    {
        question: 'What is a key requirement for safely parallelizing a test suite in CI?',
        a: 'All tests must use the exact same random seed',
        b: 'The test suite must be rewritten in a language that supports multithreading',
        c: 'Tests must not share mutable state (files, databases, global variables, ports) between them, since concurrent execution can otherwise cause nondeterministic failures that don\'t occur when run serially',
        d: 'Tests need to be independent of shared state so running them concurrently doesn\'t cause interference between them',
        e: 'Only unit tests can be parallelized; integration tests must always run serially',
        f: 'Parallelization requires disabling all test isolation hooks for performance',
        mmr: 350,
        tags: ['CI', 'Test Strategy']
    },
    {
        question: 'Why do most test strategies recommend keeping end-to-end (E2E) tests to a small number relative to unit and integration tests?',
        a: 'E2E tests are not capable of catching real bugs',
        b: 'E2E tests cannot be automated and must always be run manually',
        c: 'E2E tests exercise the full system through real interfaces, making them realistic but slow, expensive to maintain, and prone to flakiness, so they\'re reserved for critical user journeys rather than exhaustive coverage',
        d: 'E2E tests are slow and flaky compared to unit tests, so they\'re best used sparingly for the most critical user paths',
        e: 'E2E tests are redundant once code coverage reaches 100%',
        f: 'E2E tests can only be written by dedicated QA teams, not developers',
        mmr: 350,
        tags: ['End-to-End Testing', 'Test Strategy']
    },
    {
        question: 'What is the primary goal of load/performance testing, as distinct from functional testing?',
        a: 'To verify that the correct output is returned for a given input',
        b: 'To check that the UI renders correctly across different screen sizes',
        c: 'To determine how a system behaves under expected or peak levels of concurrent demand, identifying bottlenecks, degradation points, and capacity limits rather than the correctness of individual outputs',
        d: 'To measure how the system performs under realistic or peak load and find where it starts to degrade or fail',
        e: 'To validate that all unit tests pass before a release',
        f: 'To ensure that database migrations run in the correct order',
        mmr: 350,
        tags: ['Performance Testing', 'Test Strategy']
    },
];
exports.default = seniorTesterQuestions;
