"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalDataEngineerQuestions = [
    {
        setup: 'A service writes to its database and publishes an event to a broker in the same request.',
        question: 'What is the failure this invites?',
        a: 'A deadlock between the two writes',
        b: 'Duplicate rows in the database',
        c: 'The commit succeeds and the publish fails, so the world disagrees with the database',
        e: 'The broker rejects the event as stale',
        mmr: 400,
        tags: ['Transactions & Concurrency Control', 'Dual Write'],
        explanation: 'Two systems with no shared transaction cannot be updated atomically, so a crash between them ' +
            'leaves a committed row nobody was told about, or an event for a row that rolled back. The transactional ' +
            'outbox writes the event into the same database transaction and ships it separately, which turns the ' +
            'problem into at-least-once delivery you can dedupe.'
    },
    {
        question: 'What does SERIALIZABLE isolation actually promise?',
        a: 'Transactions execute one at a time',
        b: 'No transaction ever aborts',
        c: 'The outcome equals some serial order of the transactions',
        e: 'Every read sees the latest committed value',
        mmr: 400,
        tags: ['Transactions & Concurrency Control', 'Serializable'],
        explanation: 'The promise is equivalence to some serial order, not literal serial execution, which is what lets ' +
            'an implementation run transactions concurrently and abort the ones that would break the equivalence. ' +
            'Postgres does this with serialisable snapshot isolation, so the practical cost is retryable ' +
            'serialisation failures rather than throughput collapse.'
    },
    {
        setup: 'Your team proposes sharding by customer id to relieve write load.',
        question: 'What is the cost you must name up front?',
        a: 'Indexes stop working',
        b: 'Reads become eventually consistent',
        c: 'Any query or transaction spanning customers becomes a distributed problem',
        e: 'Backups can no longer be taken',
        mmr: 400,
        tags: ['Storage & Durability', 'Sharding'],
        explanation: 'Sharding is cheap while every access carries the shard key and expensive the moment one does ' +
            'not: cross-shard joins, aggregates and transactions all need coordination the single node gave you free. ' +
            'The key choice is therefore a choice about which queries stay easy. Reads within a shard stay as ' +
            'consistent as they were.'
    },
    {
        question: 'In CAP terms, what does a partitioned database actually have to choose between?',
        a: 'Consistency and speed',
        b: 'Durability and availability',
        c: 'Refusing requests, or answering possibly stale ones',
        e: 'Reads and writes',
        mmr: 400,
        tags: ['Storage & Durability', 'CAP'],
        explanation: 'Partitions are not optional, so the real choice during one is between refusing to serve — ' +
            'preserving consistency — and serving from a side that may be behind. Stating it as "pick two" hides that. ' +
            'PACELC makes the point that even with no partition there is a latency-against-consistency trade running ' +
            'all the time.'
    },
    {
        setup: 'An analytics team wants to run heavy aggregate queries against the production primary.',
        question: 'What is the strongest objection?',
        a: 'The queries will be slow',
        b: 'Analysts should not learn SQL',
        c: 'They compete for the same buffer cache and locks as the traffic that earns money',
        e: 'Aggregates cannot use indexes',
        mmr: 400,
        tags: ['Storage & Durability', 'Workload Isolation'],
        explanation: 'The problem is not that the report is slow but that it evicts the working set the transactional ' +
            'workload depends on, and holds snapshots that hold back vacuum. Routing analytics to a replica or a ' +
            'column store isolates the blast radius. That the queries are slow is their own business.'
    },
    {
        question: 'What problem does an idempotency key on a write endpoint solve?',
        a: 'It prevents concurrent writes',
        b: 'It orders writes by time',
        c: 'A retried request that already succeeded returns the first result instead of acting twice',
        e: 'It removes the need for transactions',
        mmr: 400,
        tags: ['Transactions & Concurrency Control', 'Idempotency'],
        explanation: 'A client that times out cannot tell a lost request from a lost response, so it retries, and ' +
            'without a key the retry charges the card again. Storing the key with the result in the same transaction as ' +
            'the effect makes the second attempt a lookup. It is deduplication, not mutual exclusion or ordering.'
    },
    {
        setup: 'A schema change must ship while old and new application versions run side by side.',
        question: 'What rule governs the change?',
        a: 'Deploy the schema and the code together',
        b: 'Take a lock for the length of the deploy',
        c: 'Every intermediate schema must satisfy both versions at once',
        e: 'Roll back the old version first',
        mmr: 400,
        tags: ['Schema Change & Migrations', 'Compatibility'],
        explanation: 'During a rolling deploy both versions are live against one database, so each step has to be ' +
            'compatible with the code before it and after it — add nullable, dual-write, backfill, switch reads, then ' +
            'remove. Shipping code and schema as one atomic step is exactly what a rolling deploy cannot give you.'
    },
    {
        question: 'When does eventual consistency become the wrong default?',
        a: 'When the data is large',
        b: 'When reads outnumber writes',
        c: 'When a stale read lets the system approve something it should refuse',
        e: 'When the team is unfamiliar with it',
        mmr: 400,
        tags: ['Transactions & Concurrency Control', 'Eventual Consistency'],
        explanation: 'Staleness is harmless where a late answer is merely untidy — a follower count, a feed — and ' +
            'unacceptable where it authorises an irreversible act, such as spending a balance twice or admitting a ' +
            'revoked credential. The question is what a stale read permits, not how big or how busy the data is.'
    },
    {
        setup: 'A nightly batch job and the online workload contend badly, and the obvious fixes are exhausted.',
        question: 'What is the structural answer?',
        a: 'Add more indexes',
        b: 'Raise the isolation level',
        c: 'Separate the workloads onto their own resources, and accept the replication lag',
        e: 'Run the batch inside one transaction',
        mmr: 400,
        tags: ['Storage & Durability', 'Read Replicas'],
        explanation: 'Once tuning is spent, two workloads with different shapes and different deadlines want different ' +
            'machines, and the price of that separation is stated as a lag budget rather than discovered later. ' +
            'Wrapping the batch in one transaction makes contention worse by holding a snapshot open all night.'
    },
    {
        question: 'Why is "just add a cache" an incomplete answer to a slow query?',
        a: 'Caches are always slower than indexes',
        b: 'Caches cannot store query results',
        c: 'It adds an invalidation problem and hides the cost until the cache is cold',
        e: 'Caches break transactions',
        mmr: 400,
        tags: ['Indexes & Query Plans', 'Caching'],
        explanation: 'A cache converts a performance problem into a correctness problem — deciding when the copy is ' +
            'wrong — and the underlying cost is still there for every miss, so a restart or an eviction storm exposes ' +
            'the whole load at once. It is a legitimate tool once the query is understood and the staleness is a ' +
            'decision, not a way to avoid reading the plan.'
    }
];
exports.default = principalDataEngineerQuestions;
