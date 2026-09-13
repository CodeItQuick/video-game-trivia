"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const backendEngineerQuestions = [
    {
        setup: 'Listing 100 orders, your ORM issues one query for the list and then one per order for the customer.',
        question: 'What does batching those into one query buy?',
        a: 'Nothing measurable',
        b: 'A slight gain',
        c: 'Several times faster',
        e: 'Lower memory only',
        mmr: 200,
        tags: ['Queries & SQL', 'ORM'],
        explanation: 'This is the N+1 pattern, and it is prevalent in ORM applications because iterating over a collection is natural in an object-oriented language. Refactoring the N queries into one batched query improved performance by up to 7.67 times in eight real projects, and the gain grew as the database grew, reaching 38 times at larger sizes. Page load times improved with it.'
    },
    {
        setup: 'An index advisor reviews a customer workload whose tables have accumulated indexes for years.',
        question: 'How much index space could dropping unused ones reclaim?',
        a: 'Under five percent',
        b: 'About a fifth',
        c: 'About sixty percent',
        e: 'Nearly all',
        mmr: 200,
        tags: ['Indexes & Query Plans', 'Unused Indexes'],
        explanation: 'Continuous automatic index management on real customer workloads found a fifteen percent performance gain and a sixty percent space reclamation potential from dropping indexes no query used. Indexes accumulate because adding one feels free and removing one feels risky, and every unused index still pays its maintenance cost on every write.'
    },
    {
        setup: 'Your e-commerce application leaves deadlocks for the database to detect and abort at runtime.',
        question: 'What did removing them do to throughput?',
        a: 'Nothing measurable',
        b: 'A small gain',
        c: 'Tens of times',
        e: 'Slightly worse',
        mmr: 200,
        tags: ['Transactions & Concurrency Control', 'Deadlocks'],
        explanation: 'Detect-and-abort works, but every aborted transaction wastes the CPU it burned before the abort and then retries. A diagnosis tool found eighteen deadlocks in two open-source e-commerce applications, and eliminating them raised throughput by up to 39.5 times in one and 4.5 times in the other. The ORM hides the lock order, which is why the deadlocks were there to find.'
    },
    {
        setup: 'EXPLAIN shows a bad join order. A teammate says the optimiser\'s cost model must be wrong.',
        question: 'What is usually the dominant cause?',
        a: 'The cost model',
        b: 'Plan enumeration',
        c: 'Cardinality estimates',
        e: 'Stale indexes',
        mmr: 200,
        tags: ['Indexes & Query Plans', 'EXPLAIN'],
        explanation: 'The Join Order Benchmark disentangled the three components of a cost-based optimiser and found cardinality estimation errors the dominant cause of poor plans, with the cost model and the enumeration strategy mattering comparatively little. Tuning cost parameters treats the wrong component. Look at the estimated against actual row counts in the plan first.'
    },
    {
        setup: 'You run ALTER TABLE on a large table during business hours. A teammate says it is just one line.',
        question: 'How common were blocking schema changes over six years?',
        a: 'Never seen',
        b: 'Rare events',
        c: 'Very common',
        e: 'Only on upgrades',
        mmr: 200,
        tags: ['Schema Change & Migrations', 'Locking'],
        explanation: 'Across 1,499 atomic schema changes over six years in one industrial system, blocking operations, the ones that hold a table lock until they finish, were very common. Not every one caused observable downtime, but a one-line ALTER TABLE on a large table is a request for a lock, and what it does to the application depends on how long the engine holds it.'
    },
    {
        setup: 'A UNIQUE constraint spans two columns, and one of them allows NULL.',
        question: 'Which rows does it keep unique?',
        a: 'All rows',
        b: 'No rows',
        c: 'Null-free rows',
        e: 'Only nulls',
        mmr: 200,
        tags: ['Schema Design & Constraints', 'Unique Constraints'],
        explanation: 'A UNIQUE constraint over nullable columns only guarantees uniqueness for rows with no NULL in those columns, so two rows that differ only by a NULL are both accepted. That makes it a possible key and not a certain one, and certain keys with nulls do occur in real databases. A primary key forbids NULL for this reason.'
    },
    {
        setup: 'A column rename needs a full table lock, and the service deploys several times a day.',
        question: 'What lets the change run without downtime?',
        a: 'A faster ALTER',
        b: 'A maintenance window',
        c: 'Two live schemas',
        e: 'A bigger server',
        mmr: 200,
        tags: ['Schema Change & Migrations', 'Zero Downtime'],
        explanation: 'A tool that keeps the old and new schema versions live at once, migrating the data underneath while both are served, ran 95 industrial evolution scenarios with zero downtime at acceptable overhead. The application redeploys against the new version and the old one is dropped afterwards. A maintenance window is what continuous deployment exists to remove.'
    },
    {
        setup: 'A teammate says PostgreSQL\'s SERIALIZABLE level is far too slow for production use.',
        question: 'What did benchmarks measure against snapshot isolation?',
        a: 'Half the speed',
        b: 'Ten times slower',
        c: 'Slightly slower',
        e: 'Twice as fast',
        mmr: 200,
        tags: ['Transactions & Concurrency Control', 'Isolation Levels'],
        explanation: 'PostgreSQL\'s serializable level is built on serializable snapshot isolation. On several benchmarks it performed only slightly below snapshot isolation and significantly beat two-phase locking on read-intensive workloads. On a main-memory engine the overhead was very little. The belief that serializable is too slow to use comes from lock-based implementations, not from the one PostgreSQL ships.'
    },
    {
        setup: 'Your API pages with OFFSET. Page five thousand has become slow and sometimes skips rows.',
        question: 'What keeps latency flat at deep pages?',
        a: 'A bigger OFFSET',
        b: 'A covering index',
        c: 'Cursor pagination',
        e: 'Client caching',
        mmr: 200,
        tags: ['Queries & SQL', 'Pagination'],
        explanation: 'OFFSET makes the engine produce and discard every skipped row, so cost grows with the page number, and concurrent inserts shift the rows between pages. Cursor pagination continues from the last key seen through an index, and measured latency stays independent of the page position. The one measurement returned is thin, but the mechanism is the engine\'s own.'
    },
    {
        setup: 'To speed reads, a teammate proposes flattening your normalised schema into one wide table.',
        question: 'What did PostgreSQL measurements show reads doing?',
        a: 'Speeding up',
        b: 'Staying flat',
        c: 'Slowing down',
        e: 'Varying randomly',
        mmr: 200,
        tags: ['Schema Design & Constraints', 'Denormalisation'],
        explanation: 'On PostgreSQL 15 under TPC-H queries, full denormalisation degraded read performance by two to three times, because wider rows cut page density and multiplied block reads by six to eight times, and the wide table no longer fit the buffer pool. Composite indexes on the normalised schema matched or beat both. Denormalising is a trade against the update problem and, measured here, against read speed too.'
    },
];
exports.default = backendEngineerQuestions;
