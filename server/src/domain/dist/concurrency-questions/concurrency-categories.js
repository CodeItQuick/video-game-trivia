"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONCURRENCY_CATEGORIES = void 0;
/**
The six subcategories a player can draft a Concurrency sitting from.
QUIZ-1078.

The bank used to carry twenty-one free first tags across forty questions, with
fifty-two of the eighty-four category-by-tier cells empty. Every question now
carries exactly two tags: one of these categories, which drives the topic
picker, and one free descriptive tag, which keeps the mastery map and the
topic chips informative.

The lines are cut by the decisions a developer makes about concurrent code
inside one program: how shared state stays correct, how locks are taken and
released, what the memory model lets another thread see, which concurrency
model the program uses, how the code is tested, and what the concurrency costs
in speed. Each one passes all three tests in CONTEXT.md. None is named after a
language, a library or a primitive.

The L2 ledger (docs/research/practice/concurrency.md) holds 39 keyable claims.
Memory Model & Lock-Free is the thinnest line, with about three, and the L3
pass aims at it first.

**Distributed Coordination was rejected as a line.** It fails ADR 0003.
system_design owns distributed consistency and locks held across machines, and
systems_integration owns retries and backoff jitter. The two questions on that
ground (the lease lock and the retry jitter) carry the nearest line until the
rounds replace them.

**Transactions were rejected.** They fail ADR 0003. databases owns
transactions, isolation levels and engine locks.

**Fundamentals was rejected.** It is a difficulty band wearing a subject's
name: every line has an entry-tier question.

**Scheduling was merged into Locks & Deadlock.** Priority inversion and
starvation are what happens when threads wait on a lock.

**Backpressure was merged into Performance & Scaling.** Its questions ask what
an overload does to memory and latency, which is a cost of the design.
*/
exports.CONCURRENCY_CATEGORIES = [
    'Races & Atomicity',
    'Locks & Deadlock',
    'Memory Model & Lock-Free',
    'Async & Message Passing',
    'Testing Concurrent Code',
    'Performance & Scaling',
];
