"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const concurrentDeveloperQuestions = [
    {
        setup: 'Code checks that a file does not exist, then creates it.',
        question: 'What class of bug is that?',
        a: 'A deadlock',
        b: 'A memory leak',
        c: 'A time-of-check to time-of-use race',
        e: 'A priority inversion',
        mmr: 200,
        tags: ['Races & Atomicity', 'Security'],
        explanation: 'Between the check and the use, someone else can change the answer, so the decision was made ' +
            'against a world that no longer exists. The fix is an operation that checks and acts atomically, such as ' +
            'an exclusive create. TOCTOU is a security bug as often as a correctness one.'
    },
    {
        question: 'What does a read-write lock buy over a plain mutex?',
        a: 'It cannot deadlock',
        b: 'It is always faster',
        c: 'Concurrent readers, at the cost of complexity and possible writer starvation',
        e: 'It removes the need for atomics',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Throughput'],
        explanation: 'Many readers can hold it at once while a writer needs it alone, which pays off when reads ' +
            'dominate and the critical section is long. Under write pressure a naive implementation can starve the ' +
            'writer, and the extra bookkeeping makes it slower than a mutex for short sections. It deadlocks just as ' +
            'happily.'
    },
    {
        setup: 'A thread pool of ten runs tasks that each submit a subtask to the same pool and wait for it.',
        question: 'What happens?',
        a: 'The pool grows automatically',
        b: 'Subtasks run on the caller thread',
        c: 'The pool deadlocks once ten tasks are all waiting',
        e: 'The subtasks are rejected',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Thread Pools'],
        explanation: 'Every worker is occupied waiting for work that needs a worker, and none is free to run it — a ' +
            'pool-induced deadlock with no lock in sight. A fixed pool does not grow. The answers are a separate pool ' +
            'for the nested stage, or a model where waiting does not hold a worker.'
    },
    {
        question: 'What does volatile guarantee in Java, and what does it not?',
        a: 'It makes operations atomic',
        b: 'It takes a lock on access',
        c: 'It guarantees visibility and ordering, not atomicity of compound operations',
        e: 'It prevents reordering only in the compiler',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Atomicity'],
        explanation: 'A volatile write is visible to a subsequent volatile read and establishes a happens-before edge, ' +
            'which fixes staleness and reordering. It does nothing for count++, which is still three steps and still ' +
            'loses updates. For that you need an atomic type or a lock.'
    },
    {
        setup: 'A producer fills a queue faster than the consumer drains it.',
        question: 'What does an unbounded queue turn a throughput problem into?',
        a: 'A deadlock',
        b: 'A race condition',
        c: 'Unbounded memory growth and latency, until the process dies',
        e: 'Nothing, it self-regulates',
        mmr: 200,
        tags: ['Performance & Scaling', 'Backpressure'],
        explanation: 'The queue absorbs the mismatch silently, so nothing signals the producer to slow down and the ' +
            'only feedback is the out-of-memory kill. A bounded queue makes the producer block or shed load, which is ' +
            'backpressure: an unpleasant answer delivered early beats a catastrophic one delivered late.'
    },
    {
        question: 'What is the double-checked locking idiom for, and why is it subtle?',
        a: 'Avoiding deadlock between two locks',
        b: 'Locking twice for extra safety',
        c: 'Avoiding the lock on the common path, which needs the field to be volatile to be correct',
        e: 'Retrying a failed lock acquisition',
        mmr: 200,
        tags: ['Memory Model & Lock-Free', 'Double-Checked Locking'],
        explanation: 'Check, lock, check again, initialise: the second check stops two threads both initialising, and ' +
            'the first avoids the lock once it is done. Without volatile another thread can see a non-null reference ' +
            'to a partly constructed object, because the write publishing the reference can be reordered ahead of the ' +
            'construction.'
    },
    {
        setup: 'Your async function awaits a fetch, then updates a shared cache entry it read before the await.',
        question: 'What is the risk?',
        a: 'None, JavaScript is single-threaded',
        b: 'The fetch may be cached',
        c: 'Another task may have changed the entry while you were suspended',
        e: 'The await may never resume',
        mmr: 200,
        tags: ['Async & Message Passing', 'Race Conditions'],
        explanation: 'An await is a yield point: your function stops and the event loop runs everything else, so any ' +
            'state you captured before it can be stale after it. Single-threaded means no torn writes, not no ' +
            'interleaving. Re-read after the await, or hold a per-key in-flight promise.'
    },
    {
        question: 'What is the standard fix for lock-ordering deadlock?',
        a: 'Shorter critical sections',
        b: 'Reentrant locks',
        c: 'A single global order every acquirer follows',
        e: 'Retrying after a random delay',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Lock Ordering'],
        explanation: 'Deadlock needs a cycle, and a total order on lock acquisition makes a cycle unconstructible, so ' +
            'the bug becomes impossible rather than unlikely. Timeouts with random backoff are a livelock-prone ' +
            'fallback for cases where an order cannot be imposed. Reentrancy solves a thread deadlocking against ' +
            'itself, which is a different problem.'
    },
    {
        setup: 'A counter is incremented by many threads and read rarely.',
        question: 'What is usually fastest under contention?',
        a: 'A mutex',
        b: 'A volatile field',
        c: 'A striped or per-thread counter summed on read',
        e: 'A read-write lock',
        mmr: 200,
        tags: ['Performance & Scaling', 'Contention'],
        explanation: 'One hot atomic makes every core fight for the same cache line, so throughput falls as you add ' +
            'threads. Splitting the counter into per-thread cells removes the sharing and pays only on the rare read, ' +
            'which is what LongAdder does. A volatile field is not even correct for an increment.'
    },
    {
        question: 'What is livelock?',
        a: 'A thread that never starts',
        b: 'A deadlock that resolves itself',
        c: 'Threads actively changing state in response to each other and making no progress',
        e: 'A lock held forever by a crashed thread',
        mmr: 200,
        tags: ['Locks & Deadlock', 'Livelock'],
        explanation: 'Everyone is running, nothing is blocked, and no work completes — the classic picture is two ' +
            'people stepping aside in the same direction repeatedly. Naive deadlock recovery causes it: all parties ' +
            'back off, all retry together, all collide again. Jitter in the backoff is what breaks the symmetry.'
    }
];
exports.default = concurrentDeveloperQuestions;
