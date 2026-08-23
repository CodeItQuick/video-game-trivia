"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalEngineerQuestions = [
    {
        question: 'A 12-year-old monolith needs replacing, and it cannot go dark for a quarter. Approach?',
        a: 'Freeze features, rewrite it from scratch on a new stack, and cut over once',
        b: 'Wrap it in a fresh API and commit to never touching the internals again',
        c: 'Route slices of traffic to new implementations alongside the old until it can go',
        d: 'Grow the replacement around the old system and retire it piece by piece',
        e: 'Run the old and new schemas side by side until data parity is confirmed',
        f: 'Keep a long-lived legacy branch and cherry-pick fixes into it from main',
        mmr: 2000,
        tags: ['Legacy Code', 'Refactoring']
    },
    {
        question: 'What is "evolutionary design" and how does it differ from big-design-up-front?',
        a: 'It means rewriting the system every couple of years onto whichever framework is current',
        b: 'BDUF specifies everything before coding; evolutionary design skips design work entirely',
        c: 'Architecture emerges through iterative delivery and refactoring, answering real requirements',
        d: 'You defer design decisions until real evidence arrives, instead of predicting up front',
        e: 'The domain model evolves in lockstep with the schema through automated migrations',
        f: 'Design documents are written after the fact to describe what has already shipped',
        mmr: 2000,
        tags: ['Design Principles', 'Legacy Code']
    },
    {
        question: 'A legacy class calls a payment gateway in its constructor. How do you get it under test?',
        a: 'Point it at the gateway\'s sandbox environment and accept the network dependency',
        b: 'Stand up the real gateway in a container so the constructor works unchanged',
        c: 'Find a seam — a point where behaviour changes without editing code there',
        d: 'Subclass it and override the gateway call so a double goes in unnoticed',
        e: 'Put a facade in front of the legacy class to present a cleaner interface',
        f: 'Add a persistence layer between the domain model and its infrastructure',
        mmr: 2000,
        tags: ['Legacy Code', 'TDD']
    },
    {
        question: 'How do "shotgun surgery" and "divergent change" relate to SRP violations?',
        a: 'Both are performance smells: one causes CPU spikes, the other causes memory leaks',
        b: 'Shotgun surgery means a class changes too often; divergent change means many change at once',
        c: 'They are SRP failures from opposite sides — responsibility too scattered, or too concentrated',
        d: 'One change hits many classes; or one class changes for many unrelated reasons',
        e: 'Shotgun surgery is caught by static analysis; divergent change only shows in version history',
        f: 'Both describe service coupling — one synchronous, the other temporal via event schemas',
        mmr: 2000,
        tags: ['Code Smells', 'SOLID', 'Refactoring']
    },
    {
        question: 'A refactor you started on Monday has left the build broken since Wednesday. What went wrong?',
        a: 'You worked alone instead of pairing, so nobody caught the breakage early',
        b: 'You should have kept the work on a branch until the whole change compiled',
        c: 'You pushed forward instead of reverting to discover the prerequisites first',
        d: 'The change was never decomposed into steps that each stood on their own',
        e: 'The feature needed flags so the half-finished work could ship switched off',
        f: 'The refactor was never scored for value per engineering hour before starting',
        mmr: 2000,
        tags: ['Refactoring', 'Legacy Code']
    },
    {
        question: 'Your team wants to raise the CI coverage gate from 70% to 90%. What is your advice?',
        a: 'Go to 100% instead; any figure below it knowingly allows defects to ship',
        b: 'Drop the gate entirely, since coverage runs slow the pipeline for little return',
        c: 'Expect tests written to move the number rather than to catch anything',
        d: 'Ratchet it against regression instead, and judge quality some other way',
        e: 'Set 100% branch coverage for safety-critical modules and nothing elsewhere',
        f: 'Apply it per file rather than per project so averages hide no blind spots',
        mmr: 2000,
        tags: ['TDD', 'Design Principles']
    },
    {
        question: 'An API works only if `connect()` is called before `send()`, and nothing enforces it. Name it.',
        a: 'Lock-ordering coupling — the calls must take their locks in a consistent order',
        b: 'A schema constraint problem, fixable by ordering the writes in the database',
        c: 'Temporal coupling: correctness depends on call order the API does not enforce',
        d: 'An unwritten sequencing rule that types should have made impossible to break',
        e: 'Deployment coupling, since the two calls are released on the same schedule',
        f: 'A race condition between concurrent writers reaching the same channel',
        mmr: 2000,
        tags: ['Coupling', 'Design Principles']
    },
    {
        question: 'You must refactor undocumented code whose current behaviour may itself be wrong. First step?',
        a: 'Fix the behaviour that looks wrong first, so you refactor onto a correct base',
        b: 'Profile it under realistic load to learn what the system actually does',
        c: 'Write tests that pin down what it does today, correct or not',
        d: 'Lock in current behaviour so the refactor cannot change it unnoticed',
        e: 'Confirm the text pipeline handles the full character set before touching it',
        f: 'Ask an analyst to write acceptance tests describing what it ought to do',
        mmr: 2000,
        tags: ['Legacy Code', 'TDD']
    },
    {
        question: 'What is the difference between "accidental" and "essential" complexity?',
        a: 'Accidental complexity lives in UI code, while essential complexity lives in the domain',
        b: 'Essential complexity arrives with third-party libraries; accidental complexity is homegrown',
        c: 'Essential complexity is inherent to the problem; accidental complexity we impose ourselves',
        d: 'One is irreducible; the other is what good engineering can shrink',
        e: 'Accidental complexity surfaces in incident reviews; essential complexity is planned upfront',
        f: 'Essential complexity grows with team size, while accidental complexity grows with age',
        mmr: 2000,
        tags: ['Design Principles', 'Legacy Code']
    },
    {
        question: 'Coverage is 95%, but a mutation run reports 40% of mutants surviving. What does that mean?',
        a: 'The mutation tool sampled the code, so its figure is less reliable than coverage',
        b: 'Roughly 40% of last quarter\'s production defects would have escaped the suite',
        c: 'Tests run those lines but do not check the results closely enough to notice changes',
        d: 'Assertions are weak, which is exactly the thing coverage cannot measure',
        e: 'The random inputs it generated failed to reach 40% of the reachable branches',
        f: 'Faults injected into the tests show the harness is not reporting failures',
        mmr: 2000,
        tags: ['TDD', 'Design Principles']
    },
];
exports.default = principalEngineerQuestions;
