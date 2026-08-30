"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Clean Code (Robert C. Martin, 2008), senior tier: error handling, boundaries,
// unit tests and classes. A book bank tests what the book says, not whether the
// book is right. Where docs/research/practice/code_quality.md grades a claim on
// the same subject, the explanation names both. No ledger reference is recorded
// for these questions.
const cleanCodeReviewerQuestions = [
    {
        setup: 'A legacy API returns error codes, and every caller checks the return value on the next line.',
        question: 'What does Clean Code prescribe?',
        a: 'Codes plus logging',
        b: 'Codes with constants',
        c: 'Throw exceptions',
        d: 'Return null',
        e: 'Runtime assertions',
        f: 'Wrap the caller',
        mmr: 300,
        tags: ['Clean Code', 'Error Handling', 'Design'],
        explanation: 'The book argues that return codes clutter the caller: the error handling and the work end up ' +
            'interleaved on the page, and a caller who forgets the check gets no warning at all. Throwing separates ' +
            'the two, so the happy path reads on its own. It is one of the places where the book is arguing about ' +
            'readability rather than correctness, and it says so.'
    },
    {
        setup: 'A method accepts null for one parameter and guards against it on its first line.',
        question: 'What does the book object to?',
        a: 'The guard style',
        b: 'The parameter order',
        c: 'Passing null',
        d: 'The exception type',
        e: 'The method length',
        f: 'The naming',
        mmr: 300,
        tags: ['Clean Code', 'Error Handling', 'Design'],
        explanation: 'The book has two symmetrical rules and this is the harder one: do not return null, and do not pass ' +
            'null either. A guard is the best available response once null is already arriving, and it is a repair ' +
            'rather than a design. The book prefers an API where passing null is impossible, so no guard is needed.'
    },
    {
        setup: 'A wrapper catches three vendor exceptions and rethrows a single exception of its own.',
        question: 'Why does Clean Code approve?',
        a: 'Fewer classes',
        b: 'Faster failure',
        c: 'Simpler callers',
        d: 'Better logging',
        e: 'Stronger typing',
        f: 'Cleaner stack traces',
        mmr: 300,
        tags: ['Clean Code', 'Error Handling', 'Boundaries'],
        explanation: 'The book defines exception classes by the needs of the caller, not by the source of the error. When ' +
            'three vendor failures are handled the same way, three catch blocks are three copies of one decision. The ' +
            'wrapper also decouples you from that vendor, which the book presents as the second benefit rather than ' +
            'the first.'
    },
    {
        setup: 'Clean Code recommends writing tests against a third-party library before you use it.',
        question: 'What do those tests check?',
        a: 'Your own code',
        b: 'The build setup',
        c: 'The library behaviour',
        d: 'The upgrade path',
        e: 'The license terms',
        f: 'The performance profile',
        mmr: 300,
        tags: ['Clean Code', 'Boundaries', 'Testing'],
        explanation: 'The book calls these learning tests: experiments that record what the library actually does, run as ' +
            'tests so the knowledge survives. The second benefit is the upgrade path, because the same tests fail the ' +
            'day a new version changes behaviour, which is why that is the closest wrong answer rather than a bad ' +
            'reason to keep them.'
    },
    {
        setup: 'A vendor Map type appears in the method signatures of forty classes across your system.',
        question: 'What does Clean Code prescribe?',
        a: 'A shared alias',
        b: 'A base class',
        c: 'A wrapper class',
        d: 'An interface only',
        e: 'A vendor upgrade',
        f: 'A static import',
        mmr: 300,
        tags: ['Clean Code', 'Boundaries', 'Coupling'],
        explanation: 'The book asks you to keep a third-party boundary inside a class you own, so the vendor type appears ' +
            'in one place rather than forty. The wrapper can also narrow the API to the part you use. An interface ' +
            'alone still spreads the vendor types through every signature that mentions them, which is the thing ' +
            'being complained about.'
    },
    {
        setup: 'A test method asserts five unrelated behaviours of the same class in sequence.',
        question: 'What does Clean Code prescribe?',
        a: 'Add comments',
        b: 'Order the asserts',
        c: 'One concept each',
        d: 'One assert each',
        e: 'Rename the method',
        f: 'Split the class',
        mmr: 300,
        tags: ['Clean Code', 'Testing', 'Readability'],
        explanation: 'The book raises the single-assert rule and then softens it deliberately: the number of asserts should ' +
            'be minimised, and the rule that actually matters is one concept per test. A test of one concept may ' +
            'need several asserts to state it. Five unrelated behaviours is five tests, and each failure then names ' +
            'itself.'
    },
    {
        setup: 'A team keeps its production code clean and lets the test suite rot.',
        question: 'What does Clean Code say?',
        a: 'Tests may rot',
        b: 'Tests rank lower',
        c: 'Tests rank equal',
        d: 'Stale test removal',
        e: 'Generate them instead',
        f: 'Prefer integration tests',
        mmr: 300,
        tags: ['Clean Code', 'Testing', 'Maintainability'],
        explanation: 'The chapter is blunt that test code is as important as production code, on the grounds that dirty ' +
            'tests are what make a suite too expensive to keep, and a suite nobody keeps is what makes production ' +
            'code impossible to change. The book treats the rot as the cause of the later paralysis rather than as a ' +
            'harmless economy.'
    },
    {
        setup: 'A class carries nine fields, and most of its methods touch only two of them.',
        question: 'What does the book diagnose?',
        a: 'High coupling',
        b: 'Deep inheritance',
        c: 'Low cohesion',
        d: 'Too many fields',
        e: 'Poor naming',
        f: 'Weak encapsulation',
        mmr: 300,
        tags: ['Clean Code', 'Classes', 'Design'],
        explanation: 'Cohesion in the book is measured by how many of the fields each method uses: maximal cohesion is ' +
            'every method touching every variable. When a subset of the methods shares a subset of the fields, the ' +
            'book reads that as two classes wearing one name and says the split is trying to happen. The field count ' +
            'is the symptom rather than the diagnosis.'
    },
    {
        setup: 'Adding a new report type means editing a switch statement inside five existing classes.',
        question: 'Which principle is violated?',
        a: 'Single responsibility',
        b: 'Interface segregation',
        c: 'Open closed',
        d: 'Liskov substitution',
        e: 'Dependency inversion',
        f: 'Least knowledge',
        mmr: 300,
        tags: ['Clean Code', 'Classes', 'SOLID'],
        explanation: 'Open closed asks that new behaviour arrive as new code rather than as edits to working code, and a ' +
            'switch that grows by one case per feature is the standard counterexample. The book is confident here. ' +
            'The measurement is not: the literature advancing SOLID is expository or prototype-scale, with no ' +
            'controlled comparison and no defect or effort outcome, so this repo grades the SOLID maintainability ' +
            'claim as folklore.'
    },
    {
        setup: 'A method in one class calls six getters on another class and none of its own.',
        question: 'What does Clean Code diagnose?',
        a: 'Poor cohesion',
        b: 'Train wreck',
        c: 'Feature envy',
        d: 'Hidden coupling',
        e: 'Weak naming',
        f: 'God class',
        mmr: 300,
        tags: ['Clean Code', 'Smells', 'Design'],
        explanation: 'Feature envy: the method wants to live in the other class, because that is where the data it uses ' +
            'already is. The book lists it among the smells and treats the fix as moving the method rather than ' +
            'adding more getters. A train wreck is the neighbouring smell and it is about chaining through several ' +
            'objects rather than leaning on one.'
    }
];
exports.default = cleanCodeReviewerQuestions;
