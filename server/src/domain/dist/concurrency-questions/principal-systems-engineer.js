"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalSystemsEngineerQuestions = [
    {
        question: 'What does Amdahl\'s law tell you about adding cores?',
        a: 'Throughput doubles with each core',
        b: 'Speedup is linear until memory bandwidth runs out',
        c: 'The serial fraction caps the speedup, however many cores you add',
        e: 'Speedup depends only on the number of threads',
        mmr: 400,
        tags: ['Performance & Scaling', 'Amdahl'],
        explanation: 'If a tenth of the work is inherently serial, no amount of hardware takes you past a tenfold ' +
            'speedup, so the useful question is which fraction is serial rather than how many cores you have. ' +
            'Gustafson\'s law is the counterpoint: with more capacity people usually grow the problem instead of ' +
            'shortening the run.'
    },
    {
        setup: 'A distributed lock is implemented with a key in a cache and a TTL.',
        question: 'What is the unavoidable weakness?',
        a: 'The cache may be slow',
        b: 'Two clients may pick the same key',
        c: 'A holder can be paused past the TTL and act while another holds the lock',
        e: 'TTLs cannot be renewed',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Leases'],
        explanation: 'A garbage collection pause or a network stall can outlast the lease, so the original holder ' +
            'wakes up believing it still owns the lock while a second holder is already working. No amount of ' +
            'renewing removes this, because the holder cannot know it was paused. Fencing tokens rejected by the ' +
            'resource are the standard mitigation.'
    },
    {
        question: 'Why is "make it thread-safe" a poor requirement for a class?',
        a: 'Thread safety is impossible to test',
        b: 'It always costs too much',
        c: 'Safe per method does not compose: callers still need atomicity across calls',
        e: 'It conflicts with immutability',
        mmr: 400,
        tags: ['Races & Atomicity', 'API Design'],
        explanation: 'A synchronised map makes each operation safe and leaves check-then-put a race, so the caller ' +
            'must still coordinate and now believes it does not have to. The useful specification names which ' +
            'sequences are atomic, or hands the caller a compound operation. This is why Java\'s synchronised ' +
            'collections were superseded by concurrent ones with compound methods.'
    },
    {
        setup: 'A latency-sensitive service shows periodic multi-second pauses under load.',
        question: 'What is the first hypothesis worth testing?',
        a: 'Network congestion',
        b: 'A deadlock resolving itself',
        c: 'Stop-the-world garbage collection or another global pause',
        e: 'Clock drift between nodes',
        mmr: 400,
        tags: ['Performance & Scaling', 'Runtime Pauses'],
        explanation: 'Periodic pauses correlated with load are the classic signature of a collector, a compaction, or ' +
            'another whole-process stall, and they are directly measurable from GC logs and safepoint statistics. ' +
            'They are also what invalidates timeout and lease reasoning elsewhere in the system, so it is worth ruling ' +
            'in or out early.'
    },
    {
        question: 'What is the practical difference between linearizability and serialisability?',
        a: 'They are the same guarantee',
        b: 'One applies to reads and one to writes',
        c: 'Linearizability orders single operations in real time; serialisability orders whole transactions',
        e: 'Serialisability is strictly stronger',
        mmr: 400,
        tags: ['Races & Atomicity', 'Linearizability'],
        explanation: 'Linearizability is a recency guarantee on individual operations: once a write completes, every ' +
            'later read sees it. Serialisability is about multi-operation transactions being equivalent to some ' +
            'serial order, with no requirement that the order match real time. Strict serialisability is the ' +
            'combination, and neither alone implies the other.'
    },
    {
        setup: 'You must choose between a lock-free queue and a mutex-guarded one for a hot path.',
        question: 'What decides it?',
        a: 'Lock-free is always better on a hot path',
        b: 'The language in use',
        c: 'Measurement under the real contention, plus who will maintain it',
        e: 'The number of cores',
        mmr: 400,
        tags: ['Memory Model & Lock-Free', 'Measurement'],
        explanation: 'Lock-free wins where a blocking waiter is unacceptable and contention is moderate, and loses ' +
            'where retry loops thrash; a well-implemented mutex with a short critical section frequently beats it. ' +
            'The second half of the answer is real: lock-free code is where subtle bugs live longest, and that cost ' +
            'lands on whoever is on call.'
    },
    {
        question: 'What does the term "backpressure" actually require of a system?',
        a: 'A larger buffer',
        b: 'Retrying failed work',
        c: 'A path by which a slow consumer can make a fast producer slow down or shed load',
        e: 'Dropping the oldest messages',
        mmr: 400,
        tags: ['Performance & Scaling', 'Backpressure'],
        explanation: 'The essential part is the feedback edge reaching the producer, whether by blocking, by refusal, ' +
            'or by a credit scheme. Buffering without that edge only delays the collapse and makes the latency worse ' +
            'first. Dropping is one legitimate response to the signal, not a substitute for having one.'
    },
    {
        setup: 'A team wants to remove a lock because profiling shows contention on it.',
        question: 'What is the question to ask before agreeing?',
        a: 'How many cores the machine has',
        b: 'Whether the lock is reentrant',
        c: 'What invariant the lock protects, and how it will hold without it',
        e: 'Whether the language supports atomics',
        mmr: 400,
        tags: ['Locks & Deadlock', 'Invariants'],
        explanation: 'Contention is evidence the lock is on a hot path, not evidence it is unnecessary, and removing ' +
            'it without naming the invariant converts a throughput problem into a correctness one that shows up ' +
            'rarely and in production. Reducing the scope of the critical section, or partitioning the state, keeps ' +
            'the invariant and removes the contention.'
    },
    {
        question: 'Why are concurrency bugs so poorly served by ordinary tests?',
        a: 'They only happen on real hardware',
        b: 'They cannot be reproduced at all',
        c: 'The failing interleaving is one of many and the test exercises whichever the scheduler picks',
        e: 'Test frameworks are single-threaded',
        mmr: 400,
        tags: ['Testing Concurrent Code', 'Interleavings'],
        explanation: 'A passing run proves one interleaving worked, and the space of interleavings is enormous, so ' +
            'green tells you very little. That is the case for tools that explore the space deliberately — race ' +
            'detectors, deterministic schedulers, stress with injected delays — and for designs where the dangerous ' +
            'interleavings do not exist.'
    },
    {
        setup: 'A pipeline stage is parallelised and end-to-end latency gets worse.',
        question: 'What is the most likely explanation?',
        a: 'The stage was already optimal',
        b: 'The CPUs throttled',
        c: 'Coordination and result reordering cost more than the stage saved',
        e: 'The work was not divisible',
        mmr: 400,
        tags: ['Performance & Scaling', 'Parallel Overhead'],
        explanation: 'Splitting work adds dispatch, synchronisation and a join, and if the stage was short or the ' +
            'output must be reassembled in order, that overhead exceeds the saving. It is the concurrency version of ' +
            'the same rule everywhere else: parallelism is a cost you pay up front against a saving you have to have ' +
            'measured.'
    }
];
exports.default = principalSystemsEngineerQuestions;
