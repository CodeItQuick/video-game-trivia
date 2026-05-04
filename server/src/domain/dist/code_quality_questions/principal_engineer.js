"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
exports.default = principalEngineerQuestions;
