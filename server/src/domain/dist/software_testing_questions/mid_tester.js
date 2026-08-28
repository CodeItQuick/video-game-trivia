"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midTesterQuestions = [
    {
        setup: 'A colleague mocks every collaborator of the class under test, down to the value objects and domain entities.',
        question: 'What does that suite look like six months on?',
        a: 'Faster to run',
        b: 'Largely unchanged',
        c: 'Welded to internals',
        d: 'Cheaper to maintain',
        e: 'More reliable overall',
        f: 'Slower to run',
        mmr: 300,
        tags: ['Test Doubles', 'Mocking'],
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
        d: 'Zero measurable effect',
        e: 'Small productivity loss',
        f: 'Large quality loss',
        mmr: 300,
        tags: ['TDD', 'Test Strategy'],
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
        d: 'Fewer flaky tests',
        e: 'Better coverage',
        f: 'Simpler assertions',
        mmr: 300,
        tags: ['Test Doubles', 'Mocking'],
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
        d: 'Around 50%',
        e: 'Around 95%',
        f: 'Around 5%',
        mmr: 300,
        tags: ['Test Smells', 'Test Design'],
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
        d: 'Order dependency',
        e: 'Recent merges',
        f: 'Compiler settings',
        mmr: 300,
        tags: ['Test Reliability', 'Flaky Tests'],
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
        d: 'During refactoring',
        e: 'At release time',
        f: 'During merges',
        mmr: 300,
        tags: ['Test Smells', 'Test Structure'],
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
        d: 'Sandwich integration',
        e: 'Random integration',
        f: 'Threaded integration',
        mmr: 300,
        tags: ['Integration Testing', 'Test Strategy'],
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
        d: 'Author count',
        e: 'File size',
        f: 'Mock count',
        mmr: 300,
        tags: ['Flaky Tests', 'Test Reliability'],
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
        d: 'Almost none',
        e: 'Nearly all',
        f: 'About two thirds',
        mmr: 300,
        tags: ['Test Strategy', 'Fundamentals'],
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
        d: 'Program dependence',
        e: 'Style requirements',
        f: 'Historical habit',
        mmr: 300,
        tags: ['Test Design', 'Edge Cases'],
        explanation: 'Boundary inputs find faults at a far higher rate per test case than either equivalence partitioning or random ' +
            'testing. Random testing needed roughly 8 cases to match equivalence partitioning and roughly 50,000 to match ' +
            'boundary value analysis, so the difference is defects per case rather than cost per case. No single technique ' +
            'dominates everywhere, since relative effectiveness depends on the program and the fault type, but that is a ' +
            'reason to combine techniques rather than to skip the edges.'
    },
];
exports.default = midTesterQuestions;
