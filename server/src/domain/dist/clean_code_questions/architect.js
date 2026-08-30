"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Clean Code (Robert C. Martin, 2008), top tier: systems, emergence,
// concurrency, successive refinement, and what the book claims for itself. A
// book bank tests what the book says, not whether the book is right. Where
// docs/research/practice/code_quality.md grades a claim on the same subject, the
// explanation names both. No ledger reference is recorded for these questions.
const cleanCodeArchitectQuestions = [
    {
        setup: 'Objects are constructed lazily inside the methods that first need them, throughout the system.',
        question: 'What does Clean Code prescribe?',
        a: 'Service locators',
        b: 'Eager singletons',
        c: 'Separate startup',
        d: 'Lazy initialisation',
        e: 'Static factories',
        f: 'Thread-local caches',
        mmr: 400,
        tags: ['Clean Code', 'Architecture', 'Design'],
        explanation: 'The book separates construction from use, and puts the construction in a startup process that runs ' +
            'before anything else. Lazy initialisation inside a method is the pattern it is arguing against: it works, ' +
            'and it scatters the wiring so that no one place describes how the system is assembled, which also makes ' +
            'the object impossible to substitute in a test.'
    },
    {
        setup: 'Clean Code argues an object should not be responsible for finding its own collaborators.',
        question: 'What takes that job?',
        a: 'A base class',
        b: 'A static registry',
        c: 'An injecting container',
        d: 'A service locator',
        e: 'A build script',
        f: 'A global factory',
        mmr: 400,
        tags: ['Clean Code', 'Architecture', 'Dependencies'],
        explanation: 'The book hands the job to an authoritative mechanism outside the object, usually the startup process ' +
            'or a container that injects the dependency. A service locator is the closest wrong answer because it ' +
            'moves the lookup rather than removing it: the object still asks for what it needs, so it still knows ' +
            'about the mechanism that supplies it.'
    },
    {
        setup: 'Clean Code lists four rules of simple design and gives them in priority order.',
        question: 'Which rule comes first?',
        a: 'Zero duplication',
        b: 'Minimal classes',
        c: 'Passing tests',
        d: 'Expressed intent',
        e: 'Small functions',
        f: 'Clear names',
        mmr: 400,
        tags: ['Clean Code', 'Design', 'Testing'],
        explanation: 'Runs all the tests comes first, and the order is the argument: a system that cannot be verified ' +
            'cannot safely be cleaned, so testability buys the right to do the other three. Duplication is second and ' +
            'is the one the book calls the primary enemy. Getting the ranking backwards is the common misquote.'
    },
    {
        setup: 'Threading code is spread through the same classes that hold the business rules.',
        question: 'What does Clean Code prescribe?',
        a: 'More locking',
        b: 'Fewer threads',
        c: 'Separate the concerns',
        d: 'Immutable data',
        e: 'Thread pooling',
        f: 'Longer timeouts',
        mmr: 400,
        tags: ['Clean Code', 'Concurrency', 'Design'],
        explanation: 'The book applies single responsibility to concurrency: concurrent code has its own reasons to ' +
            'change and should live apart from everything else, because debugging it is hard enough without the ' +
            'domain logic in the same file. Immutability genuinely helps and is a different move, aimed at the shared ' +
            'data rather than at where the threading code lives.'
    },
    {
        setup: 'Two threads update one shared object, and the book gives a blunt piece of advice.',
        question: 'What does it advise?',
        a: 'Longer critical sections',
        b: 'More synchronised methods',
        c: 'Share nothing',
        d: 'Copy the data',
        e: 'Trust the framework',
        f: 'Backoff loops',
        mmr: 400,
        tags: ['Clean Code', 'Concurrency', 'Design'],
        explanation: 'The advice is to keep data out of shared scope entirely, because every shared variable is a place a ' +
            'race can happen and no amount of care removes them all. Working on copies and merging afterwards is the ' +
            'book following its own advice one step down, which is why it is the closest wrong answer rather than a ' +
            'mistake.'
    },
    {
        setup: 'Clean Code shows one working program being rewritten repeatedly until it reads well.',
        question: 'What is the argument?',
        a: 'Full rewrite',
        b: 'Design fully first',
        c: 'Clean incrementally',
        d: 'Metrics before cleanup',
        e: 'Freeze working code',
        f: 'Delegate the cleanup',
        mmr: 400,
        tags: ['Clean Code', 'Refactoring', 'Process'],
        explanation: 'Successive refinement: the first draft is expected to be bad, and the value is in the sequence of ' +
            'small transformations that follow, each kept honest by the tests. The chapter is a demonstration rather ' +
            'than a rule. It is also the strongest evidence in the book that its author does not expect anyone to ' +
            'write clean code on the first attempt.'
    },
    {
        setup: 'Persistence and transaction handling appear scattered across many domain classes.',
        question: 'What does the book call that?',
        a: 'God class',
        b: 'Feature envy',
        c: 'Cross-cutting concern',
        d: 'Temporal coupling',
        e: 'Train wreck',
        f: 'Leaky boundary',
        mmr: 400,
        tags: ['Clean Code', 'Architecture', 'Design'],
        explanation: 'A cross-cutting concern is one that cuts across the natural object boundaries, so it cannot be put ' +
            'in any single class without distorting it. The book reaches for aspects and proxies here rather than for ' +
            'ordinary decomposition, on the grounds that the concern really is everywhere and the decomposition ' +
            'cannot make it not be.'
    },
    {
        setup: 'Clean Code states three laws that constrain when you may write production code.',
        question: 'What must come first?',
        a: 'A design document',
        b: 'An interface',
        c: 'A failing test',
        d: 'A passing test',
        e: 'A code review',
        f: 'A benchmark',
        mmr: 400,
        tags: ['Clean Code', 'Testing', 'TDD'],
        explanation: 'The three laws put a failing test before any production code, allow only enough test to fail, and ' +
            'only enough production code to pass. Measurement finds a smaller effect than the book expects: test ' +
            'driven development has a small positive effect on external quality and little to none on productivity, ' +
            'and the benefit appears to come from fine-grained uniform cycles rather than from the test-first ' +
            'ordering itself.'
    },
    {
        setup: 'Clean Code opens by asking several well-known programmers to define clean code.',
        question: 'What do the answers share?',
        a: 'Metric thresholds',
        b: 'Shared definition',
        c: 'Care and readability',
        d: 'Tool preference',
        e: 'Testing rules',
        f: 'Language choice',
        mmr: 400,
        tags: ['Clean Code', 'Definitions', 'Readability'],
        explanation: 'The answers disagree about almost everything and converge on two things: the code reads as though ' +
            'someone cared, and it reads. The book presents that as its foundation. Measurement agrees more than you ' +
            'would expect: interview studies across students, educators and professionals find no commonly accepted ' +
            'definition of code quality, and readability is the property all three groups name most often.'
    },
    {
        setup: 'A team plans a six-month cleanup of a legacy system, citing Clean Code throughout.',
        question: 'What does the book promise?',
        a: 'Faster delivery',
        b: 'Fewer developers',
        c: 'Lower change cost',
        d: 'Zero defects',
        e: 'Better performance',
        f: 'Simpler hiring',
        mmr: 400,
        tags: ['Clean Code', 'Refactoring', 'Maintainability'],
        explanation: 'The promise is that clean code is cheaper to change, which is why the book keeps returning to the ' +
            'cost of reading. The measurement is genuinely mixed. Refactoring does not uniformly improve quality: ' +
            'individual scenarios have opposite effects on different attributes, one study found readers of ' +
            'unrefactored code solving two of three tasks faster, and yet a sustained refactoring period does ' +
            'significantly improve maintainability. The programme is a better bet than any single cleanup in it.'
    }
];
exports.default = cleanCodeArchitectQuestions;
