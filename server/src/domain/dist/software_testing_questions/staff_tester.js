"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffTesterQuestions = [
    {
        question: 'Three teams consume your API. Each uses different parts of it in different ways. You take a consumer-driven contract approach, so you do not write the contract tests yourself. What does each consumer team do instead?',
        a: 'Nothing, since a central architecture team defines contracts for everyone',
        b: 'Write their own end-to-end tests against your staging environment',
        c: 'Publish their own expectations of the API, which your pipeline then verifies against',
        d: 'Each publishes what it actually relies on, and you verify against the union',
        e: 'Wait for your team to publish an API specification and adopt it as-is',
        f: 'Nothing, since a separate QA team writes the contracts independently of both sides',
        mmr: 400,
        tags: ['Contract Testing', 'Test Strategy'],
        explanation: 'In a consumer-driven approach each consumer publishes what it actually uses, and your pipeline verifies your ' +
            'service against every published expectation, so you learn which team you would break before you deploy. A ' +
            'central architecture team or a separate QA team writing the contracts defeats the point, since a contract ' +
            'has to come from real usage. Consumers writing end-to-end tests against your staging environment, or ' +
            'adopting a specification you hand down, both put the knowledge on the wrong side.'
    },
    {
        question: 'You have thousands of tests. Dozens of them fail at random on any given day. Your budget covers a proper fix for ten this quarter. How do you pick the ten?',
        a: 'Take the ten that fail most often, since frequency is the best proxy for cost',
        b: 'Provision faster build machines first, since random failures are an infrastructure problem',
        c: 'Group them by which tests fail together, since ten shared causes beat ten tests',
        d: 'Rerun the suspects enough times to rank them, then work down the list',
        e: 'Delete or permanently quarantine anything that has ever failed at random',
        f: 'Raise the retry count until the pipeline stops going red, then revisit next quarter',
        mmr: 400,
        tags: ['Flaky Tests', 'Test Reliability'],
        explanation: 'Flaky failures cluster rather than occurring independently: in one study of Java projects roughly three ' +
            'quarters of flaky tests belonged to a group sharing a root cause, so ten causes fix far more than ten tests. ' +
            'Failure frequency ranks symptoms. Reruns are an expensive way to measure this, since reaching high ' +
            'confidence that a test is not flaky took around a hundred and seventy runs on average. Deleting anything ' +
            'that ever failed at random throws away real coverage, and more retries only hide the signal.'
    },
    {
        question: 'Your pipeline is the automated build and test run on every change. It fails often enough that people have stopped reading it. You have not yet spent a penny on fixing tests. What do you need to know first?',
        a: 'How much more build hardware it would take for the failures to stop',
        b: 'Which teams own the most failing tests, so the work can be assigned',
        c: 'What the failures actually are, since most are not defects in the code under test',
        d: 'Rerun everything once; whatever passes the second time was never a defect',
        e: 'Nothing to find out, since a failing pipeline means something is broken',
        f: 'Which tests are noisiest, so they can be switched off and the signal restored',
        mmr: 400,
        tags: ['CI', 'Test Signal'],
        explanation: 'Most of what is red is not a defect in the code under test: across a large set of projects a substantial ' +
            'share of failures were flaky, and a quarter of the rest came from tests that were broken or obsolete. Until ' +
            'you know that split you cannot know what to buy. More hardware assumes a cause you have not established, ' +
            'assigning by owner distributes work of unknown value, and switching off the noisiest tests destroys the ' +
            'evidence.'
    },
    {
        question: 'In a race condition the result depends on which operation lands first. A test passes reliably on your laptop. The same logic runs across three services in production. There it hits a race condition once every few hundred requests. What makes this categorically harder than a single-process bug?',
        a: 'It isn\'t harder, since distributed bugs are just regular bugs at a larger scale',
        b: 'The laptop environment is simply misconfigured compared to production',
        c: 'Partial failures and message timing between machines are hard to reproduce',
        d: 'You cannot pin down the interleaving that triggered it from one machine',
        e: 'This only happens because the services use different programming languages',
        f: 'Distributed systems are inherently faster, which is masking the real bug',
        mmr: 400,
        tags: ['Distributed Systems', 'Test Strategy'],
        explanation: 'On one machine you can capture the whole state and replay it. Across services the failure depends on the ' +
            'timing of messages and on parts of the system failing while the rest carries on, and none of that is under ' +
            'your control from any single point, so the trigger cannot be reproduced on demand. The languages are ' +
            'irrelevant, the laptop is not misconfigured, and this is a different class of problem rather than the same ' +
            'one at a larger scale.'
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
        tags: ['CI', 'Test Strategy'],
        explanation: 'Splitting the suite across machines and running only the tests a change can affect are independent ' +
            'techniques that combine: one cuts wall-clock time, the other cuts the work itself, and selection is what ' +
            'makes a change touching a handful of files cheap. Faster machines buy a constant factor and nothing more. ' +
            'Deleting tests and running weekly both shorten feedback by removing coverage, which is what the question ' +
            'rules out.'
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
        tags: ['Feature Flags', 'Test Strategy'],
        explanation: 'Each flag doubles the number of paths through the code, and this fault lives in a combination rather than in ' +
            'either setting alone, which is why testing each flag by itself missed it. Techniques that deliberately cover ' +
            'every pair of settings find these faults in industrial systems at a fraction of the cost of testing all ' +
            'combinations. The flag system is working as designed, dropping flags gives up what they are for, and testing ' +
            'only the default state guarantees more bugs like this one.'
    },
    {
        question: 'You have 5,000 tests. Leadership wants to know which of them earn their keep. Nobody can answer without digging through build logs by hand. What is missing?',
        a: 'A bigger QA team to manually track every test\'s history',
        b: 'Nothing, since this level of visibility isn\'t realistic at this scale',
        c: 'Recorded data on how each test has behaved over time',
        d: 'Per-test history, so the question stops being answered from memory',
        e: 'A linter rule that scores each test\'s code quality',
        f: 'Rewriting all 5,000 tests from scratch to start clean',
        mmr: 400,
        tags: ['Test Observability', 'Test Strategy'],
        explanation: 'The question cannot be answered because nothing records how each test has behaved over time. Once that ' +
            'history exists it carries most of the signal: prioritisation driven by failure history alone frequently ' +
            'matches far more complicated models. A larger team reading logs by hand does not scale, a linter scores the ' +
            'code rather than the behaviour, and rewriting all 5,000 discards the history you need.'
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
        tags: ['Test Reliability', 'Determinism'],
        explanation: 'The test reads the clock at the moment it runs, so its result depends on when it runs, and a 24 hour window ' +
            'crosses a date boundary only near midnight. Handing the test a fixed time makes it give the same answer at ' +
            'any hour. Clock drift and deploy timing are unrelated, and a test that fails on a schedule is not random, so ' +
            'deleting it would throw away a real finding.'
    },
    {
        question: 'A canary release sends a change to a small slice of traffic first. Synthetic monitoring fires scripted requests at the live system on a schedule. Your team wants to test in production with both. What are you accepting in exchange?',
        a: 'Nothing, since production testing carries zero risk if done correctly',
        b: 'Full replacement of pre-production testing, which is no longer needed',
        c: 'Real-user exposure to unverified changes, for signal earlier stages miss',
        d: 'Real traffic meets unproven code, so rollback has to be fast',
        e: 'Higher cloud costs, which is the main trade-off involved',
        f: 'Slower deploys, since production tests take longer to complete',
        mmr: 400,
        tags: ['Production Testing', 'Test Strategy'],
        explanation: 'Both techniques draw their signal from real infrastructure and real traffic, which is exactly what a ' +
            'pre-production environment cannot reproduce, and the price is that some real users meet a change before it ' +
            'is proven. That is a trade worth making deliberately, with a fast rollback behind it. It is not risk-free, ' +
            'it does not replace earlier testing, and cost and deploy speed are minor next to user exposure.'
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
        tags: ['Microservices', 'Test Strategy'],
        explanation: 'Nobody owns the flow, so the work is coordination: contracts between the services so each knows what the ' +
            'others rely on, an environment where the whole flow can be exercised, and a named owner for the flow itself. ' +
            'Every team\'s own tests pass while the flow is broken, which is the situation described. Assigning one team ' +
            'to test all six leaves them answerable for code they cannot change, merging the services is a large ' +
            'architectural change for a testing problem, and unit tests cannot see across a service boundary.'
    },
];
exports.default = staffTesterQuestions;
