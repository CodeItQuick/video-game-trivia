"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffTesterQuestions = [
    {
        question: 'Three different teams consume your API, each using different parts of it in different ways. In a consumer-driven contract approach, rather than you writing the contract tests yourself, what does each consumer team do?',
        a: 'Nothing, since a central architecture team defines contracts for everyone',
        b: 'Write their own end-to-end tests against your staging environment',
        c: 'Publish their own expectations of the API, which your pipeline then verifies against',
        d: 'Each publishes what it actually relies on, and you verify against the union',
        e: 'Wait for your team to publish an API specification and adopt it as-is',
        f: 'Nothing, since a separate QA team writes the contracts independently of both sides',
        mmr: 400,
        tags: ['Contract Testing', 'Test Strategy']
    },
    {
        question: 'Thousands of tests, dozens of them failing at random on any given day, and enough budget to properly fix ten this quarter. How do you pick the ten?',
        a: 'Take the ten that fail most often, since frequency is the best proxy for cost',
        b: 'Provision faster build machines first, since random failures are an infrastructure problem',
        c: 'Group them by which tests fail together, since ten shared causes beat ten tests',
        d: 'Rerun the suspects enough times to rank them, then work down the list',
        e: 'Delete or permanently quarantine anything that has ever failed at random',
        f: 'Raise the retry count until the pipeline stops going red, then revisit next quarter',
        mmr: 400,
        tags: ['Flaky Tests', 'Test Reliability']
    },
    {
        question: 'Your pipeline, the automated build and test run on every change, fails often enough that people have stopped reading it. Before spending a penny on fixing tests, what do you need to know?',
        a: 'How much more build hardware it would take for the failures to stop',
        b: 'Which teams own the most failing tests, so the work can be assigned',
        c: 'What the failures actually are, since most are not defects in the code under test',
        d: 'Rerun everything once; whatever passes the second time was never a defect',
        e: 'Nothing to find out, since a failing pipeline means something is broken',
        f: 'Which tests are noisiest, so they can be switched off and the signal restored',
        mmr: 400,
        tags: ['CI', 'Test Signal']
    },
    {
        question: 'A test passes reliably on your laptop, but the same logic deployed across three services hits a race condition, where the result depends on which operation lands first, once every few hundred requests in production. What makes this categorically harder than a single-process bug?',
        a: 'It isn\'t harder, since distributed bugs are just regular bugs at a larger scale',
        b: 'The laptop environment is simply misconfigured compared to production',
        c: 'Partial failures and message timing between machines are hard to reproduce',
        d: 'You cannot pin down the interleaving that triggered it from one machine',
        e: 'This only happens because the services use different programming languages',
        f: 'Distributed systems are inherently faster, which is masking the real bug',
        mmr: 400,
        tags: ['Distributed Systems', 'Test Strategy']
    },
    {
        question: 'Your test suite now takes 45 minutes and keeps growing, but most changes only touch a handful of files. What combination of techniques would meaningfully speed up feedback without cutting coverage?',
        a: 'Just buying faster build machines and keeping everything else the same',
        b: 'Deleting the oldest tests to keep the suite size down',
        c: 'Splitting the suite across machines, plus running only tests the change affects',
        d: 'Shard the suite across workers, which cuts wall-clock time immediately',
        e: 'Running the full suite once a week instead of on every change',
        f: 'Switching to a compiled language for faster test execution',
        mmr: 400,
        tags: ['CI', 'Test Strategy']
    },
    {
        question: 'Feature flags are switches that turn code paths on or off without a deploy. A bug only reproduces when flag A is on and flag B is off, a combination nobody had tested. What does that reveal about testing under flags?',
        a: 'Feature flags shouldn\'t be used at all, since they add this risk',
        b: 'The bug is actually in the flagging system, not the feature code',
        c: 'Flag states and their combinations are real code paths that need coverage',
        d: 'Each flag doubles the paths, so the combinations need deliberate triage',
        e: 'Only the default flag state ever needs to be tested',
        f: 'This is a one-off fluke unlikely to happen with other flags',
        mmr: 400,
        tags: ['Feature Flags', 'Test Strategy']
    },
    {
        question: 'Leadership asks which of your 5,000 tests are worth fixing versus deleting, and nobody can answer without manually digging through build logs. What\'s missing?',
        a: 'A bigger QA team to manually track every test\'s history',
        b: 'Nothing, since this level of visibility isn\'t realistic at this scale',
        c: 'Recorded data on how each test has behaved over time',
        d: 'Per-test history, so the question stops being answered from memory',
        e: 'A linter rule that scores each test\'s code quality',
        f: 'Rewriting all 5,000 tests from scratch to start clean',
        mmr: 400,
        tags: ['Test Observability', 'Test Strategy']
    },
    {
        question: 'A test that checks "expires in 24 hours" passes most days but fails right around midnight UTC. What\'s the underlying issue?',
        a: 'The server\'s clock is drifting and needs to be resynced',
        b: 'Midnight UTC deploys are known to be unstable in general',
        c: 'The test reads the real clock instead of a fixed time',
        d: 'A date boundary crossed only at certain hours',
        e: 'This is unrelated to time, and is a coincidental random failure',
        f: 'The test is simply wrong and should be deleted',
        mmr: 400,
        tags: ['Test Reliability', 'Determinism']
    },
    {
        question: 'Your team wants to test in production using canaries, releasing a change to a small slice of traffic first, and synthetic monitoring, scripted requests fired at the live system on a schedule. What are you accepting in exchange?',
        a: 'Nothing, since production testing carries zero risk if done correctly',
        b: 'Full replacement of pre-production testing, which is no longer needed',
        c: 'Real-user exposure to unverified changes, for signal earlier stages miss',
        d: 'Real traffic meets unproven code, so rollback has to be fast',
        e: 'Higher cloud costs, which is the main trade-off involved',
        f: 'Slower deploys, since production tests take longer to complete',
        mmr: 400,
        tags: ['Production Testing', 'Test Strategy']
    },
    {
        question: 'Your org has 40 services owned by different teams, and a critical user flow spans six of them. No single team owns the whole flow. What does verifying it end to end actually require?',
        a: 'Nothing special, since each team\'s own tests are sufficient in aggregate',
        b: 'One team should be assigned to own and test the entire flow',
        c: 'Coordinating contract tests, shared environments, and clear ownership across team boundaries',
        d: 'Somebody has to own the flow itself, not just the services under it',
        e: 'Merging all six services into a single deployable would fix this',
        f: 'This flow doesn\'t need end-to-end verification if each service is unit tested',
        mmr: 400,
        tags: ['Microservices', 'Test Strategy']
    },
];
exports.default = staffTesterQuestions;
