"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalDataEngineerQuestions = [
    {
        setup: 'A profile of 27 Rails applications finds inefficient database access in most of them.',
        question: 'How much page response time did the fixes recover?',
        a: 'A small fraction',
        b: 'About a third',
        c: 'Nearly all',
        e: 'None at all',
        mmr: 400,
        tags: ['Queries & SQL', 'Data Access Inefficiency'],
        explanation: 'Fixing the inefficiencies, which ranged from physical design to how queries were expressed in application code, reduced query time by up to 91 percent and page response time by up to 98 percent in the studied applications. A second study fixed 64 issues in twelve applications with fewer than five lines each for a median 2x speedup. The application, not the engine, is usually where the time goes.'
    },
    {
        setup: 'Your codebase coordinates critical writes with application-level locks and validation instead of database transactions.',
        question: 'Of 91 such cases studied, how many were wrong?',
        a: 'None',
        b: 'About a tenth',
        c: 'Over half',
        e: 'All of them',
        mmr: 400,
        tags: ['Transactions & Concurrency Control', 'Ad Hoc Transactions'],
        explanation: 'Every one of eight popular open-source web applications coordinated some database operations in application code, up to sixteen times each. Of 91 such ad hoc transactions, 71 played critical roles and 53 had correctness issues, 33 of them confirmed by the developers. The flexibility is real and so is the error rate; the engine\'s transaction has been tested in ways the ad hoc one has not.'
    },
    {
        setup: 'Your engine exposes hundreds of tuning knobs and you can afford to tune a handful.',
        question: 'How close can five knobs get to fully tuned?',
        a: 'About half',
        b: 'Three quarters',
        c: 'Ninety-nine percent',
        e: 'Twice as fast',
        mmr: 400,
        tags: ['Storage & Durability', 'Configuration'],
        explanation: 'Tuning just five knobs reached 99 percent of the performance the best configuration obtained by tuning many knobs, first on Cassandra under YCSB and then again on PostgreSQL. Which five differs by workload, which is why the finding motivates tools that pick the knobs rather than tune them all. Defaults, by contrast, leave 40 percent or more unclaimed.'
    },
    {
        setup: 'You audit four production PostgreSQL databases through the system catalog for CHECK constraints.',
        question: 'How many databases had any?',
        a: 'All four',
        b: 'Three',
        c: 'One',
        e: 'None',
        mmr: 400,
        tags: ['Schema Design & Constraints', 'CHECK Constraints'],
        explanation: 'Only one of the four databases had any CHECK constraint, and even there many were probably missing. All four were missing uniqueness, foreign key and not-null constraints that the data needed. The finding matches studies of open-source schema histories and deployed web applications: declarative constraints are the exception, and the application is left to enforce what the database could.'
    },
    {
        setup: 'A vendor benchmark shows their engine twice as fast as yours on a standard workload.',
        question: 'What does the review literature say that proves?',
        a: 'A clear winner',
        b: 'A safe migration',
        c: 'Very little',
        e: 'A cost saving',
        mmr: 400,
        tags: ['Storage & Durability', 'Benchmarks'],
        explanation: 'A systematic review of engine performance comparisons found them usually run in ways that do not reflect real use and reported in too little detail to replicate. Reproducing eleven published works under a wider range of settings changed their conclusions. Common pitfalls can produce large differences where none exist, so a benchmark proves something about that benchmark, not about your workload.'
    },
    {
        setup: 'You audit an application that uses raw SQL through JDBC rather than an ORM framework.',
        question: 'What did the anti-pattern catalogue find there?',
        a: 'Nothing new',
        b: 'Fewer problems',
        c: 'Ten new patterns',
        e: 'Only ORM issues',
        mmr: 400,
        tags: ['Queries & SQL', 'Anti-Patterns'],
        explanation: 'The literature catalogued 24 known database-access performance anti-patterns, almost all from ORM applications. Mining performance bugs from applications that use language-provided SQL interfaces such as JDBC, which recent work had largely ignored, turned up ten more that the known catalogue did not cover. Skipping the ORM removes one class of problem and exposes another.'
    },
    {
        setup: 'A distributed store lets each server switch to a new schema at its own pace.',
        question: 'What prevents corruption during the change?',
        a: 'A global lock',
        b: 'Faster rollout',
        c: 'One-version lag',
        e: 'Read-only replicas',
        mmr: 400,
        tags: ['Schema Change & Migrations', 'Compatibility'],
        explanation: 'With no global membership and servers moving asynchronously, many common schema changes cause anomalies and corruption when two servers apply different versions to the same data. The protocol replaces each such change with a sequence of intermediate schemas that are safe as long as every server is at most one version behind any other. That one-version rule, not a global lock, is what keeps the data consistent.'
    },
    {
        setup: 'Database changes ship in a fixed monthly release window. A teammate proposes a CI/CD pipeline for them.',
        question: 'What did three industrial cases measure?',
        a: 'More failures',
        b: 'No change',
        c: 'Fewer failures',
        e: 'Slower deploys',
        mmr: 400,
        tags: ['Schema Change & Migrations', 'Continuous Deployment'],
        explanation: 'In three industrial cases, introducing continuous integration and deployment for database applications reduced the number of failed deployments, improved their stability and increased how often deployments happened. Developers interviewed before and after reported lower cognitive load. The finding puts release practices driven by business expectation, such as fixed windows, in question.'
    },
    {
        setup: 'You manage thousands of cloud OLTP instances, each with a hand-set buffer pool size.',
        question: 'What did per-instance tuning save in production?',
        a: 'Nothing',
        b: 'About two percent',
        c: 'Over fifteen percent',
        e: 'Half the memory',
        mmr: 400,
        tags: ['Storage & Durability', 'Buffer Pool'],
        explanation: 'Memory is the usual bottleneck of a cloud OLTP instance, and each instance tolerates a different cache miss ratio. Tuning the buffer pool per instance, with a model predicting the response-time upper bound before any change, safely cut the memory footprint by more than 17 percent across 10,000 production instances against manual configuration. Hand-set sizes were mostly too large.'
    },
    {
        setup: 'Your engine has adaptive joins and bitmap filtering. A teammate says bad estimates still ruin plans equally.',
        question: 'What do these techniques change?',
        a: 'Nothing',
        b: 'Estimate accuracy',
        c: 'Bad-plan latency',
        e: 'Join order',
        mmr: 400,
        tags: ['Indexes & Query Plans', 'Caching'],
        explanation: 'On SQL Server, adaptive joins and bitmap filtering reduced the latency cost of a bad plan, so how sensitive plan quality is to cardinality error depends on what the execution engine can recover at runtime. The estimates are no better; the damage a wrong one does is smaller. An engine without those techniques pays the full price of the same error.'
    },
];
exports.default = principalDataEngineerQuestions;
