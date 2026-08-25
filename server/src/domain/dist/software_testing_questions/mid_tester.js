"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midTesterQuestions = [
    {
        question: 'A colleague replaces every collaborator of the class under test with a mock, a scripted stand-in object: the HTTP client, but also the value objects and domain entities. Six months on, what does that suite most likely look like?',
        a: 'Faster than the alternative, since nothing real is ever constructed',
        b: 'Much the same, since mocks get set up once and rarely need touching again',
        c: 'Welded to internals, so refactors that change no behaviour still break tests',
        d: 'Over-mocked, since infrastructure is worth faking but domain objects rarely are',
        e: 'More reliable, since nothing depends on real infrastructure any more',
        f: 'Impossible to run on the build server unless the real collaborators are present',
        mmr: 300,
        tags: ['Test Doubles', 'Mocking']
    },
    {
        question: 'You\'re midway through a test-driven development cycle, in which the test is written before the code it checks. The test was failing, you\'ve just written code that makes it pass, but the implementation is ugly and hardcoded. What should you do next?',
        a: 'Rewrite the test to match the ugly implementation',
        b: 'Add more tests before touching anything else',
        c: 'Move to the refactor step, which exists for this',
        d: 'Clean it up now, with the passing test as cover',
        e: 'Nothing, since hardcoded is fine as long as the test passes',
        f: 'Delete the test since it already served its purpose',
        mmr: 300,
        tags: ['TDD', 'Test Strategy']
    },
    {
        question: 'Test doubles are the stand-in objects a test uses in place of a real dependency. Yours is an in-memory database that behaves just like the real one, only without saving anything. Which kind of double is that?',
        a: 'A mock, since it stands in for a real dependency',
        b: 'A spy, since it records every call made to it',
        c: 'A fake: a working, simplified stand-in rather than a scripted response',
        d: 'A stub, if you only ever read canned rows back',
        e: 'A dummy, since it\'s never actually used for anything',
        f: 'None of these, since it\'s just a second database',
        mmr: 300,
        tags: ['Test Doubles', 'Mocking']
    },
    {
        question: 'You\'ve copy-pasted the same test six times, changing only the input and expected output each time. What\'s the fix?',
        a: 'Delete five of the six copies to reduce maintenance',
        b: 'Combine them into one enormous test with six assertions',
        c: 'Use a parameterized test, one body run over many input/output pairs',
        d: 'Drive one test body from a table of cases',
        e: 'Extract the shared setup into a fixture, a known starting state, and leave the rest',
        f: 'Nothing, since duplication in tests is fine, unlike in production code',
        mmr: 300,
        tags: ['Test Design', 'Test Strategy']
    },
    {
        question: 'A test fails about one run in twenty, with no code changes and no pattern you can find. Where should you look first?',
        a: 'The test framework itself, since this kind of random failure is usually a tooling bug',
        b: 'How loaded the build machines were, since random failures track machine capacity',
        c: 'Anything that differs between runs: clock, network, async ordering, shared state',
        d: 'Timing and shared state, the two usual culprits behind an intermittent failure',
        e: 'Nowhere, since a 1-in-20 failure rate is close enough to reliable',
        f: 'The most recently merged change, regardless of what it touched',
        mmr: 300,
        tags: ['Test Reliability', 'Flaky Tests']
    },
    {
        question: 'What\'s the purpose of the beforeEach and afterEach hooks, the functions a test framework calls for you rather than you calling them yourself?',
        a: 'Generate a coverage report after each test file finishes',
        b: 'Automatically retry a test if it fails',
        c: 'Establish consistent state before each test, then clean up after',
        d: 'Repeat the same setup so each test starts identically clean',
        e: 'Skip any test that\'s expected to fail',
        f: 'Share state between tests so later ones can build on earlier results',
        mmr: 300,
        tags: ['Test Structure', 'Fundamentals']
    },
    {
        question: 'A test spins up your actual Postgres database and checks that a repository method correctly reads a row it just wrote. What kind of test is this?',
        a: 'A unit test, since it only tests one repository method',
        b: 'An end-to-end test, since it touches a real database',
        c: 'An integration test, since it exercises real interaction with an actual dependency',
        d: 'A component test, meaning one unit plus its real store',
        e: 'A smoke test, since it\'s checking basic functionality',
        f: 'Not a real test, since real databases shouldn\'t be used in testing',
        mmr: 300,
        tags: ['Integration Testing', 'Test Strategy']
    },
    {
        question: 'A UI component\'s rendered output is saved to a file, and future test runs get flagged if that output ever changes. What\'s this technique called?',
        a: 'Regression testing, since it catches unintended changes',
        b: 'Mutation testing, since it flags any change to the code',
        c: 'Snapshot testing: saving output and flagging later changes',
        d: 'Characterization testing, since it pins behaviour rather than correctness',
        e: 'Property-based testing, since it checks a general property',
        f: 'Load testing, since it measures rendering performance',
        mmr: 300,
        tags: ['Snapshot Testing', 'Test Strategy']
    },
    {
        question: 'A class builds its own database connection internally instead of receiving one as a parameter. Why does that make it harder to test?',
        a: 'It\'s not actually harder, since internal construction has no effect on testing',
        b: 'The class will run slower because of the extra construction step',
        c: 'There\'s no way to hand it a stand-in for the hardwired connection',
        d: 'You cannot swap the dependency without reaching for constructor patching',
        e: 'It becomes impossible to unit test the class under any circumstances',
        f: 'It violates the Single Responsibility Principle, which is the real issue here',
        mmr: 300,
        tags: ['Test Design', 'Dependency Injection']
    },
    {
        question: 'Why spend your first few test cases on 0, -1 and the maximum allowed value rather than on typical mid-range numbers?',
        a: 'Mid-range numbers are computationally more expensive to test',
        b: 'Testing tools are configured by default to only generate values at the limits',
        c: 'They find far more defects per test case than ordinary values do',
        d: 'Edge inputs catch more, though it varies by program',
        e: 'It\'s a superstition from early programming with little real basis',
        f: 'Values at the limits are required by most style guides',
        mmr: 300,
        tags: ['Test Design', 'Edge Cases']
    },
];
exports.default = midTesterQuestions;
