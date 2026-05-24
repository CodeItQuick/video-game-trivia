"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
exports.default = codeReviewerQuestions;
