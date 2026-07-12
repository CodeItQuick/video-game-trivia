"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffTesterQuestions = [
    {
        question: 'In consumer-driven contract testing (e.g., Pact-style), who defines the contract that a provider service must satisfy?',
        a: 'The provider team, based solely on their own internal API design',
        b: 'A central architecture team that owns all contracts across the organization',
        c: 'Each consumer team, based on what they actually use from the provider, publishes expectations that the provider verifies against in its own pipeline — decentralizing contract ownership to match real usage rather than assumed usage',
        d: 'The consumers define what they expect from the API, and the provider verifies its implementation against those consumer-driven expectations',
        e: 'Contracts are generated automatically from the provider\'s OpenAPI spec with no consumer input',
        f: 'The QA team writes contracts independently of both the consumer and provider engineering teams',
        mmr: 400,
        tags: ['Contract Testing', 'Test Strategy']
    },
    {
        question: 'When a test suite has many intermittently flaky tests, what is the most effective systematic approach to root-causing them at scale?',
        a: 'Immediately delete any test that fails more than once',
        b: 'Increase the retry count on every test until it always passes',
        c: 'Track failure patterns and correlate them with factors such as timing, shared resources, or specific CI runners, quarantining flaky tests while investigating root causes rather than masking failures with blanket retries',
        d: 'Collect data on which tests fail intermittently and under what conditions, then quarantine and investigate them rather than just retrying blindly',
        e: 'Disable parallel test execution entirely across the whole organization',
        f: 'Rewrite the entire test suite in a different testing framework',
        mmr: 400,
        tags: ['Flaky Tests', 'Test Reliability']
    },
    {
        question: 'What is the purpose of canary testing/deployment in a production testing strategy?',
        a: 'To run the full test suite against a staging environment before every deploy',
        b: 'To test only the parts of the system covered by unit tests',
        c: 'To release a change to a small subset of real production traffic first, observing real-world behaviour and key metrics before rolling out to the full user base, limiting blast radius if something is wrong',
        d: 'To roll a change out to a small percentage of production traffic first and monitor it before a full rollout',
        e: 'To simulate production load entirely within a local development environment',
        f: 'To replace the need for automated tests with manual QA sign-off',
        mmr: 400,
        tags: ['Production Testing', 'Deployment Strategy']
    },
    {
        question: 'What is a key challenge specific to testing distributed systems that doesn\'t apply to testing a single-process application?',
        a: 'Distributed systems cannot be unit tested at all',
        b: 'Distributed systems only need end-to-end tests since components can\'t be isolated',
        c: 'Partial failures, network partitions, message reordering, and clock skew between nodes create emergent behaviours and race conditions that are difficult to reproduce deterministically, requiring techniques like fault injection or chaos experiments',
        d: 'Failures can happen independently in different nodes (partial failures, network issues, timing), which is hard to reproduce deterministically and often requires fault-injection techniques',
        e: 'Distributed systems always run faster than monolithic ones, so performance testing is unnecessary',
        f: 'Distributed systems require a single shared database, eliminating the need for integration tests',
        mmr: 400,
        tags: ['Distributed Systems', 'Test Strategy']
    },
    {
        question: 'As an organization\'s test suite grows very large, which combination of techniques is commonly used to keep CI feedback loops fast?',
        a: 'Running every test serially on a single powerful machine',
        b: 'Removing all integration tests and relying solely on unit tests',
        c: 'Sharding tests across many parallel workers, running only impacted tests based on changed files where safe, and quarantining known-flaky tests so they don\'t block unrelated changes',
        d: 'Splitting the suite across multiple parallel CI workers and isolating known-flaky tests so they don\'t block the rest of the pipeline',
        e: 'Reducing test coverage requirements as the codebase grows',
        f: 'Running the full suite only once per week regardless of how many changes have merged',
        mmr: 400,
        tags: ['CI', 'Test Strategy']
    },
    {
        question: 'What is a key testing consideration introduced by feature flags?',
        a: 'Feature flags eliminate the need to test the flagged code path at all',
        b: 'Feature flags only affect the frontend, so backend tests are unaffected',
        c: 'Both the enabled and disabled states of a flag (and combinations with other flags) can represent distinct code paths in production, so a robust strategy must test relevant flag-state combinations rather than assuming only one configuration ships',
        d: 'Tests need to account for both the on and off states of a flag, since both may be live in production at the same time',
        e: 'Feature flags should always be tested manually since they change dynamically',
        f: 'Feature flags remove the need for integration testing once a flag is fully rolled out',
        mmr: 400,
        tags: ['Feature Flags', 'Test Strategy']
    },
    {
        question: 'What does "test observability" refer to in the context of a large, mature test suite?',
        a: 'Making sure test code follows the same linting rules as production code',
        b: 'The practice of only testing observable (public) methods, not private ones',
        c: 'Collecting and analyzing data about test runs over time — flakiness rates, duration trends, failure clustering — to make data-driven decisions about which tests to fix, quarantine, or retire',
        d: 'Tracking metrics about test runs over time, like flakiness and duration, to guide where to invest in fixing or removing tests',
        e: 'Using observability tools (tracing/metrics) exclusively in production, never in test environments',
        f: 'A synonym for code coverage reporting',
        mmr: 400,
        tags: ['Test Observability', 'Test Strategy']
    },
    {
        question: 'Why is controlling sources of nondeterminism (like system time or random number generation) important for building deterministic test environments?',
        a: 'Nondeterminism only affects performance benchmarks, not correctness',
        b: 'It is required by most testing frameworks as a hard technical constraint',
        c: 'Uncontrolled nondeterminism means a test\'s outcome can vary between runs even with no code changes, making failures hard to reproduce and undermining confidence that a red test actually indicates a real bug',
        d: 'If time or randomness isn\'t controlled in tests, results can vary between runs, making it hard to tell whether a failure is a real bug or environmental noise',
        e: 'Deterministic environments are only necessary for load testing, not functional testing',
        f: 'Random number generation cannot be mocked or seeded in any modern testing framework',
        mmr: 400,
        tags: ['Test Reliability', 'Determinism']
    },
    {
        question: 'What is a key trade-off organizations accept when adopting "testing in production" techniques (canarying, dark launches, synthetic monitoring)?',
        a: 'It completely replaces the need for any pre-production testing',
        b: 'It guarantees zero risk to real users since production tests are read-only by definition',
        c: 'It trades some exposure of real users/traffic to unverified changes in exchange for catching issues that are difficult or impossible to reproduce in any pre-production environment, requiring strong rollback and blast-radius controls',
        d: 'It accepts limited risk to real traffic in exchange for catching issues that pre-production environments can\'t realistically reproduce',
        e: 'It is only viable for companies with fewer than 1,000 users',
        f: 'It eliminates the need for monitoring and alerting since tests themselves catch every issue',
        mmr: 400,
        tags: ['Production Testing', 'Test Strategy']
    },
    {
        question: 'When designing a test strategy across a microservices organization, what is a central challenge that doesn\'t exist in a single monolith?',
        a: 'Individual services no longer need unit tests since they are small',
        b: 'There is no need for integration tests because each service is independently deployable',
        c: 'Verifying correctness across service boundaries without owning a single deployable artifact requires coordinating contract tests, shared test environments or virtualization of dependencies, and clear ownership boundaries for cross-cutting failure scenarios',
        d: 'Ensuring services agree on how they interact requires strategies like contract testing or shared staging environments, since no single team owns the full end-to-end flow',
        e: 'Microservices architectures make end-to-end tests unnecessary by design',
        f: 'Every service must share the exact same test framework and language to be testable',
        mmr: 400,
        tags: ['Microservices', 'Test Strategy']
    },
];
exports.default = staffTesterQuestions;
