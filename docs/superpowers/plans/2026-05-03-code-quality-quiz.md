# Code Quality & Clean Code Quiz Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Code Quality & Clean Code quiz with a 40-question bank (4 tiers × 10) and a complete frontend quiz experience.

**Architecture:** Mirrors the Frontend Specialisation quiz exactly — four question files feed a `CodeQualityQuestioner extends TieredQuestioner`, registered in the factory; the frontend adds a definition file, GameOver, Statistics, and a registry entry.

**Tech Stack:** TypeScript (domain), Vue 3 + Vite + Tailwind v4 (frontend), Vitest (tests). Build with `npm run build` in `domain/` before running frontend.

---

## File Map

**Create (domain):**
- `domain/src/code_quality_questions/code_reviewer.ts` — 10 easy questions
- `domain/src/code_quality_questions/clean_coder.ts` — 10 medium questions
- `domain/src/code_quality_questions/software_craftsperson.ts` — 10 hard questions
- `domain/src/code_quality_questions/principal_engineer.ts` — 10 extreme questions
- `domain/src/code-quality-questioner.ts` — questioner class

**Modify (domain):**
- `domain/src/questioner-factory.ts` — register `'code-quality'`
- `domain/tests/questioner-factory.test.ts` — add two tests for `CodeQualityQuestioner`

**Create (frontend):**
- `frontend/src/quizzes/code-quality/code-quality-quiz.definition.ts`
- `frontend/src/quizzes/code-quality/GameOver.vue`
- `frontend/src/quizzes/code-quality/Statistics.vue`

**Modify (frontend):**
- `frontend/src/quiz-registry/quiz-registry.ts` — register `codeQualityQuizDefinition`

---

## Task 1: Easy question bank — Code Reviewer tier

**Files:**
- Create: `domain/src/code_quality_questions/code_reviewer.ts`

- [ ] **Step 1: Create the file**

```typescript
const codeReviewerQuestions = [
    {
        question: 'What does the Single Responsibility Principle (SRP) state?',
        a: 'A class should have at most one public method',
        b: 'A module should import from only one external library',
        c: 'Every class or module should have one, and only one, reason to change — meaning it should encapsulate a single concern so that changes to one part of the system do not ripple into unrelated code',
        d: 'A unit of code should do one thing well, with all its behaviour serving a single clearly defined purpose — this makes it easier to understand, test, and change without breaking unrelated functionality',
        e: 'Functions should not call more than one other function',
        f: 'Each file should export exactly one symbol',
        mmr: 250,
        tags: ['SOLID', 'Design Principles']
    },
    {
        question: 'What is a "code smell"?',
        a: 'A runtime error caused by unhandled exceptions in production code',
        b: 'A performance bottleneck detected by a profiler',
        c: 'A surface indication in source code that usually corresponds to a deeper problem — not a bug itself, but a signal that the design may be hindering maintainability or extension',
        d: 'A characteristic of code that hints at a design problem: things like very long methods, duplicated logic, or deeply nested conditionals — smells don\'t break the program but make it harder to change safely',
        e: 'A linting rule violation caught by a static analysis tool',
        f: 'Unused variables or imports left in the codebase after refactoring',
        mmr: 250,
        tags: ['Code Smells', 'Refactoring']
    },
    {
        question: 'What does DRY stand for and what does it mean?',
        a: 'Delete Redundant Yield — remove generator functions that produce duplicate values',
        b: 'Declarative Reuse Yardstick — a measure of how composable a codebase is',
        c: 'Don\'t Repeat Yourself — every piece of knowledge or logic should have a single, authoritative representation in the system; duplication means two places must change when the requirement changes',
        d: 'Don\'t Repeat Yourself — a principle stating that duplication of logic or data creates maintenance risk because a change to one copy must be replicated to all others, and any missed copy introduces a bug',
        e: 'Develop Robust Yields — a testing principle about generating representative test inputs',
        f: 'Don\'t Rewrite Yesterday — a guideline to avoid unnecessary refactoring of working code',
        mmr: 250,
        tags: ['Design Principles', 'Refactoring']
    },
    {
        question: 'What is the purpose of a code review?',
        a: 'To assign blame for bugs introduced in a pull request',
        b: 'To check that variable names match the company naming convention document',
        c: 'To catch defects, share knowledge, ensure consistency with team standards, and provide a second set of eyes on design decisions before code enters the main branch',
        d: 'A collaborative quality gate where peers examine proposed changes for correctness, maintainability, security concerns, and alignment with the codebase\'s established patterns — improving both the code and the team\'s shared understanding',
        e: 'To measure individual developer productivity based on lines of code submitted',
        f: 'To automatically enforce linting and formatting rules before merge',
        mmr: 250,
        tags: ['Code Review', 'Team Practices']
    },
    {
        question: 'What is "dead code"?',
        a: 'Code that throws an exception and halts the program',
        b: 'Code that is only executed during end-to-end tests and never in production',
        c: 'Code that is part of the compiled or interpreted program but can never be reached during any execution — for example, statements after an unconditional return, or functions that nothing in the codebase calls',
        d: 'Unreachable or unused code that occupies space and adds cognitive overhead without providing any value — it should be deleted because it confuses readers and may be mistakenly maintained',
        e: 'Legacy code that has not been touched in more than six months',
        f: 'Code that depends on a deprecated library scheduled for removal',
        mmr: 250,
        tags: ['Code Smells', 'Refactoring']
    },
    {
        question: 'What does it mean for a function to have a "side effect"?',
        a: 'The function takes longer to run than its Big-O complexity suggests',
        b: 'The function calls itself recursively, potentially causing a stack overflow',
        c: 'The function modifies state outside its own scope — such as mutating a global variable, writing to a file, or changing a passed-in object — in addition to (or instead of) returning a value',
        d: 'Any observable effect a function has beyond returning its result: mutating shared state, logging, network calls, or changing its arguments — side effects make behaviour harder to reason about and test in isolation',
        e: 'The function produces different output each time it is called with the same input',
        f: 'A performance penalty introduced by excessive object allocation inside a loop',
        mmr: 250,
        tags: ['Design Principles', 'Functional']
    },
    {
        question: 'What is "magic number" as a code smell?',
        a: 'A prime number used as a hash seed in a cryptographic algorithm',
        b: 'A hardcoded loop iteration count that cannot be changed at runtime',
        c: 'A numeric literal embedded directly in code without explanation — its meaning is not apparent from context, forcing readers to guess what `86400` or `0.15` represents rather than reading a named constant',
        d: 'An unnamed constant value scattered through the code whose purpose is unclear without wider context — replacing it with a well-named constant (e.g., `SECONDS_PER_DAY = 86400`) makes intent explicit and centralises the value',
        e: 'A number generated by a random seed that produces unpredictable test failures',
        f: 'A compiler optimisation that replaces constant expressions with their computed values',
        mmr: 250,
        tags: ['Code Smells', 'Naming']
    },
    {
        question: 'What is "feature envy" as a code smell?',
        a: 'When a product manager requests features that the engineering team considers unnecessary',
        b: 'When a class has more public methods than any other class in the module',
        c: 'When a method accesses the data or behaviour of another class more than its own — suggesting the method would be better placed on the class it is so interested in',
        d: 'A smell where a method spends most of its time manipulating another object\'s data, indicating a misalignment between where logic lives and where data lives — the method likely belongs on the other class',
        e: 'When a developer duplicates functionality that already exists in a third-party library',
        f: 'When a class imports more symbols from external modules than from its own package',
        mmr: 250,
        tags: ['Code Smells', 'Coupling']
    },
    {
        question: 'What is the purpose of meaningful variable names?',
        a: 'To reduce file size by keeping identifiers short for faster parsing',
        b: 'To satisfy linter rules that enforce a minimum identifier length',
        c: 'To make code self-documenting — a name like `elapsedTimeInSeconds` communicates intent without a comment, reducing the cognitive load on the reader and the chance of misuse',
        d: 'Good names eliminate the need for most inline comments by encoding intent directly: `userAccountBalance` is unambiguous; `x` or `temp` requires the reader to trace execution to understand meaning — meaningful names are the cheapest form of documentation',
        e: 'To ensure that auto-complete suggestions are unique across the project',
        f: 'To comply with the ISO 9001 software quality management standard',
        mmr: 250,
        tags: ['Naming', 'Design Principles']
    },
    {
        question: 'What is "long method" as a code smell?',
        a: 'A method whose name exceeds the team\'s agreed character limit for identifiers',
        b: 'A method that takes more than five parameters in its signature',
        c: 'A method that has grown too large to understand in one reading — typically doing several distinct things, which should be extracted into smaller, named methods that each have a single clear purpose',
        d: 'A method that spans many lines because it handles multiple concerns: validation, transformation, persistence, and logging all in one block — hard to test, review, and reuse; the fix is extracting each concern into its own method',
        e: 'A method that calls a chain of more than three other methods',
        f: 'A method that returns a value only after evaluating a complex conditional tree',
        mmr: 250,
        tags: ['Code Smells', 'Refactoring']
    },
];

export default codeReviewerQuestions;
```

- [ ] **Step 2: Commit**

```bash
git add domain/src/code_quality_questions/code_reviewer.ts
git commit -m "feat(domain): add Code Reviewer (easy) question bank for code quality quiz"
```

---

## Task 2: Medium question bank — Clean Coder tier

**Files:**
- Create: `domain/src/code_quality_questions/clean_coder.ts`

- [ ] **Step 1: Create the file**

```typescript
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

export default cleanCoderQuestions;
```

- [ ] **Step 2: Commit**

```bash
git add domain/src/code_quality_questions/clean_coder.ts
git commit -m "feat(domain): add Clean Coder (medium) question bank for code quality quiz"
```

---

## Task 3: Hard question bank — Software Craftsperson tier

**Files:**
- Create: `domain/src/code_quality_questions/software_craftsperson.ts`

- [ ] **Step 1: Create the file**

```typescript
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

export default softwareCraftspersonQuestions;
```

- [ ] **Step 2: Commit**

```bash
git add domain/src/code_quality_questions/software_craftsperson.ts
git commit -m "feat(domain): add Software Craftsperson (hard) question bank for code quality quiz"
```

---

## Task 4: Extreme question bank — Principal Engineer tier

**Files:**
- Create: `domain/src/code_quality_questions/principal_engineer.ts`

- [ ] **Step 1: Create the file**

```typescript
const principalEngineerQuestions = [
    {
        question: 'What is the Strangler Fig pattern for legacy modernisation?',
        a: 'Deleting old code in bulk and rewriting the system from scratch on a new stack',
        b: 'Wrapping a legacy system in a new API and never touching the internals again',
        c: 'Incrementally replacing parts of a legacy system by routing specific functionality to new implementations alongside the old, gradually strangling the legacy code until it can be safely removed',
        d: 'A migration strategy named after the strangler fig tree: new code grows around the old system, intercepting calls and handling them with modern implementations. As coverage grows, the legacy core shrinks and is eventually deleted — low risk and continuously shippable',
        e: 'A database migration technique that runs old and new schemas in parallel until data parity is confirmed',
        f: 'A branching strategy where a long-lived legacy branch receives cherry-picked fixes from the main branch',
        mmr: 2000,
        tags: ['Legacy Code', 'Refactoring']
    },
    {
        question: 'What is "evolutionary design" and how does it differ from big-design-up-front?',
        a: 'Evolutionary design means rewriting the system every two years to take advantage of new frameworks',
        b: 'BDUF produces a complete specification before coding; evolutionary design skips all design work',
        c: 'Evolutionary design lets the architecture emerge through iterative delivery and continuous refactoring, guided by tests and feedback — good design emerges from responding to real requirements rather than predicted ones',
        d: 'A philosophy where the codebase\'s structure adapts continuously to actual usage: you refactor ruthlessly as new requirements expose design weaknesses, guided by tests that keep changes safe — BDUF makes assumptions about a future that changes; evolutionary design defers decisions until they are informed by evidence',
        e: 'A software methodology where the domain model evolves in lockstep with the database schema through automated migrations',
        f: 'An agile pattern where design documents are written retrospectively to describe code that has already been shipped',
        mmr: 2000,
        tags: ['Design Principles', 'Legacy Code']
    },
    {
        question: 'What is a "seam" in the context of working with legacy code (Feathers)?',
        a: 'A merge conflict point where two feature branches diverge in version control',
        b: 'A boundary between two microservices that communicate via a shared message bus',
        c: 'A place in the codebase where you can change behaviour without editing the code at that point — seams let you insert test doubles, feature flags, or new implementations without touching production logic',
        d: 'Michael Feathers\' term for a location where two pieces of code meet and can be pulled apart: by exploiting a seam (via subclassing, parameter passing, or preprocessor macros), you can change what a unit does in a test without changing its source — the foundation of testing legacy code',
        e: 'A design pattern where a facade class wraps a legacy module to present a cleaner interface',
        f: 'An abstraction layer between a domain model and its persistence infrastructure',
        mmr: 2000,
        tags: ['Legacy Code', 'TDD']
    },
    {
        question: 'What is "shotgun surgery" vs "divergent change" and how do they relate to SRP violations?',
        a: 'Both are performance anti-patterns; shotgun surgery causes CPU spikes; divergent change causes memory leaks',
        b: 'Shotgun surgery means one class changes too often; divergent change means too many classes change at once',
        c: 'Shotgun surgery: one change forces edits across many classes (responsibility is too spread out). Divergent change: one class changes for many different reasons (it has too many responsibilities). Both signal SRP violations from opposite directions',
        d: 'They are complementary SRP smells: divergent change says a class is doing too many things (split it); shotgun surgery says a concern is scattered across too many classes (consolidate it). Fixing one often reveals or resolves the other',
        e: 'Shotgun surgery is a structural smell caught by static analysis; divergent change is a process smell visible only in version history',
        f: 'Both describe coupling problems between microservices: shotgun surgery is synchronous coupling; divergent change is temporal coupling via shared event schemas',
        mmr: 2000,
        tags: ['Code Smells', 'SOLID', 'Refactoring']
    },
    {
        question: 'What is the purpose of the Mikado Method for large refactors?',
        a: 'A pair-programming technique where two developers alternate between writing code and reviewing it',
        b: 'A branching strategy for managing multiple refactor streams in parallel without merge conflicts',
        c: 'A technique for making large, risky refactors safely: attempt the change, note every prerequisite that breaks, revert, and work on prerequisites first — building a dependency graph (the Mikado graph) that guides the order of changes',
        d: 'A disciplined approach to complex refactoring: try the end goal, discover what breaks, record those as sub-goals, revert, and tackle sub-goals in order. Each small step is safe and shippable. The graph of dependencies prevents you from getting stuck in a half-broken state for days',
        e: 'A continuous delivery pattern where a large feature is split into sub-features gated by feature flags released sequentially',
        f: 'A retrospective format for identifying which refactors delivered the most value per engineering hour',
        mmr: 2000,
        tags: ['Refactoring', 'Legacy Code']
    },
    {
        question: 'What trade-offs should you consider when choosing a coverage threshold for a CI gate?',
        a: '100% coverage is always the right target; anything less allows bugs to ship',
        b: 'Coverage thresholds should not be enforced in CI because they slow down pipelines',
        c: 'A high threshold (e.g., 90%) catches untested paths but can incentivise low-quality tests written purely to hit the number; a lower threshold (70–80%) is easier to maintain but may leave critical paths uncovered — the value is trend protection, not an absolute guarantee',
        d: 'Coverage gates are most valuable as a ratchet: never let coverage drop rather than demanding a specific number. They prevent regression; they don\'t validate test quality. Pair them with mutation testing or code review for meaningful quality signals',
        e: 'A 100% branch coverage threshold is mandatory for safety-critical systems; 0% is acceptable for prototype code',
        f: 'Coverage thresholds should be set per file rather than per project to avoid averaged-out blind spots',
        mmr: 2000,
        tags: ['TDD', 'Design Principles']
    },
    {
        question: 'What is "temporal coupling" and how do you reduce it?',
        a: 'A runtime dependency where two threads must acquire locks in the same order to avoid deadlock',
        b: 'A database constraint that enforces the order in which audit records must be written',
        c: 'When two pieces of code must be called in a particular order for the system to work correctly, but nothing in the type system or API enforces that order — breaking the sequence causes subtle bugs',
        d: 'An implicit contract that method A must be called before method B, or that two services must exchange messages within a time window. It is invisible in signatures and only fails at runtime. Reduce it by encoding preconditions in types, using builders, or restructuring APIs so that invalid call orders are compile-time errors',
        e: 'A coupling pattern where two microservices share the same deployment schedule and must be released together',
        f: 'A concurrency issue where two goroutines write to the same channel in the wrong order',
        mmr: 2000,
        tags: ['Coupling', 'Design Principles']
    },
    {
        question: 'What is "characterisation testing" when working with legacy code?',
        a: 'Writing tests that describe the personality traits of each class in the domain model',
        b: 'Profiling tests that measure the performance characteristics of a system under realistic load',
        c: 'Tests written to document and lock in the current actual behaviour of legacy code — not to verify that it is correct, but to detect if a refactor accidentally changes it',
        d: 'A technique from Feathers\' "Working Effectively with Legacy Code": run the system, observe what it actually does (even if wrong), and write tests that assert that exact behaviour — the tests become a safety net for refactoring, catching unintended changes regardless of whether the original behaviour was correct',
        e: 'Integration tests that verify the full character set handled correctly by a text-processing pipeline',
        f: 'Acceptance tests written by a business analyst to characterise a new feature before it is built',
        mmr: 2000,
        tags: ['Legacy Code', 'TDD']
    },
    {
        question: 'What is the difference between "accidental" and "essential" complexity?',
        a: 'Accidental complexity is found in UI code; essential complexity lives in the domain model',
        b: 'Essential complexity comes from third-party libraries; accidental complexity is written by the team',
        c: 'Essential complexity is inherent to the problem domain and cannot be removed; accidental complexity is introduced by our tools, languages, or design choices and can be reduced through better abstractions or simpler approaches',
        d: 'Fred Brooks\' distinction: essential complexity is what the problem demands (you cannot simplify a compiler below a certain level); accidental complexity is what we impose (verbose boilerplate, leaky abstractions, unnecessary indirection) — good engineering reduces accidental complexity while honestly confronting essential complexity',
        e: 'Accidental complexity is complexity discovered during incident review; essential complexity is planned during architecture design',
        f: 'Essential complexity scales with team size; accidental complexity scales with codebase age',
        mmr: 2000,
        tags: ['Design Principles', 'Legacy Code']
    },
    {
        question: 'How does mutation testing improve on line coverage as a quality metric for tests?',
        a: 'Mutation testing runs faster than coverage analysis because it samples rather than instrumenting every line',
        b: 'Mutation testing measures the percentage of production bugs caught in the last quarter',
        c: 'Mutation testing introduces small syntactic changes (mutations) into production code and checks whether any test fails — a surviving mutant means a test suite that executes the code but does not detect the change, revealing tests with weak assertions',
        d: 'Coverage tells you which lines ran; mutation testing tells you whether your assertions are strong enough to catch bugs. A test that calls a function without asserting its return value achieves coverage but lets all mutants survive. Mutation score (% killed) is a much stronger quality signal than line coverage alone',
        e: 'Mutation testing is a property-based testing technique that generates random inputs and checks for exceptions',
        f: 'A mutation is a deliberate logic error injected into a test to verify the test infrastructure catches real failures',
        mmr: 2000,
        tags: ['TDD', 'Design Principles']
    },
];

export default principalEngineerQuestions;
```

- [ ] **Step 2: Commit**

```bash
git add domain/src/code_quality_questions/principal_engineer.ts
git commit -m "feat(domain): add Principal Engineer (extreme) question bank for code quality quiz"
```

---

## Task 5: CodeQualityQuestioner class

**Files:**
- Create: `domain/src/code-quality-questioner.ts`

- [ ] **Step 1: Create the questioner**

```typescript
import { TieredQuestioner } from './tiered-questioner.js';
import codeReviewerQuestions from './code_quality_questions/code_reviewer.js';
import cleanCoderQuestions from './code_quality_questions/clean_coder.js';
import softwareCraftspersonQuestions from './code_quality_questions/software_craftsperson.js';
import principalEngineerQuestions from './code_quality_questions/principal_engineer.js';

export class CodeQualityQuestioner extends TieredQuestioner {
    constructor() {
        super(codeReviewerQuestions, cleanCoderQuestions, softwareCraftspersonQuestions, principalEngineerQuestions, {
            easy:    'The category is Code Quality (Code Reviewer)',
            medium:  'The category is Code Quality (Clean Coder)',
            hard:    'The category is Code Quality (Software Craftsperson)',
            extreme: 'The category is Code Quality (Principal Engineer)'
        });
    }
}
```

- [ ] **Step 2: Commit**

```bash
git add domain/src/code-quality-questioner.ts
git commit -m "feat(domain): add CodeQualityQuestioner"
```

---

## Task 6: Register CodeQualityQuestioner in factory + tests

**Files:**
- Modify: `domain/src/questioner-factory.ts`
- Modify: `domain/tests/questioner-factory.test.ts`

- [ ] **Step 1: Register in factory**

In `domain/src/questioner-factory.ts`, add the import after the `FrontendQuestioner` import and add the `'code-quality'` branch:

```typescript
import { IQuestioner } from './questioner-interface.js';
import { Questioner } from './questioner.js';
import { MBTIQuestioner } from './mbti-questioner.js';
import { SystemDesignQuestioner } from './system-design-questioner.js';
import { DevOpsQuestioner } from './devops-questioner.js';
import { AgileQuestioner } from './agile-questioner.js';
import { SecurityQuestioner } from './security-questioner.js';
import { DSAQuestioner } from './dsa-questioner.js';
import { FrontendQuestioner } from './frontend-questioner.js';
import { CodeQualityQuestioner } from './code-quality-questioner.js';

export type QuestionerType = string;

export class QuestionerFactory {
    static create(questionerType: QuestionerType): IQuestioner {
        if (questionerType === 'mbti') return new MBTIQuestioner();
        if (questionerType === 'system-design') return new SystemDesignQuestioner();
        if (questionerType === 'devops') return new DevOpsQuestioner();
        if (questionerType === 'agile') return new AgileQuestioner();
        if (questionerType === 'security') return new SecurityQuestioner();
        if (questionerType === 'dsa') return new DSAQuestioner();
        if (questionerType === 'frontend') return new FrontendQuestioner();
        if (questionerType === 'code-quality') return new CodeQualityQuestioner();
        return new Questioner();
    }
}
```

- [ ] **Step 2: Add tests**

In `domain/tests/questioner-factory.test.ts`, add these two tests (e.g., after the frontend tests):

```typescript
it('creates a CodeQualityQuestioner for code-quality type', () => {
    const q = QuestionerFactory.create('code-quality');
    expect(q).toBeInstanceOf(CodeQualityQuestioner);
});

it('code-quality questioner has totalQuestionsNeeded of 10', () => {
    const q = QuestionerFactory.create('code-quality');
    expect(q.totalQuestionsNeeded).toBe(10);
});
```

Also add the import at the top of the test file:

```typescript
import { CodeQualityQuestioner } from '../src/code-quality-questioner.js';
```

- [ ] **Step 3: Run domain tests**

```bash
cd domain && npm test -- --run
```

Expected: all existing tests pass, plus the two new ones.

- [ ] **Step 4: Build the domain**

```bash
cd domain && npm run build
```

Expected: exits 0, no TypeScript errors, compiled output appears in `server/src/dist/`.

- [ ] **Step 5: Commit**

```bash
git add domain/src/questioner-factory.ts domain/tests/questioner-factory.test.ts
git commit -m "feat(domain): register CodeQualityQuestioner in factory"
```

---

## Task 7: Frontend quiz definition

**Files:**
- Create: `frontend/src/quizzes/code-quality/code-quality-quiz.definition.ts`

- [ ] **Step 1: Create the file**

```typescript
import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import CodeQualityGameOver from './GameOver.vue';
import CodeQualityStatistics from './Statistics.vue';

export const codeQualityQuizDefinition: QuizDefinition = {
  id: 'code-quality',
  label: 'Code Quality & Clean Code Quiz',
  emoji: '🧹',
  buttonColor: 'bg-teal-600 hover:bg-teal-700 focus:bg-teal-700',
  totalQuestions: 10,
  questionerType: 'code-quality',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 6,
  gameOverComponent: CodeQualityGameOver,
  statisticsComponent: CodeQualityStatistics,
};
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/quizzes/code-quality/code-quality-quiz.definition.ts
git commit -m "feat(frontend): add code-quality quiz definition"
```

---

## Task 8: GameOver.vue

**Files:**
- Create: `frontend/src/quizzes/code-quality/GameOver.vue`

- [ ] **Step 1: Create the file**

```vue
<script setup lang="ts">
const props = defineProps<{
  finalMmr: number;
}>();

const getRankName = (mmr: number): string => {
  if (mmr < 2000) return 'Code Reviewer';
  if (mmr < 2500) return 'Clean Coder';
  if (mmr < 3000) return 'Software Craftsperson';
  if (mmr < 4000) return 'Principal Engineer';
  return '🏆 Clean Code Legend';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Code Quality & Clean Code Quiz by answering 10 questions!</p>

    <div class="my-8 p-6 bg-white bg-opacity-5 rounded-lg">
      <p class="text-base text-gray-400 mb-2">Your Final MMR:</p>
      <p class="text-5xl text-teal-400 font-bold my-2">{{ finalMmr }}</p>
      <p
        class="text-2xl font-bold mt-2"
        :class="{
          'text-red-400': finalMmr < 2000,
          'text-orange-400': finalMmr >= 2000 && finalMmr < 2500,
          'text-yellow-400': finalMmr >= 2500 && finalMmr < 3000,
          'text-green-400': finalMmr >= 3000 && finalMmr < 4000,
          'text-pink-400 drop-shadow-[0_0_10px_rgba(255,68,255,1)]': finalMmr >= 4000
        }"
      >
        {{ getRankName(finalMmr) }}
      </p>
    </div>
  </div>
</template>
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/quizzes/code-quality/GameOver.vue
git commit -m "feat(frontend): add code-quality GameOver.vue"
```

---

## Task 9: Statistics.vue

**Files:**
- Create: `frontend/src/quizzes/code-quality/Statistics.vue`

- [ ] **Step 1: Create the file**

```vue
<script setup lang="ts">
import type { StatisticsData } from '../statistics-types';
import { getPerformanceFillClass, getPerformanceChipClass } from '../statistics-types';

defineProps<{
  stats: StatisticsData;
}>();

const getDifficultyLabel = (difficulty: string): string => {
  const labels: { [key: string]: string } = {
    easy: '🟢 Code Reviewer',
    medium: '🟡 Clean Coder',
    hard: '🟠 Software Craftsperson',
    extreme: '🔴 Principal Engineer',
  };
  return labels[difficulty] ?? difficulty;
};
</script>

<template>
  <!-- Overall Performance -->
  <section class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📈 Overall Performance</h3>
    <div class="grid grid-cols-3 gap-4">
      <div class="bg-white/[0.08] rounded-lg p-4 text-center">
        <div class="text-[1.75rem] font-bold text-[#61dafb]">{{ stats.correctAnswers }}/{{ stats.totalAttempts }}</div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Questions Answered</div>
      </div>
      <div class="bg-white/[0.08] rounded-lg p-4 text-center">
        <div class="text-[1.75rem] font-bold text-[#61dafb]">{{ stats.accuracyRate.toFixed(1) }}%</div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Accuracy Rate</div>
      </div>
      <div class="bg-white/[0.08] rounded-lg p-4 text-center">
        <div
          :id="stats.totalMmrGained >= 0 ? 'mmr-value-positive' : 'mmr-value-negative'"
          class="text-[1.75rem] font-bold"
          :class="stats.totalMmrGained >= 0 ? 'text-[#68d391]' : 'text-[#fc8181]'"
        >
          {{ stats.totalMmrGained >= 0 ? '+' : '' }}{{ stats.totalMmrGained }}
        </div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Total MMR Change</div>
      </div>
    </div>
  </section>

  <!-- Difficulty Breakdown -->
  <section v-if="stats.difficultyBreakdown" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">🎯 Performance by Difficulty</h3>
    <div class="flex flex-col gap-3">
      <div
        v-for="[difficulty, data] in Object.entries(stats.difficultyBreakdown)"
        :key="difficulty"
        class="flex flex-col gap-1"
      >
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ getDifficultyLabel(difficulty) }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ data.correct }}/{{ data.total }}</span>
        </div>
        <div class="h-[10px] bg-white/10 rounded-[5px] overflow-hidden">
          <div
            class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out"
            :class="getPerformanceFillClass(data.percentage)"
            :style="{ width: `${data.percentage}%` }"
          ></div>
        </div>
        <div class="text-[0.8rem] text-[#a0aec0] text-right">{{ data.percentage.toFixed(1) }}%</div>
      </div>
    </div>
  </section>

  <!-- Strongest Topics -->
  <section v-if="stats.strongestTopics.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">💪 Your Strongest Topics</h3>
    <div class="flex flex-col gap-3">
      <div v-for="topic in stats.strongestTopics" :key="topic.tag" class="flex flex-col gap-1">
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ topic.tag }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="h-[6px] bg-white/10 rounded-[5px] overflow-hidden">
          <div class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out bg-[#68d391]" :style="{ width: `${topic.percentage}%` }"></div>
        </div>
        <span class="text-[0.8rem] text-[#a0aec0] text-right">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- Weakest Topics -->
  <section v-if="stats.weakestTopics.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📚 Areas for Improvement</h3>
    <div class="flex flex-col gap-3">
      <div v-for="topic in stats.weakestTopics" :key="topic.tag" class="flex flex-col gap-1">
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ topic.tag }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="h-[6px] bg-white/10 rounded-[5px] overflow-hidden">
          <div
            class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out"
            :class="getPerformanceFillClass(topic.percentage)"
            :style="{ width: `${topic.percentage}%` }"
          ></div>
        </div>
        <span class="text-[0.8rem] text-[#a0aec0] text-right">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- All Topics -->
  <section v-if="stats.tagPerformance.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📖 All Topics Covered</h3>
    <div class="flex flex-wrap gap-2">
      <div
        v-for="topic in stats.tagPerformance"
        :key="topic.tag"
        :id="`topic-chip-${topic.tag}`"
        class="flex items-center gap-[0.4rem] px-3 py-[0.3rem] rounded-full text-[0.8rem] font-medium"
        :class="getPerformanceChipClass(topic.percentage)"
      >
        <span :id="`chip-name-${topic.tag}`">{{ topic.tag }}</span>
        <span class="opacity-75">{{ topic.correct }}/{{ topic.total }}</span>
      </div>
    </div>
  </section>
</template>
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/quizzes/code-quality/Statistics.vue
git commit -m "feat(frontend): add code-quality Statistics.vue"
```

---

## Task 10: Register quiz in registry + verify build

**Files:**
- Modify: `frontend/src/quiz-registry/quiz-registry.ts`

- [ ] **Step 1: Add to registry**

```typescript
import type { Component } from 'vue';
import { developerQuizDefinition } from '../quizzes/developer/developer-quiz.definition';
import { mbtiQuizDefinition } from '../quizzes/mbti/mbti-quiz.definition';
import { systemDesignQuizDefinition } from '../quizzes/system-design/system-design-quiz.definition';
import { devopsQuizDefinition } from '../quizzes/devops/devops-quiz.definition';
import { agileQuizDefinition } from '../quizzes/agile/agile-quiz.definition';
import { securityQuizDefinition } from '../quizzes/security/security-quiz.definition';
import { dsaQuizDefinition } from '../quizzes/dsa/dsa-quiz.definition';
import { frontendQuizDefinition } from '../quizzes/frontend-specialisation/frontend-quiz.definition';
import { codeQualityQuizDefinition } from '../quizzes/code-quality/code-quality-quiz.definition';

export interface QuizDefinition {
  id: string;
  label: string;
  emoji: string;
  buttonColor: string;
  totalQuestions: number;
  questionerType: string;
  showTags: boolean;
  answerStyle: 'multiple-choice' | 'likert';
  autoAdvance: boolean;
  answerCount: number;
  gameOverComponent: Component;
  statisticsComponent: Component;
}

export const quizRegistry: QuizDefinition[] = [
  developerQuizDefinition,
  mbtiQuizDefinition,
  systemDesignQuizDefinition,
  devopsQuizDefinition,
  agileQuizDefinition,
  securityQuizDefinition,
  dsaQuizDefinition,
  frontendQuizDefinition,
  codeQualityQuizDefinition,
];
```

- [ ] **Step 2: Run frontend tests**

```bash
cd frontend && npm test -- --run
```

Expected: all existing tests pass.

- [ ] **Step 3: Build the frontend**

```bash
cd frontend && npm run build
```

Expected: exits 0, no TypeScript errors.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/quiz-registry/quiz-registry.ts
git commit -m "feat(frontend): register code-quality quiz in registry"
```

---

## Self-Review

**Spec coverage:**
- ✅ 40 questions across 4 tiers (10 each) — Tasks 1–4
- ✅ Each question has ≥ 2 tags — verified in every question object
- ✅ Topics: SOLID, refactoring, code smells, TDD, design patterns, coupling/cohesion — distributed across all tiers
- ✅ `CodeQualityQuestioner extends TieredQuestioner` — Task 5
- ✅ Registered in `questioner-factory.ts` — Task 6
- ✅ Tests added for factory — Task 6
- ✅ Quiz definition with correct id/label/emoji/colour — Task 7
- ✅ `GameOver.vue` rank ladder — Task 8
- ✅ `Statistics.vue` with difficulty labels — Task 9
- ✅ Registered in `quiz-registry.ts` — Task 10
- ✅ Build verification steps in Tasks 6 and 10

**Placeholder scan:** No TBD, TODO, or vague steps. All code is complete.

**Type consistency:** `CodeQualityQuestioner` named consistently across Tasks 5, 6. `codeQualityQuizDefinition` consistent across Tasks 7 and 10. Import paths use `.js` extension (TypeScript ESM convention) in domain, no extension in frontend (Vite convention) — matches existing files.