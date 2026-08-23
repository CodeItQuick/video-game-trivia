"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const softwareCraftspersonQuestions = [
    {
        question: 'Your `ReportService` imports `PostgresClient` directly. What does DIP say to do about it?',
        a: 'Resolve the client at compile time rather than looking it up at runtime',
        b: 'Move construction of the client into a dependency injection container',
        c: 'Have both depend on an abstraction the service owns, not on each other',
        d: 'Depend on an interface so the storage detail can be swapped without edits',
        e: 'Pass the client in through the constructor and never assign it afterwards',
        f: 'Split the modules so the build system can reject any circular dependency',
        mmr: 1000,
        tags: ['SOLID', 'Coupling']
    },
    {
        question: 'What is the difference between cohesion and coupling?',
        a: 'Cohesion measures how fast tests run; coupling measures how often you deploy',
        b: 'Cohesion is a matter of class size; coupling is a matter of inheritance depth',
        c: 'Cohesion is how well a module\'s parts belong together; coupling is cross-module dependence',
        d: 'Cohesion is about focus inside a unit; coupling is about ties between units',
        e: 'Cohesion is measured at runtime; coupling is static, counted from import statements',
        f: 'Cohesion covers dependencies across services; coupling covers them within one service',
        mmr: 1000,
        tags: ['Cohesion', 'Coupling', 'Design Principles']
    },
    {
        question: 'A pricing method is a nine-branch switch on customer type, and a tenth is coming. Options?',
        a: 'Hold a reference to a subclass of itself and let inheritance vary the behaviour',
        b: 'Wrap the pricing object at runtime so each type adds its own responsibility',
        c: 'Strategy: put each rule behind one interface so they become interchangeable',
        d: 'Inject the pricing rule as an object so the caller is not hardwired to one',
        e: 'Chain the rules so each receives the output the previous one produced',
        f: 'Move construction to a factory method that subclasses override per customer type',
        mmr: 1000,
        tags: ['Design Patterns', 'SOLID']
    },
    {
        question: 'What is "connascence" in software design?',
        a: 'The rate at which two components get deployed together through the release pipeline',
        b: 'A metric counting the database tables that two services both read and write',
        c: 'A vocabulary grading coupling by how strongly a change in one forces one in another',
        d: 'A way of naming kinds of coupling, from weak (name) through to strong (algorithm)',
        e: 'A design review technique for spotting which classes have historically changed together',
        f: 'A static analysis metric counting the constants that two source files have in common',
        mmr: 1000,
        tags: ['Coupling', 'Design Principles']
    },
    {
        question: 'What is the Decorator design pattern?',
        a: 'Boilerplate is generated from annotations that the compiler processes at build time',
        b: 'A builder object assembles a complex object one configuration step at a time',
        c: 'An object is wrapped by another sharing its interface, adding behaviour and delegating',
        d: 'You layer extra behaviour around an object without touching the object itself',
        e: 'A framework attaches metadata to a class to configure the role it plays',
        f: 'One class\'s interface is converted into a different interface that clients expect',
        mmr: 1000,
        tags: ['Design Patterns', 'SOLID']
    },
    {
        question: 'Two handlers share eight near-identical lines. A teammate wants to extract them. Your call?',
        a: 'Extract now — any duplication is debt, and DRY does not admit exceptions',
        b: 'Extract, then add parameters and flags as the two uses inevitably drift apart',
        c: 'Wait: looking alike is not sharing a reason to change, and the abstraction may not hold',
        d: 'Leave it until a third case shows which parts genuinely belong together',
        e: 'Extract only if the two handlers live in the same module and deploy together',
        f: 'Extract into a shared base class so both handlers inherit the common lines',
        mmr: 1000,
        tags: ['Design Principles', 'Refactoring']
    },
    {
        question: 'What is the Observer design pattern?',
        a: 'A supervisor object watches child workers for failure and restarts the ones that die',
        b: 'Every method call on an object is logged so behaviour can be reconstructed later',
        c: 'A subject holds many dependents and notifies them all whenever its state changes',
        d: 'Objects subscribe to an event source and get told when something happens',
        e: 'A dedicated thread samples the state of an object at fixed regular intervals',
        f: 'Each state change is recorded so the sequence can later be replayed or undone',
        mmr: 1000,
        tags: ['Design Patterns', 'Coupling']
    },
    {
        question: 'A CI gate fails a method at cyclomatic complexity 14. What is the number telling you?',
        a: 'How many times the loop inside that method executes per second under load',
        b: 'How many distinct collaborator classes the method directly instantiates',
        c: 'It has fourteen independent paths — decision points plus one — through it',
        d: 'It has branched enough that covering it properly needs many separate tests',
        e: 'What share of total CPU time execution spends inside that one function',
        f: 'How deep the inheritance hierarchy sitting above its declaring class runs',
        mmr: 1000,
        tags: ['Code Smells', 'Refactoring']
    },
    {
        question: 'Your code reads `if (account.getStatus() == ACTIVE) { account.setBalance(...) }`. The critique?',
        a: 'The comparison should use a value-equality check rather than reference equality',
        b: 'The command returns void while the query returns data, which is correct already',
        c: 'You pulled state out to decide something the account should decide itself',
        d: 'The decision belongs inside the object, next to the data it depends on',
        e: 'The assertion should read as a description rather than a boolean comparison',
        f: 'The setter should be documented in imperative mood to match team convention',
        mmr: 1000,
        tags: ['Design Principles', 'Cohesion']
    },
    {
        question: 'What is the Command Query Separation (CQS) principle?',
        a: 'Database queries and application commands ought to run on separate threads',
        b: 'A SELECT should never modify data; changes belong in INSERT, UPDATE or DELETE',
        c: 'A method should either perform an action or return data, but never both',
        d: 'Asking a question should never change the answer, so queries stay side-effect free',
        e: 'Read and write models should be backed by separate replicas of the database',
        f: 'GET endpoints must be idempotent and POST endpoints must not return a body',
        mmr: 1000,
        tags: ['Design Principles', 'SOLID']
    },
];
exports.default = softwareCraftspersonQuestions;
