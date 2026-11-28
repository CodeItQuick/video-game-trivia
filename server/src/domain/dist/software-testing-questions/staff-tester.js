"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffTesterQuestions = [
    {
        setup: 'Three teams consume your API. You take a consumer-driven contract approach, so you do not write the contracts.',
        question: 'What does each consumer team do?',
        a: 'Nothing whatsoever',
        b: 'Own end-to-end',
        c: 'Published expectations',
        e: 'Central specification',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Contract Testing'],
        explanation: 'In a consumer-driven approach each consumer publishes what it actually uses, and your pipeline verifies ' +
            'your service against every published expectation, so you learn which team you would break before you ' +
            'deploy. That establishes syntactic compatibility between services that deploy independently, and it ' +
            'complements the other test levels rather than replacing them. A central specification handed down, or a ' +
            'separate QA group writing the contracts, defeats the point, since a contract has to come from real usage. ' +
            'Consumers writing their own end-to-end tests puts the knowledge on the wrong side.'
    },
    {
        setup: 'Dozens of your tests fail at random. Your budget covers a proper fix for ten of them this quarter.',
        question: 'How should you pick the ten?',
        a: 'Failure frequency',
        b: 'Faster machines',
        c: 'Shared causes',
        e: 'Blanket quarantine',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Flaky failures cluster rather than occurring independently. In one study of Java projects roughly three ' +
            'quarters of flaky tests belonged to a group sharing a root cause, so ten causes fix far more than ten ' +
            'tests. Failure frequency ranks symptoms. Reruns are an expensive way to measure this, since reaching high ' +
            'confidence that a test is not flaky took around a hundred and seventy runs on average. Quarantining ' +
            'everything that ever failed at random throws away real coverage, and more retries only hide the signal.'
    },
    {
        setup: 'Your build pipeline fails often enough that people have stopped reading it. You have spent nothing on fixing tests.',
        question: 'What do you need to know first?',
        a: 'Hardware headroom',
        b: 'Team ownership',
        c: 'Failure causes',
        e: 'Noisiest tests',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Most of what is red is not a defect in the code under test. Across a large set of projects a substantial ' +
            'share of failures were flaky, and a quarter of the rest came from tests that were broken or obsolete. ' +
            'Until you know that split you cannot know what to buy, and the split also decides whether rerunning is ' +
            'worth it, since an automatic rerun costs orders of magnitude less than investigating a failure by hand. ' +
            'More hardware assumes a cause you have not established, assigning by owner distributes work of unknown ' +
            'value, and switching off the noisiest tests destroys the evidence.'
    },
    {
        setup: 'Your microservice suite is slow. A teammate proposes regression test selection, picking only the tests a change can affect.',
        question: 'Why does that technique transfer badly?',
        a: 'Slower pipelines',
        b: 'Weaker coverage',
        c: 'Process-bound traces',
        e: 'Flaky results',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'End-to-end regression test selection works by recording which code each test executes, and those traces ' +
            'are confined to a single process. Across a microservice system a request leaves that process almost ' +
            'immediately, so the trace stops at the boundary and the technique cannot tell which tests a change ' +
            'affects. That bounds trace-based selection specifically, not selection for microservices in general, so ' +
            'the answer is the tracing rather than cost, coverage or flakiness.'
    },
    {
        setup: 'Your suite takes 45 minutes and keeps growing. You already shard it across workers to cut wall-clock time.',
        question: 'What combines with that?',
        a: 'Bigger machines',
        b: 'Weekly runs',
        c: 'Cost-aware prioritisation',
        e: 'Deleting old tests',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Prioritisation'],
        explanation: 'Parallel execution and test prioritisation are orthogonal optimisations that combine, and under parallel ' +
            'execution cost-aware ordering outperforms the other techniques compared. Selection is the companion move, ' +
            'cutting the work itself rather than the wall-clock time, with reported savings around 84% of execution ' +
            'time while still triggering roughly 90% of failures. Bigger machines buy a constant factor and nothing ' +
            'more. Deleting tests and running weekly both shorten feedback by removing coverage.'
    },
    {
        setup: 'A bug appears only when flag A is on and flag B is off, a pair nobody tested.',
        question: 'What finds these faults cheaply?',
        a: 'Exhaustive testing',
        b: 'Random inputs',
        c: 'Pairwise coverage',
        e: 'Default states',
        mmr: 400,
        tags: ['Test Design & Structure', 'Pairwise Testing'],
        explanation: 'Each flag doubles the number of paths through the code, and this fault lives in a combination rather ' +
            'than in either setting alone, which is why testing each flag by itself missed it. Techniques that ' +
            'deliberately cover every pair of settings find these multi-factor faults in industrial systems, and they ' +
            'beat random testing where the failure rate is low, at a fraction of the cost of testing all combinations. ' +
            'They do need a model of the parameters and their constraints; without one a large random suite competes. ' +
            'Testing only the default state guarantees more bugs like this one.'
    },
    {
        setup: 'You have 5,000 tests. Leadership asks which earn their keep, and nobody can answer without reading build logs.',
        question: 'What is missing?',
        a: 'Bigger team',
        b: 'Lint scoring',
        c: 'Failure history',
        e: 'Coverage data',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Observability'],
        explanation: 'The question cannot be answered because nothing records how each test has behaved over time. Once that ' +
            'history exists it carries most of the signal: prioritisation driven by failure history alone is effective ' +
            'in continuous integration and frequently matches or beats far more complicated machine-learned models. A ' +
            'larger team reading logs by hand does not scale, a linter scores the code rather than the behaviour, and ' +
            'coverage says what a test touches rather than what it has caught.'
    },
    {
        setup: 'A test checks that a token expires in 24 hours. It passes most days but fails around midnight UTC.',
        question: 'What is the underlying issue?',
        a: 'Clock drift',
        b: 'Release schedule',
        c: 'Unfixed clock',
        e: 'Random failure',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Determinism'],
        explanation: 'The test reads the clock at the moment it runs, so its result depends on when it runs, and a 24 hour ' +
            'window crosses a date boundary only near midnight. Ambient state is a flakiness cause in its own right, ' +
            'alongside async wait and order dependency, and controlling the clock and randomness APIs finds these tests ' +
            'far more cheaply than rerunning does. A test that fails on a schedule is not random.'
    },
    {
        setup: 'A teammate cites one study showing coverage predicts bug detection. Another cites one showing it does not.',
        question: 'What is the state of that evidence?',
        a: 'Settled positive',
        b: 'Settled negative',
        c: 'Genuinely disputed',
        e: 'Largely unstudied',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Code Coverage'],
        explanation: 'Both teammates are reporting real results. Studies using real bugs in large systems have found ' +
            'statistically significant coverage-to-bug-detection correlations, and mutation-based studies have found ' +
            'the correlation weak once suite size is controlled. Whether coverage predicts effectiveness is disputed ' +
            'rather than settled, and both sides are Java-dominated and lean on generated suites. Treating either ' +
            'direction as established, or the area as unstudied, misreads what is actually known.'
    },
    {
        setup: 'Your org runs 40 services owned by different teams. One critical user flow spans six, and nobody owns it.',
        question: 'What does verifying it require?',
        a: 'Existing unit tests',
        b: 'Assigned team',
        c: 'Cross-team contracts',
        e: 'Service merge',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Microservices'],
        explanation: 'Nobody owns the flow, so the work is coordination: contracts between the services so each knows what ' +
            'the others rely on, an environment where the whole flow can be exercised, and a named owner for the flow ' +
            'itself. Consumer-driven contracts are what carry that knowledge across a team boundary. Every team\'s own ' +
            'tests pass while the flow is broken, which is the situation described, so more unit tests cannot see it. ' +
            'Assigning one team to test all six leaves them answerable for code they cannot change, and merging the ' +
            'services is a large architectural change for a testing problem.'
    },
    {
        setup: 'You have budget to harden a fraction of a large codebase. You also have the last defect list.',
        question: 'Which modules hold the next faults?',
        a: 'The large modules',
        b: 'The new modules',
        c: 'The same modules',
        e: 'The small modules',
        mmr: 400,
        tags: ['Test Design & Structure', 'Fault Distribution'],
        explanation: 'Faults concentrate in a small minority of modules, and that concentration persists across test phases ' +
            'and across releases, so last release names most of this release\'s risk. Module size does not predict ' +
            'which modules they are, which is what makes targeting by size or by age the wrong instinct.'
    },
    {
        setup: 'Your configuration space is too large to test exhaustively. The failures you see involve two or three settings.',
        question: 'What does covering all pairs buy?',
        a: 'Exhaustive coverage',
        b: 'Nothing measurable',
        c: 'Real fault detection',
        e: 'Faster execution',
        mmr: 400,
        tags: ['Test Design & Structure', 'Pairwise Testing'],
        explanation: 'Combinatorial testing covers every pair of settings, and then every triple, rather than every ' +
            'combination. It detects real multi-factor faults in industrial systems and beats random testing where ' +
            'failure rates are low, because random sampling rarely lands on a rare pair. It is a sample, so it is not ' +
            'exhaustive.'
    },
    {
        setup: 'A smell detector reports a backlog of two thousand instances across your suite.',
        question: 'What is the right response?',
        a: 'A cleanup sprint',
        b: 'A tool removal',
        c: 'A triage pass',
        e: 'A build gate',
        mmr: 400,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Most individual smell types have only a minimal effect on post-release defects, and the detection rules ' +
            'are widely judged too strict, so a backlog is a list of candidates rather than a list of defects. Heuristic ' +
            'detectors also misclassify most of what they report, so neither clearing the list nor gating on it is ' +
            'justified.'
    },
    {
        setup: 'The production code exercised by your smelliest tests is also your most defect-prone code.',
        question: 'What can you conclude?',
        a: 'A causal link',
        b: 'A reverse link',
        c: 'An untested link',
        e: 'A false link',
        mmr: 400,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Test code containing smells is more change-prone and defect-prone, and so is the production code it ' +
            'exercises, but the studies are correlational. Smelly tests may be marking complex code rather than making ' +
            'it worse. The association is measured repeatedly and holds, so the measure has not failed either.'
    },
    {
        setup: 'You compare mocking adoption between open-source projects generally and Apache Java projects.',
        question: 'What does that comparison show?',
        a: 'Equal in both',
        b: 'Lower in Apache',
        c: 'Higher in Apache',
        e: 'Unknown in Apache',
        mmr: 400,
        tags: ['Test Isolation', 'Mocking'],
        explanation: 'Mocking frameworks appear in roughly a quarter of open-source projects that have tests and in about ' +
            'two thirds of Apache Java projects. Adoption is a property of the ecosystem rather than of testing in ' +
            'general. Even where a framework is present, only a subset of any class\'s dependencies is ever replaced.'
    },
    {
        setup: 'Your architecture group wants one rule for when a test may replace a dependency with a stand-in.',
        question: 'What does measured practice draw the line on?',
        a: 'Team preference',
        b: 'Class size',
        c: 'Architectural role',
        e: 'Language support',
        mmr: 400,
        tags: ['Test Isolation', 'Mocking'],
        explanation: 'Developers mock by architectural role. Dependencies that make testing difficult, meaning ' +
            'infrastructure and external services, are replaced, and classes that encapsulate a domain concept are ' +
            'deliberately left real. The line is drawn on what the dependency is for, not on how big it is or on what ' +
            'the language allows.'
    },
    {
        setup: 'A mocked collaborator in a five-year-old test still encodes the call shape it had in its first week.',
        question: 'What does that cost the team?',
        a: 'Slower suites',
        b: 'Lower coverage',
        c: 'Blocked refactoring',
        e: 'Weaker assertions',
        mmr: 400,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'A mock introduced with a test is kept for the whole life of that test, and it couples the test to how ' +
            'the production code calls its collaborator. Every change to that call forces a test change, so the cost ' +
            'lands on the refactoring rather than on the run. Mocks make suites faster, not slower.'
    },
    {
        setup: 'A reviewer finds a stand-in object that returns a status the real service cannot return.',
        question: 'What does that make the tests using it?',
        a: 'Slower',
        b: 'Stricter',
        c: 'Meaningless',
        e: 'Flakier',
        mmr: 400,
        tags: ['Test Isolation', 'Test Doubles'],
        explanation: 'A test double is code, and doubles are measured introducing both smells and outright mistakes into ' +
            'test code. A double answering something the real dependency never answers turns every test that uses it ' +
            'into a check of the double. Such a test passes reliably, which is why it is not flaky and not strict.'
    },
    {
        setup: 'Your team mocks every collaborator by default, down to the value objects.',
        question: 'What grows fastest?',
        a: 'Coverage',
        b: 'Runtime',
        c: 'Coupling',
        e: 'Assertions',
        mmr: 400,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'Every mock records how the production code calls something, so mocking by default multiplies the ' +
            'points at which a test is tied to an implementation detail. Those mocks persist for the life of each test. ' +
            'Runtime falls rather than grows, and neither coverage nor the number of assertions moves.'
    },
    {
        setup: 'You must justify running mutation testing on every change at company scale.',
        question: 'What did deploying it change?',
        a: 'Coverage targets',
        b: 'Build duration',
        c: 'Developer behaviour',
        e: 'Defect severity',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Deployed at scale with mutant filtering, mutation testing changed what developers did: they wrote more ' +
            'tests and left fewer surviving mutants, and the survivors turned out to be coupled with real ' +
            'high-priority faults. The evidence is one organisation with no comparison against not deploying it, so ' +
            'the direction is firmer than the size.'
    },
    {
        setup: 'You must choose between generated mutants and faults seeded by hand for a study of two test criteria.',
        question: 'Which distorts the result more?',
        a: 'Generated mutants',
        b: 'Neither of them',
        c: 'Hand-seeded faults',
        e: 'Both equally',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Generated mutants are a defensible stand-in for real faults when test criteria are compared, because ' +
            'their detection predicts the detection of real faults. Hand-seeded faults distort results more, since ' +
            'somebody chose them. Neither is free of distortion, so the honest answer is a ranking rather than a ' +
            'clean bill.'
    },
    {
        setup: 'A vendor promises a threefold coverage rise from generated tests. Your metric is escaped defects.',
        question: 'Which number actually moves?',
        a: 'The escape rate',
        b: 'The defect count',
        c: 'The coverage number',
        e: 'The review time',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Test Generation'],
        explanation: 'Automated unit test generation raises coverage dramatically, by up to three times, without increasing ' +
            'the number of bugs testers actually find. Generated tests assert what the code already does, so they ' +
            'record behaviour rather than judge it. The coverage gain is real and buys nothing on the metric that ' +
            'matters here.'
    },
    {
        setup: 'A tool ranks suites by how many mutants they kill. You want the metric that predicts that ranking.',
        question: 'Which metric predicts mutation kills?',
        a: 'Mutation score',
        b: 'Branch coverage',
        c: 'Statement coverage',
        e: 'Suite runtime',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'The outcome variable decides which metric wins. Mutation score is the better predictor of real ' +
            'fault-detection capability and statement coverage is the weakest there, but statement coverage is the ' +
            'better predictor of how many mutants a suite kills. Mutation score cannot predict the ranking here ' +
            'because it is the ranking.'
    },
    {
        setup: 'You run a flakiness detector only over newly added and directly modified tests.',
        question: 'What share does that miss?',
        a: 'About one half',
        b: 'About one third',
        c: 'About one seventh',
        e: 'About two thirds',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'Most flaky tests are flaky from the moment they are added, so detectors aimed at new and modified ' +
            'tests catch around 85% of them. The remaining seventh turn flaky later, through changes elsewhere, and ' +
            'are invisible to that strategy. Catching them means periodically running the detector over the whole ' +
            'suite.'
    },
    {
        setup: 'Your organisation leaves a hundred flaky tests in place for a year.',
        question: 'What is the measured cost?',
        a: 'Longer builds',
        b: 'Lower coverage',
        c: 'Lost trust',
        e: 'More defects',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'What the studies measure is trust: developers who meet flaky tests more often become more likely to ' +
            'ignore genuine failures. Trust is self-reported in surveys and interviews, and no study measures the real ' +
            'defects missed as a result, so the extra escaped defects are the plausible consequence rather than the ' +
            'finding.'
    },
    {
        setup: 'You have a hundred flaky tests and can fund twenty investigations.',
        question: 'What should each investigation target?',
        a: 'One test',
        b: 'One suite',
        c: 'One root cause',
        e: 'One service',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Flaky failures cluster rather than occurring independently, and roughly 75% of flaky tests belong to a ' +
            'group sharing a root cause, so one fix clears a group. The clusters are found statistically and the shared ' +
            'cause is inferred from stack traces, so each cluster is a lead worth confirming rather than a certainty.'
    },
    {
        setup: 'Two teams run the same TDD experiment on different tasks and report different quality results.',
        question: 'What explains the difference?',
        a: 'The developers',
        b: 'The tooling',
        c: 'The task',
        e: 'The ordering',
        mmr: 400,
        tags: ['Strategy & Levels', 'TDD'],
        explanation: 'What is being built dominates the technique. In TDD experiments the task, and how finely the task ' +
            'description is broken down, predict quality more strongly than the development approach does. That is why ' +
            'two honest experiments on the same technique disagree, and why the ordering explains little on its own.'
    },
    {
        setup: 'A TDD study recruits subjects who have never practised it before.',
        question: 'Who do the results describe?',
        a: 'Developers generally',
        b: 'Expert practitioners',
        c: 'Inexperienced subjects',
        e: 'Future practitioners',
        mmr: 400,
        tags: ['Strategy & Levels', 'TDD'],
        explanation: 'Results from subjects inexperienced in TDD do not generalise to practitioners of it. Experts conform to ' +
            'the cycle more closely, run shorter cycles and write higher-coverage tests, so they are doing a different ' +
            'thing. The study is still valid evidence about beginners, which is what most of the literature samples.'
    },
    {
        setup: 'A study uses students on a carefully scoped task, and the approach is new to students and professionals alike.',
        question: 'What does that do to the results?',
        a: 'Invalidates them',
        b: 'Inflates them',
        c: 'Leaves them usable',
        e: 'Reverses them',
        mmr: 400,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Student subjects are not automatically a threat to validity. Given a carefully scoped task on an ' +
            'approach that is new to both groups, students and professionals produce comparable code quality. The ' +
            'conditions carry the result, so the same design with an approach professionals already know would not ' +
            'transfer.'
    },
    {
        setup: 'Two teams build the same feature in small steps. One writes its tests first and the other writes them last.',
        question: 'What predicts the quality difference?',
        a: 'The ordering',
        b: 'The team size',
        c: 'The step size',
        e: 'The tooling',
        mmr: 400,
        tags: ['Strategy & Levels', 'TDD'],
        explanation: 'The benefits attributed to TDD do not come from the test-first ordering. Granularity and uniformity of ' +
            'the development steps predict quality and productivity, while the sequencing does not, so two teams ' +
            'working in equally small steps end up in a similar place whichever order they write in.'
    },
    {
        setup: 'The measured quality gain from TDD is small on average. You must decide where to spend it.',
        question: 'Where does the gain grow?',
        a: 'On small tasks',
        b: 'In academic settings',
        c: 'On large tasks',
        e: 'With novice teams',
        mmr: 400,
        tags: ['Strategy & Levels', 'TDD'],
        explanation: 'The average hides where the effect lives. The quality gain grows with task size and is larger in ' +
            'industry than in academia, so the small headline figure is an average across settings that differ. A team ' +
            'choosing where to spend the discipline should spend it on the large work, which is the opposite of the ' +
            'usual advice to try it on something small first.'
    },
    {
        setup: 'You are asked to gate merges on a test smell detector. You check what the detector is worth first.',
        question: 'What accuracy do the tools reach?',
        a: 'Near perfect',
        b: 'Eighty percent',
        c: 'Fifty percent',
        e: 'Wholly random',
        mmr: 400,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Heuristic detectors misclassify over 70% of instances, and machine-learned detectors do not exceed an ' +
            'average F-measure of about 51%. A gate built on that blocks real work half the time it fires and passes ' +
            'real smells the rest, which is why these tools belong in advice rather than in a gate.'
    },
    {
        setup: 'Leadership wants to target the classes a tool says are hardest to test, expecting fewer bugs.',
        question: 'What should they expect?',
        a: 'Expect fewer bugs',
        b: 'Expect fewer smells',
        c: 'Expect no change',
        e: 'Expect faster tests',
        mmr: 400,
        tags: ['Test Design & Structure', 'Testability'],
        explanation: 'Across 1,115 repositories, testability smells showed no causal relationship with reported bugs and no ' +
            'correlation with test smells or suite size. Improving testability is defensible on its own terms, and ' +
            'promising a defect reduction from it is promising something the measurement does not support.'
    },
    {
        setup: 'Your organisation wants a standard defining a good test case, drawn from your best engineers.',
        question: 'What must accompany that standard?',
        a: 'Executive sponsorship',
        b: 'Tool enforcement',
        c: 'Outcome measurement',
        e: 'Annual revision',
        mmr: 400,
        tags: ['Test Design & Structure', 'Test Quality'],
        explanation: 'A standard built from practitioner belief is worth writing and is not self-justifying: when eight ' +
            'belief-derived hypotheses about good test cases were checked against repositories, none found support. ' +
            'Without measuring the outcome you cannot tell a standard that works from one everyone merely agrees with.'
    },
    {
        setup: 'You choose which refactorings your tooling will automate. Test breakage is the cost you want to cut.',
        question: 'Which operation should you automate first?',
        a: 'Method extraction',
        b: 'Field move',
        c: 'Class rename',
        e: 'Comment removal',
        mmr: 400,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'Renaming a class or an attribute breaks test suites markedly more often than other refactorings, so ' +
            'that is where automation pays. IDE support does not eliminate the breakage, which is what makes this a ' +
            'question of reducing a large cost rather than removing it.'
    },
    {
        setup: 'You write a testing standard for an organisation split on whether to test non-public methods.',
        question: 'What does the evidence let you assert?',
        a: 'One correct practice',
        b: 'No prevailing practice',
        c: 'A genuine disagreement',
        e: 'A tooling gap',
        mmr: 400,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'About 28% of Java projects test non-public methods directly and developers are demonstrably ' +
            'disunited, with experience correlating with the public-API view. A standard can pick a side and say why; ' +
            'what it cannot honestly claim is that one side is the established practice.'
    },
    {
        setup: 'You are budgeting test maintenance for a year of planned refactoring work.',
        question: 'What should the budget assume?',
        a: 'Proportional churn',
        b: 'Negligible churn',
        c: 'Outsized churn',
        e: 'Zero churn',
        mmr: 400,
        tags: ['Test Isolation', 'Coupling to Implementation'],
        explanation: 'Refactorings were 8% of atomic changes and touched 38% of the affected tests, and only 22% of ' +
            'refactored methods had an existing regression test covering them. So the test work is far larger than the ' +
            'change share suggests, and much of it is unprotected while it happens.'
    },
    {
        setup: 'A vendor offers mutant selection that beats running every mutant. You must design the evaluation.',
        question: 'What baseline do you demand?',
        a: 'Their previous release',
        b: 'Full mutation',
        c: 'Random sampling',
        e: 'Statement coverage',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Against full mutation any reduction looks good, which makes it the wrong baseline. Against random ' +
            'sampling of the same size, the theoretical ceiling for improvement is about 13% and no evaluated strategy ' +
            'exceeded 5%, with some doing worse. Random is the baseline that can actually fail a claim.'
    },
    {
        setup: 'Your product meets a safety standard through structural coverage. A regulator asks what that guarantees.',
        question: 'What does meeting it guarantee?',
        a: 'Absent faults',
        b: 'Rare faults',
        c: 'Executed code',
        e: 'Adequate checks',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'A structural criterion certifies that the code ran under test and nothing about what was checked. A ' +
            'nuclear-industry suite meeting its standard still left mutants alive, and killing them grew the suite by ' +
            '18%. The standard is a floor and it is routinely read as a ceiling.'
    },
    {
        setup: 'You are setting a mutation score target for every team in a large organisation.',
        question: 'What should replace the target?',
        a: 'Complete adequacy',
        b: 'Higher adequacy',
        c: 'Productive mutants',
        e: 'Lower adequacy',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Achieving mutation adequacy is neither practical nor desirable at scale, because a large share of ' +
            'surviving mutants are redundant, equivalent or uninteresting. What worked across 1.9 million change sets ' +
            'was surfacing productive mutants at review time, with no score to hit and no overhead worth measuring.'
    },
    {
        setup: 'You have a year of flaky-test data and must pick one measurement to drive the programme.',
        question: 'What should you measure?',
        a: 'Failures per team',
        b: 'Failures per release',
        c: 'Failures per cause',
        e: 'Failures per machine',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Roughly three quarters of flaky tests belong to a cluster sharing a root cause, so counting by cause ' +
            'tells you how much one fix buys. Counting by team or release measures where the pain lands rather than what ' +
            'removes it, and counting by machine chases a factor that did not correlate.'
    },
    {
        setup: 'You must design detection for an organisation whose tests read clocks, random numbers and the environment.',
        question: 'What should the detector do?',
        a: 'Nightly reruns',
        b: 'History ranking',
        c: 'API perturbation',
        e: 'Failure quarantine',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Determinism'],
        explanation: 'Perturbing the non-deterministic APIs directly, within their specifications, finds more of these tests ' +
            'and finds them faster than rerunning, which needed around 170 runs for confidence. History-based ranking ' +
            'works on tests that have already failed, and quarantine removes the signal rather than the cause.'
    },
    {
        setup: 'You can afford a flakiness detector over one slice of a very large suite, every day.',
        question: 'Which slice earns the budget?',
        a: 'The slowest tests',
        b: 'The sampled tests',
        c: 'The changed tests',
        e: 'The newest tests',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'Running detectors over newly added and directly modified tests catches around 85% of flaky tests, ' +
            'because most are flaky in the commit that adds them. The other 15% turn flaky through unrelated changes and ' +
            'need an occasional pass over everything, which is a different budget.'
    },
    {
        setup: 'You set a review policy for an organisation. Reviewers currently take a thousand lines an hour.',
        question: 'What should the policy cap?',
        a: 'Reviewers per change',
        b: 'Comments per review',
        c: 'Lines per hour',
        e: 'Days per review',
        mmr: 400,
        tags: ['Strategy & Levels', 'Code Review'],
        explanation: 'Review rate is the process variable that moved defect removal after controlling for developer ' +
            'ability: at 200 lines an hour or slower a reviewer found nearly two thirds of design defects and over half ' +
            'of code defects. Capping the pace is what the evidence supports capping.'
    },
    {
        setup: 'Leadership asks why review should survive when the test suite is strong.',
        question: 'What is the argument that holds?',
        a: 'More defects',
        b: 'Replaced testing',
        c: 'Different findings',
        e: 'Auditor comfort',
        mmr: 400,
        tags: ['Strategy & Levels', 'Code Review'],
        explanation: 'About three quarters of what review finds does not affect visible functionality, so a suite cannot ' +
            'substitute for it: no execution-based technique detects that code will be hard to change. Review also ' +
            'spreads knowledge across a team. Claiming it beats testing at finding defects is the weaker argument.'
    },
    {
        setup: 'A study reports a large effect in three projects. You must decide whether to act on it here.',
        question: 'What should you check first?',
        a: 'The author affiliation',
        b: 'The citation count',
        c: 'Your own data',
        e: 'The publication year',
        mmr: 400,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Most widely held beliefs about bug-proneness hold sporadically: a large effect appears in one project ' +
            'or release and is absent in the next, which is why an effect reported now may not be the effect you have. ' +
            'The finding is worth testing against your own history before it becomes a policy.'
    },
    {
        setup: 'Your pipeline is red often and you can fund one programme this year.',
        question: 'Where does the evidence point?',
        a: 'Faster machines',
        b: 'Stricter reviews',
        c: 'The test suite',
        e: 'More parallelism',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Test failures are the largest category of build failure, reaching over 80% in some projects, and the ' +
            'strongest predictor of the next build result is the recent history, so instability compounds. Hardware and ' +
            'parallelism change how fast you learn the build is broken, not how often it is.'
    },
    {
        setup: 'Your teams report high confidence in quality because the pipeline is green almost always.',
        question: 'What does that confidence rest on?',
        a: 'Measured coverage',
        b: 'Defect history',
        c: 'Untested assumption',
        e: 'Reviewer judgment',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Surveyed CI users report a false sense of confidence when test results are trusted blindly, and are ' +
            'often unsure whether a job failure represents a real failure at all. A green pipeline says the tests that ' +
            'exist passed, and confidence in quality adds an assumption about what those tests cover.'
    },
    {
        setup: 'You set one measurable standard for test quality across an organisation.',
        question: 'Which standard has the strongest support?',
        a: 'Suite size',
        b: 'Line coverage',
        c: 'Assertion density',
        e: 'Execution speed',
        mmr: 400,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'Assertion count correlates strongly with fault-detection effectiveness and explains the apparent ' +
            'effect of suite size. Coverage correlates weakly once size is controlled, and speed measures cost rather ' +
            'than value, so density of checking is the measure with evidence behind it.'
    },
    {
        setup: 'A vendor ships a generator that produces tests with no oracles and triples your coverage.',
        question: 'What do you expect to change?',
        a: 'Escaped defects',
        b: 'Detection ability',
        c: 'Reported coverage',
        e: 'Review burden',
        mmr: 400,
        tags: ['Test Design & Structure', 'Test Generation'],
        explanation: 'Generation raises coverage dramatically, by up to three times, without increasing the bugs testers ' +
            'find, because a generated test without an oracle records behaviour rather than judging it. Leaving the ' +
            'runtime as the only oracle catches under 11% of faults.'
    },
    {
        setup: 'Your teams argue about how much program state a test should check after each action.',
        question: 'What should the guidance say?',
        a: 'Check everything',
        b: 'Check nothing',
        c: 'Check selectively',
        e: 'Check repeatedly',
        mmr: 400,
        tags: ['Test Design & Structure', 'Assertions'],
        explanation: 'Checking part of the output state revealed nearly as many failures as checking all of it, and ' +
            'checking less frequently was about as effective. Human-written assertions also under-observe available ' +
            'state, so the guidance is to choose what to check deliberately rather than to maximise or minimise it.'
    },
    {
        setup: 'You must reduce the maintenance cost of an end-to-end suite that breaks on every redesign.',
        question: 'What should you attack first?',
        a: 'Test data',
        b: 'Assertion depth',
        c: 'Element locators',
        e: 'Execution order',
        mmr: 400,
        tags: ['Test Isolation', 'Test Fragility'],
        explanation: 'Around 70% of GUI test modifications are induced by interface changes, and locator and ' +
            'synchronisation issues are the most commonly performed changes. Better test design, such as removing ' +
            'duplicated keywords, has been estimated to cut the required changes by roughly 70%.'
    },
    {
        setup: 'Your organisation asks whether to adopt visual GUI testing across all product lines.',
        question: 'What does the long-term evidence show?',
        a: 'Sustained adoption',
        b: 'Immediate failure',
        c: 'Eventual abandonment',
        e: 'Universal success',
        mmr: 400,
        tags: ['Test Isolation', 'Test Fragility'],
        explanation: 'One company adopted it, found real defects with it, used it for years and then abandoned it because ' +
            'maintenance outweighed the benefit, replacing it with an interface that does not exercise the GUI a user ' +
            'sees. Long-term viability is a separate question from whether a technique works.'
    },
    {
        setup: 'You are asked to certify that a suite meeting your coverage standard is adequate.',
        question: 'What does the standard omit?',
        a: 'Execution breadth',
        b: 'Path coverage',
        c: 'Oracle quality',
        e: 'Test count',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Structural coverage computation does not consider what any oracle observed, and the gap between ' +
            'executed and observed reaches tens of percentage points even in mature suites, correlating strongly and ' +
            'negatively with fault detection. The standard certifies execution and is read as certifying adequacy.'
    },
    {
        setup: 'Mutation analysis is too slow for your codebase and you need a fast proxy for where tests fall short.',
        question: 'Which proxy is quickest?',
        a: 'Dynamic slicing',
        b: 'Observational slicing',
        c: 'Pseudo-tested statements',
        e: 'Branch counting',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Identifying pseudo-tested statements ran in seconds where dynamic slicing took minutes and ' +
            'observational slicing took over an hour, and it isolated the areas with the lowest mutation scores. It ' +
            'points at where oracles are missing rather than where execution is missing.'
    },
    {
        setup: 'A team proposes a mutation score target in every service scorecard across the company.',
        question: 'What should you put there instead?',
        a: 'Higher targets',
        b: 'Lower targets',
        c: 'Surviving mutants',
        e: 'Coverage targets',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutation adequacy is neither practical nor desirable at scale, and what worked across 1.9 million ' +
            'change sets was surfacing productive mutants during review with no score to reach. A list of survivors a ' +
            'developer can act on carries information a percentage does not.'
    },
    {
        setup: 'Your flakiness programme must choose between funding investigation and funding automatic reruns.',
        question: 'What did the cost data support?',
        a: 'More investigation',
        b: 'Equal funding',
        c: 'More reruns',
        e: 'Neither activity',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'An automatic rerun cost a fraction of a cent against several dollars for a manual investigation of ' +
            'the same failure, which led that organisation to shift effort from investigation towards rerunning. It is ' +
            'a decision about where the money goes, and it fixes nothing, which is the trade being made.'
    },
    {
        setup: 'You must set a flakiness policy covering both unit tests and a large browser suite.',
        question: 'What must the policy separate?',
        a: 'Owners',
        b: 'Test age',
        c: 'Execution cost',
        e: 'Test outcome',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Test Fragility'],
        explanation: 'Detection by rerunning assumes cheap executions, and UI tests are resource-heavy with far larger ' +
            'input spaces, so a single rerun policy is either wasteful for one group or useless for the other. Most ' +
            'flakiness research studies unit tests, which is where the default advice comes from.'
    },
    {
        setup: 'Your organisation asks for one figure describing what flakiness costs it each year.',
        question: 'What is the honest answer?',
        a: 'Precise figures',
        b: 'Unknown figures',
        c: 'Expected magnitude',
        e: 'Vendor benchmarks',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'One five-year industrial study put it near 2.5% of productive developer time using a cost model ' +
            'anyone can instantiate, and it is one project in one context. Quoting it as your number is wrong; quoting ' +
            'it as the scale to expect, and then measuring your own, is what the model was built for.'
    },
    {
        setup: 'Two of your teams report opposite results from the same practice, and both have data.',
        question: 'What should the organisation conclude?',
        a: 'Team error',
        b: 'Practice failure',
        c: 'Context dependence',
        e: 'Measurement noise',
        mmr: 400,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Most widely held beliefs about what drives quality hold sporadically, appearing strongly in one ' +
            'project or release and vanishing in the next, which is why two honest reports can disagree. The useful ' +
            'output is the conditions under which each held, not a ruling on which team was right.'
    },
    {
        setup: 'You are writing the testing strategy for a new division and have budget for two techniques.',
        question: 'How should you choose them?',
        a: 'Highest detection',
        b: 'Lowest cost',
        c: 'Different fault types',
        e: 'Team familiarity',
        mmr: 400,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'No single technique dominates, and combinations are consistently far more effective than any one ' +
            'alone because different techniques find different faults. Choosing the two that overlap most buys the ' +
            'least, even if each ranks highly on its own.'
    },
    {
        setup: 'A performance test suite is proposed for a system that has never had one.',
        question: 'What is the first risk to manage?',
        a: 'Insufficient load',
        b: 'Hardware cost',
        c: 'Known bad practices',
        e: 'Tool selection',
        mmr: 400,
        tags: ['Strategy & Levels', 'Performance Testing'],
        explanation: 'Performance testing has an empirically grounded catalogue of 29 recurring bad practices across ' +
            'design, implementation and execution, drawn from 415 practitioner sources and validated with engineers. ' +
            'The documented risk is doing it wrongly in a way that silently invalidates the measurement.'
    },
    {
        setup: 'Your pipeline runs at very large scale and coverage data for every test is too costly to collect.',
        question: 'What can still order the tests?',
        a: 'Static analysis',
        b: 'Code ownership',
        c: 'Failure history',
        e: 'Alphabetical order',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Prioritisation'],
        explanation: 'Prioritisation driven by failure history alone is effective in CI and frequently matches or beats ' +
            'complex machine-learned models, and it needs no coverage data. Its limitation is tests with no history, ' +
            'which are exactly the new ones, so it pairs badly with a rapidly changing suite on its own.'
    },
    {
        setup: 'You must explain to leadership why a green pipeline is not the same as a shippable product.',
        question: 'What is the sharpest evidence?',
        a: 'Flaky failures',
        b: 'Slow builds',
        c: 'Silent failures',
        e: 'Skipped tests',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Jobs marked successful that skipped part of their work are the sharpest case, because they defeat ' +
            'the signal itself rather than adding noise to it. Eleven percent of successful jobs are rerun by ' +
            'developers who suspect it, and artifact errors, caching errors and ignored exit codes are the mechanisms.'
    },
    {
        setup: 'Your organisation runs concurrent builds and developers keep debugging failures caused by other pushes.',
        question: 'What should you build first?',
        a: 'More machines',
        b: 'Stricter merges',
        c: 'Relatedness signals',
        e: 'Longer timeouts',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Developers spend a median of four hours deciding whether a legitimate failure relates to their own ' +
            'push. Failures sharing an error message with a recent failure, the latency from patch to push, and the ' +
            'comment volume before the failure all predict it, so the attribution can be assisted before it is removed.'
    },
    {
        setup: 'You inherit a suite where most tests were generated automatically and coverage is very high.',
        question: 'What should you audit first?',
        a: 'Execution time',
        b: 'Test naming',
        c: 'Oracle presence',
        e: 'Branch coverage',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Test Generation'],
        explanation: 'Generated suites raise coverage without raising the defects found, because the oracle is the ' +
            'hard part and generation does not supply it. Checking what those tests assert, rather than what they run, ' +
            'is what separates a suite that guards behaviour from one that records it.'
    },
    {
        setup: 'You are accountable for test environments across a company and everything is blamed on capacity.',
        question: 'What should you investigate first?',
        a: 'Machine capacity',
        b: 'Licence limits',
        c: 'Strategic alignment',
        e: 'Network latency',
        mmr: 400,
        tags: ['Test Isolation', 'Test Environments'],
        explanation: 'Success depended primarily on extrinsic factors: whether the environment supports the business ' +
            'strategy, the test organisation and the testability of the product. Capability, usability and stability ' +
            'are optimised afterwards, and capacity complaints are usually the visible end of a misalignment.'
    },
    {
        setup: 'Your company standardises one mocking policy for two hundred services.',
        question: 'What does the measured practice suggest?',
        a: 'Mock everything',
        b: 'Mock nothing',
        c: 'Mock by role',
        e: 'Mock by team',
        mmr: 400,
        tags: ['Test Isolation', 'Mocking'],
        explanation: 'Developers replace dependencies by architectural role, standing in for infrastructure and external ' +
            'services while leaving domain classes real, and only a subset of any class is ever mocked. A policy that ' +
            'ignores role either removes the behaviour under test or leaves the slow dependency in place.'
    },
    {
        setup: 'Your end-to-end suite is rewritten every eighteen months as the interface changes.',
        question: 'What should the strategy accept?',
        a: 'Stable rewrites',
        b: 'Zero maintenance',
        c: 'Continuous maintenance',
        e: 'Full automation',
        mmr: 400,
        tags: ['Test Isolation', 'Test Fragility'],
        explanation: 'Around 70% of GUI test changes are induced by the interface rather than the logic, and frequent ' +
            'maintenance is measurably cheaper than infrequent big-bang maintenance. One company abandoned visual GUI ' +
            'testing entirely on that balance, so the cost is structural rather than a sign of a bad suite.'
    },
    {
        setup: 'You must set a company-wide rule for what a test smell report may trigger.',
        question: 'What may it justify?',
        a: 'A blocked merge',
        b: 'An automatic fix',
        c: 'A human look',
        e: 'A deleted test',
        mmr: 400,
        tags: ['Test Design & Structure', 'Test Smells'],
        explanation: 'Heuristic detectors misclassify over 70% of instances and learned ones sit near an F-measure of ' +
            '51%, so a report is a candidate. Most individual smell types also have only a minimal effect on ' +
            'post-release defects, which means an automatic action on that signal is expensive and usually wrong.'
    },
    {
        setup: 'Leadership wants the defect-prone modules identified before the next release starts.',
        question: 'What should the model use?',
        a: 'Module size',
        b: 'Team ownership',
        c: 'Prior defects',
        e: 'Comment density',
        mmr: 400,
        tags: ['Test Design & Structure', 'Fault Distribution'],
        explanation: 'Faults concentrate in a small minority of modules and that concentration persists across releases, ' +
            'so last release names most of the next release\'s risk. Module size does not predict which modules, and ' +
            'replications find prior defects among the strongest predictors available.'
    },
    {
        setup: 'A team proposes replacing manual test design with a generation tool across the organisation.',
        question: 'What should the proposal state?',
        a: 'Expected defect drop',
        b: 'Expected speed gain',
        c: 'Oracle strategy',
        e: 'Licence savings',
        mmr: 400,
        tags: ['Test Design & Structure', 'Test Generation'],
        explanation: 'Generation raises coverage dramatically without raising the defects testers find, because the tool ' +
            'supplies inputs and the developer still has to supply or verify the oracle. A proposal that does not say ' +
            'who writes the checks is proposing a coverage number.'
    },
    {
        setup: 'You run mutation testing across a company and want the number that survives comparison between teams.',
        question: 'What travels between teams?',
        a: 'The mutation score',
        b: 'The operator set',
        c: 'Neither figure',
        e: 'The kill count',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutation score varies substantially with the operator set, which each team configures, so scores ' +
            'are comparable with themselves over time and not with each other. A cross-team leaderboard measures ' +
            'configuration choices and reports them as quality.'
    },
    {
        setup: 'Your organisation must decide whether to fund mutation testing at all, given its cost.',
        question: 'What makes it affordable?',
        a: 'Fewer operators',
        b: 'Faster machines',
        c: 'Incremental scope',
        e: 'Quarterly runs',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutating only the code a review touches, filtering uninteresting mutants and capping them per line ' +
            'produced orders of magnitude fewer mutants and no significant development overhead across 1.9 million ' +
            'change sets. Operator selection barely beats random sampling, so that lever is the weaker one.'
    },
    {
        setup: 'A quality gate is proposed requiring 90% coverage before any service may deploy.',
        question: 'What is the strongest objection?',
        a: 'Excessive slowness',
        b: 'Excessive strictness',
        c: 'Measured execution',
        e: 'Poor popularity',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Coverage counts lines executed and not lines checked, and in mature suites tens of percentage ' +
            'points of covered code are watched by no oracle. A gate on it can be passed by tests that assert nothing, ' +
            'which is why the objection is about what it measures rather than where the threshold sits.'
    },
    {
        setup: 'Your flakiness dashboard shows clusters and your teams want to work through them by test.',
        question: 'What should the dashboard rank?',
        a: 'Individual tests',
        b: 'Owning teams',
        c: 'Shared causes',
        e: 'Failure counts',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Roughly three quarters of flaky tests sit in clusters with a mean size around thirteen, and the ' +
            'predominant shared causes were intermittent networking and unstable external dependencies. Ranking tests ' +
            'makes the team pay the investigation cost repeatedly for one underlying problem.'
    },
    {
        setup: 'Two of your products disagree about whether distribution makes tests flakier, and both have data.',
        question: 'What should you write down?',
        a: 'Helpful distribution',
        b: 'Harmful distribution',
        c: 'Local measurement',
        e: 'Irrelevant distribution',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Flakiness Prediction'],
        explanation: 'One large product found distributed tests less flaky than non-distributed ones and infrastructure ' +
            'load uncorrelated, against the common intuition. It is a single context, so the transferable part is the ' +
            'method rather than the direction: execution time is the correlate worth checking first.'
    },
    {
        setup: 'You must decide how much confidence a green rerun gives before you close a flakiness ticket.',
        question: 'How many green runs suffice?',
        a: 'Single runs',
        b: 'Dozens of runs',
        c: 'Hundreds of runs',
        e: 'Impossible confidence',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Flaky Tests'],
        explanation: 'Reaching 95% confidence that a passing test is not flaky took an average of about 170 reruns, which ' +
            'is why rerunning is a poor instrument for proving stability even though it is cheap per run. A number does ' +
            'suffice; it is simply far larger than teams assume.'
    },
    {
        setup: 'Your division adopts test-driven development and mandates the ordering in its engineering standard.',
        question: 'What should the standard mandate instead?',
        a: 'Test-first ordering',
        b: 'Pair programming',
        c: 'Small uniform steps',
        e: 'Coverage floors',
        mmr: 400,
        tags: ['Strategy & Levels', 'TDD'],
        explanation: 'Granularity and uniformity of development steps predict quality and productivity while the ' +
            'sequencing does not, so mandating the order enforces the part that was not doing the work. Across the ' +
            'accumulated studies the quality effect is small and grows with task size.'
    },
    {
        setup: 'A study using students reports a result you would like to apply to your senior engineers.',
        question: 'When does that transfer?',
        a: 'Never transfers',
        b: 'Always transfers',
        c: 'On unfamiliar tasks',
        e: 'On familiar tasks',
        mmr: 400,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Given a carefully scoped task on an approach new to both groups, students and professionals ' +
            'produced comparable code quality, so student subjects are not automatically a threat to validity. The ' +
            'transfer depends on the approach being new to both, which is exactly what your seniors would not be.'
    },
    {
        setup: 'You are asked whether your ML-backed feature can be tested like the rest of the system.',
        question: 'What must the plan add?',
        a: 'More unit tests',
        b: 'Faster pipelines',
        c: 'Drift checks',
        e: 'Stricter reviews',
        mmr: 400,
        tags: ['Strategy & Levels', 'Test Levels'],
        explanation: 'Industrial teams testing machine-learning systems report the difficulty in test data collection, ' +
            'entanglement between components and regression in model performance. The execution is the familiar part; ' +
            'what the plan owes is how the data is chosen and how performance regression is caught.'
    },
    {
        setup: 'Your pre-submit budget can no longer hold the whole suite as the company grows.',
        question: 'What should the second phase carry?',
        a: 'The whole suite',
        b: 'Nothing further',
        c: 'Prioritised tests',
        e: 'Manual testing',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Selecting before submit and prioritising after it is more cost-effective than either alone and can ' +
            'be done without coverage data. The evidence comes from one organisation at very large scale, which is ' +
            'exactly the position a company reaches when the full suite stops fitting.'
    },
    {
        setup: 'Leadership asks for a single number describing whether your testing is working.',
        question: 'What should you refuse to give?',
        a: 'A defect count',
        b: 'A trend line',
        c: 'A single number',
        e: 'A cost figure',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Coverage measures execution and not checking, mutation score is not comparable across ' +
            'configurations, a green pipeline can hide silent failures, and a third of red builds say nothing about the ' +
            'system. Every candidate for the single number is known to mislead in a documented way.'
    },
    {
        setup: 'You write the naming section of an engineering standard for two hundred developers.',
        question: 'What should it prescribe?',
        a: 'Short identifiers',
        b: 'Abbreviated identifiers',
        c: 'Explicit process',
        e: 'Generated identifiers',
        mmr: 400,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Two developers agree on a name about 7% of the time, so a list of approved words will not converge ' +
            'behaviour. Choosing names as an explicit process, concepts then words then construction, produced names ' +
            'judged better two to one, and word identifiers beat abbreviations by about 19% on defect-finding speed.'
    },
    {
        setup: 'Your organisation proposes an automated readability score to gate test code.',
        question: 'What sinks the proposal?',
        a: 'It is slow',
        b: 'It is unpopular',
        c: 'The factors disagree',
        e: 'It is expensive',
        mmr: 400,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Academia and industry share only seven of fourteen identified readability factors, with five ' +
            'appearing solely in practitioner sources and two solely in academic ones. A single score has to pick a ' +
            'definition, and there is not yet a common one to pick.'
    },
    {
        setup: 'A director asks you to halve the regression suite to halve the pipeline bill.',
        question: 'What must the proposal quantify?',
        a: 'Coverage retained',
        b: 'Runtime saved',
        c: 'Detection lost',
        e: 'Tests removed',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Measured against real failed builds, reduced suites missed every fault the original caught in up ' +
            'to 52% of them, and the traditional reduction metrics predicted that loss poorly. Coverage retained and ' +
            'tests removed are the figures that look reassuring and do not answer the question.'
    },
    {
        setup: 'Your reduction tool offers adequate and inadequate modes, and the inadequate one shrinks far more.',
        question: 'What position is defensible?',
        a: 'Adequate reduction',
        b: 'Inadequate reduction',
        c: 'Judged trade-offs',
        e: 'Neither approach',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Whether reduction preserves fault detection is genuinely disputed: early studies found little ' +
            'loss, replications found detection severely compromised, and studies of real JUnit suites found no ' +
            'substantial loss. With the direction unsettled, the honest position is a trade-off you decide and measure.'
    },
    {
        setup: 'You must keep debuggability while cutting the suite for cost.',
        question: 'What does the strategy choice govern?',
        a: 'Only the size',
        b: 'Only detection',
        c: 'Detection and localisation',
        e: 'Only runtime',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Across ten reduction strategies and four localisation techniques, both the ability to detect a ' +
            'fault and the ability to locate it varied by strategy. Localisation reads the pattern of passes and ' +
            'failures, so the tests removed are evidence removed from the debugging that follows.'
    },
    {
        setup: 'You must decide whether your organisation should keep tests that add no unique coverage.',
        question: 'What does the evidence support keeping?',
        a: 'Universal retention',
        b: 'Zero redundant tests',
        c: 'Selected redundant tests',
        e: 'Only new tests',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Selection'],
        explanation: 'Selectively retaining redundant tests significantly improves the fault detection of a reduced suite ' +
            'without severely affecting the reduction achieved. Redundancy against a coverage criterion is not ' +
            'redundancy against what the tests check, which is what the criterion cannot see.'
    },
    {
        setup: 'You must choose reviewers to judge whether a new test suite is comprehensible.',
        question: 'Who should not judge it alone?',
        a: 'A recent joiner',
        b: 'A language novice',
        c: 'A project veteran',
        e: 'An external reviewer',
        mmr: 400,
        tags: ['Test Design & Structure', 'Readability'],
        explanation: 'Prior knowledge of the project reduced the time developers spent reading a test suite, so a ' +
            'veteran will read an incomprehensible suite quickly and report no problem. Comprehensibility is a claim ' +
            'about the next reader, which makes the newcomer the informative judge.'
    },
    {
        setup: 'You own the policy for what a test may assert on across a large codebase.',
        question: 'What should the policy forbid?',
        a: 'Multiple assertions',
        b: 'Deep assertions',
        c: 'Uncontrolled values',
        e: 'Negative assertions',
        mmr: 400,
        tags: ['Test Isolation', 'Assertions'],
        explanation: 'An assertion depending on values the test does not control is brittle by construction and both ' +
            'those and unchecked inputs are detectable automatically. Deep and multiple assertions go the other way: ' +
            'human assertions systematically under-observe the state available to them.'
    },
    {
        setup: 'Your division must decide whether to keep a large visual GUI test suite for another three years.',
        question: 'What does the long-term evidence warn about?',
        a: 'Poor detection',
        b: 'Tooling obsolescence',
        c: 'Maintenance overtaking value',
        e: 'Falling coverage',
        mmr: 400,
        tags: ['Test Isolation', 'Test Fragility'],
        explanation: 'One company used visual GUI testing for years, found real defects with it, and abandoned it ' +
            'because the maintenance outweighed the benefit, replacing it with an interface that does not exercise the ' +
            'GUI a user sees. Around 70% of GUI test churn is driven by the interface rather than the logic.'
    },
    {
        setup: 'You are asked for the single most defensible investment to raise fault detection across many suites.',
        question: 'Where should the money go?',
        a: 'More test cases',
        b: 'Faster pipelines',
        c: 'Closing oracle gaps',
        e: 'Higher coverage targets',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Assertion count correlates strongly with effectiveness, the gap between executed and observed code ' +
            'correlates strongly and negatively with fault detection, and closing that gap changes no coverage number. ' +
            'More cases without more checks is what generated suites already demonstrate the limits of.'
    },
    {
        setup: 'You must decide how mutation testing appears in your engineering scorecards, if at all.',
        question: 'What should appear there?',
        a: 'Team scores',
        b: 'Service scores',
        c: 'Mutant lists',
        e: 'Release scores',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Mutation Testing'],
        explanation: 'Mutation score varies substantially with the operator set each team configures, so any ' +
            'cross-cutting score compares configurations. What worked at scale was surfacing productive mutants during ' +
            'review, with no target to reach and no significant overhead across 1.9 million change sets.'
    },
    {
        setup: 'Your suites are green, your coverage is high, and defects keep escaping to production.',
        question: 'What should you measure next?',
        a: 'Suite runtime',
        b: 'Test counts',
        c: 'Unobserved code',
        e: 'Build frequency',
        mmr: 400,
        tags: ['Coverage & Mutation', 'Line Coverage'],
        explanation: 'Executed but unobserved code is the documented gap between a green suite and a working product, ' +
            'reaching tens of percentage points even in mature suites and correlating strongly with worse fault ' +
            'detection. It is measurable cheaply through pseudo-tested statement identification.'
    },
    {
        setup: 'You must set the rerun policy for a pipeline that runs both unit and browser tests.',
        question: 'What should the policy vary by?',
        a: 'Owning team',
        b: 'Test age',
        c: 'Execution cost',
        e: 'Failure count',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Test Fragility'],
        explanation: 'Rerunning is rational where a rerun costs a fraction of a cent against several dollars for a ' +
            'manual investigation, and that arithmetic inverts for resource-heavy UI tests. A single policy across both ' +
            'either wastes money or leaves the flakiest tests undetected.'
    },
    {
        setup: 'You must choose one engineering standard that will reduce flakiness across every team.',
        question: 'Which standard has the evidence?',
        a: 'Bounded reruns',
        b: 'Machine sizing',
        c: 'Smell removal',
        e: 'Test quarantines',
        mmr: 400,
        tags: ['Flakiness & Reliability', 'Test Smells'],
        explanation: 'In one study 54% of flaky tests contained a test smell capable of causing the flakiness, and ' +
            'refactoring that smell removed the flakiness in every one of those cases. Retry limits and quarantine ' +
            'rules govern what happens after a flaky failure rather than whether one occurs.'
    },
    {
        setup: 'Your organisation must choose between funding more automated tests and funding code review.',
        question: 'What does the evidence support?',
        a: 'Funding tests',
        b: 'Funding review',
        c: 'Funding both',
        e: 'Funding neither',
        mmr: 400,
        tags: ['Strategy & Levels', 'Code Review'],
        explanation: 'No single technique dominates and combinations are far more effective than any one alone, because ' +
            'each finds different faults. Around three quarters of what review finds does not affect visible ' +
            'functionality at all, so no suite can substitute for it however well funded.'
    },
    {
        setup: 'A practice is proposed to your board on the strength of a single compelling case study.',
        question: 'What should you ask for?',
        a: 'Larger studies',
        b: 'Vendor references',
        c: 'Stated conditions',
        e: 'Cost estimates',
        mmr: 400,
        tags: ['Strategy & Levels', 'Developer Practice'],
        explanation: 'Effects in this field hold sporadically, appearing strongly in one project or release and vanishing ' +
            'in the next, and developers form beliefs from experience that does not match the evidence in their own ' +
            'project. The conditions a result held under are what tell you whether it can hold here.'
    },
    {
        setup: 'You must report to leadership on the health of testing across fourteen teams.',
        question: 'What should the report contain?',
        a: 'Composite scores',
        b: 'Coverage figures',
        c: 'Several measures',
        e: 'Defect counts',
        mmr: 400,
        tags: ['Testing in CI & Distributed Systems', 'Test Signal'],
        explanation: 'Every candidate for a single number misleads in a documented way: coverage measures execution ' +
            'rather than checking, mutation score is not comparable across configurations, a green pipeline can hide ' +
            'silent failures, and about a third of red builds say nothing about the system under test.'
    },
];
exports.default = staffTesterQuestions;
