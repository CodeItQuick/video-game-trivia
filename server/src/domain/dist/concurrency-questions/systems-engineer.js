"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const systemsEngineerQuestions = [
    {
        question: 'What does a happens-before relationship establish?',
        a: 'That one thread runs before another',
        b: 'That operations are atomic',
        c: 'That the effects of the first operation are visible to the second',
        e: 'That the scheduler will not preempt',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Happens-Before'],
        explanation: 'It is a visibility and ordering guarantee, not a statement about wall-clock time: if A ' +
            'happens-before B, then B sees everything A did, and the compiler and CPU may not reorder across the ' +
            'edge. Unlocking a mutex happens-before the next lock of it, which is why locks fix staleness as well as ' +
            'exclusion.'
    },
    {
        setup: 'Two threads increment counters that sit next to each other in one struct.',
        question: 'Why does throughput collapse?',
        a: 'The counters overflow',
        b: 'The compiler merges them',
        c: 'False sharing: they share a cache line, so each write invalidates the other core\'s copy',
        e: 'The struct is copied per write',
        mmr: 300,
        tags: ['Performance & Scaling', 'False Sharing'],
        explanation: 'Coherence works at cache-line granularity, so two independent variables in one line ping-pong ' +
            'the line between cores as if they were shared. Nothing is logically wrong; it is pure overhead. Padding ' +
            'each counter to its own line removes it, at the cost of memory.'
    },
    {
        question: 'What problem does compare-and-swap solve that a plain read then write does not?',
        a: 'It is faster',
        b: 'It avoids cache traffic',
        c: 'It writes only if the value is still what you read, so a concurrent change is detected',
        e: 'It orders operations across threads',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Compare-and-Swap'],
        explanation: 'CAS closes the window between reading and writing by making the check and the write one ' +
            'indivisible step, and it reports failure so the caller can retry with the new value. That retry loop is ' +
            'the foundation of lock-free algorithms. It is not automatically faster — under heavy contention the ' +
            'retries can cost more than a lock.'
    },
    {
        setup: 'A low-priority thread holds a lock a high-priority thread needs, and a medium-priority thread runs.',
        question: 'What is this?',
        a: 'Livelock',
        b: 'Starvation of the medium thread',
        c: 'Priority inversion',
        e: 'A convoy',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Scheduling'],
        explanation: 'The high-priority thread is effectively blocked behind a medium-priority one, inverting the ' +
            'intended order, and it famously reset the Mars Pathfinder. Priority inheritance fixes it by raising the ' +
            'lock holder to the priority of the highest waiter until it releases.'
    },
    {
        question: 'What is the ABA problem in lock-free code?',
        a: 'Two threads swapping values',
        b: 'A CAS that always fails',
        c: 'A value changes to something else and back, so CAS succeeds on a stale assumption',
        e: 'A lock acquired twice',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'ABA'],
        explanation: 'CAS compares values, not histories, so a pointer freed and reallocated to the same address ' +
            'passes the comparison while the structure underneath has changed. Tagged pointers with a version ' +
            'counter, or hazard pointers and epoch reclamation, are the usual defences. It is the reason lock-free ' +
            'memory reclamation is hard.'
    },
    {
        setup: 'A service uses one thread per connection and connection count grows to fifty thousand.',
        question: 'What breaks first?',
        a: 'The network stack',
        b: 'The garbage collector',
        c: 'Memory for stacks and scheduler overhead from context switching',
        e: 'The file descriptor limit only',
        mmr: 300,
        tags: ['Performance & Scaling', 'Threads'],
        explanation: 'Each thread reserves stack space and adds to the run queue, so tens of thousands cost gigabytes ' +
            'and the scheduler spends its time switching rather than working. Event loops and green threads exist ' +
            'because the mapping from connection to OS thread is what does not scale. Descriptor limits are raisable.'
    },
    {
        question: 'What does a memory barrier do?',
        a: 'Locks a region of memory',
        b: 'Flushes the whole cache',
        c: 'Constrains the reordering of memory operations across it',
        e: 'Allocates memory atomically',
        mmr: 300,
        tags: ['Memory Model & Lock-Free', 'Barriers'],
        explanation: 'It is an ordering instruction: loads or stores before it may not be moved after it, and vice ' +
            'versa depending on the barrier. That is what makes one thread\'s writes observable in the intended order. ' +
            'Higher-level primitives such as mutexes and volatile emit the barriers for you.'
    },
    {
        setup: 'A retry storm follows a brief outage and all clients retry at the same instant.',
        question: 'What removes the synchronisation?',
        a: 'A longer fixed delay',
        b: 'More server capacity',
        c: 'Randomised jitter on the backoff',
        e: 'Exponential backoff alone',
        mmr: 300,
        tags: ['Performance & Scaling', 'Thundering Herd'],
        explanation: 'Exponential backoff spreads attempts over time but keeps every client in lockstep, so the peaks ' +
            'merely get further apart. Jitter breaks the phase alignment and flattens the load. A longer fixed delay ' +
            'produces one late, equally sharp spike.'
    },
    {
        question: 'When is an actor or message-passing model preferable to shared memory with locks?',
        a: 'Whenever performance matters',
        b: 'Only in functional languages',
        c: 'When you want state confined to one owner so no lock discipline has to be maintained',
        e: 'When there is exactly one CPU',
        mmr: 300,
        tags: ['Async & Message Passing', 'Actors'],
        explanation: 'Confining mutable state to a single owner that processes messages one at a time removes the ' +
            'class of bugs that come from forgetting a lock, because there is no sharing to protect. The bill is ' +
            'copying, mailbox growth, and harder reasoning about global invariants. It is usually not the faster ' +
            'option.'
    },
    {
        setup: 'A lock is held while calling out to an unknown callback.',
        question: 'What have you risked?',
        a: 'A stack overflow',
        b: 'A memory leak',
        c: 'Deadlock, because the callback may take locks in an order you cannot see',
        e: 'A slower critical section only',
        mmr: 300,
        tags: ['Locks & Deadlock', 'Callbacks'],
        explanation: 'Calling foreign code under a lock — an "open call" avoided — means an arbitrary lock order you ' +
            'did not design and cannot audit, and reentry back into your own code while an invariant is broken. The ' +
            'discipline is to compute under the lock and call out after releasing it.'
    }
];
exports.default = systemsEngineerQuestions;
