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
        tags: ['Test Isolation', 'Test Data'],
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
        tags: ['Test Isolation', 'Mocking'],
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
        tags: ['Test Isolation', 'Coupling to Implementation'],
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
        tags: ['Test Isolation', 'Test Doubles'],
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
        tags: ['Test Isolation', 'Test Doubles'],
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
        tags: ['Test Isolation', 'Order Dependency'],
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
    {
        setup: 'You expect the classes your tool calls hard to test to also carry more smells and more tests.',
        question: 'What did the data on hard-to-test classes show?',
        a: 'Both correlations',
        b: 'Only the smells',
        c: 'Neither correlation',
        e: 'Only the count',
        mmr: 350,
        tags: ['Test Design & Structure', 'Testability'],
        explanation: 'Testability smells did not correlate with test smells at class granularity, nor with test suite size, ' +
            'and no causal relationship with reported bugs was found. The measurement spanned 1,115 Java repositories ' +
            'and 46 million lines, so the absence is well powered rather than a null from a small sample.'
    },
    {
        setup: 'Faults clustered in a tenth of your modules last release. You want to know if that holds next release.',
        question: 'What happens to the concentration?',
        a: 'It disperses',
        b: 'It inverts',
        c: 'It persists',
        e: 'It halves',
        mmr: 350,
        tags: ['Test Design & Structure', 'Fault Distribution'],
        explanation: 'Fault concentration persists across test phases and across releases, which is what makes it worth ' +
            'planning against rather than merely observing. Module size does not identify which modules they are, so the ' +
            'previous defect list carries information no structural metric does.'
    },
    {
        setup: 'A checklist of good test-case characteristics is offered to your team. It was built from a practitioner survey.',
        question: 'What does that origin make it?',
        a: 'Validated guidance',
        b: 'Measured practice',
        c: 'Recorded belief',
        e: 'Vendor marketing',
        mmr: 350,
        tags: ['Test Design & Structure', 'Test Quality'],
        explanation: 'The 29 characteristics came from interviewing 21 practitioners and surveying 261 more, so they record ' +
            'what experienced people believe. When eight were later checked against repositories, none found support. ' +
            'Recorded belief is worth having and is not the same thing as evidence.'
    },
    {
        setup: 'Two developers argue about testing non-public methods directly. One has fifteen years and one has two.',
        question: 'Which view does experience track?',
        a: 'Testing internals',
        b: 'Neither view',
        c: 'The public API',
        e: 'Deleting the test',
        mmr: 350,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'Developers are genuinely split, and those favouring the public API tend to be the more experienced. ' +
            'They read the need to reach past it as a signal of poor design, while those testing non-public methods ' +
            'directly worry about untested complexity and overly intricate tests. Both concerns are real.'
    },
    {
        setup: 'You audit the failing tests in your history and ask how many involved a behaviour-preserving change.',
        question: 'Roughly what share?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About half',
        e: 'Almost all',
        mmr: 350,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'Refactorings were involved in almost half of the failing test cases studied, while making up only 8% ' +
            'of atomic changes. A change that preserves behaviour by definition should not fail a test that checks ' +
            'behaviour, so that share is a measure of how much the suite checks structure instead.'
    },
    {
        setup: 'Your architecture group wants to know how much of a class is typically replaced by stand-ins.',
        question: 'How much is mocked?',
        a: 'Every dependency',
        b: 'Most dependencies',
        c: 'A few dependencies',
        e: 'No dependencies',
        mmr: 350,
        tags: ['Test Isolation', 'Mocking'],
        explanation: 'Even in projects that use a mocking framework, only a subset of any class\'s dependencies is ever ' +
            'replaced. Frameworks appear in roughly a quarter of open-source projects with tests and about two thirds of ' +
            'Apache Java projects, so both the adoption and the depth of use are partial.'
    },
    {
        setup: 'Your mutation report is full of mutants nobody acts on. Your lead asks what they cost.',
        question: 'What do unproductive mutants cost?',
        a: 'Only machine time',
        b: 'Nothing measurable',
        c: 'Developer attention',
        e: 'Test coverage',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'The expensive resource is the developer looking at a mutant that is redundant, equivalent or simply ' +
            'uninteresting. With those filtered out, mutation testing added no significant overhead across 1.9 million ' +
            'change sets, which is why the industrial conclusion is that mutation adequacy is not worth reaching.'
    },
    {
        setup: 'A vendor claims their operator selection cuts your mutants by 80% with no loss of effectiveness.',
        question: 'What is the right comparison?',
        a: 'Full mutation',
        b: 'Zero mutation',
        c: 'Random sampling',
        e: 'Line coverage',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Any reduction strategy has to beat sampling the same number of mutants at random, and the ceiling for ' +
            'doing so is about 13%. No evaluated strategy exceeded 5%, and several performed worse than random. Compared ' +
            'against running everything, any reduction looks impressive and says nothing.'
    },
    {
        setup: 'You want mutation results a developer will act on, and your codebase is far too large to mutate whole.',
        question: 'What do you mutate?',
        a: 'The oldest code',
        b: 'The hottest code',
        c: 'The changed code',
        e: 'The sampled code',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutating only what a code review touches puts the mutant in front of the person who just wrote the ' +
            'code and still has it in mind, which is what makes it actionable rather than a backlog item. It also makes ' +
            'the work proportional to the change rather than to the codebase.'
    },
    {
        setup: 'You must find the tests in your suite that depend on the clock or on randomness.',
        question: 'What beats rerunning them?',
        a: 'More reruns',
        b: 'Longer timeouts',
        c: 'Perturbing APIs',
        e: 'Static typing',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Determinism'],
        explanation: 'Controlling the non-deterministic APIs directly, by perturbing what system time and randomness return ' +
            'while staying within their specifications, detects more of these tests and detects them more efficiently ' +
            'than rerunning. Reruns are expensive: reaching high confidence took around 170 of them on average.'
    },
    {
        setup: 'You have one budget and two theories: the machines are overloaded, or the tests are too big.',
        question: 'Which theory did measurement support?',
        a: 'The machines',
        b: 'Both equally',
        c: 'The tests',
        e: 'Neither theory',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'Average test execution time correlates most strongly with flakiness rate, and test size and simplicity ' +
            'are the perceived factors that held up against the artefacts. Infrastructure load was measured and did not ' +
            'correlate, though that null comes from one product with its own capacity headroom.'
    },
    {
        setup: 'A team reports twelve flaky tests fixed this quarter. You have the failure rates before and after.',
        question: 'What should you check?',
        a: 'The commit messages',
        b: 'The review comments',
        c: 'The rate change',
        e: 'The test names',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Changes described as fixing a flaky test frequently do not reduce that test\'s failure frequency, so ' +
            'the claim and the outcome come apart. The rate before and against the rate after is the only thing that ' +
            'settles it, and it is available whenever the reruns were recorded.'
    },
    {
        setup: 'You show a developer evidence that contradicts a belief they hold about their own project.',
        question: 'What usually formed that belief?',
        a: 'Prior studies',
        b: 'Team standards',
        c: 'Personal experience',
        e: 'Tool defaults',
        mmr: 350,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Beliefs are formed primarily from personal experience rather than from research findings, they vary ' +
            'by project, and they do not necessarily correspond to the evidence within the project the developer works ' +
            'on. Practitioners also find the beliefs of peers more credible than published results.'
    },
    {
        setup: 'You look for the evidence base behind the benefits and limits of test automation.',
        question: 'How large is that base?',
        a: 'Hundreds of papers',
        b: 'Thousands of papers',
        c: 'Dozens of papers',
        e: 'Millions of papers',
        mmr: 350,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'A systematic review found only 25 papers offering evidence either way, which is thin for a practice ' +
            'this widely adopted. Benefits were reported from experiments and case studies while limitations came from ' +
            'experience reports, which is what publication bias for positive results looks like in a field.'
    },
    {
        setup: 'Your performance tests are built from blog posts and habit. You want a check against known mistakes.',
        question: 'What does the literature give you?',
        a: 'A validated method',
        b: 'A tool comparison',
        c: 'A bad-practice taxonomy',
        e: 'A benchmark suite',
        mmr: 350,
        tags: ['Strategy & Levels', 'Performance Testing'],
        explanation: 'The first systematic investigation of the area produced a taxonomy of 29 recurring bad practices in ' +
            'performance testing, from 415 practitioner sources validated by a survey and interviews. It is a list of ' +
            'what goes wrong rather than a prescribed method, which is the honest state of that knowledge.'
    },
    {
        setup: 'Your pipeline fails on nearly half its builds. A consultant recommends batching commits to save money.',
        question: 'What will batching buy you?',
        a: 'Half the executions',
        b: 'A third fewer',
        c: 'Almost no saving',
        e: 'No saving',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'The saving from batching is strongly inverse to the failure rate, because every failure triggers a ' +
            'bisection that spends the executions the batch saved. Projects failing fewer than 40% of builds gain, and ' +
            'the gains are large at low failure rates. Yours is above the line where it pays.'
    },
    {
        setup: 'A build fails and it is nobody in particular. You classify a sample of such failures.',
        question: 'What is the largest known category?',
        a: 'Compiler versions',
        b: 'Machine capacity',
        c: 'Test failures',
        e: 'Dependency drift',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Unrelated test failures account for about a fifth of the cases where developers judge a legitimate ' +
            'build failure to be unrelated to their push. The category matters because deciding relatedness costs a ' +
            'median of four hours, which is spent before any fix is attempted.'
    },
    {
        setup: 'A job in your pipeline is green and did not do its work. You look for the mechanism.',
        question: 'Which mechanism is most common?',
        a: 'Runner crashes',
        b: 'Job cancellations',
        c: 'Ignored exit codes',
        e: 'Missing reports',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Silent failures, where a job reports success without completing its tasks, come chiefly from artifact ' +
            'operation errors, caching errors and ignored exit codes. A crash or a cancellation is loud and shows up as ' +
            'a failure, which is precisely why neither produces the illusion of success.'
    },
    {
        setup: 'A study reports that larger test suites detect more faults. You want the mechanism behind it.',
        question: 'What carries that effect?',
        a: 'Execution time',
        b: 'Test count',
        c: 'Assertion count',
        e: 'Coverage breadth',
        mmr: 350,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'Assertion count correlates strongly with effectiveness and directly influences the relationship ' +
            'between suite size and effectiveness. Treating the test method as the smallest unit hides that, which is ' +
            'why the size finding looked like a fact about quantity rather than about checking.'
    },
    {
        setup: 'You must choose between adding runtime assertions to the code and adding tests without oracles.',
        question: 'Which buys more detection?',
        a: 'Oracle-free tests',
        b: 'Neither measurably',
        c: 'Runtime assertions',
        e: 'Both equally',
        mmr: 350,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'The implicit oracle provided by the runtime caught under 11% of faults, while runtime assertions ' +
            'embedded in the implementation caught about 53% of the rest. Simple code metrics also predicted which ' +
            'methods benefit from assertion-based oracles, so the effort can be aimed.'
    },
    {
        setup: 'Your model-based tests check the entire program state after every step, and the suite is slow to maintain.',
        question: 'What does the evidence permit?',
        a: 'Checking everything',
        b: 'Checking nothing',
        c: 'Checking less',
        e: 'Checking twice',
        mmr: 350,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'Across ten oracle strategies, checking partial state revealed nearly as many failures as checking ' +
            'entire states, and checking less frequently was about as effective as checking more often. Checking state ' +
            'invariants emerged as a reasonably effective low-cost approach.'
    },
    {
        setup: 'You audit your suite for assertions that depend on values the tests never set.',
        question: 'What are you looking for?',
        a: 'Weak assertions',
        b: 'Missing assertions',
        c: 'Brittle assertions',
        e: 'Duplicate assertions',
        mmr: 350,
        tags: ['Test Isolation', 'Assertions'],
        explanation: 'An assertion depending on values derived from uncontrolled inputs is brittle: it fails for reasons ' +
            'unrelated to the behaviour under test. Dynamic tainting finds these alongside inputs no assertion checks, ' +
            'and both were common across more than 4,000 real tests at reasonable analysis cost.'
    },
    {
        setup: 'Your Android GUI suite consumes eight percent of all modified lines of code per release.',
        question: 'How does that compare with other test code?',
        a: 'Rather lower',
        b: 'Broadly equal',
        c: 'Rather higher',
        e: 'Far lower',
        mmr: 350,
        tags: ['Test Isolation', 'Test Fragility'],
        explanation: 'The share of modified lines belonging to GUI test code exceeded what generic JUnit-based test code ' +
            'required in the same projects, and around 70% of those GUI test changes were induced by interface changes ' +
            'rather than logic. That cost is cited as an obstacle to adopting GUI automation at all.'
    },
    {
        setup: 'You must decide whether to fix GUI test breakage as it happens or in a quarterly sweep.',
        question: 'What does the cost data support?',
        a: 'The quarterly sweep',
        b: 'Neither approach',
        c: 'Continuous repair',
        e: 'Rewriting instead',
        mmr: 350,
        tags: ['Test Isolation', 'Test Fragility'],
        explanation: 'Frequent maintenance was measurably less costly than infrequent big-bang maintenance across two ' +
            'industrial companies, and developing a new script cost more than maintaining an existing one. Deferring ' +
            'also removes the context that makes each break cheap to attribute.'
    },
    {
        setup: 'You must find where a high-coverage suite is weakest, and mutation analysis is too slow to run.',
        question: 'What is the cheaper substitute?',
        a: 'Branch coverage',
        b: 'Test counting',
        c: 'Oracle gap analysis',
        e: 'Static linting',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Identifying covered statements that no oracle observes costs far less than mutation analysis and ' +
            'points at the same weakness. Pseudo-tested statement identification ran in seconds where slicing-based ' +
            'approaches took minutes to hours, and it found the areas with the lowest mutation scores.'
    },
    {
        setup: 'Your team runs mutation analysis to compare two test criteria, and a reviewer questions the design.',
        question: 'What justifies using mutants?',
        a: 'Cheap generation',
        b: 'Exhaustive faults',
        c: 'Real-fault prediction',
        e: 'Unbiased sampling',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Generated mutants predict the detection of real faults well enough to substitute for them when ' +
            'criteria are compared, and hand-seeded faults distort results more. Mutants are neither cheap nor ' +
            'exhaustive, which is why the justification has to be about validity rather than convenience.'
    },
    {
        setup: 'A team reports a mutation score of 95% and asks whether to keep pushing towards a hundred.',
        question: 'What does the last stretch consist of?',
        a: 'The hardest faults',
        b: 'The rarest paths',
        c: 'Unproductive mutants',
        e: 'Untested branches',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'What survives at the top of the range is dominated by mutants that are equivalent, redundant or ' +
            'simply uninteresting, which is why mutation adequacy is judged neither practical nor desirable at scale. ' +
            'The effort buys tests for changes no user could observe.'
    },
    {
        setup: 'You must justify a flakiness programme to a finance director who wants a number.',
        question: 'Which budget does it come from?',
        a: 'Testing time',
        b: 'Build time',
        c: 'Developer time',
        e: 'Release time',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'A five-year study of one commercial project put the cost of flakiness at about 2.5% of productive ' +
            'developer time, split across investigation, repair and tooling. It is one project and one context, which ' +
            'is what makes it a defensible order of magnitude rather than a benchmark.'
    },
    {
        setup: 'Your UI tests are the flakiest thing you own and rerunning them a hundred times is not affordable.',
        question: 'What does that rule out?',
        a: 'Root-cause analysis',
        b: 'Locator changes',
        c: 'Rerun-based detection',
        e: 'Test rewriting',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Test Fragility'],
        explanation: 'Detection by repeated running assumes cheap executions, and UI tests are resource-heavy with large ' +
            'input spaces and diverse running conditions. That leaves the causes: most flakiness research studies unit ' +
            'tests, so techniques validated there do not transfer to the tests that need them most.'
    },
    {
        setup: 'Your team wants one rule that reduces flakiness in the tests it writes tomorrow.',
        question: 'Which rule has measured support?',
        a: 'More retries',
        b: 'Solo execution',
        c: 'Smaller tests',
        e: 'Longer timeouts',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'Test size and test simplicity are the two perceived factors that held up against the artefacts, and ' +
            'average execution time correlates most strongly with flakiness rate, with splitting long tests reported as ' +
            'an effective mitigation. Retries and timeouts hide the symptom and leave the rate untouched.'
    },
    {
        setup: 'A technique your organisation adopted three years ago is now being removed.',
        question: 'What does that outcome establish?',
        a: 'It never worked',
        b: 'It was misapplied',
        c: 'Its costs won',
        e: 'It was replaced',
        mmr: 350,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Visual GUI testing was abandoned at one company after years of use despite demonstrated ' +
            'defect-finding ability, because the drawbacks outweighed it. Adoption and abandonment are both evidence, ' +
            'and a technique that works can still lose on the balance of what it costs to keep.'
    },
    {
        setup: 'You are asked whether inspection or testing should be cut when the budget halves.',
        question: 'What does the comparison support?',
        a: 'Cutting inspection',
        b: 'Cutting testing',
        c: 'Cutting neither',
        e: 'Cutting either',
        mmr: 350,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'No single technique dominates and combinations are far more effective than any one alone, because ' +
            'each finds faults the others do not. Inspection is the better instrument for requirements and design ' +
            'defects and testing for code defects, so cutting either removes a class of defect rather than a fraction.'
    },
    {
        setup: 'Your CI already selects tests before merge. You must decide what happens after merge.',
        question: 'What should the second phase do?',
        a: 'Repeated selection',
        b: 'Nothing further',
        c: 'Test prioritisation',
        e: 'Failure reruns',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Splitting into a pre-submit phase that selects and a post-submit phase that prioritises is more ' +
            'cost-effective than either alone, and it can be done without coverage information. The evidence is one ' +
            'organisation at very large scale, so a team whose full suite fits pre-submit gains less.'
    },
    {
        setup: 'You are handed a green pipeline and asked to say what it proves about the product.',
        question: 'What does it prove?',
        a: 'Working product',
        b: 'Adequate tests',
        c: 'Passing tests',
        e: 'Fast builds',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'A green pipeline says the tests that exist ran and passed, and 11% of successful jobs are rerun by ' +
            'developers who do not believe even that. Surveyed CI users report a false sense of confidence when results ' +
            'are trusted blindly, which is the gap between what a signal says and what it is read to say.'
    },
    {
        setup: 'Your suite is sharded across machines and a hardcoded temporary path is shared by three tests.',
        question: 'What kind of failure follows?',
        a: 'A compilation error',
        b: 'A permanent failure',
        c: 'An intermittent failure',
        e: 'A silent success',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Parallel Execution'],
        explanation: 'Shared mutable state across parallel workers produces failures that depend on interleaving, which ' +
            'is the shape of a flaky failure rather than a reproducible one. Parallelising is orthogonal to ' +
            'prioritisation and combines with it, provided the tests do not quietly share resources.'
    },
    {
        setup: 'You are asked to reduce test environment cost across four product teams.',
        question: 'Which lever comes first?',
        a: 'Faster hardware',
        b: 'Shared licences',
        c: 'Product testability',
        e: 'Nightly rebuilds',
        mmr: 350,
        tags: ['Test Isolation', 'Test Environments'],
        explanation: 'The success of a large-scale test environment depended primarily on extrinsic factors, among them ' +
            'the testability of the product itself. A product that is hard to stand up forces the environment to be ' +
            'elaborate, so testability is upstream of everything the environment team can buy.'
    },
    {
        setup: 'Your test environments each drifted separately, and four teams each solved it their own way.',
        question: 'What does the research call that?',
        a: 'A tooling gap',
        b: 'A staffing gap',
        c: 'A management challenge',
        e: 'An unavoidable cost',
        mmr: 350,
        tags: ['Test Isolation', 'Test Environments'],
        explanation: 'Environment challenges group into classical test management, development and evolution, ' +
            'configuration, and automation of the environment itself. Four independent solutions to one drift problem ' +
            'is the management and configuration category, and it is a documented cost driver rather than a given.'
    },
    {
        setup: 'You audit how much of each class your suite replaces with doubles across a large codebase.',
        question: 'What pattern should you expect?',
        a: 'Whole classes',
        b: 'Zero classes',
        c: 'Partial mocking',
        e: 'Uniform mocking',
        mmr: 350,
        tags: ['Test Isolation', 'Mocking'],
        explanation: 'Even where a mocking framework is present, only a subset of any class\'s dependencies is ever ' +
            'replaced, and the selection follows architectural role: infrastructure and external services are stood in ' +
            'for, domain classes are left real. Uniform mocking is a policy, not a practice anyone was found following.'
    },
    {
        setup: 'A smell detector, a coverage tool and a mutation run all point at different parts of your suite.',
        question: 'Which signal is least reliable?',
        a: 'Coverage signals',
        b: 'Mutation signals',
        c: 'Smell signals',
        e: 'Equal signals',
        mmr: 350,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Heuristic smell detectors misclassify over 70% of what they report and learned ones do not exceed ' +
            'an average F-measure near 51%. Coverage measures something real and narrow, and mutation is expensive and ' +
            'well validated, so the smell signal is the one to weight least.'
    },
    {
        setup: 'A rare fault in your system needs three specific settings at once to appear.',
        question: 'What does pairwise coverage miss?',
        a: 'Nothing important',
        b: 'Frequent faults',
        c: 'Three-factor faults',
        e: 'Rare faults',
        mmr: 350,
        tags: ['Test Design & Structure', 'Pairwise Testing'],
        explanation: 'Covering every pair finds faults that depend on two settings and can miss one that needs three, ' +
            'which is why combinatorial techniques extend to triples and beyond at increasing cost. They still detect ' +
            'real multi-factor faults in industrial systems and beat random testing where failure rates are low.'
    },
    {
        setup: 'You must aim a limited review budget at the modules most likely to hold defects next release.',
        question: 'What is the best available predictor?',
        a: 'Module size',
        b: 'Change frequency',
        c: 'Prior defects',
        e: 'Author count',
        mmr: 350,
        tags: ['Test Design & Structure', 'Fault Distribution'],
        explanation: 'Faults concentrate in a small minority of modules and that concentration persists across phases and ' +
            'releases, while module size does not predict which modules they are. Replications also find prior defects ' +
            'among the strongest signals for post-release defects, ahead of review measures.'
    },
    {
        setup: 'Your safety-critical suite meets its coverage standard and you want to know what remains.',
        question: 'What does mutation reveal there?',
        a: 'Nothing further',
        b: 'Only equivalents',
        c: 'Real gaps',
        e: 'Coverage errors',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'A nuclear-industry C suite that already met the structural criteria its standard required killed ' +
            '82% of mutants, and 92% once trivial compiler equivalence discounted equivalent and duplicate ones. ' +
            'Killing the survivors grew the suite by 18%, so the gaps were real work rather than measurement noise.'
    },
    {
        setup: 'A method returns an object and your test asserts on one field of it, which is the team habit.',
        question: 'What does that habit cost?',
        a: 'Slower suites',
        b: 'Lower coverage',
        c: 'Missed regressions',
        e: 'Longer reviews',
        mmr: 350,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'Human-written assertions systematically observe less of the available state than they could. ' +
            'Exposing unchecked intermediate return values, choosing getters carefully and extracting state more deeply ' +
            'improved regression detection by about 36% on average, without capturing overwhelming amounts of state.'
    },
    {
        setup: 'Your coverage is 88% and the team asks whether pushing to 96% is worth a quarter of work.',
        question: 'What shape does the return take?',
        a: 'Linear returns',
        b: 'Flat returns',
        c: 'Top-heavy returns',
        e: 'Bottom-heavy returns',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'The relationship between coverage and fault detection is non-linear and concentrated at the top of ' +
            'the range, so detection rises sharply only as coverage approaches very high levels. That makes this ' +
            'particular step one of the few where the number is worth chasing.'
    },
    {
        setup: 'Your monolith is being split into services and the test suite is expected to get flakier.',
        question: 'What did one product actually measure?',
        a: 'Sharply flakier',
        b: 'Somewhat flakier',
        c: 'Rather less flaky',
        e: 'Unchanged flakiness',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'Distributed tests had a lower flaky failure rate than non-distributed ones in that product, and the ' +
            'resources a test needed were inconclusive. Execution time remained the strong correlate at r near 0.79, so ' +
            'what predicts flakiness is how long a test runs rather than how distributed it is.'
    },
    {
        setup: 'Your suite has flaky tests in clusters and you can fund investigation of four root causes.',
        question: 'What share of the tests can that reach?',
        a: 'About a tenth',
        b: 'About a quarter',
        c: 'About three quarters',
        e: 'Every one',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Roughly 75% of flaky tests belong to a cluster sharing a root cause, with a mean cluster size ' +
            'around thirteen, and intermittent networking and unstable external dependencies were the predominant ' +
            'shared causes. The clusters are inferred statistically, so each is a lead to confirm.'
    },
    {
        setup: 'A developer claims a flaky test is fixed and the rate is unchanged three weeks later.',
        question: 'How should you treat the claim?',
        a: 'As settled',
        b: 'As probably right',
        c: 'As unverified',
        e: 'As dishonest',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Changes developers describe as fixing a flaky test frequently do not reduce that test\'s failure ' +
            'frequency, so a claimed fix is not evidence of one and is not evidence of bad faith either. The rate ' +
            'before against the rate after is what settles it, and it is usually already recorded.'
    },
    {
        setup: 'Your organisation wants to catch the defects that only appear against real production data.',
        question: 'What is the established approach?',
        a: 'Larger staging',
        b: 'Longer soak tests',
        c: 'Field testing',
        e: 'More unit tests',
        mmr: 350,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'Testing in the field, in the deployed environment, is a surveyed family of techniques categorised ' +
            'by the environment and system they run against, and it exists because some faults escape everything done ' +
            'in-house. Bigger staging chases the same fidelity and never quite reaches it.'
    },
    {
        setup: 'Your team picks its testing technique by which one the seniors believe finds the most defects.',
        question: 'What does that selection method cost?',
        a: 'Nothing measurable',
        b: 'Some team time',
        c: 'Real quality',
        e: 'Only tooling budget',
        mmr: 350,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Perceptions of which technique is most effective do not match measured effectiveness, and the ' +
            'mismatch is costly in quality terms. The perceptions studied came from subjects with no prior experience ' +
            'of the techniques, and appeared to rest on how well they thought they had applied them.'
    },
    {
        setup: 'A TDD study recruits practitioners who have used it daily for years.',
        question: 'How do they differ from novices?',
        a: 'Longer cycles',
        b: 'Looser conformance',
        c: 'Shorter cycles',
        e: 'Lower coverage',
        mmr: 350,
        tags: ['Strategy & Levels', 'TDD'],
        explanation: 'Experts conform to the cycle more closely, run shorter cycles and write higher-coverage tests than ' +
            'inexperienced subjects, which is why results from novices do not generalise to practitioners. Most of the ' +
            'literature samples novices, so most of the literature describes them.'
    },
    {
        setup: 'A prioritisation technique that won in a published study loses badly in your pipeline.',
        question: 'What differs most likely?',
        a: 'The language',
        b: 'The team',
        c: 'The time budget',
        e: 'The tooling',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Prioritisation'],
        explanation: 'Prioritisation is governed by the constraints it runs under: the time budget, the faultiness level ' +
            'and the test granularity decide which technique wins, and static techniques do better than expected once ' +
            'the metric is time-aware. A result quoted without its budget says little about your pipeline.'
    },
    {
        setup: 'Your microservice suite is slow and trace-based selection is proposed to cut it down.',
        question: 'What must you supply for that to work?',
        a: 'More machines',
        b: 'Longer traces',
        c: 'Cross-process tracing',
        e: 'Coverage data',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'The execution traces those techniques depend on are confined to a single process, so a request ' +
            'leaving the process leaves the trace and the tool cannot tell which tests a change affects. Making the ' +
            'technique transfer means making the tracing cross the boundary the architecture introduced.'
    },
    {
        setup: 'Your pipeline batches four commits per run and a failure means bisecting to find the culprit.',
        question: 'When does that stop paying?',
        a: 'Small batches',
        b: 'Slow machines',
        c: 'High failure rates',
        e: 'Large teams',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'The saving from batching is strongly inverse to the failure rate, because every failure triggers a ' +
            'bisection that spends the executions the batch saved. Projects failing under 40% of builds gain, and ' +
            'roughly 85% of projects sit in that range.'
    },
    {
        setup: 'You must argue for renaming identifiers across a large legacy test suite.',
        question: 'What number supports the case?',
        a: 'Coverage gained',
        b: 'Tests removed',
        c: 'Defect-hunting speed',
        e: 'Lines deleted',
        mmr: 350,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Word identifiers let professional developers locate defects about 19% faster than single letters or ' +
            'abbreviations. That is the measurable return: the suite does not change what it catches, and the person ' +
            'reading it during an incident gets there sooner.'
    },
    {
        setup: 'You propose a naming convention and a colleague says good developers converge on names anyway.',
        question: 'How often do two developers agree?',
        a: 'Frequent agreement',
        b: 'Even agreement',
        c: 'Rare agreement',
        e: 'Total agreement',
        mmr: 350,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'The median probability that two developers chose the same name across 47 scenarios was about 7%. ' +
            'Convergence does not happen on its own, though a name once chosen is usually understood, so the convention ' +
            'is about production rather than comprehension.'
    },
    {
        setup: 'Your readability guidance for tests comes entirely from peer-reviewed sources.',
        question: 'What is it likely to omit?',
        a: 'Naming factors',
        b: 'Structural factors',
        c: 'Practitioner factors',
        e: 'Nothing important',
        mmr: 350,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Of fourteen influence factors on test code readability, five were discussed only in practitioner ' +
            'sources and two only in academic ones, with seven shared. A controlled experiment then confirmed an effect ' +
            'for some of the practitioner-only factors, so the omission is substantive.'
    },
    {
        setup: 'Your team reduced its suite last year using coverage and now wants to know what it lost.',
        question: 'What should you measure it against?',
        a: 'Seeded faults',
        b: 'Coverage retained',
        c: 'Real failed builds',
        e: 'Suite size',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Evaluated against 1,478 real failed builds, reduced suites missed every fault the original caught ' +
            'in up to 52% of them, which is worse than seeded-fault evaluations suggest. The traditional reduction ' +
            'metrics were also poor predictors of that loss, so they cannot stand in for it.'
    },
    {
        setup: 'You must reduce a suite and keep the ability to localise faults, not only to detect them.',
        question: 'What does the reduction strategy affect?',
        a: 'Only detection',
        b: 'Only runtime',
        c: 'Both capabilities',
        e: 'Neither capability',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Localisation techniques read the pattern of passing and failing tests, so reduction removes the ' +
            'evidence they work from. Across ten reduction strategies and four localisation techniques, the effect on ' +
            'localisation varied by strategy, which makes the choice of strategy a debugging decision too.'
    },
    {
        setup: 'A coverage-adequate reduction has cut your suite by 60% and lost measurable detection.',
        question: 'What recovers most of it?',
        a: 'Stronger criteria',
        b: 'Smaller reductions',
        c: 'Retained redundancy',
        e: 'More coverage data',
        mmr: 350,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Selectively keeping tests the criterion calls redundant recovers much of the lost detection without ' +
            'severely affecting how much the suite shrinks. Those tests are redundant against the criterion and not ' +
            'against what they assert, which is the information the criterion never had.'
    },
    {
        setup: 'You are choosing who reviews a new test suite for comprehensibility.',
        question: 'Whose reading time tells you least?',
        a: 'A newcomer',
        b: 'A language expert',
        c: 'A project veteran',
        e: 'An automation expert',
        mmr: 350,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Prior knowledge of the project decreased total reading time, so a veteran reads it quickly whether ' +
            'or not it is comprehensible. Language experience changed where the time went rather than how much, and ' +
            'experience with automated tests predicted the ability to extend the suite.'
    },
    {
        setup: 'A test asserts on a field the code derives from an uncontrolled input, and it fails at random.',
        question: 'What has the analysis of real suites found?',
        a: 'A rare pattern',
        b: 'An impossible pattern',
        c: 'A common pattern',
        e: 'An undetectable pattern',
        mmr: 350,
        tags: ['Test Isolation', 'Assertions'],
        explanation: 'Dynamic tainting of more than 4,000 real JUnit tests found 164 brittle assertions of exactly this ' +
            'kind, and 1,618 tests supplying inputs no assertion ever checked. Both are common and both can be detected ' +
            'automatically at reasonable cost.'
    },
    {
        setup: 'Your organisation wants one rule about what tests may reach inside a class.',
        question: 'What can the evidence support?',
        a: 'A universal ban',
        b: 'A universal allowance',
        c: 'A stated trade-off',
        e: 'A tooling rule',
        mmr: 350,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'About 28% of Java projects test non-public methods directly and developers are demonstrably split, ' +
            'with experience correlating with the public-API view. A rule can pick a side and give its reasons; what it ' +
            'cannot claim is that one side is settled practice.'
    },
    {
        setup: 'You must estimate how much of your test maintenance next year is caused by interface change.',
        question: 'What figure should you assume?',
        a: 'Under a tenth',
        b: 'About a third',
        c: 'About two thirds',
        e: 'Nearly all',
        mmr: 350,
        tags: ['Test Isolation', 'Test Fragility'],
        explanation: 'Around 70% of the modifications to GUI test methods were induced by interface changes rather than ' +
            'by application logic, and GUI-related causes appeared in about 55% of modified test methods. The figure is ' +
            'for GUI suites specifically, where the coupling to a changing surface is highest.'
    },
    {
        setup: 'You must convince a team that its 95% coverage number is not the reassurance it looks like.',
        question: 'Which measurement makes the case?',
        a: 'Suite runtime',
        b: 'Test count',
        c: 'The oracle gap',
        e: 'Branch coverage',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'The gap between what executes and what any oracle observes reaches as much as 51 percentage points ' +
            'and averages 34 in mature suites, and it correlates strongly and negatively with fault detection. It is ' +
            'measurable, so the argument does not have to rest on intuition.'
    },
    {
        setup: 'A team asks whether to compute mutation score or find pseudo-tested statements first.',
        question: 'What decides between them?',
        a: 'Language support',
        b: 'Team seniority',
        c: 'Available budget',
        e: 'Suite size',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Both point at where the checks are missing, and they differ by orders of magnitude in cost: ' +
            'identifying pseudo-tested statements ran in seconds where slicing-based approaches took minutes to hours, ' +
            'and mutation analysis is dearer again. What you can afford is what chooses.'
    },
    {
        setup: 'Your generated suite has excellent coverage and your escape rate has not moved in two quarters.',
        question: 'What is the expected outcome?',
        a: 'Surprising results',
        b: 'Tooling failure',
        c: 'Measured results',
        e: 'Sampling error',
        mmr: 350,
        tags: ['Coverage & Mutation', 'Test Generation'],
        explanation: 'Controlled experiments found coverage rising by up to three times with automated generation and no ' +
            'measurable improvement in the bugs developers actually found. The generated tests supply inputs and record ' +
            'behaviour, and the oracle is the part the tool cannot infer.'
    },
    {
        setup: 'Your suite has both unit tests and a heavy browser suite, and one flakiness budget.',
        question: 'What must the budget account for?',
        a: 'Equal rerun costs',
        b: 'Equal failure rates',
        c: 'Unequal rerun costs',
        e: 'Equal test counts',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Test Fragility'],
        explanation: 'Rerun-based detection assumes cheap executions, and UI tests are resource-heavy with far larger ' +
            'input spaces and more diverse running conditions. A single policy either wastes the unit budget or fails ' +
            'to reach the browser tests, which are the ones most prone to flakiness.'
    },
    {
        setup: 'You are asked how confident a hundred consecutive green runs make you about a test.',
        question: 'What confidence does that give?',
        a: 'Near certainty',
        b: 'Strong confidence',
        c: 'Partial confidence',
        e: 'Zero confidence',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Reaching 95% confidence that a passing test is not flaky took an average of about 170 reruns, so a ' +
            'hundred is meaningful and short of the mark. Rerunning is cheap per run and expensive as an instrument, ' +
            'which is why detection aimed at causes wins on cost.'
    },
    {
        setup: 'Two industrial studies disagree about whether infrastructure load drives flakiness.',
        question: 'What should you do about that?',
        a: 'Larger studies',
        b: 'Newer studies',
        c: 'Local measurement',
        e: 'Confident dismissal',
        mmr: 350,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'One product found infrastructure load uncorrelated with flakiness and distributed tests less flaky ' +
            'than non-distributed ones, both against intuition and both single-context. Where the evidence is one ' +
            'product deep, the transferable part is the method rather than the direction.'
    },
    {
        setup: 'Your team wants to add exploratory sessions and fears losing regression protection.',
        question: 'What does the comparison actually cover?',
        a: 'Regression protection',
        b: 'Long-term coverage',
        c: 'Per-session detection',
        e: 'Total defect count',
        mmr: 350,
        tags: ['Strategy & Levels', 'Exploratory Testing'],
        explanation: 'Exploratory testing detected defects at least as efficiently as pre-designed cases and produced ' +
            'significantly fewer false reports, measured per session. The study says nothing about protection across a ' +
            'release, which is the job the scripted suite is doing and the fear is about.'
    },
];
exports.default = seniorTesterQuestions;
