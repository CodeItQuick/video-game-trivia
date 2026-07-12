"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffTesterQuestions = [
    {
        question: 'Three different teams consume your API, each using different subsets of it in different ways. Instead of you writing the contract tests yourself, what does a consumer-driven approach have each consumer team do?',
        a: 'Nothing — a central architecture team defines contracts for everyone',
        b: 'Write their own end-to-end tests against your staging environment',
        c: 'Publish their own expectations of the API, which your pipeline then verifies against',
        d: 'Publish their own expectations, though your team still reviews them for reasonableness',
        e: 'Wait for your team to publish an OpenAPI spec and adopt it as-is',
        f: 'Nothing — QA writes the contracts independently of both sides',
        mmr: 400,
        tags: ['Contract Testing', 'Test Strategy']
    },
    {
        question: 'Your org has thousands of tests and dozens flake on any given day. Blanket retries keep the pipeline green, but nobody actually knows why they fail. What should happen instead?',
        a: 'Increase the retry count further until failures stop appearing',
        b: 'Delete any test that has ever flaked, regardless of cause',
        c: 'Track failure patterns by test and runner, then quarantine and investigate causes',
        d: 'Start tracking failure patterns, though quarantining alone buys time without fixing anything',
        e: 'Nothing — retries are an acceptable permanent solution at this scale',
        f: 'Switch the entire org to a different test framework',
        mmr: 400,
        tags: ['Flaky Tests', 'Test Reliability']
    },
    {
        question: 'You\'re about to ship a risky change to a payments service used by millions. What\'s the point of routing it to 1% of production traffic first instead of going straight to 100%?',
        a: 'It\'s required by most cloud providers for payment-related deploys',
        b: 'It makes the deploy itself faster to complete',
        c: 'Limiting blast radius while observing real behaviour before a full rollout',
        d: 'Limiting exposure while watching real metrics, similar to a dark launch',
        e: 'It replaces the need for any pre-production testing entirely',
        f: 'It\'s mainly about spreading server load evenly during the deploy',
        mmr: 400,
        tags: ['Production Testing', 'Deployment Strategy']
    },
    {
        question: 'A test passes reliably on your laptop, but the same logic deployed across three services produces a race condition once every few hundred requests in production. What makes this categorically harder than a single-process bug?',
        a: 'It isn\'t harder — distributed bugs are just regular bugs at a larger scale',
        b: 'The laptop environment is simply misconfigured compared to production',
        c: 'Partial failures and message timing between independent nodes are hard to reproduce deterministically',
        d: 'Timing and partial failures across nodes are hard to reproduce deterministically',
        e: 'This only happens because the services use different programming languages',
        f: 'Distributed systems are inherently faster, which is masking the real bug',
        mmr: 400,
        tags: ['Distributed Systems', 'Test Strategy']
    },
    {
        question: 'Your test suite now takes 45 minutes and keeps growing, but most PRs only touch a handful of files. What combination of techniques would meaningfully speed up feedback without cutting coverage?',
        a: 'Just buying faster CI machines and keeping everything else the same',
        b: 'Deleting the oldest tests to keep the suite size down',
        c: 'Sharding across parallel workers plus running only tests impacted by changed files',
        d: 'Parallel sharding and impacted-test selection, though quarantining flaky tests helps too',
        e: 'Running the full suite only once per week instead of per PR',
        f: 'Switching to a compiled language for faster test execution',
        mmr: 400,
        tags: ['CI', 'Test Strategy']
    },
    {
        question: 'A bug only reproduces when flag A is on and flag B is off — a combination nobody had tested. What does this reveal about testing strategy under feature flags?',
        a: 'Feature flags shouldn\'t be used at all, since they add this risk',
        b: 'The bug is actually in the flagging system, not the feature code',
        c: 'Flag states and their combinations are real code paths needing coverage',
        d: 'Flag combinations need coverage, though testing every combination isn\'t practical',
        e: 'Only the default flag state ever needs to be tested',
        f: 'This is a one-off fluke unlikely to happen with other flags',
        mmr: 400,
        tags: ['Feature Flags', 'Test Strategy']
    },
    {
        question: 'Leadership asks which of your 5,000 tests are worth fixing versus deleting, and nobody can answer without manually digging through CI logs. What\'s missing?',
        a: 'A bigger QA team to manually track every test\'s history',
        b: 'Nothing — this level of visibility isn\'t realistic at this scale',
        c: 'Test observability — tracked data on flakiness and failure patterns over time',
        d: 'Some form of test analytics, though a manual audit could substitute short-term',
        e: 'A linter rule that scores each test\'s code quality',
        f: 'Rewriting all 5,000 tests from scratch to start clean',
        mmr: 400,
        tags: ['Test Observability', 'Test Strategy']
    },
    {
        question: 'A test that checks "expires in 24 hours" passes most days but fails right around midnight UTC. What\'s the underlying issue?',
        a: 'The server\'s clock is drifting and needs to be resynced',
        b: 'Midnight UTC deploys are known to be unstable in general',
        c: 'The test depends on real system time instead of a fixed clock',
        d: 'A time-related nondeterminism issue, though the exact cutoff needs isolating',
        e: 'This is unrelated to time — it\'s a coincidental flaky test',
        f: 'The test is simply wrong and should be deleted',
        mmr: 400,
        tags: ['Test Reliability', 'Determinism']
    },
    {
        question: 'Your team wants to start using canaries and synthetic monitoring in production to catch issues pre-production environments never reproduce. What are you accepting in exchange?',
        a: 'Nothing — production testing carries zero risk if done correctly',
        b: 'Full replacement of pre-production testing, which is no longer needed',
        c: 'Some real-user exposure to unverified changes, for signal pre-prod can\'t give',
        d: 'Limited real-traffic risk, though strong rollback controls are needed',
        e: 'Higher cloud costs, which is the main trade-off involved',
        f: 'Slower deploys, since production tests take longer to complete',
        mmr: 400,
        tags: ['Production Testing', 'Test Strategy']
    },
    {
        question: 'Your org has 40 services owned by different teams, and a critical user flow spans six of them. No single team owns the whole flow. What does verifying it end-to-end actually require?',
        a: 'Nothing special — each team\'s own tests are sufficient in aggregate',
        b: 'One team should be assigned to own and test the entire flow',
        c: 'Coordinating contract tests, shared environments, and clear ownership across team boundaries',
        d: 'Cross-team coordination on contracts, though shared staging can partly cover it',
        e: 'Merging all six services into a single deployable would fix this',
        f: 'This flow doesn\'t need end-to-end verification if each service is unit tested',
        mmr: 400,
        tags: ['Microservices', 'Test Strategy']
    },
];
exports.default = staffTesterQuestions;
