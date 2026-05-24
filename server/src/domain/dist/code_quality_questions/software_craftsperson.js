"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const softwareCraftspersonQuestions = [
    {
        question: 'What is the Dependency Inversion Principle (DIP)?',
        a: 'Dependencies should be resolved at compile time, not at runtime',
        b: 'Dependency injection frameworks should handle all object creation',
        c: 'High-level modules should not depend on low-level modules; both should depend on abstractions — and abstractions should not depend on details; details should depend on abstractions',
        d: 'The principle that the direction of dependency should point towards stable abstractions rather than volatile concrete implementations, so that changes to low-level details do not force changes to high-level policy',
        e: 'All dependencies should be passed as constructor arguments, never set after construction',
        f: 'Circular dependencies between modules are prohibited by the build system',
        mmr: 1000,
        tags: ['SOLID', 'Coupling']
    },
    {
        question: 'What is the difference between cohesion and coupling?',
        a: 'Cohesion measures test speed; coupling measures deployment frequency',
        b: 'Cohesion is about class size; coupling is about inheritance depth',
        c: 'Cohesion is the degree to which elements inside a module belong together; coupling is the degree of interdependence between modules — high cohesion and low coupling is the target for maintainable design',
        d: 'Cohesion describes how related the responsibilities within a unit are (high cohesion = focused); coupling describes how much one unit knows about another (low coupling = independent) — they are complementary forces in design quality',
        e: 'Cohesion is a runtime property; coupling is a static property measured by import counts',
        f: 'Cohesion measures horizontal dependencies between services; coupling measures vertical dependencies within a service',
        mmr: 1000,
        tags: ['Cohesion', 'Coupling', 'Design Principles']
    },
    {
        question: 'What is the Strategy design pattern?',
        a: 'A pattern where a class holds a reference to one of its subclasses to vary its behaviour',
        b: 'A pattern that wraps an object to add responsibilities at runtime without subclassing',
        c: 'A behavioural pattern that defines a family of algorithms, encapsulates each one behind an interface, and makes them interchangeable — the client depends on the interface rather than a concrete algorithm',
        d: 'A GoF pattern that lets you switch out algorithms or behaviours at runtime by composing an object with a strategy interface implementation, following OCP and DIP: the context is closed to modification but open to new strategies',
        e: 'A pattern that sequences a series of processing steps, each receiving the output of the previous',
        f: 'A creational pattern that delegates instantiation to a factory method overridden by subclasses',
        mmr: 1000,
        tags: ['Design Patterns', 'SOLID']
    },
    {
        question: 'What is "connascence" in software design?',
        a: 'The rate at which two components are deployed together in a release pipeline',
        b: 'A metric that measures the number of shared database tables between services',
        c: 'A measure of coupling: two components are connascent when a change to one requires a corresponding change in the other — types range from weak (name) to strong (algorithm), with stronger connascence indicating tighter coupling',
        d: 'A vocabulary for describing coupling strength: connascence of name (shared identifier) is the weakest form; connascence of algorithm (shared implementation logic) is among the strongest — useful for evaluating refactoring impact',
        e: 'A design review technique for identifying which classes are most likely to change together',
        f: 'A static analysis metric that counts the number of shared constants between two files',
        mmr: 1000,
        tags: ['Coupling', 'Design Principles']
    },
    {
        question: 'What is the Decorator design pattern?',
        a: 'A pattern that generates boilerplate code using compile-time annotations',
        b: 'A pattern where a builder object constructs complex objects step by step',
        c: 'A structural pattern that wraps an object with another object that shares the same interface, adding new behaviour while delegating core behaviour to the wrapped instance — a composable alternative to subclassing',
        d: 'A GoF pattern for attaching additional responsibilities to objects dynamically: the decorator implements the component interface, delegates to the wrapped component, and adds its own logic before or after — stacking decorators is equivalent to stacking behaviours',
        e: 'A Vue/Angular feature that attaches metadata to a class to configure its role in the framework',
        f: 'A pattern that converts the interface of a class into another interface clients expect',
        mmr: 1000,
        tags: ['Design Patterns', 'SOLID']
    },
    {
        question: 'What is YAGNI and when should it override DRY?',
        a: 'You Ain\'t Gonna Need It — always write the simplest possible code, never abstract anything',
        b: 'Your API Gets New Integrations — add extension points early so third parties can plug in',
        c: 'You Aren\'t Gonna Need It — don\'t add functionality or abstraction until there is a real, present need for it; speculative generality is a code smell',
        d: 'YAGNI says: don\'t build for hypothetical futures. It overrides DRY when you have only one use of a pattern — abstracting two pieces of code that merely look similar creates coupling; wait for a third occurrence before extracting the abstraction',
        e: 'A principle that says existing code should never be rewritten unless a bug is confirmed',
        f: 'You Always Gain Nothing Incrementally — a critique of iterative delivery models',
        mmr: 1000,
        tags: ['Design Principles', 'Refactoring']
    },
    {
        question: 'What is the Observer design pattern?',
        a: 'A pattern where a supervisor object monitors child workers for failure and restarts them',
        b: 'A pattern that logs every method call on an object for debugging purposes',
        c: 'A behavioural pattern that defines a one-to-many dependency between objects so that when one object (subject) changes state, all its registered dependents (observers) are notified and updated automatically',
        d: 'A GoF pattern decoupling an event source from its consumers: the subject maintains a list of observers and calls their `update()` method on state change — the foundation of event-driven systems and reactive programming',
        e: 'A monitoring pattern where a dedicated thread samples object state at regular intervals',
        f: 'A pattern that records all state changes to an object so they can be replayed or undone',
        mmr: 1000,
        tags: ['Design Patterns', 'Coupling']
    },
    {
        question: 'What is cyclomatic complexity and why does it matter?',
        a: 'A runtime metric that measures how many times a loop body executes per second',
        b: 'The number of distinct classes that a method directly instantiates',
        c: 'A code metric that counts the number of linearly independent paths through a method — calculated as the number of decision points (if, for, while, case) plus one — high values indicate complex, hard-to-test code',
        d: 'A static measure of the number of decision branches in a unit: a method with cyclomatic complexity 1 has no branches; each if/else/loop adds 1. Values above 10 are a common threshold for refactoring because the number of test cases needed equals the complexity',
        e: 'A performance metric measuring the ratio of CPU cycles spent in a function relative to total execution time',
        f: 'The depth of the inheritance hierarchy for a given class',
        mmr: 1000,
        tags: ['Code Smells', 'Refactoring']
    },
    {
        question: 'What is "tell, don\'t ask" as a design principle?',
        a: 'Prefer synchronous method calls over asynchronous callbacks for clarity',
        b: 'Commands should return void; queries should return data but not mutate state',
        c: 'You should tell an object what to do rather than querying its state and then making decisions for it — keep decision logic with the data it acts on',
        d: 'A corollary of encapsulation: instead of asking an object for its state and acting on it externally, send a command that lets the object act on its own state — this keeps behaviour close to data and prevents scattered conditional logic',
        e: 'A debugging principle: output assertions should be verbal descriptions, not boolean checks',
        f: 'A documentation standard where methods are documented with imperative-mood descriptions',
        mmr: 1000,
        tags: ['Design Principles', 'Cohesion']
    },
    {
        question: 'What is the Command Query Separation (CQS) principle?',
        a: 'Database queries and application commands should run in separate threads',
        b: 'SQL SELECT statements should never modify data; mutations must use INSERT/UPDATE/DELETE',
        c: 'Every method should either be a command that performs an action (with side effects) or a query that returns data (without side effects), but not both — mixing them makes code harder to reason about',
        d: 'A principle attributed to Bertrand Meyer: functions that return values should not mutate state; procedures that mutate state should return void. Separating the two makes code more predictable — you can call a query freely without worrying about surprising mutations',
        e: 'A CQRS architecture pattern where read and write models use separate database replicas',
        f: 'An API design rule that GET endpoints must be idempotent and POST endpoints must not return data',
        mmr: 1000,
        tags: ['Design Principles', 'SOLID']
    },
];
exports.default = softwareCraftspersonQuestions;
