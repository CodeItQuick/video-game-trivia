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
    {
        setup: 'Your team writes down the habits it believes make a good test. Someone checks them against the repositories.',
        question: 'What did the check find?',
        a: 'Firm support',
        b: 'Partial support',
        c: 'Absent support',
        e: 'Reversed support',
        mmr: 250,
        tags: ['Test Design & Structure', 'Test Quality'],
        explanation: 'A survey of 261 practitioners produced 29 hypotheses about what makes a test case good. When eight of ' +
            'them were checked against open-source repositories, none found support. That does not make the habits bad ' +
            'advice; it means nobody has shown they produce the outcome they promise, and belief is not evidence.'
    },
    {
        setup: 'A tool flags the classes that are hardest to test. Your lead expects the bugs to be in them.',
        question: 'What did measurement find?',
        a: 'A strong link',
        b: 'A weak link',
        c: 'No link',
        e: 'A reversed link',
        mmr: 250,
        tags: ['Test Design & Structure', 'Testability'],
        explanation: 'Across 1,115 Java repositories, testability smells did not correlate with test smells or with suite ' +
            'size, and no causal relationship with reported bugs was found. Developers expected otherwise, which is the ' +
            'finding: the perspective is widely held and the data does not carry it.'
    },
    {
        setup: 'You rename a class and its main attribute. You expect the tests to carry on unchanged.',
        question: 'What is most likely to break?',
        a: 'Nothing at all',
        b: 'The build script',
        c: 'The test suite',
        e: 'The documentation',
        mmr: 250,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'Measured across 615,196 test cases, most refactoring operations seldom break tests, and renames are the ' +
            'exception: renaming an attribute or a class has a markedly higher chance of breaking a suite. Adding a ' +
            'parameter or changing a return type breaks fewer tests but takes the most lines to repair.'
    },
    {
        setup: 'You refactor twenty methods. Your lead asks how many of them the existing regression tests actually cover.',
        question: 'Roughly what share is covered?',
        a: 'About four fifths',
        b: 'About a half',
        c: 'About a fifth',
        e: 'Almost all',
        mmr: 250,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'Only about 22% of refactored methods and fields were covered by an existing regression test, so most ' +
            'refactoring happens without a net. Refactorings were 8% of atomic changes yet touched 38% of the affected ' +
            'tests, so they are a small share of the work and a large share of the test churn.'
    },
    {
        setup: 'Your class talks to a message queue and also builds a Money object.',
        question: 'Which one gets the stand-in?',
        a: 'The Money object',
        b: 'Both of them',
        c: 'The message queue',
        e: 'Neither of them',
        mmr: 250,
        tags: ['Test Isolation', 'Test Doubles'],
        explanation: 'Developers replace by architectural role: infrastructure and external services are stood in for, and ' +
            'classes carrying a domain concept are deliberately left real. A queue is slow and outside your process. A ' +
            'Money object is fast, has no side effects, and replacing it removes the behaviour the test exists to check.'
    },
    {
        setup: 'Your company wants mutation testing on a codebase of two billion lines.',
        question: 'What makes that affordable?',
        a: 'Faster machines',
        b: 'Fewer tests',
        c: 'Changed code only',
        e: 'Weekly batches',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'What made it work at that scale was mutating only the code a review touched, filtering mutants ' +
            'unlikely to interest a developer, and capping mutants per line. That produces orders of magnitude fewer ' +
            'mutants. Buying hardware scales the cost with the codebase, and running less often only delays it.'
    },
    {
        setup: 'A tool offers to pick the best mutation operators so you run fewer mutants.',
        question: 'How does that compare with picking at random?',
        a: 'Far better',
        b: 'Clearly better',
        c: 'Barely better',
        e: 'Far worse',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'The theoretical ceiling for any selection strategy over random sampling is about 13%, and no strategy ' +
            'evaluated, including operator selection and stratified sampling, exceeded 5%. Some performed worse than ' +
            'random. Sampling mutants at random is a defensible default, and a strategy needs its own justification.'
    },
    {
        setup: 'Your suite meets every structural coverage rule your safety standard demands.',
        question: 'What can that suite still miss?',
        a: 'Nothing serious',
        b: 'Only rare paths',
        c: 'Real faults',
        e: 'Only slow code',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'A safety-critical C suite that already met its standard killed 82% of mutants, and 92% once equivalent ' +
            'and duplicate mutants were discounted. Killing the survivors grew the suite by 18%. Meeting a structural ' +
            'criterion says the code ran, and mutation testing found the checks that were missing behind it.'
    },
    {
        setup: 'You rank your tests to guess which are flaky. You may sort on one property of the test itself.',
        question: 'Which property should you sort on?',
        a: 'Assertion count',
        b: 'Author seniority',
        c: 'Test size',
        e: 'File location',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'Of the nineteen factors practitioners name, test case size and test case simplicity are the two that ' +
            'held up against the test artefacts, and average execution time correlates strongly elsewhere. Bigger tests ' +
            'touch more that can vary. Who wrote a test and where it lives predict nothing measured.'
    },
    {
        setup: 'A test seeds a random order id and asserts on the total. It fails about once a week.',
        question: 'What should you control first?',
        a: 'The thread count',
        b: 'The network',
        c: 'The random seed',
        e: 'The machine',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Determinism'],
        explanation: 'Ambient state is a flakiness cause in its own right, beside async wait and order dependency: a test ' +
            'reading the clock, a randomness API or the environment is non-deterministic by construction. Randomness and ' +
            'network APIs account for around 13% of Python flakiness, and fixing the seed makes the test answer the same ' +
            'way every run.'
    },
    {
        setup: 'A teammate closes a ticket saying the flaky test is fixed. You watch the test for a month.',
        question: 'What most likely happened to its failure rate?',
        a: 'It fell sharply',
        b: 'It fell slightly',
        c: 'It stayed put',
        e: 'It rose sharply',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Changes developers describe as fixing a flaky test frequently do not reduce that test\'s failure ' +
            'frequency at all, so the claim of a fix is not evidence of one. The only way to know is to measure the rate ' +
            'before and after. Some fixes do work, which is why watching is worth the month.'
    },
    {
        setup: 'Your team reviews a change and logs everything it found. Most items are not bugs.',
        question: 'What are those other findings?',
        a: 'Wasted effort',
        b: 'Style opinions',
        c: 'Evolvability defects',
        e: 'Duplicate reports',
        mmr: 250,
        tags: ['Strategy & Levels', 'Code Review'],
        explanation: 'About three quarters of what code review finds does not affect visible functionality. Those findings ' +
            'make the code easier to understand and change, which is a benefit no execution-based technique can deliver ' +
            'at all. Reviewers say defects are the point, and defects are the smaller half of what they produce.'
    },
    {
        setup: 'You review 800 lines in one hour and find little. A colleague suggests a slower pace.',
        question: 'What does the evidence recommend?',
        a: 'Two thousand lines',
        b: 'One thousand lines',
        c: 'Two hundred lines',
        e: 'Five thousand lines',
        mmr: 250,
        tags: ['Strategy & Levels', 'Code Review'],
        explanation: 'Reading at 200 lines an hour or slower, a reviewer found nearly two thirds of design defects and more ' +
            'than half of code defects, after controlling for the ability of the developer. Review rate is the process ' +
            'variable that moved the result, so pace is not a matter of taste.'
    },
    {
        setup: 'Two developers disagree about what makes code buggy. Each is certain and each cites their own work.',
        question: 'Where does that certainty come from?',
        a: 'Published research',
        b: 'Team convention',
        c: 'Personal experience',
        e: 'Tooling defaults',
        mmr: 250,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Developers hold strong beliefs about what drives quality and form them from personal experience rather ' +
            'than from research, and the beliefs do not necessarily match the evidence in the very project they work on. ' +
            'Practitioners also rate the beliefs of peers as more credible than empirical findings.'
    },
    {
        setup: 'A belief about what makes code bug-prone held firmly on your last project. It does not hold here.',
        question: 'What does that tell you?',
        a: 'A wrong belief',
        b: 'A different project',
        c: 'Two real effects',
        e: 'A failed measure',
        mmr: 250,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Checked across 300,000 changes, most widely held beliefs about bug-proneness hold sporadically: a large ' +
            'effect appears in one project or release and is absent in the next. The experience was real and so is its ' +
            'absence here, which is why effects need reporting with their context rather than as rules.'
    },
    {
        setup: 'Your build is red. You want to know what usually causes that, before you look.',
        question: 'Which category leads?',
        a: 'Compilation errors',
        b: 'Dependency errors',
        c: 'Test failures',
        e: 'Checkout errors',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Across Java projects on a hosted CI service, test failures are the largest error category, reaching ' +
            'over 80% of failures in some projects. The strongest predictor of the next result is the recent history: ' +
            'for most projects more than half of failed builds directly follow another failed build.'
    },
    {
        setup: 'Your team asks why the build breaks so often. Two answers come back, one technical and one social.',
        question: 'What is the technical answer?',
        a: 'Weak hardware',
        b: 'Poor tooling',
        c: 'Inadequate testing',
        e: 'Large commits',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Surveyed CI users name inadequate testing as the most common technical reason a build breaks and lack ' +
            'of time as the most common social one. The same survey found developers unsure whether a job failure ' +
            'represents a real failure, and reported a false sense of confidence when test results are trusted blindly.'
    },
    {
        setup: 'A job in your pipeline reports success. A teammate reruns it anyway.',
        question: 'What are they checking for?',
        a: 'A slow job',
        b: 'A flaky job',
        c: 'A silent failure',
        e: 'A stale cache',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Across 142,387 industrial jobs, 11% of successful jobs were rerun, and a third of those reruns came ' +
            'more than a day later. What they are looking for is a job marked successful that quietly skipped part of ' +
            'its work, which comes from artifact errors, caching errors and ignored exit codes.'
    },
    {
        setup: 'Two suites cover the same code. One holds twice as many assertions as the other.',
        question: 'Which suite finds more faults?',
        a: 'The shorter suite',
        b: 'Neither reliably',
        c: 'The asserting suite',
        e: 'Both equally',
        mmr: 250,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'The number of assertions in a suite correlates strongly with how many faults it detects, and it is ' +
            'that factor rather than the number of tests which explains why bigger suites look better. Two suites can ' +
            'run identical lines and differ entirely in what they notice.'
    },
    {
        setup: 'A test calls the code and asserts nothing. It fails only when something throws.',
        question: 'What share of faults does that catch?',
        a: 'About half',
        b: 'About a third',
        c: 'About a tenth',
        e: 'Almost all',
        mmr: 250,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'Leaving the runtime to be the oracle caught under 11% of faults in a controlled comparison. Adding ' +
            'runtime assertions caught about 53% of what it missed. A test with no check is not worthless, and it is ' +
            'close to it.'
    },
    {
        setup: 'A colleague asserts on the whole returned object in every test, to be thorough.',
        question: 'What does that extra checking buy?',
        a: 'Far more failures',
        b: 'Twice the failures',
        c: 'Slightly more failures',
        e: 'Zero extra failures',
        mmr: 250,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'Checking part of the output state revealed nearly as many failures as checking all of it, and ' +
            'checking less frequently was about as effective as checking more often. The gain from exhaustive checking ' +
            'is real and small, and it is paid for in tests that are harder to read and to keep.'
    },
    {
        setup: 'A test asserts on a timestamp the code generated. Nothing in the test decides that value.',
        question: 'What is that assertion?',
        a: 'Thorough',
        b: 'Redundant',
        c: 'Brittle',
        e: 'Flaky',
        mmr: 250,
        tags: ['Test Isolation', 'Assertions'],
        explanation: 'An assertion that depends on a value the test does not control is brittle by construction: it will ' +
            'change when something unrelated changes. Automated analysis of over 4,000 real tests found 164 such ' +
            'assertions and 1,618 tests supplying inputs that no assertion ever checked.'
    },
    {
        setup: 'Your Android GUI tests need changing almost every release. You classify why.',
        question: 'What causes most of the changes?',
        a: 'Application logic',
        b: 'Test logic',
        c: 'Interface changes',
        e: 'Framework upgrades',
        mmr: 250,
        tags: ['Test Isolation', 'Test Fragility'],
        explanation: 'Around 70% of the modifications to GUI test methods are induced by changes to the interface rather ' +
            'than to the application logic, and GUI-related causes appear in about 55% of modified test methods. The ' +
            'test is coupled to how the screen is arranged, which changes for reasons that have nothing to do with it.'
    },
    {
        setup: 'Your team lets GUI test maintenance pile up for a quarter, then fixes everything at once.',
        question: 'What does that cost compared with fixing continuously?',
        a: 'Rather less',
        b: 'Broadly equal',
        c: 'Rather more',
        e: 'Nothing extra',
        mmr: 250,
        tags: ['Test Isolation', 'Test Fragility'],
        explanation: 'Frequent maintenance of automated GUI tests is measurably less costly than infrequent big-bang ' +
            'maintenance, and writing a new script costs more than maintaining an existing one. Deferring the work ' +
            'compounds it, because each deferred change makes the next one harder to attribute.'
    },
    {
        setup: 'A teammate says a test that runs the buggy line will find the bug.',
        question: 'What else must be true?',
        a: 'Covered lines',
        b: 'Fast execution',
        c: 'Observed results',
        e: 'Isolated state',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'A fault is found only if the code runs and something notices the wrong result. Leaving that to the ' +
            'runtime alone catches under 11% of faults, and in mature suites a large share of covered code is watched by ' +
            'no oracle at all. Running the line is half of the requirement and gets all of the attention.'
    },
    {
        setup: 'Your coverage report is at 90% and your team wants a second number that means something different.',
        question: 'Which number adds most?',
        a: 'Test count',
        b: 'Suite runtime',
        c: 'Mutation score',
        e: 'Branch coverage',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutation score predicts real fault-detection capability better than any coverage metric compared ' +
            'against it, because it asks whether a change to the code would be noticed rather than whether a line ran. ' +
            'Branch coverage is another structural measure and adds less than it appears to.'
    },
    {
        setup: 'Your suite runs in four minutes and your team wants to know if that is cheap or expensive.',
        question: 'What does an automatic rerun cost?',
        a: 'Dollars each',
        b: 'Cents each',
        c: 'Fractions each',
        e: 'Hours each',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'In one industrial project an automatic rerun cost a small fraction of a cent, while letting the ' +
            'pipeline fail and having a developer investigate cost several dollars. That gap is why rerunning is ' +
            'rational as a first response even though it diagnoses nothing.'
    },
    {
        setup: 'Your organisation asks what flaky tests are costing it in developer time over a year.',
        question: 'What share of productive time goes there?',
        a: 'Under one percent',
        b: 'About ten percent',
        c: 'A few percent',
        e: 'About a third',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'A five-year study of one commercial project put the cost at about 2.5% of productive developer time: ' +
            'roughly 1.1% investigating potentially flaky failures, 1.3% repairing them and 0.1% building tooling to ' +
            'watch them. Small as a percentage and large as a headcount.'
    },
    {
        setup: 'A test fails once in fifty runs. You are asked whether to fix it now or later.',
        question: 'What decides that?',
        a: 'The test age',
        b: 'The test author',
        c: 'The investigation cost',
        e: 'The failure count',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'The comparison that decides it is the cost of investigating against the cost of rerunning, and ' +
            'investigation is orders of magnitude dearer. Where reruns are cheap and investigation is not, deferring is ' +
            'defensible. What that buys is time, not a fix, because a claimed fix often does not lower the rate.'
    },
    {
        setup: 'A technique found real defects at your company and was dropped after three years anyway.',
        question: 'What most likely ended it?',
        a: 'Poor detection',
        b: 'Team turnover',
        c: 'Maintenance cost',
        e: 'Tool licensing',
        mmr: 250,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Visual GUI testing was adopted, shown to find defects, and abandoned after years of industrial use ' +
            'because its maintenance burden outweighed what it found. A technique earns its place on the balance of ' +
            'both, and finding defects is the half that gets measured in the pilot.'
    },
    {
        setup: 'Your team must choose between inspecting a design document and testing the code that implements it.',
        question: 'Which finds a wrong requirement?',
        a: 'Unit tests',
        b: 'Integration tests',
        c: 'Inspection',
        e: 'Either equally',
        mmr: 250,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'Inspection is the better instrument for defects in requirements and design, and testing is the ' +
            'better instrument for defects in code. Every test checks the code against the requirement, so a requirement ' +
            'that is wrong passes all of them.'
    },
    {
        setup: 'You are asked why two teams running the same practice report different results.',
        question: 'What explains it best?',
        a: 'Reporting error',
        b: 'Team skill',
        c: 'Different context',
        e: 'Publication bias',
        mmr: 250,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Most widely held beliefs about what drives quality hold sporadically: an effect that is large in one ' +
            'project or release is absent in the next. Both teams can be reporting honestly, which is why an effect is ' +
            'worth reporting with the conditions it held under.'
    },
    {
        setup: 'Your pipeline reruns a failed job automatically and it passes. The build goes green.',
        question: 'What has been established?',
        a: 'The code works',
        b: 'The test works',
        c: 'Very little',
        e: 'The machine failed',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'A rerun that passes tells you the failure was not deterministic and nothing else. Reaching real ' +
            'confidence that a passing test is not flaky took around 170 reruns on average. Rerunning is cheap and ' +
            'rational; treating a green rerun as evidence is where it goes wrong.'
    },
    {
        setup: 'You want faster CI feedback and your suite already runs on every commit.',
        question: 'Which change keeps the coverage?',
        a: 'Deleting slow tests',
        b: 'Running weekly',
        c: 'Selecting tests',
        e: 'Sampling tests',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Choosing the tests a change can affect cuts execution time substantially, with reported savings ' +
            'around 84% while still triggering roughly 90% of failures. Deleting and sampling both drop coverage ' +
            'permanently, and running weekly keeps everything and removes the feedback.'
    },
    {
        setup: 'Your team is told compilation is the biggest cause of CI failure. You check your own logs.',
        question: 'What do open-source projects show?',
        a: 'Compilation leads',
        b: 'Checkout leads',
        c: 'Testing leads',
        e: 'Nothing leads',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Across open-source Java projects, test failures are the largest single category of build failure and ' +
            'can exceed 80%. In industrial projects with hardware in the loop the split moves, with compilation at 47% ' +
            'and testing at 36%, so the answer depends on the pipeline and testing leads where it was studied here.'
    },
    {
        setup: 'Your team spends most of a sprint getting a test environment to stand up correctly.',
        question: 'How common is that experience?',
        a: 'Unusual',
        b: 'Occasional',
        c: 'Typical',
        e: 'Unheard of',
        mmr: 250,
        tags: ['Test Isolation', 'Test Environments'],
        explanation: 'Defining, setting up and maintaining a test environment is a recurring source of pitfalls and a major ' +
            'cost driver in test automation. It is one of the standard problems of the practice rather than a sign that ' +
            'your team is doing something unusual.'
    },
    {
        setup: 'You must choose which test environment problem to fix first, and everything looks technical.',
        question: 'What usually decides success?',
        a: 'Hardware capacity',
        b: 'Tool selection',
        c: 'Organisational fit',
        e: 'Network speed',
        mmr: 250,
        tags: ['Test Isolation', 'Test Environments'],
        explanation: 'Across five large companies, successful test environments depended first on things outside the ' +
            'environment: alignment with the business strategy, the test organisation and the testability of the ' +
            'product. Capability, usability and stability were optimised after those were right.'
    },
    {
        setup: 'A hand-written stand-in returns a fixed list. Six months later the real service returns pages.',
        question: 'What happens to those tests?',
        a: 'They fail loudly',
        b: 'They slow down',
        c: 'They pass wrongly',
        e: 'They stop running',
        mmr: 250,
        tags: ['Test Isolation', 'Test Doubles'],
        explanation: 'A double keeps answering the way it always did, so every test using it keeps passing while the real ' +
            'behaviour has moved. Test doubles are measured introducing both smells and outright mistakes into test ' +
            'code, and this is the failure mode that never announces itself.'
    },
    {
        setup: 'Two tools generate tests for the same class. One scores higher on coverage, the other finds more faults.',
        question: 'Which tool should you pick?',
        a: 'The coverage tool',
        b: 'The faster tool',
        c: 'Neither automatically',
        e: 'The newer tool',
        mmr: 250,
        tags: ['Test Design & Structure', 'Test Generation'],
        explanation: 'Compared head to head, generation tools differ sharply on coverage, mutation score, suite size, ' +
            'readability and real fault detection, and no single tool leads on all of them. The choice is a trade-off ' +
            'against what you need, which is why the tools have not converged.'
    },
    {
        setup: 'You inherit a suite where almost every test class carries at least one smell.',
        question: 'How unusual is that suite?',
        a: 'Highly unusual',
        b: 'Mildly unusual',
        c: 'Entirely normal',
        e: 'Structurally impossible',
        mmr: 250,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Around 86% of JUnit test classes carry at least one smell by the standard detection rules, so a ' +
            'smelly suite is the ordinary case rather than a sign of neglect. Their measured cost is comprehension of ' +
            'both the test code and the production code it exercises.'
    },
    {
        setup: 'Your team asks whether adding more test cases or better checks would help most.',
        question: 'Which one moves detection?',
        a: 'More cases',
        b: 'Faster cases',
        c: 'Better checks',
        e: 'Fewer cases',
        mmr: 250,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'Assertion count correlates strongly with a suite\'s effectiveness and explains why larger suites ' +
            'appear better. Cases without checks raise coverage and leave detection where it was, which is exactly what ' +
            'automatically generated suites demonstrate.'
    },
    {
        setup: 'Your coverage sits at 60% and your manager asks what raising it to 70% will prevent.',
        question: 'What can you honestly say?',
        a: 'Many defects',
        b: 'Some defects',
        c: 'Negligible defects',
        e: 'Countless defects',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Detection rises sharply only as coverage approaches very high levels, so a step in the middle of the ' +
            'range buys little. Coverage is useful for finding the parts nothing reaches and is not a valid target, ' +
            'which is the distinction the request quietly skips.'
    },
    {
        setup: 'A generator writes two thousand tests overnight and every one of them passes.',
        question: 'What did those tests record?',
        a: 'Correct behaviour',
        b: 'Expected behaviour',
        c: 'Current behaviour',
        e: 'Broken behaviour',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Test Generation'],
        explanation: 'With no specification, a generated test asserts whatever the code does today, so it pins the present ' +
            'behaviour rather than the intended one. That is why generation triples coverage without changing the ' +
            'number of bugs testers find.'
    },
    {
        setup: 'Your suite is a hundred tests and your lead asks which single metric to watch.',
        question: 'Which metric misleads least?',
        a: 'Line coverage',
        b: 'Test count',
        c: 'Mutation score',
        e: 'Suite runtime',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutation score asks whether a change to the code would be noticed, which is closer to what a suite ' +
            'is for than whether a line ran. It predicts real fault detection better than the coverage metrics compared ' +
            'against it, and it costs more to compute, which is the trade.'
    },
    {
        setup: 'A teammate says your distributed tests will be flakier because there are more moving parts.',
        question: 'What did one product measure?',
        a: 'Markedly flakier',
        b: 'Mildly flakier',
        c: 'Less flaky',
        e: 'Equally flaky',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'In one large industrial product the distributed tests had a lower flaky failure rate than the ' +
            'non-distributed ones, and the memory and processor a test needed showed no clear relationship. Execution ' +
            'time was the strong correlate, not architectural complexity.'
    },
    {
        setup: 'Your longest test runs for four minutes and fails at random about once a week.',
        question: 'What should you try first?',
        a: 'More retries',
        b: 'Faster machines',
        c: 'Smaller tests',
        e: 'Permanent quarantine',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'Average execution time is the test characteristic most strongly correlated with flakiness rate, and ' +
            'splitting long-running tests is the mitigation reported as effective. Splitting also narrows what has to be ' +
            'rerun after a flaky failure, though each split carries its own setup cost.'
    },
    {
        setup: 'You have twelve flaky tests. Someone suggests fixing them one at a time in ticket order.',
        question: 'What should you do instead?',
        a: 'Fix the oldest',
        b: 'Fix the newest',
        c: 'Group by cause',
        e: 'Fix the slowest',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Roughly three quarters of flaky tests belong to a group sharing a root cause, so one fix can clear ' +
            'several tests. Working in ticket order treats symptoms in an arbitrary sequence and pays the investigation ' +
            'cost repeatedly for the same underlying problem.'
    },
    {
        setup: 'Your team starts testing a machine-learning component the way it tests ordinary code.',
        question: 'Where does the difficulty move?',
        a: 'To execution',
        b: 'To assertions',
        c: 'To the data',
        e: 'To the tooling',
        mmr: 250,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'Practitioners testing machine-learning systems report the hard parts as collecting test data, ' +
            'entanglement between components, and regression in model performance. Running the tests is not what makes ' +
            'it difficult, which is why the usual test tooling helps less than expected.'
    },
    {
        setup: 'Some defects only appear in production, on real data your test environment never holds.',
        question: 'What is the recognised response?',
        a: 'More unit tests',
        b: 'Longer staging',
        c: 'Field testing',
        e: 'Bigger environments',
        mmr: 250,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'Testing in the deployed environment to reveal what in-house testing cannot is an established family ' +
            'of techniques with a surveyed body of approaches behind it. It is a recognised answer to a real limit ' +
            'rather than an admission that the earlier testing was inadequate.'
    },
    {
        setup: 'Your team assumes every developer runs the tests in their editor before pushing.',
        question: 'How many actually do?',
        a: 'Almost all',
        b: 'Almost none',
        c: 'About half',
        e: 'Every junior',
        mmr: 250,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Monitored over 2.5 years across 2,443 engineers, half of developers did not run tests in the IDE at ' +
            'all, and most programming sessions ended without a test execution. Those who did test tended to do it ' +
            'extensively, so the practice is concentrated rather than spread.'
    },
    {
        setup: 'Your pipeline is red and you must tell leadership what fraction of red builds are real defects.',
        question: 'What is the honest figure?',
        a: 'Nearly all',
        b: 'About two thirds',
        c: 'About a third',
        e: 'Almost none',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'About 18% of suite executions fail, roughly 13% of those failures are flaky and about 26% of the ' +
            'rest come from broken or obsolete tests, so roughly a third say nothing about the system. Two thirds do, ' +
            'which is why the signal is worth keeping honest.'
    },
    {
        setup: 'Your suite runs an hour on every commit and your team wants both speed and coverage.',
        question: 'What combination is supported?',
        a: 'Selection and deletion',
        b: 'Sampling and retries',
        c: 'Selection and prioritisation',
        e: 'Batching and deletion',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Selecting the tests a change can affect and ordering the rest by how likely they are to fail cuts ' +
            'feedback time substantially, with reported savings around 84% while still triggering roughly 90% of the ' +
            'failures. Deleting and sampling drop coverage permanently instead.'
    },
    {
        setup: 'You already run tests in parallel across eight machines and want another improvement that stacks.',
        question: 'What stacks with parallel execution?',
        a: 'More machines',
        b: 'Longer timeouts',
        c: 'Prioritisation',
        e: 'Fewer tests',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Parallel Execution'],
        explanation: 'Parallelising execution and prioritising tests are orthogonal optimisations that combine, and under ' +
            'parallel execution cost-aware prioritisation outperformed the other techniques compared. More machines buy ' +
            'a constant factor and change nothing about the order failures arrive in.'
    },
    {
        setup: 'A test uses single letters for its variables. A colleague rewrites them as words.',
        question: 'What does that change?',
        a: 'Nothing measurable',
        b: 'Execution speed',
        c: 'Defect-finding speed',
        e: 'Compilation time',
        mmr: 250,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Professional developers located defects about 19% faster with word identifiers than with single ' +
            'letters or abbreviations, and letters and abbreviations did not differ from each other. Renaming is not ' +
            'decoration; it is the difference between reading and decoding.'
    },
    {
        setup: 'Two developers on your team independently name the same helper. You expect them to agree.',
        question: 'How often do they match?',
        a: 'Near-certain agreement',
        b: 'Frequent agreement',
        c: 'Rare agreement',
        e: 'Total agreement',
        mmr: 250,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Across 47 naming scenarios the median probability that two developers chose the same name was about ' +
            '7%. A given name is still usually understood by the majority, so the disagreement is about production ' +
            'rather than comprehension, and it is why naming conventions have to be explicit.'
    },
    {
        setup: 'Your team removes every test whose coverage another test already provides.',
        question: 'What can that cost you?',
        a: 'Only runtime',
        b: 'Only coverage',
        c: 'Real fault detection',
        e: 'Nothing at all',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Measured against real failing builds rather than seeded faults, reduced suites missed every fault ' +
            'the original caught in up to 52% of failed builds. Two tests can cover identical lines and still differ in ' +
            'what they check, so covering nothing new is not the same as adding nothing.'
    },
    {
        setup: 'You must shrink a suite and keep as much fault detection as you can.',
        question: 'What should you keep?',
        a: 'Only unique tests',
        b: 'Only fast tests',
        c: 'Some redundant tests',
        e: 'Only new tests',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Deliberately retaining tests that a coverage criterion calls redundant recovers much of the ' +
            'detection that minimisation loses, and costs only a little of the reduction. The redundancy is redundant ' +
            'with respect to the criterion, not with respect to what the tests actually check.'
    },
    {
        setup: 'After reducing your suite, a failure appears and you try to work out which line caused it.',
        question: 'What else did the reduction affect?',
        a: 'Nothing further',
        b: 'Only the runtime',
        c: 'Fault localisation',
        e: 'Only coverage',
        mmr: 250,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Reduction degrades the ability to localise a fault as well as the ability to detect one, and by how ' +
            'much depends on the strategy used. Localisation techniques work from the pattern of which tests pass and ' +
            'fail, so removing tests removes the evidence they were reading.'
    },
    {
        setup: 'You join a project and are handed its test suite to read before touching anything.',
        question: 'What most reduces your reading time?',
        a: 'Shorter tests',
        b: 'Faster hardware',
        c: 'Project knowledge',
        e: 'Newer tooling',
        mmr: 250,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Prior knowledge of the software project decreased the total time developers spent reading a test ' +
            'suite. Experience with the language shifted where that time went, between the arrange and assert sections, ' +
            'and experience with automated tests predicted the ability to extend the suite afterwards.'
    },
    {
        setup: 'A test asserts on a value the code generated from the current time.',
        question: 'What have you built in?',
        a: 'A slow test',
        b: 'A thorough test',
        c: 'A brittle test',
        e: 'A duplicate test',
        mmr: 250,
        tags: ['Test Isolation', 'Assertions'],
        explanation: 'An assertion depending on a value the test does not control will change when something unrelated ' +
            'changes. Analysis of over 4,000 real tests found 164 such assertions, alongside 1,618 tests supplying ' +
            'inputs that no assertion ever looked at.'
    },
    {
        setup: 'Your manager wants the money spent on unit tests justified against the defects they prevent.',
        question: 'What has one industrial study found?',
        a: 'Savings dominated',
        b: 'Both matched exactly',
        c: 'Costs dominated',
        e: 'Nothing was measurable',
        mmr: 250,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'In at least one industrial context the monetary cost of writing the unit tests exceeded the ' +
            'savings from the defects they prevented. Elsewhere, in safety-related projects, the perceived cost was ' +
            'found exaggerated against the benefit. What a defect costs where you are is what decides it.'
    },
    {
        setup: 'You want your tests to survive a rename of the class they exercise.',
        question: 'What should they use?',
        a: 'Private methods',
        b: 'Internal fields',
        c: 'Public methods',
        e: 'Reflective access',
        mmr: 250,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'Renaming a class or an attribute is the refactoring most likely to break a suite, and about 28% of ' +
            'Java projects contain tests that reach past the public API to non-public methods. Going through the public ' +
            'surface is what lets the inside move without the tests noticing.'
    },
    {
        setup: 'A colleague says a green suite proves the feature works.',
        question: 'What does it actually prove?',
        a: 'Correct behaviour',
        b: 'Adequate coverage',
        c: 'Checked behaviour',
        e: 'Fast execution',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'A green suite proves that whatever the tests check came out as expected. Coverage counts lines ' +
            'executed rather than lines checked, and in mature suites a large share of covered code is watched by no ' +
            'assertion, so the gap between what ran and what was verified is where the surprises live.'
    },
    {
        setup: 'Your mutation run reports twelve surviving mutants and you can only look at a few.',
        question: 'What should you look for first?',
        a: 'The newest mutants',
        b: 'The fastest mutants',
        c: 'Behaviour changes',
        e: 'The largest mutants',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Many survivors are equivalent, redundant or simply uninteresting, so the ones worth reading are ' +
            'those where the mutation changes behaviour a user could notice. Filtering for that is what made mutation ' +
            'testing usable at very large scale rather than a report nobody opened.'
    },
    {
        setup: 'A generated suite reaches 90% coverage on your service overnight.',
        question: 'What has not been generated?',
        a: 'The inputs',
        b: 'The execution',
        c: 'The expectations',
        e: 'The coverage',
        mmr: 250,
        tags: ['Coverage & Mutation', 'Test Generation'],
        explanation: 'Generation supplies inputs and reaches the code. What it cannot supply without a specification is ' +
            'what the answer should be, so a developer still has to write or verify the oracle. That is why coverage ' +
            'triples and the number of bugs found does not move.'
    },
    {
        setup: 'A test in your suite fails once a fortnight and nobody can reproduce it.',
        question: 'What is the cheapest first check?',
        a: 'New machines',
        b: 'Code review',
        c: 'Ambient inputs',
        e: 'Full rewrite',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Determinism'],
        explanation: 'The clock, randomness APIs and the environment make a test non-deterministic by construction, and ' +
            'they are cheap to check because the test either reads them or it does not. Controlling those APIs finds ' +
            'such tests far more efficiently than rerunning, which needs around 170 runs for confidence.'
    },
    {
        setup: 'Your team quarantines every test that has ever failed at random.',
        question: 'What does that policy cost?',
        a: 'Nothing at all',
        b: 'Only runtime',
        c: 'Real coverage',
        e: 'Only tooling',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'A quarantined test stops reporting, so whatever it was checking is no longer checked. Quarantine ' +
            'and blanket retrying are the common industrial responses to flakiness, and the effective ones reported are ' +
            'root-cause categorisation, stable infrastructure and explicit team guidelines.'
    },
    {
        setup: 'A test fails on the build server and passes on your laptop, every time.',
        question: 'What should you suspect?',
        a: 'Compiler bugs',
        b: 'Real defects',
        c: 'Environment differences',
        e: 'Network latency',
        mmr: 250,
        tags: ['Flakiness & Reliability', 'Test Environments'],
        explanation: 'A result that is consistent on each machine and different between them is a difference in the ' +
            'environment rather than non-determinism. Defining and maintaining test environments is a recognised cost ' +
            'driver and a common source of exactly this pitfall.'
    },
    {
        setup: 'Your team argues about whether to write the test before the code.',
        question: 'Which factor carries the effect?',
        a: 'Writing tests first',
        b: 'Writing tests last',
        c: 'Small even steps',
        e: 'Pair programming',
        mmr: 250,
        tags: ['Strategy & Levels', 'TDD'],
        explanation: 'Granularity and uniformity of the development steps predict quality and productivity, while the ' +
            'test-first ordering does not. Across the accumulated studies the effect on external quality is small and ' +
            'positive, and the effect on productivity is close to nothing.'
    },
    {
        setup: 'Your manager asks which testing technique your team should standardise on.',
        question: 'What should you recommend?',
        a: 'Unit testing',
        b: 'Exploratory testing',
        c: 'Combined techniques',
        e: 'Automated testing',
        mmr: 250,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'No single defect-detection technique dominates: code reading, functional testing and structural ' +
            'testing find broadly similar numbers of faults and their relative effectiveness depends on the program and ' +
            'the fault type. Combinations are consistently far more effective than any one alone.'
    },
];
exports.default = juniorTesterQuestions;
