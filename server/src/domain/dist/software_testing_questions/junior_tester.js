"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorTesterQuestions = [
    {
        setup: 'A teammate\'s test has fifteen lines of setup tangled with the actual check. What is being verified is not obvious.',
        question: 'What does Arrange-Act-Assert fix here?',
        a: 'Assertion count',
        b: 'Dependency isolation',
        c: 'Phase boundaries',
        e: 'Execution speed',
        mmr: 250,
        tags: ['Test Design & Structure', 'Arrange-Act-Assert'],
        explanation: 'Arrange-Act-Assert names the three phases a test already has and puts a visible boundary between them, so a ' +
            'reader can find the check without untangling it from the setup. It says nothing about how many assertions a ' +
            'test may hold, it does not require stand-ins for dependencies, and the three phases run in sequence rather ' +
            'than at once.'
    },
    {
        setup: 'A teammate calls this a unit test: it starts a real database, calls three internal services and takes four seconds.',
        question: 'What is it actually?',
        a: 'Unit test',
        b: 'Smoke test',
        c: 'Integration test',
        e: 'Contract test',
        mmr: 250,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'A unit test is defined by isolation, not by speed and not by who owns the dependencies. This one starts a ' +
            'real database and calls three live services, so what it actually exercises is the wiring between components, ' +
            'which is an integration test. The four seconds is a symptom of that rather than the reason, and writing ' +
            'assertions does not make a test a unit test.'
    },
    {
        setup: 'Your test passes when you run it alone. In the suite it runs right after test_create_user, and there it fails.',
        question: 'What is the most likely cause?',
        a: 'Runner bug',
        b: 'Timing jitter',
        c: 'Leftover data',
        e: 'Duplicate coverage',
        mmr: 250,
        tags: ['Test Isolation', 'Order Dependency'],
        explanation: 'Passing alone and failing after another test is the signature of shared state: the first test leaves behind ' +
            'data, a file or a global value, and the second inherits it. The runner is doing what it was told. Retrying ' +
            'hides the problem rather than fixing it, and order dependence is a defect in the tests, not a normal ' +
            'property of a suite once it gets large.'
    },
    {
        setup: 'Your manager says the team is at 95% line coverage, so the code is basically bug-free.',
        question: 'What does that number actually count?',
        a: 'Defects prevented',
        b: 'Assertions written',
        c: 'Lines executed',
        e: 'Requirements met',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Coverage counts which lines the suite ran, and running a line proves nothing about whether the test checked ' +
            'the result. Measurements of mature suites find a large share of covered code that no check ever observes, ' +
            'and that gap tracks with defects getting through. Coverage tools do not systematically inflate the number, ' +
            'and they say nothing about bugs fixed.'
    },
    {
        setup: 'A test fails today. Nothing related to it changed, and the code it covers works fine in production.',
        question: 'What is that failure called?',
        a: 'False negative',
        b: 'Silent failure',
        c: 'False positive',
        e: 'Broken build',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'A test that fails while the code is correct is a false positive: the alarm is real, the defect is not. A ' +
            'false negative is the reverse, a test that passes while the code is broken. The build server is worth ' +
            'checking as a cause, but the question asks what the failure is, and one unexplained failure is not grounds ' +
            'for deleting a test.'
    },
    {
        setup: 'A teammate says your suite should be mostly unit tests, because that is the shape the test pyramid prescribes.',
        question: 'What do measured project suites show?',
        a: 'Close agreement',
        b: 'Gradual convergence',
        c: 'Rare agreement',
        e: 'Exact proportions',
        mmr: 250,
        tags: ['Strategy & Levels', 'Testing Pyramid'],
        explanation: 'Studies of real projects find their suites do not hold the proportions the pyramid prescribes, and the ' +
            'practitioner literature has asked for models that fit what teams actually build. That does not make unit ' +
            'tests a bad buy. It makes the pyramid a rule of thumb for thinking about cost, rather than a shape your ' +
            'suite is failing to reach.'
    },
    {
        setup: 'You rename a private helper nothing outside the class calls. The feature behaves the same, but a test breaks.',
        question: 'What is that test bound to?',
        a: 'Public contract',
        b: 'Observable output',
        c: 'Internal structure',
        e: 'Runtime performance',
        mmr: 250,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'The feature behaves exactly as before, so the only thing that changed is the shape of the code inside. A ' +
            'test that breaks on that is bound to internals rather than to what the code does. This is more common than ' +
            'the advice admits: about 28% of Java projects contain tests that call non-public methods directly, and ' +
            'renames are the refactoring most likely to break a suite. There is no bug, since behaviour is unchanged.'
    },
    {
        setup: 'A test needs the system in a known condition before it acts, and your team calls that condition a fixture.',
        question: 'What is a fixture?',
        a: 'Coverage report',
        b: 'Generated double',
        c: 'Starting state',
        e: 'Final assertion',
        mmr: 250,
        tags: ['Test Design & Structure', 'Fixtures'],
        explanation: 'A fixture is the known starting state a test is handed: the rows, objects or configuration that exist before ' +
            'it acts. Coverage reports, stand-in generators and saved output for comparison are all real things, but each ' +
            'is a different tool, and the assertion comes at the end of a test rather than the beginning.'
    },
    {
        setup: 'A test method runs the code under test but never calls expect() or assert().',
        question: 'What can still fail it?',
        a: 'Wrong output',
        b: 'Slow execution',
        c: 'Thrown exception',
        e: 'Compile error',
        mmr: 250,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'A test with no check has no way to report a wrong result, so the only thing that can fail it is the code ' +
            'throwing an exception. It verifies neither timing nor compilation, and the description says what somebody ' +
            'intended, not what the code checks.'
    },
    {
        setup: 'Six months ago you fixed a bug where discount codes stacked wrongly. Someone touched pricing and it came back.',
        question: 'What was missing?',
        a: 'Deeper review',
        b: 'Faster pipeline',
        c: 'Regression test',
        e: 'Release checklist',
        mmr: 250,
        tags: ['Strategy & Levels', 'Regression Testing'],
        explanation: 'A regression test is written for one specific past bug and runs on every change, so the moment that ' +
            'behaviour comes back the suite says so. Review and a faster pipeline both help, but neither leaves anything ' +
            'behind that still remembers this bug six months later, and a rollback plan limits the damage rather than ' +
            'catching the cause.'
    },
    {
        setup: 'You have time for ten test cases on a function that accepts numbers from 1 to 100.',
        question: 'Which inputs earn the first cases?',
        a: 'Random values',
        b: 'Typical values',
        c: 'Boundary values',
        e: 'Repeated values',
        mmr: 250,
        tags: ['Test Design & Structure', 'Edge Cases'],
        explanation: 'Measured per test case, boundary inputs find faults at a far higher rate than either splitting the range ' +
            'into equivalence groups or picking at random. Random testing needed about eight cases to match the group ' +
            'approach and about fifty thousand to match boundary analysis. Typical mid-range values sit where the code ' +
            'is already right, and repeating a value adds no new information.'
    },
    {
        setup: 'Your team finds that the test files full of duplicated setup sit beside the buggiest production code.',
        question: 'What does that pairing show?',
        a: 'A proven cause',
        b: 'A reversed cause',
        c: 'An unexplained correlation',
        e: 'A measurement error',
        mmr: 250,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Smelly test code is measurably more change-prone and defect-prone, and so is the production code it ' +
            'exercises, but the studies are correlational. Smelly tests may be marking complex code rather than making ' +
            'it worse, so neither direction of cause is established. The pairing is repeatedly measured, so it is not a ' +
            'measurement artefact either.'
    },
    {
        setup: 'You are testing an order class. It calls a payment gateway over the network and uses a Money value object.',
        question: 'Which one do you replace with a stand-in?',
        a: 'Both dependencies',
        b: 'The value object',
        c: 'The payment gateway',
        e: 'Neither dependency',
        mmr: 250,
        tags: ['Test Isolation', 'Test Doubles'],
        explanation: 'Developers mock by architectural role rather than by habit. The dependencies that make a test hard to ' +
            'set up, such as infrastructure and external services, are replaced, and the classes that hold a domain ' +
            'concept are deliberately left alone. A Money object is fast, has no side effects, and standing it in ' +
            'removes the very behaviour under test.'
    },
    {
        setup: 'You replace a collaborator with a mock, a scripted stand-in object, and the test passes.',
        question: 'What does the mock cost you later?',
        a: 'Slower runs',
        b: 'Weaker assertions',
        c: 'Extra coupling',
        e: 'Lower coverage',
        mmr: 250,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'A mock records how the production code calls its collaborator, so the test now depends on that shape. ' +
            'Mocks introduced with a test are kept for its whole life, and the test must change whenever the production ' +
            'code does. A mock is faster than the real thing rather than slower, and it changes neither what the test ' +
            'checks nor which lines run.'
    },
    {
        setup: 'A teammate says almost every open-source project with tests uses a mocking framework.',
        question: 'What share of them actually do?',
        a: 'Almost all',
        b: 'About half',
        c: 'About a quarter',
        e: 'Almost none',
        mmr: 250,
        tags: ['Test Isolation', 'Mocking'],
        explanation: 'Across open-source projects that have tests, roughly a quarter use a mocking framework, and the figure ' +
            'reaches about two thirds inside Apache Java projects. Even where a framework is present, only some of the ' +
            'dependencies of a class are ever replaced. Mocking is common in one ecosystem and far from universal ' +
            'across all of them.'
    },
    {
        setup: 'Your team writes hand-rolled stand-in objects wherever a dependency is awkward to set up.',
        question: 'What do those stand-ins add to the tests?',
        a: 'Missing coverage',
        b: 'Slower feedback',
        c: 'New smells',
        e: 'Fewer assertions',
        mmr: 250,
        tags: ['Test Isolation', 'Test Doubles'],
        explanation: 'A test double is code, so it carries the same defects and the same smells any other code does. Studies ' +
            'of double usage report doubles introducing both smells and outright mistakes into test code. A double is ' +
            'faster than the dependency it replaces, and it neither removes assertions nor hides lines from a coverage ' +
            'report.'
    },
    {
        setup: 'Your team wants one honest use for the coverage number rather than a target to hit.',
        question: 'What is coverage good for?',
        a: 'Judging quality',
        b: 'Stopping testing',
        c: 'Finding gaps',
        e: 'Ranking developers',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Coverage reliably shows which parts of a program no test runs, and that is what it is for. It is not a ' +
            'valid quality target and not a stopping rule, because a line can run without anything checking the result. ' +
            'Used to rank people it becomes a number to game, which is the failure the same evidence warns about.'
    },
    {
        setup: 'Your suite sits at 50% line coverage. Your lead asks what raising it to 60% would buy.',
        question: 'Where does fault detection actually improve?',
        a: 'Evenly throughout',
        b: 'At low coverage',
        c: 'Near the top',
        e: 'Nowhere at all',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'The relationship between coverage and fault detection is not a straight line. Detection rises sharply ' +
            'only as coverage approaches very high levels, so a step in the middle of the range buys little. That is ' +
            'not the same as coverage being worthless, and the effect is concentrated rather than spread evenly.'
    },
    {
        setup: 'A line runs during your suite. No test ever looks at what it produced.',
        question: 'What does the coverage report call it?',
        a: 'Partially covered',
        b: 'Uncovered',
        c: 'Covered',
        e: 'Skipped',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Coverage counts lines executed, not lines checked, so a line nothing observes still reports as covered. ' +
            'Even in mature suites an average of 34 percentage points of covered code is watched by no assertion, and ' +
            'that gap correlates strongly with worse fault detection. The tool has no way to report the difference.'
    },
    {
        setup: 'A tool writes tests for your service overnight. Coverage triples by morning.',
        question: 'What happens to the bugs testers find?',
        a: 'Triples as well',
        b: 'Rises slightly',
        c: 'Stays the same',
        e: 'Falls sharply',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Test Generation'],
        explanation: 'Automated generation raises coverage dramatically, by up to three times in controlled studies, and the ' +
            'number of bugs testers actually find does not move with it. Generated tests assert what the code already ' +
            'does, so they lock in behaviour rather than judge it. The coverage gain is real and the detection gain is ' +
            'not.'
    },
    {
        setup: 'You want to catch flaky tests early rather than waiting for a random red build.',
        question: 'Which tests should the detector run on?',
        a: 'The slowest tests',
        b: 'The whole suite',
        c: 'Newly added tests',
        e: 'The oldest tests',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Most flaky tests are flaky from the moment they are written, so running a detector over newly added and ' +
            'directly modified tests catches around 85% of them for a fraction of the cost. The remaining share turn ' +
            'flaky later through unrelated changes. Scanning the whole suite finds those too and costs far more, and ' +
            'age alone predicts nothing.'
    },
    {
        setup: 'Your suite has failed at random for months. A real failure appears today.',
        question: 'What does the team do with it?',
        a: 'Fix it',
        b: 'Revert it',
        c: 'Ignore it',
        e: 'Rerun it',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Flaky tests erode trust in the suite, and developers who meet them often become measurably more likely ' +
            'to dismiss a genuine failure as noise. That is the real cost of leaving flakiness alone. The signal still ' +
            'arrives and nobody acts on it, so the disciplined responses are what the team stops doing.'
    },
    {
        setup: 'Tests fail at random on your build server. A teammate blames the machines.',
        question: 'Where do most flaky failures come from?',
        a: 'Server hardware',
        b: 'Network capacity',
        c: 'The test code',
        e: 'Compiler versions',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Flakiness is dominated by a small number of causes in the tests themselves: waiting on something ' +
            'asynchronous, concurrency, depending on the order tests run in, and test infrastructure. Blaming the ' +
            'hardware is the common belief and it survives because it is never checked. Infrastructure load was ' +
            'measured and did not correlate with the flakiness rate.'
    },
    {
        setup: 'Your team argues about whether to review the code or to test it, and has time for one.',
        question: 'What does the evidence favour?',
        a: 'Review alone',
        b: 'Testing alone',
        c: 'Both together',
        e: 'Neither reliably',
        mmr: 250,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'No single defect-detection technique dominates, and the replicated experiments find combinations far ' +
            'more effective than any one technique used alone. Reading and testing find different faults rather than ' +
            'more of the same ones. Each works on its own, so the honest answer is not that neither does.'
    },
    {
        setup: 'A requirement is written wrongly. The feature is then built exactly to that wrong rule.',
        question: 'What catches a defect of that kind?',
        a: 'Unit testing',
        b: 'End-to-end testing',
        c: 'Inspection',
        e: 'Load testing',
        mmr: 250,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'Inspection is the better instrument for defects in requirements and design, and testing is the better ' +
            'instrument for defects in code. Every test here checks the code against the requirement, so a wrong ' +
            'requirement passes all of them. Reading the requirement is the only step that can find it.'
    },
    {
        setup: 'Your pipeline is red. A teammate says a red build always means the system is broken.',
        question: 'How many failures are not defects?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About a third',
        e: 'About half',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Measured across CI runs, about 18% of test suite executions fail. Roughly 13% of those failures are ' +
            'flaky, and about 26% of the rest come from broken or obsolete tests, so around a third of red builds say ' +
            'nothing about the system under test. Most failures are still real, which is why the rest must stay ' +
            'trustworthy.'
    },
    {
        setup: 'A test fails once and passes when rerun. Investigating it properly costs a developer an afternoon.',
        question: 'Why do teams rerun instead?',
        a: 'It fixes flakiness',
        b: 'It improves coverage',
        c: 'It costs less',
        e: 'It proves stability',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Rerunning a failed test automatically costs orders of magnitude less than investigating it by hand, so ' +
            'retrying is the economically rational first response. It is also diagnostically useless. It fixes nothing, ' +
            'it changes no coverage, and a test that passes on the second run has not been shown to be stable.'
    },
    {
        setup: 'Your build takes an hour because every change runs every test.',
        question: 'What cuts the wait without new hardware?',
        a: 'Longer timeouts',
        b: 'Fewer assertions',
        c: 'Test selection',
        e: 'Nightly builds',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Choosing the tests a change can affect, and running the most informative ones first, cuts feedback time ' +
            'substantially. Reported savings reach about 84% of execution time while still triggering roughly 90% of ' +
            'the failures. Longer timeouts and fewer assertions weaken the suite, and moving it to the night removes ' +
            'the feedback rather than shortening it.'
    },
    {
        setup: 'Two services are deployed separately. You add contract tests between them.',
        question: 'What do those tests establish?',
        a: 'Semantic correctness',
        b: 'Performance limits',
        c: 'Syntactic compatibility',
        e: 'Deployment order',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Contract Testing'],
        explanation: 'A consumer-driven contract test pins the shape of the messages two independently deployed services ' +
            'exchange, so an incompatible change is caught before staging. It says nothing about whether the behaviour ' +
            'behind that shape is right, nothing about speed, and nothing about ordering. It complements the other test ' +
            'levels rather than replacing them.'
    },
    {
        setup: 'Your team wants to run the tests most likely to fail first. A vendor offers a machine-learned model.',
        question: 'How does plain failure history compare?',
        a: 'Clearly worse',
        b: 'Slightly worse',
        c: 'Just as well',
        e: 'Far better',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Prioritisation'],
        explanation: 'Ordering tests by which of them failed recently frequently matches or beats the complex learned models ' +
            'in CI, and it needs no training and no coverage data. The catch is that it needs a failure history that ' +
            'exists, so new and restructured tests are invisible to it. It is competitive rather than uniformly ' +
            'superior.'
    },
];
exports.default = juniorTesterQuestions;
