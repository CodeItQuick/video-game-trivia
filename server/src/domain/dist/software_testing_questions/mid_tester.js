"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midTesterQuestions = [
    {
        setup: 'A colleague mocks every collaborator of the class under test, down to the value objects and domain entities.',
        question: 'What does that suite look like six months on?',
        a: 'Faster to run',
        b: 'Largely unchanged',
        c: 'Welded to internals',
        e: 'More reliable overall',
        mmr: 300,
        tags: ['Test Isolation', 'Mocking'],
        explanation: 'Mocking increases coupling between test and production code. A mock introduced with a test persists for that ' +
            'test\'s whole lifetime and forces test changes whenever the production code moves, which is the opposite of set ' +
            'and forget. Teams that mock deliberately fake infrastructure and external services, and leave classes holding ' +
            'domain concepts alone. The suite does run faster and touch less real infrastructure, but neither is what makes ' +
            'it painful to change.'
    },
    {
        setup: 'Your team adopts test-driven development, writing each test before the code it checks, and expects a large productivity gain.',
        question: 'What do the accumulated studies find?',
        a: 'Large quality gain',
        b: 'Large productivity gain',
        c: 'Small quality gain',
        e: 'Small productivity loss',
        mmr: 300,
        tags: ['Strategy & Levels', 'TDD'],
        explanation: 'Across the accumulated studies test-driven development has a small positive effect on external quality and ' +
            'little to no effect on productivity. Both effects are larger in industry than in academia, and the quality gain ' +
            'grows with task size, so a large team-wide productivity jump is not what the evidence supports. The effect is ' +
            'real, though, so writing it off as nothing is equally wrong.'
    },
    {
        setup: 'Your team replaces awkward dependencies with hand-written test doubles wherever a test is hard to set up.',
        question: 'What do the doubles bring with them?',
        a: 'Guaranteed isolation',
        b: 'Faster feedback',
        c: 'New test smells',
        e: 'Better coverage',
        mmr: 300,
        tags: ['Test Isolation', 'Test Doubles'],
        explanation: 'Test doubles are test code, and like any test code they can carry smells and outright mistakes of their own. ' +
            'A double is written once and then trusted, so a mistake inside one is easy to miss and can make a test pass ' +
            'while the real collaborator would have failed it. Doubles do often make a test faster and easier to set up, ' +
            'but neither speed nor coverage is what they quietly add.'
    },
    {
        setup: 'You have copy-pasted the same test six times, and a teammate says duplicated setup is rare in real suites.',
        question: 'How many JUnit test classes carry at least one smell?',
        a: 'Around 10%',
        b: 'Around 25%',
        c: 'Around 86%',
        e: 'Around 95%',
        mmr: 300,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Test smells are highly prevalent: around 86% of JUnit test classes carry at least one, so a duplicated test ' +
            'body is the norm rather than the exception. Their presence is not cosmetic either, since it substantially ' +
            'degrades comprehension of the test code and of the production code it exercises. Treating this as a rare ' +
            'problem badly understates how much of a suite is affected.'
    },
    {
        setup: 'A test fails about one run in twenty, with no code changes and no pattern you can find.',
        question: 'Where should you look first?',
        a: 'Framework bugs',
        b: 'Machine load',
        c: 'Async waits',
        e: 'Recent merges',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Flakiness is pervasive across ecosystems and is dominated by a small number of root causes: waiting on async ' +
            'work, concurrency, tests that depend on running in a particular order, and test infrastructure. Machine ' +
            'capacity is where teams look first and is the folklore answer rather than the measured one. A failure one run ' +
            'in twenty means a red pipeline most days on a suite of any size, so it is not close enough to reliable.'
    },
    {
        setup: 'Your team plans a cleanup sprint to remove test smells, assuming they creep in gradually as tests are edited.',
        question: 'When are test smells usually introduced?',
        a: 'During later edits',
        b: 'During code review',
        c: 'At first commit',
        e: 'At release time',
        mmr: 300,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Test smells are usually there from the moment the test code is first committed, and they survive a long time ' +
            'afterwards. Most removals happen as a by-product of other maintenance rather than as deliberate refactoring, ' +
            'so a cleanup sprint aimed at gradual creep is aimed at the wrong moment. The leverage is at the point the test ' +
            'is written, in review of new test code.'
    },
    {
        setup: 'You are choosing how to integrate modules for testing, and a teammate says the order makes no measurable difference.',
        question: 'Which strategy corrected the most defects?',
        a: 'Bottom-up integration',
        b: 'Big-bang integration',
        c: 'Top-down integration',
        e: 'Random integration',
        mmr: 300,
        tags: ['Strategy & Levels', 'Integration Testing'],
        explanation: 'Integration strategy does affect defect detection, and top-down integration corrected the most defects of the ' +
            'strategies compared. The same work found no advantage either way for spot unit testing, so the order of ' +
            'integration mattered where the presence of extra unit tests did not. Saying the order makes no difference is ' +
            'the belief the measurement contradicts.'
    },
    {
        setup: 'You are ranking your suite to find which tests are most likely to be flaky, and want one characteristic to sort on.',
        question: 'Which characteristic correlates most strongly?',
        a: 'Assertion count',
        b: 'Test age',
        c: 'Execution time',
        e: 'File size',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'Average test execution time is the test characteristic most strongly correlated with flakiness rate, and ' +
            'splitting long-running tests is an effective mitigation. Infrastructure load, the characteristic teams reach ' +
            'for first, was not correlated at all. Size and age of the test file say nothing useful here, so sorting on ' +
            'them ranks noise.'
    },
    {
        setup: 'Your team believes it spends about half of its working time on testing.',
        question: 'What did measurement of real developers show?',
        a: 'About half',
        b: 'About three quarters',
        c: 'About a quarter',
        e: 'Nearly all',
        mmr: 300,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Developers substantially over-estimate how much they test. Asked, they say about half their time; measured, it ' +
            'is about a quarter. Half do not run tests in the IDE at all, and test-driven development is not widely ' +
            'practised. The gap matters because a team planning on its own estimate is planning on roughly double the ' +
            'testing it actually does.'
    },
    {
        setup: 'You spend your first test cases on 0, -1 and the maximum allowed value, skipping typical mid-range numbers.',
        question: 'Why do the edges earn that priority?',
        a: 'Cheaper execution',
        b: 'Tool defaults',
        c: 'Higher defect yield',
        e: 'Style requirements',
        mmr: 300,
        tags: ['Test Design & Structure', 'Edge Cases'],
        explanation: 'Boundary inputs find faults at a far higher rate per test case than either equivalence partitioning or random ' +
            'testing. Random testing needed roughly 8 cases to match equivalence partitioning and roughly 50,000 to match ' +
            'boundary value analysis, so the difference is defects per case rather than cost per case. No single technique ' +
            'dominates everywhere, since relative effectiveness depends on the program and the fault type, but that is a ' +
            'reason to combine techniques rather than to skip the edges.'
    },
    {
        setup: 'A tool reports test smells in most of your files. Your team plans a sprint to remove every one.',
        question: 'What do the studies find about that effort?',
        a: 'Large defect reduction',
        b: 'Faster test runs',
        c: 'Little measurable effect',
        e: 'Higher line coverage',
        mmr: 300,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Most individual smell types have only a minimal effect on post-release defects, and the detection rules ' +
            'themselves are widely judged too strict and poorly matched to what maintainers care about. A sprint spent ' +
            'clearing every flagged instance buys little. Removing a smell changes neither runtime nor coverage.'
    },
    {
        setup: 'Your Java suite is full of fixture smells. A teammate rebuilds one module in Scala with ScalaTest.',
        question: 'What happens to those smells?',
        a: 'They spread further',
        b: 'They stay put',
        c: 'They largely disappear',
        e: 'They become defects',
        mmr: 300,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'The smell catalogue is partly an artefact of the framework it was built against. Under a framework with ' +
            'better fixture reuse the fixture-related smells largely stop existing, and measured diffusion in Scala ' +
            'projects is low. That is a property of the framework rather than of the developers, so nothing about the ' +
            'code turns into a defect.'
    },
    {
        setup: 'Researchers looked at which dependencies developers actually replace with a stand-in object.',
        question: 'Which kind is left alone?',
        a: 'External services',
        b: 'Network clients',
        c: 'Domain objects',
        e: 'File systems',
        mmr: 300,
        tags: ['Test Isolation', 'Mocking'],
        explanation: 'Mocking follows architectural role. What gets replaced is the dependency that makes a test hard to set ' +
            'up, which is infrastructure, external services, network clients and the file system. Classes that carry a ' +
            'domain concept are deliberately kept real, because replacing them would remove the behaviour the test ' +
            'exists to check.'
    },
    {
        setup: 'You add a mock, a scripted stand-in object, to one test today. The team keeps that test for three years.',
        question: 'What do the studies find about mocks?',
        a: 'Removed early',
        b: 'Replaced often',
        c: 'Kept forever',
        e: 'Rewritten yearly',
        mmr: 300,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'A mock introduced with a test is kept for the whole life of that test. It records how the production ' +
            'code calls its collaborator, so it also forces the test to change whenever that production code changes. ' +
            'Mocks are rarely swapped back for the real dependency, and they add test changes rather than removing ' +
            'them.'
    },
    {
        setup: 'A hand-written stand-in returns a value the real service never returns. Every test using it passes.',
        question: 'What is the suite proving?',
        a: 'Real behaviour',
        b: 'Partial behaviour',
        c: 'Invented behaviour',
        e: 'Faster behaviour',
        mmr: 300,
        tags: ['Test Isolation', 'Test Doubles'],
        explanation: 'A test double is code, and studies of double usage report doubles introducing both smells and outright ' +
            'mistakes into test code. A double that answers something the real dependency never answers turns the suite ' +
            'into a check of the double. Nothing about the real service has been exercised, so the pass is not partial ' +
            'evidence.'
    },
    {
        setup: 'Your manager calls unit testing too expensive to justify on a safety-related project.',
        question: 'What did measurement of such projects find?',
        a: 'The cost understated',
        b: 'The benefit overstated',
        c: 'The cost exaggerated',
        e: 'The benefit unmeasured',
        mmr: 300,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'In safety-related industrial projects the perceived cost of unit testing is exaggerated relative to the ' +
            'defects it detects. The benefit was measured rather than assumed, which is what makes the comparison ' +
            'possible. The finding is about perception running ahead of the measured cost, not about the benefit being ' +
            'inflated.'
    },
    {
        setup: 'A team measures what its unit tests cost to write and what the defects they caught would have cost.',
        question: 'What has at least one industrial study found?',
        a: 'Testing paid off',
        b: 'Costs matched savings',
        c: 'Costs beat savings',
        e: 'Costs were negligible',
        mmr: 300,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'In at least one industrial context the monetary cost of writing the unit tests exceeded the savings ' +
            'from the defects they prevented. That is a single context and not a general rule, which is exactly why it ' +
            'is worth knowing: the answer depends on the defect cost in your setting rather than on the practice ' +
            'itself.'
    },
    {
        setup: 'Half of your flaky tests contain a duplicated sleep or a shared fixture.',
        question: 'What happened when those smells were refactored?',
        a: 'Flakiness increased',
        b: 'Flakiness stayed',
        c: 'Flakiness disappeared',
        e: 'Flakiness moved',
        mmr: 300,
        tags: ['Test Isolation', 'Test Smells'],
        explanation: 'Flakiness and test smells overlap causally. In one study 54% of flaky tests contained a smell capable ' +
            'of causing the flakiness, and refactoring that smell removed the flakiness in every one of those cases. ' +
            'The smell was the cause rather than a marker, so the failure did not reappear elsewhere.'
    },
    {
        setup: 'A developer marks a commit as fixing a flaky test. The test still fails sometimes afterwards.',
        question: 'How common is that outcome?',
        a: 'Never',
        b: 'Rarely',
        c: 'Frequently',
        e: 'Always',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Changes that developers describe as fixing a flaky test frequently do not reduce that test\'s failure ' +
            'frequency at all. A claimed fix is therefore not evidence of a fix, and the only way to know is to measure ' +
            'the failure rate before and after. Some fixes do work, so the outcome is common rather than universal.'
    },
    {
        setup: 'A test has passed ten times in a row. You want 95% confidence that it is not flaky.',
        question: 'How many reruns does that take?',
        a: 'Under ten',
        b: 'Around fifty',
        c: 'Over one hundred',
        e: 'Around thirty',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Rerunning is an expensive way to establish that a test is stable. Reaching 95% confidence that a ' +
            'passing test is not flaky took an average of about 170 reruns in the measured study. A handful of green ' +
            'runs says almost nothing, which is why detection strategies aim at the causes rather than at repetition.'
    },
    {
        setup: 'A large company runs mutation testing on every change and shows developers the mutants their tests missed.',
        question: 'What changed in developer behaviour?',
        a: 'Fewer tests',
        b: 'Unchanged habits',
        c: 'More tests',
        e: 'Slower reviews',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Deployed at scale with mutant filtering, mutation testing changed what developers did: they wrote more ' +
            'tests and left fewer surviving mutants behind. The surviving mutants also turned out to be coupled with ' +
            'real high-priority faults. The study reports no comparison against not deploying it, so the size of the ' +
            'effect is less certain than its direction.'
    },
    {
        setup: 'You run mutation testing twice on the same suite, each run using a different set of mutation operators.',
        question: 'What do the two scores do?',
        a: 'Match closely',
        b: 'Differ slightly',
        c: 'Differ widely',
        e: 'Rise together',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutation score is not a stable measure. The same program and the same suite yield very different ' +
            'scores depending on which operators generated the mutants, and the operator set is chosen by whoever runs ' +
            'the tool. A score is therefore comparable to itself over time and not to another team\'s number.'
    },
    {
        setup: 'A researcher compares two test criteria using generated mutants in place of the real bugs.',
        question: 'What does the evidence say about that substitution?',
        a: 'It is invalid',
        b: 'It favours coverage',
        c: 'It is defensible',
        e: 'It needs seeding',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Generated mutants predict the detection of real faults well enough to stand in for them when test ' +
            'criteria are compared. Hand-seeded faults distort the results more than generated mutants do, so seeding ' +
            'by hand is the weaker option rather than the required one. The substitution favours no particular ' +
            'criterion.'
    },
    {
        setup: 'You must pick one number that predicts whether a suite will catch real faults.',
        question: 'Which number predicts best?',
        a: 'Statement coverage',
        b: 'Branch coverage',
        c: 'Mutation score',
        e: 'Test count',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutation score predicts real fault-detection capability better than any of the coverage metrics it has ' +
            'been compared against, and statement coverage is the weakest of them. The ranking depends on what is being ' +
            'predicted: statement coverage wins at predicting mutation kills, which is not the same question.'
    },
    {
        setup: 'Your team sets 80% line coverage as the gate a change must pass before it merges.',
        question: 'What does that gate guarantee?',
        a: 'Fewer defects',
        b: 'Adequate testing',
        c: 'Reachable lines',
        e: 'Stronger assertions',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'The gate guarantees that 80% of the lines were reached, and nothing more. Coverage is useful for ' +
            'finding the parts of a program no test runs, and it is not a valid quality target or stopping rule. A line ' +
            'can run with nothing checking the result, so a suite can pass the gate and observe very little.'
    },
    {
        setup: 'Your CI has a strict time budget. You must order the tests so that failures show up first.',
        question: 'Which signal orders them worst?',
        a: 'Recent failures',
        b: 'Execution time',
        c: 'Code coverage',
        e: 'Change history',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Prioritisation'],
        explanation: 'Under the resource constraints of industrial CI, coverage-based prioritisation performs poorly next to ' +
            'heuristics built on failure history. The time budget is what decides: coverage-based ordering needs data ' +
            'the pipeline cannot afford to collect, and history-based ordering is cheap and competitive.'
    },
    {
        setup: 'You can select tests before a merge and prioritise them after it, or do just one of the two.',
        question: 'Which arrangement pays best?',
        a: 'Selection alone',
        b: 'Prioritisation alone',
        c: 'Both phases',
        e: 'Neither technique',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Splitting testing into a pre-submit phase that selects and a post-submit phase that prioritises is more ' +
            'cost-effective than either alone, and it can be run without coverage information. The evidence comes from ' +
            'one organisation at very large scale, so a team whose whole suite fits in the pre-submit budget gains ' +
            'less.'
    },
    {
        setup: 'A survey asks microservice teams which testing strategies they actually use.',
        question: 'What do they report using most?',
        a: 'Contract testing',
        b: 'Chaos testing',
        c: 'Unit and end-to-end',
        e: 'Mutation testing',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Microservices'],
        explanation: 'Practitioners report unit testing and end-to-end testing as the most-used microservice strategies, and ' +
            'in the same surveys they report that no dedicated solutions exist for the design, monitoring and testing ' +
            'complexity microservices bring. The specialised techniques are known and are not what the work actually ' +
            'runs on.'
    },
    {
        setup: 'Your team turns on test selection and wants to know what it costs in missed failures.',
        question: 'What share of failures still appear?',
        a: 'About fifty percent',
        b: 'About seventy percent',
        c: 'About ninety percent',
        e: 'Every failure',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Selection and prioritisation together report savings of around 84% of test execution time while still ' +
            'triggering roughly 90% of the failures. The trade is real and small rather than free: about one failure in ' +
            'ten waits for a later run. Only a suite large enough for selection to pay for itself sees those savings.'
    },
    {
        setup: 'Your pipeline fails on about a fifth of its runs. You want to know how many of those are flaky.',
        question: 'What share of the failures are flaky?',
        a: 'About one percent',
        b: 'About forty percent',
        c: 'About thirteen percent',
        e: 'About eighty percent',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Measured across CI runs, about 18% of test suite executions fail and roughly 13% of those failures are ' +
            'flaky. A further 26% of the non-flaky failures come from broken or obsolete tests. Flakiness is a large ' +
            'minority of the noise rather than the whole of it, and most red builds still mean something.'
    },
    {
        setup: 'You can harden a tenth of a large codebase. A teammate proposes starting with the biggest modules.',
        question: 'What does size predict?',
        a: 'Fault count',
        b: 'Fault severity',
        c: 'Nothing useful',
        e: 'Fault clustering',
        mmr: 300,
        tags: ['Test Design & Structure', 'Fault Distribution'],
        explanation: 'Faults concentrate in a small minority of modules and that concentration persists across test phases ' +
            'and releases, so the previous defect list is a better guide than any structural property. Module size does ' +
            'not predict which modules they are, which is what makes the biggest-first instinct expensive.'
    },
    {
        setup: 'Your detector reports a test smell. You must decide what that report entitles you to conclude.',
        question: 'What is the report worth?',
        a: 'A confirmed defect',
        b: 'A blocking finding',
        c: 'A candidate',
        e: 'A false positive',
        mmr: 300,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Heuristic detectors misclassify over 70% of the instances they report, and machine-learned ones do not ' +
            'exceed an average F-measure of about 51%. So a report is neither a finding nor noise. Treating it as ' +
            'confirmed builds work on a coin flip, and dismissing it throws away the half that is real.'
    },
    {
        setup: 'You compare random inputs against splitting the range into equivalence groups, on the same faults.',
        question: 'How many random cases match the groups?',
        a: 'About eighty',
        b: 'About eight hundred',
        c: 'About eight',
        e: 'About eighty thousand',
        mmr: 300,
        tags: ['Test Design & Structure', 'Edge Cases'],
        explanation: 'Random testing needed roughly eight cases to match what equivalence partitioning found, and roughly ' +
            'fifty thousand to match boundary value analysis. So the gap between random and group-based selection is ' +
            'small, and the gap between random and boundary selection is four orders of magnitude.'
    },
    {
        setup: 'Four refactorings are on the table. You want the one that will cost the most lines of test repair.',
        question: 'Which one costs most to repair?',
        a: 'A class rename',
        b: 'A method extraction',
        c: 'A parameter addition',
        e: 'A field move',
        mmr: 300,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'Renames break more test suites, but adding a parameter or changing a return type demands the most ' +
            'additional lines to fix the tests they break. Modern IDEs automate both and still cannot always avoid the ' +
            'break, so the cost lands on a human either way.'
    },
    {
        setup: 'Refactorings are a small fraction of the changes in your history. You measure their share of test churn.',
        question: 'What is that share?',
        a: 'Smaller still',
        b: 'Slightly larger',
        c: 'Far larger',
        e: 'Barely measurable',
        mmr: 300,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'Refactorings were 8% of atomic changes yet touched 38% of the affected tests and were involved in ' +
            'almost half of the failing test cases. A change that by definition preserves behaviour is where a ' +
            'disproportionate share of test maintenance goes, which is the cost of tests bound to structure.'
    },
    {
        setup: 'A teammate says nobody writes tests against non-public methods, because everyone tests the public API.',
        question: 'What share of projects do otherwise?',
        a: 'About one fiftieth',
        b: 'About one tenth',
        c: 'About one quarter',
        e: 'About four fifths',
        mmr: 300,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'About 28% of Java projects contain tests that call non-public methods directly. Developers are split ' +
            'on whether that is acceptable, with the more experienced tending to favour the public API and to read the ' +
            'need to break that rule as a signal of poor design.'
    },
    {
        setup: 'Your mutation score sits at 71%. Your lead wants a plan to reach 100%.',
        question: 'What should you tell them?',
        a: 'More sprints',
        b: 'Better tooling',
        c: 'Diminishing returns',
        e: 'Different operators',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'At industrial scale mutation adequacy is neither practical nor desirable: a large share of surviving ' +
            'mutants are redundant, equivalent or simply uninteresting, and chasing them spends real effort on nothing. ' +
            'With unproductive mutants filtered out, mutation testing added no significant overhead to development.'
    },
    {
        setup: 'Your mutation tool floods every review with mutants and developers start ignoring it.',
        question: 'What makes the report actionable?',
        a: 'More operators',
        b: 'Higher thresholds',
        c: 'Filtered mutants',
        e: 'Nightly runs',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Filtering out mutants unlikely to interest a developer, and capping how many appear per line and per ' +
            'review, is what made mutation testing usable across a two-billion-line codebase. Adding operators makes the ' +
            'flood worse, and moving it to the night removes it from the moment a developer can act on it.'
    },
    {
        setup: 'Your suite kills 82% of mutants. Someone removes the equivalent and duplicate ones and measures again.',
        question: 'What happens to the score?',
        a: 'It falls',
        b: 'It holds',
        c: 'It rises',
        e: 'It doubles',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Equivalent and duplicate mutants cannot be killed or are killed twice, so they drag the score down and ' +
            'misrepresent the suite. Applying trivial compiler equivalence moved one safety-critical suite from 82% to ' +
            '92% without a single new test. The suite did not improve; the measurement stopped lying.'
    },
    {
        setup: 'You must make a test that reads the wall clock give the same answer on every run.',
        question: 'What do you hand it?',
        a: 'A longer timeout',
        b: 'A retry wrapper',
        c: 'A fixed clock',
        e: 'A faster machine',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Determinism'],
        explanation: 'Ambient state, meaning the clock, randomness APIs and the environment, is a flakiness cause in its own ' +
            'right, and controlling those APIs detects and fixes such tests far more cheaply than rerunning. Timeouts and ' +
            'retries hide a result that depends on when it ran without making it depend on anything else.'
    },
    {
        setup: 'Practitioners named nineteen factors they believe drive flakiness. Two survived checking against the tests.',
        question: 'Which two survived?',
        a: 'Load and hardware',
        b: 'Age and authorship',
        c: 'Size and simplicity',
        e: 'Language and framework',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'Of nineteen perceived factors, test case size and test case simplicity had a strong effect on the test ' +
            'artefacts. Infrastructure load was measured separately and did not correlate with the flakiness rate, which ' +
            'is the belief practitioners most often name and the one the data does not carry.'
    },
    {
        setup: 'A test in your suite was added two years ago and turned flaky last month.',
        question: 'How common is that story?',
        a: 'The usual case',
        b: 'The even split',
        c: 'The minority case',
        e: 'The unheard case',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'About 75% of flaky tests are flaky in the commit that adds them, and the figure reaches 85% once ' +
            'directly modified tests are included. The remaining share turn flaky later through changes elsewhere, so ' +
            'this story is real, uncommon, and invisible to a detector aimed only at new tests.'
    },
    {
        setup: 'A vendor cites studies showing large benefits from test automation. You ask where the limitations were reported.',
        question: 'Where do the limitations come from?',
        a: 'Controlled experiments',
        b: 'Case studies',
        c: 'Experience reports',
        e: 'Nowhere at all',
        mmr: 300,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'A systematic review found only 25 papers offering evidence either way. Benefits came from experiments ' +
            'and case studies while limitations came from experience reports, which is publication bias for positive ' +
            'results. The asymmetry is in the evidence base rather than in automation itself.'
    },
    {
        setup: 'Your team writes its first performance tests. Someone asks what usually goes wrong with them.',
        question: 'What does the evidence offer?',
        a: 'Rare pitfalls',
        b: 'Unknown pitfalls',
        c: 'Catalogued pitfalls',
        e: 'Solved pitfalls',
        mmr: 300,
        tags: ['Strategy & Levels', 'Performance Testing'],
        explanation: 'A review of 415 practitioner sources plus a survey and interviews produced an empirically grounded ' +
            'taxonomy of 29 bad practices in performance testing, spanning design, implementation and execution. The ' +
            'field has documented mistakes rather than a validated method, so the useful knowledge is what to avoid.'
    },
    {
        setup: 'Your team drops code review because the tests already catch the defects.',
        question: 'What does that decision lose?',
        a: 'Faster releases',
        b: 'Higher coverage',
        c: 'Evolvability findings',
        e: 'Nothing measurable',
        mmr: 300,
        tags: ['Strategy & Levels', 'Code Review'],
        explanation: 'Around three quarters of what review finds does not affect visible functionality, and no ' +
            'execution-based technique can find those at all: a test cannot tell you the code will be hard to change. ' +
            'Review also carries knowledge across a team, which the studies report as a benefit reviewers underrate.'
    },
    {
        setup: 'Your CI runs the suite on every single commit and the bill is climbing.',
        question: 'What halves the executions?',
        a: 'Fewer tests',
        b: 'Nightly runs',
        c: 'Batched commits',
        e: 'Bigger machines',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Testing four commits together and bisecting only on failure cuts executions by about 48% with no ' +
            'change to what is run or its order, and any project failing fewer than 40% of its builds gains. The saving ' +
            'is strongly inverse to the failure rate, so a project that fails constantly gains nothing.'
    },
    {
        setup: 'Your build fails and the failure is real. You still do not know whether your push caused it.',
        question: 'How long does deciding take?',
        a: 'Under a minute',
        b: 'About an hour',
        c: 'About four hours',
        e: 'About a week',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Developers invest a median of about four hours deciding whether a legitimate build failure relates to ' +
            'their own change, and unrelated test failures account for a fifth of the cases where it does not. The cost ' +
            'is the attribution rather than the fix, which is what makes concurrent builds expensive.'
    },
    {
        setup: 'Your build failed yesterday and failed again today. You want to know if that is a coincidence.',
        question: 'What predicts the next result best?',
        a: 'The team size',
        b: 'The change size',
        c: 'The build history',
        e: 'The clock time',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Across every project studied, the strongest influence on a build result is the stability of the recent ' +
            'build history: for most projects more than half of failed builds directly follow another failure, reaching ' +
            '80% in some. Process metrics mattered in some projects; history mattered in all of them.'
    },
];
exports.default = midTesterQuestions;
