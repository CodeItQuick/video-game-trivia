"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const codeReviewerQuestions = [
    {
        question: 'What does the Single Responsibility Principle (SRP) state?',
        a: 'A class should expose at most one public method, keeping its API surface minimal',
        b: 'A module should import from only one external library to limit its dependencies',
        c: 'A class should have one reason to change — it answers to a single concern',
        d: 'A unit of code should do one thing well instead of mixing unrelated jobs',
        e: 'Functions should call at most one other function, keeping the call graph flat',
        f: 'Each file should export exactly one symbol so that imports resolve unambiguously',
        mmr: 250,
        tags: ['SOLID', 'Design Principles']
    },
    {
        question: 'You describe a 300-line method in review as "a code smell." What are you claiming?',
        a: 'That it will throw an unhandled exception once it reaches real production traffic',
        b: 'That a profiler would show it as the bottleneck under a realistic load test',
        c: 'That it works, but its shape hints at a design problem underneath',
        d: 'That it is hard to change safely, even though nothing is broken yet',
        e: 'That it violates a lint rule the static analysis config should already flag',
        f: 'That it contains unused variables and dead imports from an incomplete refactor',
        mmr: 250,
        tags: ['Code Smells', 'Refactoring']
    },
    {
        question: 'What does DRY stand for and what does it mean?',
        a: 'Delete Redundant Yield — strip generator functions that emit duplicate values',
        b: 'Declarative Reuse Yardstick — a metric for how composable a codebase is',
        c: 'Don\'t Repeat Yourself — each piece of knowledge needs one authoritative home',
        d: 'Don\'t Repeat Yourself — copy-pasted code is a liability, so factor it out',
        e: 'Develop Robust Yields — a principle about generating representative test inputs',
        f: 'Don\'t Rewrite Yesterday — a guideline against refactoring code that already works',
        mmr: 250,
        tags: ['Design Principles', 'Refactoring']
    },
    {
        question: 'The team is behind, and someone proposes skipping code review this sprint. Your response?',
        a: 'Agree — review mainly catches style issues, and the linter already covers those',
        b: 'Agree, but require that every skipped PR be reviewed retroactively next sprint',
        c: 'Push back: review spreads knowledge as well as catching defects, and both are lost',
        d: 'Push back, because nobody else will have seen the code that just shipped',
        e: 'Agree, since velocity is the metric under pressure and review is the slowest gate',
        f: 'Agree for small PRs only, on the basis that defect risk scales with diff size',
        mmr: 250,
        tags: ['Code Review', 'Team Practices']
    },
    {
        question: 'What is "dead code"?',
        a: 'Code that throws an uncaught exception and terminates the running process',
        b: 'Code that executes only under end-to-end tests and never on a production path',
        c: 'Code that ships with the program but can never be reached during any execution',
        d: 'Code that nothing calls any more, left behind after a feature was removed',
        e: 'Legacy code that has not been modified in more than six months of history',
        f: 'Code that depends on a deprecated library already scheduled for removal',
        mmr: 250,
        tags: ['Code Smells', 'Refactoring']
    },
    {
        question: 'What does it mean for a function to have a "side effect"?',
        a: 'It runs slower in practice than its stated Big-O complexity would suggest',
        b: 'It calls itself recursively deeply enough to risk overflowing the stack',
        c: 'It changes state outside its own scope in addition to returning a value',
        d: 'It does something observable beyond computing a result — writes, logs, mutations',
        e: 'It returns a different result each time it is called with identical arguments',
        f: 'It allocates enough short-lived objects inside a loop to pressure the collector',
        mmr: 250,
        tags: ['Design Principles', 'Functional']
    },
    {
        question: 'A reviewer leaves one comment on your line `if (age > 86400)` — just "what is 86400?"',
        a: 'They suspect the comparison should use >= so the boundary case is included',
        b: 'They want the value moved into a config file so operators can tune it at runtime',
        c: 'The literal carries meaning the reader has to guess at rather than read',
        d: 'It should be a named constant that says what the number actually represents',
        e: 'They are checking that the value cannot overflow the integer type being compared',
        f: 'They want a comment above the line explaining where the number came from',
        mmr: 250,
        tags: ['Code Smells', 'Naming']
    },
    {
        question: 'A method on `Order` calls six getters on `Customer` and barely touches its own fields.',
        a: 'That is fine — reaching across objects is what getters exist to allow',
        b: 'The problem is that `Customer` has too many public methods and should be trimmed',
        c: 'Feature envy: the method wants `Customer`\'s data more than its own class\'s',
        d: 'The logic is in the wrong class and belongs nearer the data it uses',
        e: 'It duplicates logic that already exists on `Customer`, so one copy should go',
        f: 'It breaks encapsulation only if those getters return mutable internal references',
        mmr: 250,
        tags: ['Code Smells', 'Coupling']
    },
    {
        question: 'A reviewer asks you to rename `d` to `daysUntilRenewal`. Why does that actually matter?',
        a: 'Longer identifiers compress better, so the bundled output ends up slightly smaller',
        b: 'The linter enforces a minimum identifier length and the build will otherwise fail',
        c: 'The name now carries the intent a comment would otherwise have to explain',
        d: 'The next reader understands the line without tracing where the value came from',
        e: 'It makes auto-complete unambiguous when several short names collide in scope',
        f: 'Descriptive naming is required for ISO 9001 software quality certification',
        mmr: 250,
        tags: ['Naming', 'Design Principles']
    },
    {
        question: 'You inherit a 200-line method. It works and it is not slow. What is the cost of leaving it?',
        a: 'None worth acting on — working code that performs well should simply be left alone',
        b: 'It will fail the team\'s limit on parameters per signature at the next lint upgrade',
        c: 'Nobody can hold it in their head at once, so every future change is risky',
        d: 'It is doing several jobs, and each one deserves its own name',
        e: 'Long methods defeat the JIT compiler\'s inlining, so it will degrade over time',
        f: 'Its nested conditionals will eventually exceed the language\'s block depth limit',
        mmr: 250,
        tags: ['Code Smells', 'Refactoring']
    },
];
exports.default = codeReviewerQuestions;
