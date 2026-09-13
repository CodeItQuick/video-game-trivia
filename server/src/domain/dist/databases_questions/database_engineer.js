"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const databaseEngineerQuestions = [
    {
        setup: 'Several transactions wait on one hot row lock, and the engine grants it first-in, first-out.',
        question: 'What does contention-aware granting change?',
        a: 'Nothing measurable',
        b: 'Deadlock counts',
        c: 'Overall latency',
        e: 'Lock correctness',
        mmr: 300,
        tags: ['Transactions & Concurrency Control', 'Lock Scheduling'],
        explanation: 'Which waiting transaction gets a contended lock first was long overlooked. Granting it to the transaction that unblocks the most others cut overall transaction latency by up to 300 times against the first-in-first-out default on TPC-C, and the simpler variant of that scheduler became the default in MySQL 8.0.3. Correctness is unchanged; only the order of the queue moves.'
    },
    {
        setup: 'A new cardinality estimator scores much better accuracy than the old histogram method.',
        question: 'What does that predict about plan quality?',
        a: 'Better plans',
        b: 'Fewer scans',
        c: 'Almost nothing',
        e: 'Faster planning',
        mmr: 300,
        tags: ['Indexes & Query Plans', 'Cardinality Estimation'],
        explanation: 'Accuracy measured by q-error does not predict plan quality. Not every estimate matters equally: an estimator with worse average accuracy produced cheaper plans and faster runtimes when it was accurate on the sub-plans the optimiser actually chose between. Benchmarks now use end-to-end plan cost for this reason. Better numbers on the accuracy leaderboard say almost nothing about the plans.'
    },
    {
        setup: 'Table bloat keeps growing although autovacuum runs. One reporting transaction has been open for hours.',
        question: 'What is pinning the dead rows?',
        a: 'Autovacuum disabled',
        b: 'Too many indexes',
        c: 'The open transaction',
        e: 'Disk fragmentation',
        mmr: 300,
        tags: ['Storage & Durability', 'MVCC Bloat'],
        explanation: 'A multi-version engine keeps every row version some transaction might still need to see. One long-running transaction pins the oldest snapshot, so garbage collection cannot reclaim anything newer than it, and the latest MySQL and PostgreSQL were both measured as still vulnerable to this. On disk-resident engines a single long query can collapse transactional throughput the same way.'
    },
    {
        setup: 'Single-table filters estimate well after sampling, but a three-way join estimate is off by orders of magnitude.',
        question: 'What defeats every industrial estimator here?',
        a: 'Table size',
        b: 'Missing statistics',
        c: 'Correlated predicates',
        e: 'Index choice',
        mmr: 300,
        tags: ['Indexes & Query Plans', 'Optimiser'],
        explanation: 'Sampling solves single-table selectivity, but every industrial estimator tested routinely produced large errors on predicates that correlate across a join, because the independence assumption between tables is what the estimate rests on. No technique in industrial systems handled join-crossing correlations accurately, which is why real data with correlations, not synthetic uniform data, is where plans go wrong.'
    },
    {
        setup: 'A backwards-incompatible schema migration must run while the transactional workload keeps going.',
        question: 'What made throughput impact near-invisible in prototypes?',
        a: 'Bulk rewriting',
        b: 'Nightly batches',
        c: 'Lazy migration',
        e: 'Read-only mode',
        mmr: 300,
        tags: ['Schema Change & Migrations', 'Expand and Contract'],
        explanation: 'Switching to the new schema logically at once and migrating each row physically the first time a transaction touches it let a research engine complete non-trivial migrations under TPC-C with near-invisible impact on throughput and latency. A snapshot-isolation engine can treat the schema change as one more versioned modification. Bulk rewriting is the version that needs the window.'
    },
    {
        setup: 'A transaction updates a hot counter row first, then does slow work, then commits.',
        question: 'What raised throughput several times in benchmarks?',
        a: 'A bigger pool',
        b: 'Row versioning',
        c: 'Reordering queries',
        e: 'Shorter timeouts',
        mmr: 300,
        tags: ['Transactions & Concurrency Control', 'Row Locks'],
        explanation: 'The hot row stays locked from the update until the commit, so every other transaction that needs it waits through the slow work. Issuing the contentious queries as late as possible in the transaction, which a compiler can do automatically, raised throughput by up to 6.53 times and cut latency by up to 85 percent on transaction benchmarks. The lock is held for less of the transaction\'s life.'
    },
    {
        setup: 'You move the database to NVMe SSDs and throughput barely improves.',
        question: 'What did a study of six engines find?',
        a: 'Drivers at fault',
        b: 'Disks oversold',
        c: 'Engine assumptions',
        e: 'Kernel limits',
        mmr: 300,
        tags: ['Storage & Durability', 'Partitioning'],
        explanation: 'All six popular engines tested delivered less than expected on NVMe storage. The root causes were the engines\' own assumptions about I/O size, I/O parallelism and I/O sequentiality, tuned for older devices and exposed through configuration. Seventeen mismatches were reported and fifteen confirmed. The device is faster; the engine has to be told how to use it.'
    },
    {
        setup: 'fsync returns an error once, then succeeds on retry. A teammate says the retry made the data durable.',
        question: 'What did testing five engines show?',
        a: 'Full recovery',
        b: 'Retries suffice',
        c: 'Data loss',
        e: 'Only slowdowns',
        mmr: 300,
        tags: ['Storage & Durability', 'Write-Ahead Log'],
        explanation: 'When fsync fails, Linux file systems mark the pages clean anyway, so the retry has nothing left to write and reports success. PostgreSQL, LMDB, LevelDB, SQLite and Redis were all tested and none handled it sufficiently: the outcomes included data loss and corruption. The write-ahead log guarantee holds only when fsync succeeds, and the engines have since changed how they treat a failure.'
    },
    {
        setup: 'Two plans have similar estimated cost. One collapses if the estimate is wrong, the other degrades gently.',
        question: 'Which choice gave measured speedups?',
        a: 'The cheapest plan',
        b: 'The first plan',
        c: 'The robust plan',
        e: 'Both alternately',
        mmr: 300,
        tags: ['Indexes & Query Plans', 'Statistics'],
        explanation: 'Choosing the plan whose cost stays low across a range of cardinality errors, rather than the plan with the lowest single estimate, gave up to a 3.49 times speedup on real and synthetic benchmarks. Since estimates are routinely wrong on correlated data, a plan that tolerates the error beats one that is optimal only if the estimate was right.'
    },
    {
        setup: 'You choose between a random UUID and an auto-increment integer as a clustered primary key.',
        question: 'What did insert measurements favour?',
        a: 'UUIDs',
        b: 'Neither',
        c: 'Auto-increment',
        e: 'Composites',
        mmr: 300,
        tags: ['Schema Design & Constraints', 'UUID Keys'],
        explanation: 'Auto-increment keys inserted faster and stored smaller than UUIDs in the measurements returned, with the speed gap small on PostgreSQL and larger elsewhere. A monotonic key appends at the end of the B-tree; a random one scatters inserts across every page. The one setting where a random key wins is when the working set exceeds memory and the pages touched can be bounded, and both studies are thin.'
    },
];
exports.default = databaseEngineerQuestions;
