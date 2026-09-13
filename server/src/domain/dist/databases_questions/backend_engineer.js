"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const backendEngineerQuestions = [
    {
        setup: 'You load 100 orders, then fetch each order\'s customer in a loop inside the template.',
        question: 'How many queries run?',
        a: 'One',
        b: 'Two',
        c: 'A hundred and one',
        e: 'A hundred',
        mmr: 200,
        tags: ['Queries & SQL', 'ORM'],
        explanation: 'One query for the orders and one per order for its customer: the N+1 problem. It is invisible in ' +
            'development against ten rows and ruinous against a hundred thousand. The fix is to ask for the customers ' +
            'up front, with a join or a single batched lookup, which is what an eager-loading option does.'
    },
    {
        question: 'A composite index on (last_name, first_name) can efficiently serve which filter?',
        a: 'first_name alone',
        b: 'Neither column alone',
        c: 'last_name alone',
        e: 'first_name with last_name unspecified',
        mmr: 200,
        tags: ['Indexes & Query Plans', 'Composite Indexes'],
        explanation: 'A composite index is sorted by the leading column first, so it seeks on a leftmost prefix: ' +
            'last_name alone, or both together. Filtering on first_name alone has to scan, because the entries for one ' +
            'first name are scattered through the index. This is why column order in a composite index is a design ' +
            'decision and not a formality.'
    },
    {
        setup: 'Two concurrent transactions each read a balance of 100 and write 100 minus 30.',
        question: 'What has gone wrong?',
        a: 'A deadlock',
        b: 'A dirty read',
        c: 'A lost update: one withdrawal vanishes',
        e: 'A phantom read',
        mmr: 200,
        tags: ['Transactions & Concurrency Control', 'Lost Update'],
        explanation: 'Both read the same starting value and both write 70, so the second write overwrites the first and ' +
            'one withdrawal disappears. A dirty read is reading uncommitted data, and a phantom is a row appearing ' +
            'between two reads of a range. The fix is to make the read and the write one atomic step, with SELECT FOR ' +
            'UPDATE or a conditional update.'
    },
    {
        question: 'What does EXPLAIN show you?',
        a: 'How long the query took to run',
        b: 'Which indexes the table has',
        c: 'The plan the optimiser chose to answer the query',
        e: 'Whether the query is valid SQL',
        mmr: 200,
        tags: ['Indexes & Query Plans', 'EXPLAIN'],
        explanation: 'EXPLAIN prints the plan: which access method per table, the join order, and the estimated row ' +
            'counts the optimiser is betting on. EXPLAIN ANALYZE also runs it and shows actual timings, and the gap ' +
            'between estimated and actual rows is usually where a slow query is hiding. Reading the plan is the ' +
            'difference between tuning and guessing.'
    },
    {
        setup: 'A read-heavy report against a replica returns a row that was written two seconds ago on the primary.',
        question: 'What guarantee did you lose?',
        a: 'Durability',
        b: 'Atomicity',
        c: 'Read-your-writes consistency',
        e: 'Referential integrity',
        mmr: 200,
        tags: ['Storage & Durability', 'Replication'],
        explanation: 'Asynchronous replication means a replica lags, so a client that just wrote can read the state ' +
            'before its own write. The write is still durable and still atomic on the primary; what is gone is the ' +
            'promise that a reader sees its own effects. The usual answers are to route a session to the primary after ' +
            'it writes, or to wait for the replica to catch up.'
    },
    {
        question: 'What is the practical difference between a UNIQUE index and a UNIQUE constraint?',
        a: 'The constraint is faster',
        b: 'The index allows nulls and the constraint does not',
        c: 'Very little: the constraint is usually implemented as the index',
        e: 'The constraint works across tables',
        mmr: 200,
        tags: ['Schema Design & Constraints', 'Unique Constraints'],
        explanation: 'In most engines declaring a unique constraint creates a unique index, and that index is how ' +
            'uniqueness is enforced. The distinction that matters is intent and portability, not behaviour. Neither one ' +
            'spans tables, and both usually permit multiple nulls, because null is unknown and two unknowns are not ' +
            'known to be equal.'
    },
    {
        setup: 'A migration adds a NOT NULL column with a default to a table of fifty million rows.',
        question: 'What is the risk on an older engine?',
        a: 'The default is ignored',
        b: 'Existing rows keep a null',
        c: 'A full table rewrite holding a lock long enough to be an outage',
        e: 'The column is added but not indexed',
        mmr: 200,
        tags: ['Schema Change & Migrations', 'Locking'],
        explanation: 'Older engines write the default into every existing row, which rewrites the table under a lock ' +
            'that blocks reads and writes. Recent Postgres and MySQL versions record the default in the catalogue and ' +
            'make it near-instant. The safe general recipe is to add the column nullable, backfill in batches, then add ' +
            'the constraint.'
    },
    {
        question: 'What does the isolation level READ COMMITTED promise?',
        a: 'Two reads in one transaction see the same rows',
        b: 'Transactions run one at a time',
        c: 'You never read data another transaction has not committed',
        e: 'No transaction ever blocks another',
        mmr: 200,
        tags: ['Transactions & Concurrency Control', 'Isolation Levels'],
        explanation: 'READ COMMITTED rules out dirty reads and nothing more. Two reads inside the same transaction can ' +
            'still differ, because a commit can land between them — that is a non-repeatable read, and ruling it out is ' +
            'what REPEATABLE READ is for. Serialisable is the level that behaves as if transactions ran one at a time.'
    },
    {
        setup: 'You paginate with OFFSET 100000 LIMIT 20 and the last pages are far slower than the first.',
        question: 'Why?',
        a: 'The index is fragmented at the end',
        b: 'The result set is cached only for early pages',
        c: 'The database still produces and discards the skipped rows',
        e: 'LIMIT disables the index',
        mmr: 200,
        tags: ['Queries & SQL', 'Pagination'],
        explanation: 'OFFSET is not a seek: the engine generates the first hundred thousand rows in order and throws ' +
            'them away, so cost grows with the offset. Keyset pagination — remembering the last row seen and asking for ' +
            'rows after it — turns each page into an index seek and is flat regardless of depth.'
    },
    {
        question: 'When is a denormalised, duplicated column the right call?',
        a: 'Whenever a join appears in a query',
        b: 'Never, normalisation is always correct',
        c: 'When a measured read cost justifies owning the update problem',
        e: 'Whenever the table exceeds a million rows',
        mmr: 200,
        tags: ['Schema Design & Constraints', 'Denormalisation'],
        explanation: 'Denormalising buys read speed and sells you the job of keeping copies in step, which is a real ' +
            'liability and not a free win. It is a reasonable trade once you have measured that the join is the ' +
            'problem and you have somewhere to enforce the update. Doing it because a query contains a join, or ' +
            'because a table is big, is guessing.'
    }
];
exports.default = backendEngineerQuestions;
