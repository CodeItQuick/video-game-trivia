"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cleanCoderQuestions = [
    {
        question: 'A teammate writes the production code first, then adds a passing test. What did they lose?',
        a: 'Nothing meaningful — the same test exists either way once the commit lands',
        b: 'Only the ability to claim the work was done test-first in the commit message',
        c: 'The proof that the test can fail, so it may assert nothing silently',
        d: 'The red step, which is what shows the test is actually wired to the behaviour',
        e: 'Coverage on the branches, because tests written afterwards tend to miss edge cases',
        f: 'The chance to design the interface before the implementation constrained it',
        mmr: 500,
        tags: ['TDD', 'Design Principles']
    },
    {
        question: 'What is the Open/Closed Principle (OCP)?',
        a: 'Classes should expose behaviour through public methods and keep their fields private',
        b: 'A source file should only be edited in the environment where it was created',
        c: 'Entities should be open for extension but closed for modification',
        d: 'Once code is working and tested, new features should not require editing it',
        e: 'Schemas should accept new columns without forcing existing queries to change',
        f: 'Public APIs should accept but ignore unknown fields for forwards compatibility',
        mmr: 500,
        tags: ['SOLID', 'Design Principles']
    },
    {
        question: 'What is "Extract Method" refactoring?',
        a: 'Moving a static helper out of a utility class into its own top-level module',
        b: 'Widening a private method to public so a test can exercise it directly',
        c: 'Turning a fragment of a long method into its own method, named for its purpose',
        d: 'Pulling a block of statements out and replacing it with a call to it',
        e: 'Removing a method from a subclass and promoting it up to the parent class',
        f: 'Breaking a complex boolean expression apart into a chain of guard clauses',
        mmr: 500,
        tags: ['Refactoring', 'Code Smells']
    },
    {
        question: 'You see `order.getCustomer().getAddress().getPostcode()` in a PR. What is the objection?',
        a: 'The chain will throw if any link returns null, so it needs optional chaining',
        b: 'Three calls exceed the convention limit and it should be split into variables',
        c: 'The caller now depends on the shape of objects two levels away from it',
        d: 'It reaches through its collaborator instead of asking that collaborator directly',
        e: 'Each getter is a separate lookup, so the chain performs three redundant fetches',
        f: 'Getters expose internal state, so all three should be replaced by public fields',
        mmr: 500,
        tags: ['Coupling', 'Design Principles']
    },
    {
        question: 'Adding one currency to your app means editing eleven files. Which smell is that?',
        a: 'Divergent change — one class is being modified for many unrelated reasons',
        b: 'Primitive obsession, since currency is almost certainly modelled as a raw string',
        c: 'Shotgun surgery: one logical change forces edits scattered across many classes',
        d: 'The knowledge is spread too thin and should be gathered into one place',
        e: 'Duplicated code, because the same currency check was pasted into eleven places',
        f: 'Feature envy — eleven classes are all reaching into the same currency data',
        mmr: 500,
        tags: ['Code Smells', 'Coupling']
    },
    {
        question: 'A `Square` subclasses `Rectangle` and overrides `setWidth` to also set height. Tests break. Why?',
        a: 'The override forgot to call `super.setWidth()` before applying its own logic',
        b: 'Squares and rectangles should both implement a shared interface instead',
        c: 'Code written against `Rectangle` no longer behaves correctly given a `Square`',
        d: 'The subclass broke a contract that callers of the base type relied on',
        e: 'The tests were coupled to the concrete class and should have mocked it out',
        f: 'The override changed the parameter type contravariantly, which is unsound',
        mmr: 500,
        tags: ['SOLID', 'Design Principles']
    },
    {
        question: 'What is "primitive obsession" as a code smell?',
        a: 'Using integers for all arithmetic in order to sidestep floating-point rounding',
        b: 'Choosing plain data structures in preference to object-oriented class hierarchies',
        c: 'Modelling domain concepts as bare strings and integers instead of value objects',
        d: 'Using a raw string where a PhoneNumber type would carry the rules with it',
        e: 'Using magic strings as a substitute for a proper enumeration type',
        f: 'Storing complex state in one large JSON blob rather than in typed fields',
        mmr: 500,
        tags: ['Code Smells', 'Design Principles']
    },
    {
        question: 'You can make one change to a method nested four levels deep. What do you reach for first?',
        a: 'Wrap the whole body in a try/catch so no failure escapes the method uncaught',
        b: 'Add a comment at each level explaining which condition that block handles',
        c: 'Guard clauses: return early on the invalid cases so the happy path flattens out',
        d: 'Handle the precondition failures up front and drop a level of indentation',
        e: 'Split it in half and let the second half run only when the first succeeds',
        f: 'Invert the innermost condition so the shortest branch is evaluated first',
        mmr: 500,
        tags: ['Refactoring', 'Design Principles']
    },
    {
        question: 'A teammate says "we hit 90% coverage, so the suite is solid." What is wrong with that?',
        a: 'Nothing — 90% line coverage is the industry threshold for a healthy suite',
        b: 'Only that the remaining 10% is where defects statistically concentrate',
        c: 'Coverage records which lines ran, not whether anything was actually checked',
        d: 'A test can execute a line and assert nothing at all about the result',
        e: 'Line coverage is too weak a measure; the same claim holds at 90% branch coverage',
        f: 'The figure is meaningless unless assertions per test are also above a threshold',
        mmr: 500,
        tags: ['TDD', 'Design Principles']
    },
    {
        question: 'What is the Interface Segregation Principle (ISP)?',
        a: 'An interface should live in a separate file from its implementations',
        b: 'Each module should expose exactly one interface to all of its consumers',
        c: 'Clients should not be forced to depend on methods that they never use',
        d: 'Split fat interfaces into focused ones so implementors stop writing stubs',
        e: 'A published interface should stay backward-compatible and never lose methods',
        f: 'Interfaces between internal modules should be versioned separately from public APIs',
        mmr: 500,
        tags: ['SOLID', 'Design Principles']
    },
];
exports.default = cleanCoderQuestions;
