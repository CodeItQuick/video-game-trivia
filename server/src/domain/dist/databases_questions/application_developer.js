"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const applicationDeveloperQuestions = [
    {
        setup: 'A teammate adds an index to every column of the orders table, because indexes only make reads faster.',
        question: 'What does each new index cost?',
        a: 'Nothing measurable',
        b: 'Read speed',
        c: 'Every write',
        e: 'Query plans',
        mmr: 100,
        tags: ['Indexes & Query Plans', 'Index Maintenance'],
        explanation: 'An index is not free. It takes five to fifteen percent extra storage and, more importantly, every insert, update and delete to the table must also update every index on it. Index tuning tools estimate that maintenance cost for write-heavy workloads for exactly this reason, and automatic indexing in production has found around sixty percent of index space reclaimable from indexes nobody uses.'
    },
    {
        setup: 'Your web app checks in code that an order always has a customer, and the schema declares no foreign key.',
        question: 'When do such missing constraints usually get added?',
        a: 'At design time',
        b: 'During code review',
        c: 'After an incident',
        e: 'Never at all',
        mmr: 100,
        tags: ['Schema Design & Constraints', 'Foreign Keys'],
        explanation: 'Studies of deployed web applications found every one of them missing integrity constraints the data needed, and many were added later as afterthoughts, after an incident such as a crashed order page or corrupted inventory. A tool that infers constraints from application code found 210 missing ones across eight applications, and developers confirmed most of the ones reported.'
    },
    {
        setup: 'You forget the join condition between orders and customers. The query runs without any error.',
        question: 'What does the database return?',
        a: 'An empty result',
        b: 'An error message',
        c: 'A wrong answer',
        e: 'A warning only',
        mmr: 100,
        tags: ['Queries & SQL', 'Joins'],
        explanation: 'A missing join clause produces a cross product, so the query returns rows that look plausible and are wrong, with no error to warn anyone. An experiment confirmed four causes of the omission: the load on working memory from writing other clauses, no cue in the problem statement, reusing the single-table procedure, and never having learned the join procedure at all.'
    },
    {
        setup: 'Your ORM validates that a username is unique in application code, and the table has no unique index.',
        question: 'Under concurrent signups, what can happen?',
        a: 'Nothing at all',
        b: 'A slower insert',
        c: 'Duplicate usernames',
        e: 'A deadlock',
        mmr: 100,
        tags: ['Transactions & Concurrency Control', 'Fundamentals'],
        explanation: 'Two requests can both check that a name is free, then both insert it. Application-level checks like this are the most common way real ORM applications try to keep data correct, 37 times more used than database transactions, and a measured share of them can corrupt data under concurrent writes because the check and the write are not one atomic step. A unique index makes the database refuse the second insert.'
    },
    {
        setup: 'A teammate says normalising your single wide table will slow every read down.',
        question: 'What did measuring a real dataset show?',
        a: 'Reads slowed',
        b: 'No change',
        c: 'Throughput rose',
        e: 'Disk grew',
        mmr: 100,
        tags: ['Schema Design & Constraints', 'Normalisation'],
        explanation: 'On the IMDb dataset in PostgreSQL, normalising from first to second normal form cut disk size by ten percent, raised throughput fourfold and cut energy per transaction by 74 percent. Further normalisation to fourth normal form gained little. The belief that normalisation always costs read speed does not survive measurement: the redundancy in a wide table costs more than the joins save.'
    },
    {
        setup: 'A column allows NULL. A teammate says NULL just behaves like an empty value in comparisons.',
        question: 'What do practitioners report about NULL in practice?',
        a: 'No problems',
        b: 'One quirk',
        c: 'Many problems',
        e: 'Only join issues',
        mmr: 100,
        tags: ['Queries & SQL', 'NULL'],
        explanation: 'A survey of database practitioners found that null values are everywhere in real applications and that SQL\'s features for handling them cause multiple distinct problems, not one quirk that can be learned once. A separate human study found testers unable to predict the outcome of a test when NULL met a foreign key or a CHECK constraint. NULL is not an empty value; it is the absence of one, and three-valued logic follows.'
    },
    {
        setup: 'Your login query builds SQL by concatenating the username string. A teammate says injection is a solved problem now.',
        question: 'What stops the injection here?',
        a: 'Careful input escaping',
        b: 'The ORM layer',
        c: 'A prepared statement',
        e: 'Nothing at all',
        mmr: 100,
        tags: ['Queries & SQL', 'SQL Injection'],
        explanation: 'A prepared statement binds the input as data, so it can never be parsed as SQL, and that is the defence that works. It is not a solved problem in practice: two decades after its first description injection stays in the OWASP top ten, and developers still build queries by string concatenation often enough that tools exist to rewrite them into prepared statements at runtime.'
    },
    {
        setup: 'A query runs and returns rows, but the grouping column is missing from its SELECT list.',
        question: 'Which kind of error is this?',
        a: 'A syntax error',
        b: 'A semantic error',
        c: 'A logical error',
        e: 'A runtime error',
        mmr: 100,
        tags: ['Queries & SQL', 'Aggregation'],
        explanation: 'Syntax errors stop the query, and semantic errors are the ones the engine or a reader spots and fixes. A logical error runs and answers the wrong question. Across three cohorts and tens of thousands of queries, logical errors, meaning missing joins, missing expressions, wrong comparison operators and omitted grouping or ordering columns, are the ones writers never fix, because nothing tells them the answer is wrong.'
    },
    {
        setup: 'Your service opens a fresh connection for every request. A teammate says a bigger pool always means more throughput.',
        question: 'What did measuring pool sizes show?',
        a: 'Bigger is better',
        b: 'Size never matters',
        c: 'Small pools win',
        e: 'One connection suffices',
        mmr: 100,
        tags: ['Storage & Durability', 'Connections'],
        explanation: 'Setting up a connection is slow and the server has a hard limit, so pooling is right. But bigger is not better: in a three-instance service, five connections per instance gave the best latency, and a pooler in front of PostgreSQL cut host CPU by fifteen percent and memory by a quarter to a half. Past the point where the server\'s cores are busy, extra connections only queue inside the engine.'
    },
    {
        setup: 'You inspect two hundred thousand real schemas from public repositories for foreign key declarations.',
        question: 'How many tables declare one?',
        a: 'Nearly all',
        b: 'About half',
        c: 'A minority',
        e: 'None at all',
        mmr: 100,
        tags: ['Schema Design & Constraints', 'Foreign Keys'],
        explanation: 'Across 221,171 schemas mined from SQL files on GitHub, 1.7 million tables carried about 700 thousand foreign key relationships, so most tables declare none. Schema histories of open-source projects show the same scarcity, and two projects removed their foreign keys entirely. A foreign key is what makes the database reject a reference to a row that does not exist, and most schemas leave that job to the application.'
    },
];
exports.default = applicationDeveloperQuestions;
