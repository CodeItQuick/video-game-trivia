"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midTesterQuestions = [
    {
        question: 'You write a test double that returns hardcoded data, but the test never checks whether it was actually called correctly. What kind of test double is that?',
        a: 'A mock, since it returns fake data instead of real data',
        b: 'A spy, since it\'s watching the function\'s behaviour',
        c: 'A stub — canned responses without verifying how it was used',
        d: 'Basically a stub, though adding call verification would make it a mock',
        e: 'A fake, since it fully replaces the real dependency',
        f: 'None of these — it\'s just a regular test helper function',
        mmr: 300,
        tags: ['Test Doubles', 'Mocking']
    },
    {
        question: 'You\'re mid-TDD-cycle: the test is red, and you just wrote code that makes it pass — but the implementation is ugly and hardcoded. What should you do next?',
        a: 'Rewrite the test to match the ugly implementation',
        b: 'Add more tests before touching anything else',
        c: 'Move to refactor — that step exists for exactly this',
        d: 'Refactor when possible, though the ugly version technically works',
        e: 'Nothing — hardcoded is fine as long as the test passes',
        f: 'Delete the test since it already served its purpose',
        mmr: 300,
        tags: ['TDD', 'Test Strategy']
    },
    {
        question: 'Your test uses an in-memory database that behaves just like the real one, just without persistence. What kind of test double is that?',
        a: 'A mock, since it stands in for a real dependency',
        b: 'A spy, since it records every call made to it',
        c: 'A fake — a working, simplified stand-in, not a scripted response',
        d: 'Effectively a fake, overlapping with a stub for simple cases',
        e: 'A dummy, since it\'s never actually used for anything',
        f: 'None of these — it\'s just a second database',
        mmr: 300,
        tags: ['Test Doubles', 'Mocking']
    },
    {
        question: 'You\'ve copy-pasted the same test six times, changing only the input and expected output each time. What\'s the fix?',
        a: 'Delete five of the six copies to reduce maintenance',
        b: 'Combine them into one enormous test with six assertions',
        c: 'Use a parameterized test — one body run across many input/output pairs',
        d: 'Parameterize it, though a loop with manual assertions would technically work too',
        e: 'Extract the shared setup into a fixture and leave the rest',
        f: 'Nothing — duplication in tests is fine, unlike in production code',
        mmr: 300,
        tags: ['Test Design', 'Test Strategy']
    },
    {
        question: 'A test fails about one run in twenty, with no code changes and no pattern you can find. Where should you look first?',
        a: 'The test framework itself, since flakiness is usually a tooling bug',
        b: 'The CI provider\'s hardware, since flaky tests are an infrastructure problem',
        c: 'Sources of nondeterminism — real time, network calls, unordered async, or shared state',
        d: 'Likely timing or shared state, though a real intermittent bug is possible too',
        e: 'Nowhere — a 1-in-20 failure rate is close enough to reliable',
        f: 'The most recently merged pull request, regardless of what it touched',
        mmr: 300,
        tags: ['Test Reliability', 'Flaky Tests']
    },
    {
        question: 'What\'s the purpose of beforeEach/afterEach hooks in a test suite?',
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
        question: 'A test spins up your actual Postgres instance and checks that a repository method correctly reads a row it just wrote. What kind of test is this?',
        a: 'A unit test, since it only tests one repository method',
        b: 'An end-to-end test, since it touches a real database',
        c: 'An integration test — real interaction with an actual dependency',
        d: 'An integration test, though narrow enough to still run fairly fast',
        e: 'A smoke test, since it\'s checking basic functionality',
        f: 'Not a real test — real databases shouldn\'t be used in testing',
        mmr: 300,
        tags: ['Integration Testing', 'Test Strategy']
    },
    {
        question: 'A UI component\'s rendered output is saved to a file, and future test runs get flagged if that output ever changes. What\'s this technique called?',
        a: 'Regression testing, since it catches unintended changes',
        b: 'Mutation testing, since it flags any code mutation',
        c: 'Snapshot testing — capturing output and flagging future changes',
        d: 'A form of snapshot testing, sometimes called output comparison',
        e: 'Property-based testing, since it checks a general property',
        f: 'Load testing, since it measures rendering performance',
        mmr: 300,
        tags: ['Snapshot Testing', 'Test Strategy']
    },
    {
        question: 'A class constructs its own database connection internally instead of receiving one as a parameter. Why does that make it harder to test?',
        a: 'It\'s not actually harder — internal construction has no effect on testing',
        b: 'The class will run slower because of the extra construction step',
        c: 'There\'s no way to substitute a test double for the hardwired dependency',
        d: 'It\'s harder to substitute dependencies, though mocking the constructor can sometimes work around it',
        e: 'It becomes impossible to unit test the class at all, under any circumstances',
        f: 'It violates the Single Responsibility Principle, which is the real issue here',
        mmr: 300,
        tags: ['Test Design', 'Dependency Injection']
    },
    {
        question: 'Why do testers specifically target inputs like 0, -1, and the maximum allowed value, rather than just typical mid-range numbers?',
        a: 'Mid-range numbers are computationally more expensive to test',
        b: 'Testing tools are configured by default to only generate edge cases',
        c: 'Bugs disproportionately cluster at the edges of valid input ranges',
        d: 'Edge inputs tend to catch more bugs than typical ones',
        e: 'It\'s a superstition from early programming with little real basis',
        f: 'Edge cases are required by most style guides',
        mmr: 300,
        tags: ['Test Design', 'Edge Cases']
    },
];
exports.default = midTesterQuestions;
