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
    {
        setup: 'You must raise the fault detection of a suite whose coverage is already high.',
        question: 'What should you add?',
        a: 'More test cases',
        b: 'More fixtures',
        c: 'More assertions',
        e: 'More test data',
        mmr: 300,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'Assertion count correlates strongly with a suite\'s effectiveness, and it is that factor rather than ' +
            'the number of tests which explains why larger suites detect more. Adding cases without adding checks grows ' +
            'the runtime and moves the detection very little.'
    },
    {
        setup: 'Your generated tests execute the code and assert only that nothing throws.',
        question: 'What have they established?',
        a: 'Correct behaviour',
        b: 'Regression safety',
        c: 'Absence of crashes',
        e: 'Adequate coverage',
        mmr: 300,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'The runtime alone catches under 11% of faults, so a suite asserting nothing establishes that the code ' +
            'did not crash on those inputs. It does raise coverage, which is why generated suites look strong on the ' +
            'metric and do not move the number of bugs found.'
    },
    {
        setup: 'A reviewer asks you to assert on every field of every returned object, in every test.',
        question: 'What is the honest counter-argument?',
        a: 'Runtime cost',
        b: 'Reviewer preference',
        c: 'Small marginal gain',
        e: 'Coverage loss',
        mmr: 300,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'Checking part of the output state revealed nearly as many failures as checking all of it. The gain ' +
            'from exhaustive checking is real and small, and it is paid for in tests that are harder to read and that ' +
            'break on changes nobody cares about.'
    },
    {
        setup: 'Your test supplies three inputs and asserts on one returned field.',
        question: 'What has the analysis found in real suites?',
        a: 'Rare unused inputs',
        b: 'Absent unused inputs',
        c: 'Common unused inputs',
        e: 'Unmeasurable inputs',
        mmr: 300,
        tags: ['Test Isolation', 'Assertions'],
        explanation: 'Automated analysis of more than 4,000 real JUnit tests found 1,618 with inputs that no assertion ' +
            'ever checked, alongside 164 brittle assertions depending on values the test did not control. Both are ' +
            'common and both are detectable without reading the test.'
    },
    {
        setup: 'You are choosing a locator strategy for a new web test suite that must survive redesigns.',
        question: 'What does fragility research warn about?',
        a: 'Slow selectors',
        b: 'Nested selectors',
        c: 'Positional selectors',
        e: 'Cached selectors',
        mmr: 300,
        tags: ['Test Isolation', 'Test Fragility'],
        explanation: 'GUI test fragility is dominated by locator and synchronisation issues, and around 70% of GUI test ' +
            'changes are induced by the interface rather than by the logic. A locator tied to where an element sits ' +
            'breaks on any rearrangement, which is the change a redesign guarantees.'
    },
    {
        setup: 'Your keyword-driven suite has thirty percent duplicated keywords across its test cases.',
        question: 'What does better test design buy here?',
        a: 'Faster execution',
        b: 'Higher coverage',
        c: 'Fewer edits',
        e: 'Simpler tooling',
        mmr: 300,
        tags: ['Test Isolation', 'Test Fragility'],
        explanation: 'An industrial study of keyword-driven suites found over 30% of keywords duplicated and estimated that ' +
            'better design could cut the changes needed to follow the application by roughly 70%. Duplication turns one ' +
            'interface change into many edits, which is the maintenance cost rather than the runtime.'
    },
    {
        setup: 'You must justify mutation testing to a team that already tracks branch coverage.',
        question: 'What does mutation add that branches do not?',
        a: 'Faster feedback',
        b: 'Simpler reporting',
        c: 'Oracle sensitivity',
        e: 'Broader execution',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'A branch metric asks whether a path ran. A mutant asks whether a change to the code would be ' +
            'noticed, which is a question about the checks rather than the execution. That is why mutation score ' +
            'predicts real fault detection better than the coverage metrics it has been compared against.'
    },
    {
        setup: 'A statement is executed by ten tests. No assertion ever observes what it produced.',
        question: 'What is that statement called?',
        a: 'Dead code',
        b: 'Uncovered code',
        c: 'Pseudo-tested code',
        e: 'Duplicated code',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Code that runs but is checked by no oracle is pseudo-tested, and identifying it is a cheap ' +
            'alternative to mutation analysis for finding where a suite falls short. Even in mature suites the gap ' +
            'between covered and observed reaches tens of percentage points and tracks fault detection closely.'
    },
    {
        setup: 'Your team debates whether to spend the next sprint on coverage or on the oracle gap.',
        question: 'Which correlates with fault detection?',
        a: 'Coverage alone',
        b: 'Neither measure',
        c: 'The oracle gap',
        e: 'Both equally',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'The gap between what runs and what any oracle observes correlates strongly and negatively with ' +
            'fault detection, and coverage on its own correlates weakly once suite size is controlled. Closing the gap ' +
            'is the work that shows up as defects caught.'
    },
    {
        setup: 'Your organisation spends about a fortieth of its developer time on flaky tests.',
        question: 'Where does most of that time go?',
        a: 'Building tooling',
        b: 'Rerunning tests',
        c: 'Investigating failures',
        e: 'Rewriting suites',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'In the industrial case study the 2.5% split roughly as 1.1% investigating potentially flaky ' +
            'failures, 1.3% repairing them and 0.1% on tooling. Reruns were negligible in cost, which is what led that ' +
            'team to shift effort away from investigation and towards rerunning automatically.'
    },
    {
        setup: 'Your web UI tests fail intermittently and rerunning the whole suite many times is too expensive.',
        question: 'Why does rerunning suit them badly?',
        a: 'They are unreliable',
        b: 'They are numerous',
        c: 'They are expensive',
        e: 'They are old',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Test Fragility'],
        explanation: 'UI tests have larger input spaces, more diverse running conditions and far higher cost per ' +
            'execution than unit tests, which makes detection by repeated running impractical for exactly the tests ' +
            'most prone to flakiness. Most flakiness research studies unit tests, so the usual advice transfers poorly.'
    },
    {
        setup: 'A test asserts inside a callback. You are asked whether that pattern is safe.',
        question: 'What can go wrong?',
        a: 'A slow test',
        b: 'A duplicated test',
        c: 'A silent pass',
        e: 'A skipped test',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Async Testing'],
        explanation: 'If the test finishes before the callback runs, the assertion never executes and the test reports ' +
            'green with nothing checked. Async wait is among the dominant causes of flakiness in Java and JavaScript, ' +
            'and this variant is worse than a flaky failure because it never fails at all.'
    },
    {
        setup: 'Your company pilots a testing technique, measures real defects found, and calls the pilot a success.',
        question: 'What has the pilot not measured?',
        a: 'Detection ability',
        b: 'Developer opinion',
        c: 'Maintenance cost',
        e: 'Execution time',
        mmr: 300,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Visual GUI testing was adopted on demonstrated defect-finding ability and abandoned years later ' +
            'because maintenance outweighed it. A pilot measures the half that arrives first, and the cost that ends a ' +
            'technique accumulates over releases the pilot never sees.'
    },
    {
        setup: 'Two techniques each find about the same number of defects in your trial.',
        question: 'What does the evidence suggest doing?',
        a: 'Pick the cheaper',
        b: 'Pick the faster',
        c: 'Use both',
        e: 'Pick either',
        mmr: 300,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'No single defect-detection technique dominates, and combinations are consistently far more ' +
            'effective than any one technique alone, because different techniques find different faults rather than ' +
            'more of the same ones. Equal counts in a trial do not mean equal sets.'
    },
    {
        setup: 'Your pipeline fails a fifth of the time. You must decide whether to batch commits.',
        question: 'What does that failure rate mean?',
        a: 'Batching is pointless',
        b: 'Batching is risky',
        c: 'Batching still pays',
        e: 'Batching is required',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Every project failing fewer than 40% of its builds gains from batching, and a batch of four cuts ' +
            'executions by roughly 48% without bisection. At a fifth you are comfortably inside the range where the ' +
            'saving survives the bisections that failures trigger.'
    },
    {
        setup: 'A job in your pipeline caches dependencies. The cache step fails and the job reports success.',
        question: 'What has your pipeline produced?',
        a: 'A flaky failure',
        b: 'A real failure',
        c: 'A false success',
        e: 'A skipped job',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Caching errors are among the most frequent causes of silent failures, where a job is marked ' +
            'successful without completing its work. Eleven percent of successful jobs are rerun by developers who ' +
            'suspect exactly this, and a third of those reruns happen more than a day later.'
    },
    {
        setup: 'Two builds run concurrently. Yours fails and the other passes on nearly the same code.',
        question: 'What should you check before debugging?',
        a: 'The test names',
        b: 'The machine load',
        c: 'The other build',
        e: 'The compiler version',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'In a busy pipeline a legitimate failure is often unrelated to the push that triggered it, and ' +
            'developers spend a median of four hours deciding which it is. Failures sharing an error message with a ' +
            'recent failure, and the latency between patch and push, are the signals that predict it best.'
    },
    {
        setup: 'Your test environment drifts from production and nobody owns keeping the two aligned.',
        question: 'What category of problem is that?',
        a: 'A tooling problem',
        b: 'A hardware problem',
        c: 'A management problem',
        e: 'A coding problem',
        mmr: 300,
        tags: ['Test Isolation', 'Test Environments'],
        explanation: 'The recognised challenges in test environments group into classical test management, development ' +
            'and evolution, configuration, and automation of the environment itself. Drift with nobody owning it is a ' +
            'management and evolution problem wearing technical clothes.'
    },
    {
        setup: 'Your test environment is capable and stable, and teams still avoid using it.',
        question: 'Where should you look?',
        a: 'Its performance',
        b: 'Its tooling',
        c: 'Its fit',
        e: 'Its capacity',
        mmr: 300,
        tags: ['Test Isolation', 'Test Environments'],
        explanation: 'Capability, usability and stability are intrinsic factors and they come second. Success depended ' +
            'primarily on extrinsic ones: whether the environment supports the business strategy, the test organisation ' +
            'and the testability of the product. A capable environment nobody needs stays unused.'
    },
    {
        setup: 'Your team mocks a collaborator whose real implementation changes twice a year.',
        question: 'What must accompany that mock?',
        a: 'A performance test',
        b: 'A code comment',
        c: 'A contract check',
        e: 'A second mock',
        mmr: 300,
        tags: ['Test Isolation', 'Test Doubles'],
        explanation: 'A double keeps answering as it always did while the real thing moves, and every test using it keeps ' +
            'passing. Something has to compare the double against the real interface, which is what a consumer-driven ' +
            'contract test establishes between independently deployed services.'
    },
    {
        setup: 'A generation tool gives you high coverage and unreadable tests. Another gives fewer tests you can read.',
        question: 'What does the comparison show?',
        a: 'Clear winners',
        b: 'Slight differences',
        c: 'Sharp trade-offs',
        e: 'Identical outputs',
        mmr: 300,
        tags: ['Test Design & Structure', 'Test Generation'],
        explanation: 'Six Java generation tools compared on coverage, mutation score, suite size, readability and real ' +
            'fault detection differed sharply and none led on all of them. Readability and meaningful assertions were ' +
            'named as the improvements the field still owes.'
    },
    {
        setup: 'Your team plans to delete every test flagged by a smell detector before the release.',
        question: 'What does the evidence say about that?',
        a: 'Fewer defects',
        b: 'Faster suites',
        c: 'Lost coverage',
        e: 'Zero effect',
        mmr: 300,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Detectors misclassify most of what they report, and most individual smell types have only a minimal ' +
            'effect on post-release defects. Deleting on a signal that wrong throws away real tests to remove a problem ' +
            'that mostly is not there.'
    },
    {
        setup: 'You must decide whether a belief-derived rule about good tests belongs in your review checklist.',
        question: 'What should you require first?',
        a: 'Team consensus',
        b: 'Tool support',
        c: 'Supporting evidence',
        e: 'Management approval',
        mmr: 300,
        tags: ['Test Design & Structure', 'Test Quality'],
        explanation: 'Twenty-nine characteristics of good test cases were drawn from practitioners, and when eight were ' +
            'checked against repositories none found support. Consensus is what produced the list, so requiring more ' +
            'consensus adds nothing that has not already been supplied.'
    },
    {
        setup: 'You run mutation testing with one tool, then with another, and get different scores.',
        question: 'What should you conclude?',
        a: 'Broken tooling',
        b: 'Changed suites',
        c: 'Relative scores',
        e: 'Unstable code',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutation score varies substantially with the operator set, and the operator set is chosen by ' +
            'whoever runs the tool. A score is comparable with itself over time on a fixed configuration, and not ' +
            'across tools or across teams.'
    },
    {
        setup: 'You want to justify comparing two test criteria using generated mutants rather than real bugs.',
        question: 'What is the alternative you are avoiding?',
        a: 'Random inputs',
        b: 'Coverage metrics',
        c: 'Hand-seeded faults',
        e: 'Production defects',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'The practical alternative is seeding faults by hand, and hand-seeded faults distort results more ' +
            'than generated mutants do because someone chose them. Generated mutants predict the detection of real ' +
            'faults, which is what makes them a defensible stand-in rather than a convenience.'
    },
    {
        setup: 'A vendor claims mutant selection cuts your runs by 90% with no loss. You must design the check.',
        question: 'What should the control arm be?',
        a: 'Their old version',
        b: 'Full mutation',
        c: 'Random selection',
        e: 'Branch coverage',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Selection has to beat sampling the same number of mutants at random, and the theoretical ceiling ' +
            'for doing so is about 13%, with no evaluated strategy exceeding 5%. Against running everything, any cut ' +
            'looks impressive and demonstrates nothing.'
    },
    {
        setup: 'Your architects argue that splitting into services will make the tests flakier.',
        question: 'What did one large product measure?',
        a: 'Much flakier',
        b: 'Somewhat flakier',
        c: 'Rather less flaky',
        e: 'Unchanged flakiness',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'Distributed tests had a lower flaky failure rate than non-distributed ones in that product, and the ' +
            'memory and processor a test required gave inconclusive results. Execution time was the strong correlate, ' +
            'and it is one product, so this contradicts the intuition rather than settling it.'
    },
    {
        setup: 'A test added last week is already failing at random, and your detector only runs monthly.',
        question: 'What does that schedule miss?',
        a: 'Nothing important',
        b: 'Later flakiness',
        c: 'The critical window',
        e: 'Older tests',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'About 75% of flaky tests are flaky in the commit that adds them, and 85% counting directly modified ' +
            'ones, so a detector aimed at new and changed tests catches most of them at the moment they appear. A ' +
            'monthly sweep finds the same tests after a month of red builds.'
    },
    {
        setup: 'Half your flaky tests contain a sleep or a shared fixture, and your team wants a general rule.',
        question: 'What does refactoring the smell do?',
        a: 'Displaced flakiness',
        b: 'Hidden flakiness',
        c: 'Removed flakiness',
        e: 'Doubled flakiness',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Test Smells'],
        explanation: 'In one study 54% of flaky tests contained a smell capable of causing the flakiness, and refactoring ' +
            'that smell removed the flakiness in every one of those cases. The smell was the cause rather than a marker, ' +
            'which is what makes this a rule worth having.'
    },
    {
        setup: 'Your team must test a model whose output changes when it is retrained on new data.',
        question: 'What breaks first?',
        a: 'The test runner',
        b: 'The build script',
        c: 'The oracle',
        e: 'The coverage tool',
        mmr: 300,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'Practitioners testing machine-learning systems report the difficulty in test data collection, ' +
            'entanglement between components and regression in model performance. Deciding what the right answer is, ' +
            'when the right answer is statistical, is the part ordinary test tooling does not carry.'
    },
    {
        setup: 'Your unit testing effort is questioned because the defects it prevents are invisible.',
        question: 'What does the safety-critical evidence show?',
        a: 'Cost is understated',
        b: 'Benefit is overstated',
        c: 'Cost is overstated',
        e: 'Benefit is invisible',
        mmr: 300,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'In safety-related industrial projects the perceived cost of unit testing is exaggerated relative to ' +
            'the defects it detects. In at least one other industrial context the monetary cost genuinely exceeded the ' +
            'savings, so the answer depends on what a defect costs where you are.'
    },
    {
        setup: 'You are choosing an order for integrating and testing modules, and your lead says it makes no difference.',
        question: 'What did the comparison find?',
        a: 'Equal strategies',
        b: 'Bottom-up leading',
        c: 'Top-down leading',
        e: 'Random leading',
        mmr: 300,
        tags: ['Strategy & Levels', 'Integration Testing'],
        explanation: 'Integration strategy affected defect detection, with top-down integration correcting the most ' +
            'defects in the comparison. The same study favoured neither the presence nor the absence of spot unit ' +
            'testing, so the order mattered and that particular addition did not.'
    },
    {
        setup: 'Your CI has no coverage data and a vendor offers a machine-learned test ordering model.',
        question: 'What is the cheaper first move?',
        a: 'The learned model',
        b: 'Coverage collection',
        c: 'Failure history',
        e: 'Alphabetical order',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Prioritisation'],
        explanation: 'Ordering by failure history alone is effective in CI and frequently matches or beats complex ' +
            'learned models, needing no coverage data and no training. Its blind spot is tests with no history, which ' +
            'is precisely the new ones, so it wants a rule for those.'
    },
    {
        setup: 'Your microservice teams each test their own service thoroughly and a cross-service flow still breaks.',
        question: 'What do practitioners report using?',
        a: 'Dedicated solutions',
        b: 'Formal verification',
        c: 'Unit and end-to-end',
        e: 'Nothing at all',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Microservices'],
        explanation: 'Practitioners report unit and end-to-end testing as their most-used microservice strategies while ' +
            'also reporting that no dedicated solutions exist for the design, monitoring and testing complexity ' +
            'microservices introduce. The specialised techniques exist and are not what the work runs on.'
    },
    {
        setup: 'Your team debates whether abbreviated identifiers in tests are a real problem.',
        question: 'What did the measurement show?',
        a: 'Abbreviations helped',
        b: 'Abbreviations led',
        c: 'Words led',
        e: 'Nothing differed',
        mmr: 300,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Professional developers found defects about 19% faster with word identifiers than with single ' +
            'letters or abbreviations, and abbreviations were no better than letters. The shortening that feels ' +
            'harmless is the part that costs, and it costs at the moment somebody is hunting a bug.'
    },
    {
        setup: 'A reviewer asks for longer descriptive names in a test that has a subtle logic error.',
        question: 'When does that pay off?',
        a: 'On syntax errors',
        b: 'On every defect',
        c: 'On semantic defects',
        e: 'On no defects',
        mmr: 300,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Descriptive compound names helped developers find semantic defects about 14% faster, and the effect ' +
            'disappeared for syntax errors where no understanding of the code is needed. It also showed for experienced ' +
            'developers rather than for less experienced ones.'
    },
    {
        setup: 'Your team writes a test readability standard by copying industry blog advice.',
        question: 'What will that standard miss?',
        a: 'Nothing important',
        b: 'The tooling factors',
        c: 'The academic factors',
        e: 'The naming factors',
        mmr: 300,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Of fourteen factors influencing test code readability, seven appear in both the academic and the ' +
            'practitioner literature, five only in practitioner sources and two only in academic ones. Either source ' +
            'alone leaves a documented gap, which is why the two were combined in the first place.'
    },
    {
        setup: 'You reduce a suite by coverage and check the result against real failing builds rather than seeded faults.',
        question: 'What does that comparison reveal?',
        a: 'Smaller losses',
        b: 'Equal losses',
        c: 'Larger losses',
        e: 'Zero losses',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Against 1,478 real failed builds, a reduced suite missed every fault the original caught in up to ' +
            '52% of them, which is higher than the traditional reduction metrics suggest. Those metrics also turned out ' +
            'to be poor predictors of the loss, so they cannot be used to decide whether to reduce.'
    },
    {
        setup: 'Your reduced suite keeps only tests that add unique coverage, and detection has dropped.',
        question: 'What is the known remedy?',
        a: 'Stronger criteria',
        b: 'Larger reductions',
        c: 'Selective redundancy',
        e: 'More coverage data',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Keeping some tests the criterion calls redundant recovers much of the lost detection while ' +
            'preserving most of the reduction. Those tests are redundant with respect to the coverage criterion and not ' +
            'with respect to what they assert, which is the distinction the criterion cannot see.'
    },
    {
        setup: 'After reducing your suite, debugging the failures that remain has become noticeably harder.',
        question: 'Why would that be?',
        a: 'Fewer assertions',
        b: 'Slower feedback',
        c: 'Weaker localisation',
        e: 'Lower coverage',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Fault localisation techniques work from the pattern of which tests pass and which fail, so removing ' +
            'tests removes the signal they read. Reduction degrades localisation as well as detection, and how much ' +
            'depends on which reduction strategy was used.'
    },
    {
        setup: 'You are asked to predict who will read a new test suite fastest.',
        question: 'What predicts that best?',
        a: 'Years of experience',
        b: 'Language expertise',
        c: 'Project familiarity',
        e: 'Reading speed',
        mmr: 300,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Prior knowledge of the project decreased total reading time for a test suite. Language experience ' +
            'changed where the time went, between the arrange and assert sections, rather than how much there was, and ' +
            'experience with automated tests predicted the ability to extend the suite.'
    },
    {
        setup: 'Your test names are generated from method names and read as noise to a newcomer.',
        question: 'What does the naming research suggest?',
        a: 'Shorter names',
        b: 'Generated names',
        c: 'Deliberate construction',
        e: 'Numbered names',
        mmr: 300,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Two developers pick the same name for the same thing about 7% of the time, so agreement will not ' +
            'emerge on its own. Choosing names as an explicit process, selecting the concepts then the words then the ' +
            'construction, produced names judged better two to one against names chosen freely.'
    },
    {
        setup: 'You must justify keeping an old test whose coverage is entirely duplicated by newer ones.',
        question: 'What is the defensible reason?',
        a: 'Faster execution',
        b: 'Better naming',
        c: 'Different checks',
        e: 'Wider familiarity',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Coverage says which lines ran and nothing about what was asserted, so two tests can be identical on ' +
            'coverage and different in what they would catch. That is why retaining selected redundant tests recovers ' +
            'detection, and why reduction judged on coverage alone loses more than its metrics admit.'
    },
    {
        setup: 'Your suite covers a method through ten tests and none of them asserts on its return value.',
        question: 'What is that method?',
        a: 'Well tested',
        b: 'Uncovered',
        c: 'Pseudo-tested',
        e: 'Deprecated',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Code that executes under test but is observed by no oracle is pseudo-tested, and identifying it is ' +
            'a cheap way to find where a suite falls short. The gap between covered and observed reaches tens of ' +
            'percentage points even in mature suites and tracks fault detection closely.'
    },
    {
        setup: 'A tool offers to add assertions to your existing tests automatically.',
        question: 'What would that improve?',
        a: 'Line coverage',
        b: 'Execution speed',
        c: 'Fault detection',
        e: 'Test count',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Assertion count correlates strongly with a suite\'s effectiveness, and adding checks to code that ' +
            'already runs closes the gap between executed and observed without changing coverage at all. Whether a tool ' +
            'can choose the right assertions is the harder question underneath.'
    },
    {
        setup: 'Your mutation score fell after a refactoring that changed no behaviour.',
        question: 'What most likely changed?',
        a: 'The test quality',
        b: 'The code quality',
        c: 'The mutant population',
        e: 'The coverage',
        mmr: 300,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutation score depends on which mutants the operators generate against the code as it now stands, ' +
            'so restructuring changes the population being scored. The same suite and program yield very different ' +
            'scores under different operator sets, which is why the number is comparable only against itself.'
    },
    {
        setup: 'A test in your suite reads an environment variable that differs between machines.',
        question: 'What have you coupled it to?',
        a: 'The test runner',
        b: 'The build order',
        c: 'Ambient state',
        e: 'The compiler',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Determinism'],
        explanation: 'Ambient state, meaning the clock, randomness APIs and the environment, makes a test ' +
            'non-deterministic by construction and is a flakiness cause in its own right. Controlling those APIs finds ' +
            'such tests far more cheaply than rerunning them and hoping to see the failure.'
    },
    {
        setup: 'Your team wants a policy for how long to spend before quarantining a flaky test.',
        question: 'What should the policy weigh?',
        a: 'The test age',
        b: 'The team size',
        c: 'The investigation cost',
        e: 'The failure count',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'An automatic rerun costs a fraction of a cent against several dollars for a manual investigation of ' +
            'the same failure, so the economics decide how long waiting is rational. Quarantine is different again: it ' +
            'removes the coverage rather than deferring the work.'
    },
    {
        setup: 'Your organisation reports that flakiness consumes a small but steady share of engineering time.',
        question: 'What should you do with that figure?',
        a: 'Local benchmark',
        b: 'Random noise',
        c: 'Local measurement',
        e: 'Total irrelevance',
        mmr: 300,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'One five-year industrial study put the cost near 2.5% of productive developer time, using a cost ' +
            'model any organisation can instantiate. The model transfers and the number does not, because the split ' +
            'between investigation, repair and tooling depends on how a team currently responds.'
    },
    {
        setup: 'Your division wants to know whether to keep funding exploratory testing alongside scripted tests.',
        question: 'What did the experiment measure?',
        a: 'Scripted found more',
        b: 'Exploratory found less',
        c: 'Exploratory matched it',
        e: 'Neither found anything',
        mmr: 300,
        tags: ['Strategy & Levels', 'Exploratory Testing'],
        explanation: 'Exploratory testing detected defects at least as efficiently as pre-designed test cases per ' +
            'session, and produced significantly fewer false defect reports. The comparison is per session and says ' +
            'nothing about regression protection across a release, which is what the scripted suite is for.'
    },
    {
        setup: 'You are handed a testing practice that worked at another company and asked to adopt it.',
        question: 'What should you establish first?',
        a: 'Its popularity',
        b: 'Its tooling cost',
        c: 'Its context',
        e: 'Its age',
        mmr: 300,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Most widely held beliefs about what drives quality hold sporadically, appearing strongly in one ' +
            'project or release and vanishing in the next. A practice that worked elsewhere is evidence about that ' +
            'context, and the conditions it held under are the part worth carrying over.'
    },
    {
        setup: 'Your CI pipeline is green, fast and trusted, and a serious defect reaches production.',
        question: 'What is the most likely gap?',
        a: 'Too few tests',
        b: 'Too slow feedback',
        c: 'Unobserved behaviour',
        e: 'Too little hardware',
        mmr: 300,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'The common gap is behaviour that ran under test and was checked by nothing, which coverage reports ' +
            'as covered. Some faults also only appear against production data no environment holds, which is why field ' +
            'testing exists as a recognised family of techniques.'
    },
];
exports.default = midTesterQuestions;
