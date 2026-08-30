"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Clean Code (Robert C. Martin, 2008), entry tier: the surface rules from the
// chapters on names, functions, comments and formatting. A book bank tests what
// the book says, not whether the book is right. Where
// docs/research/practice/code_quality.md grades a claim on the same subject, the
// explanation names both. No ledger reference is recorded for these questions.
const cleanCodeReaderQuestions = [
    {
        setup: 'Clean Code objects to a variable named accountList when the value it holds is not a List.',
        question: 'What is the objection?',
        a: 'Poor spelling',
        b: 'Wrong scope',
        c: 'False information',
        d: 'Weak searchability',
        e: 'Mixed casing',
        f: 'Missing type',
        mmr: 100,
        tags: ['Clean Code', 'Naming', 'Readability'],
        explanation: 'The book calls this disinformation: a name that carries a meaning the code does not honour is worse ' +
            'than a vague one, because the reader trusts it. Its advice is to name the thing after what it is, so ' +
            'accounts rather than accountList. The searchability rule is real and belongs to a different name, the ' +
            'bare literal.'
    },
    {
        setup: 'Clean Code prefers a constant named MAX_CLASSES_PER_STUDENT over the bare number seven in the code.',
        question: 'What does the name buy?',
        a: 'Faster lookup',
        b: 'Type safety',
        c: 'Easy searching',
        d: 'Shorter lines',
        e: 'Fewer imports',
        f: 'Better caching',
        mmr: 100,
        tags: ['Clean Code', 'Naming', 'Maintainability'],
        explanation: 'The book argues that a single digit is impossible to find in a large codebase, while a long ' +
            'descriptive constant is trivial to find. The length is the point rather than a cost. This sits alongside ' +
            'the measured finding that full-word identifiers are comprehended faster and more accurately than ' +
            'abbreviations, which is the best-supported thing the book says.'
    },
    {
        setup: 'Clean Code gives one naming rule for classes and a different one for methods.',
        question: 'What must a method name be?',
        a: 'A noun phrase',
        b: 'An adjective',
        c: 'A verb phrase',
        d: 'A question',
        e: 'An abbreviation',
        f: 'A prefix',
        mmr: 100,
        tags: ['Clean Code', 'Naming', 'Conventions'],
        explanation: 'Classes are named with nouns or noun phrases, methods with verbs or verb phrases: Customer and ' +
            'AddressParser against deletePage and save. The book adds that accessors and predicates take the get, set ' +
            'and is prefixes. A question form reads well in a test name and is not the rule the book gives here.'
    },
    {
        setup: 'Clean Code ranks function signatures by how many arguments the function takes.',
        question: 'Which count does it prefer?',
        a: 'Three',
        b: 'Two',
        c: 'None',
        d: 'One',
        e: 'Four',
        f: 'Five',
        mmr: 100,
        tags: ['Clean Code', 'Functions', 'Design'],
        explanation: 'The ideal in the book is zero arguments, then one, then two. Three is described as needing special ' +
            'justification and more than three as needing very special justification. The reason given is testing: ' +
            'every argument multiplies the combinations a test has to cover, and a reader has to hold each one while ' +
            'reading the body.'
    },
    {
        setup: 'A function is called as render(true) in one place and as render(false) in another.',
        question: 'What does Clean Code prescribe?',
        a: 'Rename the parameter',
        b: 'Document the flag',
        c: 'Separate functions',
        d: 'Default the flag',
        e: 'Parameter reordering',
        f: 'Wrap the call',
        mmr: 100,
        tags: ['Clean Code', 'Functions', 'Design'],
        explanation: 'The book treats a boolean argument as an admission that the function does more than one thing, and ' +
            'says so loudly: render(true) tells the reader nothing at the call site. Its prescription is two ' +
            'functions with names that say which one you meant. Renaming the parameter improves the declaration and ' +
            'leaves every call site as opaque as before.'
    },
    {
        setup: 'A file carries thirty lines of commented-out code that nobody has touched for a year.',
        question: 'What does Clean Code prescribe?',
        a: 'Date the block',
        b: 'Move it lower',
        c: 'Delete it',
        d: 'Explain the reason',
        e: 'Keep for reference',
        f: 'Convert to tests',
        mmr: 100,
        tags: ['Clean Code', 'Comments', 'Maintainability'],
        explanation: 'The argument is short: version control already remembers the code, so the commented block adds ' +
            'nothing and nobody dares delete it because everyone assumes it matters. The book treats an old comment ' +
            'as an obligation the reader inherits. Explaining why it is there is the humane instinct and it makes the ' +
            'block permanent.'
    },
    {
        setup: 'Clean Code rejects most comments and then names several kinds it accepts.',
        question: 'Which kind does it accept?',
        a: 'Position markers',
        b: 'Change logs',
        c: 'Intent explanations',
        d: 'Closing braces',
        e: 'Attributions',
        f: 'Commented code',
        mmr: 100,
        tags: ['Clean Code', 'Comments', 'Readability'],
        explanation: 'The accepted list is short: legal comments, explanations of intent, clarification of code you cannot ' +
            'change, warnings of consequences, TODOs and amplification. Everything on the rejected list is something ' +
            'a tool now does better. Attribution and change logs are the clearest case, because version control has ' +
            'made both of them redundant rather than wrong.'
    },
    {
        setup: 'A private helper sits four hundred lines below the only function that calls it.',
        question: 'What does Clean Code object to?',
        a: 'File length',
        b: 'The visibility',
        c: 'The distance',
        d: 'The ordering rule',
        e: 'The naming',
        f: 'The indentation',
        mmr: 100,
        tags: ['Clean Code', 'Formatting', 'Readability'],
        explanation: 'Vertical distance is the rule: concepts that are closely related should be vertically close, so that ' +
            'a reader does not have to hunt or scroll. The book wants the caller above the callee and the two near ' +
            'each other. The file being long is a separate complaint and the book makes that one too, elsewhere.'
    },
    {
        setup: 'A method named checkPassword also initialises the user session when the password matches.',
        question: 'What does the book call that?',
        a: 'A guard clause',
        b: 'A boundary case',
        c: 'A side effect',
        d: 'A defensive check',
        e: 'A temporal coupling',
        f: 'A cross-cutting concern',
        mmr: 100,
        tags: ['Clean Code', 'Functions', 'Design'],
        explanation: 'The name promises a check and the body performs an initialisation, so the function does two things ' +
            'and only advertises one. The book calls the second one a side effect and treats it as a lie. It also ' +
            'notes the trap it creates: the session work now depends on the check being called first, which is a ' +
            'coupling the signature never mentions.'
    },
    {
        setup: 'A function mixes a high-level policy call with string concatenation and a loop index.',
        question: 'Which rule does that break?',
        a: 'Single responsibility',
        b: 'Command query separation',
        c: 'Single abstraction level',
        d: 'Small functions',
        e: 'Side-effect freedom',
        f: 'Short argument lists',
        mmr: 100,
        tags: ['Clean Code', 'Functions', 'Readability'],
        explanation: 'The book asks every statement in a function to sit at the same level of abstraction, so a reader can ' +
            'take the whole body at one altitude. Mixing policy with string handling forces them to change gear ' +
            'mid-sentence. Single responsibility is the neighbouring rule and it is about what the function is for ' +
            'rather than how far down it reaches.'
    }
];
exports.default = cleanCodeReaderQuestions;
