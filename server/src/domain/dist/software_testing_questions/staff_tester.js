"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffTesterQuestions = [
    {
        question: 'Three different teams consume your API, each using different subsets of it in different ways. Instead of you writing the contract tests yourself, what does a consumer-driven approach have each consumer team do?',
        a: 'Nothing — a central architecture team defines contracts for everyone',
        b: 'Write their own end-to-end tests against your staging environment',
        c: 'Publish their own expectations of the API, which your pipeline then verifies against',
        d: 'Each publishes what it actually relies on, and you verify against the union',
        e: 'Wait for your team to publish an OpenAPI spec and adopt it as-is',
        f: 'Nothing — QA writes the contracts independently of both sides',
        mmr: 400,
        tags: ['Contract Testing', 'Test Strategy']
    },
    {
        question: 'Thousands of tests, dozens flaking on any given day, and enough budget to properly fix ten of them this quarter. How do you pick the ten?',
        a: 'Take the ten that fail most often, since frequency is the best proxy for cost',
        b: 'Provision faster CI runners first — flakiness is an infrastructure problem',
        c: 'Group them by which ones fail together — flaky tests cluster, so ten shared causes beat ten tests',
        d: 'Rerun the suspects enough times to rank them, then work down the list',
        e: 'Delete or permanently quarantine anything that has ever flaked',
        f: 'Raise the retry count until the pipeline stops going red, then revisit next quarter',
        mmr: 400,
        tags: ['Flaky Tests', 'Test Reliability']
    },
    {
        question: 'Your pipeline goes red often enough that people have stopped reading it. Before spending a penny on fixing tests, what do you need to know?',
        a: 'How much more CI hardware it would take for the failures to stop',
        b: 'Which teams own the most failing tests, so the work can be assigned',
        c: 'What the red actually is — most failures are not defects in the code under test',
        d: 'Rerun everything once; whatever passes the second time was never a defect',
        e: 'Nothing to find out — a red pipeline means something is broken',
        f: 'Which tests are noisiest, so they can be switched off and the signal restored',
        mmr: 400,
        tags: ['CI', 'Test Signal']
    },
    {
        question: 'A test passes reliably on your laptop, but the same logic deployed across three services produces a race condition once every few hundred requests in production. What makes this categorically harder than a single-process bug?',
        a: 'It isn\'t harder — distributed bugs are just regular bugs at a larger scale',
        b: 'The laptop environment is simply misconfigured compared to production',
        c: 'Partial failures and message timing between independent nodes are hard to reproduce deterministically',
        d: 'You cannot pin down the interleaving that triggered it from one machine',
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
        d: 'Shard the suite across workers, which cuts wall-clock time immediately',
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
        d: 'Each flag doubles the paths, so the combinations need deliberate triage',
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
        c: 'The test depends on real system time instead of a fixed clock',
        d: 'A date boundary crossed only at certain hours',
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
        d: 'Real traffic meets unproven code, so rollback has to be fast',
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
        d: 'Somebody has to own the flow itself, not just the services under it',
        e: 'Merging all six services into a single deployable would fix this',
        f: 'This flow doesn\'t need end-to-end verification if each service is unit tested',
        mmr: 400,
        tags: ['Microservices', 'Test Strategy']
    },
];
exports.default = staffTesterQuestions;
