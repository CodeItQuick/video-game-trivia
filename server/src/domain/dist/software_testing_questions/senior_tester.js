"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorTesterQuestions = [
    {
        setup: 'Three other teams depend on your service. You want breaking API changes caught before staging, without running their apps.',
        question: 'What should you reach for?',
        a: 'Stricter review',
        b: 'Full end-to-end',
        c: 'Contract testing',
        e: 'API versioning',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Contract Testing'],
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
        e: 'Missing coverage',
        mmr: 350,
        tags: ['Strategy & Levels', 'Testing Pyramid'],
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
        e: 'Higher threshold',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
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
        e: 'Far more',
        mmr: 350,
        tags: ['Strategy & Levels', 'Exploratory Testing'],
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
        e: 'Silent timeout',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Async Testing'],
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
        e: 'Tool support',
        mmr: 350,
        tags: ['Strategy & Levels', 'TDD'],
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
        e: 'Longer timeouts',
        mmr: 350,
        tags: ['Test Doubles & Isolation', 'Test Data'],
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
        e: 'Automatic retries',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Parallel Execution'],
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
        e: 'Sharp drop',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Test Generation'],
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
        e: 'Rare branches',
        mmr: 350,
        tags: ['Strategy & Levels', 'Performance Testing'],
        explanation: 'Two hundred simultaneous users is a question about behaviour under demand: contention for connections, ' +
            'locks, memory and threads, none of which a test running on its own will ever meet. Every functional test ' +
            'in the suite exercises one request at a time, so more of them examines the same thing again. Edge inputs, ' +
            'error paths and rare branches are all real gaps, but none of them is what 200 concurrent users found.'
    },
    {
        setup: 'Your tool reports two hundred test smells. You read thirty of them by hand to check the tool.',
        question: 'How many of the reports are wrong?',
        a: 'Under one tenth',
        b: 'About one third',
        c: 'Over two thirds',
        e: 'About one half',
        mmr: 350,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Smell detection is unreliable. Heuristic tools misclassify over 70% of the instances they report, and ' +
            'machine-learned detectors do not exceed an average F-measure of about 51%. A smell report is a prompt to ' +
            'look rather than a finding, which is also why studies built on those tools carry the same uncertainty.'
    },
    {
        setup: 'You inherit a suite where most test classes carry at least one smell. A teammate says the tests still read fine.',
        question: 'What do the smells measurably cost?',
        a: 'Runtime performance',
        b: 'Assertion strength',
        c: 'Code comprehension',
        e: 'Coverage accuracy',
        mmr: 350,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Around 86% of JUnit test classes carry at least one smell, and their presence substantially degrades ' +
            'comprehension of both the test code and the production code it exercises. Comprehension is what was ' +
            'measured. Smells change neither how fast the suite runs nor what the coverage tool reports.'
    },
    {
        setup: 'You want to catch test smells before they settle in, and you have one place to spend review effort.',
        question: 'When are smells introduced?',
        a: 'During refactoring',
        b: 'During bug fixes',
        c: 'At first commit',
        e: 'During review',
        mmr: 350,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Test smells are usually there in the commit that first adds the test, and they survive a long time ' +
            'afterwards. Most removals are a by-product of other maintenance rather than deliberate refactoring, so ' +
            'waiting for a cleanup pass leaves them in place. The review of the original commit is the cheap moment.'
    },
    {
        setup: 'A fault in your system appears only when two settings are combined. Failures of that kind are rare.',
        question: 'Which technique finds them cheaply?',
        a: 'Random testing',
        b: 'Load testing',
        c: 'Combinatorial testing',
        e: 'Snapshot testing',
        mmr: 350,
        tags: ['Test Design & Structure', 'Pairwise Testing'],
        explanation: 'Combinatorial testing covers every pair, and then every triple, of the settings rather than every ' +
            'combination of them. It detects real multi-factor faults in industrial systems and beats random testing ' +
            'exactly where failure rates are low, because random sampling rarely lands on a rare pair.'
    },
    {
        setup: 'You measure how many random test cases it takes to match boundary value analysis on the same faults.',
        question: 'Roughly how many are needed?',
        a: 'About eight',
        b: 'About fifty',
        c: 'About fifty thousand',
        e: 'About five hundred',
        mmr: 350,
        tags: ['Test Design & Structure', 'Edge Cases'],
        explanation: 'Per test case, boundary inputs find faults at a far higher rate than the alternatives. Random testing ' +
            'needed roughly eight cases to match splitting the range into equivalence groups, and roughly fifty ' +
            'thousand to match boundary value analysis. The gap between the two techniques is four orders of ' +
            'magnitude.'
    },
    {
        setup: 'You survey Apache Java projects to see how many of them use a mocking framework.',
        question: 'What share of them do?',
        a: 'About one quarter',
        b: 'About one half',
        c: 'About two thirds',
        e: 'About one tenth',
        mmr: 350,
        tags: ['Test Doubles & Isolation', 'Mocking'],
        explanation: 'Roughly two thirds of Apache Java projects use a mocking framework, against about a quarter of ' +
            'open-source projects with tests generally. Even inside those projects only a subset of any class\'s ' +
            'dependencies is ever replaced, so a framework being present says little about how much is mocked.'
    },
    {
        setup: 'You rename a method that three mocked collaborators expose. The behaviour does not change.',
        question: 'What has to change too?',
        a: 'The production callers',
        b: 'The coverage report',
        c: 'The mocking tests',
        e: 'The build script',
        mmr: 350,
        tags: ['Test Doubles & Isolation', 'Coupling to Implementation'],
        explanation: 'A mock records the shape of the call between the production code and its collaborator, so the test ' +
            'depends on that shape and must be edited whenever it moves. That coupling lasts for the life of the test, ' +
            'because mocks introduced with a test are kept. Nothing about the behaviour, the coverage or the build has ' +
            'moved.'
    },
    {
        setup: 'A domain class is painful to construct inside a test. Your team proposes mocking it.',
        question: 'What does measured practice leave you with?',
        a: 'A mocked class',
        b: 'A skipped test',
        c: 'A simpler constructor',
        e: 'A deleted class',
        mmr: 350,
        tags: ['Test Doubles & Isolation', 'Test Doubles'],
        explanation: 'Developers mock by architectural role. Infrastructure and external services are replaced, and classes ' +
            'holding a domain concept are deliberately left real, because replacing one removes the behaviour under ' +
            'test. A domain class that is hard to build is a design signal, so the awkward construction is the thing to ' +
            'fix.'
    },
    {
        setup: 'A reviewer opens a pull request full of hand-written stand-in objects.',
        question: 'What deserves the closest reading?',
        a: 'The assertions',
        b: 'The test names',
        c: 'The stand-ins',
        e: 'The imports',
        mmr: 350,
        tags: ['Test Doubles & Isolation', 'Test Doubles'],
        explanation: 'A test double is code, and studies of double usage report doubles introducing both smells and outright ' +
            'mistakes into test code. A wrong double makes every test that uses it pass for the wrong reason, so it ' +
            'costs more than a weak assertion. Nothing else in the diff can fail so quietly.'
    },
    {
        setup: 'Your Python suite and your Java suite are both flaky, and the causes are not the same.',
        question: 'What dominates in Python?',
        a: 'Async waits',
        b: 'Concurrency',
        c: 'Order dependency',
        e: 'Network timeouts',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Order Dependency'],
        explanation: 'The dominant cause of flakiness differs by language. Order dependency dominates in Python, while ' +
            'concurrency and async wait dominate in Java and JavaScript. Language is a proxy for what is built in it ' +
            'and for the test frameworks used, so the ranking travels with the ecosystem rather than with the ' +
            'developers.'
    },
    {
        setup: 'You rank the tests in your suite by average execution time and look at the flakiest ones.',
        question: 'What does that ranking predict?',
        a: 'Nothing measurable',
        b: 'Coverage gaps',
        c: 'Flakiness rate',
        e: 'Defect density',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'Average execution time is the test characteristic most strongly correlated with flakiness rate, and ' +
            'splitting long-running tests is an effective mitigation. Infrastructure load was measured in the same ' +
            'study and was not correlated. The result comes from one product on one infrastructure, so the null result ' +
            'may hold only at that capacity.'
    },
    {
        setup: 'You have twenty flaky tests and time to investigate four root causes.',
        question: 'How much of the problem can that cover?',
        a: 'About one tenth',
        b: 'About one quarter',
        c: 'About three quarters',
        e: 'About one half',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Flaky failures cluster rather than occurring independently. Roughly 75% of flaky tests belong to a ' +
            'group sharing a root cause, so fixing causes is far cheaper than fixing tests one at a time. The clusters ' +
            'are found statistically and the shared cause is inferred from stack traces, so a cluster is a strong lead ' +
            'rather than a proof.'
    },
    {
        setup: 'You categorise a year of flaky failures across four language ecosystems.',
        question: 'How many causes explain most of them?',
        a: 'One cause',
        b: 'A dozen causes',
        c: 'A few causes',
        e: 'Two hundred causes',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Flakiness is pervasive across ecosystems and is dominated by a small number of root causes: async wait ' +
            'and concurrency, test order dependency, and test infrastructure. The samples are mined from issues and ' +
            'commits, so the proportions reflect what developers recorded, but the short list itself is consistent ' +
            'everywhere.'
    },
    {
        setup: 'You add assertions to tests that already ran the code. The coverage number does not move.',
        question: 'What does move?',
        a: 'Coverage rises',
        b: 'Nothing changes',
        c: 'Fault detection rises',
        e: 'Mutation score falls',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Coverage counts lines executed, not lines checked. Even in mature suites a mean of 34 percentage ' +
            'points of covered code is observed by no oracle, and that gap correlates strongly and negatively with ' +
            'fault detection. Adding the missing checks is invisible to the coverage tool and is exactly what improves ' +
            'detection.'
    },
    {
        setup: 'Your team raises coverage from 85% to 95% and measures the defects that still escape.',
        question: 'What does the evidence predict?',
        a: 'No change',
        b: 'A small rise',
        c: 'A sharp rise',
        e: 'A sharp fall',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'The relationship between coverage and fault detection is non-linear and concentrated at the top of the ' +
            'range, so detection rises sharply only as coverage approaches very high levels. The same ten points added ' +
            'in the middle of the range buy little. That is why coverage works as a map of gaps and fails as a ' +
            'target.'
    },
    {
        setup: 'Two teams compare their mutation scores to decide which suite is the stronger one.',
        question: 'What makes that comparison unsafe?',
        a: 'Different languages',
        b: 'Different suites',
        c: 'Different operators',
        e: 'Different coverage',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutation score is not a stable measure across tools. The same suite and the same program yield very ' +
            'different scores depending on which mutation operators generated the mutants, and the operator set is ' +
            'chosen by whoever runs the tool. A score is comparable to itself over time and not across teams.'
    },
    {
        setup: 'A prioritisation technique that won in one published study loses in the next one.',
        question: 'What decides which one wins?',
        a: 'The language',
        b: 'The team size',
        c: 'The time budget',
        e: 'The tool vendor',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Prioritisation'],
        explanation: 'Prioritisation is governed by the constraints it runs under. The time budget, the faultiness level and ' +
            'the test granularity decide which technique wins, and static techniques do better than expected once the ' +
            'metric is time-aware. A result quoted without its budget says very little about your pipeline.'
    },
    {
        setup: 'Your suite runs in parallel across many machines, and you must pick a prioritisation technique for it.',
        question: 'Which kind performs best there?',
        a: 'Coverage-aware',
        b: 'History-aware',
        c: 'Cost-aware',
        e: 'Name-ordered',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Parallel Execution'],
        explanation: 'Parallelising execution and prioritising tests are orthogonal optimisations that combine rather than ' +
            'replace each other. Under parallel execution, cost-aware prioritisation, which weighs a test\'s runtime ' +
            'against its chance of failing, outperforms the other techniques measured beside it.'
    },
    {
        setup: 'Regression test selection needs per-test execution traces. Your calls cross six services.',
        question: 'Where do those traces stop?',
        a: 'The database',
        b: 'The test runner',
        c: 'The process boundary',
        e: 'The load balancer',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'End-to-end regression test selection does not transfer to microservice systems, because the execution ' +
            'traces those techniques depend on are confined to a single process. A call leaving the process leaves the ' +
            'trace, so the tool cannot tell which tests a change can affect and selects unsafely.'
    },
    {
        setup: 'Developers were asked which technique finds the most defects, and were then measured using it.',
        question: 'How did belief compare with measurement?',
        a: 'They matched',
        b: 'Belief was pessimistic',
        c: 'They diverged',
        e: 'Measurement failed',
        mmr: 350,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Developers\' perceptions of which testing technique is most effective do not match the measured ' +
            'effectiveness, and the mismatch is costly in quality terms. The perceptions were measured in subjects with ' +
            'no prior experience of the techniques, so this is about untested belief rather than about experts being ' +
            'wrong.'
    },
];
exports.default = seniorTesterQuestions;
