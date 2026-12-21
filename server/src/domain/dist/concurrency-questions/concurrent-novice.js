"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const concurrentNoviceQuestions = [
    {
        question: 'What is the difference between concurrency and parallelism?',
        a: 'They are the same thing',
        b: 'Concurrency needs more than one core',
        c: 'Concurrency is dealing with many things at once, parallelism is doing them at once',
        e: 'Parallelism only applies to threads',
        mmr: 100,
        tags: ['Performance & Scaling', 'Parallelism'],
        explanation: 'Concurrency is a structuring choice: several tasks are in progress and interleaved, which is ' +
            'possible on a single core. Parallelism is a hardware fact: two things execute in the same instant, which ' +
            'needs more than one core. A concurrent program may or may not run in parallel, and that is why the ' +
            'distinction earns its keep.'
    },
    {
        setup: 'Two threads each run count = count + 1 on a shared variable, a thousand times.',
        question: 'What is the final value?',
        a: 'Always two thousand',
        b: 'Always one thousand',
        c: 'Somewhere between one and two thousand',
        e: 'Zero',
        mmr: 100,
        tags: ['Races & Atomicity', 'Race Conditions'],
        explanation: 'The increment is read, add, write — three steps — so one thread can read the old value after ' +
            'another read it and before it wrote, and one increment is lost. You cannot predict how many, which is ' +
            'what makes it a bug rather than an off-by-one. Losing every increment is not possible either.'
    },
    {
        question: 'What is a race condition?',
        a: 'Two threads running at the same speed',
        b: 'A thread that never gets scheduled',
        c: 'Behaviour that depends on the unpredictable timing of concurrent operations',
        e: 'A deadlock between two locks',
        mmr: 100,
        tags: ['Races & Atomicity', 'Fundamentals'],
        explanation: 'The defining feature is that correctness depends on who happens to get there first, so the same ' +
            'code passes a thousand times and fails on the machine that matters. A thread that never runs is ' +
            'starvation, and two threads each waiting on the other is deadlock — both are related but distinct.'
    },
    {
        setup: 'A mutex protects a shared list.',
        question: 'What does holding it guarantee?',
        a: 'The list is copied for each reader',
        b: 'Threads take turns in a fair order',
        c: 'Only one thread is inside the guarded section at a time',
        e: 'Reads are always faster than writes',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Mutual Exclusion'],
        explanation: 'Mutual exclusion is the whole promise: one holder at a time, so the invariant can be broken and ' +
            'restored without anyone seeing it half done. It says nothing about fairness — a basic mutex may starve a ' +
            'waiter — and nothing about ordering between different locks.'
    },
    {
        question: 'What is a deadlock?',
        a: 'A thread that crashes while holding a lock',
        b: 'A lock held for too long',
        c: 'Two or more threads each waiting for a lock another holds, so none can proceed',
        e: 'A thread waiting for input that never comes',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Deadlock'],
        explanation: 'It is a cycle in the waiting: A holds one and wants the other, B holds the other and wants the ' +
            'first, and neither can give way. Acquiring locks in a consistent global order breaks the cycle by making ' +
            'it impossible to build. A thread blocked on input is simply blocked, with nobody waiting on it.'
    },
    {
        setup: 'JavaScript runs your callback on a single-threaded event loop.',
        question: 'What does that rule out and not rule out?',
        a: 'Rules out both races and blocking',
        b: 'Rules out nothing',
        c: 'Rules out two callbacks running at once, not interleaving across awaits',
        e: 'Rules out interleaving, not parallelism',
        mmr: 100,
        tags: ['Async & Message Passing', 'Event Loop'],
        explanation: 'No two callbacks execute simultaneously, so you will not tear a value mid-write. But an await ' +
            'yields, and other work runs before your function resumes, so state you read before the await can be stale ' +
            'after it. Single-threaded removes data races and leaves logical races intact.'
    },
    {
        question: 'What does it mean for an operation to be atomic?',
        a: 'It is very fast',
        b: 'It cannot fail',
        c: 'Other threads see it as either not started or fully done',
        e: 'It runs without a lock',
        mmr: 100,
        tags: ['Races & Atomicity', 'Atomicity'],
        explanation: 'Atomic means indivisible from the outside: there is no moment at which another thread can ' +
            'observe it half applied. Hardware provides a few such operations, such as compare-and-swap, and locks ' +
            'build larger ones. Speed and infallibility are unrelated, and an atomic operation may well use a lock ' +
            'underneath.'
    },
    {
        setup: 'You call a blocking file read inside a request handler on a thread pool of eight.',
        question: 'What is the cost under load?',
        a: 'The read gets slower',
        b: 'The file is locked',
        c: 'Eight concurrent reads and the ninth request waits, however idle the CPU is',
        e: 'Nothing, the OS schedules around it',
        mmr: 100,
        tags: ['Performance & Scaling', 'Blocking'],
        explanation: 'A blocked thread is a thread doing nothing but still occupied, so the pool size becomes your ' +
            'concurrency ceiling regardless of how little work the CPU is doing. That is the argument for ' +
            'non-blocking I/O, or at least for a pool sized against the wait rather than the cores.'
    },
    {
        question: 'Why is a variable read by one thread and written by another unsafe without synchronisation?',
        a: 'The read is always slower',
        b: 'The compiler forbids it',
        c: 'The reader may see a stale value or a partially written one',
        e: 'It always crashes',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Visibility'],
        explanation: 'Without a synchronisation point the writer\'s change may sit in a cache or a register the reader ' +
            'never consults, and a wide value can be observed half written. Compilers and CPUs also reorder ' +
            'instructions freely in the absence of one. It rarely crashes, which is what makes it so hard to find.'
    },
    {
        setup: 'A task must run exactly once even though three workers might pick it up.',
        question: 'What do you need?',
        a: 'A faster worker',
        b: 'A retry policy',
        c: 'A shared claim the workers compete for atomically',
        e: 'A longer polling interval',
        mmr: 100,
        tags: ['Races & Atomicity', 'Coordination'],
        explanation: 'Exactly-once across processes needs a single point where one worker wins and the others learn ' +
            'they lost, such as a conditional update that sets the row to claimed only if it was pending. Timing ' +
            'tricks like polling less often reduce the odds of a collision without removing it, which is the ' +
            'definition of a latent bug.'
    }
];
exports.default = concurrentNoviceQuestions;
