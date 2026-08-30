"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Clean Code (Robert C. Martin, 2008). A book bank tests what the book says,
// not whether the book is right. The book is the authority for the keyed
// answer; where docs/research/practice/code_quality.md grades a claim on the
// same subject, the explanation names both. No ledger reference is recorded
// for these questions, because the book is not the evidence.
const cleanCodePractitionerQuestions = [
    {
        setup: 'A reviewer cites Clean Code and asks you to rename a variable called d that holds elapsed days.',
        question: 'What must the new name reveal?',
        a: 'Its type',
        b: 'Its scope',
        c: 'Its intent',
        d: 'Its units',
        e: 'Its owner',
        f: 'Its lifetime',
        mmr: 200,
        tags: ['Clean Code', 'Naming', 'Readability'],
        explanation: 'The book opens with intention-revealing names: a name should answer why the thing exists, what it ' +
            'does and how it is used, so that a comment explaining it becomes unnecessary. This is the rule in the ' +
            'book that measurement supports best. Full-word identifiers are comprehended faster and more accurately ' +
            'than single letters or abbreviations, replicated across four controlled experiments, and the gap is ' +
            'largest on tasks needing semantic understanding.'
    },
    {
        setup: 'A colleague quotes Clean Code while splitting one forty-line function into six small ones.',
        question: 'What does the book claim that buys?',
        a: 'Faster execution',
        b: 'Fewer arguments',
        c: 'Easier comprehension',
        d: 'Less duplication',
        e: 'Smaller binaries',
        f: 'Simpler deployment',
        mmr: 200,
        tags: ['Clean Code', 'Functions', 'Readability'],
        explanation: 'The book is emphatic here: functions should be small, then smaller than that, and should do one ' +
            'thing. The stated payoff is that the code reads like prose. This is also the rule where the book and the ' +
            'measurement part company. A study that tested decomposition into small single-responsibility functions ' +
            'directly found the influence on understanding inconclusive. That is unsupported rather than disproven, ' +
            'and it is worth knowing that the most quoted rule in the book is the one nobody has demonstrated.'
    },
    {
        setup: 'Clean Code devotes a chapter to comments and is largely hostile to them.',
        question: 'What does it call a comment?',
        a: 'A design smell',
        b: 'A maintenance cost',
        c: 'A failure',
        d: 'A last resort',
        e: 'A reader aid',
        f: 'A review artifact',
        mmr: 200,
        tags: ['Clean Code', 'Comments', 'Readability'],
        explanation: 'The book treats a comment as a failure to express yourself in code, and says that the proper use of ' +
            'comments is to compensate for that failure. Measurement is mixed rather than agreeing: comments do ' +
            'improve how readable people judge code to be, and their effect on measured comprehension is ' +
            'inconsistent. The finding that matters is that judged readability is a poor proxy for comprehension, so ' +
            'both the book and its critics have been arguing from the wrong measure.'
    },
    {
        setup: 'Clean Code calls a long chain of calls through several returned objects a train wreck.',
        question: 'Which rule does that chain break?',
        a: 'Single responsibility',
        b: 'Open closed',
        c: 'Law of Demeter',
        d: 'Tell not ask',
        e: 'Dependency inversion',
        f: 'Interface segregation',
        mmr: 200,
        tags: ['Clean Code', 'Design', 'Coupling'],
        explanation: 'The Law of Demeter says a method should call methods on its own object, its parameters, objects it ' +
            'creates, and its own fields, and nothing further. A chain that walks through three returned objects ' +
            'knows the innards of all of them. Tell-not-ask is the neighbouring idea and is the closest wrong answer. ' +
            'No graded claim in this repo reaches the Law of Demeter, so the book is the only authority here, and the ' +
            'question tests what it argues rather than whether it is right.'
    },
    {
        setup: 'A method in review returns null when it finds no matching record.',
        question: 'What does the book require here?',
        a: 'Return null freely',
        b: 'Log and continue',
        c: 'Never return null',
        d: 'Return empty collections',
        e: 'Document the contract',
        f: 'Guard at entry',
        mmr: 200,
        tags: ['Clean Code', 'Error Handling', 'Design'],
        explanation: 'The book argues that returning null pushes a null check onto every caller, and that one missing ' +
            'check becomes a defect far from the method that caused it. It prescribes throwing an exception or ' +
            'returning a special case object instead. Returning an empty collection is the specific form of that ' +
            'advice for the collection case, which is why it is the closest wrong answer rather than a bad idea. No ' +
            'graded claim reaches this one either.'
    },
    {
        setup: 'Clean Code borrows a rule from scouting and applies it to every file you open.',
        question: 'What must you do?',
        a: 'Flag the module',
        b: 'File a ticket',
        c: 'Leave it cleaner',
        d: 'Test the change',
        e: 'Ask the owner',
        f: 'Note the debt',
        mmr: 200,
        tags: ['Clean Code', 'Refactoring', 'Process'],
        explanation: 'The Boy Scout Rule: leave the campground cleaner than you found it. The book claims continuous small ' +
            'cleanup prevents rot without ever needing a rewrite. Measurement makes this more interesting than it ' +
            'looks. A sustained refactoring period does significantly improve maintainability, while single ' +
            'refactorings make little difference and sometimes make things worse. The aggregate is what pays, so the ' +
            'rule works for the reason it gives and not the one you would guess from any one cleanup.'
    },
    {
        setup: 'Clean Code argues that a class should have exactly one reason to change.',
        question: 'What does it expect that to buy?',
        a: 'Faster tests',
        b: 'Smaller binaries',
        c: 'Easier maintenance',
        d: 'Fewer classes',
        e: 'Better performance',
        f: 'Simpler naming',
        mmr: 200,
        tags: ['Clean Code', 'Design', 'SOLID'],
        explanation: 'This is the Single Responsibility Principle, and the book expects it to make a system easier to ' +
            'maintain and to change. It also expects more classes rather than fewer, which is why that option is ' +
            'wrong. The evidence is thinner than the confidence: the literature advancing SOLID is expository, or ' +
            'prototype-scale metric exercises with no controlled comparison and no defect or effort outcome measured. ' +
            'The principle is graded folklore in this repo, which says nobody has shown it, not that it is false.'
    },
    {
        setup: 'Clean Code compares a source file to a newspaper article, read from the top down.',
        question: 'What belongs at the top?',
        a: 'The private helpers',
        b: 'The imports only',
        c: 'The broad concepts',
        d: 'The longest functions',
        e: 'The recent changes',
        f: 'The public fields',
        mmr: 200,
        tags: ['Clean Code', 'Formatting', 'Readability'],
        explanation: 'The newspaper metaphor asks for the highest level of abstraction at the top of the file and the ' +
            'details lower down, so a reader can stop as soon as they know enough. The book calls this vertical ' +
            'distance and treats it as a reading aid rather than a compilation concern. Nothing in this repo grades ' +
            'file-level ordering. The nearest measured claim is about nesting inside a function, which is a different ' +
            'question wearing similar clothes.'
    },
    {
        setup: 'A function in review has four levels of nested conditionals.',
        question: 'What should replace the nesting?',
        a: 'Add explaining comments',
        b: 'Split into classes',
        c: 'Extract nested blocks',
        d: 'Invert the conditions',
        e: 'Rename the variables',
        f: 'Introduce polymorphism',
        mmr: 200,
        tags: ['Clean Code', 'Functions', 'Readability'],
        explanation: 'The book says the blocks inside control statements should be one line long, and that line should be ' +
            'a call to a well-named function. Extracting the nesting is therefore also how the function gets its ' +
            'documentation. Measurement backs half of this: minimising nesting reduces the time spent reading code ' +
            'and raises the confidence of the reader, replicated once online and once by eye tracking. The gain in ' +
            'actually finding bugs was not significant.'
    },
    {
        setup: 'Clean Code endorses four rules of simple design and calls one problem the primary enemy.',
        question: 'Which is the primary enemy?',
        a: 'Long functions',
        b: 'Deep inheritance',
        c: 'Duplication',
        d: 'Global state',
        e: 'Missing tests',
        f: 'Large classes',
        mmr: 200,
        tags: ['Clean Code', 'Design', 'Duplication'],
        explanation: 'The book names duplication as the primary enemy of a well-designed system, on the grounds that every ' +
            'copy is another place a change has to land. Measurement does not rank it first. What ranks first are the ' +
            'smells characterised by long or complex code, which are both the most widespread and the most strongly ' +
            'linked to faults, while other smell types show weak or even opposite effects. The ranking is the book. ' +
            'The measurement puts long functions above duplicated ones.'
    }
];
exports.default = cleanCodePractitionerQuestions;
