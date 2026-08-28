"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffTesterQuestions = [
    {
        setup: 'Three teams consume your API. You take a consumer-driven contract approach, so you do not write the contracts.',
        question: 'What does each consumer team do?',
        a: 'Nothing whatsoever',
        b: 'Own end-to-end',
        c: 'Published expectations',
        d: 'Recorded usage',
        e: 'Central specification',
        f: 'Independent QA',
        mmr: 400,
        tags: ['Contract Testing', 'Test Strategy'],
        explanation: 'In a consumer-driven approach each consumer publishes what it actually uses, and your pipeline verifies ' +
            'your service against every published expectation, so you learn which team you would break before you ' +
            'deploy. That establishes syntactic compatibility between services that deploy independently, and it ' +
            'complements the other test levels rather than replacing them. A central specification handed down, or a ' +
            'separate QA group writing the contracts, defeats the point, since a contract has to come from real usage. ' +
            'Consumers writing their own end-to-end tests puts the knowledge on the wrong side.'
    },
    {
        setup: 'Dozens of your tests fail at random. Your budget covers a proper fix for ten of them this quarter.',
        question: 'How should you pick the ten?',
        a: 'Failure frequency',
        b: 'Faster machines',
        c: 'Shared causes',
        d: 'Repeated runs',
        e: 'Blanket quarantine',
        f: 'Higher retries',
        mmr: 400,
        tags: ['Flaky Tests', 'Test Reliability'],
        explanation: 'Flaky failures cluster rather than occurring independently. In one study of Java projects roughly three ' +
            'quarters of flaky tests belonged to a group sharing a root cause, so ten causes fix far more than ten ' +
            'tests. Failure frequency ranks symptoms. Reruns are an expensive way to measure this, since reaching high ' +
            'confidence that a test is not flaky took around a hundred and seventy runs on average. Quarantining ' +
            'everything that ever failed at random throws away real coverage, and more retries only hide the signal.'
    },
    {
        setup: 'Your build pipeline fails often enough that people have stopped reading it. You have spent nothing on fixing tests.',
        question: 'What do you need to know first?',
        a: 'Hardware headroom',
        b: 'Team ownership',
        c: 'Failure causes',
        d: 'Investigation cost',
        e: 'Noisiest tests',
        f: 'Suite size',
        mmr: 400,
        tags: ['CI', 'Test Signal'],
        explanation: 'Most of what is red is not a defect in the code under test. Across a large set of projects a substantial ' +
            'share of failures were flaky, and a quarter of the rest came from tests that were broken or obsolete. ' +
            'Until you know that split you cannot know what to buy, and the split also decides whether rerunning is ' +
            'worth it, since an automatic rerun costs orders of magnitude less than investigating a failure by hand. ' +
            'More hardware assumes a cause you have not established, assigning by owner distributes work of unknown ' +
            'value, and switching off the noisiest tests destroys the evidence.'
    },
    {
        setup: 'Your microservice suite is slow. A teammate proposes regression test selection, picking only the tests a change can affect.',
        question: 'Why does that technique transfer badly?',
        a: 'Slower pipelines',
        b: 'Weaker coverage',
        c: 'Process-bound traces',
        d: 'Missing tooling',
        e: 'Flaky results',
        f: 'Higher cost',
        mmr: 400,
        tags: ['Microservices', 'Test Strategy'],
        explanation: 'End-to-end regression test selection works by recording which code each test executes, and those traces ' +
            'are confined to a single process. Across a microservice system a request leaves that process almost ' +
            'immediately, so the trace stops at the boundary and the technique cannot tell which tests a change ' +
            'affects. That bounds trace-based selection specifically, not selection for microservices in general, so ' +
            'the answer is the tracing rather than cost, coverage or flakiness.'
    },
    {
        setup: 'Your suite takes 45 minutes and keeps growing. You already shard it across workers to cut wall-clock time.',
        question: 'What combines with that?',
        a: 'Bigger machines',
        b: 'Weekly runs',
        c: 'Cost-aware prioritisation',
        d: 'Change-based selection',
        e: 'Deleting old tests',
        f: 'Compiled language',
        mmr: 400,
        tags: ['CI', 'Test Strategy'],
        explanation: 'Parallel execution and test prioritisation are orthogonal optimisations that combine, and under parallel ' +
            'execution cost-aware ordering outperforms the other techniques compared. Selection is the companion move, ' +
            'cutting the work itself rather than the wall-clock time, with reported savings around 84% of execution ' +
            'time while still triggering roughly 90% of failures. Bigger machines buy a constant factor and nothing ' +
            'more. Deleting tests and running weekly both shorten feedback by removing coverage.'
    },
    {
        setup: 'A bug appears only when flag A is on and flag B is off, a pair nobody tested.',
        question: 'What finds these faults cheaply?',
        a: 'Exhaustive testing',
        b: 'Random inputs',
        c: 'Pairwise coverage',
        d: 'Single-flag tests',
        e: 'Default states',
        f: 'Longer soaks',
        mmr: 400,
        tags: ['Feature Flags', 'Test Strategy'],
        explanation: 'Each flag doubles the number of paths through the code, and this fault lives in a combination rather ' +
            'than in either setting alone, which is why testing each flag by itself missed it. Techniques that ' +
            'deliberately cover every pair of settings find these multi-factor faults in industrial systems, and they ' +
            'beat random testing where the failure rate is low, at a fraction of the cost of testing all combinations. ' +
            'They do need a model of the parameters and their constraints; without one a large random suite competes. ' +
            'Testing only the default state guarantees more bugs like this one.'
    },
    {
        setup: 'You have 5,000 tests. Leadership asks which earn their keep, and nobody can answer without reading build logs.',
        question: 'What is missing?',
        a: 'Bigger team',
        b: 'Lint scoring',
        c: 'Failure history',
        d: 'Per-test metrics',
        e: 'Coverage data',
        f: 'Fresh rewrite',
        mmr: 400,
        tags: ['Test Observability', 'Test Strategy'],
        explanation: 'The question cannot be answered because nothing records how each test has behaved over time. Once that ' +
            'history exists it carries most of the signal: prioritisation driven by failure history alone is effective ' +
            'in continuous integration and frequently matches or beats far more complicated machine-learned models. A ' +
            'larger team reading logs by hand does not scale, a linter scores the code rather than the behaviour, and ' +
            'coverage says what a test touches rather than what it has caught.'
    },
    {
        setup: 'A test checks that a token expires in 24 hours. It passes most days but fails around midnight UTC.',
        question: 'What is the underlying issue?',
        a: 'Clock drift',
        b: 'Release schedule',
        c: 'Unfixed clock',
        d: 'Date boundary',
        e: 'Random failure',
        f: 'Wrong assertion',
        mmr: 400,
        tags: ['Test Reliability', 'Determinism'],
        explanation: 'The test reads the clock at the moment it runs, so its result depends on when it runs, and a 24 hour ' +
            'window crosses a date boundary only near midnight. Handing the test a fixed time makes it give the same ' +
            'answer at any hour. Clock drift and deploy timing are unrelated, and a test that fails on a schedule is ' +
            'not random, so treating it as noise would throw away a real finding.'
    },
    {
        setup: 'A teammate cites one study showing coverage predicts bug detection. Another cites one showing it does not.',
        question: 'What is the state of that evidence?',
        a: 'Settled positive',
        b: 'Settled negative',
        c: 'Genuinely disputed',
        d: 'Methodologically confounded',
        e: 'Largely unstudied',
        f: 'Universally rejected',
        mmr: 400,
        tags: ['Code Coverage', 'Test Quality'],
        explanation: 'Both teammates are reporting real results. Studies using real bugs in large systems have found ' +
            'statistically significant coverage-to-bug-detection correlations, and mutation-based studies have found ' +
            'the correlation weak once suite size is controlled. Whether coverage predicts effectiveness is disputed ' +
            'rather than settled, and both sides are Java-dominated and lean on generated suites. Treating either ' +
            'direction as established, or the area as unstudied, misreads what is actually known.'
    },
    {
        setup: 'Your org runs 40 services owned by different teams. One critical user flow spans six, and nobody owns it.',
        question: 'What does verifying it require?',
        a: 'Existing unit tests',
        b: 'Assigned team',
        c: 'Cross-team contracts',
        d: 'Flow ownership',
        e: 'Service merge',
        f: 'Shared dashboards',
        mmr: 400,
        tags: ['Microservices', 'Test Strategy'],
        explanation: 'Nobody owns the flow, so the work is coordination: contracts between the services so each knows what ' +
            'the others rely on, an environment where the whole flow can be exercised, and a named owner for the flow ' +
            'itself. Consumer-driven contracts are what carry that knowledge across a team boundary. Every team\'s own ' +
            'tests pass while the flow is broken, which is the situation described, so more unit tests cannot see it. ' +
            'Assigning one team to test all six leaves them answerable for code they cannot change, and merging the ' +
            'services is a large architectural change for a testing problem.'
    },
];
exports.default = staffTesterQuestions;
