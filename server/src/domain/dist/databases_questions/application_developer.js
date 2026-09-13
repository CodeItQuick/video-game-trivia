"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const applicationDeveloperQuestions = [
    {
        setup: 'A users table has ten million rows and your query filters on email, which has no index.',
        question: 'What does the database do?',
        a: 'Returns an error',
        b: 'Uses the primary key index anyway',
        c: 'Reads every row to find the match',
        e: 'Builds an index automatically',
        mmr: 100,
        tags: ['Indexes & Query Plans', 'Sequential Scan'],
        explanation: 'With no index on the filtered column the planner has nothing to seek into, so it falls back to a ' +
            'sequential scan and reads the whole table. The primary key index is on the id column and cannot answer a ' +
            'question about email. Databases do not create indexes for you: some will log the slow query, but the ' +
            'decision to add an index is always yours.'
    },
    {
        question: 'What does a PRIMARY KEY constraint guarantee?',
        a: 'The column is indexed and nothing else',
        b: 'Values are stored in sorted order on disk',
        c: 'Every value is unique and not null',
        e: 'The column is an auto-incrementing integer',
        mmr: 100,
        tags: ['Schema Design & Constraints', 'Primary Keys'],
        explanation: 'A primary key is uniqueness plus not-null, enforced by the database. Most engines back it with an ' +
            'index, which is how the constraint is checked cheaply, but the index is the mechanism and not the promise. ' +
            'Physical ordering is a separate concept, and a key does not have to be an integer or generated.'
    },
    {
        setup: 'You need every order, with the customer name where one exists, including orders with no customer row.',
        question: 'Which join do you write?',
        a: 'INNER JOIN',
        b: 'CROSS JOIN',
        c: 'LEFT JOIN',
        e: 'RIGHT JOIN',
        mmr: 100,
        tags: ['Queries & SQL', 'Joins'],
        explanation: 'A LEFT JOIN keeps every row of the left table, orders, and fills the customer columns with nulls ' +
            'where no match exists. An INNER JOIN would silently drop exactly the orders you were asked to keep. A ' +
            'CROSS JOIN pairs every order with every customer. A RIGHT JOIN keeps every customer instead, which is the ' +
            'opposite question.'
    },
    {
        question: 'What is a transaction?',
        a: 'A single SQL statement',
        b: 'A saved query the server can rerun',
        c: 'A group of statements that all commit or all roll back',
        e: 'A lock held on one table',
        mmr: 100,
        tags: ['Transactions & Concurrency Control', 'Fundamentals'],
        explanation: 'A transaction makes several statements one atomic unit: either every change lands or none does. ' +
            'That is what lets you debit one account and credit another without a window where the money exists in ' +
            'neither. A single statement runs in its own implicit transaction, which is why the distinction is easy to ' +
            'miss until two statements have to agree.'
    },
    {
        setup: 'Two rows in your orders table both store the customer address as text, and the customer moves.',
        question: 'What has the duplication cost you?',
        a: 'Nothing, storage is cheap',
        b: 'Only query speed',
        c: 'A second place the address can be wrong',
        e: 'The ability to index the column',
        mmr: 100,
        tags: ['Schema Design & Constraints', 'Normalisation'],
        explanation: 'The cost of storing the same fact twice is not the bytes, it is that an update can reach one copy ' +
            'and not the other, and afterwards the database holds two answers to one question. Normalising to a single ' +
            'customer row makes the address updatable in one place. Denormalising for speed is a real trade, but it is ' +
            'a trade against this, not a free choice.'
    },
    {
        question: 'What does NULL mean in SQL?',
        a: 'Zero',
        b: 'An empty string',
        c: 'An unknown or absent value',
        e: 'A value equal to any other NULL',
        mmr: 100,
        tags: ['Queries & SQL', 'NULL'],
        explanation: 'NULL is the absence of a value, not a value. That is why NULL = NULL is not true but unknown, and ' +
            'why you test with IS NULL. Zero and the empty string are ordinary values that happen to look empty; a ' +
            'column holding zero and a column holding NULL answer different questions.'
    },
    {
        setup: 'You build a query by concatenating a user-supplied search term into the SQL string.',
        question: 'What have you built?',
        a: 'A slow query',
        b: 'A query the planner cannot cache',
        c: 'A SQL injection vulnerability',
        e: 'A deadlock',
        mmr: 100,
        tags: ['Queries & SQL', 'SQL Injection'],
        explanation: 'Concatenation lets the input become part of the statement rather than data inside it, which is SQL ' +
            'injection. A parameterised query sends the statement and the values separately, so the value can never be ' +
            'read as syntax. It happens to also help the planner reuse a plan, but that is a side benefit, not the ' +
            'reason.'
    },
    {
        question: 'What does GROUP BY do?',
        a: 'Sorts the result rows',
        b: 'Removes duplicate rows',
        c: 'Collapses rows sharing a value into one row per value',
        e: 'Filters rows before aggregation',
        mmr: 100,
        tags: ['Queries & SQL', 'Aggregation'],
        explanation: 'GROUP BY partitions the rows and returns one row per group, which is what lets COUNT and SUM mean ' +
            'anything. ORDER BY sorts, DISTINCT removes duplicates, and WHERE filters before grouping while HAVING ' +
            'filters after. Confusing the last pair is the usual reason an aggregate filter does not work.'
    },
    {
        setup: 'Your application opens a new database connection for every HTTP request and closes it at the end.',
        question: 'What is the main cost?',
        a: 'Extra disk usage on the server',
        b: 'Queries return stale data',
        c: 'Setting up each connection is slow and the server has a hard limit',
        e: 'Transactions cannot be used',
        mmr: 100,
        tags: ['Storage & Durability', 'Connections'],
        explanation: 'A connection costs a handshake, authentication and server-side memory, and the server allows only ' +
            'so many at once, so per-request connections both add latency and run into a ceiling under load. A pool ' +
            'keeps a small set open and hands them out. Staleness and transactions are unaffected.'
    },
    {
        question: 'What is a foreign key for?',
        a: 'Speeding up joins',
        b: 'Naming which table a column came from',
        c: 'Making the database reject a reference to a row that does not exist',
        e: 'Copying rows between tables automatically',
        mmr: 100,
        tags: ['Schema Design & Constraints', 'Foreign Keys'],
        explanation: 'A foreign key is referential integrity: the database refuses an order whose customer_id names no ' +
            'customer, and refuses to delete a customer that orders still point at unless you say what should happen. ' +
            'It is a rule, not an optimisation — you often still want your own index on the referencing column.'
    }
];
exports.default = applicationDeveloperQuestions;
