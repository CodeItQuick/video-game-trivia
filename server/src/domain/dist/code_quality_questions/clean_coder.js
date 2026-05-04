"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cleanCoderQuestions = [
    {
        question: 'What are the three steps of the TDD cycle?',
        a: 'Plan, Code, Deploy',
        b: 'Write, Review, Merge',
        c: 'Red, Green, Refactor — write a failing test first, then write the minimum production code to make it pass, then clean up the design without breaking the test',
        d: 'Fail, Pass, Improve — the discipline of letting a failing test drive implementation: you never write production code without a failing test demanding it, and you clean up after every passing cycle',
        e: 'Design, Implement, Test',
        f: 'Spike, Iterate, Stabilise',
        mmr: 500,
        tags: ['TDD', 'Design Principles']
    },
    {
        question: 'What is the Open/Closed Principle (OCP)?',
        a: 'Classes should expose public methods and hide private fields',
        b: 'Source files should be opened for editing only in the IDE they were created in',
        c: 'Software entities should be open for extension but closed for modification — new behaviour is added by extending existing code (via inheritance or composition), not by changing it',
        d: 'A design principle stating that once a class is working and tested, its existing behaviour should not need to change to accommodate new features; new requirements are satisfied by adding new code rather than editing stable code',
        e: 'Database schemas should allow new columns without requiring existing queries to change',
        f: 'Public APIs should accept but ignore unknown fields for forwards compatibility',
        mmr: 500,
        tags: ['SOLID', 'Design Principles']
    },
    {
        question: 'What is "Extract Method" refactoring?',
        a: 'Moving a static method from a utility class to its own top-level module',
        b: 'Converting a private method to a public one so it can be tested directly',
        c: 'Taking a fragment of code in a long method and turning it into its own method with a name that describes its purpose — improving readability and enabling reuse',
        d: 'Identifying a cohesive block of statements within a larger method and pulling them out into a named method, replacing the original block with a call to the new method — one of the most common and valuable refactorings',
        e: 'Removing a method from a subclass and promoting it to the parent class',
        f: 'Decomposing a complex boolean expression into a chain of guard clauses',
        mmr: 500,
        tags: ['Refactoring', 'Code Smells']
    },
    {
        question: 'What is the Law of Demeter (LoD)?',
        a: 'A law that prohibits importing more than ten external modules in a single file',
        b: 'A rule that every public method must have a corresponding unit test',
        c: 'A design guideline that a unit should only talk to its immediate collaborators — it should not reach through an object to access another object\'s internals (no "train wrecks" like `a.getB().getC().doSomething()`)',
        d: 'The principle of least knowledge: an object should only call methods on itself, objects passed in as parameters, objects it creates, and its direct component objects — chaining calls through multiple layers tightly couples code to internal structure',
        e: 'A convention that method chains should not exceed three calls before being broken into variables',
        f: 'A security principle that each service should only access the data it directly needs',
        mmr: 500,
        tags: ['Coupling', 'Design Principles']
    },
    {
        question: 'What is "Shotgun Surgery" as a code smell?',
        a: 'Making large, sweeping refactors that break multiple tests simultaneously',
        b: 'Adding feature flags to many files at once to control a gradual rollout',
        c: 'When a single change requires making many small modifications across many different classes — the opposite of SRP; responsibility is scattered rather than cohesive, so one logical change forces many physical changes',
        d: 'A smell where every time you make a change, you have to touch a large number of classes — indicating that related logic is spread too thinly across the codebase rather than being grouped in one place',
        e: 'A development practice of editing many files in a single commit without a clear plan',
        f: 'When a developer applies the same fix to multiple copies of duplicated code without consolidating it',
        mmr: 500,
        tags: ['Code Smells', 'Coupling']
    },
    {
        question: 'What is the Liskov Substitution Principle (LSP)?',
        a: 'Subclasses should always call `super()` before executing their own constructor logic',
        b: 'Interfaces should be defined at the point of use, not at the point of implementation',
        c: 'Objects of a superclass should be replaceable with objects of any subclass without altering the correctness of the program — subtypes must honour the contract of their base type',
        d: 'If class B extends class A, then anywhere an A is expected, a B must work correctly — LSP violations occur when a subclass overrides a method in a way that breaks callers who expected the base class contract to hold',
        e: 'All methods inherited from a parent class must be overridden in the child class',
        f: 'A type system rule that covariant return types are allowed but contravariant parameter types are not',
        mmr: 500,
        tags: ['SOLID', 'Design Principles']
    },
    {
        question: 'What is "primitive obsession" as a code smell?',
        a: 'Using integer types for all numeric calculations to avoid floating-point errors',
        b: 'Preferring simple data structures over object-oriented class hierarchies',
        c: 'Overusing primitive types (strings, integers, booleans) to represent domain concepts instead of creating small, descriptive value objects — e.g., representing a phone number as a raw string rather than a `PhoneNumber` type',
        d: 'A smell where domain concepts that have their own rules and invariants are modelled as bare primitives, losing type safety and forcing validation logic to be scattered everywhere a primitive is used',
        e: 'Using magic strings as enum substitutes instead of a proper enumeration type',
        f: 'Storing complex state in a single large JSON blob rather than typed fields',
        mmr: 500,
        tags: ['Code Smells', 'Design Principles']
    },
    {
        question: 'What is the purpose of a "guard clause" (early return)?',
        a: 'To add a security check that validates the caller\'s authentication token',
        b: 'To wrap the entire method body in a try/catch for error handling',
        c: 'To handle precondition failures at the top of a method and return immediately, reducing nesting and making the happy path the primary flow of the method',
        d: 'An early return that handles an edge case or invalid input right at the top of a function, eliminating a level of indentation for the rest of the method and keeping the main logic uncluttered',
        e: 'A conditional that prevents the method from running in a non-production environment',
        f: 'A runtime assertion that throws if a required dependency has not been injected',
        mmr: 500,
        tags: ['Refactoring', 'Design Principles']
    },
    {
        question: 'What is "code coverage" and what are its limitations?',
        a: 'The percentage of production incidents caught by automated tests before release',
        b: 'A metric that measures how many team members have reviewed each file in the repository',
        c: 'The percentage of lines (or branches) executed by a test suite — useful for finding untested code, but high coverage does not guarantee good tests; tests can execute code without asserting anything meaningful',
        d: 'A measure of how much source code is exercised when tests run; 100% coverage means every line ran, not that every behaviour was verified — a test that calls a function without checking its output achieves coverage while catching nothing',
        e: 'A static analysis metric that counts the ratio of test files to production files in a project',
        f: 'A CI gate that blocks merges if the number of assertions per test falls below a threshold',
        mmr: 500,
        tags: ['TDD', 'Design Principles']
    },
    {
        question: 'What is the Interface Segregation Principle (ISP)?',
        a: 'Interfaces should be defined in a separate file from their implementations',
        b: 'Each module should expose only one interface to its consumers',
        c: 'Clients should not be forced to depend on methods they do not use — large interfaces should be split into smaller, role-specific ones so that implementors only have to know about the methods relevant to them',
        d: 'Fat interfaces that lump many unrelated methods together force every implementor to provide stubs for methods it doesn\'t need; splitting them into focused role interfaces means classes implement only what they actually use',
        e: 'Public interfaces should be backward-compatible and never have methods removed',
        f: 'Internal interfaces between modules should be versioned independently of public APIs',
        mmr: 500,
        tags: ['SOLID', 'Design Principles']
    },
];
exports.default = cleanCoderQuestions;
