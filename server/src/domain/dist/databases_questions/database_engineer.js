"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const databaseEngineerQuestions = [
    {
        setup: 'Two transactions update the same two rows in opposite order and both stop.',
        question: 'What does the database do?',
        a: 'Waits until one client times out',
        b: 'Rolls back both',
        c: 'Detects the cycle and aborts one as the victim',
        e: 'Escalates to a table lock',
        mmr: 300,
        tags: ['Transactions & Concurrency Control', 'Deadlocks'],
        explanation: 'A deadlock detector looks for a cycle in the wait-for graph and kills one transaction so the ' +
            'other proceeds; the victim gets a retryable error. That is why application code touching several rows ' +
            'should acquire them in a consistent order and be prepared to retry. Waiting for a timeout is the ' +
            'behaviour when detection is off, and it is much worse.'
    },
    {
        question: 'What is a covering index?',
        a: 'An index on every column of the table',
        b: 'An index that also enforces uniqueness',
        c: 'An index holding every column the query needs, so the table is never read',
        e: 'An index maintained on a replica only',
        mmr: 300,
        tags: ['Indexes & Query Plans', 'Covering Indexes'],
        explanation: 'If every column the query selects and filters on is in the index, the engine answers from the ' +
            'index alone and skips the lookup back into the heap or clustered table. Plans call it an index-only scan. ' +
            'The cost is a wider index to maintain on every write, so it is worth it for a hot query and wasteful ' +
            'sprayed everywhere.'
    },
    {
        setup: 'A Postgres table sees constant updates and its size keeps growing while row count is flat.',
        question: 'What is happening?',
        a: 'The index is duplicating rows',
        b: 'The WAL is being written into the table',
        c: 'Dead tuples from MVCC are accumulating faster than vacuum reclaims them',
        e: 'Statistics are stale',
        mmr: 300,
        tags: ['Storage & Durability', 'MVCC Bloat'],
        explanation: 'An update under MVCC writes a new row version and leaves the old one dead until vacuum reclaims ' +
            'it. When updates outpace autovacuum, or a long-running transaction holds back the horizon, dead tuples ' +
            'accumulate and the table bloats. Stale statistics cause bad plans, which is a different symptom.'
    },
    {
        question: 'Why does a query on an indexed column sometimes still choose a sequential scan?',
        a: 'The index is corrupt',
        b: 'Sequential scans are always faster on SSDs',
        c: 'The planner estimates the filter matches enough rows that scanning is cheaper',
        e: 'The column type does not support seeks',
        mmr: 300,
        tags: ['Indexes & Query Plans', 'Optimiser'],
        explanation: 'Index access costs a seek per matching row plus the heap lookups; past some selectivity a single ' +
            'ordered pass over the table wins, and the planner picks it deliberately. That decision rests on row-count ' +
            'estimates, so the usual cause of a wrong choice is stale or insufficient statistics rather than a broken ' +
            'index.'
    },
    {
        setup: 'You must move a hot table to a new schema with zero downtime.',
        question: 'What shape does the change take?',
        a: 'A single transaction doing the rename',
        b: 'A maintenance window with writes paused',
        c: 'Expand, migrate and backfill, cut over, then contract',
        e: 'A trigger that rewrites queries',
        mmr: 300,
        tags: ['Schema Change & Migrations', 'Expand and Contract'],
        explanation: 'The expand-and-contract pattern adds the new shape alongside the old, writes to both while ' +
            'backfilling, moves reads across once they agree, and only then drops the old shape. Every step is ' +
            'independently deployable and reversible. One big transactional rename is exactly the thing that turns a ' +
            'migration into an outage.'
    },
    {
        question: 'What does SELECT ... FOR UPDATE do?',
        a: 'Marks rows to be updated later',
        b: 'Raises the transaction isolation level',
        c: 'Takes a row lock so no other transaction can change those rows until you commit',
        e: 'Returns only rows changed since the last commit',
        mmr: 300,
        tags: ['Transactions & Concurrency Control', 'Row Locks'],
        explanation: 'It is pessimistic locking: the rows the SELECT returns are locked for the rest of the ' +
            'transaction, which closes the read-then-write race that loses updates. The costs are real — other writers ' +
            'block, and a wide or unindexed predicate can lock far more than you meant. SKIP LOCKED is the variant that ' +
            'makes queue-style consumption work.'
    },
    {
        setup: 'A partitioned table is queried without any filter on the partition key.',
        question: 'What is the consequence?',
        a: 'The query fails',
        b: 'Only the newest partition is read',
        c: 'Every partition is scanned, so partitioning bought nothing here',
        e: 'The planner picks a partition at random',
        mmr: 300,
        tags: ['Storage & Durability', 'Partitioning'],
        explanation: 'Partition pruning is what makes partitioning pay, and it needs the partition key in the ' +
            'predicate. Without it the planner must consider every partition, so you get the maintenance benefits — ' +
            'dropping old data cheaply — and none of the read benefit. Choosing the key is choosing which queries get ' +
            'faster.'
    },
    {
        question: 'What guarantee does the write-ahead log provide?',
        a: 'Faster reads',
        b: 'Uniqueness across replicas',
        c: 'A committed transaction survives a crash, because the log is durable before the commit returns',
        e: 'Transactions never block each other',
        mmr: 300,
        tags: ['Storage & Durability', 'Write-Ahead Log'],
        explanation: 'The log records the change before the data pages are written, so a crash is recoverable by ' +
            'replaying it — that is the D in ACID. It also lets the engine batch page writes rather than flushing ' +
            'randomly, and it is the stream replicas consume. It says nothing about locking or uniqueness.'
    },
    {
        setup: 'A report query is slow only in production, and the plan differs from staging on the same schema.',
        question: 'What is the first thing to compare?',
        a: 'The SQL text',
        b: 'The database version',
        c: 'The table statistics and the actual row counts in the plan',
        e: 'The connection pool size',
        mmr: 300,
        tags: ['Indexes & Query Plans', 'Statistics'],
        explanation: 'The planner chooses from estimated cardinalities, and staging usually holds a fraction of the ' +
            'data with a different distribution, so the same SQL earns a different plan. Comparing estimated against ' +
            'actual rows in EXPLAIN ANALYZE finds the estimate that is wrong, which is normally stale statistics or a ' +
            'correlation the planner cannot see.'
    },
    {
        question: 'Why is a UUID v4 primary key a poor clustered key on a large table?',
        a: 'It cannot be indexed',
        b: 'It is too long to compare',
        c: 'Random ordering scatters inserts across the whole index, splitting pages and wrecking cache locality',
        e: 'It cannot be a foreign key',
        mmr: 300,
        tags: ['Schema Design & Constraints', 'UUID Keys'],
        explanation: 'A monotonic key appends to one hot page; a random key inserts everywhere, so each insert dirties ' +
            'a different page, pages split, and the working set stops fitting in cache. UUIDs remain a fine choice when ' +
            'you need client-generated ids — the answers are a time-ordered variant such as v7, or keeping the UUID as ' +
            'a unique column beside a sequential clustered key.'
    }
];
exports.default = databaseEngineerQuestions;
